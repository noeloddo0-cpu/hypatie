import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-second-degre (Second degré : trinômes et paraboles). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-second-degre-p0-s0": [
    { title: r`Reconnaître une fonction polynôme du second degré`, prompt: r`Une fonction polynôme du second degré est de la forme $f(x)=ax^2+bx+c$ avec :`, type: "qcm", options: [r`$a=0$ et $b\ne0$`, r`$a\ne0$`, r`$c\ne0$`, r`$a$, $b$ et $c$ quelconques`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient dominant d'un trinôme`, prompt: r`Quel est le coefficient dominant du trinôme $f(x)=-3x^2+5x-2$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Rôle de la condition a non nul`, prompt: r`Vrai ou faux : dans l'écriture $f(x)=ax^2+bx+c$, la condition $a\ne0$ est essentielle pour que $f$ soit une fonction polynôme du second degré. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calculer un discriminant simple`, prompt: r`Quel est le discriminant du trinôme $x^2-5x+6$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Repérer les expressions du second degré`, prompt: r`Parmi les expressions suivantes, lesquelles définissent un polynôme du second degré ?`, type: "multi", options: [r`$2x^2-3x+1$`, r`$x^3-2x^2$`, r`$-x^2+4$`, r`$(x+1)(x-2)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Choisir la forme adaptée à une équation`, prompt: r`Pour résoudre une équation $f(x)=0$ lorsque les racines sont réelles, quelle forme du trinôme est la plus adaptée ?`, type: "qcm", options: [r`La forme développée`, r`La forme canonique`, r`La forme factorisée`, r`Aucune de ces formes`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Évaluer un trinôme en un point`, prompt: r`On considère $f(x)=2x^2-8x+5$. Quelle est la valeur de $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Discriminant d'un carré parfait`, prompt: r`Quel est le discriminant du trinôme $3x^2-6x+3$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Conditions d'application des formules`, prompt: r`Vrai ou faux : on peut appliquer les formules $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$ sans vérifier que $a\ne0$ et que $\Delta\ge0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Rôle des trois formes d'un trinôme`, prompt: r`Parmi les affirmations suivantes sur les formes d'un trinôme $f(x)=ax^2+bx+c$ avec $a\ne0$, lesquelles sont vraies ?`, type: "multi", options: [r`La forme développée permet de calculer $f(x)$ directement pour une valeur donnée de $x$.`, r`La forme canonique met en évidence le sommet de la parabole.`, r`La forme factorisée permet de résoudre $f(x)=0$ lorsque les racines sont réelles.`, r`Une même expression ne peut pas s'écrire à la fois sous forme développée et sous forme factorisée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition pour rester du second degré`, prompt: r`Soit $m$ un réel et $f(x)=(m-1)x^2+2x-3$. Pour quelle condition sur $m$, la fonction $f$ est-elle une fonction polynôme du second degré ?`, type: "qcm", options: [r`$m=1$`, r`$m\ne1$`, r`$m>1$`, r`$m\ne-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Discriminant d'un produit de facteurs`, prompt: r`Quel est le discriminant de l'expression $(x-2)(x+3)$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Discriminant nul avec un paramètre`, prompt: r`Pour quelle valeur positive de $k$ le trinôme $x^2+kx+9$ a-t-il un discriminant nul ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Lire les solutions sur une forme factorisée`, prompt: r`On veut résoudre l'équation $x^2-2x-3=0$. Après avoir remarqué que $x^2-2x-3=(x-3)(x+1)$, quelles sont les solutions ?`, type: "qcm", options: [r`$x=-1$ ou $x=3$`, r`$x=1$ ou $x=-3$`, r`$x=3$ uniquement`, r`Aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reconnaître un trinôme factorisable`, prompt: r`Parmi les trinômes suivants, lesquels peuvent s'écrire sous forme factorisée en produit de deux facteurs du premier degré dans $\mathbb{R}$ ?`, type: "multi", options: [r`$x^2-9$`, r`$x^2+4$`, r`$x^2-4x+4$`, r`$x^2+5x+6$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Discriminant nul et paramètre positif`, prompt: r`Soit $m$ un réel strictement positif et $f(x)=x^2-2mx+4$. Pour quelle valeur de $m$ le discriminant de $f$ est-il nul ?`, type: "qcm", options: [r`$m=2$`, r`$m=4$`, r`$m=8$`, r`$m=16$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Perte du caractère quadratique`, prompt: r`On considère $f(x)=mx^2+(m-1)x+1$. Que se passe-t-il lorsque $m=0$ ?`, type: "qcm", options: [r`$f(x)=-x+1$ : la fonction est affine.`, r`$f(x)=x+1$ : la fonction est affine.`, r`$f(x)=-x+1$ : la fonction reste du second degré.`, r`$f(x)=x+1$ : la fonction reste du second degré.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Valeur interdite d'un paramètre`, prompt: r`Soit $f(x)=(m+2)x^2+3x-1$. Pour quelle valeur de $m$ la fonction $f$ n'est-elle plus une fonction polynôme du second degré ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Deux valeurs possibles pour un discriminant nul`, prompt: r`Pour que l'équation $2x^2+kx+8=0$ admette exactement une solution réelle, $k$ peut prendre deux valeurs. Donner la plus petite.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 6 },
    { title: r`Discriminant et nombre de solutions`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$ et $\Delta=b^2-4ac$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\Delta<0$, l'équation $f(x)=0$ n'admet aucune solution réelle.`, r`Si $\Delta=0$, l'équation $f(x)=0$ admet une unique solution réelle.`, r`Si $\Delta>0$, l'équation $f(x)=0$ admet deux solutions réelles distinctes.`, r`Si $\Delta=0$, l'équation $f(x)=0$ admet deux solutions réelles distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p1-s0": [
    { title: r`Coefficient dominant de 5 moins 2x au carré`, prompt: r`La fonction $f(x)=5-2x^2$ est une fonction polynôme du second degré. Quel est son coefficient dominant ?`, type: "qcm", options: [r`$5$`, r`$-2$`, r`$2$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image de zéro par un trinôme`, prompt: r`Pour la fonction $f(x)=4x^2-3x+7$, que vaut $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Ensemble de définition d'un trinôme`, prompt: r`Vrai ou faux : la fonction $f(x)=3x^2-x+1$ est définie sur $\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Lire le coefficient de x`, prompt: r`Quel est le coefficient de $x$ dans l'expression $f(x)=2x^2-5x+1$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Reconnaître des fonctions du second degré`, prompt: r`Parmi les fonctions suivantes, lesquelles sont des fonctions polynômes du second degré ?`, type: "multi", options: [r`$f(x)=3x^2-1$`, r`$g(x)=x^3+2x^2$`, r`$h(x)=-x^2+4x$`, r`$k(x)=(x-1)(x+2)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Identifier les coefficients d'un trinôme`, prompt: r`Pour la fonction $f(x)=-x^2+2x-3$, quels sont les coefficients $a$, $b$ et $c$ ?`, type: "qcm", options: [r`$a=-1$, $b=2$, $c=-3$`, r`$a=1$, $b=2$, $c=3$`, r`$a=-1$, $b=-2$, $c=-3$`, r`$a=-1$, $b=0$, $c=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer une image en moins un`, prompt: r`On considère $f(x)=x^2-3x+5$. Calculer $f(-1)$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Développer un produit de deux facteurs`, prompt: r`On considère $f(x)=(2x-1)(x+3)$. Après développement, quel est le coefficient de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Reconnaître une expression non polynôme`, prompt: r`Vrai ou faux : la fonction $f(x)=x^2+\dfrac{1}{x}$ est une fonction polynôme du second degré. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Propriétés générales d'un trinôme`, prompt: r`Parmi les affirmations suivantes sur $f(x)=ax^2+bx+c$, lesquelles sont vraies ?`, type: "multi", options: [r`Son ensemble de définition est $\mathbb{R}$.`, r`$a$ est le coefficient dominant.`, r`Si $a=0$, la fonction peut être affine.`, r`Si $a=0$ et $b\ne0$, la fonction reste du second degré.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition pour être du second degré`, prompt: r`Soit $f(x)=(m-2)x^2+3x-5$. Pour quelle condition sur $m$, la fonction $f$ est-elle une fonction polynôme du second degré ?`, type: "qcm", options: [r`$m=2$`, r`$m\ne2$`, r`$m>2$`, r`$m\ne-2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Développer et trouver le coefficient dominant`, prompt: r`On considère $f(x)=3(x-2)^2-2x^2$. Après développement et réduction, quel est le coefficient dominant de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Paramètre annulant le coefficient dominant`, prompt: r`Soit $f(x)=(m^2-4)x^2+3x-1$. Pour quelles valeurs de $m$ la fonction n'est-elle plus du second degré ? Donner la plus petite de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Nature d'une expression après développement`, prompt: r`On considère $f(x)=(x+1)(x-2)+3$. Après développement et réduction, que peut-on dire de $f$ ?`, type: "qcm", options: [r`La fonction $f$ est affine.`, r`La fonction $f$ est constante.`, r`La fonction $f$ est un polynôme du second degré de coefficient dominant $1$.`, r`La fonction $f$ est un polynôme du second degré de coefficient dominant $-1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Repérer les trinômes après calcul`, prompt: r`Parmi les fonctions suivantes, lesquelles sont des fonctions polynômes du second degré ?`, type: "multi", options: [r`$f(x)=(x-2)^2-x^2$`, r`$g(x)=(x+1)(2x-3)$`, r`$h(x)=2(x-1)^2-x^2$`, r`$k(x)=3x^2-2x+1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Rendre une expression affine par un paramètre`, prompt: r`Pour quelle valeur de $m$ la fonction $f(x)=(m^2-9)x^2+(m-3)x+2$ est-elle une fonction affine non constante ?`, type: "qcm", options: [r`$m=3$`, r`$m=-3$`, r`$m=9$`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Effet d'une valeur particulière de m`, prompt: r`On considère $f(x)=(m-1)x^2+2mx+3$. Que vaut $f(x)$ lorsque $m=1$ ?`, type: "qcm", options: [r`$f(x)=2x+3$, fonction affine`, r`$f(x)=2x^2+2x+3$, fonction du second degré`, r`$f(x)=3$, fonction constante`, r`$f(x)=2x^2+3$, fonction du second degré`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Degré après simplification d'une différence`, prompt: r`On considère $f(x)=(x+a)^2-(x-a)^2$ avec $a\ne0$. Après développement et réduction, quel est le degré de la fonction polynôme obtenue ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Trouver le paramètre pour obtenir une fonction affine`, prompt: r`Pour quelle valeur de $m$ la fonction $f(x)=(m-2)x^2+(m+1)x-1$ est-elle une fonction affine non constante ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse sur la définition d'un trinôme`, prompt: r`Parmi les affirmations suivantes sur une fonction polynôme du second degré $f(x)=ax^2+bx+c$, lesquelles sont vraies ?`, type: "multi", options: [r`On a $a\ne0$ et $a$ est le coefficient dominant.`, r`Son ensemble de définition est $\mathbb{R}$.`, r`Elle peut être constante si $a\ne0$.`, r`La fonction définie par $(x-1)(x+2)+x^2$ en est une.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p1-s1": [
    { title: r`Expression générale de la forme canonique`, prompt: r`La forme canonique d'un trinôme $f(x)=ax^2+bx+c$ avec $a\ne0$ est :`, type: "qcm", options: [r`$a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$`, r`$a(x-\alpha)^2+\beta$ avec $\alpha=\dfrac{b}{2a}$ et $\beta=f(\alpha)$`, r`$a(x+\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$`, r`$a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$ et $\beta=-\dfrac{b^2+4ac}{4a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer alpha pour x carré moins 6x plus 2`, prompt: r`Pour la fonction $f(x)=x^2-6x+2$, quelle est la valeur de $\alpha$ dans sa forme canonique ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Valeur de bêta en alpha`, prompt: r`Vrai ou faux : dans la forme canonique $f(x)=a(x-\alpha)^2+\beta$, on a toujours $\beta=f(\alpha)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calculer bêta pour x carré moins 6x plus 2`, prompt: r`Pour la fonction $f(x)=x^2-6x+2$, quelle est la valeur de $\beta$ dans sa forme canonique ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Reconnaître des formes canoniques`, prompt: r`Parmi les expressions suivantes, lesquelles sont écrites sous forme canonique d'un polynôme du second degré ?`, type: "multi", options: [r`$2(x-3)^2+1$`, r`$-(x+1)^2+4$`, r`$3(x-2)^2$`, r`$(x-2)^3+1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Forme canonique de x carré plus 4x plus 1`, prompt: r`Quelle est la forme canonique de la fonction $f(x)=x^2+4x+1$ ?`, type: "qcm", options: [r`$(x+2)^2+3$`, r`$(x-2)^2-3$`, r`$(x+2)^2-3$`, r`$(x+4)^2-15$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Alpha d'un trinôme avec coefficient dominant 2`, prompt: r`Pour la fonction $f(x)=2x^2-8x+5$, quelle est la valeur de $\alpha$ dans sa forme canonique ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Bêta d'un trinôme avec coefficient dominant négatif`, prompt: r`Pour la fonction $f(x)=-x^2+4x+1$, quelle est la valeur de $\beta$ dans sa forme canonique ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Formule de alpha`, prompt: r`Vrai ou faux : la forme canonique de $f(x)=ax^2+bx+c$ s'écrit $a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Identifier alpha, bêta et la forme canonique`, prompt: r`On considère $f(x)=2x^2-12x+11$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\alpha=3$`, r`$\beta=-7$`, r`$f(x)=2(x-3)^2-7$`, r`$f(x)=2(x+3)^2-7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient de x après développement`, prompt: r`On donne $f(x)=3(x+1)^2-4$. Quel est le coefficient de $x$ dans la forme développée de $f$ ?`, type: "qcm", options: [r`$-1$`, r`$3$`, r`$6$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Bêta d'un trinôme de coefficient dominant 2`, prompt: r`On considère $f(x)=2x^2+4x+5$. Donner la valeur de $\beta$ dans sa forme canonique.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Développer une forme canonique`, prompt: r`On considère $f(x)=-3(x-2)^2+7$. Quel est le coefficient de $x$ dans la forme développée de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Retrouver b et c à partir de la forme canonique`, prompt: r`Soit $f(x)=x^2+bx+c$ dont la forme canonique est $(x-4)^2+9$. Que valent $b$ et $c$ ?`, type: "qcm", options: [r`$b=4$ et $c=9$`, r`$b=-8$ et $c=25$`, r`$b=8$ et $c=25$`, r`$b=-8$ et $c=7$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Forme canonique d'un trinôme avec a négatif`, prompt: r`Parmi les affirmations suivantes sur $f(x)=-2x^2+12x-13$, lesquelles sont vraies ?`, type: "multi", options: [r`$\alpha=-\dfrac{b}{2a}=3$`, r`$\beta=f(3)=5$`, r`$f(x)=-2(x-3)^2+5$`, r`$f(x)=2(x-3)^2+5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des paramètres de la forme canonique`, prompt: r`La forme canonique de $f(x)=2x^2-4x+7$ est $a(x-\alpha)^2+\beta$. Que vaut $a+\alpha+\beta$ ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver les coefficients b et c`, prompt: r`La forme canonique de $f(x)=x^2+bx+c$ est $(x-2)^2-3$. Que valent $b$ et $c$ ?`, type: "qcm", options: [r`$b=-4$ et $c=1$`, r`$b=4$ et $c=1$`, r`$b=-4$ et $c=-7$`, r`$b=2$ et $c=-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Déterminer le terme constant k`, prompt: r`Soit $f(x)=x^2-4x+k$. Pour quelle valeur de $k$ sa forme canonique est-elle $(x-2)^2-1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Déterminer le coefficient b`, prompt: r`Soit $f(x)=2x^2+bx+3$ dont la forme canonique est $2(x-1)^2+1$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
    { title: r`Synthèse sur la forme canonique`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$, de forme canonique $a(x-\alpha)^2+\beta$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\alpha=-\dfrac{b}{2a}$`, r`$\beta=f(\alpha)$`, r`En développant $a(x-\alpha)^2+\beta$, on obtient $ax^2-2a\alpha x+a\alpha^2+\beta$.`, r`On a toujours $\beta=\dfrac{b^2-4ac}{4a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p1-s2": [
    { title: r`Orientation de la parabole`, prompt: r`La courbe de la fonction $f(x)=ax^2+bx+c$ avec $a\ne0$ est une parabole tournée vers le haut lorsque :`, type: "qcm", options: [r`$a>0$`, r`$a<0$`, r`$b>0$`, r`$c>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Abscisse du sommet d'une parabole`, prompt: r`Quelle est l'abscisse du sommet de la parabole d'équation $y=2(x-3)^2+5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Axe de symétrie d'une parabole`, prompt: r`Vrai ou faux : l'axe de symétrie de la parabole d'équation $y=a(x-\alpha)^2+\beta$ est la droite d'équation $x=\alpha$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Ordonnée du sommet d'une parabole`, prompt: r`Quelle est l'ordonnée du sommet de la parabole d'équation $y=-x^2+4x+1$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Propriétés de la parabole canonique`, prompt: r`Parmi les affirmations suivantes sur la parabole d'équation $y=a(x-\alpha)^2+\beta$ avec $a\ne0$, lesquelles sont vraies ?`, type: "multi", options: [r`Son sommet est $S(\alpha;\beta)$.`, r`Son axe de symétrie est la droite d'équation $x=\alpha$.`, r`Si $a>0$, elle est tournée vers le haut.`, r`Si $a<0$, elle est tournée vers le haut.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Sommet d'une parabole avec a égal à 3`, prompt: r`Le sommet de la parabole d'équation $y=3(x+2)^2-4$ est :`, type: "qcm", options: [r`$S(2;-4)$`, r`$S(-2;-4)$`, r`$S(-2;4)$`, r`$S(3;-4)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse de l'axe de symétrie`, prompt: r`Quelle est l'abscisse de l'axe de symétrie de la parabole d'équation $y=(x-5)^2+2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Utiliser la symétrie de la parabole`, prompt: r`Une fonction polynôme du second degré $f$ a une parabole de sommet d'abscisse $3$. On sait que $f(1)=5$. Que vaut $f(5)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Orientation lorsque a est négatif`, prompt: r`Vrai ou faux : si $a<0$ dans $f(x)=a(x-\alpha)^2+\beta$, alors la parabole représentative de $f$ est tournée vers le bas. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Lecture graphique d'une parabole`, prompt: r`On considère la parabole d'équation $y=-2(x-3)^2+4$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Son sommet est $S(3;4)$.`, r`Son axe de symétrie est la droite d'équation $x=3$.`, r`Elle est tournée vers le bas.`, r`Elle est tournée vers le haut.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver une parabole par son sommet et un point`, prompt: r`La parabole d'équation $y=f(x)$ a pour sommet $S(1;-2)$ et passe par le point $A(0;1)$. Quelle est l'expression de $f(x)$ ?`, type: "qcm", options: [r`$3(x-1)^2-2$`, r`$-3(x-1)^2-2$`, r`$3(x+1)^2-2$`, r`$(x-1)^2-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Trouver le coefficient a d'une parabole`, prompt: r`La parabole d'équation $y=ax^2+bx+c$ a pour sommet $S(2;-3)$ et passe par l'origine $O(0;0)$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Ordonnée du sommet par calcul`, prompt: r`Soit $f(x)=x^2-4x+7$. Donner l'ordonnée du sommet de la parabole représentative de $f$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Axe de symétrie d'un trinôme développé`, prompt: r`Quelle est l'équation de l'axe de symétrie de la parabole d'équation $y=x^2-2x+3$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=-1$`, r`$y=1$`, r`$x=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur une parabole définie par son sommet`, prompt: r`La parabole d'équation $y=ax^2+bx+c$ a pour sommet $S(2;-1)$ et passe par le point $A(0;3)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a=1$.`, r`$f(x)=(x-2)^2-1$.`, r`$f(x)=x^2-4x+3$.`, r`L'axe de symétrie est la droite d'équation $x=-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Déterminer a avec un sommet et un point`, prompt: r`La parabole d'équation $y=ax^2+bx+c$ a pour sommet $S(-1;4)$ et passe par le point $A(1;0)$. Que vaut $a$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$-4$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Axe de symétrie d'un trinôme avec a égal à 2`, prompt: r`Quelle est l'équation de l'axe de symétrie de la parabole d'équation $y=2x^2-8x+11$ ?`, type: "qcm", options: [r`$x=-2$`, r`$x=1$`, r`$x=2$`, r`$x=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Image d'un point symétrique`, prompt: r`Soit $f$ une fonction polynôme du second degré dont la parabole a pour sommet $S(3;5)$ et passe par le point $A(1;1)$. Quelle est la valeur de $f(5)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Coefficient a d'une parabole passant par un point`, prompt: r`La parabole d'équation $y=a(x-\alpha)^2+\beta$ a pour sommet $S(2;-3)$ et passe par le point $B(4;5)$. Donner la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse sur les propriétés de symétrie`, prompt: r`Soit $f(x)=a(x-\alpha)^2+\beta$ avec $a\ne0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $h$, $f(\alpha+h)=f(\alpha-h)$.`, r`Si $a<0$, la parabole est tournée vers le bas.`, r`Le sommet de la parabole est le point de coordonnées $(\alpha;\beta)$.`, r`L'axe de symétrie est la droite d'équation $y=\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p1-s3": [
    { title: r`Variations d'une parabole tournée vers le haut`, prompt: r`Pour la fonction $f(x)=a(x-\alpha)^2+\beta$ avec $a>0$, on a :`, type: "qcm", options: [r`$f$ est décroissante sur $]-\infty;\alpha]$ puis croissante sur $[\alpha;+\infty[$`, r`$f$ est croissante sur $]-\infty;\alpha]$ puis décroissante sur $[\alpha;+\infty[$`, r`$f$ est croissante sur $\mathbb{R}$`, r`$f$ est décroissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum global d'une forme canonique`, prompt: r`Quel est le minimum global de la fonction $f(x)=2(x-3)^2+5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Maximum global lorsque a est négatif`, prompt: r`Vrai ou faux : si $a<0$, la fonction $f(x)=a(x-\alpha)^2+\beta$ admet un maximum global égal à $\beta$, atteint en $x=\alpha$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Abscisse du maximum`, prompt: r`Pour la fonction $f(x)=-3(x+1)^2+4$, en quelle valeur de $x$ le maximum est-il atteint ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Extremum et variations d'une forme canonique`, prompt: r`Pour une fonction $f(x)=a(x-\alpha)^2+\beta$ avec $a\ne0$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a>0$, $f$ admet un minimum global égal à $\beta$.`, r`Si $a<0$, $f$ admet un maximum global égal à $\beta$.`, r`L'extremum est atteint en $x=\alpha$.`, r`Si $a>0$, $f$ est croissante sur $]-\infty;\alpha]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variations d'une fonction avec a négatif`, prompt: r`La fonction $f(x)=-2(x-1)^2+3$ est :`, type: "qcm", options: [r`croissante sur $]-\infty;1]$ puis décroissante sur $[1;+\infty[$`, r`décroissante sur $]-\infty;1]$ puis croissante sur $[1;+\infty[$`, r`croissante sur $\mathbb{R}$`, r`décroissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Minimum d'un trinôme développé`, prompt: r`Pour la fonction $f(x)=x^2-4x+1$, quel est le minimum global de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Maximum d'un trinôme développé`, prompt: r`Pour la fonction $f(x)=-x^2+6x-2$, quel est le maximum global de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Monotonie de la fonction carré sur les négatifs`, prompt: r`Vrai ou faux : la fonction $f(x)=x^2$ est strictement décroissante sur $]-\infty;0]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Variations et extremum d'un trinôme`, prompt: r`On considère $f(x)=2x^2-8x+3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement décroissante sur $]-\infty;2]$.`, r`$f$ est strictement croissante sur $[2;+\infty[$.`, r`$f$ admet un minimum global égal à $-5$.`, r`$f$ admet un maximum global égal à $-5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Description complète des variations`, prompt: r`On considère $f(x)=-x^2+4x+1$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$f$ est croissante sur $]-\infty;2]$ et décroissante sur $[2;+\infty[$ ; le maximum vaut $5$ en $x=2$.`, r`$f$ est décroissante sur $]-\infty;2]$ et croissante sur $[2;+\infty[$ ; le minimum vaut $5$ en $x=2$.`, r`$f$ est croissante sur $\mathbb{R}$.`, r`$f$ est décroissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum d'un trinôme avec a négatif`, prompt: r`Pour la fonction $f(x)=-2x^2+8x-3$, donner la valeur du maximum global.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Abscisse du minimum d'un trinôme`, prompt: r`Soit $f(x)=x^2-6x+5$. Pour quelle valeur de $x$ la fonction $f$ atteint-elle son minimum ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Retrouver le signe de a et la nature de l'extremum`, prompt: r`Une fonction polynôme du second degré $f$ est croissante sur $]-\infty;4]$ puis décroissante sur $[4;+\infty[$. Que peut-on dire ?`, type: "qcm", options: [r`$a>0$ et $f$ admet un minimum en $x=4$.`, r`$a<0$ et $f$ admet un maximum en $x=4$.`, r`$a>0$ et $f$ admet un maximum en $x=4$.`, r`$a<0$ et $f$ admet un minimum en $x=4$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Variations d'une fonction canonique`, prompt: r`Soit $f(x)=-3(x-2)^2+7$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $]-\infty;2]$.`, r`$f$ est strictement décroissante sur $[2;+\infty[$.`, r`$f$ admet un maximum global égal à $7$, atteint en $x=2$.`, r`$f$ admet un minimum global égal à $7$, atteint en $x=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre une inéquation à l'aide des variations`, prompt: r`On considère $f(x)=x^2-4x+1$ sur $\mathbb{R}$. Pour quels réels $x$ a-t-on $f(x)\ge f(3)$ ?`, type: "qcm", options: [r`$x\in[1;3]$`, r`$x\in]-\infty;1]\cup[3;+\infty[$`, r`$x\in[3;+\infty[$`, r`$x\in]-\infty;1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Bénéfice maximal d'une entreprise`, prompt: r`Une entreprise réalise un bénéfice $B(x)=-x^2+60x-500$, où $x$ désigne le nombre de centaines d'objets vendus. Pour quelle quantité d'objets le bénéfice est-il maximal ?`, type: "qcm", options: [r`$30$ objets`, r`$300$ objets`, r`$3000$ objets`, r`$6000$ objets`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Aire maximale d'un rectangle`, prompt: r`Un rectangle a un périmètre de $40$ cm. On note $x$ sa longueur en cm, comprise entre $0$ et $20$. Pour quelle valeur de $x$ l'aire du rectangle est-elle maximale ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Maximum d'une fonction sur un intervalle fermé`, prompt: r`Quel est le maximum de la fonction $f(x)=x^2-6x+11$ sur l'intervalle $[0;5]$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
    { title: r`Hauteur maximale d'un projectile`, prompt: r`La hauteur d'un projectile est donnée par $h(t)=-5t^2+20t+1$, où $t\ge0$ est le temps en secondes et $h(t)$ la hauteur en mètres. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La hauteur maximale est $21$ mètres.`, r`La hauteur maximale est atteinte à $t=2$ secondes.`, r`La fonction $h$ est strictement croissante sur $[0;2]$.`, r`La fonction $h$ est strictement décroissante sur $[0;2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p2-s0": [
    { title: r`Expression du discriminant`, prompt: r`Dans l'équation $ax^2+bx+c=0$ avec $a \ne 0$, quelle est l'expression du discriminant $\Delta$ ?`, type: "qcm", options: [r`$b^2-4ac$`, r`$b^2+4ac$`, r`$-b^2-4ac$`, r`$4ac-b^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant d'un trinôme`, prompt: r`Quel est le discriminant du trinôme $2x^2+3x-2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Nombre de solutions lorsque $\Delta<0$`, prompt: r`Si le discriminant $\Delta$ de l'équation $ax^2+bx+c=0$ est strictement négatif, combien cette équation admet-elle de solutions réelles ?`, type: "short", answer: { type: "short", accepted: ["aucune", "0"] }, difficulty: 1 },
    { title: r`Discriminant et nombre de solutions`, prompt: r`Pour l'équation $x^2-4x+3=0$, que valent le discriminant $\Delta$ et le nombre de solutions réelles ?`, type: "qcm", options: [r`$\Delta=4$ et deux solutions distinctes`, r`$\Delta=4$ et une solution double`, r`$\Delta=-4$ et aucune solution`, r`$\Delta=28$ et deux solutions distinctes`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre une équation du second degré`, prompt: r`Résoudre l'équation $x^2-5x+6=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Solutions d'un trinôme`, prompt: r`L'équation $2x^2-5x+2=0$ a pour discriminant $\Delta=9$. Quelles sont ses solutions ?`, type: "qcm", options: [r`$-\dfrac{1}{2}$ et $2$`, r`$\dfrac{1}{2}$ et $2$`, r`$\dfrac{1}{2}$ et $-2$`, r`$1$ et $4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équation avec une solution double`, prompt: r`Résoudre l'équation $x^2-6x+9=0$. Quelle est sa solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Équation sans solution réelle`, prompt: r`L'équation $x^2+x+1=0$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Repérer les solutions doubles`, prompt: r`Sans résoudre, lesquelles de ces équations admettent exactement une solution réelle, c'est-à-dire une solution double ?`, type: "multi", options: [r`$x^2-8x+16=0$`, r`$x^2+2x+3=0$`, r`$4x^2-4x+1=0$`, r`$x^2-2x-3=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus grande solution avec un coefficient dominant`, prompt: r`Résoudre l'équation $4x^2+4x-3=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Retrouver un coefficient`, prompt: r`Une équation du second degré $3x^2+bx+c=0$ admet une solution double égale à $2$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Paramètre et solution double`, prompt: r`Pour quelle valeur strictement positive de $m$ l'équation $x^2-2mx+4=0$ admet-elle une solution double ?`, type: "qcm", options: [r`$m=1$`, r`$m=4$`, r`$m=2$`, r`$m=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Signe du discriminant`, prompt: r`Une équation du second degré a pour discriminant $\Delta=0$. Admet-elle deux solutions distinctes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Théorème de résolution`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a \ne 0$ et $\Delta=b^2-4ac$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\Delta>0$, l'équation $f(x)=0$ admet deux solutions distinctes.`, r`Si $\Delta=0$, l'équation $f(x)=0$ admet une solution double $x_0=-\dfrac{b}{2a}$.`, r`Si $\Delta<0$, l'équation $f(x)=0$ admet une solution réelle égale à $0$.`, r`Pour tout réel $x$, $ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Paramètre et solution double`, prompt: r`Pour quelle valeur du réel $m$ l'équation $(m-1)x^2+2x+1=0$ admet-elle une solution double ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Pourquoi $\Delta<0$ interdit toute solution`, prompt: r`On a, pour tout réel $x$, $ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$ avec $a \ne 0$. Pourquoi cette forme permet-elle de conclure que l'équation $ax^2+bx+c=0$ n'admet aucune solution réelle lorsque $\Delta<0$ ?`, type: "qcm", options: [r`Parce que le discriminant est toujours positif.`, r`Parce que $a$ est nécessairement négatif.`, r`Parce que la forme canonique est un produit de deux facteurs.`, r`Parce que l'équation équivaut à $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{\Delta}{4a^2}$, dont le membre de gauche est positif ou nul et le membre de droite strictement négatif.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Entiers pour lesquels il n'y a pas de solution`, prompt: r`Combien existe-t-il d'entiers relatifs $m$ tels que l'équation $x^2+mx+4=0$ n'admette aucune solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Forme canonique et absence de solution`, prompt: r`Pour tout réel $x$, $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$. L'équation $x^2+x+1=0$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Formules et forme canonique`, prompt: r`Soit $a \ne 0$, $b$ et $c$ des réels, et $\Delta=b^2-4ac$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\Delta>0$, les solutions sont $\dfrac{-b-\sqrt{\Delta}}{2a}$ et $\dfrac{-b+\sqrt{\Delta}}{2a}$.`, r`Si $\Delta=0$, la solution double est $x_0=\dfrac{b}{2a}$.`, r`Si $\Delta<0$, l'équation $ax^2+bx+c=0$ n'admet aucune solution réelle.`, r`Pour tout réel $x$, $ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Nombre de valeurs du paramètre`, prompt: r`On considère l'équation $(m-1)x^2+(m+1)x+1=0$ où $m$ est un réel. Pour combien de valeurs réelles de $m$ cette équation admet-elle exactement une solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-second-degre-p2-s1": [
    { title: r`Équation sans terme en $x$`, prompt: r`Soit $a \ne 0$ et $c$ un réel. Lorsque $ac<0$, combien de solutions réelles l'équation $ax^2+c=0$ admet-elle, et lesquelles ?`, type: "qcm", options: [r`deux solutions : $\pm\sqrt{-\dfrac{c}{a}}$`, r`une solution : $0$`, r`aucune solution réelle`, r`deux solutions : $\pm\sqrt{\dfrac{c}{a}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $2x^2-8=0$`, prompt: r`Résoudre l'équation $2x^2-8=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $3x^2+5=0$`, prompt: r`L'équation $3x^2+5=0$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Solutions de $x^2-9=0$`, prompt: r`Quelles sont les solutions réelles de l'équation $x^2-9=0$ ?`, type: "qcm", options: [r`une seule solution : $3$`, r`deux solutions : $-3$ et $3$`, r`aucune solution réelle`, r`deux solutions : $-9$ et $9$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande solution de $4x^2-9=0$`, prompt: r`Résoudre l'équation $4x^2-9=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Équation produit avec $c=0$`, prompt: r`Quelles sont les solutions réelles de l'équation $x(2x-5)=0$ ?`, type: "qcm", options: [r`$0$ et $-\dfrac{5}{2}$`, r`$\dfrac{5}{2}$ seulement`, r`$0$ et $\dfrac{5}{2}$`, r`$0$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $3x^2-12x=0$`, prompt: r`Résoudre l'équation $3x^2-12x=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Division par $x$`, prompt: r`Dans la résolution de $x(ax+b)=0$ avec $a \ne 0$, peut-on diviser les deux membres par $x$ sans précaution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équations ayant $0$ pour solution`, prompt: r`Lesquelles de ces équations admettent $0$ comme solution réelle ?`, type: "multi", options: [r`$5x^2-3x=0$`, r`$2x^2+4=0$`, r`$x^2-7x=0$`, r`$3x^2+2x+1=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme des solutions lorsque $c=0$`, prompt: r`L'équation $5x^2-10x=0$ admet deux solutions réelles. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation admettant une solution double`, prompt: r`Laquelle de ces équations admet exactement une solution réelle, qui est une solution double ?`, type: "qcm", options: [r`$4x^2-1=0$`, r`$x^2+4=0$`, r`$x^2-5x=0$`, r`$9x^2+6x+1=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver un paramètre`, prompt: r`Pour quelle valeur de $m$ l'équation $x^2+(m-3)x=0$ admet-elle pour solutions $0$ et $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Cas $b=0$ et $c=0$`, prompt: r`Si $a \ne 0$, l'équation $ax^2=0$ admet-elle $0$ pour unique solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés des cas particuliers`, prompt: r`Soit $a \ne 0$. Lesquelles de ces affirmations sont vraies pour les équations $ax^2+c=0$ et $ax^2+bx=0$ ?`, type: "multi", options: [r`Si $b=0$ et $ac<0$, alors $ax^2+c=0$ admet les deux solutions $\pm\sqrt{-\dfrac{c}{a}}$.`, r`Si $c=0$, alors $ax^2+bx=x(ax+b)$.`, r`On peut toujours diviser $x(ax+b)=0$ par $x$ sans perdre de solution.`, r`Si $b=0$ et $ac>0$, alors $ax^2+c=0$ n'admet aucune solution réelle.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Solution non nulle`, prompt: r`L'équation $6x^2+15x=0$ admet $0$ pour solution. Quelle est son autre solution ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 4 },
    { title: r`Paramètre et équation $ax^2+c=0$`, prompt: r`Pour quelle condition sur le réel $m$ l'équation $(m-2)x^2+5=0$ admet-elle deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m<2$`, r`$m>2$`, r`$m=2$`, r`$m<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus grand entier convenant`, prompt: r`Quel est le plus grand entier relatif $m$ tel que l'équation $(m+1)x^2+4=0$ admette deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Présence de la solution $0$`, prompt: r`Pour tout réel $m \ne 3$, l'équation $(m-3)x^2+(m-1)x=0$ admet-elle $0$ parmi ses solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Analyse de cas particuliers`, prompt: r`Soit $a \ne 0$ et $b,c$ des réels. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`L'équation $ax^2+c=0$ avec $ac>0$ n'admet aucune solution réelle.`, r`L'équation $x(ax+b)=0$ admet exactement deux solutions distinctes $0$ et $-\dfrac{b}{a}$ pour tout réel $b$.`, r`Si $c=0$ et $b \ne 0$, l'équation $ax^2+bx=0$ admet les deux solutions distinctes $0$ et $-\dfrac{b}{a}$.`, r`Si $b=0$ et $c=0$, l'équation $ax^2=0$ admet la seule solution $0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Nombre de paramètres entiers`, prompt: r`Combien y a-t-il d'entiers $m$ dans l'ensemble $\{-3,-2,-1,0,1,2,3\}$ pour lesquels l'équation $(m-2)x^2+(m^2-4)x=0$ admet exactement deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-second-degre-p2-s2": [
    { title: r`Définition du discriminant réduit`, prompt: r`Dans l'équation $ax^2+2b'x+c=0$ avec $a \ne 0$, quelle est l'expression du discriminant réduit $\Delta'$ ?`, type: "qcm", options: [r`$\Delta'=b'^2-ac$`, r`$\Delta'=b'^2+ac$`, r`$\Delta'=4b'^2-ac$`, r`$\Delta'=b'^2-4ac$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $\Delta'$`, prompt: r`Quelle est la valeur du discriminant réduit $\Delta'$ du trinôme $3x^2+4x+1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe de $\Delta'$`, prompt: r`Pour une équation du second degré $ax^2+2b'x+c=0$ avec $a \ne 0$, les discriminants $\Delta$ et $\Delta'$ ont-ils toujours le même signe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résoudre avec $\Delta'$`, prompt: r`Quelles sont les solutions réelles de l'équation $x^2+4x+3=0$ ?`, type: "qcm", options: [r`$1$ et $3$`, r`$-3$ et $-1$`, r`$-3$ et $1$`, r`$0$ et $-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande solution`, prompt: r`Résoudre l'équation $2x^2+8x+6=0$ à l'aide du discriminant réduit et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Discriminant réduit d'un trinôme`, prompt: r`Que vaut le discriminant réduit $\Delta'$ du trinôme $5x^2-4x-1$ ?`, type: "qcm", options: [r`$-9$`, r`$21$`, r`$9$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $3x^2+2x-1=0$`, prompt: r`Résoudre l'équation $3x^2+2x-1=0$ et donner sa plus petite solution.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Relation entre $\Delta$ et $\Delta'$`, prompt: r`Lorsque $b=2b'$, a-t-on $\Delta=4\Delta'$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Repérer un coefficient $b$ pair`, prompt: r`Lesquels de ces trinômes sont de la forme $ax^2+2b'x+c$, avec un coefficient $b$ pair ?`, type: "multi", options: [r`$x^2+3x+1$`, r`$2x^2-6x+1$`, r`$4x^2+5x+2$`, r`$x^2-8x+3$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Retrouver $\Delta$ à partir de $\Delta'$`, prompt: r`Pour l'équation $2x^2+6x+1=0$, le discriminant réduit vaut $\Delta'=7$. Quelle est la valeur du discriminant $\Delta$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 3 },
    { title: r`Solutions d'un trinôme`, prompt: r`Quelles sont les solutions réelles de l'équation $2x^2-2x-12=0$ ?`, type: "qcm", options: [r`$-3$ et $2$`, r`$-1$ et $6$`, r`$-\dfrac{1}{2}$ et $3$`, r`$-2$ et $3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus grande solution avec $b$ pair`, prompt: r`Résoudre l'équation $4x^2+4x-3=0$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Même signe pour les discriminants`, prompt: r`Le discriminant réduit $\Delta'$ d'une équation du second degré est-il toujours du même signe que son discriminant $\Delta$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formules du discriminant réduit`, prompt: r`Soit $a \ne 0$ et $b'$, $c$ des réels. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $b=2b'$, alors $\Delta'=b'^2-ac$.`, r`Si $b=2b'$, alors $\Delta=4\Delta'$.`, r`Si $\Delta'>0$, les solutions de $ax^2+2b'x+c=0$ sont $\dfrac{-b'-\sqrt{\Delta'}}{a}$ et $\dfrac{-b'+\sqrt{\Delta'}}{a}$.`, r`Si $\Delta'=0$, l'équation n'admet aucune solution réelle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre et solution double`, prompt: r`Pour quelle valeur de $m$ l'équation $x^2+4x+m=0$ admet-elle une solution double ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Cas où le coefficient de $x^2$ s'annule`, prompt: r`Que devient l'équation $(m-1)x^2+2x+1=0$ lorsque $m=1$, et combien de solutions réelles admet-elle alors ?`, type: "qcm", options: [r`$2x+1=0$, une solution $-\dfrac{1}{2}$`, r`$2x+1=0$, une solution $\dfrac{1}{2}$`, r`$x^2+2x+1=0$, une solution double $-1$`, r`$2x^2+2x+1=0$, aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Solution double avec paramètre`, prompt: r`Pour quelle valeur de $m$ l'équation $(m-1)x^2+2x+1=0$ admet-elle une solution double ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Nature de l'équation pour $m=1$`, prompt: r`Lorsque $m=1$, l'équation $(m-1)x^2+2x+1=0$ est-elle une équation du second degré ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Étude complète d'une équation paramétrique`, prompt: r`Soit $m$ un réel. Lesquelles de ces affirmations concernant l'équation $(m-1)x^2+2x+1=0$ sont vraies ?`, type: "multi", options: [r`Pour $m=1$, elle admet exactement une solution réelle.`, r`Pour $m=2$, elle admet une solution double.`, r`Pour $m \ne 1$, son discriminant réduit vaut $\Delta'=2-m$.`, r`Pour $m=3$, elle admet deux solutions réelles distinctes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Compter les valeurs entières du paramètre`, prompt: r`Combien y a-t-il d'entiers $m$ dans l'ensemble $\{-2,-1,0,1,2,3,4,5\}$ pour lesquels l'équation $(m-1)x^2+2x+1=0$ admet exactement deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-second-degre-p3-s0": [
    { title: r`Forme factorisée d'un trinôme`, prompt: r`Si le trinôme $f(x)=ax^2+bx+c$ avec $a \ne 0$ admet deux racines réelles $x_1$ et $x_2$, laquelle de ces écritures est égale à $f(x)$ pour tout réel $x$ ?`, type: "qcm", options: [r`$a(x-x_1)(x-x_2)$`, r`$(x-x_1)(x-x_2)$`, r`$a(x+x_1)(x+x_2)$`, r`$(x-x_1)(x-x_2)+a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Retrouver le coefficient dominant`, prompt: r`Le trinôme $f(x)=2x^2-5x+2$ admet pour racines $\dfrac{1}{2}$ et $2$. Dans l'écriture $f(x)=a\left(x-\dfrac{1}{2}\right)(x-2)$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Racine réelle ou non`, prompt: r`Le trinôme $x^2+1$ admet-il une racine réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Factoriser $x^2-5x+6$`, prompt: r`Quelle est la forme factorisée du trinôme $x^2-5x+6$ ?`, type: "qcm", options: [r`$(x+2)(x+3)$`, r`$(x-2)(x-3)$`, r`$(x-1)(x-6)$`, r`$(x-2)(x+3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande racine`, prompt: r`Factoriser le trinôme $2x^2-3x+1$ sous la forme $a(x-x_1)(x-x_2)$, puis donner sa plus grande racine.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Trinôme avec racine double`, prompt: r`Quelle est la forme factorisée du trinôme $4x^2-4x+1$ ?`, type: "qcm", options: [r`$4\left(x-\dfrac{1}{2}\right)\left(x+\dfrac{1}{2}\right)$`, r`$(2x+1)^2$`, r`$(2x-1)^2$`, r`$\left(x-\dfrac{1}{2}\right)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Développer une forme factorisée`, prompt: r`Développer l'expression $2(x-3)(x+1)$. Quel est le coefficient de $x$ dans le trinôme obtenu ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Cas $\Delta<0$`, prompt: r`Si le discriminant $\Delta$ d'un trinôme du second degré est strictement négatif, ce trinôme peut-il être factorisé en produit de deux facteurs du premier degré réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Trinômes factorisables dans $\mathbb{R}$`, prompt: r`Lesquels de ces trinômes peuvent être factorisés en produit de deux facteurs du premier degré à coefficients réels ?`, type: "multi", options: [r`$x^2-4$`, r`$x^2+4$`, r`$x^2-6x+9$`, r`$x^2+x+1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Déterminer $a$`, prompt: r`Un trinôme s'écrit $f(x)=a(x-2)(x+3)$ avec $a \ne 0$. Sachant que $f(0)=-12$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Factorisation d'un trinôme`, prompt: r`Quelle est la forme factorisée dans $\mathbb{R}$ du trinôme $6x^2-5x-6$ ?`, type: "qcm", options: [r`$(3x-2)(2x+3)$`, r`$(6x-3)(x+2)$`, r`$(2x+3)(3x-2)$`, r`$(2x-3)(3x+2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Terme constant après développement`, prompt: r`Le trinôme $f(x)$ s'écrit $f(x)=3(x-1)(x+5)$. En développant, quelle est la valeur de son terme constant $c$ dans $f(x)=ax^2+bx+c$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 3 },
    { title: r`Racine double`, prompt: r`Le trinôme $4x^2+4x+1$ admet-il une racine double ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la factorisation`, prompt: r`Soit $a \ne 0$ et $f(x)=ax^2+bx+c$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f$ admet deux racines réelles $x_1$ et $x_2$, alors $f(x)=a(x-x_1)(x-x_2)$ pour tout réel $x$.`, r`Si $\Delta<0$, le trinôme $f(x)$ ne peut pas être factorisé en produit de deux facteurs du premier degré réels.`, r`Pour factoriser $2x^2-5x+2$, on peut écrire $2x^2-5x+2=\left(x-\dfrac{1}{2}\right)(x-2)$ sans coefficient devant.`, r`Si $f(x)=a(x-x_1)(x-x_2)$, alors $f(x_1)=f(x_2)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petite racine d'un produit`, prompt: r`On donne $f(x)=(2x-1)(x+3)$. Quelle est la plus petite racine réelle de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Lire les racines et le coefficient`, prompt: r`Si un trinôme du second degré s'écrit $f(x)=a(x-x_1)(x-x_2)$ avec $a \ne 0$ et $x_1 \ne x_2$, que peut-on affirmer ?`, type: "qcm", options: [r`Ses racines sont $x_1$ et $x_2$, et $a$ est son coefficient dominant.`, r`Ses racines sont $-x_1$ et $-x_2$, et son coefficient dominant vaut $1$.`, r`Il n'admet aucune racine réelle.`, r`Son coefficient dominant $a$ est nécessairement positif.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retrouver le coefficient de $x$`, prompt: r`Le trinôme $2x^2+mx-12$ s'écrit $2(x-2)(x+3)$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Absence de factorisation réelle`, prompt: r`Le trinôme $2x^2-2x+3$ peut-il être factorisé en produit de deux facteurs du premier degré à coefficients réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Reconnaître des formes factorisées`, prompt: r`Lesquelles de ces expressions définissent un trinôme dont les racines réelles sont $2$ et $-5$ ?`, type: "multi", options: [r`$3(x-2)(x+5)$`, r`$(x-2)(x-5)$`, r`$-(x-2)(x+5)$`, r`$(2x-4)(x+5)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Déterminer $a$ avec une valeur de $f$`, prompt: r`On sait que $f(x)=a(x-2)(x+5)$ et que $f(1)=36$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 6 },
  ],
  "1re-second-degre-p3-s1": [
    { title: r`Formules de Viète`, prompt: r`Lorsque l'équation $ax^2+bx+c=0$ avec $a \ne 0$ admet deux racines réelles $x_1$ et $x_2$ (distinctes ou confondues), que valent la somme $S=x_1+x_2$ et le produit $P=x_1x_2$ ?`, type: "qcm", options: [r`$S=-\dfrac{b}{a}$ et $P=\dfrac{c}{a}$`, r`$S=\dfrac{b}{a}$ et $P=\dfrac{c}{a}$`, r`$S=-\dfrac{b}{a}$ et $P=-\dfrac{c}{a}$`, r`$S=\dfrac{c}{a}$ et $P=-\dfrac{b}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`Quelle est la somme des racines de l'équation $x^2-7x+10=0$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Cas de la racine double`, prompt: r`Les formules de Viète $S=-\dfrac{b}{a}$ et $P=\dfrac{c}{a}$ restent-elles valables lorsque l'équation admet une racine double ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme et produit`, prompt: r`Pour l'équation $2x^2+3x-5=0$, que valent la somme $S$ et le produit $P$ de ses racines ?`, type: "qcm", options: [r`$S=\dfrac{3}{2}$ et $P=-\dfrac{5}{2}$`, r`$S=-\dfrac{3}{2}$ et $P=-\dfrac{5}{2}$`, r`$S=-\dfrac{3}{2}$ et $P=\dfrac{5}{2}$`, r`$S=-\dfrac{5}{2}$ et $P=-\dfrac{3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Retrouver le coefficient $b$`, prompt: r`Un trinôme unitaire $x^2+bx+c$ admet pour racines $2$ et $5$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Trinôme à partir de ses racines`, prompt: r`Quel trinôme unitaire admet pour racines $-1$ et $4$ ?`, type: "qcm", options: [r`$x^2+3x-4$`, r`$x^2-3x+4$`, r`$x^2-3x-4$`, r`$x^2+3x+4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit des racines`, prompt: r`Quelle est la valeur du produit des racines de l'équation $3x^2-12x+6=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme négative`, prompt: r`Pour l'équation $x^2+5x+6=0$, la somme des racines vaut-elle $-5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'un trinôme`, prompt: r`Pour l'équation $2x^2-6x+4=0$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`La somme des racines vaut $3$.`, r`Le produit des racines vaut $2$.`, r`Les racines sont $1$ et $2$.`, r`Le discriminant est strictement négatif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $x_1^2+x_2^2$`, prompt: r`Soit $x_1$ et $x_2$ les deux racines de l'équation $x^2-5x+6=0$. Quelle est la valeur de $x_1^2+x_2^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Inverse des racines`, prompt: r`Soit $x_1$ et $x_2$ les racines de l'équation $x^2-4x+1=0$. Que vaut $\dfrac{1}{x_1}+\dfrac{1}{x_2}$ ?`, type: "qcm", options: [r`$\dfrac{1}{4}$`, r`$-4$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver $m$ par la somme`, prompt: r`L'équation $x^2+mx+12=0$ admet deux racines dont la somme vaut $-7$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Somme des inverses`, prompt: r`Si $x_1$ et $x_2$ sont les racines de $2x^2-5x+1=0$, a-t-on $\dfrac{1}{x_1}+\dfrac{1}{x_2}=5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Équations ayant deux racines imposées`, prompt: r`Lesquelles de ces équations admettent exactement $2$ et $-3$ pour racines ?`, type: "multi", options: [r`$x^2+x-6=0$`, r`$x^2-x-6=0$`, r`$2x^2+2x-12=0$`, r`$x^2+x+6=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Paramètre et racine connue`, prompt: r`L'équation $x^2-(m+1)x+6=0$ admet deux racines réelles dont l'une vaut $2$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Expression de $x_1^2+x_2^2$`, prompt: r`Soit $x_1$ et $x_2$ les racines réelles de $ax^2+bx+c=0$ avec $a \ne 0$. Quelle expression donne $x_1^2+x_2^2$ en fonction de $a$, $b$ et $c$ ?`, type: "qcm", options: [r`$\dfrac{b^2-2ac}{a^2}$`, r`$\dfrac{b^2-2ac}{a}$`, r`$\dfrac{b^2+2ac}{a^2}$`, r`$\dfrac{b^2-4ac}{a^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calcul avec un coefficient dominant`, prompt: r`Soit $x_1$ et $x_2$ les racines de l'équation $2x^2+8x+3=0$. Quelle est la valeur de $x_1^2+x_2^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 5 },
    { title: r`Racine double et somme`, prompt: r`L'équation $x^2-10x+25=0$ admet une racine double $5$. La formule $S=-\dfrac{b}{a}$ donne-t-elle $S=10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés de Viète`, prompt: r`Soit $x_1$ et $x_2$ les racines réelles de $ax^2+bx+c=0$ avec $a \ne 0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$x_1+x_2=-\dfrac{b}{a}$`, r`$x_1x_2=-\dfrac{c}{a}$`, r`Si $S=x_1+x_2$ et $P=x_1x_2$, alors $x_1$ et $x_2$ sont les solutions de $t^2-St+P=0$.`, r`Pour $x^2-4x+3=0$, on a $S=4$ et $P=3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Paramètre et somme des carrés`, prompt: r`L'équation $x^2+mx+2=0$ admet deux racines réelles distinctes $x_1$ et $x_2$ telles que $x_1^2+x_2^2=5$. Quelle est la valeur positive de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-second-degre-p3-s2": [
    { title: r`Condition $a+b+c=0$`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a \ne 0$. Si $a+b+c=0$, quelle racine est évidente et quelle est l'autre racine ?`, type: "qcm", options: [r`$1$ et $\dfrac{c}{a}$`, r`$-1$ et $\dfrac{c}{a}$`, r`$1$ et $-\dfrac{c}{a}$`, r`$-1$ et $-\dfrac{c}{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Autre racine de $2x^2+4x-6$`, prompt: r`Le trinôme $2x^2+4x-6$ admet $1$ pour racine évidente. Quelle est son autre racine ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Vérifier $a+b+c=0$`, prompt: r`Pour $f(x)=5x^2-8x+3$, a-t-on $a+b+c=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Racine évidente de $3x^2+2x-5$`, prompt: r`Laquelle de ces valeurs est racine évidente du trinôme $3x^2+2x-5$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$0$`, r`$\dfrac{5}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Autre racine d'un trinôme unitaire`, prompt: r`Le trinôme $x^2-7x+6$ admet $1$ pour racine évidente. Quelle est son autre racine ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Condition $a-b+c=0$`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a \ne 0$. Si $a-b+c=0$, quelle racine est évidente et quelle est l'autre racine ?`, type: "qcm", options: [r`$1$ et $-\dfrac{c}{a}$`, r`$-1$ et $\dfrac{c}{a}$`, r`$-1$ et $-\dfrac{c}{a}$`, r`$1$ et $\dfrac{c}{a}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Racine $-1$ et autre racine`, prompt: r`Le trinôme $4x^2-3x-7$ admet $-1$ pour racine évidente. Quelle est son autre racine ?`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 2 },
    { title: r`Vérifier $a-b+c=0$`, prompt: r`Pour $f(x)=2x^2+5x+3$, a-t-on $a-b+c=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Trinômes ayant $1$ pour racine`, prompt: r`Lesquels de ces trinômes admettent $1$ pour racine ?`, type: "multi", options: [r`$x^2-3x+2$`, r`$2x^2+x-3$`, r`$x^2+x-2$`, r`$x^2-2x+3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Autre racine de $5x^2-7x+2$`, prompt: r`Le trinôme $5x^2-7x+2$ admet $1$ pour racine évidente. Quelle est son autre racine ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Factorisation de $3x^2-7x+2$`, prompt: r`Quelle est la forme factorisée dans $\mathbb{R}$ du trinôme $3x^2-7x+2$ ?`, type: "qcm", options: [r`$(3x+1)(x-2)$`, r`$3(x-1)(x-2)$`, r`$(3x-2)(x+1)$`, r`$(3x-1)(x-2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus grande racine`, prompt: r`Le trinôme $2x^2-5x+3$ admet $1$ pour racine évidente. Quelle est sa plus grande racine ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Racine évidente de $x^2-4x+3$`, prompt: r`Le trinôme $x^2-4x+3$ admet-il $1$ pour racine ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Trinômes ayant $-1$ pour racine`, prompt: r`Lesquels de ces trinômes admettent $-1$ pour racine ?`, type: "multi", options: [r`$x^2-3x-4$`, r`$2x^2+5x+3$`, r`$x^2+2x-3$`, r`$x^2-2x+3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Retrouver le terme constant`, prompt: r`Le trinôme $f(x)=2x^2+bx+c$ admet $1$ et $2$ pour racines. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Paramètre pour la racine $1$`, prompt: r`Pour quelle valeur de $m$ le trinôme $2x^2+mx-3$ admet-il $1$ pour racine ?`, type: "qcm", options: [r`$m=1$`, r`$m=-1$`, r`$m=5$`, r`$m=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre pour la racine $-1$`, prompt: r`Pour quelle valeur de $m$ le trinôme $x^2+(m-1)x+3$ admet-il $-1$ pour racine ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Racine $-1$ lorsque $a-b+c=0$`, prompt: r`Si $a-b+c=0$ avec $a \ne 0$, le trinôme $ax^2+bx+c$ admet-il $-1$ pour racine ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés des racines évidentes`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a \ne 0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $a+b+c=0$, alors $1$ est racine et l'autre racine vaut $\dfrac{c}{a}$.`, r`Si $a-b+c=0$, alors $-1$ est racine et l'autre racine vaut $-\dfrac{c}{a}$.`, r`Si $a+b+c=0$, alors $-1$ est racine.`, r`Pour $f(x)=2x^2+4x-6$, on a $2+4-6=0$, donc $f(x)=2(x-1)(x+3)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Autre racine avec un paramètre`, prompt: r`L'équation $x^2+(m-2)x+3=0$ admet $-1$ pour racine. Quelle est son autre racine ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "1re-second-degre-p3-s3": [
    { title: r`Pourquoi $x^2+x+1$ n'est pas factorisable`, prompt: r`Pourquoi le trinôme $x^2+x+1$ ne peut-il pas être factorisé en produit de deux facteurs du premier degré réels ?`, type: "qcm", options: [r`Parce que son discriminant vaut $\Delta=-3<0$.`, r`Parce que son discriminant vaut $\Delta=5>0$.`, r`Parce qu'il admet deux racines réelles distinctes.`, r`Parce que son coefficient dominant est nul.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant de $x^2+x+1$`, prompt: r`Quelle est la valeur du discriminant $\Delta$ du trinôme $x^2+x+1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Racines réelles de $x^2+x+1$`, prompt: r`Le trinôme $x^2+x+1$ admet-il deux racines réelles distinctes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Forme canonique de $x^2+x+1$`, prompt: r`Laquelle de ces écritures est égale à $x^2+x+1$ pour tout réel $x$ ?`, type: "qcm", options: [r`$\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}$`, r`$\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$`, r`$(x+1)^2+1$`, r`$\left(x-\dfrac{1}{2}\right)^2+\dfrac{3}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient oublié`, prompt: r`On écrit $3x^2-11x+6=k\left(x-\dfrac{2}{3}\right)(x-3)$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Factorisation de $2x^2-5x+2$`, prompt: r`Quelle est la factorisation correcte du trinôme $2x^2-5x+2$ ?`, type: "qcm", options: [r`$\left(x-\dfrac{1}{2}\right)(x-2)$`, r`$2\left(x+\dfrac{1}{2}\right)(x-2)$`, r`$2\left(x-\dfrac{1}{2}\right)(x-2)$`, r`$(2x-1)(x+2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Développer sans le coefficient`, prompt: r`Quel est le coefficient de $x$ dans le développement de $\left(x-\dfrac{1}{2}\right)(x-2)$ ?`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 2 },
    { title: r`Signe de $x^2+x+1$`, prompt: r`Pour tout réel $x$, le trinôme $x^2+x+1$ est-il strictement positif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Trinômes non factorisables dans $\mathbb{R}$`, prompt: r`Lesquels de ces trinômes ne peuvent pas être factorisés en produit de deux facteurs du premier degré réels ?`, type: "multi", options: [r`$x^2+x+1$`, r`$x^2-1$`, r`$x^2+2x+5$`, r`$x^2-4x+4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Retrouver un coefficient entier`, prompt: r`Quel coefficient $k$ faut-il placer devant $(x-1)(x-3)$ pour obtenir $4x^2-16x+12$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriétés du contre-exemple`, prompt: r`Pour $f(x)=x^2+x+1$, laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$f(x)=(x+1)^2$ pour tout réel $x$.`, r`$f$ admet deux racines réelles distinctes.`, r`$f(x)=\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}$ pour tout réel $x$.`, r`$\Delta=-3$ et $f(x)>0$ pour tout réel $x$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Discriminant de $2x^2-2x+3$`, prompt: r`Quelle est la valeur du discriminant du trinôme $2x^2-2x+3$ ?`, type: "numeric", answer: { type: "numeric", value: -20 }, difficulty: 3 },
    { title: r`Factorisation réelle impossible`, prompt: r`Le trinôme $2x^2-2x+3$ peut-il s'écrire $a(x-x_1)(x-x_2)$ avec $a$, $x_1$ et $x_2$ réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Écritures vraies de $x^2+x+1$`, prompt: r`Lesquelles de ces affirmations concernant $x^2+x+1$ sont vraies ?`, type: "multi", options: [r`$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$ pour tout réel $x$.`, r`$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}$ pour tout réel $x$.`, r`$x^2+x+1>0$ pour tout réel $x$.`, r`Le discriminant de $x^2+x+1$ vaut $-3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Retrouver la seconde racine`, prompt: r`On sait que $2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-x_2)$. Quelle est la valeur de $x_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Repérer l'erreur de coefficient`, prompt: r`Un élève écrit $2x^2-5x+2=\left(x-\dfrac{1}{2}\right)(x-2)$. Que peut-on dire de cette écriture ?`, type: "qcm", options: [r`Elle est fausse : il manque le facteur $2$, car le développement donne $x^2-\dfrac{5}{2}x+1$.`, r`Elle est correcte car le coefficient dominant vaut $1$.`, r`Elle est correcte car les racines sont $\dfrac{1}{2}$ et $2$.`, r`Elle est fausse car le trinôme n'est pas factorisable dans $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Terme constant et coefficient`, prompt: r`Un trinôme s'écrit $a(x-3)(x+2)$ avec $a \ne 0$ et son terme constant vaut $-30$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Supprimer le coefficient $2$`, prompt: r`Dans l'égalité $2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-2)$, peut-on supprimer le coefficient $2$ placé devant le produit sans changer le trinôme ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Contre-exemple et coefficient oublié`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$x^2+x+1$ n'admet aucune racine réelle car $\Delta=-3<0$.`, r`$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$ pour tout réel $x$.`, r`On peut écrire $x^2+x+1=(x-x_1)(x-x_2)$ avec $x_1$ et $x_2$ réels.`, r`Dans $a(x-x_1)(x-x_2)$, oublier le coefficient $a$ peut modifier le coefficient dominant du trinôme.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Compter les trinômes non factorisables`, prompt: r`Combien y a-t-il d'entiers $k$ dans l'ensemble $\{-3,-2,-1,0,1,2,3\}$ pour lesquels le trinôme $x^2+kx+1$ ne peut pas être factorisé en produit de deux facteurs du premier degré réels ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-second-degre-p4-s0": [
    { title: r`Signe entre les racines`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$, $\Delta>0$ et racines $x_1<x_2$. Sur l'intervalle $]x_1\,;\,x_2[$, le trinôme $f(x)$ :`, type: "qcm", options: [r`a le signe de $a$`, r`a le signe opposé à celui de $a$`, r`est toujours strictement positif`, r`est toujours strictement négatif, car entre les deux racines le trinôme passe sous l'axe des abscisses, quel que soit le signe de $a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Discriminant d'un trinôme`, prompt: r`Soit $f(x)=x^2-5x+6$. Calculer le discriminant $\Delta$ de $f$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe d'un trinôme sans racine`, prompt: r`Vrai ou faux : si $a>0$ et $\Delta<0$, alors le trinôme $f(x)=ax^2+bx+c$ vérifie $f(x)>0$ pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Plus grande racine d'un trinôme`, prompt: r`Soit $f(x)=-2x^2+8x-6$. Résoudre $f(x)=0$ et donner la plus grande des deux racines.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Signe d'un trinôme factorisable`, prompt: r`Soit $f(x)=x^2-4x+3$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f(x)<0$ pour tout $x\in]1\,;\,3[$`, r`$f(x)<0$ pour tout $x\in]-\infty\,;\,1[\cup]3\,;\,+\infty[$`, r`$f(x)>0$ pour tout réel $x$`, r`$f(x)\ge0$ pour tout réel $x$, car le discriminant est positif et un trinôme est toujours du signe de son coefficient dominant $a=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Borne droite de l'ensemble solution`, prompt: r`L'ensemble des solutions de l'inéquation $x^2+x-6>0$ est de la forme $]-\infty\,;\,\alpha[\cup]\beta\,;\,+\infty[$. Que vaut $\beta$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Cas du discriminant nul`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$ et $\Delta=0$, et soit $x_0$ l'unique racine. Alors :`, type: "qcm", options: [r`si $a<0$, alors $f(x)\le0$ pour tout réel $x$, avec $f(x_0)=0$`, r`$f(x)$ change de signe en $x_0$`, r`$f(x)$ est strictement positif pour tout réel $x$`, r`$f(x)$ garde le signe de $a$ pour tout réel $x$, y compris en $x_0$, car $\Delta=0$ signifie que le trinôme ne s'annule jamais`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Inéquation avec un carré parfait`, prompt: r`Résoudre l'inéquation $-x^2+6x-9\ge0$. Donner l'unique solution réelle.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Signe entre les racines, cas général`, prompt: r`Vrai ou faux : si $\Delta>0$ et si $x_1<x_2$ sont les racines de $f(x)=ax^2+bx+c$, alors $f(x)$ est du signe de $a$ pour tout $x\in]x_1\,;\,x_2[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Quatre affirmations sur le signe d'un trinôme`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$ et $\Delta$ son discriminant. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $\Delta<0$, alors $f(x)$ ne s'annule jamais.`, r`Si $\Delta=0$, alors $f(x)$ s'annule en une seule valeur réelle $x_0$.`, r`Si $\Delta>0$, de racines $x_1<x_2$, et $a>0$, alors $f(x)<0$ pour tout $x\in]x_1\,;\,x_2[$.`, r`Si $\Delta>0$, de racines $x_1<x_2$, et $a<0$, alors $f(x)>0$ pour tout $x\in]x_1\,;\,x_2[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grand entier solution`, prompt: r`Résoudre l'inéquation $-2x^2+3x+5>0$. Quel est le plus grand entier relatif solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître un trinôme toujours positif`, prompt: r`Soit $f(x)=x^2-2x+2$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f(x)<0$ pour tout réel $x$`, r`$f(x)$ s'annule en $x=1$ et change de signe en ce point`, r`$f(x)>0$ pour tout réel $x$`, r`$f(x)>0$ seulement pour $x>1$, car le trinôme s'annule en $x=1$ et son signe suit celui de $x-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Entiers solutions d'une inéquation`, prompt: r`Combien d'entiers relatifs $x$ vérifient $x^2-7x+10\le0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Trinôme strictement négatif`, prompt: r`Vrai ou faux : si $a<0$ et $\Delta<0$, alors le trinôme $f(x)=ax^2+bx+c$ vérifie $f(x)<0$ pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Tableau de signe complet`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$, $\Delta>0$ et racines $x_1<x_2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f(x)$ a le signe de $a$ sur $]-\infty\,;\,x_1[\cup]x_2\,;\,+\infty[$.`, r`$f(x)$ a le signe opposé à celui de $a$ sur $]x_1\,;\,x_2[$.`, r`$f(x_1)=f(x_2)=0$.`, r`$f(x)$ garde le signe de $a$ sur tout $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trinôme paramétré toujours positif`, prompt: r`Soit $m$ un réel et $f_m(x)=x^2-2mx+m+2$. L'ensemble des réels $m$ tels que $f_m(x)>0$ pour tout réel $x$ est un intervalle ouvert $]\alpha\,;\,\beta[$. Que vaut $\alpha+\beta$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Condition sur un paramètre`, prompt: r`Soit $m$ un réel et $f(x)=x^2-2(m+1)x+m^2+1$. Pour quelles valeurs de $m$ le trinôme $f(x)$ est-il strictement positif pour tout réel $x$ ?`, type: "qcm", options: [r`$m>0$`, r`$m\ge0$`, r`$m=0$, car le discriminant s'annule en $m=0$ et le trinôme se réduit alors à un carré parfait, ce qui assure la positivité stricte`, r`$m<0$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Longueur de l'intervalle solution`, prompt: r`Soit $f(x)=-2x^2+4x+6$. L'ensemble des solutions de $f(x)>0$ est un intervalle ouvert $]\alpha\,;\,\beta[$. Que vaut $\beta-\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Aucune valeur entière ne convient`, prompt: r`Pour combien de valeurs entières de $m$ le trinôme $(m-1)x^2+2mx+3$ est-il strictement positif pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Synthèse sur le signe d'un trinôme`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$ et $\Delta$ son discriminant. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $a>0$ et $\Delta<0$, alors $f(x)>0$ pour tout réel $x$.`, r`Si $a<0$ et $\Delta\le0$, alors $f(x)\le0$ pour tout réel $x$.`, r`Si $\Delta>0$, alors $f(x)$ change de signe en chacune de ses deux racines $x_1$ et $x_2$.`, r`Si $\Delta=0$, alors $f(x)=0$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p4-s1": [
    { title: r`Première étape de la méthode`, prompt: r`Pour résoudre l'inéquation $3x^2-2x+1\ge 5x-4$, quelle est la première étape correcte ?`, type: "qcm", options: [r`Tout ramener dans le membre de gauche : $3x^2-7x+5\ge0$`, r`Tout ramener dans le membre de gauche : $3x^2+3x-3\ge0$`, r`Étudier séparément $3x^2-2x+1\ge0$ et $5x-4\ge0$`, r`Il faut d'abord calculer le discriminant de $3x^2-2x+1$ et celui de $5x-4$, puis comparer les deux trinômes sur un même tableau de signes, car une inéquation avec $x$ des deux côtés ne se ramène jamais à une seule inéquation du second degré`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inéquation $x^2-9\le0$`, prompt: r`Résoudre l'inéquation $x^2-9\le0$. Quel est le plus grand entier solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ramener dans le membre de gauche`, prompt: r`Vrai ou faux : pour résoudre $x^2+3x<2x-4$, on peut tout ramener dans le membre de gauche et obtenir $x^2+x+4<0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme des bornes d'un intervalle solution`, prompt: r`L'ensemble des solutions de $x^2-5x+4<0$ est un intervalle ouvert $]\alpha\,;\,\beta[$. Que vaut $\alpha+\beta$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Inéquation avec une racine double`, prompt: r`L'ensemble des solutions de l'inéquation $x^2+2x+1\le0$ est :`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\varnothing$`, r`$\{-1\}$`, r`$]-\infty\,;\,-1]$, car le trinôme est négatif ou nul avant sa racine double, et comme le coefficient dominant est positif, la parabole reste sous l'axe des abscisses sur toute cette demi-droite`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus petit entier positif solution`, prompt: r`Résoudre l'inéquation $2x^2-3x-5\ge0$. Quel est le plus petit entier strictement positif solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Intervalle solution d'une inéquation`, prompt: r`Soit $f(x)=x^2-2x-3$. L'ensemble des solutions de l'inéquation $f(x)\le0$ est :`, type: "qcm", options: [r`$[-1\,;\,3]$`, r`$]-\infty\,;\,-1[\cup]3\,;\,+\infty[$`, r`$[-3\,;\,1]$`, r`$]-\infty\,;\,-1]\cup[3\,;\,+\infty[$, car le trinôme est négatif à l'extérieur de ses racines $-1$ et $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des entiers solutions`, prompt: r`Résoudre l'inéquation $4x-x^2\ge0$. Quelle est la somme des entiers relatifs solutions ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Réunion ou intervalle`, prompt: r`Vrai ou faux : l'ensemble des solutions de $x^2-2x-8\le0$ est la réunion $]-\infty\,;\,-2]\cup[4\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Quatre affirmations sur les ensembles solutions`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$, $\Delta>0$ et racines $x_1<x_2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $a>0$, l'ensemble des solutions de $f(x)\le0$ est $[x_1\,;\,x_2]$.`, r`Si $a<0$, l'ensemble des solutions de $f(x)\le0$ est $]-\infty\,;\,x_1]\cup[x_2\,;\,+\infty[$.`, r`Si $a<0$, l'ensemble des solutions de $f(x)>0$ est $]x_1\,;\,x_2[$.`, r`Si $a>0$, l'ensemble des solutions de $f(x)>0$ est $]x_1\,;\,x_2[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre d'entiers solutions`, prompt: r`Résoudre l'inéquation $3x^2+2x-8<0$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Inéquation avec des racines irrationnelles`, prompt: r`L'inéquation $-x^2+4x-1\ge0$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-\infty\,;\,2-\sqrt3]\cup[2+\sqrt3\,;\,+\infty[$`, r`$[2-\sqrt3\,;\,2+\sqrt3]$`, r`$[2-\sqrt3\,;\,2+\sqrt3[$`, r`$[2-\sqrt3\,;\,+\infty[$, car le trinôme est positif à partir de sa plus grande racine $2+\sqrt3$ et négatif avant`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des bornes avec des racines irrationnelles`, prompt: r`L'ensemble des solutions de $x^2+5x+3\ge0$ est de la forme $]-\infty\,;\,\alpha]\cup[\beta\,;\,+\infty[$. Que vaut $\alpha+\beta$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Mise sous forme canonique`, prompt: r`Vrai ou faux : pour résoudre $2x^2-3\le x$, on peut tout ramener dans le membre de gauche et obtenir $2x^2-x-3\le0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Ensembles solutions possibles`, prompt: r`Parmi les ensembles suivants, lesquels peuvent être l'ensemble des solutions d'une inéquation $ax^2+bx+c\le0$ avec $a\ne0$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$[-2\,;\,5]$`, r`$]-\infty\,;\,-2]\cup[5\,;\,+\infty[$`, r`$\varnothing$`, r`$]2\,;\,5]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Deux trinômes dans la même inéquation`, prompt: r`Résoudre l'inéquation $x^2-3x+1\ge -x^2+2x-1$. L'ensemble des solutions est de la forme $]-\infty\,;\,\alpha]\cup[\beta\,;\,+\infty[$. Que vaut $\alpha+\beta$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Inéquation strictement positive avec une racine double`, prompt: r`L'ensemble des solutions de l'inéquation $x^2-6x+9>0$ est :`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\varnothing$`, r`$]3\,;\,+\infty[$, car un carré est toujours positif ou nul, donc l'inéquation est vérifiée par tout réel strictement supérieur à la racine double $3$`, r`$\mathbb{R}\setminus\{3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nombre d'entiers solutions après développement`, prompt: r`Résoudre l'inéquation $x^2-2x-8\le2x+1$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Simplification par développement`, prompt: r`Résoudre l'inéquation $(2x-1)^2\ge5x^2-4x$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Synthèse sur les ensembles solutions`, prompt: r`Soit $f(x)=ax^2+bx+c$ avec $a\ne0$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $a>0$ et $\Delta<0$, alors l'inéquation $f(x)\le0$ n'a aucune solution.`, r`Si $a<0$ et $\Delta<0$, alors l'inéquation $f(x)\ge0$ n'a aucune solution.`, r`Si $a>0$ et $\Delta=0$, alors l'inéquation $f(x)\le0$ a pour ensemble de solutions $\{x_0\}$, où $x_0$ est la racine double.`, r`Si $a>0$ et $\Delta>0$, alors l'inéquation $f(x)\le0$ a pour ensemble de solutions $]-\infty\,;\,x_1]\cup[x_2\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p4-s2": [
    { title: r`Valeur interdite d'un quotient`, prompt: r`Pour résoudre l'inéquation $\frac{(x-2)(x+1)}{x-4}\ge0$, que faut-il faire de la valeur $x=4$ ?`, type: "qcm", options: [r`On l'inclut dans l'ensemble des solutions, car le numérateur s'annule en $x=4$`, r`On l'exclut de l'ensemble des solutions et on place une double barre en $x=4$ dans le tableau de signes`, r`On l'inclut dans l'ensemble des solutions si et seulement si l'inégalité est large`, r`On peut l'oublier, car un quotient garde le signe de son numérateur pour toute valeur de $x$, y compris celles qui annulent le dénominateur`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grand entier négatif solution`, prompt: r`Résoudre l'inéquation $\frac{x-3}{x+1}\ge0$. Quel est le plus grand entier strictement négatif solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Valeurs interdites`, prompt: r`Vrai ou faux : dans un quotient $\frac{A(x)}{B(x)}$, les valeurs qui annulent le dénominateur $B(x)$ sont des valeurs interdites que l'on exclut toujours de l'ensemble des solutions. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Longueur de l'intervalle solution`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{x-1}{x+2}\le0$ est un intervalle de la forme $]\alpha\,;\,\beta]$. Que vaut $\beta-\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Intervalle solution d'un quotient`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{x-2}{x+1}<0$ est :`, type: "qcm", options: [r`$]-1\,;\,2[$`, r`$]-\infty\,;\,-1[\cup]2\,;\,+\infty[$`, r`$[-1\,;\,2]$`, r`$]2\,;\,+\infty[$, car le quotient est du signe de $x-2$ sur tout son domaine de définition`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quotient et factorisation`, prompt: r`Résoudre l'inéquation $\frac{(x-1)(x+3)}{x-2}\le0$. Combien d'entiers relatifs de l'intervalle $[-5\,;\,5]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Dénominateur carré`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{(x-2)(x+5)}{(x-1)^2}\le0$ est :`, type: "qcm", options: [r`$[-5\,;\,2]$`, r`$]-\infty\,;\,-5]\cup[2\,;\,+\infty[$`, r`$[-5\,;\,1[\cup]1\,;\,2]$`, r`$[-5\,;\,2]$, car $(x-1)^2>0$ pour tout $x\ne1$ et le quotient est nul en $x=1$, qui est donc solution de l'inéquation large`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur interdite dans une réunion`, prompt: r`Vrai ou faux : l'inéquation $\frac{x+4}{x-1}\ge0$ a pour ensemble de solutions $]-\infty\,;\,-4]\cup[1\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Quotient comparé à un nombre`, prompt: r`Résoudre l'inéquation $\frac{2x-1}{x+3}\ge1$. Quel est le plus petit entier strictement positif solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Règles du tableau de signes d'un quotient`, prompt: r`Parmi les règles suivantes pour résoudre une inéquation quotient $\frac{A(x)}{B(x)}\le0$, lesquelles sont correctes ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`On place une double barre dans le tableau de signes sous chaque valeur qui annule $B(x)$.`, r`On exclut toujours de l'ensemble des solutions les valeurs qui annulent $B(x)$.`, r`Si $B(x)<0$ sur un intervalle, le signe du quotient sur cet intervalle est le signe opposé à celui de $A(x)$.`, r`On peut multiplier les deux membres par $B(x)$ sans discussion, car le quotient garde le même signe que $A(x)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient avec numérateur factorisable`, prompt: r`Résoudre l'inéquation $\frac{x^2-4}{x-1}\ge0$. Quelle est la somme des entiers relatifs solutions compris entre $-3$ et $4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Carré au dénominateur et valeur interdite`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{x^2-3x+2}{(x+1)^2}>0$ est :`, type: "qcm", options: [r`$]-\infty\,;\,-1[\cup]-1\,;\,1[\cup]2\,;\,+\infty[$`, r`$]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$]1\,;\,2[$`, r`$]-\infty\,;\,1[\cup]2\,;\,+\infty[$, car $(x+1)^2\ge0$ pour tout réel $x$ et l'inégalité stricte écarte seulement les valeurs $1$ et $2$ qui annulent le numérateur`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplification et inéquation`, prompt: r`Vrai ou faux : l'inéquation $\frac{x^2-5x+6}{x-2}\ge0$ a pour ensemble de solutions $]-\infty\,;\,2[\cup[3\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme des entiers solutions d'un quotient comparé à 2`, prompt: r`Résoudre l'inéquation $\frac{x+2}{x-3}\le2$. Quelle est la somme des entiers relatifs solutions compris entre $0$ et $10$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Domaine de définition et simplification`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`L'ensemble de définition de $x\mapsto\frac{x^2-4}{x-2}$ est $\mathbb{R}\setminus\{2\}$.`, r`Pour tout réel $x\ne2$, on a $\frac{x^2-4}{x-2}=x+2$.`, r`L'inéquation $\frac{x^2-4}{x-2}\ge0$ équivaut à $x+2\ge0$, donc a pour ensemble de solutions $[-2\,;\,+\infty[$.`, r`L'inéquation $\frac{x^2-9}{x-3}\le0$ a pour ensemble de solutions $]-\infty\,;\,-3]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Quotient de deux trinômes`, prompt: r`Résoudre l'inéquation $\frac{x^2-3x-4}{x^2-4}\ge0$. Combien d'entiers relatifs de l'intervalle $[-5\,;\,5]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Carré au numérateur et solution isolée`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{x^2-4x+4}{x-1}\le0$ est :`, type: "qcm", options: [r`$]-\infty\,;\,1[\cup\{2\}$`, r`$]-\infty\,;\,1[$`, r`$]-\infty\,;\,1]\cup\{2\}$`, r`$]-\infty\,;\,1]\cup\{2\}$, car le numérateur est un carré qui s'annule en $x=2$ et le quotient s'annule aussi en $x=1$ lorsque le dénominateur s'annule`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Quotient avec deux valeurs interdites`, prompt: r`Résoudre l'inéquation $\frac{x+1}{x^2-9}\le0$. Quelle est la somme des entiers relatifs solutions compris entre $-5$ et $5$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 5 },
    { title: r`Somme des entiers solutions d'un quotient comparé à 3`, prompt: r`Résoudre l'inéquation $\frac{2x+1}{x-2}>3$. Quelle est la somme des entiers relatifs solutions ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 6 },
    { title: r`Synthèse sur les quotients`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`L'ensemble des solutions de l'inéquation $\frac{x^2-1}{x-1}\le0$ est $[-1\,;\,1]$, car pour tout réel $x$ le quotient se simplifie en $x+1$, qui est négatif ou nul pour $x\le-1$.`, r`Pour tout réel $x\ne1$, on a $\frac{x^2-1}{x-1}=x+1$.`, r`L'ensemble des solutions de l'inéquation $\frac{(x-1)(x+2)}{x-2}\ge0$ est $[-2\,;\,1]\cup]2\,;\,+\infty[$.`, r`L'inéquation $\frac{3}{x-2}<0$ a pour ensemble de solutions $]2\,;\,+\infty[$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
  ],
  "1re-second-degre-p5-s0": [
    { title: r`Équation dégénérée`, prompt: r`Soit $m$ un réel. Combien de solutions réelles l'équation $(m-2)x^2+3x-1=0$ admet-elle lorsque $m=2$ ?`, type: "qcm", options: [r`Aucune solution réelle, car le coefficient de $x^2$ est nul et l'équation n'est plus du second degré, donc elle n'a pas de solution`, r`Deux solutions réelles distinctes`, r`Une seule solution réelle, $x=\frac13$`, r`Une infinité de solutions réelles`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur du paramètre qui annule le coefficient dominant`, prompt: r`Soit $m$ un réel. Pour quelle valeur de $m$ l'équation $(m-3)x^2+2x-5=0$ n'est-elle plus une équation du second degré ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Degré d'une équation paramétrée`, prompt: r`Vrai ou faux : l'équation $(m-4)x^2+5x-2=0$ devient une équation du premier degré lorsque $m=4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Racine double`, prompt: r`Soit $m$ un réel. Pour quelle valeur de $m$ le trinôme $x^2-2x+m$ admet-il une racine double ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Condition d'existence d'une racine double`, prompt: r`L'équation $(m+2)x^2-3x+1=0$ admet une racine double lorsque :`, type: "qcm", options: [r`$m=\frac14$`, r`$m=-\frac14$`, r`$m=4$`, r`$m=-2$, car le coefficient de $x^2$ s'annule et l'équation du premier degré obtenue possède alors une racine double`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de valeurs entières du paramètre`, prompt: r`L'équation $x^2-4x+m=0$ admet deux solutions réelles distinctes si et seulement si $m<4$. Combien de valeurs entières de $m$ dans l'intervalle $[-5\,;\,5]$ donnent deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Racines d'un trinôme paramétré`, prompt: r`Pour quelles valeurs de $m$ le trinôme $(m-2)x^2+4x+1$ admet-il deux racines réelles distinctes ?`, type: "qcm", options: [r`$m<6$`, r`$m>6$`, r`$m<6$ et $m\ne2$`, r`$m<2$, car le coefficient dominant doit être négatif pour que la parabole coupe l'axe des abscisses en deux points distincts`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cas dégénéré oublié`, prompt: r`Vrai ou faux : pour tout réel $m\le2$, l'équation $(m-2)x^2+2mx+1=0$ admet deux solutions réelles distinctes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Paramètre et racine connue`, prompt: r`Soit $m$ un réel. L'équation $x^2-mx+6=0$ admet $x=2$ comme solution. Que vaut $m$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Discussion d'une équation paramétrée`, prompt: r`Soit $m$ un réel et l'équation $(m-3)x^2+2x-1=0$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $m=3$, l'équation admet exactement une solution réelle.`, r`Si $m\ne3$, le discriminant vaut $\Delta=4(m-2)$.`, r`Si $m<2$, l'équation admet deux solutions réelles distinctes.`, r`Si $m>2$ et $m\ne3$, l'équation admet deux solutions réelles distinctes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Paramètre et nombre de solutions`, prompt: r`Soit $m$ un réel. Combien de valeurs entières de $m$ dans l'intervalle $[-4\,;\,4]$ rendent l'équation $(m-1)x^2-2mx+m+2=0$ du second degré avec deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Condition de deux racines distinctes`, prompt: r`L'équation $(m-1)x^2-2mx+m+2=0$ admet deux solutions réelles distinctes si et seulement si :`, type: "qcm", options: [r`$m<2$`, r`$m<2$ et $m\ne1$`, r`$m>2$`, r`$m>1$ et $m\ne2$, car il faut que le coefficient dominant $m-1$ soit strictement positif et que le discriminant $4(2-m)$ soit strictement positif pour obtenir deux points d'intersection avec l'axe des abscisses`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Discriminant constant et solutions`, prompt: r`Vrai ou faux : l'équation $x^2-2mx+m^2+1=0$ admet deux solutions réelles distinctes pour toute valeur de $m$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme des bornes d'un intervalle de paramètres`, prompt: r`Soit $m$ un réel. L'équation $x^2+2mx+m+2=0$ admet deux solutions réelles distinctes si et seulement si $m\in]-\infty\,;\,\alpha[\cup]\beta\,;\,+\infty[$. Que vaut $\alpha+\beta$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Discussion complète d'une équation`, prompt: r`Soit $m$ un réel et l'équation $(m+1)x^2-2x+m=0$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $m=-1$, l'équation admet exactement une solution réelle.`, r`Pour $m\ne-1$, le discriminant vaut $\Delta=4(1-m-m^2)$.`, r`Pour $m=1$, l'équation admet deux solutions réelles distinctes.`, r`Pour $m=0$, l'équation admet deux solutions réelles distinctes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Racines positives`, prompt: r`Soit $m$ un réel. L'équation $x^2-(m+2)x+2m-3=0$ admet deux racines réelles distinctes positives. Quel est le plus petit entier relatif $m$ vérifiant cette condition ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Signe des racines`, prompt: r`Pour quelles valeurs de $m$ l'équation $x^2-2(m-1)x+m^2-3=0$ admet-elle deux racines réelles distinctes positives ?`, type: "qcm", options: [r`$1<m<2$`, r`$-\sqrt3<m<2$`, r`$1<m<2$, car la somme des racines vaut $2(m-1)$ et doit être strictement positive, tandis que le produit $m^2-3$ est automatiquement positif dès que $m>1$`, r`$\sqrt3<m<2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Produit des paramètres donnant une racine double`, prompt: r`Soit $m$ un réel. Pour quelles valeurs de $m$ l'équation $(m+2)x^2-2mx+1=0$ admet-elle une racine double ? Donner le produit de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Inéquation vraie pour tout réel`, prompt: r`Combien de valeurs entières de $m$ rendent l'inéquation $(m-2)x^2+2mx+1\le0$ vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Synthèse sur les équations paramétrées`, prompt: r`Soit $m$ un réel et l'équation $(m+1)x^2+2(m-1)x+m-2=0$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $m=3$, l'équation admet deux solutions réelles distinctes.`, r`Pour $m\ne-1$, le discriminant vaut $\Delta=4(3-m)$.`, r`L'équation admet deux solutions réelles distinctes si et seulement si $m<3$.`, r`Pour $m=0$, les deux racines sont de signes contraires.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p6-s0": [
    { title: r`Forme canonique`, prompt: r`La forme canonique du trinôme $f(x)=x^2-6x+5$ est :`, type: "qcm", options: [r`$(x-3)^2+4$`, r`$(x+3)^2-4$`, r`$(x-3)^2-4$`, r`$(x-3)^2+14$, car en complétant le carré on ajoute $9$ à la constante $5$ au lieu de le retrancher`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Abscisse du sommet`, prompt: r`Le trinôme $f(x)=2x^2-8x+3$ admet un minimum. Pour quelle valeur de $x$ ce minimum est-il atteint ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Lecture de la forme canonique`, prompt: r`Vrai ou faux : la fonction $f(x)=-3(x-4)^2+7$ admet un maximum égal à $7$ atteint pour $x=4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Minimum d'un trinôme`, prompt: r`Parmi tous les réels $x$, le trinôme $f(x)=x^2+4x-1$ atteint un minimum. Quelle est la valeur de ce minimum ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Maximum d'un trinôme`, prompt: r`Le trinôme $f(x)=-x^2+6x-2$ admet un maximum. Que vaut ce maximum ?`, type: "qcm", options: [r`$9$`, r`$7$`, r`$-2$`, r`$25$, car on calcule $3^2+6\times3-2=25$ en oubliant le signe moins devant $x^2$, alors que le sommet est bien atteint en $x=3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit maximal à somme fixée`, prompt: r`Parmi tous les couples de réels $(x,y)$ tels que $x+y=12$, quelle est la valeur maximale du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 2 },
    { title: r`Bénéfice maximal`, prompt: r`Une entreprise fabrique $x$ objets, avec $0\le x\le 15$, et son bénéfice en euros est donné par $B(x)=-2x^2+40x-150$. Quel est le bénéfice maximal ?`, type: "qcm", options: [r`$100$ euros`, r`$150$ euros`, r`$200$ euros, car on remplace $x$ par $10$ dans $-2x^2+40x$ en oubliant de retrancher les $150$`, r`$50$ euros`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Signe d'un trinôme`, prompt: r`Vrai ou faux : le trinôme $f(x)=-x^2+8x-12$ est positif ou nul pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Aire maximale d'un rectangle de périmètre fixé`, prompt: r`Un rectangle a pour périmètre $28$ m. Quelle est son aire maximale, en mètres carrés ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 3 },
    { title: r`Propriétés de la forme canonique`, prompt: r`Soit $f(x)=a(x-\alpha)^2+\beta$ la forme canonique d'un trinôme avec $a\ne0$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $a>0$, $f$ admet un minimum égal à $\beta$ atteint en $x=\alpha$.`, r`Si $a<0$, $f$ admet un maximum égal à $\beta$ atteint en $x=\alpha$.`, r`Si $a>0$, $f$ admet un maximum égal à $\beta$ atteint en $x=\alpha$.`, r`L'abscisse du sommet de la parabole est $\alpha=-\frac{b}{2a}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Bénéfice maximal après modélisation`, prompt: r`Une entreprise fabrique et vend $x$ objets, avec $0\le x\le 40$. Le coût de production est $C(x)=x^2-15x+200$ et le prix de vente unitaire est $45$ euros. Le bénéfice est $B(x)=45x-C(x)$. Quel est le bénéfice maximal, en euros ?`, type: "numeric", answer: { type: "numeric", value: 700 }, difficulty: 3 },
    { title: r`Minimum sur un intervalle`, prompt: r`Soit $f(x)=x^2-8x+20$ définie sur l'intervalle $[0\,;\,2]$. Quel est le minimum de $f$ sur cet intervalle ?`, type: "qcm", options: [r`$4$`, r`$20$`, r`$8$`, r`$4$, car le sommet de la parabole est atteint en $x=4$ et le minimum de $f$ sur $\mathbb{R}$ vaut $f(4)=4$, sans vérifier que $4$ n'appartient pas à l'intervalle $[0\,;\,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Sens de variation`, prompt: r`Vrai ou faux : la fonction $f(x)=x^2-4x+7$ est croissante sur l'intervalle $[0\,;\,2]$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Enclos rectangulaire adossé à un mur`, prompt: r`On dispose de $80$ mètres de grillage pour clôturer un terrain rectangulaire en utilisant un mur comme quatrième côté. Quelle aire maximale peut atteindre le terrain, en mètres carrés ?`, type: "numeric", answer: { type: "numeric", value: 800 }, difficulty: 4 },
    { title: r`Étapes d'une optimisation`, prompt: r`Pour optimiser une grandeur $G(x)$ modélisée par un trinôme sur un intervalle $I$, parmi les étapes suivantes, lesquelles sont correctes ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`On précise l'intervalle de variation de $x$ avant d'optimiser.`, r`On met le trinôme sous forme canonique pour lire $\alpha$ et $\beta$.`, r`Si le sommet d'abscisse $\alpha$ n'appartient pas à l'intervalle $I$, l'extremum sur $I$ est toujours atteint au sommet.`, r`Si $\alpha\notin I$, on utilise la monotonie de la fonction sur $I$ pour déterminer l'extremum aux bords.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Optimisation avec contrainte entière`, prompt: r`Une entreprise fabrique $x$ objets, où $x$ est un entier tel que $0\le x\le 20$, et réalise un bénéfice en euros donné par $B(x)=-2x^2+29x-40$. Quel est le bénéfice maximal ?`, type: "numeric", answer: { type: "numeric", value: 65 }, difficulty: 4 },
    { title: r`Maximum sur un intervalle`, prompt: r`Soit $f(x)=-x^2+6x-5$ définie sur l'intervalle $[4\,;\,7]$. Quel est le maximum de $f$ sur cet intervalle ?`, type: "qcm", options: [r`$4$`, r`$3$`, r`$-12$`, r`$4$, car le maximum de $f$ sur $\mathbb{R}$ est $f(3)=4$ atteint au sommet d'abscisse $3$, sans vérifier que $3$ appartient à l'intervalle $[4\,;\,7]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Maximum d'un bénéfice sur un intervalle restreint`, prompt: r`Une entreprise produit $x$ objets, avec $6\le x\le 20$. Son bénéfice, en centaines d'euros, est $B(x)=-x^2+10x-9$. Quelle est la valeur maximale de $B(x)$ sur cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Produit maximal sous contrainte linéaire`, prompt: r`Parmi tous les couples de réels $(x,y)$ tels que $2x+y=18$, quelle est la valeur maximale du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 40.5 }, difficulty: 6 },
    { title: r`Synthèse sur l'optimisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $G(x)=a(x-\alpha)^2+\beta$ avec $a<0$ et $\alpha\in I$, alors le maximum de $G$ sur $I$ vaut $\beta$.`, r`Si $a>0$ et $\alpha\notin I$, le minimum de $G$ sur $I$ peut être atteint à une borne de $I$.`, r`Si $G(x)=-2(x-3)^2+10$ sur $[5\,;\,8]$, alors le maximum de $G$ sur $[5\,;\,8]$ est $10$.`, r`Si $G(x)=x^2-4x+1$ sur $[0\,;\,1]$, alors le minimum de $G$ sur $[0\,;\,1]$ est $-3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-second-degre-p7-s0": [
    { title: r`Équation associée au système`, prompt: r`Pour $x+y=5$ et $xy=6$, quelle équation du second degré les réels $x$ et $y$ vérifient-ils ?`, type: "qcm", options: [r`$t^2 - 5t + 6 = 0$`, r`$t^2 + 5t + 6 = 0$`, r`$t^2 - 5t - 6 = 0$`, r`$t^2 + 6t + 5 = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande valeur pour somme 5 et produit 6`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=5$ et $xy=6$. Quelle est la plus grande des deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Nombre de couples solutions`, prompt: r`Combien de couples ordonnés $(x\,;y)$ de réels vérifient le système $x+y=4$ et $xy=3$ ?`, type: "qcm", options: [r`1`, r`2`, r`4`, r`0`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés du système somme-produit`, prompt: r`Pour deux réels $x$ et $y$ de somme $S$ et de produit $P$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$x$ et $y$ sont racines de $t^2 - S t + P = 0$.`, r`Le système admet des solutions réelles si et seulement si $S^2 - 4P \ge 0$.`, r`Si les racines $t_1$ et $t_2$ sont distinctes, les solutions sont $(t_1\,;t_2)$ et $(t_2\,;t_1)$.`, r`Le système admet toujours deux couples solutions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite valeur pour somme 7 et produit 12`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=7$ et $xy=12$. Quelle est la plus petite des deux valeurs ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Plus grande valeur pour somme 8 et produit 15`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=8$ et $xy=15$. Quelle est la plus grande des deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Produit à partir de la somme et des carrés`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=6$ et $x^2+y^2=20$. Quelle est la valeur de $xy$ ?`, type: "qcm", options: [r`16`, r`28`, r`8`, r`4`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Système somme 7 et carrés 25`, prompt: r`Pour le système $x+y=7$ et $x^2+y^2=25$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$xy=12$`, r`$x$ et $y$ sont racines de $t^2-7t+12=0$`, r`Les solutions sont $(3\,;4)$ et $(4\,;3)$`, r`$xy=24$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit pour somme 10 et carrés 58`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=10$ et $x^2+y^2=58$. Quelle est la valeur de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Plus grande valeur pour somme 9 et produit 14`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=9$ et $xy=14$. Quelle est la plus grande des deux valeurs ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 3 },
    { title: r`Plus grande valeur pour somme 12 et carrés 74`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=12$ et $x^2+y^2=74$. Quelle est la plus grande des deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Système sans solution réelle`, prompt: r`Combien de couples ordonnés de réels vérifient le système $x+y=3$ et $xy=5$ ?`, type: "qcm", options: [r`1`, r`2`, r`4`, r`0`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Conditions d'existence de solutions`, prompt: r`Pour quels couples $(S\,;P)$ le système $x+y=S$ et $xy=P$ admet-il au moins une solution réelle ?`, type: "multi", options: [r`$S=5$ et $P=6$`, r`$S=4$ et $P=5$`, r`$S=6$ et $P=9$`, r`$S=2$ et $P=3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Produit pour somme 11 et carrés 61`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=11$ et $x^2+y^2=61$. Quelle est la valeur de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Système avec racine double`, prompt: r`Combien de couples ordonnés distincts $(x\,;y)$ de réels vérifient le système $x+y=6$ et $xy=9$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 4 },
    { title: r`Somme des cubes`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=5$ et $x^2+y^2=13$. Quelle est la valeur de $x^3+y^3$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 4 },
    { title: r`Somme des cubes pour somme 4 et carrés 10`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=4$ et $x^2+y^2=10$. Quelle est la valeur de $x^3+y^3$ ?`, type: "qcm", options: [r`28`, r`40`, r`22`, r`64`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés pour somme 5 et produit 4`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=5$ et $xy=4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont $(1\,;4)$ et $(4\,;1)$.`, r`$x^2+y^2=17$`, r`$x^3+y^3=65$`, r`$x^2+y^2=25$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Paramètre pour une solution unique`, prompt: r`Pour quelle valeur du réel $m$ le système $x+y=4$ et $xy=m$ admet-il un unique couple ordonné solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Écart entre les deux valeurs`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=10$ et $xy=24$, avec $y>x$. Quelle est la valeur de $y-x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-second-degre-p7-s1": [
    { title: r`Équation obtenue par substitution`, prompt: r`En substituant $y=x+1$ dans $x^2+y^2=5$, quelle équation obtient-on pour $x$ ?`, type: "qcm", options: [r`$x^2+x-2=0$`, r`$x^2+x+2=0$`, r`$x^2-x-2=0$`, r`$x^2+2x-4=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande valeur de x pour y = x + 1`, prompt: r`On résout le système $y=x+1$ et $x^2+y^2=5$. Quelle est la plus grande valeur de $x$ parmi les solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Couples solutions de y = x + 1 et x^2 + y^2 = 5`, prompt: r`Quels couples $(x\,;y)$ sont solutions du système $y=x+1$ et $x^2+y^2=5$ ?`, type: "qcm", options: [r`$(1\,;2)$ uniquement`, r`$(1\,;2)$ et $(-2\,;-1)$`, r`$(-2\,;-1)$ uniquement`, r`$(1\,;2)$ et $(2\,;1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Étapes de la substitution`, prompt: r`Pour résoudre le système $y=x+1$ et $x^2+y^2=5$ par substitution, quelles étapes sont correctes ?`, type: "multi", options: [r`On remplace $y$ par $x+1$ dans la seconde équation.`, r`On obtient $x^2+(x+1)^2=5$.`, r`On résout l'équation du second degré obtenue en $x$.`, r`On remplace $x$ par $y+1$ dans la seconde équation.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite valeur de x pour y = x + 1`, prompt: r`Quelle est la plus petite valeur de $x$ solution du système $y=x+1$ et $x^2+y^2=5$ ?`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 2 },
    { title: r`Plus grande valeur de x pour y = 2x`, prompt: r`On résout le système $y=2x$ et $x^2+y^2=5$. Quelle est la plus grande valeur de $x$ parmi les solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Couples solutions de y = x - 1 et x^2 + y^2 = 5`, prompt: r`Quels couples $(x\,;y)$ sont solutions du système $y=x-1$ et $x^2+y^2=5$ ?`, type: "qcm", options: [r`$(2\,;1)$ et $(1\,;2)$`, r`$(-1\,;-2)$ et $(1\,;0)$`, r`$(2\,;1)$ et $(-1\,;-2)$`, r`$(2\,;1)$ uniquement, sans autre couple`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés du système y = x - 1`, prompt: r`Pour le système $y=x-1$ et $x^2+y^2=5$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En substituant, on obtient $x^2-x-2=0$.`, r`Les solutions sont $(2\,;1)$ et $(-1\,;-2)$.`, r`La somme des valeurs de $x$ solutions vaut $1$.`, r`Le système n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grande valeur de x pour y = x + 2 et xy = 3`, prompt: r`On résout le système $y=x+2$ et $xy=3$. Quelle est la plus grande valeur de $x$ parmi les solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Nombre de couples pour y = 3x`, prompt: r`Combien de couples ordonnés $(x\,;y)$ de réels vérifient le système $y=3x$ et $x^2+y^2=10$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`Somme des ordonnées pour y = x + 3`, prompt: r`Pour le système $y=x+3$ et $x^2+y^2=17$, quelle est la somme des valeurs de $y$ dans les couples solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Couples solutions de y = x + 3 et x^2 + y^2 = 17`, prompt: r`Quels couples $(x\,;y)$ sont solutions du système $y=x+3$ et $x^2+y^2=17$ ?`, type: "qcm", options: [r`$(1\,;4)$ et $(4\,;1)$`, r`$(-4\,;-1)$ uniquement`, r`$(1\,;4)$ uniquement, sans autre solution`, r`$(1\,;4)$ et $(-4\,;-1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés du système y = x + 3`, prompt: r`Pour le système $y=x+3$ et $x^2+y^2=17$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En substituant, on obtient $x^2+3x-4=0$.`, r`Les solutions sont $(1\,;4)$ et $(-4\,;-1)$.`, r`La somme des valeurs de $x$ solutions vaut $-3$.`, r`Le système admet une seule solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des abscisses pour y = 2x - 1`, prompt: r`Pour le système $y=2x-1$ et $x^2+y^2=2$, quelle est la somme des valeurs de $x$ dans les couples solutions ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
    { title: r`Plus petite valeur de x pour y = x + 1 et xy = 6`, prompt: r`Quelle est la plus petite valeur de $x$ solution du système $y=x+1$ et $xy=6$ ?`, type: "short", answer: { type: "short", accepted: ["-3"] }, difficulty: 4 },
    { title: r`Somme des abscisses pour y = x + 1 et x^2 + y^2 = 25`, prompt: r`Pour le système $y=x+1$ et $x^2+y^2=25$, quelle est la somme des valeurs de $x$ dans les couples solutions ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Couples solutions de y = x + 1 et x^2 + y^2 = 25`, prompt: r`Quels couples $(x\,;y)$ sont solutions du système $y=x+1$ et $x^2+y^2=25$ ?`, type: "qcm", options: [r`$(3\,;4)$ et $(-4\,;-3)$`, r`$(3\,;4)$ et $(4\,;3)$`, r`$(-4\,;-3)$ uniquement`, r`$(3\,;4)$ uniquement, sans autre solution`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés du système y = x + 1 et x^2 + y^2 = 25`, prompt: r`Pour le système $y=x+1$ et $x^2+y^2=25$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En substituant, on obtient $x^2+x-12=0$.`, r`Les solutions sont $(3\,;4)$ et $(-4\,;-3)$.`, r`La somme des valeurs de $x$ solutions vaut $-1$.`, r`Le système admet une seule solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Paramètre pour une solution unique`, prompt: r`Pour quelle valeur du réel $m$ le système $y=x+1$ et $x^2+y^2=m$ admet-il un unique couple ordonné solution ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Plus grande ordonnée pour y = 2x`, prompt: r`Pour le système $y=2x$ et $x^2+y^2=20$, quelle est la plus grande valeur de $y$ dans les couples solutions ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 6 },
  ],
  "1re-second-degre-p7-s2": [
    { title: r`Changement de variable pour une biquarrée`, prompt: r`Quel changement de variable permet de ramener l'équation $x^4-5x^2+4=0$ à une équation du second degré ?`, type: "qcm", options: [r`$X=x^2$`, r`$X=x^4$`, r`$X=x$`, r`$X=2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de x^4 - 5x^2 + 4 = 0`, prompt: r`Combien de solutions réelles l'équation $x^4-5x^2+4=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Ensemble des solutions de x^4 - 5x^2 + 4 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4-5x^2+4=0$ ?`, type: "qcm", options: [r`$\{-1\,;1\}$`, r`$\{-2\,;-1\,;1\,;2\}$`, r`$\{-2\,;2\}$`, r`$\{-4\,;-1\,;1\,;4\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître une équation biquarrée`, prompt: r`Parmi les équations suivantes, lesquelles sont biquarrées, c'est-à-dire de la forme $ax^4+bx^2+c=0$ ?`, type: "multi", options: [r`$x^4-3x^2+2=0$`, r`$x^4+2x^3-1=0$`, r`$2x^4-x^2-1=0$`, r`$x^4-5=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Plus grande solution de x^4 - 5x^2 + 4 = 0`, prompt: r`Quelle est la plus grande solution réelle de l'équation $x^4-5x^2+4=0$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Plus grande solution de x^4 - 13x^2 + 36 = 0`, prompt: r`Quelle est la plus grande solution réelle de l'équation $x^4-13x^2+36=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Ensemble des solutions de x^4 + x^2 - 6 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4+x^2-6=0$ ?`, type: "qcm", options: [r`$\{-\sqrt3\,;\sqrt3\}$`, r`$\{-\sqrt2\,;\sqrt2\,;-\sqrt3\,;\sqrt3\}$`, r`$\{-\sqrt2\,;\sqrt2\}$`, r`$\{2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Étapes de résolution de x^4 + x^2 - 6 = 0`, prompt: r`Pour l'équation $x^4+x^2-6=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=x^2$, on obtient $X^2+X-6=0$.`, r`Les racines en $X$ sont $2$ et $-3$.`, r`La racine $X=-3$ est rejetée car $X$ doit être positif ou nul.`, r`Les solutions sont $x=\pm\sqrt2$ et $x=\pm\sqrt3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grande solution de x^4 - 7x^2 + 12 = 0`, prompt: r`Quelle est la plus grande solution réelle de l'équation $x^4-7x^2+12=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Nombre de solutions de x^4 + x^2 - 6 = 0`, prompt: r`Combien de solutions réelles l'équation $x^4+x^2-6=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`Somme des carrés des solutions de x^4 - 10x^2 + 9 = 0`, prompt: r`Pour l'équation $x^4-10x^2+9=0$, quelle est la somme des carrés des solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Équation biquarrée sans solution réelle`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4+2x^2+1=0$ ?`, type: "qcm", options: [r`$x=-1$ ou $x=1$`, r`$x=-1$ uniquement`, r`$x=0$ uniquement, sans autre solution`, r`aucune solution réelle`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de x^4 - 10x^2 + 9 = 0`, prompt: r`Pour l'équation $x^4-10x^2+9=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=x^2$, on obtient $X^2-10X+9=0$.`, r`Les racines en $X$ sont $1$ et $9$.`, r`Les solutions sont $x=\pm1$ et $x=\pm3$.`, r`La somme des solutions réelles vaut $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions de x^4 - 4x^2 = 0`, prompt: r`Combien de solutions réelles l'équation $x^4-4x^2=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Somme des solutions de x^4 - 4x^2 = 0`, prompt: r`Quelle est la somme de toutes les solutions réelles de l'équation $x^4-4x^2=0$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
    { title: r`Somme des carrés des solutions de x^4 - 5x^2 + 4 = 0`, prompt: r`Pour l'équation $x^4-5x^2+4=0$, quelle est la somme des carrés des solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Ensemble des solutions de x^4 - 6x^2 + 8 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4-6x^2+8=0$ ?`, type: "qcm", options: [r`$\{-\sqrt2\,;\sqrt2\,;-2\,;2\}$`, r`$\{-2\,;2\}$`, r`$\{-\sqrt2\,;\sqrt2\}$`, r`$\{-4\,;-2\,;-\sqrt2\,;\sqrt2\,;2\,;4\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés de x^4 - 6x^2 + 8 = 0`, prompt: r`Pour l'équation $x^4-6x^2+8=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les racines en $X$ sont $2$ et $4$.`, r`Les solutions sont $x=\pm\sqrt2$ et $x=\pm2$.`, r`Le nombre de solutions réelles est $4$.`, r`La racine $X=2$ est rejetée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus grand entier m pour quatre solutions`, prompt: r`Pour quelle plus grande valeur entière de $m$ l'équation $x^4-5x^2+m=0$ admet-elle exactement quatre solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Produit des solutions de x^4 - 6x^2 + 8 = 0`, prompt: r`Quel est le produit de toutes les solutions réelles de l'équation $x^4-6x^2+8=0$ ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 6 },
  ],
  "1re-second-degre-p7-s3": [
    { title: r`Changement de variable pour (x+1)^2 - 3(x+1) + 2 = 0`, prompt: r`Pour résoudre l'équation $(x+1)^2-3(x+1)+2=0$, quel changement de variable pose-t-on ?`, type: "qcm", options: [r`$X=x+1$`, r`$X=x-1$`, r`$X=x^2+1$`, r`$X=3(x+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande solution de (x+1)^2 - 3(x+1) + 2 = 0`, prompt: r`On résout l'équation $(x+1)^2-3(x+1)+2=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Ensemble des solutions de (x+1)^2 - 3(x+1) + 2 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $(x+1)^2-3(x+1)+2=0$ ?`, type: "qcm", options: [r`$\{1\,;2\}$`, r`$\{-1\,;0\}$`, r`$\{0\,;1\}$`, r`$\{0\,;2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Étapes de résolution de (x+1)^2 - 3(x+1) + 2 = 0`, prompt: r`Pour l'équation $(x+1)^2-3(x+1)+2=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=x+1$, on obtient $X^2-3X+2=0$.`, r`Les racines en $X$ sont $1$ et $2$.`, r`Les solutions en $x$ sont $0$ et $1$.`, r`Les solutions en $x$ sont $1$ et $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite solution de (x+1)^2 - 3(x+1) + 2 = 0`, prompt: r`Quelle est la plus petite solution réelle de l'équation $(x+1)^2-3(x+1)+2=0$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Plus grande solution de (x-2)^2 - 4(x-2) + 3 = 0`, prompt: r`On résout l'équation $(x-2)^2-4(x-2)+3=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Ensemble des solutions de (x-2)^2 - 4(x-2) + 3 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $(x-2)^2-4(x-2)+3=0$ ?`, type: "qcm", options: [r`$\{1\,;3\}$`, r`$\{3\,;5\}$`, r`$\{1\,;5\}$`, r`$\{-1\,;1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés de (x-2)^2 - 4(x-2) + 3 = 0`, prompt: r`Pour l'équation $(x-2)^2-4(x-2)+3=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=x-2$, on obtient $X^2-4X+3=0$.`, r`Les racines en $X$ sont $1$ et $3$.`, r`Les solutions en $x$ sont $3$ et $5$.`, r`Le changement de variable $x\mapsto x-2$ n'est pas bijectif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grande solution de (2x-1)^2 - 5(2x-1) + 6 = 0`, prompt: r`On résout l'équation $(2x-1)^2-5(2x-1)+6=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Plus petite solution de (2x-1)^2 - 5(2x-1) + 6 = 0`, prompt: r`Quelle est la plus petite solution réelle de l'équation $(2x-1)^2-5(2x-1)+6=0$ ?`, type: "short", answer: { type: "short", accepted: ["3/2", "1.5"] }, difficulty: 3 },
    { title: r`Plus grande solution de (√x)² - 3√x + 2 = 0`, prompt: r`On résout l'équation $(\sqrt{x})^2-3\sqrt{x}+2=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ensemble des solutions de (√x)² - 3√x + 2 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $(\sqrt{x})^2-3\sqrt{x}+2=0$ ?`, type: "qcm", options: [r`$\{1\,;2\}$`, r`$\{2\,;4\}$`, r`$\{1\,;3\}$`, r`$\{1\,;4\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de l'équation (√x)² - 3√x + 2 = 0`, prompt: r`Pour l'équation $(\sqrt{x})^2-3\sqrt{x}+2=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=\sqrt{x}$, on obtient $X^2-3X+2=0$.`, r`La contrainte est $X\ge0$ et $x\ge0$.`, r`Les solutions en $x$ sont $1$ et $4$.`, r`La valeur $x=-1$ est aussi solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus grande solution de (√x)² - 5√x + 6 = 0`, prompt: r`On résout l'équation $(\sqrt{x})^2-5\sqrt{x}+6=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Plus petite solution de (√x)² - 5√x + 6 = 0`, prompt: r`Quelle est la plus petite solution réelle de l'équation $(\sqrt{x})^2-5\sqrt{x}+6=0$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 4 },
    { title: r`Ensemble des solutions de (√(x+1))² - 4√(x+1) + 3 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $(\sqrt{x+1})^2-4\sqrt{x+1}+3=0$ ?`, type: "qcm", options: [r`$\{0\,;8\}$`, r`$\{1\,;3\}$`, r`$\{0\,;3\}$`, r`$\{1\,;8\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de (√(x+1))² - 4√(x+1) + 3 = 0`, prompt: r`Pour l'équation $(\sqrt{x+1})^2-4\sqrt{x+1}+3=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=\sqrt{x+1}$, on obtient $X^2-4X+3=0$.`, r`Les racines en $X$ sont $1$ et $3$.`, r`Les solutions en $x$ sont $0$ et $8$.`, r`Il faut imposer $x\ge1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus grande solution de (√(2x+1))² - 3√(2x+1) + 2 = 0`, prompt: r`On résout l'équation $(\sqrt{2x+1})^2-3\sqrt{2x+1}+2=0$. Quelle est la plus grande solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Paramètre pour une solution unique`, prompt: r`Pour quelle valeur du réel $m$ l'équation $(x+1)^2-3(x+1)+m=0$ admet-elle une unique solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 6 },
    { title: r`Produit des solutions de (x-1)^2 + 2(x-1) - 3 = 0`, prompt: r`Quel est le produit des solutions réelles de l'équation $(x-1)^2+2(x-1)-3=0$ ?`, type: "short", answer: { type: "short", accepted: ["-4"] }, difficulty: 6 },
  ],
  "1re-second-degre-p8-s0": [
    { title: r`Discriminant d'une différence`, prompt: r`Pour étudier la position relative d'une parabole et d'une droite, on obtient $d(x)=x^2-3x+2$. Quel est le discriminant de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Discriminant sans intersection`, prompt: r`On considère la parabole $y=x^2+2x+5$ et la droite $y=x+1$. La différence $d(x)$ vaut $x^2+x+4$. Quel est son discriminant $\Delta$ ?`, type: "qcm", options: [r`$-15$`, r`$17$`, r`$-7$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Signe de $d$ quand $\Delta<0$`, prompt: r`On considère le trinôme $d(x)=ax^2+bx+c$ avec $a>0$ et $\Delta<0$. La parabole est-elle strictement au-dessus de la droite pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Intersections avec $d(x)=x^2-4$`, prompt: r`On considère la différence $d(x)=x^2-4$ entre une parabole et une droite. Quelle est la plus petite solution de l'équation $d(x)=0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Nombre de points si $\Delta=0$`, prompt: r`Si le discriminant $\Delta$ de la différence $d(x)$ entre une parabole et une droite est nul, combien de points d'intersection y a-t-il ?`, type: "qcm", options: [r`deux points distincts`, r`aucun point`, r`un seul point, la droite est tangente à la parabole`, r`une infinité de points`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des abscisses d'intersection`, prompt: r`La différence entre une parabole et une droite est $d(x)=(x-1)(x-2)$. Quelle est la somme des abscisses des deux points d'intersection ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Parabole en dessous de la droite`, prompt: r`On considère $d(x)=x^2-3x+2=(x-1)(x-2)$, différence entre une parabole et une droite. Sur quel intervalle la parabole est-elle strictement en dessous de la droite ?`, type: "qcm", options: [r`$[1\,;\,2]$`, r`$]1\,;\,2[$`, r`$]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Un carré toujours positif`, prompt: r`On considère $d(x)=x^2-2x+1=(x-1)^2$. Le trinôme $d(x)$ est-il positif ou nul pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur $d(x)=(x-1)(x-2)$`, prompt: r`On considère $d(x)=x^2-3x+2=(x-1)(x-2)$, différence entre une parabole et une droite. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$d(x)>0$ sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$d(x)<0$ sur $]1\,;\,2[$`, r`la parabole est au-dessus de la droite sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$d(1{,}5)>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Discriminant de $x^2-x+2$`, prompt: r`On considère la différence $d(x)=x^2-x+2$ entre une parabole et une droite. Quelle est la valeur de son discriminant $\Delta$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Discriminant de $2x^2-5x+2$`, prompt: r`On considère la différence $d(x)=2x^2-5x+2$ entre une parabole et une droite. Quel est le discriminant de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Parabole au-dessus avec $a<0$`, prompt: r`On considère $d(x)=-x^2+4x-3=-(x-1)(x-3)$, différence entre une parabole et une droite. Sur quel intervalle la parabole est-elle strictement au-dessus de la droite ?`, type: "qcm", options: [r`$]-\infty\,;\,1[\cup]3\,;\,+\infty[$`, r`$[1\,;\,3]$`, r`$]3\,;\,+\infty[$`, r`$]1\,;\,3[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Tangente en $x=1$`, prompt: r`On considère la parabole $y=x^2$ et la droite $y=2x-1$. La droite est-elle tangente à la parabole ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeurs de $d(x)=x^2-3x+2$`, prompt: r`On considère $d(x)=x^2-3x+2=(x-1)(x-2)$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$d(1)=0$`, r`$d(2)=0$`, r`$d(1{,}5)<0$`, r`$d(3)<0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Aucune intersection`, prompt: r`On considère la différence $d(x)=2x^2+x+3$ entre une parabole et une droite. Combien de points d'intersection la parabole et la droite ont-elles ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Tangence avec un paramètre`, prompt: r`On considère la parabole $y=x^2+mx+1$ et la droite $y=x$. Pour quelles valeurs de $m$ sont-elles tangentes ?`, type: "qcm", options: [r`$m=3$ ou $m=-1$`, r`$m=3$ ou $m=1$`, r`$m=-3$ ou $m=1$`, r`$m=1$ uniquement`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Abscisse du point de tangence`, prompt: r`On considère la parabole $y=x^2$ et la droite $y=2x-1$. Pour quelle valeur de $x$ la différence $d(x)=x^2-2x+1$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Vérifier le signe de $x^2+x+1$`, prompt: r`On considère $d(x)=x^2+x+1$. Comme $\Delta=-3<0$ et $a=1>0$, la parabole est-elle strictement au-dessus de la droite pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur $d(x)=x^2-3x+2$`, prompt: r`On considère $d(x)=x^2-3x+2=(x-1)(x-2)$, différence entre une parabole et une droite. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`les points d'intersection ont pour abscisses $1$ et $2$`, r`$d(x)>0$ sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$d(x)<0$ sur $]1\,;\,2[$`, r`$d(x)\ge 0$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Tangence avec la droite $y=0$`, prompt: r`On considère la parabole $y=x^2-2x+m$ et la droite $y=0$. Pour quelle valeur de $m$ sont-elles tangentes ?`, type: "qcm", options: [r`$m=-1$`, r`$m=2$`, r`$m=1$`, r`$m=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-second-degre-p8-s1": [
    { title: r`Discriminant de la différence`, prompt: r`On considère les paraboles $y=x^2$ et $y=2x^2-1$. La différence $d(x)=(2x^2-1)-x^2=x^2-1$ permet de comparer leurs positions. Quel est le discriminant de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Abscisses des points d'intersection`, prompt: r`On considère les paraboles $y=x^2$ et $y=2x^2-1$. Quelles sont les abscisses de leurs points d'intersection ?`, type: "qcm", options: [r`$x=-1$ ou $x=1$`, r`$x=0$ uniquement`, r`$x=1$ uniquement`, r`$x=-2$ ou $x=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Comparer en $x=0$`, prompt: r`On considère les paraboles $y=x^2$ et $y=2x^2-1$. En $x=0$, la seconde parabole est-elle en dessous de la première ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur de la différence en $x=2$`, prompt: r`On considère les paraboles $y=x^2$ et $y=2x^2-1$. La différence est $d(x)=(2x^2-1)-x^2$. Quelle est la valeur de $d(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Où la seconde parabole est-elle au-dessus ?`, prompt: r`On considère $d(x)=(2x^2-1)-x^2=x^2-1$, différence entre la seconde parabole et la première. Sur quel ensemble la seconde parabole est-elle strictement au-dessus de la première ?`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$]-1\,;\,1[$`, r`$]-\infty\,;\,-1[\cup]1\,;\,+\infty[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de points d'intersection`, prompt: r`On considère les paraboles $y=x^2$ et $y=-x^2+2$. La différence est $d(x)=(-x^2+2)-x^2=-2x^2+2$. Combien de points d'intersection les deux paraboles ont-elles ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Seconde parabole en dessous`, prompt: r`On considère deux paraboles dont la différence est $d(x)=x^2-4$, où $d$ est la seconde moins la première. Sur quel intervalle la seconde parabole est-elle strictement en dessous de la première ?`, type: "qcm", options: [r`$]-\infty\,;\,-2[\cup]2\,;\,+\infty[$`, r`$]-2\,;\,2[$`, r`$[-2\,;\,2]$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Paraboles translatées`, prompt: r`On considère les paraboles $y=x^2$ et $y=x^2+3$. Ont-elles un point d'intersection ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur $y=x^2$ et $y=2x^2-1$`, prompt: r`On considère les paraboles $y=x^2$ et $y=2x^2-1$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`elles se coupent aux points d'abscisses $-1$ et $1$`, r`la seconde est au-dessus de la première sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$`, r`la seconde est en dessous de la première sur $]-1\,;\,1[$`, r`la seconde est toujours au-dessus de la première`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence affine`, prompt: r`On considère les paraboles $y=x^2$ et $y=x^2-2x+5$. La différence seconde moins première vaut $d(x)=-2x+5$. Quelle est l'abscisse de leur point d'intersection ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Produit des abscisses`, prompt: r`On considère les paraboles $y=x^2$ et $y=3x^2-8$. La différence seconde moins première est $d(x)=2x^2-8$. Quel est le produit des abscisses de leurs points d'intersection ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Seconde parabole au-dessus`, prompt: r`On considère les paraboles $y=x^2$ et $y=3x^2-8$. La différence seconde moins première est $d(x)=2x^2-8$. Sur quel ensemble la seconde parabole est-elle strictement au-dessus de la première ?`, type: "qcm", options: [r`$]-2\,;\,2[$`, r`$[-2\,;\,2]$`, r`$\mathbb{R}$`, r`$]-\infty\,;\,-2[\cup]2\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Un seul point d'intersection`, prompt: r`On considère les paraboles $y=x^2$ et $y=x^2-2x+5$. Leur différence est affine et vaut $-2x+5$. Ont-elles exactement un point d'intersection ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Affirmations vraies sur $y=x^2$ et $y=-x^2+2$`, prompt: r`On considère les paraboles $y=x^2$ et $y=-x^2+2$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`elles se coupent aux points d'abscisses $-1$ et $1$`, r`la seconde est au-dessus de la première sur $]-1\,;\,1[$`, r`la seconde est en dessous de la première sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$`, r`la seconde est toujours au-dessus de la première`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Distance entre les abscisses`, prompt: r`On considère les paraboles $y=x^2$ et $y=-x^2+8$. Leurs points d'intersection ont pour abscisses $-2$ et $2$. Quelle est la distance entre ces deux abscisses ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Trouver le paramètre $m$`, prompt: r`Pour quelle valeur de $m$ les paraboles $y=x^2$ et $y=2x^2+m$ se coupent-elles aux points d'abscisses $-1$ et $1$ ?`, type: "qcm", options: [r`$m=1$`, r`$m=-1$`, r`$m=2$`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intersection de deux paraboles de même courbure`, prompt: r`On considère les paraboles $y=x^2$ et $y=x^2+2x-3$. Leur différence seconde moins première vaut $d(x)=2x-3$. Quelle est l'abscisse de leur point d'intersection ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Translation verticale`, prompt: r`On considère les paraboles $y=x^2$ et $y=x^2+1$. La seconde parabole est-elle strictement au-dessus de la première pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur $y=x^2$ et $y=3x^2-8$`, prompt: r`On considère les paraboles $y=x^2$ et $y=3x^2-8$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`la différence seconde moins première vaut $2x^2-8$`, r`elles se coupent aux points d'abscisses $-2$ et $2$`, r`la seconde est au-dessus de la première sur $]-\infty\,;\,-2[\cup]2\,;\,+\infty[$`, r`elles se coupent en un seul point`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Position relative de $y=x^2$ et $y=-x^2+4x$`, prompt: r`On considère les paraboles $y=x^2$ et $y=-x^2+4x$. La différence seconde moins première est $d(x)=-2x^2+4x$. Sur quel intervalle la seconde parabole est-elle strictement au-dessus de la première ?`, type: "qcm", options: [r`$]-\infty\,;\,0[\cup]2\,;\,+\infty[$`, r`$[0\,;\,2]$`, r`$]0\,;\,2[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-second-degre-p8-s2": [
    { title: r`Minimum d'une forme canonique`, prompt: r`On considère la fonction $f(x)=2(x-2)^2-3$. Quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Nombre de solutions pour $k=-3$`, prompt: r`On considère $f(x)=2(x-2)^2-3$. Combien de solutions l'équation $f(x)=-3$ admet-elle ?`, type: "qcm", options: [r`aucune solution`, r`une seule solution`, r`deux solutions distinctes`, r`une infinité de solutions`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Un seul point au minimum`, prompt: r`On considère $f(x)=(x-1)^2+2$. L'équation $f(x)=2$ admet-elle exactement une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résoudre $f(x)=5$`, prompt: r`On considère $f(x)=2(x-2)^2-3$. L'équation $f(x)=5$ admet deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Nombre de solutions si $a>0$`, prompt: r`Soit $f(x)=a(x-\alpha)^2+\beta$ avec $a>0$. L'équation $f(x)=k$ admet deux solutions distinctes si et seulement si :`, type: "qcm", options: [r`$k<\beta$`, r`$k=\beta$`, r`$k>\beta$`, r`$k=\alpha$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des solutions`, prompt: r`On considère $f(x)=2(x-2)^2-3$. L'équation $f(x)=5$ admet les solutions $0$ et $4$. Quelle est la somme de ces deux solutions ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Nombre de solutions de $f(x)=0$`, prompt: r`On considère $f(x)=(x+1)^2-4$. Combien de solutions l'équation $f(x)=0$ admet-elle ?`, type: "qcm", options: [r`$2$`, r`$1$`, r`$0$`, r`une infinité`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum dépassé`, prompt: r`On considère $f(x)=-(x-3)^2+5$. L'équation $f(x)=6$ admet-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur $f(x)=2(x-2)^2-3$`, prompt: r`On considère la fonction $f(x)=2(x-2)^2-3$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le minimum de $f$ vaut $-3$, atteint en $x=2$`, r`l'équation $f(x)=-3$ admet une seule solution`, r`l'équation $f(x)=0$ admet deux solutions distinctes`, r`l'équation $f(x)=-5$ admet deux solutions distinctes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résoudre $f(x)=0$`, prompt: r`On considère $f(x)=-(x-1)^2+4$. L'équation $f(x)=0$ admet deux solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Plus petite solution de $f(x)=5$`, prompt: r`On considère $f(x)=(x-3)^2+1$. L'équation $f(x)=5$ admet deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Deux solutions si $a<0$`, prompt: r`Soit $f(x)=-2(x-1)^2+3$. Pour quelle condition sur $k$ l'équation $f(x)=k$ admet-elle deux solutions distinctes ?`, type: "qcm", options: [r`$k>3$`, r`$k=3$`, r`$k\ge 3$`, r`$k<3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Symétrie des solutions`, prompt: r`On considère $f(x)=(x-2)^2$. L'équation $f(x)=1$ admet pour solutions $x=1$ et $x=3$. Ces deux solutions sont-elles symétriques par rapport à $x=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Affirmations vraies sur $f(x)=(x-3)^2+1$`, prompt: r`On considère la fonction $f(x)=(x-3)^2+1$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le minimum de $f$ vaut $1$, atteint en $x=3$`, r`l'équation $f(x)=1$ admet une seule solution`, r`l'équation $f(x)=2$ admet deux solutions symétriques par rapport à $x=3$`, r`l'équation $f(x)=0$ admet deux solutions distinctes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des solutions`, prompt: r`On considère $f(x)=-2(x-1)^2+3$. L'équation $f(x)=1$ admet deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Aucune solution si $a>0$`, prompt: r`On considère $f(x)=2(x-2)^2-3$. Pour quelle condition sur $k$ l'équation $f(x)=k$ n'admet-elle aucune solution ?`, type: "qcm", options: [r`$k<-3$`, r`$k=-3$`, r`$k>-3$`, r`$k=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus grande solution de $f(x)=13$`, prompt: r`On considère $f(x)=3(x-4)^2+1$. L'équation $f(x)=13$ admet deux solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Maximum et solution unique`, prompt: r`On considère $f(x)=-3(x+2)^2+7$. L'équation $f(x)=7$ admet-elle exactement une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Affirmations vraies sur $f(x)=-(x-1)^2+4$`, prompt: r`On considère la fonction $f(x)=-(x-1)^2+4$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le maximum de $f$ vaut $4$, atteint en $x=1$`, r`l'équation $f(x)=4$ admet une seule solution`, r`l'équation $f(x)=0$ admet deux solutions distinctes`, r`l'équation $f(x)=5$ admet deux solutions distinctes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des solutions de $f(x)=1$`, prompt: r`On considère $f(x)=-(x-3)^2+5$. L'équation $f(x)=1$ admet deux solutions. Quelle est leur somme ?`, type: "qcm", options: [r`$4$`, r`$6$`, r`$3$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-second-degre-p9-s0": [
    { title: r`Valeur interdite du paramètre`, prompt: r`On considère la fonction $f(x)=(m-4)x^2+2x-1$. Pour quelle valeur de $m$ cette fonction n'est-elle pas du second degré ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Abscisse du sommet sans erreur de signe`, prompt: r`On considère la fonction $f(x)=2x^2-8x+5$. Quelle est l'abscisse du sommet de la parabole qui la représente ?`, type: "qcm", options: [r`$x=-2$`, r`$x=2$`, r`$x=4$`, r`$x=-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Racine carrée d'un discriminant négatif`, prompt: r`On considère le trinôme $d(x)=x^2+x+1$, dont le discriminant vaut $\Delta=-3$. Peut-on écrire $\sqrt{\Delta}$ dans $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Retrouver le facteur $a$`, prompt: r`On considère la factorisation $2x^2-5x+2=a\left(x-\frac12\right)(x-2)$. Quelle est la valeur du réel $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Signe entre les racines quand $a>0$`, prompt: r`On considère un trinôme du second degré de discriminant $\Delta>0$ et de coefficient dominant $a>0$. Quel est son signe entre ses deux racines ?`, type: "qcm", options: [r`il est strictement positif`, r`il est strictement négatif`, r`il est nul`, r`il est du signe de $b$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équation biquadratique`, prompt: r`Combien de solutions réelles l'équation $x^4-5x^2+4=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Ne pas oublier la solution négative`, prompt: r`Quelles sont toutes les solutions réelles de l'équation $x^2=4$ ?`, type: "qcm", options: [r`$x=2$ seulement`, r`$x=-2$ seulement`, r`$x=2$ ou $x=-2$`, r`aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intervalle solution inversé`, prompt: r`On considère l'inéquation $x^2-5x+6>0$. L'ensemble des solutions est-il l'intervalle $]2\,;\,3[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Coefficient dominant et terme linéaire`, prompt: r`On considère la fonction $f(x)=-x^2+4x-1$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`le coefficient dominant est $a=-1$`, r`la parabole est tournée vers le bas`, r`le coefficient du terme linéaire est $b=4$`, r`le coefficient dominant est $a=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée du sommet`, prompt: r`On considère la fonction $f(x)=3x^2-12x+7$. Quelle est l'ordonnée du sommet de la parabole qui la représente ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Signe d'un trinôme quand $a<0$`, prompt: r`On considère le trinôme $d(x)=-x^2+4x-3=-(x-1)(x-3)$. Sur quel ensemble $d(x)$ est-il strictement positif ?`, type: "qcm", options: [r`$]-\infty\,;\,1[\cup]3\,;\,+\infty[$`, r`$[1\,;\,3]$`, r`$]1\,;\,3[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Valeur interdite d'un quotient`, prompt: r`Dans l'inéquation $\frac{x^2-3x+2}{x-2}\ge 0$, la valeur $x=2$ est-elle une valeur interdite ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Minimum sur un intervalle fermé`, prompt: r`On considère la fonction $f(x)=x^2-4x+1$ sur l'intervalle $[0\,;\,1]$. Quelle est la valeur du minimum de $f$ sur cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Facteur $a$ avec des racines fractionnaires`, prompt: r`Pour factoriser $3x^2-10x+3$ sous la forme $a\left(x-\frac13\right)(x-3)$, le réel $a$ vaut-il $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inéquation avec $a<0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $-x^2+2x+3\ge 0$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-1]\cup[3\,;\,+\infty[$`, r`$[-3\,;\,1]$`, r`$]-1\,;\,3[$`, r`$[-1\,;\,3]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Paramètre et condition $a\ne 0$`, prompt: r`On considère la fonction $f_m(x)=(m^2-4)x^2+(m-2)x+1$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`pour $m=2$, $f_m$ n'est pas du second degré`, r`pour $m=-2$, $f_m$ n'est pas du second degré`, r`pour $m=0$, $f_m$ est du second degré`, r`pour tout réel $m$, $f_m$ est du second degré`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écarter la solution négative en $X$`, prompt: r`Combien de solutions réelles l'équation $x^4+2x^2-3=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Maximum avec un sommet dans l'intervalle`, prompt: r`On considère la fonction $f(x)=-x^2+6x-5$ sur l'intervalle $[0\,;\,4]$. Quelle est la valeur du maximum de $f$ sur cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Synthèse sur $2x^2-5x+2$`, prompt: r`On considère le trinôme $f(x)=2x^2-5x+2$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`sa factorisation est $2\left(x-\frac12\right)(x-2)$`, r`son discriminant vaut $9$`, r`il est négatif entre ses racines $\frac12$ et $2$`, r`sa factorisation est $\left(x-\frac12\right)(x-2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Rédiger la conclusion d'une équation`, prompt: r`On résout l'équation $x^2-3x+2=0$. Quelle rédaction conclut correctement ?`, type: "qcm", options: [r`$S=\{1\,;\,2\}$`, r`$S=[1\,;\,2]$`, r`$S=1$ et $2$`, r`il n'y a pas de solution`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s0": [
    { title: r`Formule du discriminant réduit`, prompt: r`Pour un trinôme $ax^2 + bx + c$ ($a \neq 0$) tel que $b = 2b'$, le discriminant réduit $\Delta'$ est égal à :`, type: "qcm", options: [r`$b'^2 - 4ac$`, r`$b'^2 - ac$`, r`$2b'^2 - ac$`, r`$b^2 - ac$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer un discriminant réduit`, prompt: r`Quelle est la valeur du discriminant réduit $\Delta'$ du trinôme $2x^2 + 6x + 1$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Discriminant réduit d'un trinôme`, prompt: r`Que vaut le discriminant réduit $\Delta'$ du trinôme $5x^2 - 8x + 3$ ?`, type: "qcm", options: [r`$4$`, r`$-1$`, r`$1$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre avec le discriminant réduit`, prompt: r`En utilisant le discriminant réduit, résoudre l'équation $x^2 - 2x - 3 = 0$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Propriétés du discriminant réduit`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $b = 2b'$, alors $\Delta = 4\Delta'$.`, r`$\Delta' = b'^2 - ac$.`, r`Si $\Delta' > 0$, l'équation $ax^2 + bx + c = 0$ ($a \neq 0$) admet deux solutions réelles distinctes.`, r`Les solutions sont $x = \frac{-b' \pm \sqrt{\Delta'}}{2a}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Racines avec un discriminant réduit`, prompt: r`En utilisant le discriminant réduit, résoudre l'équation $2x^2 - 6x + 3 = 0$. Les solutions sont :`, type: "qcm", options: [r`$\frac{3 \pm \sqrt{3}}{2}$`, r`$\frac{-3 \pm \sqrt{3}}{2}$`, r`$3 \pm \sqrt{3}$`, r`$\frac{3 \pm \sqrt{15}}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Paramètre pour une racine double`, prompt: r`Pour quelle valeur du réel $m$ le trinôme $x^2 - 4x + m$ admet-il une racine double ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Discriminant réduit et signe de Delta`, prompt: r`Le trinôme $3x^2 + 4x - 1$ a pour discriminant réduit :`, type: "qcm", options: [r`$4$`, r`$28$`, r`$1$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Résoudre $2x^2 - 5x + 2 = 0$`, prompt: r`Résoudre l'équation $2x^2 - 5x + 2 = 0$ à l'aide du discriminant réduit. Quelle est la plus petite solution ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Analyser un trinôme à discriminant réduit`, prompt: r`On considère le trinôme $f(x) = 4x^2 - 12x + 5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$b' = -6$`, r`$\Delta' = 32$`, r`L'équation $f(x) = 0$ a pour solutions $\frac{1}{2}$ et $\frac{5}{2}$.`, r`$\Delta = 4\Delta'$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Paramètre m et deux racines distinctes`, prompt: r`On considère $f(x) = x^2 - 2mx + m + 2$. Pour quelles valeurs du réel $m$ l'équation $f(x) = 0$ admet-elle deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m \in ]-1\,;\,2[$`, r`$m \in ]-\infty\,;\,-1[ \cup ]2\,;\,+\infty[$`, r`$m \in [-1\,;\,2]$`, r`$m \in ]-\infty\,;\,-1] \cup [2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Racine double avec paramètre au dénominateur`, prompt: r`Soit $m$ un réel différent de $1$. Pour quelle valeur de $m$ le trinôme $(m-1)x^2 + 2mx + m + 2$ admet-il une racine double ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Condition de racine double pour m non nul`, prompt: r`Soit $m$ un réel non nul. Pour quelle valeur de $m$ l'équation $mx^2 + 2(m+1)x + m - 1 = 0$ admet-elle une racine double ?`, type: "qcm", options: [r`$m = \frac{1}{3}$`, r`$m = 3$`, r`$m = -\frac{1}{3}$`, r`$m = -3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des paramètres donnant une racine double`, prompt: r`L'équation $x^2 - 2mx + 3m - 2 = 0$ admet une racine double pour deux valeurs du réel $m$. Quelle est la somme de ces deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Étude d'un trinôme paramétrique`, prompt: r`On considère le trinôme $f(x) = x^2 - 2(m+1)x + m^2 + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta' = 2m$`, r`$f$ admet deux racines réelles distinctes si et seulement si $m > 0$.`, r`Pour $m = 0$, $f$ admet une racine double égale à $0$.`, r`Pour $m = 0$, $f(x) = (x-1)^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Deux racines distinctes avec coefficient m non nul`, prompt: r`Soit $m$ un réel non nul. Pour quelles valeurs de $m$ l'équation $mx^2 + 2(m-1)x + m + 3 = 0$ admet-elle deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m \in ]-\infty\,;\,\frac{1}{5}[$`, r`$m \in ]0\,;\,\frac{1}{5}[$`, r`$m \in ]-\infty\,;\,0[ \cup ]0\,;\,\frac{1}{5}[$`, r`$m \in ]\frac{1}{5}\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Racine double d'un trinôme paramétrique`, prompt: r`Soit $m$ un réel différent de $1$. Pour quelle valeur de $m$ le trinôme $(m-1)x^2 + 2mx + m + 3$ admet-il une racine double ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Équation paramétrique à racine double constante`, prompt: r`Pour tout réel $m \neq 0$, l'équation $mx^2 + 2x + \frac{1}{m} = 0$ admet :`, type: "qcm", options: [r`aucune solution réelle.`, r`deux solutions réelles distinctes.`, r`une unique solution réelle égale à $\frac{1}{m}$.`, r`une unique solution réelle égale à $-\frac{1}{m}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Plus grande valeur du paramètre pour une racine réelle`, prompt: r`Quelle est la plus grande valeur du réel $m$ pour laquelle le trinôme $x^2 - 2(m+1)x + m^2 + 3m + 2$ admet au moins une racine réelle ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`Synthèse sur un trinôme paramétrique`, prompt: r`Soit $m$ un réel non nul et $f_m(x) = mx^2 + 2(m-1)x + m + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta' = 1 - 3m$`, r`$f_m$ admet deux racines réelles distinctes si et seulement si $m < \frac{1}{3}$ et $m \neq 0$.`, r`Pour $m = \frac{1}{3}$, la racine double est $x = -2$.`, r`Pour $m = 1$, $f_1(x) = x^2 + 2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s1": [
    { title: r`Signe de $a^2+b^2+c^2-ab-bc-ca$`, prompt: r`Pour tous réels $a$, $b$, $c$, on a $a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$. Cette quantité est :`, type: "qcm", options: [r`strictement positive pour tous réels $a$, $b$, $c$.`, r`positive ou nulle, avec égalité si et seulement si $a = b = c$.`, r`négative ou nulle.`, r`du signe de $a+b+c$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum de $x + \frac{1}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Cas d'égalité de $a^2+b^2+c^2 = ab+bc+ca$`, prompt: r`L'égalité $a^2+b^2+c^2 = ab+bc+ca$ est vraie pour tous réels $a$, $b$, $c$ si et seulement si :`, type: "qcm", options: [r`$a = b = -c$`, r`$a+b+c = 0$`, r`$a = b = c$`, r`$abc = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Minimum de $x + \frac{4}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \frac{4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inégalités de base et cas d'égalité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous réels $a$, $b$, $c$, $a^2+b^2+c^2 \ge ab+bc+ca$.`, r`L'égalité $a^2+b^2+c^2 = ab+bc+ca$ a lieu si et seulement si $a = b = c$.`, r`Pour tout $x > 0$, $x + \frac{1}{x} \ge 2$.`, r`Pour tout $x > 0$, $x + \frac{1}{x} \ge 2$ avec égalité pour $x = 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Minimum de $x + \frac{9}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \frac{9}{x}$ ?`, type: "qcm", options: [r`$6$`, r`$3$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Minimum de $3x + \frac{12}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $3x + \frac{12}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Développer la somme des carrés des écarts`, prompt: r`Pour tous réels $a$, $b$, $c$, la quantité $(a-b)^2+(b-c)^2+(c-a)^2$ est égale à :`, type: "qcm", options: [r`$a^2+b^2+c^2-ab-bc-ca$`, r`$a^2+b^2+c^2+ab+bc+ca$`, r`$(a+b+c)^2$`, r`$2(a^2+b^2+c^2-ab-bc-ca)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Maximum de $x + \frac{1}{x}$ pour $x < 0$`, prompt: r`Pour $x < 0$, quelle est la plus grande valeur de $x + \frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Étude de $x + \frac{4}{x} - 4$`, prompt: r`Pour $x > 0$, on écrit $x + \frac{4}{x} - 4 = \left(\sqrt{x} - \frac{2}{\sqrt{x}}\right)^2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x > 0$, $x + \frac{4}{x} \ge 4$.`, r`L'égalité est obtenue pour $x = 2$.`, r`L'égalité est obtenue pour $x = 4$.`, r`Pour tout $x > 0$, $x + \frac{4}{x} - 4 \ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Minimum de $a^2+b^2+c^2$ à somme fixée`, prompt: r`Soient $a$, $b$, $c$ trois réels tels que $a+b+c = 3$. Quelle est la valeur minimale de $a^2+b^2+c^2$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$9$`, r`$2\sqrt{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Minimum de $a^2+b^2+c^2$ à somme de produits fixée`, prompt: r`Soient $a$, $b$, $c$ trois réels tels que $ab+bc+ca = 1$. Quelle est la valeur minimale de $a^2+b^2+c^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inéquation $x + \frac{1}{x} \le \frac{5}{2}$`, prompt: r`Pour $x > 0$, l'inéquation $x + \frac{1}{x} \le \frac{5}{2}$ est équivalente à :`, type: "qcm", options: [r`$x \in ]0\,;\,\frac12] \cup [2\,;\,+\infty[$`, r`$x \in [2\,;\,+\infty[$`, r`$x \in [\frac12\,;\,2]$`, r`$x \in [\frac12\,;\,1]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des carrés des écarts de trois réels`, prompt: r`Soient $a$, $b$, $c$ trois réels tels que $a+b+c = 6$ et $a^2+b^2+c^2 = 14$. Quelle est la valeur de $(a-b)^2+(b-c)^2+(c-a)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Équations $x + \frac{1}{x} = k$`, prompt: r`Pour $x > 0$, on pose $g(x) = x + \frac{1}{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x > 0$, $g(x) \ge 2$.`, r`L'équation $g(x) = 2$ a pour unique solution $x = 2$.`, r`L'équation $g(x) = \frac{5}{2}$ admet exactement deux solutions dans $]0\,;\,+\infty[$.`, r`Pour tout $x > 0$, $g(x) = 2$ si et seulement si $x = 1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Rapport pour trois réels de somme nulle`, prompt: r`Soient $a$, $b$, $c$ trois réels non nuls tels que $a+b+c = 0$. Que vaut $\frac{a^2+b^2+c^2}{ab+bc+ca}$ ?`, type: "qcm", options: [r`$-2$`, r`$2$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minimum avec changement de variable`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x^2 + \frac{1}{x^2} - 2\left(x + \frac{1}{x}\right) + 5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Maximum de $ab+bc+ca$ à somme de carrés fixée`, prompt: r`Soient $a$, $b$, $c$ trois réels tels que $a^2+b^2+c^2 = 1$. Quelle est la valeur maximale de $ab+bc+ca$ ?`, type: "qcm", options: [r`$\frac12$`, r`$3$`, r`$\frac13$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme des carrés des écarts avec deux données`, prompt: r`Soient $a$, $b$, $c$ trois réels tels que $a^2+b^2+c^2 = 25$ et $ab+bc+ca = 21$. Quelle est la valeur de $(a-b)^2+(b-c)^2+(c-a)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Synthèse sur les inégalités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous réels $a$, $b$, $c$, l'égalité $a^2+b^2+c^2 = ab+bc+ca$ est toujours vraie.`, r`Pour tous réels $a$, $b$, $c$, $a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$.`, r`Pour tous réels $a$, $b$, $c$ tels que $a+b+c = 0$, on a $a^2+b^2+c^2 = -2(ab+bc+ca)$.`, r`Pour tout $x > 0$, $x + \frac{1}{x} = 2$ si et seulement si $x = 1$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s2": [
    { title: r`Somme et produit des racines`, prompt: r`Soit $x_1$ et $x_2$ les racines réelles du trinôme $ax^2 + bx + c$ ($a \neq 0$). Les relations de Viète donnent :`, type: "qcm", options: [r`$S = \frac{b}{a}$ et $P = -\frac{c}{a}$`, r`$S = -\frac{b}{a}$ et $P = \frac{c}{a}$`, r`$S = -\frac{b}{a}$ et $P = -\frac{c}{a}$`, r`$S = \frac{b}{a}$ et $P = \frac{c}{a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer la somme des racines`, prompt: r`Le trinôme $x^2 - 7x + 12$ admet deux racines réelles. Quelle est leur somme $S = x_1 + x_2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Signes quand $S < 0$ et $P > 0$`, prompt: r`Soit $x_1$ et $x_2$ les deux racines réelles distinctes d'un trinôme, avec $S = x_1 + x_2 < 0$ et $P = x_1x_2 > 0$. Les deux racines sont :`, type: "qcm", options: [r`de signes contraires.`, r`strictement positives.`, r`strictement négatives.`, r`toutes les deux nulles.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des racines d'un trinôme`, prompt: r`Quelle est la somme des racines du trinôme $2x^2 + 8x + 6$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Reconnaître le signe des racines`, prompt: r`Soit $x_1$ et $x_2$ les deux racines réelles distinctes d'un trinôme dont on note $S = x_1+x_2$ et $P = x_1x_2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P < 0$, les racines sont de signes contraires.`, r`Si $P = 0$, alors l'une au moins des racines est nulle.`, r`Si $S > 0$ et $P > 0$, les deux racines sont strictement positives.`, r`Si $S > 0$ et $P < 0$, les deux racines sont strictement positives.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Signe des racines de $2x^2 - 3x - 5$`, prompt: r`Que peut-on dire des racines du trinôme $2x^2 - 3x - 5$ ?`, type: "qcm", options: [r`Elles sont réelles et de signes contraires.`, r`Elles sont réelles et strictement positives.`, r`Elles sont réelles et strictement négatives.`, r`L'une des deux racines est nulle.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grande valeur entière de $m$`, prompt: r`Le trinôme $2x^2 - 6x + m$ admet deux racines réelles strictement positives. Quelle est la plus grande valeur entière possible de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Signe des racines de $x^2 + 4x + 1$`, prompt: r`Les racines du trinôme $x^2 + 4x + 1$ sont réelles. Elles sont :`, type: "qcm", options: [r`toutes les deux nulles.`, r`de signes contraires.`, r`strictement positives.`, r`strictement négatives.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus grand entier $m$ pour des racines opposées`, prompt: r`Le trinôme $x^2 - 3x + m$ admet deux racines réelles de signes contraires. Quelle est la plus grande valeur entière possible de $m$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Analyse d'un trinôme factorisable`, prompt: r`On considère le trinôme $3x^2 + 6x - 9$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le produit des racines vaut $-3$.`, r`Les deux racines sont strictement positives.`, r`Les deux racines sont de signes contraires.`, r`La somme des racines vaut $-2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Deux racines strictement positives avec paramètre`, prompt: r`Pour quelles valeurs du réel $m$ le trinôme $x^2 - (m-1)x + m + 2$ admet-il deux racines réelles distinctes strictement positives ?`, type: "qcm", options: [r`$m \in ]-\infty\,;\,-1[ \cup ]7\,;\,+\infty[$`, r`$m \in ]7\,;\,+\infty[$`, r`$m \in ]-2\,;\,1[$`, r`$m \in ]1\,;\,7[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des carrés des racines`, prompt: r`Le trinôme $x^2 - 8x + m$ admet deux racines réelles $x_1$ et $x_2$ telles que $x_1^2 + x_2^2 = 40$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Deux racines strictement négatives avec paramètre`, prompt: r`Pour quelles valeurs du réel $m$ le trinôme $x^2 + mx + 4$ admet-il deux racines réelles distinctes strictement négatives ?`, type: "qcm", options: [r`$m > 0$`, r`$m < -4$`, r`$m > 4$`, r`$0 < m < 4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Racines positives d'un trinôme paramétrique`, prompt: r`On considère $f_m(x) = x^2 - 2mx + m^2 - 1$. Les deux racines de $f_m(x) = 0$ sont strictement positives si et seulement si $m > a$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Rapport des racines`, prompt: r`Soient $x_1$ et $x_2$ les deux racines réelles de $x^2 - 3x + 1 = 0$. Sans calculer les racines, que vaut $\frac{x_1}{x_2} + \frac{x_2}{x_1}$ ?`, type: "qcm", options: [r`$7$`, r`$9$`, r`$3$`, r`$11$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des cubes des racines`, prompt: r`Soient $x_1$ et $x_2$ les deux racines réelles de $x^2 - 4x + 1 = 0$. Sans calculer les racines, quelle est la valeur de $x_1^3 + x_2^3$ ?`, type: "numeric", answer: { type: "numeric", value: 52 }, difficulty: 4 },
    { title: r`Plus petit entier donnant deux racines négatives`, prompt: r`Quel est le plus petit entier $m$ tel que le trinôme $x^2 + (m-3)x + m - 1$ admette deux racines réelles distinctes strictement négatives ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$10$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme des carrés et paramètre`, prompt: r`Soit $m$ un réel tel que l'équation $x^2 - 2mx + m + 2 = 0$ admette deux racines réelles strictement positives $x_1$ et $x_2$ vérifiant $x_1^2 + x_2^2 = 26$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Propriétés des racines de $x^2 - 6x + 2$`, prompt: r`Soient $x_1$ et $x_2$ les deux racines réelles du trinôme $x^2 - 6x + 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$x_1 + x_2 = 6$`, r`$x_1x_2 = 2$`, r`$x_1$ et $x_2$ sont strictement négatives.`, r`$\frac{1}{x_1} + \frac{1}{x_2} = 3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur les racines de $x^2 - 5x + 3$`, prompt: r`Soient $x_1$ et $x_2$ les deux racines réelles du trinôme $x^2 - 5x + 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$x_1 + x_2 = -5$`, r`$x_1x_2 = 3$`, r`$x_1$ et $x_2$ sont strictement positives.`, r`$\frac{1}{x_1} + \frac{1}{x_2} = \frac{5}{3}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s3": [
    { title: r`Nature des racines et discriminant`, prompt: r`Soit $f(x) = ax^2+bx+c$ un trinôme à coefficients entiers dont le discriminant $\Delta$ est strictement positif et n'est pas un carré parfait dans $\mathbb{Z}$. Les racines de $f$ sont :`, type: "qcm", options: [r`toutes les deux entières.`, r`irrationnelles.`, r`rationnelles.`, r`non réelles.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande racine de $x^2-5x+6$`, prompt: r`Factoriser $x^2 - 5x + 6$, puis donner sa plus grande racine.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Factorisation de $2x^2-x-1$`, prompt: r`Quelle est la factorisation de $2x^2 - x - 1$ ?`, type: "qcm", options: [r`$(x-1)(2x-1)$`, r`$(x+1)(2x-1)$`, r`$(x-1)(2x+1)$`, r`$(x+2)(2x+1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de racines rationnelles`, prompt: r`Combien de racines rationnelles le trinôme $2x^2 - 3x + 1$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Reconnaître les racines rationnelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\Delta$ est le carré d'un entier, les racines sont rationnelles.`, r`Si $\Delta > 0$ n'est pas un carré parfait dans $\mathbb{Z}$, les racines sont irrationnelles.`, r`Tout trinôme à coefficients entiers se factorise en produit de deux facteurs à coefficients entiers.`, r`Si $\Delta = 0$, la racine double est rationnelle.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Factorisation de $3x^2-2x-1$`, prompt: r`Quelle est la factorisation de $3x^2 - 2x - 1$ ?`, type: "qcm", options: [r`$(x-1)(3x+1)$`, r`$(x+1)(3x-1)$`, r`$(x+1)(3x+1)$`, r`$(x-1)(3x-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus petite racine de $2x^2+7x+3$`, prompt: r`Quelle est la plus petite racine du trinôme $2x^2 + 7x + 3$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Racines de $x^2+x-1$`, prompt: r`Le trinôme $x^2 + x - 1$ admet pour racines :`, type: "qcm", options: [r`deux nombres rationnels.`, r`une racine double.`, r`aucune racine réelle.`, r`deux nombres irrationnels.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Racines rationnelles de $x^2-2x-1$`, prompt: r`Combien de racines rationnelles le trinôme $x^2 - 2x - 1$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Étude de $x^2+x-1$ dans $\mathbb{R}$`, prompt: r`On considère $f(x) = x^2 + x - 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta = 5$`, r`Les racines de $f$ sont rationnelles.`, r`$f(x) = \left(x - \frac{-1+\sqrt5}{2}\right)\left(x - \frac{-1-\sqrt5}{2}\right)$ pour tout réel $x$.`, r`Les racines de $f$ sont $\frac{-1 \pm \sqrt5}{2}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Factorisation de $6x^2+5x-6$`, prompt: r`Quelle est la factorisation dans $\mathbb{Z}[x]$ du trinôme $6x^2 + 5x - 6$ ?`, type: "qcm", options: [r`$(3x+2)(2x-3)$`, r`$(3x-2)(2x+3)$`, r`$(3x-2)(2x-3)$`, r`$(6x-1)(x+6)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme de racines rationnelles`, prompt: r`Le trinôme $12x^2 - 11x + 2$ admet deux racines rationnelles. Leur somme s'écrit sous forme irréductible $\frac{a}{b}$ avec $a$ et $b$ entiers positifs. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 3 },
    { title: r`Racines de $4x^2+7x-2$`, prompt: r`Quelles sont les racines du trinôme $4x^2 + 7x - 2$ ?`, type: "qcm", options: [r`$2$ et $-\frac14$`, r`$-2$ et $-\frac14$`, r`$\frac14$ et $-2$`, r`$4$ et $-\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus grand entier $m$ pour deux racines entières`, prompt: r`Le trinôme $x^2 + mx - 18$, où $m$ est un entier, admet deux racines entières. Quelle est la plus grande valeur possible de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 4 },
    { title: r`Racine rationnelle positive de $3x^2+2x-8$`, prompt: r`Le trinôme $3x^2 + 2x - 8$ admet une racine rationnelle strictement positive. Quelle est sa valeur ?`, type: "qcm", options: [r`$\frac43$`, r`$\frac23$`, r`$-2$`, r`$\frac83$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les entiers $m$ pour $x^2+mx+12$`, prompt: r`Pour combien d'entiers $m$ distincts le trinôme $x^2 + mx + 12$ admet-il deux racines entières distinctes ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Compter les entiers $m$ pour $x^2-mx+6$`, prompt: r`Pour combien de valeurs de l'entier $m$ le trinôme $x^2 - mx + 6$ admet-il deux racines entières distinctes ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Plus petit coefficient pour des racines rationnelles`, prompt: r`Soit $a$ un entier strictement positif. Le trinôme $6x^2 + ax + 4$ admet deux racines rationnelles distinctes. Quelle est la plus petite valeur possible de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Propriétés du nombre d'or`, prompt: r`On pose $\alpha = \frac{1+\sqrt5}{2}$, racine de $x^2 - x - 1 = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\alpha^2 = \alpha + 1$`, r`$\alpha - \frac{1}{\alpha} = 1$`, r`$\frac{1}{\alpha} = \alpha + 1$`, r`$\alpha$ est racine de $x^2 - x - 1 = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur $4x^2-4x-3$`, prompt: r`On considère le trinôme $f(x) = 4x^2 - 4x - 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les racines de $f$ sont irrationnelles.`, r`La somme des racines vaut $1$.`, r`$f(x) = (2x-3)(2x+1)$ pour tout réel $x$.`, r`Le produit des racines vaut $-\frac34$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s4": [
    { title: r`Discriminant de $f_m(x)=x^2-(m+1)x+1$`, prompt: r`Pour $f_m(x) = x^2 - (m+1)x + 1$, le discriminant $\Delta$ est égal à :`, type: "qcm", options: [r`$(m+1)(m-3)$`, r`$(m-1)(m+3)$`, r`$(m-1)(m-3)$`, r`$(m+1)(m+3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Racine double pour $m=-3$`, prompt: r`Pour $m = -3$, le trinôme $f_m(x) = x^2 - (m+1)x + 1$ admet une racine double. Quelle est cette racine ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Signe de $f_m$ quand $-3 < m < 1$`, prompt: r`Lorsque $-3 < m < 1$, que peut-on dire du trinôme $f_m(x) = x^2 - (m+1)x + 1$ ?`, type: "qcm", options: [r`$f_m(x) < 0$ pour tout réel $x$.`, r`$f_m(x) \ge 0$ pour tout réel $x$, avec annulation en un réel.`, r`$f_m(x) > 0$ pour tout réel $x$.`, r`$f_m$ change de signe sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de racines réelles pour $m=0$`, prompt: r`Combien de racines réelles le trinôme $f_0(x) = x^2 - x + 1$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Premières propriétés de $f_m$`, prompt: r`On considère $f_m(x) = x^2 - (m+1)x + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta = (m-1)(m+3)$`, r`$f_0(x) = x^2 - x + 1$`, r`Pour $m = -3$, $f_{-3}$ n'admet aucune racine réelle.`, r`Pour $-3 < m < 1$, $f_m(x) > 0$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Signe de $f_m$ quand $\Delta > 0$`, prompt: r`Lorsque $m < -3$ ou $m > 1$, le trinôme $f_m(x) = x^2 - (m+1)x + 1$ admet deux racines réelles $x_1 < x_2$. Alors :`, type: "qcm", options: [r`$f_m(x) > 0$ à l'extérieur de $[x_1\,;\,x_2]$ et $f_m(x) < 0$ à l'intérieur.`, r`$f_m(x) < 0$ à l'extérieur de $[x_1\,;\,x_2]$ et $f_m(x) > 0$ à l'intérieur.`, r`$f_m(x) > 0$ pour tout réel $x$.`, r`$f_m(x) < 0$ pour tout réel $x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus petit entier rendant $f_m$ strictement positif`, prompt: r`Quel est le plus petit entier $m$ tel que $f_m(x) = x^2 - (m+1)x + 1$ soit strictement positif pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Nombre de racines pour $m=2$`, prompt: r`Le trinôme $f_2(x) = x^2 - 3x + 1$ admet :`, type: "qcm", options: [r`une racine double.`, r`aucune racine réelle.`, r`une infinité de racines réelles.`, r`deux racines réelles distinctes.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Compter les entiers $m$ donnant deux racines`, prompt: r`Combien d'entiers $m$ appartenant à $\{-5\,;\,-4\,;\,\ldots\,;\,4\,;\,5\}$ rendent le trinôme $f_m(x) = x^2 - (m+1)x + 1$ discriminant strictement positif ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Étude de $f_3$`, prompt: r`On considère $f_3(x) = x^2 - 4x + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta = 12$`, r`$f_3$ admet deux racines réelles distinctes.`, r`La somme des racines de $f_3$ vaut $4$.`, r`Le produit des racines de $f_3$ vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition pour une racine réelle unique`, prompt: r`L'équation $f_m(x) = 0$, avec $f_m(x) = x^2 - (m+1)x + 1$, admet exactement une solution réelle si et seulement si :`, type: "qcm", options: [r`$m = 1$`, r`$m = -3$ ou $m = 1$`, r`$m = -3$`, r`$-3 < m < 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur positive de $m$ pour une somme de carrés`, prompt: r`Soit $m$ un réel strictement positif tel que $f_m(x) = x^2 - (m+1)x + 1$ admette deux racines réelles $x_1$ et $x_2$ vérifiant $x_1^2 + x_2^2 = 14$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Ensemble des $m$ pour lesquels $f_m \ge 0$`, prompt: r`L'ensemble des réels $m$ tels que $f_m(x) = x^2 - (m+1)x + 1 \ge 0$ pour tout réel $x$ est :`, type: "qcm", options: [r`$]-3\,;\,1[$`, r`$]-\infty\,;\,-3] \cup [1\,;\,+\infty[$`, r`$[-3\,;\,1]$`, r`$[1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Entiers $m$ pour lesquels $g_m > 0$`, prompt: r`Soit $g_m(x) = x^2 - 2mx + m + 2$. Combien de valeurs entières de $m$ rendent $g_m(x) > 0$ pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Deux racines distinctes pour $g_m$`, prompt: r`Le trinôme $g_m(x) = x^2 - 2mx + m + 2$ admet deux racines réelles distinctes si et seulement si :`, type: "qcm", options: [r`$m < -1$ ou $m > 2$`, r`$-1 < m < 2$`, r`$m < -1$ seulement`, r`$m > 2$ seulement`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des entiers donnant deux racines positives`, prompt: r`On considère les entiers $m$ compris entre $-5$ et $5$. Quelle est la somme des entiers $m$ pour lesquels $f_m(x) = x^2 - (m+1)x + 1$ admet deux racines réelles strictement positives ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Racines de signes contraires pour $g_m$`, prompt: r`Le trinôme $g_m(x) = x^2 - 2mx + m + 2$ admet deux racines réelles de signes contraires si et seulement si :`, type: "qcm", options: [r`$m > 2$`, r`$-2 < m < 2$`, r`$m < -1$`, r`$m < -2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Compter les entiers $m$ pour $g_m$`, prompt: r`Parmi les entiers $m$ compris entre $-5$ et $5$, combien rendent le trinôme $g_m(x) = x^2 - 2mx + m + 2$ discriminant strictement positif ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Synthèse sur la discussion de $f_m$`, prompt: r`On considère $f_m(x) = x^2 - (m+1)x + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f_m(x) \ge 0$ pour tout réel $x$ si et seulement si $-3 \le m \le 1$.`, r`Si $m > 1$, alors $f_m$ admet deux racines réelles distinctes.`, r`Si $m < -3$, alors les deux racines de $f_m$ sont strictement positives.`, r`Pour $m = 1$, $f_1(x) = (x-1)^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur la discussion de $g_m$`, prompt: r`On considère $g_m(x) = x^2 - 2mx + m + 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$g_m(x) > 0$ pour tout réel $x$ si et seulement si $-1 \le m \le 2$.`, r`$g_m$ admet deux racines réelles distinctes si et seulement si $m < -1$ ou $m > 2$.`, r`Pour $m = -1$, $g_{-1}(x) = (x+1)^2$.`, r`Pour $m = 0$, $g_0(x) = x^2 + 2$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s5": [
    { title: r`Minimum global d'une forme canonique`, prompt: r`Soit $f(x) = a(x-\alpha)^2 + \beta$ avec $a > 0$. Le minimum de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$\alpha$`, r`$\beta$`, r`$-\beta$`, r`$\frac{\beta}{\alpha}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum de $x^2-4x+7$`, prompt: r`Quelle est la valeur minimale de $f(x) = x^2 - 4x + 7$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Minimum de $2(x-1)^2-5$ sur $[-2\,;\,3]$`, prompt: r`Quelle est la valeur minimale de $f(x) = 2(x-1)^2 - 5$ sur l'intervalle $[-2\,;\,3]$ ?`, type: "qcm", options: [r`$13$`, r`$3$`, r`$-5$`, r`$-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Maximum de $-x^2+6x-2$`, prompt: r`Quelle est la valeur maximale de $f(x) = -x^2 + 6x - 2$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Règles de l'extremum sur un intervalle`, prompt: r`Soit $f(x) = a(x-\alpha)^2 + \beta$ avec $a \neq 0$, étudiée sur un intervalle fermé $[u\,;\,v]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\alpha \in [u\,;\,v]$, l'extremum global de $f$ sur $\mathbb{R}$ est atteint dans l'intervalle.`, r`Si $\alpha \notin [u\,;\,v]$, la fonction $f$ est monotone sur $[u\,;\,v]$.`, r`Si $a > 0$ et $\alpha \in [u\,;\,v]$, le maximum de $f$ sur $[u\,;\,v]$ est $\beta$.`, r`Si $\alpha \notin [u\,;\,v]$, les extremums de $f$ sur $[u\,;\,v]$ sont $f(u)$ et $f(v)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Maximum de $x^2-4x+1$ sur $[0\,;\,3]$`, prompt: r`Quelle est la valeur maximale de $f(x) = x^2 - 4x + 1$ sur $[0\,;\,3]$ ?`, type: "qcm", options: [r`$1$`, r`$-3$`, r`$-2$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum de $x^2-6x+4$ sur $[0\,;\,4]$`, prompt: r`Quelle est la valeur maximale de $f(x) = x^2 - 6x + 4$ sur $[0\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Position du maximum de $-x^2+2x+3$ sur $[2\,;\,5]$`, prompt: r`Le maximum de $f(x) = -x^2 + 2x + 3$ sur $[2\,;\,5]$ est atteint pour :`, type: "qcm", options: [r`$x = 1$`, r`$x = 5$`, r`$x = 3$`, r`$x = 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Maximum de $2x^2-12x+5$ sur $[1\,;\,4]$`, prompt: r`Quelle est la valeur maximale de $f(x) = 2x^2 - 12x + 5$ sur $[1\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Étude de $x^2-2x+3$ sur $[0\,;\,4]$`, prompt: r`On considère $f(x) = x^2 - 2x + 3$ sur $[0\,;\,4]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le minimum de $f$ sur $[0\,;\,4]$ vaut $2$ et est atteint en $x = 1$.`, r`Le maximum de $f$ sur $[0\,;\,4]$ vaut $2$.`, r`Le maximum de $f$ sur $[0\,;\,4]$ vaut $11$ et est atteint en $x = 4$.`, r`$f$ est décroissante sur $[0\,;\,1]$ et croissante sur $[1\,;\,4]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Minimum paramétrique sur $[0\,;\,2]$`, prompt: r`Pour $f_m(x) = x^2 - 2mx + 1$, le minimum de $f_m$ sur $[0\,;\,2]$ vaut $1-m^2$ si et seulement si :`, type: "qcm", options: [r`$m \le 0$`, r`$0 \le m \le 2$`, r`$m \ge 2$`, r`tout réel $m$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus grand $a$ pour un maximum en $0$`, prompt: r`Soit $a > 2$ et $f(x) = x^2 - 4x + 5$ sur $[0\,;\,a]$. Quelle est la plus grande valeur de $a$ pour laquelle le maximum de $f$ sur $[0\,;\,a]$ est atteint en $x = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Retrouver un trinôme par son minimum`, prompt: r`Le trinôme $f(x) = x^2 + px + q$ atteint son minimum $-1$ en $x = 2$. Que vaut $p + q$ ?`, type: "qcm", options: [r`$3$`, r`$-4$`, r`$-1$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Aire maximale d'un rectangle de périmètre 24`, prompt: r`Un rectangle a un périmètre de $24$ cm. Quelle est son aire maximale, en cm² ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Minimum paramétrique sur $[1\,;\,3]$`, prompt: r`Le minimum de $f_m(x) = x^2 - 2x + m$ sur $[1\,;\,3]$ vaut $0$ si et seulement si :`, type: "qcm", options: [r`$m = 1$`, r`$m = 2$`, r`$m = 3$`, r`$m = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des paramètres donnant un minimum égal à $-3$`, prompt: r`On considère $f_m(x) = x^2 - 2mx + 1$ sur $[-1\,;\,2]$. La somme des valeurs de $m$ pour lesquelles le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $-3$ est :`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Nombre de paramètres donnant un minimum égal à $-3$`, prompt: r`Pour combien de valeurs du réel $m$ le minimum de $f_m(x) = x^2 - 2mx + 1$ sur $[-1\,;\,2]$ vaut-il $-3$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Aire maximale d'un enclos au bord d'une rivière`, prompt: r`Un éleveur dispose de $100$ mètres de clôture pour délimiter un enclos rectangulaire le long d'une rivière, celle-ci formant un côté sans clôture. Quelle est l'aire maximale de l'enclos, en m² ?`, type: "numeric", answer: { type: "numeric", value: 1250 }, difficulty: 5 },
    { title: r`Synthèse sur $f_m$ et son minimum`, prompt: r`On considère $f_m(x) = x^2 - 2mx + 1$ sur $[-1\,;\,2]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m \in [-1\,;\,2]$, le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $1-m^2$.`, r`Si $m > 2$, le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $5-4m$.`, r`Pour $m = -2$, le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $-3$.`, r`Si $m < -1$, le minimum de $f_m$ sur $[-1\,;\,2]$ est atteint en $x = -1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur $x^2-4x+5$ et ses restrictions`, prompt: r`Soit $f(x) = x^2 - 4x + 5$ et $a > 2$. On étudie $f$ sur $[0\,;\,a]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a = 3$, le maximum de $f$ sur $[0\,;\,a]$ vaut $f(3)$.`, r`Pour $a \in ]2\,;\,4]$, le maximum de $f$ sur $[0\,;\,a]$ est atteint en $x = 0$.`, r`Pour $a > 4$, le maximum de $f$ sur $[0\,;\,a]$ est atteint en $x = a$.`, r`Pour tout $a > 2$, le minimum de $f$ sur $[0\,;\,a]$ vaut $1$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s6": [
    { title: r`Équation caractéristique de Fibonacci`, prompt: r`On cherche les réels $r$ tels que $u_n = r^n$ vérifie la relation $u_{n+2} = u_{n+1} + u_n$ pour tout $n$. L'équation vérifiée par $r$ est :`, type: "qcm", options: [r`$r^2 + r + 1 = 0$`, r`$r^2 - r - 1 = 0$`, r`$r^2 - r + 1 = 0$`, r`$r^2 + r - 1 = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $F_6$`, prompt: r`La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1}+F_n$. Quelle est la valeur de $F_6$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Racine positive de $r^2-r-1=0$`, prompt: r`Quelle est la racine strictement positive de l'équation $r^2 - r - 1 = 0$ ?`, type: "qcm", options: [r`$\frac{1-\sqrt5}{2}$`, r`$\sqrt5$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{\sqrt5-1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Terme suivant d'une suite de Fibonacci`, prompt: r`Une suite $(u_n)$ vérifie $u_{n+2} = u_{n+1}+u_n$ avec $u_0 = 2$ et $u_1 = 5$. Les premiers termes sont $2, 5, 7, 12, 19$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 1 },
    { title: r`Premières propriétés de la suite de Fibonacci`, prompt: r`Parmi les affirmations suivantes sur les suites vérifiant $u_{n+2} = u_{n+1}+u_n$ et sur l'équation $r^2-r-1 = 0$, lesquelles sont vraies ?`, type: "multi", options: [r`Une suite vérifiant $u_{n+2} = u_{n+1}+u_n$ est entièrement déterminée par $u_0$ et $u_1$.`, r`L'équation caractéristique est $r^2 - r - 1 = 0$.`, r`Les deux racines de $r^2 - r - 1 = 0$ sont strictement positives.`, r`Si $\varphi = \frac{1+\sqrt5}{2}$, alors $\varphi^2 = \varphi + 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calculer $F_{10}$`, prompt: r`La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1}+F_n$. Quelle est la valeur de $F_{10}$ ?`, type: "qcm", options: [r`$55$`, r`$34$`, r`$89$`, r`$21$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cinquième terme d'une suite de Fibonacci`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$, $u_1 = 3$ et $u_{n+2} = u_{n+1}+u_n$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Calculer $\varphi - \frac{1}{\varphi}$`, prompt: r`Soit $\varphi = \frac{1+\sqrt5}{2}$, qui vérifie $\varphi^2 = \varphi + 1$. Que vaut $\varphi - \frac{1}{\varphi}$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$\sqrt5$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rapport de deux termes de Fibonacci`, prompt: r`Avec $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1}+F_n$, que vaut le quotient $\frac{F_6}{F_5}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 3 },
    { title: r`Propriétés des termes de Fibonacci`, prompt: r`On considère la suite de Fibonacci définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1}+F_n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $n \ge 0$, $F_{n+2} = F_{n+1}+F_n$.`, r`$F_0 = 1$`, r`Pour tout $n \ge 0$, $F_{n+3} = 2F_{n+1}+F_n$.`, r`$F_0+F_1+F_2+F_3+F_4+F_5 = 12$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Formule de Binet`, prompt: r`On pose $\varphi = \frac{1+\sqrt5}{2}$ et $\psi = \frac{1-\sqrt5}{2}$, racines de $r^2-r-1 = 0$. Pour la suite de Fibonacci $F_0=0$, $F_1=1$, la formule de Binet est :`, type: "qcm", options: [r`$F_n = \frac{\varphi^n+\psi^n}{\sqrt5}$`, r`$F_n = \frac{\varphi^n-\psi^n}{\sqrt5}$`, r`$F_n = \frac{\varphi^n-\psi^n}{5}$`, r`$F_n = \frac{\varphi^n+\psi^n}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer $L_4$`, prompt: r`On pose $\varphi = \frac{1+\sqrt5}{2}$, $\psi = \frac{1-\sqrt5}{2}$ et $L_n = \varphi^n+\psi^n$ pour tout $n \ge 0$. Quelle est la valeur de $L_4$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Limite du quotient de Fibonacci`, prompt: r`Soit $(F_n)$ la suite de Fibonacci ($F_0=0$, $F_1=1$). Le quotient $\frac{F_{n+1}}{F_n}$ tend, quand $n$ tend vers $+\infty$, vers :`, type: "qcm", options: [r`$1$`, r`$\sqrt5$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{1-\sqrt5}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sixième terme d'une suite de Fibonacci`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 2$, $u_1 = 5$ et $u_{n+2} = u_{n+1}+u_n$. Quelle est la valeur de $u_6$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 4 },
    { title: r`Puissance de la racine négative`, prompt: r`Soit $\psi = \frac{1-\sqrt5}{2}$, racine de $r^2-r-1 = 0$. Que vaut $\psi^2$ ?`, type: "qcm", options: [r`$\psi+1$`, r`$\psi-1$`, r`$1-\psi$`, r`$-\psi$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Puissance de $\varphi$ écrite avec Fibonacci`, prompt: r`On note $\varphi = \frac{1+\sqrt5}{2}$ et $(F_n)$ la suite de Fibonacci ($F_0=0$, $F_1=1$). On admet que $\varphi^n = F_n\varphi + F_{n-1}$ pour tout $n \ge 1$. Le réel $\varphi^5$ s'écrit $a\varphi+b$ avec $a$ et $b$ entiers. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Identité de Cassini`, prompt: r`Pour la suite de Fibonacci $F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$, que vaut $F_{n+1}F_{n-1}-F_n^2$ pour $n \ge 1$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$(-1)^{n+1}$`, r`$(-1)^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Calculer $L_8$`, prompt: r`On pose $\varphi = \frac{1+\sqrt5}{2}$, $\psi = \frac{1-\sqrt5}{2}$ et $L_n = \varphi^n+\psi^n$. Les suites $(L_n)$ et $(F_n)$ vérifient la même relation de récurrence $u_{n+2} = u_{n+1}+u_n$, avec $L_0 = 2$ et $L_1 = 1$. Quelle est la valeur de $L_8$ ?`, type: "numeric", answer: { type: "numeric", value: 47 }, difficulty: 5 },
    { title: r`Synthèse sur les formules de Fibonacci`, prompt: r`Parmi les affirmations suivantes sur la suite de Fibonacci ($F_0=0$, $F_1=1$) et le nombre d'or $\varphi = \frac{1+\sqrt5}{2}$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $n \ge 1$, $F_{n+1}F_{n-1}-F_n^2 = (-1)^n$.`, r`Pour tout $n \ge 0$, $F_n = \frac{\varphi^n-\psi^n}{\sqrt5}$ avec $\psi = \frac{1-\sqrt5}{2}$.`, r`Pour tout $n \ge 0$, $\frac{F_{n+2}}{F_{n+1}} = \varphi$ exactement.`, r`Pour tout $n \ge 0$, $F_{n+1}^2+F_n^2 = F_{2n+1}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur les racines $\varphi$ et $\psi$`, prompt: r`On pose $\varphi = \frac{1+\sqrt5}{2}$ et $\psi = \frac{1-\sqrt5}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\varphi+\psi = -1$`, r`$\varphi\psi = -1$`, r`$\varphi^2+\psi^2 = 3$`, r`$\frac{1}{\varphi}+\frac{1}{\psi} = -1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p10-s7": [
    { title: r`Premier test de l'algorithme`, prompt: r`On considère l'algorithme de résolution de $ax^2+bx+c = 0$ qui commence par tester « si $a = 0$ ». Dans ce cas, l'algorithme :`, type: "qcm", options: [r`retourne $0$.`, r`signale l'erreur « pas du second degré ».`, r`retourne $-\frac{b}{2a}$.`, r`retourne $\frac{-b \pm \sqrt{\Delta}}{2a}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Exécuter l'algorithme avec $(1\,;\,-3\,;\,2)$`, prompt: r`On exécute l'algorithme $\mathrm{racines}(1\,;\,-3\,;\,2)$. Quelle est la plus grande solution retournée ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Exécuter l'algorithme avec $(2\,;\,-4\,;\,2)$`, prompt: r`Que retourne l'algorithme racines(2, -4, 2) ?`, type: "qcm", options: [r`Le message « aucune solution réelle ».`, r`Deux valeurs distinctes : $0$ et $2$.`, r`La valeur $1$.`, r`Une erreur « pas du second degré ».`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de solutions retournées pour $(1\,;\,2\,;\,5)$`, prompt: r`On exécute l'algorithme $\mathrm{racines}(1\,;\,2\,;\,5)$. Combien de solutions réelles l'algorithme retourne-t-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Comprendre les trois cas de l'algorithme`, prompt: r`Parmi les affirmations suivantes sur l'algorithme de résolution complète, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a = 0$, l'algorithme signale l'erreur « pas du second degré ».`, r`L'algorithme calcule $\Delta = b \times b - 4 \times a \times c$.`, r`Si $\Delta = 0$, l'algorithme retourne deux valeurs identiques écrites séparément.`, r`Si $\Delta < 0$, l'algorithme retourne « aucune solution réelle ».`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Exécuter l'algorithme avec $(1\,;\,4\,;\,4)$`, prompt: r`Que retourne l'algorithme racines(1, 4, 4) ?`, type: "qcm", options: [r`$-2$`, r`$2$`, r`$-4$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Exécuter l'algorithme avec $(2\,;\,1\,;\,-6)$`, prompt: r`On exécute l'algorithme $\mathrm{racines}(2\,;\,1\,;\,-6)$. Quelle est la plus petite solution retournée ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Condition d'erreur de l'algorithme`, prompt: r`L'algorithme retourne l'erreur « pas du second degré » si et seulement si :`, type: "qcm", options: [r`$b = 0$`, r`$\Delta = 0$`, r`$\Delta < 0$`, r`$a = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Exécuter l'algorithme avec $(1\,;\,-2\,;\,1)$`, prompt: r`On exécute l'algorithme $\mathrm{racines}(1\,;\,-2\,;\,1)$. Quelle valeur numérique unique est retournée ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Exécuter l'algorithme avec $(1\,;\,-5\,;\,6)$`, prompt: r`On exécute l'algorithme racines(1, -5, 6). Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\Delta = 1$`, r`L'algorithme retourne « aucune solution réelle ».`, r`L'algorithme retourne les deux valeurs $2$ et $3$.`, r`La somme des valeurs retournées vaut $5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Exécuter l'algorithme avec $(2\,;\,-3\,;\,-1)$`, prompt: r`Quelles sont les deux valeurs retournées par l'algorithme racines(2, -3, -1) ?`, type: "qcm", options: [r`$\frac{3 \pm \sqrt{17}}{2}$`, r`$\frac{3 \pm \sqrt{17}}{4}$`, r`$\frac{-3 \pm \sqrt{17}}{4}$`, r`$3 \pm \sqrt{17}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trouver $m$ pour une valeur unique`, prompt: r`On exécute l'algorithme racines(1, m, 9) et on souhaite qu'il retourne une seule valeur réelle. Quelle est la valeur strictement positive de $m$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Condition pour deux valeurs distinctes`, prompt: r`L'algorithme retourne exactement deux valeurs réelles distinctes si et seulement si :`, type: "qcm", options: [r`$a = 0$`, r`$a \neq 0$ et $\Delta \ge 0$`, r`$a \neq 0$ et $\Delta > 0$`, r`$\Delta > 0$ sans condition sur $a$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les entiers $m$ donnant deux valeurs`, prompt: r`On considère les entiers $m \in \{-5\,;\,-4\,;\,\ldots\,;\,4\,;\,5\}$. Pour combien d'entre eux l'algorithme racines(m, 2, 1) retourne-t-il deux valeurs réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Exécuter l'algorithme avec $(-2\,;\,3\,;\,2)$`, prompt: r`Quelles sont les deux valeurs retournées par l'algorithme racines(-2, 3, 2) ?`, type: "qcm", options: [r`$-\frac12$ et $2$`, r`$\frac12$ et $-2$`, r`$-2$ et $-\frac12$`, r`$-\frac12$ et $-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les entiers $m$ pour $(2\,;\,-2m\,;\,m+1)$`, prompt: r`Parmi les entiers $m$ compris entre $-5$ et $5$, pour combien d'entre eux l'algorithme $\mathrm{racines}(2\,;\,-2m\,;\,m+1)$ retourne-t-il deux valeurs réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Supprimer le test sur $a$`, prompt: r`On modifie l'algorithme en supprimant le test « si $a = 0$ » et on l'exécute avec $a = 0$, $b = 2$, $c = 4$. Que se passe-t-il alors ?`, type: "qcm", options: [r`L'algorithme retourne $-2$ sans erreur.`, r`L'algorithme retourne l'erreur « pas du second degré ».`, r`L'algorithme retourne $0$.`, r`L'algorithme effectue une division par zéro.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Compter les entiers $m$ pour $(m\,;\,m+1\,;\,1)$`, prompt: r`On considère les entiers $m$ non nuls compris entre $-10$ et $10$. Pour combien d'entre eux l'algorithme racines(m, m+1, 1) retourne-t-il deux valeurs réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 5 },
    { title: r`Synthèse sur le fonctionnement de l'algorithme`, prompt: r`Parmi les affirmations suivantes sur l'algorithme racines(a, b, c), lesquelles sont vraies ?`, type: "multi", options: [r`Le test « si $a = 0$ » doit être placé avant tout calcul de racine, car les formules divisent par $a$.`, r`Pour racines(1, 0, 0), l'algorithme calcule $\Delta = 0$ puis retourne $0$.`, r`Pour racines(1, 0, 1), l'algorithme retourne deux valeurs complexes.`, r`Pour racines(2, -4, 2), l'algorithme retourne une seule valeur, égale à $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse avec le paramètre $m$`, prompt: r`On étudie l'algorithme $\mathrm{racines}(1\,;\,-2m\,;\,m^2-1)$, où $m$ est un réel. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $m = 1$, l'algorithme retourne une seule valeur car $c = 0$.`, r`Pour tout réel $m$, $\Delta = 4$.`, r`Pour $m = 1$, l'algorithme retourne les deux valeurs $0$ et $2$.`, r`Pour $m = 0$, l'algorithme retourne les deux valeurs $-1$ et $1$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s0": [
    { title: r`Abscisse du sommet de f(x) = 2x^2 - 8x + 5`, prompt: r`Pour $f(x)=2x^2-8x+5$, quelle est la valeur de $\alpha=-\frac{b}{2a}$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$4$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Abscisse du sommet de f(x) = x^2 - 6x + 2`, prompt: r`Pour $f(x)=x^2-6x+2$, quelle est la valeur de $\alpha$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Forme canonique de x^2 - 4x + 3`, prompt: r`Quelle est la forme canonique du trinôme $f(x)=x^2-4x+3$ ?`, type: "qcm", options: [r`$(x+2)^2-1$`, r`$(x-2)^2+1$`, r`$(x-2)^2-1$`, r`$(x-2)^2-7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Sommet et axe de symétrie de x^2 - 4x + 3`, prompt: r`Pour $f(x)=x^2-4x+3=(x-2)^2-1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le sommet de la parabole est $S(2\,;-1)$.`, r`L'axe de symétrie est la droite d'équation $x=2$.`, r`La parabole est tournée vers le haut.`, r`Le sommet est $S(-2\,;-1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minimum de f(x) = x^2 - 4x + 3`, prompt: r`Pour $f(x)=x^2-4x+3$, quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 2 },
    { title: r`Minimum de f(x) = 2x^2 - 12x + 11`, prompt: r`Pour $f(x)=2x^2-12x+11$, quelle est la valeur de $\beta$, c'est-à-dire du minimum de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Forme canonique de 2x^2 - 12x + 11`, prompt: r`Quelle est la forme canonique du trinôme $f(x)=2x^2-12x+11$ ?`, type: "qcm", options: [r`$2(x+3)^2-7$`, r`$2(x-3)^2-7$`, r`$2(x-3)^2+7$`, r`$(x-3)^2-7$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Sommet et maximum de -x^2 + 6x - 5`, prompt: r`Pour $f(x)=-x^2+6x-5$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=-(x-3)^2+4$.`, r`Le sommet est $S(3\,;4)$.`, r`$f$ admet un maximum égal à $4$.`, r`$f$ admet un minimum égal à $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Maximum de f(x) = -x^2 + 6x - 5`, prompt: r`Pour $f(x)=-x^2+6x-5$, quelle est la valeur du maximum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Minimum de f(x) = 3x^2 + 6x + 1`, prompt: r`Pour $f(x)=3x^2+6x+1$, quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 3 },
    { title: r`Minimum de f(x) = 2x^2 - 8x + 9`, prompt: r`Pour $f(x)=2x^2-8x+9$, quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Forme canonique de -2x^2 + 4x + 1`, prompt: r`Quelle est la forme canonique du trinôme $f(x)=-2x^2+4x+1$ ?`, type: "qcm", options: [r`$-2(x+1)^2+3$`, r`$-2(x-1)^2-3$`, r`$2(x-1)^2+3$`, r`$-2(x-1)^2+3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variations de f(x) = x^2 - 2x + 3`, prompt: r`Pour $f(x)=x^2-2x+3$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=(x-1)^2+2$.`, r`Le minimum de $f$ est $2$, atteint en $x=1$.`, r`$f$ est décroissante sur $]-\infty\,;1]$ et croissante sur $[1\,;+\infty[$.`, r`$f$ est croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum de f(x) = (1/2)x^2 - 3x + 1`, prompt: r`Pour $f(x)=\frac12x^2-3x+1$, quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3.5 }, difficulty: 4 },
    { title: r`Valeur de beta pour f(x) = 2x^2 + 4x + 5`, prompt: r`Pour $f(x)=2x^2+4x+5$, quelle est la valeur de $\beta$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 4 },
    { title: r`Nombre de solutions de f(x) = m pour x^2 - 4x + 5`, prompt: r`Soit $f(x)=x^2-4x+5$. Pour quelles valeurs de $m$ l'équation $f(x)=m$ admet-elle deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m>1$`, r`$m<1$`, r`$m\ge1$`, r`$m>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de f(x) = x^2 - 4x + 5`, prompt: r`Soit $f(x)=x^2-4x+5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=(x-2)^2+1$.`, r`Pour tout réel $x$, $f(x)\ge1$.`, r`L'équation $f(x)=1$ admet une unique solution $x=2$.`, r`L'équation $f(x)=0$ admet deux solutions réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Intersection de deux paraboles`, prompt: r`Soit $f(x)=x^2-4x+5$ et $g(x)=-x^2+2x+1$. Quelle est la plus grande abscisse d'un point d'intersection des paraboles de $f$ et de $g$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Paramètre pour un minimum égal à 3`, prompt: r`Pour quelle valeur du réel $m$ le trinôme $f(x)=x^2-4x+m$ admet-il un minimum égal à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Minimum de f(x) = x^2 - 6x + 10`, prompt: r`Pour $f(x)=x^2-6x+10$, quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s1": [
    { title: r`Discriminant de 2x^2 - 5x + 3`, prompt: r`Quelle est la valeur du discriminant $\Delta=b^2-4ac$ de l'équation $2x^2-5x+3=0$ ?`, type: "qcm", options: [r`$1$`, r`$49$`, r`$-1$`, r`$25$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Discriminant de x^2 - 7x + 10`, prompt: r`Quelle est la valeur du discriminant $\Delta=b^2-4ac$ de l'équation $x^2-7x+10=0$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Nombre de solutions de x^2 + x + 1 = 0`, prompt: r`Combien de solutions réelles l'équation $x^2+x+1=0$ admet-elle ?`, type: "qcm", options: [r`une solution double`, r`deux solutions distinctes`, r`aucune solution réelle`, r`une seule solution`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Discriminant et racines de x^2 - 5x + 6 = 0`, prompt: r`Pour l'équation $x^2-5x+6=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=1$.`, r`Les solutions sont $2$ et $3$.`, r`$x_1+x_2=5$.`, r`$x_1x_2=-6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus grande racine de x^2 - 5x + 6 = 0`, prompt: r`Quelle est la plus grande racine de l'équation $x^2-5x+6=0$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Racine double de 4x^2 - 12x + 9 = 0`, prompt: r`Quelle est la racine double de l'équation $4x^2-12x+9=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Somme et produit des racines de 2x^2 + 5x - 3 = 0`, prompt: r`Pour l'équation $2x^2+5x-3=0$, quelles sont la somme $S=x_1+x_2$ et le produit $P=x_1x_2$ des racines ?`, type: "qcm", options: [r`$S=\frac{5}{2}$ et $P=-\frac{3}{2}$`, r`$S=-\frac52$ et $P=-\frac32$`, r`$S=-\frac52$ et $P=\frac32$`, r`$S=5$ et $P=-3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Discriminant et racines de x^2 - 3x - 4 = 0`, prompt: r`Pour l'équation $x^2-3x-4=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=25$.`, r`Les solutions sont $-1$ et $4$.`, r`$x_1+x_2=3$.`, r`$x_1x_2=4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus petite racine de 2x^2 - 7x + 3 = 0`, prompt: r`Quelle est la plus petite racine de l'équation $2x^2-7x+3=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Nombre de solutions de x^2 - 4x + 4 = 0`, prompt: r`Combien de solutions réelles l'équation $x^2-4x+4=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 3 },
    { title: r`Discriminant réduit de x^2 - 6x + 5`, prompt: r`Pour $f(x)=x^2-6x+5$, quelle est la valeur du discriminant réduit $\Delta'=b'^2-ac$, où $b'$ vérifie $b=2b'$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Factorisation de 2x^2 - 6x + 4`, prompt: r`Quelle est la forme factorisée du trinôme $2x^2-6x+4$ ?`, type: "qcm", options: [r`$(x-1)(x-2)$`, r`$2(x+1)(x+2)$`, r`$2(x-1)(x+2)$`, r`$2(x-1)(x-2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Discriminant et signe de 3x^2 - 2x + 1`, prompt: r`Pour $f(x)=3x^2-2x+1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-8$.`, r`L'équation $f(x)=0$ n'admet aucune solution réelle.`, r`$f(x)>0$ pour tout réel $x$.`, r`L'équation $f(x)=0$ admet une racine double.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des carrés des racines de x^2 - 5x + 6 = 0`, prompt: r`Pour l'équation $x^2-5x+6=0$, quelle est la valeur de $x_1^2+x_2^2$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Produit des racines de 2x^2 + 3x - 2 = 0`, prompt: r`Pour l'équation $2x^2+3x-2=0$, quelle est la valeur du produit des racines ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 4 },
    { title: r`Forme factorisée de x^2 - 2x - 3`, prompt: r`Quelle est la forme factorisée du trinôme $f(x)=x^2-2x-3$ ?`, type: "qcm", options: [r`$(x-3)(x+1)$`, r`$(x+3)(x-1)$`, r`$(x-3)(x-1)$`, r`$(x+3)(x+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Discriminant et factorisation de 2x^2 - 8x + 6`, prompt: r`Pour $f(x)=2x^2-8x+6$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=16$.`, r`$f(x)=2(x-1)(x-3)$.`, r`$x_1+x_2=4$.`, r`$x_1x_2=6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Paramètre pour une racine double`, prompt: r`Pour quelle valeur strictement positive du réel $m$ l'équation $2x^2+mx+8=0$ admet-elle une racine double ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Inverse des racines de x^2 - 7x + 5 = 0`, prompt: r`Pour l'équation $x^2-7x+5=0$, quelle est la valeur de $\frac{1}{x_1}+\frac{1}{x_2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.4 }, difficulty: 6 },
    { title: r`Somme des carrés des racines de 2x^2 - 6x + 1 = 0`, prompt: r`Pour l'équation $2x^2-6x+1=0$, quelle est la valeur de $x_1^2+x_2^2$ ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s2": [
    { title: r`Racines de 2x^2 - 5x + 3 = 0`, prompt: r`Pour l'équation $2x^2-5x+3=0$, on vérifie $a+b+c=0$. Quelles sont les deux racines ?`, type: "qcm", options: [r`1 et 3/2`, r`-1 et 3/2`, r`1 et -3/2`, r`1 et 2/3`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Racine autre que 1 pour 4x^2 - 7x + 3 = 0`, prompt: r`Pour l'équation $4x^2-7x+3=0$, on vérifie $a+b+c=0$. Quelle est la racine différente de $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Racines de x^2 + 3x + 2 = 0`, prompt: r`Pour l'équation $x^2+3x+2=0$, on vérifie $a-b+c=0$. Quelles sont les deux racines ?`, type: "qcm", options: [r`$x=-1$ et $x=2$`, r`$x=1$ et $x=-2$`, r`$x=-1$ et $x=-2$`, r`$x=1$ et $x=2$ (racine double)`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Racines évidentes de 2x^2 + x - 3 = 0`, prompt: r`Pour l'équation $2x^2+x-3=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$a+b+c=0$.`, r`$1$ est racine.`, r`L'autre racine est $-\frac32$.`, r`Les racines sont $-1$ et $\frac32$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Racine autre que 1 pour x^2 - 5x + 4 = 0`, prompt: r`Pour l'équation $x^2-5x+4=0$, quelle est la racine autre que $1$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 2 },
    { title: r`Racine autre que -1 pour 2x^2 + 5x + 3 = 0`, prompt: r`Pour l'équation $2x^2+5x+3=0$, on vérifie $a-b+c=0$. Quelle est la racine différente de $-1$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 2 },
    { title: r`Racines de 5x^2 - 9x + 4 = 0`, prompt: r`Pour l'équation $5x^2-9x+4=0$, on vérifie $a+b+c=0$. Quelles sont les deux racines ?`, type: "qcm", options: [r`1 et 5/4`, r`1 et 4/5`, r`-1 et 4/5`, r`1 et -4/5`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racines évidentes de x^2 + 4x + 3 = 0`, prompt: r`Pour l'équation $x^2+4x+3=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$a-b+c=0$.`, r`$-1$ est racine.`, r`L'autre racine est $-3$.`, r`Les racines sont $1$ et $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Racine autre que 1 pour 4x^2 - 3x - 1 = 0`, prompt: r`Pour l'équation $4x^2-3x-1=0$, on vérifie $a+b+c=0$. Quelle est la racine différente de $1$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Racine autre que 1 pour x^2 + x - 2 = 0`, prompt: r`Pour l'équation $x^2+x-2=0$, quelle est la racine autre que $1$ ?`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 3 },
    { title: r`Somme des racines de 8x^2 - 11x + 3 = 0`, prompt: r`Pour l'équation $8x^2-11x+3=0$, on vérifie $a+b+c=0$. Quelle est la somme des deux racines ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 3 },
    { title: r`Racines de 3x^2 + 7x + 4 = 0`, prompt: r`Pour l'équation $3x^2+7x+4=0$, on vérifie $a-b+c=0$. Quelles sont les deux racines ?`, type: "qcm", options: [r`-1 et 4/3`, r`1 et -4/3`, r`-1 et -3/4`, r`-1 et -4/3`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Racines évidentes de 2x^2 - 7x + 5 = 0`, prompt: r`Pour l'équation $2x^2-7x+5=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$a+b+c=0$.`, r`$1$ est racine.`, r`L'autre racine est $\frac52$.`, r`L'autre racine est $\frac25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petite racine de 5x^2 + 4x - 9 = 0`, prompt: r`Pour l'équation $5x^2+4x-9=0$, on vérifie $a+b+c=0$. Quelle est la plus petite des deux racines ?`, type: "numeric", answer: { type: "numeric", value: -1.8 }, difficulty: 4 },
    { title: r`Racine autre que 1 pour x^2 - 7x + 6 = 0`, prompt: r`Pour l'équation $x^2-7x+6=0$, quelle est la racine autre que $1$ ?`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 4 },
    { title: r`Forme factorisée de 2x^2 + 3x - 5`, prompt: r`Quelle est la forme factorisée du trinôme $2x^2+3x-5$ ?`, type: "qcm", options: [r`$(x-1)(2x+5)$`, r`$(x+1)(2x-5)$`, r`$(x-1)(2x-5)$`, r`$(x+1)(2x+5)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Racines et factorisation de 3x^2 + 2x - 5`, prompt: r`Pour le trinôme $f(x)=3x^2+2x-5$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$a+b+c=0$.`, r`$1$ est racine.`, r`$f(x)=3(x-1)(x+\frac53)$.`, r`L'autre racine est $\frac53$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Paramètre pour que 1 soit racine`, prompt: r`Pour quelle valeur du réel $m$ le trinôme $2x^2-5x+m$ admet-il $1$ pour racine ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Paramètre pour que -1 soit racine`, prompt: r`Pour quelle valeur du réel $m$ le trinôme $x^2+mx-3$ admet-il $-1$ pour racine ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Somme des racines de 4x^2 - 9x + 5 = 0`, prompt: r`Pour l'équation $4x^2-9x+5=0$, on vérifie $a+b+c=0$. Quelle est la somme des deux racines ?`, type: "short", answer: { type: "short", accepted: ["9/4", "2.25"] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s3": [
    { title: r`Signe de f(x) = x^2 + x + 1`, prompt: r`Quel est le signe de $f(x)=x^2+x+1$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f(x)>0$ pour tout réel $x$`, r`$f(x)<0$ pour tout réel $x$`, r`$f(x)\ge0$ avec $f(0)=0$`, r`$f(x)$ change de signe en $x=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne supérieure des solutions de x^2 - 5x + 6 < 0`, prompt: r`Pour $f(x)=x^2-5x+6$, l'ensemble des solutions de $f(x)<0$ est un intervalle ouvert $]a\,;b[$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solutions de x^2 - 5x + 6 < 0`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x^2-5x+6<0$ ?`, type: "qcm", options: [r`$]-\infty;2[\cup]3;+\infty[$`, r`$]2;3[$`, r`$[2;3]$`, r`$]-\infty;2]\cup[3;+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signe de f(x) = -x^2 + 4x - 3`, prompt: r`Pour $f(x)=-x^2+4x-3$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)>0$ sur $]1\,;3[$`, r`$f(x)<0$ sur $]-\infty\,;1[\cup]3\,;+\infty[$`, r`$f(x)=0$ pour $x=1$ ou $x=3$`, r`$f(x)>0$ sur $]-\infty\,;1[\cup]3\,;+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus grand réel solution de x^2 - 4 <= 0`, prompt: r`Quel est le plus grand réel solution de l'inéquation $x^2-4\le0$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Unique solution de x^2 - 4x + 4 <= 0`, prompt: r`Quelle est l'unique solution de l'inéquation $x^2-4x+4\le0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Solutions de (x-1)/(x+2) >= 0`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\frac{x-1}{x+2}\ge0$ ?`, type: "qcm", options: [r`$[-2;1]$`, r`$]-\infty;-2]\cup[1;+\infty[$`, r`$]-\infty;-2[\cup[1;+\infty[$`, r`$]-2;1]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de l'inéquation (x-1)/(x+2) >= 0`, prompt: r`Pour l'inéquation $\frac{x-1}{x+2}\ge0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur $-2$ est interdite.`, r`Le tableau de signes comporte une double barre en $x=-2$.`, r`L'ensemble des solutions est $]-\infty\,;-2[\cup[1\,;+\infty[$.`, r`Le crochet en $1$ est ouvert.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grand entier solution de -x^2 + 2x + 3 > 0`, prompt: r`Quel est le plus grand entier solution de l'inéquation $-x^2+2x+3>0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Unique solution de x^2 + 2x + 1 <= 0`, prompt: r`Quelle est l'unique solution de l'inéquation $x^2+2x+1\le0$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 3 },
    { title: r`Somme des bornes des solutions de 2x^2 - 3x - 2 <= 0`, prompt: r`L'ensemble des solutions de $2x^2-3x-2\le0$ est un intervalle $[a\,;b]$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Solutions de (x+3)/(2-x) <= 0`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\frac{x+3}{2-x}\le0$ ?`, type: "qcm", options: [r`$[-3;2[$`, r`$]-\infty;-3[\cup]2;+\infty[$`, r`$[-3;2]$`, r`$]-\infty;-3]\cup]2;+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de l'inéquation (x+3)/(2-x) <= 0`, prompt: r`Pour l'inéquation $\frac{x+3}{2-x}\le0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur $2$ est interdite.`, r`Le signe du quotient s'annule en $x=-3$.`, r`L'ensemble des solutions est $]-\infty\,;-3]\cup]2\,;+\infty[$.`, r`La valeur $2$ est solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des bornes des solutions de x^2 - 3x + 2 >= 0`, prompt: r`L'ensemble des solutions de $x^2-3x+2\ge0$ est $]-\infty\,;a]\cup[b\,;+\infty[$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus grand réel solution de -x^2 + 4x - 3 >= 0`, prompt: r`Quel est le plus grand réel solution de l'inéquation $-x^2+4x-3\ge0$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 4 },
    { title: r`Solutions de x^2 - 2x + 2 > 0`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x^2-2x+2>0$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\varnothing$`, r`$]-\infty;1[\cup]1;+\infty[$`, r`$]1;+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de f(x) = x^2 - 2x + 2`, prompt: r`Pour $f(x)=x^2-2x+2$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=-4$.`, r`$f(x)>0$ pour tout réel $x$.`, r`$f(x)=(x-1)^2+1$.`, r`$f(x)$ s'annule en $x=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus grand entier solution de x^2 - 2x + 2 <= 5`, prompt: r`Quel est le plus grand entier solution de l'inéquation $x^2-2x+2\le5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Plus petit entier solution de (x^2-4)/(x-1) >= 0`, prompt: r`Quel est le plus petit entier solution de l'inéquation $\frac{x^2-4}{x-1}\ge0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Unique solution de -x^2 + 6x - 9 >= 0`, prompt: r`Quelle est l'unique solution de l'inéquation $-x^2+6x-9\ge0$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s4": [
    { title: r`Cas à étudier à part pour (m-1)x^2 + 3x - 2 = 0`, prompt: r`Pour résoudre l'équation $(m-1)x^2+3x-2=0$ où $m$ est un réel, quel cas faut-il étudier à part ?`, type: "qcm", options: [r`$m=1$`, r`$m=0$`, r`$m=-1$`, r`$m=3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande valeur pour somme 7 et produit 12`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=7$ et $xy=12$. Quelle est la plus grande des deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Condition d'existence de solutions réelles`, prompt: r`Pour quel couple $(S\,;P)$ le système $x+y=S$ et $xy=P$ admet-il des solutions réelles ?`, type: "qcm", options: [r`$S=3$, $P=4$`, r`$S=4$, $P=4$`, r`$S=2$, $P=5$`, r`$S=1$, $P=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Discussion de (m-2)x^2 + 5x - 1 = 0`, prompt: r`Pour l'équation $(m-2)x^2+5x-1=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m=2$, l'équation devient $5x-1=0$.`, r`Si $m=2$, la solution est $x=\frac15$.`, r`Si $m\neq2$, c'est une équation du second degré.`, r`Si $m=2$, l'équation admet deux solutions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus grande valeur de X pour x^4 - 5x^2 + 4 = 0`, prompt: r`On pose $X=x^2$ pour résoudre $x^4-5x^2+4=0$. Quelle est la plus grande valeur de $X$ solution de l'équation en $X$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 2 },
    { title: r`Plus grande valeur pour somme 9 et produit 20`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=9$ et $xy=20$. Quelle est la plus grande des deux valeurs ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Solutions de x^4 - 13x^2 + 36 = 0`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4-13x^2+36=0$ ?`, type: "qcm", options: [r`$\{-2;2\}$`, r`$\{-3;-2;2;3\}$`, r`$\{-3;3\}$`, r`$\{-9;-4;4;9\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Système somme 6 et produit 8`, prompt: r`Pour le système $x+y=6$ et $xy=8$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$x$ et $y$ sont racines de $t^2-6t+8=0$.`, r`$S^2-4P=4\ge0$, donc le système admet des solutions réelles.`, r`Les solutions sont les couples $(2\,;4)$ et $(4\,;2)$.`, r`Le système n'admet aucune solution réelle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Paramètre pour que 1 soit solution`, prompt: r`Pour quelle valeur du réel $m$ l'équation $(m+2)x^2-3x+1=0$ admet-elle $x=1$ pour solution ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Nombre de solutions de x^4 - 6x^2 + 8 = 0`, prompt: r`Combien de solutions réelles l'équation $x^4-6x^2+8=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Valeur de (x-y)^2 pour somme 10 et produit 21`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=10$ et $xy=21$. Quelle est la valeur de $(x-y)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Unique solution de (m-1)x^2 + 2x + 1 = 0`, prompt: r`Pour quelles valeurs du réel $m$ l'équation $(m-1)x^2+2x+1=0$ admet-elle une unique solution réelle ?`, type: "qcm", options: [r`$m=1$ seulement`, r`$m=2$ seulement`, r`$m=1$ ou $m=2$`, r`$m=0$ ou $m=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Discussion de (m-1)x^2 + 2x + 1 = 0`, prompt: r`Pour l'équation $(m-1)x^2+2x+1=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m=1$, l'équation admet une unique solution $x=-\frac12$.`, r`Si $m\neq1$, le discriminant vaut $\Delta=4-4(m-1)=8-4m$.`, r`Pour $m=2$, l'équation admet une racine double $x=-1$.`, r`Pour $m=1$, l'équation admet deux solutions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de x^2 + y^2 pour somme 8 et produit 15`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=8$ et $xy=15$. Quelle est la valeur de $x^2+y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 4 },
    { title: r`Somme des solutions de x^4 - 5x^2 + 6 = 0`, prompt: r`Quelle est la somme de toutes les solutions réelles de l'équation $x^4-5x^2+6=0$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
    { title: r`Deux solutions réelles pour x^4 - (m+1)x^2 + 4 = 0`, prompt: r`Pour quelles valeurs du réel $m$ l'équation $x^4-(m+1)x^2+4=0$ admet-elle exactement deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m>3$`, r`$m=-5$`, r`$m=3$ ou $m=-5$`, r`$m=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résolution de x^4 - 4x^2 + 4 = 0`, prompt: r`Pour l'équation $x^4-4x^2+4=0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $X=x^2$, on obtient $X^2-4X+4=0$.`, r`$X=2$ est racine double.`, r`Les solutions réelles sont $x=-\sqrt2$ et $x=\sqrt2$.`, r`L'équation admet quatre solutions réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Paramètre pour un unique couple solution`, prompt: r`Pour quelle valeur du réel $m$ le système $x+y=5$ et $xy=m$ admet-il un unique couple ordonné solution ?`, type: "numeric", answer: { type: "numeric", value: 6.25 }, difficulty: 5 },
    { title: r`Paramètre pour une racine double`, prompt: r`Pour quelle valeur du réel $m$ l'équation $(m-2)x^2+4x+2=0$ admet-elle une racine double ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Plus grande valeur pour somme 3 et produit -10`, prompt: r`Deux réels $x$ et $y$ vérifient $x+y=3$ et $xy=-10$. Quelle est la plus grande des deux valeurs ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 6 },
  ],
  "1re-second-degre-p11-s5": [
    { title: r`Maximum de x(10 - x)`, prompt: r`Quelle est la valeur maximale de $A(x)=x(10-x)$ pour $x\in\mathbb{R}$ ?`, type: "qcm", options: [r`$25$`, r`$5$`, r`$10$`, r`$50$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de x qui maximise x(10 - x)`, prompt: r`Pour $A(x)=x(10-x)$, quelle valeur de $x$ rend $A(x)$ maximal ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Minimum de x + 1/x pour x > 0`, prompt: r`Pour $x>0$, quelle est la valeur minimale de $f(x)=x+\frac1x$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$0$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de x + 1/x pour x > 0`, prompt: r`Pour $x>0$, on pose $f(x)=x+\frac1x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)\ge2$ pour tout $x>0$.`, r`L'égalité $f(x)=2$ est atteinte pour $x=1$.`, r`$f(2)=\frac52$.`, r`$f$ n'admet pas de minimum sur $]0\,;+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de x pour l'égalité x + 1/x = 2`, prompt: r`Pour $x>0$, à quelle valeur de $x$ l'égalité $x+\frac1x=2$ est-elle atteinte ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 2 },
    { title: r`Valeur de A(3) pour A(x) = x(10 - x)`, prompt: r`Pour $A(x)=x(10-x)$, quelle est la valeur de $A(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Aire maximale d'un enclos pour L = 8`, prompt: r`Un enclos rectangulaire est adossé à un mur. Sa largeur est $x$ et sa longueur $L-2x$, avec $L=8$. Son aire est $A(x)=x(8-2x)$. Quelle est l'aire maximale ?`, type: "qcm", options: [r`$4$`, r`$16$`, r`$8$`, r`$32$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de A(x) = x(8 - 2x)`, prompt: r`Pour $A(x)=x(8-2x)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$A(x)=-2(x-2)^2+8$.`, r`Le maximum de $A(x)$ est $8$.`, r`Le maximum est atteint pour $x=2$.`, r`$A(x)$ admet un minimum égal à $8$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de A(1) pour A(x) = x(8 - 2x)`, prompt: r`Pour $A(x)=x(8-2x)$, quelle est la valeur de $A(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Minimum de x + 1/x pour x > 0`, prompt: r`Pour $x>0$, quelle est la valeur minimale de $x+\frac1x$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`Aire maximale d'un enclos pour L = 12`, prompt: r`Un enclos rectangulaire est adossé à un mur. Sa largeur est $x$ et sa longueur $L-2x$, avec $L=12$. Son aire est $A(x)=x(12-2x)$. Quelle est l'aire maximale ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 3 },
    { title: r`Forme canonique de x(12 - 2x)`, prompt: r`Quelle est la forme canonique de $A(x)=x(12-2x)$ ?`, type: "qcm", options: [r`$-2(x-6)^2+18$`, r`$-2(x-3)^2+9$`, r`$2(x-3)^2+18$`, r`$-2(x-3)^2+18$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inégalité a^2 + b^2 + c^2 >= ab + bc + ca`, prompt: r`Pour tous réels $a$, $b$ et $c$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$a^2+b^2+c^2\ge ab+bc+ca$.`, r`L'égalité a lieu si et seulement si $a=b=c$.`, r`$a^2+b^2+c^2-ab-bc-ca=\frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$.`, r`L'égalité a lieu si et seulement si $a=b=c=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart pour a = b = c = 2`, prompt: r`Pour $a=b=c=2$, quelle est la valeur de $a^2+b^2+c^2-ab-bc-ca$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Valeur de x qui minimise x + 1/x`, prompt: r`Pour $x>0$, quelle valeur de $x$ rend $x+\frac1x$ minimal ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 4 },
    { title: r`Cas d'égalité de a^2 + b^2 + c^2 >= ab + bc + ca`, prompt: r`Pour quels réels $a$, $b$ et $c$ l'égalité $a^2+b^2+c^2=ab+bc+ca$ est-elle vraie ?`, type: "qcm", options: [r`$a=b=c$`, r`$a=b=c=0$`, r`$a=0$ ou $b=0$ ou $c=0$`, r`$a+b+c=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de f(x) = x + 1/x pour x > 0`, prompt: r`Pour $x>0$, on pose $f(x)=x+\frac1x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)-2=\frac{(x-1)^2}{x}$.`, r`$f(x)\ge2$ pour tout $x>0$.`, r`Le minimum de $f$ est atteint en $x=1$.`, r`$f\left(\frac12\right)=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Aire maximale d'un enclos pour L = 10`, prompt: r`Un enclos rectangulaire est adossé à un mur. Sa largeur est $x$ et sa longueur $L-2x$, avec $L=10$. Son aire est $A(x)=x(10-2x)$. Quelle est l'aire maximale ?`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 5 },
    { title: r`Plus petite solution de x(10 - x) = 24`, prompt: r`Pour $A(x)=x(10-x)$, quelle est la plus petite valeur de $x$ telle que $A(x)=24$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Écart nul pour a = b = c`, prompt: r`Pour $a=b=c$, quelle est la valeur de $a^2+b^2+c^2-ab-bc-ca$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-second-degre-p0-s0": [
    r`**Étape 1 — Rappeler la définition.**
Une fonction polynôme du second degré est une fonction de la forme
$$f(x)=ax^2+bx+c,$$
où $a$, $b$ et $c$ sont des réels et $a\ne0$.
**Étape 2 — Justifier la condition sur $a$.**
Le coefficient $a$ est le coefficient de $x^2$. S'il était nul, le terme de degré $2$ disparaîtrait et l'expression se réduirait à $bx+c$, c'est-à-dire à une fonction affine ou constante.
**Étape 3 — Choisir la proposition.**
Seule la condition $a\ne0$ garantit la présence du terme $x^2$ et donc le caractère du second degré. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a\ne0$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Dans $f(x)=-3x^2+5x-2$, on lit $a=-3$, $b=5$ et $c=-2$.
**Étape 2 — Reconnaître le coefficient dominant.**
Le coefficient dominant est le coefficient du terme de plus haut degré, c'est-à-dire le coefficient de $x^2$.
**Étape 3 — Conclure.**
Ici, ce coefficient vaut $-3$, qui est bien non nul : la fonction est du second degré.

> **Conclusion.** Le coefficient dominant du trinôme est $\boxed{-3}$.`,
    r`**Étape 1 — Examiner le cas $a=0$.**
Si $a=0$, l'expression $ax^2+bx+c$ devient $bx+c$. La fonction obtenue est affine si $b\ne0$, ou constante si $b=0$ également.
**Étape 2 — Comparer les degrés.**
Une fonction affine ou constante est de degré au plus $1$, alors qu'une fonction polynôme du second degré doit avoir un terme en $x^2$ de coefficient non nul.
**Étape 3 — Conclure.**
La condition $a\ne0$ est donc indispensable pour que le degré $2$ soit bien présent. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour le trinôme $x^2-5x+6$, on a $a=1$, $b=-5$ et $c=6$.
**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=(-5)^2-4\times1\times6.$$
**Étape 3 — Calculer.**
$$\Delta=25-24=1.$$
Le discriminant est strictement positif : l'équation $x^2-5x+6=0$ admet donc deux solutions réelles distinctes. On peut le vérifier en factorisant $x^2-5x+6=(x-2)(x-3)$ : les racines sont $2$ et $3$, et l'existence de deux racines distinctes confirme bien que $\Delta>0$.

> **Conclusion.** Le discriminant vaut $\boxed{1}$.`,
    r`**Étape 1 — Examiner $2x^2-3x+1$.**
Cette expression est de la forme $ax^2+bx+c$ avec $a=2\ne0$ : c'est un polynôme du second degré. A est vraie.
**Étape 2 — Examiner $x^3-2x^2$ et $-x^2+4$.**
$x^3-2x^2$ contient un terme de degré $3$ : ce n'est pas un polynôme du second degré, B est fausse. $-x^2+4$ s'écrit $-x^2+0x+4$ avec $a=-1\ne0$ : c'est un polynôme du second degré, C est vraie.
**Étape 3 — Développer $(x+1)(x-2)$.**
$$(x+1)(x-2)=x^2-2x+x-2=x^2-x-2.$$
Le coefficient de $x^2$ vaut $1\ne0$ : D est vraie. Ainsi, $2x^2-3x+1$, $-x^2+4$ et $(x+1)(x-2)=x^2-x-2$ sont trois polynômes du second degré, tandis que $x^3-2x^2$ est de degré $3$. Les réponses correctes sont donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x^2-3x+1$ », la proposition C : « $-x^2+4$ » et la proposition D : « $(x+1)(x-2)$ ».`,
    r`**Étape 1 — Rappeler le rôle de la forme factorisée.**
Lorsque les racines réelles $x_1$ et $x_2$ existent, le trinôme s'écrit $f(x)=a(x-x_1)(x-x_2)$.
**Étape 2 — Résoudre l'équation.**
L'équation $f(x)=0$ devient $a(x-x_1)(x-x_2)=0$. Comme $a\ne0$, un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x=x_1$ ou $x=x_2$.
**Étape 3 — Comparer avec les autres formes.**
La forme développée ne donne pas directement les racines, et la forme canonique met surtout en évidence le sommet. La forme factorisée est donc la plus adaptée.

> **Conclusion.** La bonne réponse est la proposition C : « La forme factorisée ».`,
    r`**Étape 1 — Remplacer $x$ par $2$.**
On considère $f(x)=2x^2-8x+5$. En remplaçant $x$ par $2$, on obtient
$$f(2)=2\times2^2-8\times2+5.$$
**Étape 2 — Effectuer les calculs.**
$$f(2)=2\times4-16+5=8-16+5.$$
**Étape 3 — Conclure.**
$$f(2)=8-16+5=-3.$$
La valeur de la fonction en $2$ est bien $-3$. On peut contrôler ce résultat en calculant une autre valeur, par exemple $f(0)=5$ : le calcul de $f(2)$ est donc cohérent avec l'expression développée. On remarque aussi que cette valeur est le minimum de $f$, atteint en $x=2$.

> **Conclusion.** On a $f(2)=\boxed{-3}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Dans $3x^2-6x+3$, on lit $a=3$, $b=-6$ et $c=3$.
**Étape 2 — Appliquer la formule.**
$$\Delta=b^2-4ac=(-6)^2-4\times3\times3.$$
**Étape 3 — Calculer et interpréter.**
$$\Delta=36-36=0.$$
Le discriminant est nul : l'équation $3x^2-6x+3=0$ admet une unique solution réelle, qui est une racine double. On peut vérifier en factorisant :
$$3x^2-6x+3=3(x^2-2x+1)=3(x-1)^2.$$
La racine double est donc $x=1$, ce qui confirme bien que $\Delta=0$.

> **Conclusion.** Le discriminant vaut $\boxed{0}$.`,
    r`**Étape 1 — Rappeler les hypothèses de la formule.**
Les solutions d'une équation $ax^2+bx+c=0$ sont données par
$$x=\frac{-b\pm\sqrt{\Delta}}{2a},\qquad \Delta=b^2-4ac,$$
à condition que $a\ne0$ et que $\Delta\ge0$.
**Étape 2 — Expliquer le rôle de chaque hypothèse.**
Si $a=0$, l'équation n'est plus du second degré et la division par $2a$ n'a pas de sens. Si $\Delta<0$, le nombre $\sqrt{\Delta}$ n'existe pas dans $\mathbb{R}$ et les formules ne donnent pas de solution réelle.
**Étape 3 — Conclure.**
Appliquer les formules sans vérifier ces deux conditions peut conduire à une division par zéro ou à une racine carrée d'un nombre négatif. Il faut donc d'abord ramener l'équation à la forme $ax^2+bx+c=0$ avec $a\ne0$, puis calculer $\Delta$ et discuter son signe avant d'écrire les solutions. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
La forme développée $ax^2+bx+c$ permet de calculer $f(x)$ en remplaçant directement $x$ par sa valeur : A est vraie. La forme canonique $a(x-\alpha)^2+\beta$ fait apparaître les coordonnées $(\alpha\,;\beta)$ du sommet de la parabole : B est vraie.
**Étape 2 — Vérifier C.**
La forme factorisée $a(x-x_1)(x-x_2)$ permet de résoudre $f(x)=0$ en annulant chaque facteur : C est vraie.
**Étape 3 — Réfuter D.**
Une même expression peut très bien s'écrire sous plusieurs formes. Par exemple $x^2-5x+6$ est la forme développée de $(x-2)(x-3)$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La forme développée permet de calculer $f(x)$ directement pour une valeur donnée de $x$. », la proposition B : « La forme canonique met en évidence le sommet de la parabole. » et la proposition C : « La forme factorisée permet de résoudre $f(x)=0$ lorsque les racines sont réelles. ».`,
    r`**Étape 1 — Identifier le coefficient de $x^2$.**
Dans $f(x)=(m-1)x^2+2x-3$, le coefficient dominant est $a=m-1$.
**Étape 2 — Imposer la condition du second degré.**
Pour que $f$ soit une fonction polynôme du second degré, il faut et il suffit que ce coefficient soit non nul :
$$m-1\ne0.$$
**Étape 3 — Résoudre la condition.**
$$m\ne1.$$
Lorsque $m=1$, la fonction devient $f(x)=2x-3$, qui est affine. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m\ne1$ ».`,
    r`**Étape 1 — Développer l'expression.**
$$(x-2)(x+3)=x^2+3x-2x-6=x^2+x-6.$$
**Étape 2 — Identifier les coefficients.**
On a donc $a=1$, $b=1$ et $c=-6$.
**Étape 3 — Calculer le discriminant.**
$$\Delta=b^2-4ac=1^2-4\times1\times(-6)=1+24=25.$$
Le discriminant est strictement positif, ce qui est cohérent avec les deux racines visibles $2$ et $-3$. En effet, le produit $(x-2)(x+3)$ s'annule pour $x=2$ et pour $x=-3$, et $\Delta=25>0$ confirme l'existence de ces deux solutions réelles distinctes.

> **Conclusion.** Le discriminant vaut $\boxed{25}$.`,
    r`**Étape 1 — Écrire le discriminant.**
Pour $x^2+kx+9$, on a $a=1$, $b=k$ et $c=9$, donc
$$\Delta=k^2-4\times1\times9=k^2-36.$$
**Étape 2 — Imposer $\Delta=0$.**
Le discriminant est nul si et seulement si
$$k^2-36=0,$$
c'est-à-dire $k=6$ ou $k=-6$.
**Étape 3 — Choisir la valeur demandée.**
L'énoncé demande la valeur positive de $k$ : c'est $6$. Pour $k=6$, le trinôme est $x^2+6x+9=(x+3)^2$. L'autre solution $k=-6$ donnerait $x^2-6x+9=(x-3)^2$, avec un discriminant également nul, mais elle n'est pas positive.

> **Conclusion.** La valeur positive cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la forme factorisée.**
On a $x^2-2x-3=(x-3)(x+1)$. L'équation devient donc
$$(x-3)(x+1)=0.$$
**Étape 2 — Appliquer la règle du produit nul.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$x-3=0\quad\text{ou}\quad x+1=0.$$
**Étape 3 — Résoudre et conclure.**
On obtient $x=3$ ou $x=-1$. L'ensemble des solutions est $\{-1\,;3\}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=-1$ ou $x=3$ ».`,
    r`**Étape 1 — Examiner $x^2-9$.**
$x^2-9=x^2-3^2=(x-3)(x+3)$ : ce trinôme est factorisable. A est vraie.
**Étape 2 — Examiner $x^2+4$ et $x^2-4x+4$.**
Pour $x^2+4$, le discriminant vaut $\Delta=0^2-4\times1\times4=-16<0$ : il n'y a pas de factorisation en facteurs du premier degré dans $\mathbb{R}$. B est fausse. En revanche, $x^2-4x+4=(x-2)^2$ : C est vraie.
**Étape 3 — Examiner $x^2+5x+6$.**
On remarque que $x^2+5x+6=(x+2)(x+3)$ : D est vraie. Les trinômes factorisables sont donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2-9$ », la proposition C : « $x^2-4x+4$ » et la proposition D : « $x^2+5x+6$ ».`,
    r`**Étape 1 — Écrire le discriminant.**
Pour $f(x)=x^2-2mx+4$, on a $a=1$, $b=-2m$ et $c=4$. Donc
$$\Delta=(-2m)^2-4\times1\times4=4m^2-16.$$
**Étape 2 — Résoudre $\Delta=0$.**
$$4m^2-16=0\iff m^2=4\iff m=2\ \text{ou}\ m=-2.$$
**Étape 3 — Tenir compte de $m>0$.**
L'énoncé précise que $m$ est strictement positif, donc la seule valeur qui convient est $m=2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=2$ ».`,
    r`**Étape 1 — Remplacer $m$ par $0$.**
Dans $f(x)=mx^2+(m-1)x+1$, lorsque $m=0$, le terme en $x^2$ disparaît et le coefficient de $x$ vaut $0-1=-1$.
**Étape 2 — Écrire l'expression obtenue.**
On obtient
$$f(x)=0\times x^2+(-1)x+1=-x+1.$$
**Étape 3 — Identifier la nature de la fonction.**
L'expression $-x+1$ est de la forme $ax+b$ avec $a=-1\ne0$ : la fonction est affine, et non du second degré. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)=-x+1$ : la fonction est affine. ».`,
    r`**Étape 1 — Repérer le coefficient de $x^2$.**
Dans $f(x)=(m+2)x^2+3x-1$, le coefficient dominant est $a=m+2$.
**Étape 2 — Chercher la valeur qui l'annule.**
La fonction cesse d'être du second degré lorsque ce coefficient s'annule :
$$m+2=0\iff m=-2.$$
**Étape 3 — Vérifier la nature obtenue.**
Pour $m=-2$, on a $f(x)=3x-1$, qui est bien une fonction affine. La valeur cherchée est donc $-2$.

> **Conclusion.** La valeur de $m$ cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire le discriminant.**
Pour $2x^2+kx+8$, on a $a=2$, $b=k$ et $c=8$. Donc
$$\Delta=k^2-4\times2\times8=k^2-64.$$
**Étape 2 — Imposer une unique solution réelle.**
Une équation du second degré admet exactement une solution réelle si et seulement si son discriminant est nul :
$$k^2-64=0\iff k=8\ \text{ou}\ k=-8.$$
**Étape 3 — Choisir la plus petite valeur.**
Entre $8$ et $-8$, la plus petite est $-8$. La valeur $k=-8$ convient bien.

> **Conclusion.** La plus petite valeur possible de $k$ est $\boxed{-8}$.`,
    r`**Étape 1 — Vérifier les cas $\Delta<0$ et $\Delta=0$.**
Lorsque $\Delta<0$, le trinôme $ax^2+bx+c$ ne s'annule jamais : l'équation $f(x)=0$ n'a aucune solution réelle. A est vraie. Lorsque $\Delta=0$, il y a une racine double, donc une unique solution réelle : B est vraie.
**Étape 2 — Vérifier le cas $\Delta>0$.**
Lorsque $\Delta>0$, la racine carrée $\sqrt{\Delta}$ est un réel strictement positif et les deux formules $\dfrac{-b-\sqrt{\Delta}}{2a}$ et $\dfrac{-b+\sqrt{\Delta}}{2a}$ donnent deux nombres distincts : C est vraie.
**Étape 3 — Réfuter D.**
Lorsque $\Delta=0$, les deux formules donnent la même valeur $-b/(2a)$ : il n'y a pas deux solutions distinctes. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\Delta<0$, l'équation $f(x)=0$ n'admet aucune solution réelle. », la proposition B : « Si $\Delta=0$, l'équation $f(x)=0$ admet une unique solution réelle. » et la proposition C : « Si $\Delta>0$, l'équation $f(x)=0$ admet deux solutions réelles distinctes. ».`,
  ],
  "1re-second-degre-p1-s0": [
    r`**Étape 1 — Ordonner l'expression.**
La fonction $f(x)=5-2x^2$ s'écrit aussi
$$f(x)=-2x^2+0x+5.$$
**Étape 2 — Identifier les coefficients.**
On reconnaît la forme $ax^2+bx+c$ avec $a=-2$, $b=0$ et $c=5$. Le coefficient dominant est le coefficient de $x^2$.
**Étape 3 — Conclure.**
Comme $a=-2\ne0$, la fonction est bien du second degré et son coefficient dominant vaut $-2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
Pour $f(x)=4x^2-3x+7$, on calcule
$$f(0)=4\times0^2-3\times0+7.$$
**Étape 2 — Effectuer les calculs.**
Les termes contenant $x$ s'annulent :
$$f(0)=0-0+7=7.$$
**Étape 3 — Interpréter.**
La valeur $f(0)=7$ est l'ordonnée à l'origine de la courbe : c'est le coefficient $c$ du trinôme. En effet, pour tout trinôme $ax^2+bx+c$, on a $f(0)=a\times0^2+b\times0+c=c$. Ici $c=7$, donc le résultat est cohérent.

> **Conclusion.** On a $f(0)=\boxed{7}$.`,
    r`**Étape 1 — Identifier la nature de l'expression.**
La fonction $f(x)=3x^2-x+1$ est de la forme $ax^2+bx+c$ avec $a=3$, $b=-1$ et $c=1$.
**Étape 2 — Vérifier la condition du second degré.**
On a $a=3\ne0$ : la fonction est bien une fonction polynôme du second degré.
**Étape 3 — Rappeler son ensemble de définition.**
Une fonction polynôme est définie pour tout réel $x$, sans valeur interdite ni dénominateur. Son ensemble de définition est donc $\mathbb{R}$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire le trinôme sous forme ordonnée.**
On a $f(x)=2x^2-5x+1$, ce qui correspond à $ax^2+bx+c$ avec $a=2$, $b=-5$ et $c=1$.
**Étape 2 — Repérer le coefficient demandé.**
Le coefficient de $x$ est le nombre qui multiplie $x$ au premier degré : c'est $b$.
**Étape 3 — Conclure.**
Ici, $b=-5$. Le signe moins fait partie du coefficient : il ne faut pas répondre $5$.

> **Conclusion.** Le coefficient de $x$ est $\boxed{-5}$.`,
    r`**Étape 1 — Examiner $f(x)=3x^2-1$.**
Cette fonction est de la forme $ax^2+bx+c$ avec $a=3\ne0$ : c'est un polynôme du second degré. A est vraie.
**Étape 2 — Examiner $g(x)=x^3+2x^2$.**
Le terme $x^3$ est de degré $3$ : $g$ n'est pas un polynôme du second degré. B est fausse. En revanche, $h(x)=-x^2+4x$ a pour coefficient dominant $-1\ne0$ : C est vraie.
**Étape 3 — Développer $k(x)=(x-1)(x+2)$.**
$$(x-1)(x+2)=x^2+2x-x-2=x^2+x-2.$$
Le coefficient de $x^2$ vaut $1\ne0$ : D est vraie. Les fonctions qui conviennent sont donc $f$, $h$ et $k$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=3x^2-1$ », la proposition C : « $h(x)=-x^2+4x$ » et la proposition D : « $k(x)=(x-1)(x+2)$ ».`,
    r`**Étape 1 — Se ramener à la forme développée.**
La fonction $f(x)=-x^2+2x-3$ s'écrit
$$f(x)=(-1)x^2+2x+(-3).$$
**Étape 2 — Lire chaque coefficient.**
En comparant à $ax^2+bx+c$, on obtient $a=-1$, $b=2$ et $c=-3$.
**Étape 3 — Vérifier.**
Le coefficient de $x^2$ est bien $-1\ne0$, donc $f$ est du second degré. Les signes des coefficients $b$ et $c$ sont ceux de l'expression : $b=2$ et $c=-3$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a=-1$, $b=2$, $c=-3$ ».`,
    r`**Étape 1 — Remplacer $x$ par $-1$.**
On considère $f(x)=x^2-3x+5$. Donc
$$f(-1)=(-1)^2-3\times(-1)+5.$$
**Étape 2 — Calculer terme par terme.**
On a $(-1)^2=1$ et $-3\times(-1)=3$. Ainsi
$$f(-1)=1+3+5.$$
**Étape 3 — Conclure.**
$$f(-1)=9.$$
Les parenthèses autour de $-1$ sont importantes pour le carré et pour le produit par $-3$. Le résultat est cohérent : $f(-1)=9$ est positif, ce qui est logique avec un terme $x^2$ dominant et un terme $-3x$ qui devient positif lorsque $x$ est négatif.

> **Conclusion.** On a $f(-1)=\boxed{9}$.`,
    r`**Étape 1 — Développer le produit.**
On développe $(2x-1)(x+3)$ en distribuant :
$$(2x-1)(x+3)=2x^2+6x-x-3.$$
**Étape 2 — Réduire.**
En regroupant les termes en $x$ :
$$f(x)=2x^2+5x-3.$$
**Étape 3 — Lire le coefficient de $x$.**
Dans cette forme développée, le coefficient de $x$ est $5$. On vérifie aussi que $f$ est bien du second degré car le coefficient de $x^2$ vaut $2\ne0$.

> **Conclusion.** Le coefficient de $x$ est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître la présence d'un quotient.**
La fonction $f(x)=x^2+\dfrac{1}{x}$ contient le terme $\dfrac{1}{x}$, qui n'est pas défini pour $x=0$.
**Étape 2 — Comparer à la définition d'un polynôme.**
Une fonction polynôme du second degré doit pouvoir s'écrire $ax^2+bx+c$ pour tout réel $x$, avec $a\ne0$. Ici, l'expression n'est pas définie sur $\mathbb{R}$ et ne peut pas se mettre sous cette forme.
**Étape 3 — Conclure.**
La présence d'un dénominateur contenant $x$ exclut le caractère polynôme. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
Une fonction polynôme est définie pour tout réel : son ensemble de définition est $\mathbb{R}$, donc A est vraie. Dans $ax^2+bx+c$, le coefficient dominant est celui de $x^2$, c'est-à-dire $a$ : B est vraie.
**Étape 2 — Vérifier C.**
Si $a=0$, l'expression devient $bx+c$. Lorsque $b\ne0$, c'est une fonction affine ; lorsque $b=0$ aussi, c'est une fonction constante. Dans les deux cas, la fonction n'est plus du second degré, mais elle peut bien être affine : C est vraie.
**Étape 3 — Réfuter D.**
Si $a=0$ et $b\ne0$, l'expression est $bx+c$, de degré $1$ : la fonction est affine et non du second degré. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son ensemble de définition est $\mathbb{R}$. », la proposition B : « $a$ est le coefficient dominant. » et la proposition C : « Si $a=0$, la fonction peut être affine. ».`,
    r`**Étape 1 — Identifier le coefficient dominant.**
Dans $f(x)=(m-2)x^2+3x-5$, le coefficient de $x^2$ est $a=m-2$.
**Étape 2 — Imposer la condition du second degré.**
Pour que $f$ soit une fonction polynôme du second degré, il faut et il suffit que ce coefficient soit non nul :
$$m-2\ne0.$$
**Étape 3 — Résoudre.**
On obtient $m\ne2$. Si $m=2$, la fonction devient $f(x)=3x-5$, qui est affine. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m\ne2$ ».`,
    r`**Étape 1 — Développer le carré.**
On a $(x-2)^2=x^2-4x+4$. Donc
$$3(x-2)^2=3x^2-12x+12.$$
**Étape 2 — Retrancher $2x^2$.**
$$f(x)=3(x-2)^2-2x^2=3x^2-12x+12-2x^2.$$
En regroupant les termes en $x^2$ :
$$f(x)=x^2-12x+12.$$
**Étape 3 — Lire le coefficient dominant.**
Le coefficient de $x^2$ est $1$. Il est non nul, donc $f$ est bien du second degré et son coefficient dominant vaut $1$.

> **Conclusion.** Le coefficient dominant de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la condition.**
La fonction $f(x)=(m^2-4)x^2+3x-1$ n'est plus du second degré lorsque le coefficient de $x^2$ s'annule :
$$m^2-4=0.$$
**Étape 2 — Résoudre l'équation.**
$$m^2=4\iff m=2\ \text{ou}\ m=-2.$$
Pour chacune de ces valeurs, le terme en $x^2$ disparaît et $f(x)=3x-1$, qui est affine.
**Étape 3 — Choisir la plus petite valeur.**
Entre $2$ et $-2$, la plus petite est $-2$.

> **Conclusion.** La plus petite valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Développer le produit.**
$$(x+1)(x-2)=x^2-2x+x-2=x^2-x-2.$$
**Étape 2 — Ajouter $3$ et réduire.**
$$f(x)=(x+1)(x-2)+3=x^2-x-2+3=x^2-x+1.$$
**Étape 3 — Identifier la nature de $f$.**
L'expression obtenue est de la forme $ax^2+bx+c$ avec $a=1$, $b=-1$ et $c=1$. Comme $a=1\ne0$, $f$ est une fonction polynôme du second degré de coefficient dominant $1$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La fonction $f$ est un polynôme du second degré de coefficient dominant $1$. ».`,
    r`**Étape 1 — Développer $f(x)=(x-2)^2-x^2$.**
On a $(x-2)^2=x^2-4x+4$, donc
$$f(x)=x^2-4x+4-x^2=-4x+4.$$
Le terme en $x^2$ s'annule : $f$ est affine, pas du second degré. A est fausse.
**Étape 2 — Développer $g$ et $h$.**
$$g(x)=(x+1)(2x-3)=2x^2-3x+2x-3=2x^2-x-3,$$
donc $g$ est du second degré : B est vraie. De même,
$$h(x)=2(x-1)^2-x^2=2(x^2-2x+1)-x^2=x^2-4x+2,$$
donc $h$ est du second degré : C est vraie.
**Étape 3 — Examiner $k$.**
$k(x)=3x^2-2x+1$ est déjà de la forme $ax^2+bx+c$ avec $a=3\ne0$ : D est vraie. Les fonctions qui conviennent sont $g$, $h$ et $k$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $g(x)=(x+1)(2x-3)$ », la proposition C : « $h(x)=2(x-1)^2-x^2$ » et la proposition D : « $k(x)=3x^2-2x+1$ ».`,
    r`**Étape 1 — Annuler le coefficient de $x^2$.**
Pour que $f(x)=(m^2-9)x^2+(m-3)x+2$ ne soit pas du second degré, il faut
$$m^2-9=0\iff m=3\ \text{ou}\ m=-3.$$
**Étape 2 — Tester $m=3$.**
Si $m=3$, alors $m-3=0$ et $f(x)=2$. La fonction est constante, donc pas affine non constante.
**Étape 3 — Tester $m=-3$.**
Si $m=-3$, alors $m-3=-6$ et
$$f(x)=-6x+2.$$
C'est une fonction affine non constante. La valeur qui convient est donc $m=-3$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $m=-3$ ».`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
Dans $f(x)=(m-1)x^2+2mx+3$, on remplace $m$ par $1$ :
$$f(x)=(1-1)x^2+2\times1\times x+3.$$
**Étape 2 — Simplifier.**
Le terme en $x^2$ s'annule :
$$f(x)=0x^2+2x+3=2x+3.$$
**Étape 3 — Identifier la nature de la fonction.**
L'expression $2x+3$ est de la forme $ax+b$ avec $a=2\ne0$ : c'est une fonction affine. Elle n'est plus du second degré. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)=2x+3$, fonction affine ».`,
    r`**Étape 1 — Développer chaque carré.**
On a
$$(x+a)^2=x^2+2ax+a^2$$
et
$$(x-a)^2=x^2-2ax+a^2.$$
**Étape 2 — Soustraire et réduire.**
$$f(x)=(x^2+2ax+a^2)-(x^2-2ax+a^2).$$
Les termes en $x^2$ et les constantes s'annulent :
$$f(x)=2ax+2ax=4ax.$$
**Étape 3 — Identifier le degré.**
Comme $a\ne0$, l'expression $4ax$ est de degré $1$ : $f$ est une fonction affine, et non du second degré. Le degré cherché est donc $1$.

> **Conclusion.** Le degré de la fonction obtenue est $\boxed{1}$.`,
    r`**Étape 1 — Annuler le coefficient de $x^2$.**
Pour que $f(x)=(m-2)x^2+(m+1)x-1$ soit affine, le terme en $x^2$ doit disparaître :
$$m-2=0\iff m=2.$$
**Étape 2 — Vérifier que la fonction obtenue est affine non constante.**
Pour $m=2$, le coefficient de $x$ vaut $m+1=2+1=3$, qui est non nul. Donc
$$f(x)=3x-1.$$
**Étape 3 — Conclure.**
La fonction obtenue est bien affine et non constante. La seule valeur qui convient est donc $m=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, une fonction polynôme du second degré s'écrit $ax^2+bx+c$ avec $a\ne0$, et $a$ est le coefficient dominant : A est vraie. Une fonction polynôme est définie sur $\mathbb{R}$ : B est vraie.
**Étape 2 — Réfuter C.**
Si $a\ne0$, le terme en $x^2$ ne disparaît pas : la fonction ne peut pas être constante. Pour être constante, il faudrait $a=0$ et $b=0$. C est fausse.
**Étape 3 — Vérifier D.**
Développons l'expression proposée :
$$(x-1)(x+2)+x^2=x^2+x-2+x^2=2x^2+x-2.$$
Le coefficient de $x^2$ vaut $2\ne0$ : c'est bien une fonction polynôme du second degré. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On a $a\ne0$ et $a$ est le coefficient dominant. », la proposition B : « Son ensemble de définition est $\mathbb{R}$. » et la proposition D : « La fonction définie par $(x-1)(x+2)+x^2$ en est une. ».`,
  ],
  "1re-second-degre-p1-s1": [
    r`**Étape 1 — Rappeler la démonstration de la forme canonique.**
En factorisant par $a$ puis en reconnaissant le début d'un carré,
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{b^2-4ac}{4a}.$$
**Étape 2 — Identifier $\alpha$ et $\beta$.**
On pose
$$\alpha=-\frac{b}{2a}.$$
Alors $x+\dfrac{b}{2a}=x-\alpha$, et le terme constant est $\beta=-\dfrac{b^2-4ac}{4a}$. On vérifie que $\beta=f(\alpha)$.
**Étape 3 — Éliminer les autres propositions.**
Les propositions B et C ont un mauvais signe pour $\alpha$. La proposition D se trompe dans l'expression de $\beta$ en remplaçant $b^2-4ac$ par $b^2+4ac$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=x^2-6x+2$, on a $a=1$, $b=-6$ et $c=2$.
**Étape 2 — Appliquer la formule de $\alpha$.**
$$\alpha=-\frac{b}{2a}=-\frac{-6}{2\times1}.$$
**Étape 3 — Calculer.**
$$\alpha=\frac{6}{2}=3.$$
Ainsi, le début de la forme canonique est $(x-3)^2$ : c'est bien la valeur qui annule $x-3$ dans la parenthèse. Comme $(x-3)^2=x^2-6x+9$, il faudra retrancher $7$ pour retrouver $f(x)=x^2-6x+2$ ; on a donc aussi $\beta=-7$.

> **Conclusion.** On a $\alpha=\boxed{3}$.`,
    r`**Étape 1 — Relier $\beta$ à la fonction.**
La forme canonique est $f(x)=a(x-\alpha)^2+\beta$. En remplaçant $x$ par $\alpha$, le terme $a(x-\alpha)^2$ s'annule.
**Étape 2 — Calculer $f(\alpha)$.**
$$f(\alpha)=a(\alpha-\alpha)^2+\beta=0+\beta=\beta.$$
**Étape 3 — Conclure.**
L'ordonnée du sommet de la parabole est donc bien $\beta=f(\alpha)$. C'est cette valeur que l'on calcule en remplaçant $x$ par $\alpha$ dans l'expression développée. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\alpha$.**
Pour $f(x)=x^2-6x+2$, on a $a=1$ et $b=-6$, donc
$$\alpha=-\frac{-6}{2}=3.$$
**Étape 2 — Utiliser la relation $\beta=f(\alpha)$.**
On remplace $x$ par $3$ dans $f(x)$ :
$$\beta=f(3)=3^2-6\times3+2.$$
**Étape 3 — Calculer.**
$$\beta=9-18+2=-7.$$
La forme canonique est donc $f(x)=(x-3)^2-7$. En développant, on retrouve bien $x^2-6x+9-7=x^2-6x+2$.

> **Conclusion.** On a $\beta=\boxed{-7}$.`,
    r`**Étape 1 — Examiner la structure de chaque expression.**
Une forme canonique de polynôme du second degré est de la forme $a(x-\alpha)^2+\beta$ avec $a\ne0$.
**Étape 2 — Vérifier les propositions A, B et C.**
$2(x-3)^2+1$ a pour paramètres $a=2$, $\alpha=3$ et $\beta=1$ : A est vraie. $-(x+1)^2+4$ s'écrit $-1(x-(-1))^2+4$, donc $a=-1$, $\alpha=-1$ et $\beta=4$ : B est vraie. $3(x-2)^2$ correspond à $\beta=0$, ce qui est autorisé : C est vraie.
**Étape 3 — Réfuter D.**
$(x-2)^3+1$ contient un cube : c'est un polynôme de degré $3$, pas une forme canonique de degré $2$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2(x-3)^2+1$ », la proposition B : « $-(x+1)^2+4$ » et la proposition C : « $3(x-2)^2$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $f(x)=x^2+4x+1$, on a $a=1$ et $b=4$, donc
$$\alpha=-\frac{b}{2a}=-\frac{4}{2}=-2.$$
**Étape 2 — Calculer $\beta$.**
$$\beta=f(-2)=(-2)^2+4\times(-2)+1=4-8+1=-3.$$
**Étape 3 — Écrire la forme canonique et vérifier.**
On obtient
$$f(x)=(x-(-2))^2-3=(x+2)^2-3.$$
En développant, $(x+2)^2-3=x^2+4x+4-3=x^2+4x+1$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(x+2)^2-3$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=2x^2-8x+5$, on a $a=2$ et $b=-8$.
**Étape 2 — Appliquer la formule.**
$$\alpha=-\frac{b}{2a}=-\frac{-8}{2\times2}.$$
**Étape 3 — Calculer.**
$$\alpha=\frac{8}{4}=2.$$
Le début de la forme canonique est donc $2(x-2)^2$. On peut vérifier que $\beta=f(2)=2\times4-8\times2+5=8-16+5=-3$, soit $f(x)=2(x-2)^2-3$. En développant cette expression, on retrouve $2(x^2-4x+4)-3=2x^2-8x+5$, ce qui confirme la valeur $\alpha=2$.

> **Conclusion.** On a $\alpha=\boxed{2}$.`,
    r`**Étape 1 — Calculer $\alpha$.**
Pour $f(x)=-x^2+4x+1$, on a $a=-1$ et $b=4$, donc
$$\alpha=-\frac{b}{2a}=-\frac{4}{2\times(-1)}=-\frac{4}{-2}=2.$$
**Étape 2 — Utiliser $\beta=f(\alpha)$.**
$$\beta=f(2)=-(2)^2+4\times2+1.$$
**Étape 3 — Calculer.**
$$\beta=-4+8+1=5.$$
La forme canonique est donc $f(x)=-(x-2)^2+5$. En développant, on retrouve $-x^2+4x-4+5=-x^2+4x+1$. Le signe moins devant le carré vient de $a=-1$, et $\beta=5$ est bien l'ordonnée du sommet de la parabole.

> **Conclusion.** On a $\beta=\boxed{5}$.`,
    r`**Étape 1 — Rappeler la formule générale.**
Pour $f(x)=ax^2+bx+c$ avec $a\ne0$, la forme canonique est
$$f(x)=a(x-\alpha)^2+\beta,\qquad \alpha=-\frac{b}{2a}.$$
**Étape 2 — Justifier le signe.**
Le développement de $a\left(x+\dfrac{b}{2a}\right)^2$ fait apparaître le terme $2x\times\dfrac{b}{2a}=\dfrac{b}{a}x$, qui multiplié par $a$ donne bien $bx$. Comme $x+\dfrac{b}{2a}=x-\left(-\dfrac{b}{2a}\right)$, on a $\alpha=-\dfrac{b}{2a}$.
**Étape 3 — Conclure.**
La formule proposée est exacte : le signe moins est essentiel. Elle permet de calculer $\alpha$ sans développer la forme canonique. Par exemple, pour $f(x)=2x^2-8x+5$, on obtient $\alpha=-\dfrac{-8}{2\times2}=2$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\alpha$ et $\beta$.**
Pour $f(x)=2x^2-12x+11$, on a $a=2$ et $b=-12$, donc
$$\alpha=-\frac{-12}{2\times2}=3.$$
Puis
$$\beta=f(3)=2\times3^2-12\times3+11=18-36+11=-7.$$
**Étape 2 — Écrire la forme canonique.**
On obtient
$$f(x)=2(x-3)^2-7.$$
Les propositions A, B et C sont donc vraies.
**Étape 3 — Réfuter D.**
La proposition D utilise $(x+3)^2$ au lieu de $(x-3)^2$ : le signe de $\alpha$ dans la parenthèse est faux. En développant $2(x+3)^2-7$, on obtient $2x^2+12x+11$ et non $2x^2-12x+11$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha=3$ », la proposition B : « $\beta=-7$ » et la proposition C : « $f(x)=2(x-3)^2-7$ ».`,
    r`**Étape 1 — Développer le carré.**
On a $(x+1)^2=x^2+2x+1$. Donc
$$3(x+1)^2-4=3(x^2+2x+1)-4=3x^2+6x+3-4.$$
**Étape 2 — Réduire.**
$$f(x)=3x^2+6x-1.$$
**Étape 3 — Lire le coefficient de $x$.**
Dans cette forme développée, le coefficient de $x$ est $6$. La proposition C est correcte. Les valeurs $-1$, $3$ et $12$ sont respectivement le terme constant, le coefficient dominant et le double de $6$, mais pas le coefficient de $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Identifier les coefficients et calculer $\alpha$.**
Pour $f(x)=2x^2+4x+5$, on a $a=2$ et $b=4$, donc
$$\alpha=-\frac{4}{2\times2}=-1.$$
**Étape 2 — Utiliser $\beta=f(\alpha)$.**
On remplace $x$ par $-1$ :
$$\beta=f(-1)=2\times(-1)^2+4\times(-1)+5.$$
**Étape 3 — Calculer.**
$$\beta=2-4+5=3.$$
La forme canonique est donc $f(x)=2(x+1)^2+3$. En développant, on retrouve $2(x^2+2x+1)+3=2x^2+4x+5$.

> **Conclusion.** On a $\beta=\boxed{3}$.`,
    r`**Étape 1 — Développer le carré.**
On a $(x-2)^2=x^2-4x+4$. Donc
$$-3(x-2)^2+7=-3(x^2-4x+4)+7=-3x^2+12x-12+7.$$
**Étape 2 — Réduire.**
$$f(x)=-3x^2+12x-5.$$
**Étape 3 — Lire le coefficient de $x$.**
Le coefficient de $x$ vaut $12$. Il ne faut pas confondre ce coefficient $b=12$ avec le $\beta=7$ de la forme canonique ni avec le $-3$ qui multiplie le carré. On peut vérifier que $\alpha=-\dfrac{12}{2\times(-3)}=2$, ce qui est cohérent avec le $(x-2)^2$ de l'énoncé.

> **Conclusion.** Le coefficient de $x$ est $\boxed{12}$.`,
    r`**Étape 1 — Développer la forme canonique.**
On a $(x-4)^2=x^2-8x+16$. Donc
$$(x-4)^2+9=x^2-8x+16+9=x^2-8x+25.$$
**Étape 2 — Identifier $b$ et $c$ par identification.**
En comparant avec $x^2+bx+c$, on lit $b=-8$ et $c=25$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie le signe de $b$ et le carré de $-4$ ; la proposition C utilise $b=8$ au lieu de $b=-8$ ; la proposition D donne $c=7$ au lieu de $c=25$.

> **Conclusion.** La bonne réponse est la proposition B : « $b=-8$ et $c=25$ ».`,
    r`**Étape 1 — Calculer $\alpha$.**
Pour $f(x)=-2x^2+12x-13$, on a $a=-2$ et $b=12$, donc
$$\alpha=-\frac{b}{2a}=-\frac{12}{2\times(-2)}=3.$$
A est vraie.
**Étape 2 — Calculer $\beta$.**
$$\beta=f(3)=-2\times3^2+12\times3-13=-18+36-13=5.$$
B est vraie. La forme canonique s'écrit donc
$$f(x)=-2(x-3)^2+5,$$
ce qui rend C vraie.
**Étape 3 — Réfuter D.**
La proposition D utilise le coefficient $+2$ devant le carré au lieu de $-2$. En développant $2(x-3)^2+5$, on obtient $2x^2-12x+23$, qui n'est pas $f(x)$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha=-\dfrac{b}{2a}=3$ », la proposition B : « $\beta=f(3)=5$ » et la proposition C : « $f(x)=-2(x-3)^2+5$ ».`,
    r`**Étape 1 — Calculer $\alpha$ et $\beta$.**
Pour $f(x)=2x^2-4x+7$, on a $a=2$ et $b=-4$, donc
$$\alpha=-\frac{-4}{2\times2}=1.$$
Puis
$$\beta=f(1)=2\times1^2-4\times1+7=2-4+7=5.$$
**Étape 2 — Écrire la forme canonique.**
On a donc $f(x)=2(x-1)^2+5$, avec $a=2$, $\alpha=1$ et $\beta=5$.
**Étape 3 — Calculer la somme demandée.**
$$a+\alpha+\beta=2+1+5=8.$$
La proposition B est correcte. Les valeurs $7$, $9$ et $10$ ne correspondent pas à cette somme.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Développer la forme canonique.**
On développe $(x-2)^2-3$ :
$$(x-2)^2-3=x^2-4x+4-3=x^2-4x+1.$$
**Étape 2 — Identifier les coefficients.**
En comparant avec $f(x)=x^2+bx+c$, on obtient $b=-4$ et $c=1$.
**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B donne le mauvais signe pour $b$ ; la proposition C donne $c=-7$ à tort ; la proposition D confond $b$ et $c$ avec les paramètres $\alpha=2$ et $\beta=-3$.

> **Conclusion.** La bonne réponse est la proposition A : « $b=-4$ et $c=1$ ».`,
    r`**Étape 1 — Développer la forme canonique donnée.**
On a
$$(x-2)^2-1=x^2-4x+4-1=x^2-4x+3.$$
**Étape 2 — Identifier le terme constant.**
Pour que $f(x)=x^2-4x+k$ soit égale à $x^2-4x+3$ pour tout réel $x$, il faut et il suffit que $k=3$.
**Étape 3 — Vérifier par la formule.**
On peut aussi calculer $\alpha=-\dfrac{-4}{2}=2$ et $\beta=f(2)=4-8+k=k-4$. La forme canonique est $(x-2)^2+k-4$. On veut $k-4=-1$, donc $k=3$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Développer la forme canonique.**
On développe $2(x-1)^2+1$ :
$$2(x-1)^2+1=2(x^2-2x+1)+1=2x^2-4x+2+1=2x^2-4x+3.$$
**Étape 2 — Identifier le coefficient de $x$.**
En comparant avec $f(x)=2x^2+bx+3$, on lit $b=-4$.
**Étape 3 — Vérifier avec $\alpha$.**
La forme canonique donnée a pour paramètres $a=2$, $\alpha=1$ et $\beta=1$. On a bien $\alpha=-\dfrac{b}{2a}$ avec $b=-4$ : $-\dfrac{-4}{4}=1$. Le résultat est cohérent.

> **Conclusion.** La valeur de $b$ est $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier A et B.**
La forme canonique est obtenue en complétant le carré : $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$. Donc A et B sont vraies.
**Étape 2 — Vérifier C.**
On développe
$$a(x-\alpha)^2+\beta=a(x^2-2\alpha x+\alpha^2)+\beta=ax^2-2a\alpha x+a\alpha^2+\beta.$$
C est vraie.
**Étape 3 — Réfuter D.**
En identifiant avec $ax^2+bx+c$, on a $2a\alpha=-b$ et $c=a\alpha^2+\beta$. En calculant $\beta=c-a\alpha^2$, on obtient
$$\beta=-\frac{b^2-4ac}{4a}=\frac{4ac-b^2}{4a},$$
et non $\dfrac{b^2-4ac}{4a}$. La proposition D a le mauvais signe : elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha=-\dfrac{b}{2a}$ », la proposition B : « $\beta=f(\alpha)$ » et la proposition C : « En développant $a(x-\alpha)^2+\beta$, on obtient $ax^2-2a\alpha x+a\alpha^2+\beta$. ».`,
  ],
  "1re-second-degre-p1-s2": [
    r`**Étape 1 — Utiliser la forme canonique.**
Toute fonction du second degré s'écrit $f(x)=a(x-\alpha)^2+\beta$ avec $a\ne0$. Pour tout réel $x$, le terme $(x-\alpha)^2$ est positif ou nul, donc $a(x-\alpha)^2$ a le signe de $a$.
**Étape 2 — Interpréter le signe de $a$.**
Si $a>0$, les valeurs de $f(x)$ sont supérieures ou égales à $\beta$ et la parabole s'ouvre vers le haut. Si $a<0$, elles sont inférieures ou égales à $\beta$ et la parabole s'ouvre vers le bas.
**Étape 3 — Éliminer les autres propositions.**
Les coefficients $b$ et $c$ ne déterminent pas à eux seuls l'orientation de la parabole. La condition correcte est donc $a>0$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $a>0$ ».`,
    r`**Étape 1 — Comparer à la forme canonique.**
L'équation $y=2(x-3)^2+5$ est de la forme $y=a(x-\alpha)^2+\beta$ avec $a=2$, $\alpha=3$ et $\beta=5$.
**Étape 2 — Lire l'abscisse du sommet.**
Le sommet de la parabole a pour coordonnées $(\alpha;\beta)$, donc son abscisse est $\alpha=3$.
**Étape 3 — Vérifier.**
On peut aussi écrire $2(x-3)^2+5=2x^2-12x+23$, puis calculer $-\dfrac{b}{2a}=-\dfrac{-12}{2\times2}=3$. Le résultat est cohérent.

> **Conclusion.** L'abscisse du sommet est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la propriété de symétrie.**
La forme canonique $f(x)=a(x-\alpha)^2+\beta$ montre que $f(\alpha+h)=a h^2+\beta$ et $f(\alpha-h)=a h^2+\beta$ pour tout réel $h$.
**Étape 2 — Interpréter géométriquement.**
Les points de la parabole d'abscisses $\alpha-h$ et $\alpha+h$ ont la même ordonnée : ils sont symétriques par rapport à la droite verticale d'équation $x=\alpha$.
**Étape 3 — Conclure.**
L'axe de symétrie de la parabole est bien la droite d'équation $x=\alpha$, et non une droite horizontale. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $y=-x^2+4x+1$, on a $a=-1$ et $b=4$, donc
$$\alpha=-\frac{b}{2a}=-\frac{4}{2\times(-1)}=2.$$
**Étape 2 — Calculer l'ordonnée du sommet.**
L'ordonnée du sommet est $\beta=f(\alpha)=f(2)$. Donc
$$\beta=-(2)^2+4\times2+1=-4+8+1=5.$$
**Étape 3 — Conclure.**
Le sommet de la parabole est $S(2;5)$. Son ordonnée est donc $5$.

> **Conclusion.** L'ordonnée du sommet est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
La forme $y=a(x-\alpha)^2+\beta$ est la forme canonique d'un trinôme du second degré. Son sommet est le point de coordonnées $(\alpha;\beta)$ : A est vraie. La droite verticale $x=\alpha$ partage la parabole en deux parties symétriques : c'est l'axe de symétrie, donc B est vraie.
**Étape 2 — Vérifier C.**
Le terme $a(x-\alpha)^2$ est du signe de $a$ et s'annule en $x=\alpha$. Si $a>0$, il est positif ou nul et la parabole est tournée vers le haut : C est vraie.
**Étape 3 — Réfuter D.**
Si $a<0$, le terme $a(x-\alpha)^2$ est négatif ou nul : la parabole est tournée vers le bas, et non vers le haut. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son sommet est $S(\alpha;\beta)$. », la proposition B : « Son axe de symétrie est la droite d'équation $x=\alpha$. » et la proposition C : « Si $a>0$, elle est tournée vers le haut. ».`,
    r`**Étape 1 — Écrire sous forme canonique.**
L'équation $y=3(x+2)^2-4$ s'écrit
$$y=3(x-(-2))^2+(-4).$$
On reconnaît la forme $a(x-\alpha)^2+\beta$ avec $a=3$, $\alpha=-2$ et $\beta=-4$.
**Étape 2 — Lire le sommet.**
Le sommet de la parabole est donc $S(\alpha;\beta)=S(-2;-4)$.
**Étape 3 — Éliminer les autres propositions.**
L'erreur fréquente consiste à lire $\alpha=2$ à cause du $+2$ dans la parenthèse ; ici $\alpha=-2$. Les propositions A, C et D sont donc fausses. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $S(-2;-4)$ ».`,
    r`**Étape 1 — Identifier $\alpha$ dans la forme canonique.**
L'équation $y=(x-5)^2+2$ s'écrit $y=1(x-5)^2+2$. On reconnaît $a=1$, $\alpha=5$ et $\beta=2$.
**Étape 2 — Reconnaître l'axe de symétrie.**
L'axe de symétrie d'une parabole d'équation $y=a(x-\alpha)^2+\beta$ est la droite verticale d'équation $x=\alpha$.
**Étape 3 — Conclure.**
Ici, l'axe de symétrie est donc la droite d'équation $x=5$. Son abscisse vaut $5$.

> **Conclusion.** L'abscisse de l'axe de symétrie est $\boxed{5}$.`,
    r`**Étape 1 — Repérer la symétrie par rapport à l'axe.**
La parabole a pour sommet d'abscisse $3$, donc son axe de symétrie est la droite d'équation $x=3$.
**Étape 2 — Comparer les abscisses de $1$ et $5$.**
On a $1=3-2$ et $5=3+2$. Les abscisses $1$ et $5$ sont symétriques par rapport à $3$.
**Étape 3 — Utiliser la propriété $f(\alpha+h)=f(\alpha-h)$.**
Avec $\alpha=3$ et $h=2$,
$$f(5)=f(3+2)=f(3-2)=f(1)=5.$$
Les points de la parabole d'abscisses $1$ et $5$ ont donc la même ordonnée.

> **Conclusion.** On a $f(5)=\boxed{5}$.`,
    r`**Étape 1 — Analyser le signe dans la forme canonique.**
Pour $f(x)=a(x-\alpha)^2+\beta$, le terme $(x-\alpha)^2$ est positif ou nul pour tout réel $x$.
**Étape 2 — Tenir compte du signe de $a$.**
Si $a<0$, en multipliant un nombre positif ou nul par un nombre strictement négatif, on obtient $a(x-\alpha)^2\le0$. Donc $f(x)\le\beta$ pour tout réel $x$.
**Étape 3 — Conclure graphiquement.**
Les points de la parabole sont tous situés en dessous ou sur la droite horizontale d'équation $y=\beta$ : la parabole est tournée vers le bas. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Lire le sommet.**
L'équation $y=-2(x-3)^2+4$ est de la forme $a(x-\alpha)^2+\beta$ avec $a=-2$, $\alpha=3$ et $\beta=4$. Le sommet est donc $S(3;4)$ : A est vraie.
**Étape 2 — Lire l'axe de symétrie et l'orientation.**
L'axe de symétrie est la droite verticale $x=\alpha$, soit $x=3$ : B est vraie. Comme $a=-2<0$, la parabole est tournée vers le bas : C est vraie.
**Étape 3 — Réfuter D.**
Puisque $a$ est strictement négatif, la parabole ne peut pas être tournée vers le haut. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Son sommet est $S(3;4)$. », la proposition B : « Son axe de symétrie est la droite d'équation $x=3$. » et la proposition C : « Elle est tournée vers le bas. ».`,
    r`**Étape 1 — Utiliser les coordonnées du sommet.**
Le sommet de la parabole est $S(1;-2)$, donc la fonction s'écrit sous forme canonique
$$f(x)=a(x-1)^2-2.$$
**Étape 2 — Traduire le passage par $A(0;1)$.**
Le point $A(0;1)$ appartient à la parabole, donc $f(0)=1$ :
$$a(0-1)^2-2=1.$$
**Étape 3 — Résoudre et conclure.**
Cette équation donne $a-2=1$, donc $a=3$. Ainsi
$$f(x)=3(x-1)^2-2.$$
La proposition A est correcte ; en développant, on obtient $f(x)=3x^2-6x+1$.

> **Conclusion.** La bonne réponse est la proposition A : « $3(x-1)^2-2$ ».`,
    r`**Étape 1 — Écrire la forme canonique.**
Le sommet est $S(2;-3)$, donc la fonction a pour expression
$$f(x)=a(x-2)^2-3.$$
**Étape 2 — Utiliser le point $O(0;0)$.**
La parabole passe par l'origine, donc $f(0)=0$ :
$$a(0-2)^2-3=0.$$
**Étape 3 — Résoudre.**
On obtient $4a-3=0$, donc $a=\dfrac{3}{4}=0.75$. L'expression est $f(x)=0.75(x-2)^2-3$. On vérifie bien que $f(0)=0.75\times4-3=3-3=0$. Comme $a>0$, la parabole est de plus tournée vers le haut, ce qui est cohérent avec un sommet situé en dessous du point d'abscisse $0$.

> **Conclusion.** On a $a=\boxed{0.75}$.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=x^2-4x+7$, on a $a=1$ et $b=-4$, donc
$$\alpha=-\frac{b}{2a}=-\frac{-4}{2\times1}=2.$$
**Étape 2 — Calculer l'ordonnée du sommet.**
L'ordonnée du sommet est $\beta=f(\alpha)=f(2)$ :
$$f(2)=2^2-4\times2+7=4-8+7=3.$$
**Étape 3 — Conclure.**
La forme canonique est $f(x)=(x-2)^2+3$. Le sommet de la parabole est $S(2;3)$, son ordonnée vaut donc $3$.

> **Conclusion.** L'ordonnée du sommet est $\boxed{3}$.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $y=x^2-2x+3$, on a $a=1$ et $b=-2$, donc
$$\alpha=-\frac{b}{2a}=-\frac{-2}{2\times1}=1.$$
**Étape 2 — Identifier l'axe de symétrie.**
L'axe de symétrie de la parabole est la droite verticale d'équation $x=\alpha$, c'est-à-dire $x=1$.
**Étape 3 — Éliminer les autres propositions.**
La droite $x=-1$ serait l'axe si $\alpha=-1$ : B est fausse. La droite $y=1$ est horizontale et ne peut pas être un axe de symétrie de la parabole : C est fausse. La droite $x=2$ correspondrait à $\alpha=2$ : D est fausse. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ ».`,
    r`**Étape 1 — Utiliser le sommet.**
Le sommet est $S(2;-1)$, donc la fonction s'écrit
$$f(x)=a(x-2)^2-1.$$
**Étape 2 — Utiliser le point $A(0;3)$.**
On a $f(0)=3$, donc
$$a(0-2)^2-1=3,$$
c'est-à-dire $4a-1=3$.
**Étape 3 — Résoudre et vérifier les propositions.**
On obtient $4a=4$, donc $a=1$. Ainsi $f(x)=(x-2)^2-1$, ce qui donne en développant $f(x)=x^2-4x+4-1=x^2-4x+3$. L'axe de symétrie est $x=2$ et non $x=-2$. Les propositions A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a=1$. », la proposition B : « $f(x)=(x-2)^2-1$. » et la proposition C : « $f(x)=x^2-4x+3$. ».`,
    r`**Étape 1 — Utiliser le sommet.**
Le sommet est $S(-1;4)$, donc la fonction s'écrit
$$f(x)=a(x+1)^2+4.$$
**Étape 2 — Traduire le passage par $A(1;0)$.**
On a $f(1)=0$, donc
$$a(1+1)^2+4=0,$$
soit $4a+4=0$.
**Étape 3 — Résoudre et choisir.**
On obtient $4a=-4$, donc $a=-1$. La fonction est $f(x)=-(x+1)^2+4$, et la proposition B est correcte. En développant, on retrouve $f(x)=-x^2-2x+3$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $y=2x^2-8x+11$, on a $a=2$ et $b=-8$, donc
$$\alpha=-\frac{b}{2a}=-\frac{-8}{2\times2}=2.$$
**Étape 2 — Identifier l'axe de symétrie.**
L'axe de symétrie est la droite verticale passant par le sommet, d'équation $x=\alpha=2$.
**Étape 3 — Éliminer les autres propositions.**
$x=-2$ correspondrait à $\alpha=-2$ : A est fausse. $x=1$ et $x=4$ ne sont pas l'abscisse du sommet : B et D sont fausses. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ ».`,
    r`**Étape 1 — Identifier l'axe de symétrie.**
La parabole a pour sommet $S(3;5)$, donc son axe de symétrie est la droite d'équation $x=3$.
**Étape 2 — Comparer les abscisses.**
Les points d'abscisses $1$ et $5$ sont symétriques par rapport à la droite $x=3$, car
$$1=3-2\quad\text{et}\quad 5=3+2.$$
**Étape 3 — Utiliser la symétrie.**
Sur une parabole, deux points symétriques par rapport à l'axe ont la même ordonnée. Comme $A(1;1)$ appartient à la parabole, on a
$$f(5)=f(1)=1.$$

> **Conclusion.** On a $f(5)=\boxed{1}$.`,
    r`**Étape 1 — Utiliser le sommet.**
Le sommet est $S(2;-3)$, donc la fonction s'écrit
$$f(x)=a(x-2)^2-3.$$
**Étape 2 — Utiliser le point $B(4;5)$.**
Le point $B(4;5)$ appartient à la parabole, donc $f(4)=5$ :
$$a(4-2)^2-3=5.$$
**Étape 3 — Résoudre.**
On obtient $4a-3=5$, soit $4a=8$, donc $a=2$. L'expression est $f(x)=2(x-2)^2-3$, et on vérifie bien que $f(4)=2\times(4-2)^2-3=2\times4-3=5$. Le coefficient $a=2$ est positif : la parabole est donc tournée vers le haut, avec un sommet situé en dessous du point $B$.

> **Conclusion.** On a $a=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout réel $h$, on a
$$f(\alpha+h)=a h^2+\beta\quad\text{et}\quad f(\alpha-h)=a(-h)^2+\beta=a h^2+\beta.$$
Donc $f(\alpha+h)=f(\alpha-h)$ : A est vraie. Si $a<0$, le terme $a(x-\alpha)^2$ est négatif ou nul, donc la parabole est tournée vers le bas : B est vraie.
**Étape 2 — Vérifier C.**
La forme canonique $f(x)=a(x-\alpha)^2+\beta$ montre que le sommet de la parabole est le point $S(\alpha;\beta)$ : C est vraie.
**Étape 3 — Réfuter D.**
L'axe de symétrie est la droite verticale d'équation $x=\alpha$, et non la droite horizontale d'équation $y=\alpha$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $h$, $f(\alpha+h)=f(\alpha-h)$. », la proposition B : « Si $a<0$, la parabole est tournée vers le bas. » et la proposition C : « Le sommet de la parabole est le point de coordonnées $(\alpha;\beta)$. ».`,
  ],
  "1re-second-degre-p1-s3": [
    r`**Étape 1 — Étudier le signe de $a(x-\alpha)^2$.**
Pour tout réel $x$, on a $(x-\alpha)^2\ge0$. Si $a>0$, alors $a(x-\alpha)^2\ge0$, avec égalité seulement en $x=\alpha$.
**Étape 2 — Comparer $f(x)$ à $f(\alpha)$.**  
On a $f(\alpha)=\beta$ et $f(x)-\beta=a(x-\alpha)^2$. Donc $f(x)\ge\beta$ pour tout $x$ : $\beta$ est le minimum global, atteint en $\alpha$.
**Étape 3 — En déduire les variations.**
La fonction $x\mapsto(x-\alpha)^2$ diminue sur $]-\infty;\alpha]$ puis augmente sur $[\alpha;+\infty[$. Comme $a>0$, multiplier par $a$ conserve ce sens de variation. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est décroissante sur $]-\infty;\alpha]$ puis croissante sur $[\alpha;+\infty[$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La fonction $f(x)=2(x-3)^2+5$ est de la forme $a(x-\alpha)^2+\beta$ avec $a=2$, $\alpha=3$ et $\beta=5$.
**Étape 2 — Utiliser le signe de $a$.**
Comme $a=2>0$, le terme $2(x-3)^2$ est positif ou nul et s'annule en $x=3$. La fonction admet donc un minimum global en $x=3$.
**Étape 3 — Donner la valeur du minimum.**
Ce minimum vaut $f(3)=\beta=5$. On vérifie que pour tout réel $x$, $f(x)=2(x-3)^2+5\ge5$.

> **Conclusion.** Le minimum global de $f$ est $\boxed{5}$.`,
    r`**Étape 1 — Analyser le terme carré.**
Dans $f(x)=a(x-\alpha)^2+\beta$, on a $(x-\alpha)^2\ge0$ pour tout réel $x$, avec égalité si et seulement si $x=\alpha$.
**Étape 2 — Tenir compte du signe négatif de $a$.**
Si $a<0$, multiplier l'inégalité par $a$ change le sens : $a(x-\alpha)^2\le0$. Donc
$$f(x)=a(x-\alpha)^2+\beta\le\beta.$$
**Étape 3 — Conclure.**
La valeur $\beta$ est donc un maximum global, atteint en $x=\alpha$ puisque $f(\alpha)=\beta$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier $\alpha$ et $a$.**
La fonction $f(x)=-3(x+1)^2+4$ s'écrit $f(x)=-3(x-(-1))^2+4$. On a donc $a=-3$ et $\alpha=-1$.
**Étape 2 — Reconnaître la nature de l'extremum.**
Comme $a=-3<0$, la fonction admet un maximum global, atteint en $x=\alpha$.
**Étape 3 — Conclure.**
Le maximum est donc atteint en $x=-1$ et vaut $f(-1)=4$. L'abscisse demandée est $-1$.

> **Conclusion.** Le maximum est atteint en $x=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f(x)=a(x-\alpha)^2+\beta$, on a $f(x)-\beta=a(x-\alpha)^2$. Si $a>0$, cette quantité est positive ou nulle, donc $f(x)\ge\beta$ : $\beta$ est un minimum global, A est vraie. Si $a<0$, elle est négative ou nulle, donc $f(x)\le\beta$ : $\beta$ est un maximum global, B est vraie.
**Étape 2 — Vérifier C.**
Dans les deux cas, l'égalité $f(x)=\beta$ est obtenue lorsque $x-\alpha=0$, c'est-à-dire en $x=\alpha$. L'extremum est bien atteint en $\alpha$ : C est vraie.
**Étape 3 — Réfuter D.**
Lorsque $a>0$, la fonction est décroissante sur $]-\infty;\alpha]$ puis croissante sur $[\alpha;+\infty[$. Elle n'est donc pas croissante sur $]-\infty;\alpha]$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, $f$ admet un minimum global égal à $\beta$. », la proposition B : « Si $a<0$, $f$ admet un maximum global égal à $\beta$. » et la proposition C : « L'extremum est atteint en $x=\alpha$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
La fonction $f(x)=-2(x-1)^2+3$ est de la forme $a(x-\alpha)^2+\beta$ avec $a=-2$, $\alpha=1$ et $\beta=3$.
**Étape 2 — Utiliser le signe de $a$.**
Comme $a=-2<0$, la fonction est croissante sur $]-\infty;1]$, atteint un maximum en $x=1$, puis est décroissante sur $[1;+\infty[$.
**Étape 3 — Choisir la proposition.**
La description qui correspond est « croissante sur $]-\infty;1]$ puis décroissante sur $[1;+\infty[$ », c'est-à-dire la proposition A. Les autres propositions inversent le sens de variation ou supposent une monotonie globale.

> **Conclusion.** La bonne réponse est la proposition A : « croissante sur $]-\infty;1]$ puis décroissante sur $[1;+\infty[$ ».`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=x^2-4x+1$, on a $a=1$ et $b=-4$, donc
$$\alpha=-\frac{b}{2a}=-\frac{-4}{2}=2.$$
**Étape 2 — Calculer l'ordonnée du sommet.**
Comme $a=1>0$, le sommet correspond à un minimum global, atteint en $x=2$. Sa valeur est
$$\beta=f(2)=2^2-4\times2+1=4-8+1=-3.$$
**Étape 3 — Conclure.**
La forme canonique est $f(x)=(x-2)^2-3$, donc $f(x)\ge-3$ pour tout réel $x$. Le minimum global vaut $-3$.

> **Conclusion.** Le minimum global de $f$ est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=-x^2+6x-2$, on a $a=-1$ et $b=6$, donc
$$\alpha=-\frac{b}{2a}=-\frac{6}{2\times(-1)}=3.$$
**Étape 2 — Calculer la valeur de l'extremum.**
Comme $a=-1<0$, la fonction admet un maximum global en $x=3$. Sa valeur est
$$\beta=f(3)=-3^2+6\times3-2=-9+18-2=7.$$
**Étape 3 — Conclure.**
La forme canonique est $f(x)=-(x-3)^2+7$, donc $f(x)\le7$ pour tout réel $x$. Le maximum global vaut $7$.

> **Conclusion.** Le maximum global de $f$ est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler les variations de la fonction carré.**
La fonction $x\mapsto x^2$ est décroissante sur $]-\infty;0]$ et croissante sur $[0;+\infty[$.
**Étape 2 — Justifier la stricte décroissance.**
Si $x_1<x_2\le0$, alors $|x_1|>|x_2|$, donc $x_1^2>x_2^2$. Ainsi $x_1<x_2$ entraîne $f(x_1)>f(x_2)$ : la fonction est strictement décroissante sur $]-\infty;0]$.
**Étape 3 — Conclure.**
L'affirmation correspond exactement à cette propriété de la fonction carré. Elle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\alpha$ et $\beta$.**
Pour $f(x)=2x^2-8x+3$, on a $a=2$ et $b=-8$, donc
$$\alpha=-\frac{-8}{2\times2}=2.$$
Puis
$$\beta=f(2)=2\times2^2-8\times2+3=8-16+3=-5.$$
**Étape 2 — En déduire les variations.**
Comme $a=2>0$, la fonction est strictement décroissante sur $]-\infty;2]$ et strictement croissante sur $[2;+\infty[$. Les propositions A et B sont vraies.
**Étape 3 — Identifier la nature de l'extremum.**
La fonction admet un minimum global égal à $\beta=-5$, atteint en $x=2$. C est vraie. Elle n'admet pas de maximum global puisque qu'elle tend vers $+\infty$ quand $x$ tend vers l'infini : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement décroissante sur $]-\infty;2]$. », la proposition B : « $f$ est strictement croissante sur $[2;+\infty[$. » et la proposition C : « $f$ admet un minimum global égal à $-5$. ».`,
    r`**Étape 1 — Calculer $\alpha$ et $\beta$.**
Pour $f(x)=-x^2+4x+1$, on a $a=-1$ et $b=4$, donc
$$\alpha=-\frac{4}{2\times(-1)}=2.$$
Puis
$$\beta=f(2)=-2^2+4\times2+1=-4+8+1=5.$$
**Étape 2 — En déduire les variations.**
Comme $a=-1<0$, $f$ est croissante sur $]-\infty;2]$, puis décroissante sur $[2;+\infty[$, et son maximum vaut $5$ en $x=2$.
**Étape 3 — Choisir la proposition.**
La proposition A décrit exactement ces variations et ce maximum. Les propositions B, C et D sont fausses : le sens de variation est inversé ou la fonction n'est pas monotone sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-\infty;2]$ et décroissante sur $[2;+\infty[$ ; le maximum vaut $5$ en $x=2$. ».`,
    r`**Étape 1 — Calculer $\alpha$.**
Pour $f(x)=-2x^2+8x-3$, on a $a=-2$ et $b=8$, donc
$$\alpha=-\frac{b}{2a}=-\frac{8}{2\times(-2)}=2.$$
**Étape 2 — Calculer la valeur du maximum.**
Comme $a=-2<0$, la fonction admet un maximum global en $x=2$. Sa valeur est
$$f(2)=-2\times2^2+8\times2-3=-8+16-3=5.$$
**Étape 3 — Conclure.**
La forme canonique est $f(x)=-2(x-2)^2+5$, ce qui confirme que le maximum global vaut $5$.

> **Conclusion.** Le maximum global de $f$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=x^2-6x+5$, on a $a=1$ et $b=-6$, donc
$$\alpha=-\frac{b}{2a}=-\frac{-6}{2\times1}=3.$$
**Étape 2 — Reconnaître la nature de l'extremum.**
Comme $a=1>0$, la fonction admet un minimum global atteint en $x=\alpha=3$.
**Étape 3 — Vérifier.**
La forme canonique est $f(x)=(x-3)^2-4$, donc le minimum vaut $-4$ en $x=3$. La valeur demandée est bien l'abscisse $3$.

> **Conclusion.** La fonction $f$ atteint son minimum en $x=\boxed{3}$.`,
    r`**Étape 1 — Identifier la forme canonique.**
Toute fonction polynôme du second degré s'écrit $f(x)=a(x-\alpha)^2+\beta$. Le tableau de variations donne le sens de variation : croissante puis décroissante.
**Étape 2 — Relier le sens de variation au signe de $a$.**
Si $a>0$, la fonction est décroissante puis croissante et possède un minimum. Si $a<0$, elle est croissante puis décroissante et possède un maximum. Ici, le changement de sens se fait de la croissance vers la décroissance : donc $a<0$ et la fonction admet un maximum.
**Étape 3 — Identifier l'abscisse de l'extremum.**
Le changement de sens se produit en $x=4$, donc le maximum est atteint en $x=4$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a<0$ et $f$ admet un maximum en $x=4$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
La fonction $f(x)=-3(x-2)^2+7$ est de la forme $a(x-\alpha)^2+\beta$ avec $a=-3$, $\alpha=2$ et $\beta=7$.
**Étape 2 — Déterminer les variations.**
Comme $a<0$, la fonction est strictement croissante sur $]-\infty;2]$, puis strictement décroissante sur $[2;+\infty[$. Les propositions A et B sont vraies.
**Étape 3 — Déterminer l'extremum.**
La fonction admet un maximum global égal à $\beta=7$, atteint en $x=\alpha=2$. C est vraie. Elle n'admet pas de minimum global, car elle tend vers $-\infty$ lorsque $x$ tend vers l'infini : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement croissante sur $]-\infty;2]$. », la proposition B : « $f$ est strictement décroissante sur $[2;+\infty[$. » et la proposition C : « $f$ admet un maximum global égal à $7$, atteint en $x=2$. ».`,
    r`**Étape 1 — Calculer $f(3)$.**
On a $f(x)=x^2-4x+1$, donc
$$f(3)=3^2-4\times3+1=9-12+1=-2.$$
L'inéquation $f(x)\ge f(3)$ devient $x^2-4x+1\ge-2$.
**Étape 2 — Résoudre l'inéquation.**
En ajoutant $2$ de chaque côté :
$$x^2-4x+3\ge0.$$
On factorise $x^2-4x+3=(x-1)(x-3)$. Le trinôme est du signe de $a=1>0$ à l'extérieur de ses racines $1$ et $3$.
**Étape 3 — Conclure.**
L'ensemble des solutions est donc $]-\infty;1]\cup[3;+\infty[$. La proposition B est correcte. On peut vérifier que $f(0)=1\ge-2$ et $f(4)=1\ge-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\in]-\infty;1]\cup[3;+\infty[$ ».`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Le bénéfice est $B(x)=-x^2+60x-500$, avec $a=-1$ et $b=60$. Donc
$$\alpha=-\frac{b}{2a}=-\frac{60}{2\times(-1)}=30.$$
**Étape 2 — Reconnaître la nature de l'extremum.**
Comme $a=-1<0$, la fonction $B$ admet un maximum en $x=30$. Le bénéfice est donc maximal lorsque $x=30$.
**Étape 3 — Revenir à la quantité d'objets.**
L'énoncé précise que $x$ désigne le nombre de centaines d'objets vendus. Ainsi $x=30$ correspond à $30\times100=3000$ objets. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $3000$ objets ».`,
    r`**Étape 1 — Exprimer l'aire en fonction de $x$.**
Le périmètre vaut $2(\text{longueur}+\text{largeur})=40$, donc $\text{longueur}+\text{largeur}=20$. Si la longueur est $x$, la largeur vaut $20-x$, et l'aire est
$$A(x)=x(20-x)=-x^2+20x.$$
**Étape 2 — Chercher le maximum.**
Ici $a=-1$ et $b=20$, donc
$$\alpha=-\frac{b}{2a}=-\frac{20}{2\times(-1)}=10.$$
Comme $a=-1<0$, l'aire est maximale en $x=10$.
**Étape 3 — Vérifier et interpréter.**
Pour $x=10$, la largeur vaut aussi $20-10=10$ : le rectangle est un carré de côté $10$ cm et son aire vaut $100$ cm$^2$. La valeur cherchée est $x=10$.

> **Conclusion.** L'aire est maximale pour $x=\boxed{10}$.`,
    r`**Étape 1 — Étudier le sommet et les variations sur $[0;5]$.**
Pour $f(x)=x^2-6x+11$, on a $a=1>0$ et
$$\alpha=-\frac{-6}{2}=3,\qquad f(3)=9-18+11=2.$$
La fonction est décroissante sur $[0;3]$ et croissante sur $[3;5]$. Son minimum sur $[0;5]$ est donc $f(3)=2$.
**Étape 2 — Calculer les valeurs aux bornes.**
$$f(0)=11,\qquad f(5)=25-30+11=6.$$
**Étape 3 — Identifier le maximum.**
Sur $[0;5]$, le maximum est atteint en $x=0$ et vaut $11$, car $11>6$ et $11>2$. Le résultat est cohérent avec la croissance de $f$ sur $[3;5]$ et sa décroissance sur $[0;3]$.

> **Conclusion.** Le maximum de $f$ sur $[0;5]$ est $\boxed{11}$.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
La hauteur est $h(t)=-5t^2+20t+1$, avec $a=-5$ et $b=20$. Donc
$$\alpha=-\frac{b}{2a}=-\frac{20}{2\times(-5)}=2.$$
**Étape 2 — Calculer la hauteur maximale.**
Comme $a=-5<0$, la fonction $h$ admet un maximum en $t=2$. Sa valeur est
$$h(2)=-5\times2^2+20\times2+1=-20+40+1=21.$$
Les propositions A et B sont vraies.
**Étape 3 — Étudier les variations sur $[0;2]$.**
Comme $a<0$, la fonction $h$ est strictement croissante sur $]-\infty;2]$, donc en particulier sur $[0;2]$. La proposition C est vraie et la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La hauteur maximale est $21$ mètres. », la proposition B : « La hauteur maximale est atteinte à $t=2$ secondes. » et la proposition C : « La fonction $h$ est strictement croissante sur $[0;2]$. ».`,
  ],
  "1re-second-degre-p2-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour une équation du second degré écrite sous la forme $ax^2+bx+c=0$ avec $a \ne 0$, le discriminant est le réel $\Delta=b^2-4ac$.

**Étape 2 — Identifier les termes de la formule.**
Le discriminant fait intervenir le carré du coefficient de $x$, puis soustrait quatre fois le produit du coefficient de $x^2$ et du terme constant. On retient donc $\Delta=b^2-4ac$.

**Étape 3 — Éliminer les distracteurs.**
B utilise $+4ac$ au lieu de $-4ac$. C écrit $-b^2$, alors que $b^2$ est toujours positif ou nul. D est l'opposé de la bonne expression. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $b^2-4ac$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2+3x-2$, on a $a=2$, $b=3$ et $c=-2$.

**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=3^2-4 \times 2 \times (-2)=9+16=25.$$

**Étape 3 — Vérifier le signe.**
On obtient $\Delta=25>0$. Comme $c<0$, le terme $-4ac$ est positif, ce qui explique que le discriminant dépasse $b^2=9$. L'équation admet deux solutions réelles distinctes.

> **Conclusion.** Le discriminant vaut $\boxed{25}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème de résolution affirme que si $\Delta<0$, l'équation $ax^2+bx+c=0$ n'admet aucune solution réelle.

**Étape 2 — Justifier par la forme canonique.**
L'équation équivaut à $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{\Delta}{4a^2}$. Le membre de gauche est un carré, donc positif ou nul, tandis que le membre de droite est strictement négatif puisque $\Delta<0$ et $4a^2>0$. L'égalité est impossible.

**Étape 3 — Conclure.**
Il n'y a donc aucune solution réelle : le nombre de solutions est $0$.

> **Conclusion.** La réponse est « aucune » : l'équation admet $0$ solution réelle.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x^2-4x+3=0$, on a $a=1$, $b=-4$ et $c=3$.

**Étape 2 — Calculer le discriminant.**
$$\Delta=(-4)^2-4 \times 1 \times 3=16-12=4.$$

**Étape 3 — Conclure sur le nombre de solutions.**
Comme $\Delta=4>0$, l'équation admet deux solutions réelles distinctes. B est faux car $\Delta>0$ donne deux solutions distinctes et non une solution double. C donne $\Delta=-4$, signe incorrect. D calcule $b^2+4ac=16+12=28$ au lieu de soustraire. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\Delta=4$ et deux solutions distinctes ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-5x+6=0$, on a $a=1$, $b=-5$ et $c=6$, donc
$$\Delta=(-5)^2-4 \times 1 \times 6=25-24=1.$$

**Étape 2 — Appliquer les formules des solutions.**
Comme $\Delta=1>0$, il y a deux solutions distinctes :
$$x_1=\dfrac{5-1}{2}=2, \qquad x_2=\dfrac{5+1}{2}=3.$$

**Étape 3 — Vérifier.**
On a $2^2-5 \times 2+6=4-10+6=0$ et $3^2-5 \times 3+6=9-15+6=0$. La plus grande solution est donc $3$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $\sqrt{\Delta}$.**
Ici $a=2$, $b=-5$ et $c=2$. Le discriminant vaut $\Delta=(-5)^2-4 \times 2 \times 2=25-16=9$, donc $\sqrt{\Delta}=3$.

**Étape 2 — Appliquer la formule.**
Les solutions sont
$$x_1=\dfrac{5-3}{4}=\dfrac{2}{4}=\dfrac{1}{2}, \qquad x_2=\dfrac{5+3}{4}=\dfrac{8}{4}=2.$$

**Étape 3 — Éliminer les distracteurs.**
Les distracteurs A et C comportent un signe opposé pour l'une des solutions. D propose $1$ et $4$, qui ne vérifient pas l'équation. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{2}$ et $2$ ».`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
L'équation $x^2-6x+9=0$ s'écrit $(x-3)^2=0$. On peut aussi calculer le discriminant : $\Delta=(-6)^2-4 \times 1 \times 9=36-36=0$.

**Étape 2 — Résoudre.**
Comme $\Delta=0$, l'équation admet une solution double :
$$x_0=-\dfrac{b}{2a}=-\dfrac{-6}{2}=3.$$

**Étape 3 — Vérifier.**
On a $(x-3)^2=0$ si et seulement si $x=3$. La solution est bien $3$.

> **Conclusion.** La solution de l'équation est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+x+1=0$, on a $a=1$, $b=1$ et $c=1$, donc
$$\Delta=1^2-4 \times 1 \times 1=1-4=-3.$$

**Étape 2 — Conclure.**
Comme $\Delta=-3<0$, l'équation n'admet aucune solution réelle. On peut aussi écrire $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$ pour tout réel $x$.

**Étape 3 — Répondre.**
La réponse à la question est non.

> **Conclusion.** La réponse est « non » : l'équation $x^2+x+1=0$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Critère d'une solution double.**
Une équation du second degré admet exactement une solution réelle, dite double, si et seulement si son discriminant est nul.

**Étape 2 — Calculer les discriminants.**
A : $\Delta=(-8)^2-4 \times 1 \times 16=64-64=0$ : solution double. B : $\Delta=2^2-4 \times 1 \times 3=4-12=-8<0$ : aucune solution. C : $\Delta=(-4)^2-4 \times 4 \times 1=16-16=0$ : solution double. D : $\Delta=(-2)^2-4 \times 1 \times (-3)=4+12=16>0$ : deux solutions distinctes.

**Étape 3 — Conclure.**
Les équations qui admettent une solution double sont A et C. Les options B et D ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2-8x+16=0$ » et la proposition C : « $4x^2-4x+1=0$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $4x^2+4x-3=0$, on a $a=4$, $b=4$ et $c=-3$, donc
$$\Delta=4^2-4 \times 4 \times (-3)=16+48=64.$$

**Étape 2 — Calculer les solutions.**
Comme $\sqrt{\Delta}=8$, les solutions sont
$$x_1=\dfrac{-4-8}{8}=\dfrac{-12}{8}=-\dfrac{3}{2}, \qquad x_2=\dfrac{-4+8}{8}=\dfrac{4}{8}=\dfrac{1}{2}.$$

**Étape 3 — Vérifier et choisir.**
La plus grande des deux solutions est $\dfrac{1}{2}=0{,}5$. On vérifie : $4 \times \left(\dfrac{1}{2}\right)^2+4 \times \dfrac{1}{2}-3=1+2-3=0$.

> **Conclusion.** La plus grande solution est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser la formule de la solution double.**
Lorsque $\Delta=0$, l'équation $ax^2+bx+c=0$ admet pour solution double
$$x_0=-\dfrac{b}{2a}.$$
Ici $a=3$ et $x_0=2$.

**Étape 2 — Remplacer et résoudre.**
On obtient
$$2=-\dfrac{b}{2 \times 3}=-\dfrac{b}{6},$$
donc $b=-12$.

**Étape 3 — Vérifier.**
Avec $b=-12$, le discriminant vaut $\Delta=(-12)^2-4 \times 3 \times c=144-12c$. La solution double vaut bien $-\dfrac{-12}{6}=2$, indépendamment de $c$. Le coefficient $b$ est donc bien $-12$.

> **Conclusion.** La valeur de $b$ est $\boxed{-12}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-2mx+4=0$, on a $a=1$, $b=-2m$ et $c=4$, donc
$$\Delta=(-2m)^2-4 \times 1 \times 4=4m^2-16.$$

**Étape 2 — Imposer la solution double.**
L'équation admet une solution double si et seulement si $\Delta=0$ :
$$4m^2-16=0 \iff m^2=4 \iff m=2 \text{ ou } m=-2.$$

**Étape 3 — Tenir compte de la condition $m>0$.**
La condition $m>0$ élimine $m=-2$ et conserve $m=2$. Les valeurs $1$, $4$ et $0$ ne conviennent pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m=2$ ».`,
    r`**Étape 1 — Rappeler la signification de $\Delta=0$.**
Lorsque le discriminant est nul, l'équation $ax^2+bx+c=0$ admet une unique solution réelle, appelée solution double, égale à $-\dfrac{b}{2a}$.

**Étape 2 — Répondre à la question.**
Les deux solutions distinctes correspondent au cas $\Delta>0$, pas au cas $\Delta=0$. Il n'y a donc pas deux solutions distinctes.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : lorsque $\Delta=0$, l'équation admet une solution double et non deux solutions distinctes.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le théorème de résolution, lorsque $\Delta>0$ l'équation admet deux solutions distinctes : vraie. B : lorsque $\Delta=0$, la solution double est $x_0=-\dfrac{b}{2a}$ : vraie.

**Étape 2 — Réfuter C.**
C : si $\Delta<0$, l'équation n'admet aucune solution réelle. En particulier, $0$ ne peut pas être solution : si $c=0$, alors $\Delta=b^2 \ge 0$, ce qui contredit $\Delta<0$. C est fausse.

**Étape 3 — Vérifier D.**
D : la forme canonique s'obtient en complétant le carré :
$$ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{b^2-4ac}{4a^2}\right]=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right].$$
C'est vraie pour tout réel $x$. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\Delta>0$, l'équation $f(x)=0$ admet deux solutions distinctes. », la proposition B : « Si $\Delta=0$, l'équation $f(x)=0$ admet une solution double $x_0=-\dfrac{b}{2a}$. » et la proposition D : « Pour tout réel $x$, $ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$. ».`,
    r`**Étape 1 — Traiter le cas où l'équation n'est pas du second degré.**
Si $m-1=0$, c'est-à-dire $m=1$, l'équation devient $2x+1=0$. Elle admet l'unique solution $x=-\dfrac{1}{2}$, mais ce n'est pas une solution double : l'équation est du premier degré.

**Étape 2 — Étudier le cas $m \ne 1$.**
L'équation est alors du second degré avec $a=m-1$, $b=2$ et $c=1$. Son discriminant vaut
$$\Delta=2^2-4(m-1) \times 1=4-4m+4=8-4m.$$

**Étape 3 — Imposer $\Delta=0$.**
La solution est double si et seulement si $\Delta=0$, soit $8-4m=0$, d'où $m=2$. Pour $m=2$, l'équation s'écrit $x^2+2x+1=(x+1)^2=0$, de solution double $-1$. La valeur $m=2$ convient, et elle est bien différente de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Isoler le carré.**
L'égalité $ax^2+bx+c=0$ équivaut, puisque $a \ne 0$, à
$$\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}=0,$$
soit
$$\left(x+\dfrac{b}{2a}\right)^2=\dfrac{\Delta}{4a^2}.$$

**Étape 2 — Comparer les signes.**
Le membre de gauche est un carré réel, donc positif ou nul pour tout réel $x$. Le membre de droite a le signe de $\Delta$, car $4a^2>0$. Si $\Delta<0$, il est strictement négatif.

**Étape 3 — Conclure et éliminer les distracteurs.**
Une quantité positive ou nulle ne peut pas être égale à une quantité strictement négative : l'équation n'a pas de solution. A est faux car $\Delta$ peut être négatif. B est faux car $a$ peut être positif. C est faux car la forme canonique est une différence, pas un produit. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que l'équation équivaut à $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{\Delta}{4a^2}$, dont le membre de gauche est positif ou nul et le membre de droite strictement négatif. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+mx+4=0$, on a $a=1$, $b=m$ et $c=4$, donc
$$\Delta=m^2-4 \times 1 \times 4=m^2-16.$$

**Étape 2 — Traduire l'absence de solution réelle.**
L'équation n'admet aucune solution réelle si et seulement si $\Delta<0$, c'est-à-dire
$$m^2-16<0 \iff -4<m<4.$$

**Étape 3 — Compter les entiers relatifs.**
Les entiers relatifs strictement compris entre $-4$ et $4$ sont $-3$, $-2$, $-1$, $0$, $1$, $2$ et $3$. Il y en a donc $7$.

> **Conclusion.** Le nombre d'entiers relatifs qui conviennent est $\boxed{7}$.`,
    r`**Étape 1 — Reconnaître le critère.**
L'équation $x^2+x+1=0$ admet une solution réelle si et seulement si le membre de gauche peut s'annuler pour un réel $x$. Or, pour tout réel $x$,
$$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}.$$

**Étape 2 — Étudier le signe.**
Le carré $\left(x+\dfrac{1}{2}\right)^2$ est positif ou nul, donc en ajoutant $\dfrac{3}{4}>0$, on obtient $x^2+x+1 \ge \dfrac{3}{4}>0$ pour tout réel $x$.

**Étape 3 — Conclure.**
Cette expression ne peut jamais être nulle : l'équation n'admet aucune solution réelle. La réponse est non.

> **Conclusion.** La réponse est « non » : $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$, donc l'équation n'a pas de solution réelle.`,
    r`**Étape 1 — Vérifier A.**
A : lorsque $\Delta>0$, le théorème de résolution donne deux solutions distinctes
$$\dfrac{-b-\sqrt{\Delta}}{2a} \qquad\text{et}\qquad \dfrac{-b+\sqrt{\Delta}}{2a}.$$
A est vraie.

**Étape 2 — Réfuter B.**
B : lorsque $\Delta=0$, la solution double vaut $x_0=-\dfrac{b}{2a}$ et non $\dfrac{b}{2a}$. B est fausse.

**Étape 3 — Vérifier C et D.**
C : lorsque $\Delta<0$, l'équation n'admet aucune solution réelle : c'est le théorème de résolution. C est vraie. D : la forme canonique est
$$ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right],$$
valable pour tout réel $x$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\Delta>0$, les solutions sont $\dfrac{-b-\sqrt{\Delta}}{2a}$ et $\dfrac{-b+\sqrt{\Delta}}{2a}$. », la proposition C : « Si $\Delta<0$, l'équation $ax^2+bx+c=0$ n'admet aucune solution réelle. » et la proposition D : « Pour tout réel $x$, $ax^2+bx+c=a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$. ».`,
    r`**Étape 1 — Traiter le cas où le coefficient de $x^2$ s'annule.**
Si $m-1=0$, soit $m=1$, l'équation devient $2x+1=0$. C'est une équation du premier degré qui admet exactement une solution réelle, $x=-\dfrac{1}{2}$. La valeur $m=1$ convient donc.

**Étape 2 — Étudier le cas $m \ne 1$.**
L'équation est alors du second degré. Son discriminant vaut
$$\Delta=(m+1)^2-4(m-1) \times 1=m^2+2m+1-4m+4=m^2-2m+5.$$
On reconnaît
$$\Delta=(m-1)^2+4.$$

**Étape 3 — Conclure.**
Pour tout réel $m$, $(m-1)^2 \ge 0$, donc $\Delta \ge 4>0$. Ainsi, lorsque $m \ne 1$, l'équation admet toujours deux solutions réelles distinctes, jamais une seule. La seule valeur qui donne exactement une solution réelle est donc $m=1$. Il y a $1$ valeur de $m$.

> **Conclusion.** Le nombre de valeurs réelles de $m$ qui conviennent est $\boxed{1}$.`,
  ],
  "1re-second-degre-p2-s1": [
    r`**Étape 1 — Isoler $x^2$.**
Pour $a \ne 0$, l'équation $ax^2+c=0$ équivaut à
$$x^2=-\dfrac{c}{a}.$$
Le nombre de solutions dépend donc du signe de $-\dfrac{c}{a}$, c'est-à-dire du signe de $-ac$.

**Étape 2 — Étudier le signe lorsque $ac<0$.**
Si $ac<0$, alors $-ac>0$, donc $-\dfrac{c}{a}>0$. Le réel $-\dfrac{c}{a}$ admet deux racines carrées opposées, et l'équation possède deux solutions réelles :
$$x=-\sqrt{-\dfrac{c}{a}}\qquad\text{ou}\qquad x=\sqrt{-\dfrac{c}{a}}.$$

**Étape 3 — Éliminer les distracteurs.**
B et C correspondent aux cas $c=0$ ou $ac>0$. D omet le signe moins sous la racine, ce qui donnerait $x^2=\dfrac{c}{a}$ et non $x^2=-\dfrac{c}{a}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « deux solutions : $\pm\sqrt{-\dfrac{c}{a}}$ ».`,
    r`**Étape 1 — Se ramener à $x^2=\text{constante}$.**
L'équation $2x^2-8=0$ s'écrit $2x^2=8$, puis, en divisant par $2$,
$$x^2=4.$$

**Étape 2 — Résoudre.**
Les réels dont le carré vaut $4$ sont $-2$ et $2$. L'équation admet donc deux solutions : $x_1=-2$ et $x_2=2$. La plus grande est $2$.

**Étape 3 — Vérifier.**
On a $2 \times 2^2-8=2 \times 4-8=0$ et $2 \times (-2)^2-8=8-8=0$. La plus grande solution est bien $2$.

> **Conclusion.** La plus grande solution est $\boxed{2}$.`,
    r`**Étape 1 — Isoler $x^2$.**
L'équation $3x^2+5=0$ équivaut à
$$3x^2=-5,\qquad\text{soit}\qquad x^2=-\dfrac{5}{3}.$$

**Étape 2 — Comparer les signes.**
Pour tout réel $x$, le carré $x^2$ est positif ou nul. Or $-\dfrac{5}{3}<0$ : un carré ne peut pas être égal à un nombre strictement négatif. L'équation n'a donc aucune solution réelle.

**Étape 3 — Conclure.**
On reconnaît le cas $b=0$ avec $ac=3 \times 5=15>0$, qui ne donne aucune solution. La réponse est non.

> **Conclusion.** La réponse est « non » : l'équation $3x^2+5=0$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Reconnaître $b=0$.**
L'équation $x^2-9=0$ est de la forme $ax^2+c=0$ avec $a=1$ et $c=-9$. Ici $ac=1 \times (-9)=-9<0$.

**Étape 2 — Calculer les solutions.**
On a $x^2=9$, donc
$$x=-\sqrt{9}=-3\qquad\text{ou}\qquad x=\sqrt{9}=3.$$
Il y a bien deux solutions réelles distinctes.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution négative. C est faux car $9>0$. D confond la racine du nombre $9$ avec le nombre $9$ lui-même : $(-9)^2=81 \ne 9$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « deux solutions : $-3$ et $3$ ».`,
    r`**Étape 1 — Isoler $x^2$.**
L'équation $4x^2-9=0$ donne $4x^2=9$, puis
$$x^2=\dfrac{9}{4}.$$

**Étape 2 — Résoudre.**
Les deux solutions sont
$$x_1=-\sqrt{\dfrac{9}{4}}=-\dfrac{3}{2}\qquad\text{et}\qquad x_2=\sqrt{\dfrac{9}{4}}=\dfrac{3}{2}.$$
La plus grande solution vaut donc $\dfrac{3}{2}=1{,}5$.

**Étape 3 — Vérifier.**
On a $4 \times \left(\dfrac{3}{2}\right)^2-9=4 \times \dfrac{9}{4}-9=9-9=0$. La valeur $1{,}5$ convient.

> **Conclusion.** La plus grande solution est $\boxed{1.5}$.`,
    r`**Étape 1 — Reconnaître un produit nul.**
L'équation $x(2x-5)=0$ est un produit de deux facteurs. Un produit de réels est nul si et seulement si l'un au moins de ses facteurs est nul.

**Étape 2 — Résoudre chaque facteur.**
Soit $x=0$, soit $2x-5=0$, c'est-à-dire $2x=5$ et $x=\dfrac{5}{2}$. Les solutions sont donc $0$ et $\dfrac{5}{2}$.

**Étape 3 — Éliminer les distracteurs.**
A donne l'opposé de la seconde solution. B oublie la solution $0$. D oublie la solution non nulle. Seule C donne les deux solutions.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ et $\dfrac{5}{2}$ ».`,
    r`**Étape 1 — Factoriser par $x$.**
L'équation $3x^2-12x=0$ a pour terme constant $0$. On factorise le membre de gauche :
$$3x^2-12x=x(3x-12).$$

**Étape 2 — Appliquer la règle du produit nul.**
On a donc $x=0$ ou $3x-12=0$. La seconde équation donne $3x=12$, puis $x=4$. Les solutions sont $0$ et $4$.

**Étape 3 — Choisir la plus grande.**
La plus grande des deux solutions est $4$. On vérifie que $3 \times 4^2-12 \times 4=48-48=0$.

> **Conclusion.** La plus grande solution est $\boxed{4}$.`,
    r`**Étape 1 — Identifier le risque.**
L'équation $x(ax+b)=0$ possède le facteur $x$. Diviser les deux membres par $x$ suppose que $x$ est non nul ; cette opération fait donc disparaître le cas $x=0$.

**Étape 2 — Résoudre correctement.**
Il faut utiliser la règle du produit nul :
$$x(ax+b)=0 \iff x=0 \quad\text{ou}\quad ax+b=0.$$
Ainsi $x=0$ est toujours solution, et l'autre solution, si $b \ne 0$, est $x=-\dfrac{b}{a}$.

**Étape 3 — Conclure.**
Comme $0$ est une solution, la division par $x$ sans précaution est interdite. La réponse est non.

> **Conclusion.** La réponse est « non » : diviser par $x$ ferait perdre la solution $x=0$ dans $x(ax+b)=0$.`,
    r`**Étape 1 — Reconnaître le terme constant.**
Une équation admet $0$ pour solution si et seulement si son terme constant $c$ est nul, puisque $a \times 0^2+b \times 0+c=c$.

**Étape 2 — Tester chaque équation.**
A : $5x^2-3x=0$ a pour terme constant $0$, donc $0$ est solution. B : $2x^2+4=0$ a pour terme constant $4 \ne 0$, donc $0$ n'est pas solution. C : $x^2-7x=0$ a pour terme constant $0$, donc $0$ est solution. D : $3x^2+2x+1=0$ a pour terme constant $1 \ne 0$, donc $0$ n'est pas solution.

**Étape 3 — Conclure.**
Les équations qui admettent $0$ pour solution sont celles des propositions A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $5x^2-3x=0$ » et la proposition C : « $x^2-7x=0$ ».`,
    r`**Étape 1 — Factoriser.**
L'équation $5x^2-10x=0$ s'écrit
$$5x(x-2)=0.$$

**Étape 2 — Déterminer les solutions.**
Un produit est nul si et seulement si l'un de ses facteurs est nul, donc $x=0$ ou $x-2=0$. Les solutions sont $0$ et $2$.

**Étape 3 — Calculer la somme.**
La somme des solutions vaut $0+2=2$. On peut rappeler que pour $ax^2+bx=0$ avec $c=0$, les solutions sont $0$ et $-\dfrac{b}{a}$, de somme $-\dfrac{b}{a}=\dfrac{10}{5}=2$.

> **Conclusion.** La somme des solutions vaut $\boxed{2}$.`,
    r`**Étape 1 — Étudier A, B et C.**
A : $4x^2-1=0$ donne $x^2=\dfrac{1}{4}$, soit deux solutions distinctes $\pm\dfrac{1}{2}$. B : $x^2+4=0$ donne $x^2=-4$, aucune solution réelle. C : $x^2-5x=0$ s'écrit $x(x-5)=0$, soit deux solutions distinctes $0$ et $5$.

**Étape 2 — Étudier D.**
Pour $9x^2+6x+1=0$, on reconnaît $(3x+1)^2=0$. Le discriminant vaut aussi $\Delta=6^2-4 \times 9 \times 1=36-36=0$. L'équation admet donc une unique solution réelle, la solution double $x_0=-\dfrac{1}{3}$.

**Étape 3 — Conclure.**
Seule l'équation $9x^2+6x+1=0$ admet exactement une solution réelle, double. Les autres ont zéro ou deux solutions distinctes.

> **Conclusion.** La bonne réponse est la proposition D : « $9x^2+6x+1=0$ ».`,
    r`**Étape 1 — Factoriser par $x$.**
L'équation $x^2+(m-3)x=0$ s'écrit
$$x\bigl(x+(m-3)\bigr)=0.$$
Ses solutions sont $0$ et $-(m-3)=3-m$.

**Étape 2 — Imposer la seconde solution.**
On veut que l'autre solution soit $2$, donc
$$3-m=2,$$
ce qui donne $m=3-2=1$.

**Étape 3 — Vérifier.**
Pour $m=1$, l'équation devient $x^2-2x=0$, soit $x(x-2)=0$, dont les solutions sont bien $0$ et $2$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Simplifier l'équation.**
Pour $a \ne 0$, l'équation $ax^2=0$ équivaut à $x^2=0$, car on peut diviser par $a$ qui est non nul.

**Étape 2 — Résoudre.**
Le seul réel dont le carré est nul est $0$. On peut aussi factoriser $ax^2=a \times x \times x$, et $a \ne 0$ impose $x=0$. L'unique solution est donc $0$.

**Étape 3 — Conclure.**
La solution $0$ est bien l'unique solution réelle ; on parle de solution double. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $a \ne 0$, l'équation $ax^2=0$ admet $0$ pour unique solution réelle.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $b=0$ et $ac<0$, alors $-\dfrac{c}{a}>0$ et $ax^2+c=0$ équivaut à $x^2=-\dfrac{c}{a}$, d'où les deux solutions $\pm\sqrt{-\dfrac{c}{a}}$. A est vraie. B : si $c=0$, alors $ax^2+bx=x(ax+b)$. B est vraie.

**Étape 2 — Réfuter C.**
C : dans $x(ax+b)=0$, la solution $x=0$ existe toujours. Diviser par $x$ élimine ce cas et fait perdre une solution lorsque $b \ne 0$. C est fausse.

**Étape 3 — Vérifier D.**
D : si $b=0$ et $ac>0$, alors $a$ et $c$ ont le même signe, donc $-\dfrac{c}{a}<0$. L'équation $x^2=-\dfrac{c}{a}$ n'a aucune solution réelle. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $b=0$ et $ac<0$, alors $ax^2+c=0$ admet les deux solutions $\pm\sqrt{-\dfrac{c}{a}}$. », la proposition B : « Si $c=0$, alors $ax^2+bx=x(ax+b)$. » et la proposition D : « Si $b=0$ et $ac>0$, alors $ax^2+c=0$ n'admet aucune solution réelle. ».`,
    r`**Étape 1 — Factoriser par $x$.**
L'équation $6x^2+15x=0$ s'écrit
$$x(6x+15)=0.$$
L'une des solutions est $x=0$.

**Étape 2 — Résoudre le second facteur.**
L'autre solution vérifie $6x+15=0$, donc
$$6x=-15,\qquad x=-\dfrac{15}{6}=-\dfrac{5}{2}=-2{,}5.$$

**Étape 3 — Vérifier.**
On a $6 \times (-2{,}5)^2+15 \times (-2{,}5)=6 \times 6{,}25-37{,}5=37{,}5-37{,}5=0$. L'autre solution est bien $-2{,}5$.

> **Conclusion.** L'autre solution est $\boxed{-2.5}$.`,
    r`**Étape 1 — Identifier $a$ et $c$.**
L'équation $(m-2)x^2+5=0$ est de la forme $ax^2+c=0$ avec $a=m-2$ et $c=5$. Elle admet deux solutions réelles distinctes si et seulement si $a \ne 0$ et $ac<0$.

**Étape 2 — Résoudre la condition.**
Ici $ac=5(m-2)$. La condition $5(m-2)<0$ équivaut à $m-2<0$, soit $m<2$. Cette inégalité stricte garantit déjà $m-2 \ne 0$.

**Étape 3 — Éliminer les distracteurs.**
B donne $ac>0$, cas sans solution réelle. C annule $a$ et l'équation devient $5=0$, impossible. D est une condition trop restrictive : $m=1$ convient par exemple. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m<2$ ».`,
    r`**Étape 1 — Écrire la condition.**
L'équation $(m+1)x^2+4=0$ admet deux solutions réelles distinctes si et seulement si le coefficient de $x^2$ est non nul et si $(m+1) \times 4<0$, c'est-à-dire
$$m+1<0,\qquad\text{soit}\qquad m<-1.$$

**Étape 2 — Chercher le plus grand entier.**
Les entiers relatifs strictement inférieurs à $-1$ sont $-2,-3,-4,\ldots$. Le plus grand d'entre eux est $-2$.

**Étape 3 — Vérifier.**
Pour $m=-2$, l'équation devient $-x^2+4=0$, soit $x^2=4$, de solutions $-2$ et $2$. Pour $m=-1$, l'équation devient $4=0$, sans solution. Le plus grand entier convenant est bien $-2$.

> **Conclusion.** Le plus grand entier relatif convenant est $\boxed{-2}$.`,
    r`**Étape 1 — Factoriser par $x$.**
L'équation $(m-3)x^2+(m-1)x=0$ s'écrit
$$x\bigl((m-3)x+(m-1)\bigr)=0.$$

**Étape 2 — Identifier une solution.**
Un produit de facteurs est nul si l'un des facteurs est nul. Le facteur $x$ s'annule pour $x=0$, donc $0$ est toujours solution, quelle que soit la valeur de $m$.

**Étape 3 — Préciser le rôle de la condition.**
La condition $m \ne 3$ assure seulement que le coefficient de $x^2$ n'est pas nul ; elle n'empêche pas $x=0$ d'être solution. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $m \ne 3$, l'équation $(m-3)x^2+(m-1)x=0$ admet $0$ parmi ses solutions.`,
    r`**Étape 1 — Vérifier A.**
A : si $ac>0$, alors $a$ et $c$ ont le même signe, donc $-\dfrac{c}{a}<0$. L'équation $ax^2+c=0$ équivaut à $x^2=-\dfrac{c}{a}$, car $a \ne 0$. Un carré ne peut pas être strictement négatif : aucune solution réelle. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : si $b=0$, l'équation $x(ax+b)=0$ devient $ax^2=0$ et les deux solutions $0$ et $-\dfrac{b}{a}$ sont confondues en $0$ : elles ne sont pas distinctes. B est fausse. C : si $c=0$ et $b \ne 0$, alors $ax^2+bx=x(ax+b)=0$ donne $x=0$ ou $x=-\dfrac{b}{a}$. Comme $b \ne 0$, ces deux solutions sont distinctes. C est vraie.

**Étape 3 — Vérifier D.**
D : si $b=0$ et $c=0$, l'équation devient $ax^2=0$. Comme $a \ne 0$, elle équivaut à $x^2=0$, donc $x=0$ est la seule solution. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $ax^2+c=0$ avec $ac>0$ n'admet aucune solution réelle. », la proposition C : « Si $c=0$ et $b \ne 0$, l'équation $ax^2+bx=0$ admet les deux solutions distinctes $0$ et $-\dfrac{b}{a}$. » et la proposition D : « Si $b=0$ et $c=0$, l'équation $ax^2=0$ admet la seule solution $0$. ».`,
    r`**Étape 1 — Traiter le cas où le coefficient de $x^2$ s'annule.**
Si $m-2=0$, soit $m=2$, l'équation devient $(2^2-4)x=0$, c'est-à-dire $0x=0$. Tout réel est solution : il n'y a pas exactement deux solutions distinctes. La valeur $m=2$ ne convient pas.

**Étape 2 — Factoriser lorsque $m \ne 2$.**
Pour $m \ne 2$, le coefficient de $x^2$ est non nul et
$$(m-2)x^2+(m^2-4)x=x\bigl((m-2)x+(m^2-4)\bigr)=0.$$
Les solutions sont $x=0$ et $x=-\dfrac{m^2-4}{m-2}=-(m+2)$, car $m^2-4=(m-2)(m+2)$.

**Étape 3 — Imposer deux solutions distinctes.**
Les deux solutions $0$ et $-(m+2)$ sont distinctes si et seulement si $m+2 \ne 0$, soit $m \ne -2$. En réunissant les conditions $m \ne 2$ et $m \ne -2$, les entiers de l'ensemble qui conviennent sont $-3,-1,0,1,3$, soit $5$ valeurs.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{5}$.`,
  ],
  "1re-second-degre-p2-s2": [
    r`**Étape 1 — Écrire $b$ sous la forme $2b'$.**
Dans l'équation $ax^2+2b'x+c=0$, le coefficient de $x$ est $b=2b'$. Le discriminant complet vaut
$$\Delta=b^2-4ac=(2b')^2-4ac=4b'^2-4ac.$$

**Étape 2 — Factoriser par $4$ et définir $\Delta'$.**
On obtient
$$\Delta=4(b'^2-ac).$$
On pose donc $\Delta'=b'^2-ac$. C'est le discriminant réduit du trinôme.

**Étape 3 — Éliminer les distracteurs.**
B utilise $+ac$ au lieu de $-ac$. C oublie que $b'^2$ n'est pas multiplié par $4$ dans $\Delta'$. D est l'expression de $\Delta$ avec $b'$ à la place de $b$, ce qui donnerait $b'^2-4ac$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\Delta'=b'^2-ac$ ».`,
    r`**Étape 1 — Identifier $a$, $b'$ et $c$.**
Pour $3x^2+4x+1$, on a $a=3$, $b=4=2 \times 2$ donc $b'=2$, et $c=1$.

**Étape 2 — Appliquer la formule du discriminant réduit.**
$$\Delta'=b'^2-ac=2^2-3 \times 1=4-3=1.$$

**Étape 3 — Vérifier avec le discriminant complet.**
On a $\Delta=b^2-4ac=4^2-4 \times 3 \times 1=16-12=4$, et $\Delta=4\Delta'=4 \times 1$. Le calcul est cohérent, et $\Delta'=1>0$ annonce deux solutions réelles distinctes.

> **Conclusion.** Le discriminant réduit vaut $\boxed{1}$.`,
    r`**Étape 1 — Relier les deux discriminants.**
Lorsque $b=2b'$, on sait que
$$\Delta=(2b')^2-4ac=4(b'^2-ac)=4\Delta'.$$

**Étape 2 — Comparer les signes.**
Le nombre $4$ est strictement positif. Multiplier un réel par $4$ ne change pas son signe : $\Delta$ et $\Delta'$ sont nuls en même temps, strictement positifs en même temps et strictement négatifs en même temps.

**Étape 3 — Conclure.**
Le discriminant réduit donne donc exactement la même information sur le nombre de solutions que le discriminant complet. La réponse est oui.

> **Conclusion.** La réponse est « oui » : comme $\Delta=4\Delta'$ avec $4>0$, les réels $\Delta$ et $\Delta'$ ont toujours le même signe.`,
    r`**Étape 1 — Identifier $b'$ et calculer $\Delta'$.**
Pour $x^2+4x+3=0$, on a $a=1$, $b=4=2 \times 2$ donc $b'=2$, et $c=3$. Ainsi
$$\Delta'=b'^2-ac=2^2-1 \times 3=4-3=1.$$

**Étape 2 — Appliquer la formule des solutions.**
Comme $\Delta'=1>0$, il y a deux solutions réelles distinctes :
$$x_1=\dfrac{-b'-\sqrt{\Delta'}}{a}=\dfrac{-2-1}{1}=-3, \qquad x_2=\dfrac{-b'+\sqrt{\Delta'}}{a}=\dfrac{-2+1}{1}=-1.$$

**Étape 3 — Éliminer les distracteurs.**
A propose les opposés des solutions. C change le signe de l'une d'elles. D ne vérifie pas l'équation, car $0^2+4 \times 0+3=3 \ne 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-3$ et $-1$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.**
Pour $2x^2+8x+6=0$, on a $a=2$, $b=8=2 \times 4$ donc $b'=4$, et $c=6$. Alors
$$\Delta'=b'^2-ac=4^2-2 \times 6=16-12=4.$$

**Étape 2 — Calculer les solutions.**
Comme $\sqrt{\Delta'}=2$, les solutions sont
$$x_1=\dfrac{-4-2}{2}=\dfrac{-6}{2}=-3, \qquad x_2=\dfrac{-4+2}{2}=\dfrac{-2}{2}=-1.$$

**Étape 3 — Choisir la plus grande.**
La plus grande solution est $-1$. On vérifie que $2 \times (-1)^2+8 \times (-1)+6=2-8+6=0$.

> **Conclusion.** La plus grande solution est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $5x^2-4x-1$, on a $a=5$, $b=-4=2 \times (-2)$ donc $b'=-2$, et $c=-1$.

**Étape 2 — Calculer $\Delta'$.**
$$\Delta'=b'^2-ac=(-2)^2-5 \times (-1)=4+5=9.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
Le discriminant complet vaut $\Delta=(-4)^2-4 \times 5 \times (-1)=16+20=36=4 \times 9$. A est l'opposé de $\Delta'$, B oublie le signe de $c$ dans $-ac$ et D confond $\Delta'$ avec sa racine carrée. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Calculer $\Delta'$.**
Pour $3x^2+2x-1=0$, on a $a=3$, $b=2=2 \times 1$ donc $b'=1$, et $c=-1$. Ainsi
$$\Delta'=b'^2-ac=1^2-3 \times (-1)=1+3=4.$$

**Étape 2 — Calculer les solutions.**
On a $\sqrt{\Delta'}=2$, donc
$$x_1=\dfrac{-1-2}{3}=\dfrac{-3}{3}=-1, \qquad x_2=\dfrac{-1+2}{3}=\dfrac{1}{3}.$$

**Étape 3 — Choisir la plus petite.**
Entre $-1$ et $\dfrac{1}{3}$, la plus petite solution est $-1$. On vérifie : $3 \times (-1)^2+2 \times (-1)-1=3-2-1=0$.

> **Conclusion.** La plus petite solution est $\boxed{-1}$.`,
    r`**Étape 1 — Exprimer $\Delta$ en fonction de $\Delta'$.**
Si $b=2b'$, alors
$$\Delta=b^2-4ac=(2b')^2-4ac=4b'^2-4ac.$$

**Étape 2 — Factoriser.**
On obtient
$$\Delta=4(b'^2-ac)=4\Delta'.$$
Le facteur $4$ apparaît parce que le carré $(2b')^2$ vaut $4b'^2$ et que $b'^2$ est le seul terme au carré dans l'expression du discriminant réduit. La quantité entre parenthèses est exactement $\Delta'$.

**Étape 3 — Conclure.**
La relation $\Delta=4\Delta'$ est vraie pour toute équation $ax^2+2b'x+c=0$ avec $a \ne 0$. Elle ne dépend ni du signe de $a$, ni de celui de $c$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : lorsque $b=2b'$, on a $\Delta=4\Delta'$.`,
    r`**Étape 1 — Rappeler la forme attendue.**
Un trinôme est de la forme $ax^2+2b'x+c$ lorsque son coefficient $b$ est un nombre pair, c'est-à-dire divisible par $2$. Dans ce cas, $b'=\dfrac{b}{2}$ est un entier si $b$ est un entier pair.

**Étape 2 — Examiner chaque coefficient de $x$.** 
A : $x^2+3x+1$ a pour coefficient $b=3$, qui est impair et ne peut pas s'écrire $2b'$ avec $b'$ entier. B : $2x^2-6x+1$ a pour coefficient $b=-6=2 \times (-3)$, qui est pair, avec $b'=-3$. C : $4x^2+5x+2$ a pour coefficient $b=5$, impair. D : $x^2-8x+3$ a pour coefficient $b=-8=2 \times (-4)$, qui est pair, avec $b'=-4$.

**Étape 3 — Conclure.**
Les trinômes qui s'écrivent avec un coefficient $b$ pair sont ceux des propositions B et D. Pour eux, on pourra utiliser le discriminant réduit $\Delta'=b'^2-ac$ et la formule simplifiée des solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $2x^2-6x+1$ » et la proposition D : « $x^2-8x+3$ ».`,
    r`**Étape 1 — Identifier $b'$.**
Pour $2x^2+6x+1=0$, on a $a=2$, $b=6=2 \times 3$ donc $b'=3$, et $c=1$. Le discriminant réduit vaut
$$\Delta'=3^2-2 \times 1=9-2=7.$$

**Étape 2 — Utiliser la relation $\Delta=4\Delta'$.**
Comme $b=2b'$, on a
$$\Delta=4\Delta'=4 \times 7=28.$$

**Étape 3 — Vérifier directement.**
On a bien $\Delta=b^2-4ac=6^2-4 \times 2 \times 1=36-8=28$. Les deux calculs concordent.

> **Conclusion.** Le discriminant vaut $\boxed{28}$.`,
    r`**Étape 1 — Calculer $\Delta'$.**
Pour $2x^2-2x-12=0$, on a $a=2$, $b=-2=2 \times (-1)$ donc $b'=-1$, et $c=-12$. Ainsi
$$\Delta'=b'^2-ac=(-1)^2-2 \times (-12)=1+24=25.$$

**Étape 2 — Calculer les solutions.**
On a $\sqrt{\Delta'}=5$, donc
$$x_1=\dfrac{-b'-\sqrt{\Delta'}}{a}=\dfrac{1-5}{2}=\dfrac{-4}{2}=-2, \qquad x_2=\dfrac{1+5}{2}=\dfrac{6}{2}=3.$$

**Étape 3 — Éliminer les distracteurs.**
A donne les opposés des solutions. B et C ne vérifient pas l'équation. Seule D donne $-2$ et $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ et $3$ ».`,
    r`**Étape 1 — Calculer $\Delta'$.**
Pour $4x^2+4x-3=0$, on a $a=4$, $b=4=2 \times 2$ donc $b'=2$, et $c=-3$. Alors
$$\Delta'=b'^2-ac=2^2-4 \times (-3)=4+12=16.$$

**Étape 2 — Calculer les solutions.**
Comme $\sqrt{\Delta'}=4$, les solutions sont
$$x_1=\dfrac{-2-4}{4}=\dfrac{-6}{4}=-\dfrac{3}{2}, \qquad x_2=\dfrac{-2+4}{4}=\dfrac{2}{4}=\dfrac{1}{2}.$$

**Étape 3 — Choisir la plus grande.**
La plus grande solution est $\dfrac{1}{2}=0{,}5$. On vérifie : $4 \times \left(\dfrac{1}{2}\right)^2+4 \times \dfrac{1}{2}-3=1+2-3=0$.

> **Conclusion.** La plus grande solution est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la relation.**
Pour $ax^2+2b'x+c=0$ avec $a \ne 0$, on a
$$\Delta=(2b')^2-4ac=4(b'^2-ac)=4\Delta'.$$

**Étape 2 — Étudier le signe.**
Le facteur $4$ est strictement positif. Ainsi $\Delta$ et $\Delta'$ s'annulent simultanément et ont le même signe lorsqu'ils sont non nuls. Par exemple, $\Delta'=-2$ donne $\Delta=-8<0$, et $\Delta'=3$ donne $\Delta=12>0$.

**Étape 3 — Conclure.**
Les deux discriminants ont bien toujours le même signe. La réponse est oui.

> **Conclusion.** La réponse est « oui » : puisque $\Delta=4\Delta'$ et $4>0$, $\Delta$ et $\Delta'$ ont le même signe.`,
    r`**Étape 1 — Vérifier A.**
A : en posant $b=2b'$, on a $\Delta=(2b')^2-4ac=4(b'^2-ac)$. Donc $\Delta'=b'^2-ac$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : on vient d'écrire $\Delta=4(b'^2-ac)=4\Delta'$. B est vraie. C : les solutions du trinôme s'écrivent
$$x=\dfrac{-b \pm \sqrt{\Delta}}{2a}=\dfrac{-2b' \pm \sqrt{4\Delta'}}{2a}=\dfrac{-2b' \pm 2\sqrt{\Delta'}}{2a}=\dfrac{-b' \pm \sqrt{\Delta'}}{a}.$$
C est vraie.

**Étape 3 — Réfuter D.**
D : si $\Delta'=0$, alors $\Delta=4\Delta'=0$. Le théorème de résolution donne alors une solution double $x_0=-\dfrac{b'}{a}$, et non aucune solution. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $b=2b'$, alors $\Delta'=b'^2-ac$. », la proposition B : « Si $b=2b'$, alors $\Delta=4\Delta'$. » et la proposition C : « Si $\Delta'>0$, les solutions de $ax^2+2b'x+c=0$ sont $\dfrac{-b'-\sqrt{\Delta'}}{a}$ et $\dfrac{-b'+\sqrt{\Delta'}}{a}$. ».`,
    r`**Étape 1 — Calculer $\Delta'$.**
Pour $x^2+4x+m=0$, on a $a=1$, $b=4=2 \times 2$ donc $b'=2$, et $c=m$. Le discriminant réduit vaut
$$\Delta'=b'^2-ac=2^2-1 \times m=4-m.$$

**Étape 2 — Imposer la solution double.**
Une équation du second degré admet une solution double si et seulement si son discriminant est nul. Comme $\Delta=4\Delta'$, cela équivaut à $\Delta'=0$ :
$$4-m=0, \qquad\text{donc}\qquad m=4.$$

**Étape 3 — Vérifier.**
Pour $m=4$, l'équation devient $x^2+4x+4=0$, soit $(x+2)^2=0$, de solution double $-2$. La valeur $m=4$ convient bien.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
Dans l'équation $(m-1)x^2+2x+1=0$, le coefficient de $x^2$ vaut $m-1$. Pour $m=1$, il s'annule et l'équation devient
$$0x^2+2x+1=0, \qquad\text{c'est-à-dire}\qquad 2x+1=0.$$

**Étape 2 — Résoudre l'équation obtenue.**
L'équation $2x+1=0$ donne $2x=-1$, puis $x=-\dfrac{1}{2}$. Elle admet donc exactement une solution réelle.

**Étape 3 — Interpréter et choisir.**
Pour $m=1$, l'équation n'est pas du second degré : c'est une équation du premier degré. Les formules du discriminant ne s'appliquent pas. B donne le mauvais signe, C et D décrivent des équations du second degré. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2x+1=0$, une solution $-\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Vérifier que l'équation est bien du second degré.**
Pour $m \ne 1$, le coefficient $m-1$ est non nul : l'équation $(m-1)x^2+2x+1=0$ est du second degré. Son coefficient de $x$ vaut $2=2 \times 1$, donc $b'=1$.

**Étape 2 — Calculer le discriminant réduit.**
Avec $a=m-1$, $b'=1$ et $c=1$,
$$\Delta'=b'^2-ac=1^2-(m-1) \times 1=1-m+1=2-m.$$

**Étape 3 — Imposer $\Delta'=0$.**
Il y a une solution double si et seulement si $\Delta'=0$, soit $2-m=0$, d'où $m=2$. Pour $m=2$, l'équation devient $x^2+2x+1=0$, soit $(x+1)^2=0$, de solution double $-1$. La valeur $m=2$ est bien différente de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
Lorsque $m=1$, le coefficient $m-1$ vaut $0$. L'équation $(m-1)x^2+2x+1=0$ devient
$$0x^2+2x+1=0, \qquad\text{soit}\qquad 2x+1=0.$$

**Étape 2 — Identifier le degré.**
Le terme en $x^2$ a disparu : l'équation est du premier degré. Elle admet une unique solution $x=-\dfrac{1}{2}$.

**Étape 3 — Conclure.**
Une équation du second degré doit avoir un coefficient de $x^2$ non nul. Ce n'est pas le cas ici, donc la réponse est non.

> **Conclusion.** La réponse est « non » : pour $m=1$, l'équation $(m-1)x^2+2x+1=0$ devient $2x+1=0$, une équation du premier degré.`,
    r`**Étape 1 — Vérifier A.**
A : pour $m=1$, l'équation devient $2x+1=0$, qui admet l'unique solution $x=-\dfrac{1}{2}$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : pour $m=2$, l'équation devient $x^2+2x+1=0$, soit $(x+1)^2=0$, donc une solution double $-1$. B est vraie. C : pour $m \ne 1$, l'équation est du second degré avec $a=m-1$, $b'=1$ et $c=1$. Son discriminant réduit vaut
$$\Delta'=1^2-(m-1) \times 1=2-m.$$
C est vraie.

**Étape 3 — Réfuter D.**
D : pour $m=3$, on a $m \ne 1$ et $\Delta'=2-3=-1<0$. Comme $\Delta=4\Delta'=-4<0$, l'équation n'admet aucune solution réelle, et non deux solutions distinctes. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $m=1$, elle admet exactement une solution réelle. », la proposition B : « Pour $m=2$, elle admet une solution double. » et la proposition C : « Pour $m \ne 1$, son discriminant réduit vaut $\Delta'=2-m$. ».`,
    r`**Étape 1 — Traiter le cas $m=1$.**
Si $m=1$, l'équation $(m-1)x^2+2x+1=0$ devient $2x+1=0$. Elle admet une seule solution, $x=-\dfrac{1}{2}$, et non deux solutions distinctes. La valeur $m=1$ ne convient pas.

**Étape 2 — Étudier le cas $m \ne 1$.**
L'équation est alors du second degré avec $a=m-1$, $b'=1$ et $c=1$. Son discriminant réduit vaut
$$\Delta'=1^2-(m-1) \times 1=2-m.$$
Elle admet deux solutions réelles distinctes si et seulement si $\Delta'>0$, c'est-à-dire $2-m>0$, soit $m<2$.

**Étape 3 — Compter les entiers.**
Parmi les entiers $\{-2,-1,0,1,2,3,4,5\}$, ceux qui vérifient $m<2$ sont $-2,-1,0,1$. On exclut $m=1$, qui donne une équation du premier degré. Il reste $-2,-1,0$, soit $3$ valeurs.

> **Conclusion.** Le nombre de valeurs entières qui conviennent est $\boxed{3}$.`,
  ],
  "1re-second-degre-p3-s0": [
    r`**Étape 1 — Énoncer le théorème de factorisation.**
Si le trinôme $f(x)=ax^2+bx+c$, avec $a \ne 0$, admet deux racines réelles $x_1$ et $x_2$, distinctes ou confondues, alors
$$f(x)=a(x-x_1)(x-x_2)\quad\text{pour tout réel }x.$$

**Étape 2 — Vérifier par développement.**
En développant $a(x-x_1)(x-x_2)$, on retrouve le coefficient $a$ devant $x^2$, ainsi que les termes construits avec la somme et le produit des racines. Le facteur $a$ est indispensable.

**Étape 3 — Éliminer les distracteurs.**
B oublie le coefficient $a$. C utilise $x+x_1$ et $x+x_2$, ce qui donnerait les racines $-x_1$ et $-x_2$. D ajoute $a$ au produit, ce qui ne donne pas un trinôme de même forme. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $a(x-x_1)(x-x_2)$ ».`,
    r`**Étape 1 — Identifier le coefficient dominant.**
Dans le trinôme $f(x)=2x^2-5x+2$, le coefficient de $x^2$ est $a=2$. C'est ce coefficient qui doit multiplier le produit $(x-x_1)(x-x_2)$.

**Étape 2 — Vérifier avec les racines données.**
On a $\left(x-\dfrac{1}{2}\right)(x-2)=x^2-2x-\dfrac{1}{2}x+1=x^2-\dfrac{5}{2}x+1$. En multipliant par $2$, on obtient
$$2\left(x-\dfrac{1}{2}\right)(x-2)=2x^2-5x+2=f(x).$$

**Étape 3 — Conclure.**
Le coefficient placé devant le produit est donc bien $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Chercher une racine réelle.**
Une racine de $x^2+1$ est un réel $x$ tel que $x^2+1=0$, soit $x^2=-1$.

**Étape 2 — Comparer les signes.**
Pour tout réel $x$, le carré $x^2$ est positif ou nul. Il ne peut donc jamais être égal au nombre strictement négatif $-1$. L'équation $x^2+1=0$ n'admet aucune solution réelle.

**Étape 3 — Conclure.**
Le trinôme $x^2+1$ n'admet aucune racine réelle, ce qui est cohérent avec $\Delta=0^2-4 \times 1 \times 1=-4<0$. La réponse est non.

> **Conclusion.** La réponse est « non » : le trinôme $x^2+1$ n'admet aucune racine réelle, car $x^2+1 \ge 1>0$ pour tout réel $x$.`,
    r`**Étape 1 — Chercher deux nombres de somme $5$ et de produit $6$.**
Pour factoriser $x^2-5x+6$, on cherche deux réels $x_1$ et $x_2$ tels que $x_1+x_2=5$ et $x_1x_2=6$. Les nombres $2$ et $3$ conviennent.

**Étape 2 — Appliquer la forme factorisée.**
Comme le coefficient dominant vaut $1$,
$$x^2-5x+6=(x-2)(x-3).$$
On vérifie le développement : $(x-2)(x-3)=x^2-3x-2x+6=x^2-5x+6$.

**Étape 3 — Éliminer les distracteurs.**
A donne $(x+2)(x+3)=x^2+5x+6$, de signe opposé pour le terme en $x$. C développe $x^2-7x+6$. D développe $x^2+x-6$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(x-2)(x-3)$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-3x+1$, on a $a=2$, $b=-3$ et $c=1$, donc
$$\Delta=(-3)^2-4 \times 2 \times 1=9-8=1.$$

**Étape 2 — Trouver et factoriser les racines.**
Les racines sont
$$x_1=\dfrac{3-1}{4}=\dfrac{2}{4}=\dfrac{1}{2},\qquad x_2=\dfrac{3+1}{4}=\dfrac{4}{4}=1.$$
Ainsi $2x^2-3x+1=2\left(x-\dfrac{1}{2}\right)(x-1)$.

**Étape 3 — Choisir la plus grande racine.**
Les deux racines sont $\dfrac{1}{2}$ et $1$. La plus grande est $1$. On peut vérifier que $2 \times 1^2-3 \times 1+1=0$.

> **Conclusion.** La plus grande racine est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un carré.**
Le trinôme $4x^2-4x+1$ s'écrit $(2x)^2-2 \times (2x) \times 1+1^2$. C'est le développement du carré d'une différence :
$$4x^2-4x+1=(2x-1)^2.$$

**Étape 2 — Écrire sous la forme $a(x-x_1)(x-x_2)$.**
On peut aussi identifier $a=4$ et la racine double $x_1=x_2=\dfrac{1}{2}$, d'où
$$4x^2-4x+1=4\left(x-\dfrac{1}{2}\right)\left(x-\dfrac{1}{2}\right)=4\left(x-\dfrac{1}{2}\right)^2.$$

**Étape 3 — Éliminer les distracteurs.**
A donne une différence de carrés, donc deux racines opposées et non une racine double. B est $(2x+1)^2=4x^2+4x+1$, de signe opposé pour le terme en $x$. D oublie le coefficient $4$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(2x-1)^2$ ».`,
    r`**Étape 1 — Développer le produit.**
On développe d'abord
$$(x-3)(x+1)=x^2+x-3x-3=x^2-2x-3.$$

**Étape 2 — Multiplier par $2$.**
En multipliant tout par $2$, on obtient
$$2(x-3)(x+1)=2x^2-4x-6.$$

**Étape 3 — Lire le coefficient demandé.**
Dans le trinôme $2x^2-4x-6$, le coefficient de $x$ est $-4$. C'est bien le terme qui provient de $2 \times (-3+1)x=-4x$.

> **Conclusion.** Le coefficient de $x$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Rappeler la réciproque du théorème.**
Le théorème de factorisation énonce que si le trinôme $ax^2+bx+c$ avec $a \ne 0$ admet deux racines réelles, alors il s'écrit $a(x-x_1)(x-x_2)$. Réciproquement, si $\Delta<0$, le trinôme n'admet aucune racine réelle.

**Étape 2 — Justifier l'absence de factorisation.**
Supposons que $ax^2+bx+c=a'(x-u)(x-v)$ avec $a' \ne 0$ et $u,v$ réels. Alors le membre de droite s'annule pour $x=u$ et pour $x=v$. Le trinôme admettrait donc au moins une racine réelle, ce qui contredit $\Delta<0$.

**Étape 3 — Conclure.**
Un trinôme de discriminant strictement négatif ne peut pas être factorisé en produit de deux facteurs du premier degré réels. La réponse est non.

> **Conclusion.** La réponse est « non » : lorsque $\Delta<0$, le trinôme n'a aucune racine réelle et n'est pas factorisable dans $\mathbb{R}$.`,
    r`**Étape 1 — Étudier A et B.**
A : $x^2-4$ est une différence de carrés, $x^2-4=(x-2)(x+2)$, qui est un produit de deux facteurs du premier degré réels. A convient. B : $x^2+4=0$ donne $x^2=-4$, impossible pour un réel. Son discriminant vaut $\Delta=-16<0$, donc il n'est pas factorisable dans $\mathbb{R}$. B ne convient pas.

**Étape 2 — Étudier C et D.**
C : $x^2-6x+9=(x-3)^2$, qui est bien le produit $(x-3)(x-3)$ de deux facteurs du premier degré réels. C convient. D : $x^2+x+1$ a pour discriminant $\Delta=1^2-4=-3<0$, donc il n'admet aucune racine réelle et n'est pas factorisable dans $\mathbb{R}$. D ne convient pas.

**Étape 3 — Conclure.**
Les trinômes factorisables dans $\mathbb{R}$ sont ceux des propositions A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2-4$ » et la proposition C : « $x^2-6x+9$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
On a $f(0)=a(0-2)(0+3)=a \times (-2) \times 3=-6a$.

**Étape 2 — Utiliser la valeur donnée.**
L'énoncé indique $f(0)=-12$, donc
$$-6a=-12,\qquad\text{d'où}\qquad a=\dfrac{-12}{-6}=2.$$

**Étape 3 — Vérifier.**
Pour $a=2$, on a $f(x)=2(x-2)(x+3)$. En $x=0$, on retrouve $2 \times (-2) \times 3=-12$. Le coefficient dominant est bien $2$, non nul.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $6x^2-5x-6$, on a $a=6$, $b=-5$ et $c=-6$. Ainsi
$$\Delta=(-5)^2-4 \times 6 \times (-6)=25+144=169=13^2.$$

**Étape 2 — Calculer les racines.**
Les racines sont
$$x_1=\dfrac{5-13}{12}=\dfrac{-8}{12}=-\dfrac{2}{3},\qquad x_2=\dfrac{5+13}{12}=\dfrac{18}{12}=\dfrac{3}{2}.$$

**Étape 3 — Écrire la factorisation et choisir.**
On a $6x^2-5x-6=6\left(x+\dfrac{2}{3}\right)\left(x-\dfrac{3}{2}\right)=(3x+2)(2x-3)=(2x-3)(3x+2)$. En développant, on retrouve $6x^2-5x-6$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(2x-3)(3x+2)$ ».`,
    r`**Étape 1 — Développer le produit.**
On commence par développer $(x-1)(x+5)$ :
$$(x-1)(x+5)=x^2+5x-x-5=x^2+4x-5.$$

**Étape 2 — Multiplier par $3$.**
En multipliant par $3$, on obtient
$$3(x-1)(x+5)=3x^2+12x-15.$$

**Étape 3 — Identifier le terme constant.**
Dans l'écriture $ax^2+bx+c$, le terme constant est $c=-15$. On peut aussi le lire directement comme $3 \times (-1) \times 5=-15$.

> **Conclusion.** Le terme constant vaut $\boxed{-15}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $4x^2+4x+1$, on a $a=4$, $b=4$ et $c=1$, donc
$$\Delta=4^2-4 \times 4 \times 1=16-16=0.$$

**Étape 2 — Reconnaître la racine double.**
Comme $\Delta=0$, l'équation $4x^2+4x+1=0$ admet une solution double
$$x_0=-\dfrac{b}{2a}=-\dfrac{4}{8}=-\dfrac{1}{2}.$$
On vérifie aussi que $4x^2+4x+1=(2x+1)^2$, qui s'annule pour $x=-\dfrac{1}{2}$.

**Étape 3 — Conclure.**
Le trinôme admet bien une racine double. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $4x^2+4x+1=(2x+1)^2$ admet la racine double $-\dfrac{1}{2}$.`,
    r`**Étape 1 — Vérifier A.**
A : c'est exactement l'énoncé du théorème de factorisation. Si $f$ admet deux racines réelles $x_1$ et $x_2$, alors $f(x)=a(x-x_1)(x-x_2)$ pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : si $\Delta<0$, le trinôme n'admet aucune racine réelle. Une écriture $a(x-u)(x-v)$ s'annulerait en $u$ et en $v$, donc le trinôme aurait des racines réelles : c'est impossible. B est vraie. C : pour $2x^2-5x+2$, le coefficient dominant vaut $2$. La forme correcte est $2\left(x-\dfrac{1}{2}\right)(x-2)$ ; sans le $2$, le développement donne $x^2-\dfrac{5}{2}x+1$, qui n'est pas le trinôme de départ. C est fausse.

**Étape 3 — Vérifier D.**
D : en remplaçant $x$ par $x_1$ dans $f(x)=a(x-x_1)(x-x_2)$, le facteur $x-x_1$ s'annule, donc $f(x_1)=0$. De même $f(x_2)=0$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f$ admet deux racines réelles $x_1$ et $x_2$, alors $f(x)=a(x-x_1)(x-x_2)$ pour tout réel $x$. », la proposition B : « Si $\Delta<0$, le trinôme $f(x)$ ne peut pas être factorisé en produit de deux facteurs du premier degré réels. » et la proposition D : « Si $f(x)=a(x-x_1)(x-x_2)$, alors $f(x_1)=f(x_2)=0$. ».`,
    r`**Étape 1 — Résoudre chaque facteur.**
Le produit $(2x-1)(x+3)$ s'annule si et seulement si $2x-1=0$ ou $x+3=0$.

**Étape 2 — Calculer les racines.**
La première équation donne $x=\dfrac{1}{2}$. La seconde donne $x=-3$. Les racines de $f$ sont donc $-3$ et $\dfrac{1}{2}$.

**Étape 3 — Choisir la plus petite.**
On a $-3<\dfrac{1}{2}$, donc la plus petite racine est $-3$. On peut vérifier que $f(-3)=(2 \times (-3)-1)(-3+3)=0$.

> **Conclusion.** La plus petite racine est $\boxed{-3}$.`,
    r`**Étape 1 — Lire les racines.**
Si $f(x)=a(x-x_1)(x-x_2)$, alors $f(x_1)=a(x_1-x_1)(x_1-x_2)=0$ et $f(x_2)=a(x_2-x_1)(x_2-x_2)=0$. Les racines sont donc $x_1$ et $x_2$.

**Étape 2 — Identifier le coefficient dominant.**
En développant, le terme de plus haut degré est $a \times x \times x=ax^2$. Le réel $a$ est donc le coefficient de $x^2$, appelé coefficient dominant du trinôme. Il est non nul par hypothèse.

**Étape 3 — Éliminer les distracteurs.**
B est faux car les racines sont $x_1$ et $x_2$, pas leurs opposées, et $a$ n'est pas forcément $1$. C est faux car un tel produit s'annule en $x_1$ et $x_2$. D est faux car $a$ peut être négatif, par exemple dans $-2(x-1)(x-2)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Ses racines sont $x_1$ et $x_2$, et $a$ est son coefficient dominant. ».`,
    r`**Étape 1 — Développer la forme factorisée.**
On développe
$$(x-2)(x+3)=x^2+3x-2x-6=x^2+x-6.$$
En multipliant par $2$, on obtient
$$2(x-2)(x+3)=2x^2+2x-12.$$

**Étape 2 — Comparer avec $2x^2+mx-12$.**
Les coefficients de $x^2$ et les termes constants coïncident déjà : $2$ et $-12$. La comparaison des coefficients de $x$ donne
$$m=2.$$

**Étape 3 — Vérifier.**
Pour $m=2$, le trinôme $2x^2+2x-12$ a pour discriminant $\Delta=2^2-4 \times 2 \times (-12)=100$, et ses racines sont bien $2$ et $-3$. La valeur $m=2$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-2x+3$, on a $a=2$, $b=-2$ et $c=3$, donc
$$\Delta=(-2)^2-4 \times 2 \times 3=4-24=-20.$$

**Étape 2 — Utiliser la réciproque du théorème.**
Comme $\Delta=-20<0$, le trinôme n'admet aucune racine réelle. Or, si l'on pouvait écrire $2x^2-2x+3=a'(x-u)(x-v)$ avec $u,v$ réels, ce produit s'annulerait en $u$ et en $v$, ce qui donnerait des racines réelles au trinôme.

**Étape 3 — Conclure.**
C'est donc impossible : le trinôme n'est pas factorisable en produit de deux facteurs du premier degré réels. La réponse est non.

> **Conclusion.** La réponse est « non » : le discriminant de $2x^2-2x+3$ vaut $-20<0$, donc ce trinôme n'a aucune racine réelle et n'est pas factorisable dans $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A.**
A : $3(x-2)(x+5)$ est de la forme $a(x-r_1)(x-r_2)$ avec $a=3$, $r_1=2$ et $r_2=-5$. Ses racines sont bien $2$ et $-5$. A convient.

**Étape 2 — Réfuter B et vérifier C.**
B : $(x-2)(x-5)$ a pour racines $2$ et $5$, et non $-5$. B ne convient pas. C : $-(x-2)(x+5)$ est de la forme $a(x-r_1)(x-r_2)$ avec $a=-1$, $r_1=2$ et $r_2=-5$. Les racines sont bien $2$ et $-5$. C convient.

**Étape 3 — Vérifier D.**
D : on factorise $2x-4=2(x-2)$, donc
$$(2x-4)(x+5)=2(x-2)(x+5).$$
C'est un trinôme de coefficient dominant $2$ dont les racines sont $2$ et $-5$. D convient. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $3(x-2)(x+5)$ », la proposition C : « $-(x-2)(x+5)$ » et la proposition D : « $(2x-4)(x+5)$ ».`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
On a
$$f(1)=a(1-2)(1+5)=a \times (-1) \times 6=-6a.$$

**Étape 2 — Utiliser la valeur donnée.**
L'énoncé indique $f(1)=36$, donc
$$-6a=36,\qquad\text{d'où}\qquad a=\dfrac{36}{-6}=-6.$$

**Étape 3 — Vérifier.**
Pour $a=-6$, on a $f(x)=-6(x-2)(x+5)$. En $x=1$, on obtient $-6 \times (-1) \times 6=36$. Le coefficient dominant est bien $-6$, non nul, et les racines restent $2$ et $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-6}$.`,
  ],
  "1re-second-degre-p3-s1": [
    r`**Étape 1 — Écrire la somme des racines.**
Pour $ax^2+bx+c=0$ avec $a \ne 0$ et $\Delta \ge 0$, les racines sont $x_1=\dfrac{-b-\sqrt{\Delta}}{2a}$ et $x_2=\dfrac{-b+\sqrt{\Delta}}{2a}$. En les additionnant, les termes en $\sqrt{\Delta}$ s'annulent :
$$S=x_1+x_2=\dfrac{-2b}{2a}=-\dfrac{b}{a}.$$

**Étape 2 — Écrire le produit des racines.**
En utilisant une identité remarquable,
$$P=x_1x_2=\dfrac{(-b)^2-(\sqrt{\Delta})^2}{4a^2}=\dfrac{b^2-(b^2-4ac)}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac{c}{a}.$$

**Étape 3 — Éliminer les distracteurs.**
B oublie le signe moins de $S$. C donne un signe faux pour $P$. D échange les rôles de $b$ et $c$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $S=-\dfrac{b}{a}$ et $P=\dfrac{c}{a}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Pour $x^2-7x+10=0$, on a $a=1$, $b=-7$ et $c=10$. Le discriminant vaut $\Delta=(-7)^2-4 \times 1 \times 10=49-40=9>0$, donc les racines sont bien réelles.

**Étape 2 — Appliquer la formule de la somme.**
$$S=x_1+x_2=-\dfrac{b}{a}=-\dfrac{-7}{1}=7.$$

**Étape 3 — Vérifier avec les racines.**
Le trinôme se factorise en $(x-2)(x-5)$, donc les racines sont $2$ et $5$. Leur somme vaut $2+5=7$, ce qui confirme le résultat.

> **Conclusion.** La somme des racines vaut $\boxed{7}$.`,
    r`**Étape 1 — Traiter le cas de deux racines distinctes.**
Lorsque $\Delta>0$, le trinôme admet deux racines distinctes et la démonstration des formules de Viète s'applique directement : $S=-\dfrac{b}{a}$ et $P=\dfrac{c}{a}$.

**Étape 2 — Traiter le cas de la racine double.**
Lorsque $\Delta=0$, l'unique racine est $x_0=-\dfrac{b}{2a}$, comptée deux fois comme racine double. La somme vaut alors
$$x_0+x_0=2x_0=-\dfrac{b}{a},$$
et le produit vaut $x_0^2=\dfrac{b^2}{4a^2}$. Comme $\Delta=0$ donne $b^2=4ac$, on obtient $x_0^2=\dfrac{4ac}{4a^2}=\dfrac{c}{a}$.

**Étape 3 — Conclure.**
Les formules restent donc valables pour une racine double. La réponse est oui.

> **Conclusion.** La réponse est « oui » : les formules $S=-\dfrac{b}{a}$ et $P=\dfrac{c}{a}$ restent vraies lorsque la racine est double.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2+3x-5=0$, on a $a=2$, $b=3$ et $c=-5$. Son discriminant vaut $\Delta=3^2-4 \times 2 \times (-5)=9+40=49>0$, donc il admet deux racines réelles distinctes.

**Étape 2 — Calculer $S$ et $P$.**
D'après les formules de Viète,
$$S=-\dfrac{b}{a}=-\dfrac{3}{2},\qquad P=\dfrac{c}{a}=\dfrac{-5}{2}=-\dfrac{5}{2}.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $S=+\dfrac{3}{2}$, signe incorrect. C donne $P=+\dfrac{5}{2}$, signe incorrect. D échange $S$ et $P$ et omet leurs valeurs. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $S=-\dfrac{3}{2}$ et $P=-\dfrac{5}{2}$ ».`,
    r`**Étape 1 — Utiliser la somme des racines.**
Pour le trinôme unitaire $x^2+bx+c$, on a $a=1$. La somme de ses racines vérifie
$$S=x_1+x_2=-\dfrac{b}{a}=-b.$$
Ici les racines sont $2$ et $5$, donc $S=2+5=7$.

**Étape 2 — Résoudre en $b$.**
On a $-b=7$, donc
$$b=-7.$$

**Étape 3 — Vérifier le produit.**
Le produit vaut $P=2 \times 5=10$, ce qui donne $c=P=10$. Le trinôme est donc $x^2-7x+10$, dont le coefficient de $x$ est bien $-7$.

> **Conclusion.** La valeur cherchée est $\boxed{-7}$.`,
    r`**Étape 1 — Calculer la somme et le produit des racines.**
Les racines sont $-1$ et $4$. Leur somme vaut $S=-1+4=3$ et leur produit vaut $P=(-1) \times 4=-4$.

**Étape 2 — Construire le trinôme unitaire.**
Un trinôme unitaire ayant pour racines $x_1$ et $x_2$ s'écrit $x^2-Sx+P$. On obtient donc
$$x^2-3x-4.$$
On vérifie : $(x+1)(x-4)=x^2-4x+x-4=x^2-3x-4$.

**Étape 3 — Éliminer les distracteurs.**
A développe $(x-1)(x+4)$, de racines $1$ et $-4$. B a pour discriminant $9-16=-7<0$, donc aucune racine réelle. D a pour produit $4$ au lieu de $-4$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x^2-3x-4$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $3x^2-12x+6=0$, on a $a=3$, $b=-12$ et $c=6$. Le discriminant vaut $\Delta=(-12)^2-4 \times 3 \times 6=144-72=72>0$, donc les racines sont réelles.

**Étape 2 — Appliquer la formule du produit.**
$$P=x_1x_2=\dfrac{c}{a}=\dfrac{6}{3}=2.$$

**Étape 3 — Vérifier par le calcul des racines.**
Les racines sont $\dfrac{12-\sqrt{72}}{6}=2-\sqrt{2}$ et $\dfrac{12+\sqrt{72}}{6}=2+\sqrt{2}$. Leur produit vaut $(2-\sqrt{2})(2+\sqrt{2})=4-2=2$, ce qui confirme le résultat.

> **Conclusion.** Le produit des racines vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x^2+5x+6=0$, on a $a=1$, $b=5$ et $c=6$. Le discriminant vaut $\Delta=5^2-4 \times 1 \times 6=25-24=1>0$.

**Étape 2 — Appliquer la formule de la somme.**
D'après les formules de Viète,
$$S=-\dfrac{b}{a}=-\dfrac{5}{1}=-5.$$

**Étape 3 — Vérifier avec les racines.**
Le trinôme se factorise en $(x+2)(x+3)$, donc les racines sont $-2$ et $-3$. Leur somme vaut $-2+(-3)=-5$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $x^2+5x+6=0$, la somme des racines vaut $-\dfrac{b}{a}=-5$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $2x^2-6x+4=0$, on a $a=2$, $b=-6$ et $c=4$. Donc
$$S=-\dfrac{b}{a}=-\dfrac{-6}{2}=3,\qquad P=\dfrac{c}{a}=\dfrac{4}{2}=2.$$
A et B sont vraies.

**Étape 2 — Vérifier C.**
Les nombres $1$ et $2$ ont pour somme $3$ et pour produit $2$. Ils sont donc racines du trinôme $2(x-1)(x-2)=2x^2-6x+4$. On peut aussi calculer directement : $2 \times 1^2-6 \times 1+4=0$ et $2 \times 2^2-6 \times 2+4=0$. C est vraie.

**Étape 3 — Réfuter D.**
Le discriminant vaut $\Delta=(-6)^2-4 \times 2 \times 4=36-32=4>0$, il est strictement positif et non négatif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « La somme des racines vaut $3$. », la proposition B : « Le produit des racines vaut $2$. » et la proposition C : « Les racines sont $1$ et $2$. ».`,
    r`**Étape 1 — Calculer $S$ et $P$.**
Pour $x^2-5x+6=0$, on a $a=1$, $b=-5$ et $c=6$, donc
$$S=x_1+x_2=-\dfrac{-5}{1}=5,\qquad P=x_1x_2=\dfrac{6}{1}=6.$$

**Étape 2 — Exprimer la somme des carrés.**
Pour tous réels $x_1$ et $x_2$,
$$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=S^2-2P.$$

**Étape 3 — Calculer et vérifier.**
On obtient $x_1^2+x_2^2=5^2-2 \times 6=25-12=13$. Les racines sont $2$ et $3$, et $2^2+3^2=4+9=13$.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Identifier $S$ et $P$.**
Pour $x^2-4x+1=0$, on a $a=1$, $b=-4$ et $c=1$, donc
$$S=x_1+x_2=4,\qquad P=x_1x_2=1.$$
Comme $P \ne 0$, les racines sont non nulles et les inverses sont bien définis.

**Étape 2 — Mettre les inverses au même dénominateur.**
$$\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{x_2+x_1}{x_1x_2}=\dfrac{S}{P}.$$

**Étape 3 — Calculer et éliminer les distracteurs.**
On obtient $\dfrac{S}{P}=\dfrac{4}{1}=4$. A donne l'inverse, B le signe opposé, C confond avec $P$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Écrire la somme des racines.**
Pour l'équation $x^2+mx+12=0$, on a $a=1$ et $b=m$. La somme des deux racines vaut donc
$$S=-\dfrac{b}{a}=-m.$$

**Étape 2 — Utiliser la somme donnée.**
L'énoncé indique que cette somme vaut $-7$. On a donc
$$-m=-7,\qquad\text{d'où}\qquad m=7.$$

**Étape 3 — Vérifier.**
Pour $m=7$, l'équation devient $x^2+7x+12=0$. Son discriminant vaut $49-48=1>0$ et ses racines sont $-3$ et $-4$, dont la somme est bien $-7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Calculer $S$ et $P$.**
Pour $2x^2-5x+1=0$, on a $a=2$, $b=-5$ et $c=1$. Ainsi
$$S=x_1+x_2=-\dfrac{-5}{2}=\dfrac{5}{2},\qquad P=x_1x_2=\dfrac{1}{2}.$$

**Étape 2 — Exprimer la somme des inverses.**
Puisque $P \ne 0$,
$$\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{x_2+x_1}{x_1x_2}=\dfrac{S}{P}.$$

**Étape 3 — Calculer et conclure.**
On obtient
$$\dfrac{S}{P}=\dfrac{5/2}{1/2}=5.$$
La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $2x^2-5x+1=0$, on a $\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{S}{P}=5$.`,
    r`**Étape 1 — Vérifier A.**
A : les racines $2$ et $-3$ ont pour somme $S=2+(-3)=-1$ et pour produit $P=2 \times (-3)=-6$. Le trinôme unitaire correspondant est $x^2-Sx+P=x^2+x-6$. A convient.

**Étape 2 — Réfuter B et vérifier C.**
B : $x^2-x-6$ a pour somme de racines $-(-1)=1$, ce qui ne correspond pas à $2+(-3)=-1$. B ne convient pas. C : en divisant par $2$, $2x^2+2x-12=0$ équivaut à $x^2+x-6=0$, dont les racines sont $2$ et $-3$. C convient.

**Étape 3 — Réfuter D.**
D : $x^2+x+6=0$ a pour discriminant $\Delta=1^2-4 \times 1 \times 6=1-24=-23<0$ : aucune racine réelle. D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+x-6=0$ » et la proposition C : « $2x^2+2x-12=0$ ».`,
    r`**Étape 1 — Utiliser le produit des racines.**
L'équation $x^2-(m+1)x+6=0$ a pour coefficient $a=1$ et pour terme constant $c=6$. Le produit de ses racines vaut donc
$$P=\dfrac{c}{a}=6.$$
Si l'une des racines vaut $2$, l'autre vaut $\dfrac{6}{2}=3$.

**Étape 2 — Utiliser la somme des racines.**
Les deux racines sont $2$ et $3$, de somme $S=2+3=5$. Or, pour cette équation,
$$S=-\dfrac{b}{a}=-\dfrac{-(m+1)}{1}=m+1.$$

**Étape 3 — Résoudre et vérifier.**
On a $m+1=5$, donc $m=4$. Pour $m=4$, l'équation devient $x^2-5x+6=0$, de racines $2$ et $3$. La valeur $m=4$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer $x_1^2+x_2^2$ avec $S$ et $P$.**
On sait que $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=S^2-2P$. Or, pour $ax^2+bx+c=0$,
$$S=-\dfrac{b}{a},\qquad P=\dfrac{c}{a}.$$

**Étape 2 — Remplacer.**
Donc
$$x_1^2+x_2^2=\left(-\dfrac{b}{a}\right)^2-2 \times \dfrac{c}{a}=\dfrac{b^2}{a^2}-\dfrac{2c}{a}=\dfrac{b^2-2ac}{a^2}.$$

**Étape 3 — Éliminer les distracteurs.**
B omet le carré au dénominateur. C utilise $+2ac$ au lieu de $-2ac$. D écrit $b^2-4ac$, qui est l'expression du discriminant et non celle de la somme des carrés. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{b^2-2ac}{a^2}$ ».`,
    r`**Étape 1 — Calculer $S$ et $P$.**
Pour $2x^2+8x+3=0$, on a $a=2$, $b=8$ et $c=3$. Donc
$$S=x_1+x_2=-\dfrac{8}{2}=-4,\qquad P=x_1x_2=\dfrac{3}{2}.$$
Le discriminant vaut $\Delta=8^2-4 \times 2 \times 3=64-24=40>0$, donc les racines sont réelles.

**Étape 2 — Utiliser l'identité $x_1^2+x_2^2=S^2-2P$.**
On obtient
$$x_1^2+x_2^2=S^2-2P=(-4)^2-2 \times \dfrac{3}{2}=16-3=13.$$

**Étape 3 — Vérifier par l'expression générale.**
Avec la formule $\dfrac{b^2-2ac}{a^2}$, on retrouve
$$\dfrac{8^2-2 \times 2 \times 3}{2^2}=\dfrac{64-12}{4}=\dfrac{52}{4}=13.$$

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Identifier la racine double.**
Pour $x^2-10x+25=0$, on a $a=1$, $b=-10$ et $c=25$. Le discriminant vaut $\Delta=(-10)^2-4 \times 1 \times 25=100-100=0$, donc l'équation admet la racine double $x_0=5$.

**Étape 2 — Appliquer la formule de la somme.**
On calcule
$$S=-\dfrac{b}{a}=-\dfrac{-10}{1}=10.$$

**Étape 3 — Interpréter avec la racine double.**
La racine double est comptée deux fois : $5+5=10$. La formule donne bien $S=10$, en cohérence avec le cas de la racine double. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $x^2-10x+25=0$, on a $S=-\dfrac{b}{a}=10$, ce qui correspond à $5+5$.`,
    r`**Étape 1 — Vérifier A et réfuter B.**
A : c'est la formule de la somme des racines, valable lorsque $\Delta \ge 0$. A est vraie. B : le produit des racines vaut $x_1x_2=\dfrac{c}{a}$, et non $-\dfrac{c}{a}$. B est fausse.

**Étape 2 — Vérifier C.**
C : si $x_1$ et $x_2$ sont deux réels de somme $S$ et de produit $P$, alors
$$(t-x_1)(t-x_2)=t^2-(x_1+x_2)t+x_1x_2=t^2-St+P.$$
Un réel $t$ annule ce produit si et seulement si $t=x_1$ ou $t=x_2$. Donc $x_1$ et $x_2$ sont les solutions de $t^2-St+P=0$. C est vraie.

**Étape 3 — Vérifier D.**
D : pour $x^2-4x+3=0$, on a $a=1$, $b=-4$ et $c=3$, donc $S=-\dfrac{-4}{1}=4$ et $P=\dfrac{3}{1}=3$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $x_1+x_2=-\dfrac{b}{a}$ », la proposition C : « Si $S=x_1+x_2$ et $P=x_1x_2$, alors $x_1$ et $x_2$ sont les solutions de $t^2-St+P=0$. » et la proposition D : « Pour $x^2-4x+3=0$, on a $S=4$ et $P=3$. ».`,
    r`**Étape 1 — Exprimer $x_1^2+x_2^2$ en fonction de $m$.**
Pour $x^2+mx+2=0$, on a $a=1$, $b=m$ et $c=2$. Donc
$$S=x_1+x_2=-m,\qquad P=x_1x_2=2.$$
Ainsi
$$x_1^2+x_2^2=S^2-2P=(-m)^2-2 \times 2=m^2-4.$$

**Étape 2 — Résoudre l'équation en $m$.**
L'énoncé impose $x_1^2+x_2^2=5$, donc
$$m^2-4=5,\qquad m^2=9,\qquad m=3 \text{ ou } m=-3.$$

**Étape 3 — Vérifier les conditions et choisir la valeur positive.**
Pour $m=3$, le discriminant vaut $\Delta=3^2-4 \times 1 \times 2=9-8=1>0$ : l'équation admet bien deux racines réelles distinctes. Il en est de même pour $m=-3$. La valeur positive demandée est donc $3$.

> **Conclusion.** La valeur positive cherchée est $\boxed{3}$.`,
  ],
  "1re-second-degre-p3-s2": [
    r`**Étape 1 — Calculer $f(1)$.**
Pour $f(x)=ax^2+bx+c$, on a
$$f(1)=a \times 1^2+b \times 1+c=a+b+c.$$
Si $a+b+c=0$, alors $f(1)=0$ : le réel $1$ est donc une racine évidente du trinôme.

**Étape 2 — Trouver l'autre racine.**
Notons $x_2$ l'autre racine. D'après la formule du produit des racines, $1 \times x_2=\dfrac{c}{a}$, donc
$$x_2=\dfrac{c}{a}.$$
La somme des racines vaut alors $1+\dfrac{c}{a}=\dfrac{a+c}{a}=-\dfrac{b}{a}$, ce qui est cohérent.

**Étape 3 — Éliminer les distracteurs.**
B et D proposent $-1$, qui correspond à la condition $a-b+c=0$. C donne le signe opposé pour la seconde racine. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ et $\dfrac{c}{a}$ ».`,
    r`**Étape 1 — Vérifier la racine évidente.**
Pour $f(x)=2x^2+4x-6$, on a $a=2$, $b=4$ et $c=-6$. La somme $a+b+c=2+4-6=0$, donc $f(1)=0$ : le nombre $1$ est bien racine.

**Étape 2 — Calculer l'autre racine.**
L'autre racine $x_2$ vérifie $1 \times x_2=\dfrac{c}{a}$, d'après la formule du produit des racines. Ainsi
$$x_2=\dfrac{-6}{2}=-3.$$

**Étape 3 — Vérifier.**
On peut factoriser $2x^2+4x-6=2(x-1)(x+3)$. En développant, on retrouve $2x^2+4x-6$. L'autre racine est bien $-3$.

> **Conclusion.** L'autre racine est $\boxed{-3}$.`,
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
Pour $f(x)=5x^2-8x+3$, on a $a=5$, $b=-8$ et $c=3$. La condition $a+b+c=0$ se teste en calculant directement la somme des trois coefficients.

**Étape 2 — Calculer la somme.**
$$a+b+c=5+(-8)+3=5-8+3=0.$$

**Étape 3 — Interpréter.**
On a donc $f(1)=0$, ce qui signifie que $1$ est une racine évidente. L'autre racine vaut $\dfrac{c}{a}=\dfrac{3}{5}$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $f(x)=5x^2-8x+3$, on a $a+b+c=5-8+3=0$, donc $1$ est racine.`,
    r`**Étape 1 — Tester la condition $a+b+c=0$.**
Pour $3x^2+2x-5$, on a $a=3$, $b=2$ et $c=-5$. On calcule
$$a+b+c=3+2-5=0.$$

**Étape 2 — Conclure sur la racine évidente.**
La condition $a+b+c=0$ équivaut à $f(1)=0$. Donc $1$ est une racine évidente du trinôme.

**Étape 3 — Éliminer les distracteurs.**
A propose $-1$, qui serait racine si $a-b+c=0$. C propose $0$, racine seulement si $c=0$. D propose $\dfrac{5}{3}$, qui n'est pas racine ici. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier la racine évidente.**
Pour $f(x)=x^2-7x+6$, on a $a=1$, $b=-7$ et $c=6$. On a $a+b+c=1-7+6=0$, donc $1$ est bien racine évidente.

**Étape 2 — Calculer l'autre racine.**
Le produit des deux racines vaut $\dfrac{c}{a}=\dfrac{6}{1}=6$. Comme l'une des racines vaut $1$, l'autre racine vérifie
$$1 \times x_2=6,\qquad\text{donc}\qquad x_2=6.$$

**Étape 3 — Vérifier.**
Le trinôme se factorise en $(x-1)(x-6)=x^2-7x+6$. Ses racines sont bien $1$ et $6$, et la somme $1+6=7=-\dfrac{-7}{1}$ est cohérente.

> **Conclusion.** L'autre racine est $\boxed{6}$.`,
    r`**Étape 1 — Calculer $f(-1)$.**
Pour $f(x)=ax^2+bx+c$, on a
$$f(-1)=a \times (-1)^2+b \times (-1)+c=a-b+c.$$
Si $a-b+c=0$, alors $f(-1)=0$ : le réel $-1$ est une racine évidente.

**Étape 2 — Trouver l'autre racine.**
Notons $x_2$ l'autre racine. Le produit des racines vaut $\dfrac{c}{a}$, donc
$$(-1) \times x_2=\dfrac{c}{a},\qquad\text{d'où}\qquad x_2=-\dfrac{c}{a}.$$
On vérifie que la somme $-1-\dfrac{c}{a}=\dfrac{-a-c}{a}=-\dfrac{b}{a}$.

**Étape 3 — Éliminer les distracteurs.**
A et D proposent $1$, qui correspond à $a+b+c=0$. B donne le mauvais signe pour la seconde racine. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ et $-\dfrac{c}{a}$ ».`,
    r`**Étape 1 — Vérifier la racine évidente.**
Pour $f(x)=4x^2-3x-7$, on a $a=4$, $b=-3$ et $c=-7$. On calcule
$$a-b+c=4-(-3)+(-7)=4+3-7=0.$$
Donc $f(-1)=0$ et $-1$ est racine.

**Étape 2 — Calculer l'autre racine.**
Le produit des racines vaut $\dfrac{c}{a}=\dfrac{-7}{4}$. Comme l'une des racines est $-1$,
$$(-1) \times x_2=-\dfrac{7}{4},\qquad\text{donc}\qquad x_2=\dfrac{7}{4}=1{,}75.$$

**Étape 3 — Vérifier.**
La factorisation est $4(x+1)\left(x-\dfrac{7}{4}\right)=(x+1)(4x-7)=4x^2-3x-7$. L'autre racine est bien $1{,}75$.

> **Conclusion.** L'autre racine est $\boxed{1.75}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=2x^2+5x+3$, on a $a=2$, $b=5$ et $c=3$. La condition $a-b+c=0$ se teste en calculant $a-b+c$.

**Étape 2 — Calculer.**
$$a-b+c=2-5+3=2-5+3=0.$$

**Étape 3 — Interpréter.**
On a $f(-1)=a-b+c=0$, donc $-1$ est une racine évidente. L'autre racine vaut $-\dfrac{c}{a}=-\dfrac{3}{2}$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $f(x)=2x^2+5x+3$, on a $a-b+c=2-5+3=0$, donc $-1$ est racine.`,
    r`**Étape 1 — Tester A.**
Pour $f(x)=x^2-3x+2$, on a $a+b+c=1-3+2=0$, donc $1$ est racine. On peut aussi écrire $x^2-3x+2=(x-1)(x-2)$. A convient.

**Étape 2 — Tester B et C.**
Pour $g(x)=2x^2+x-3$, on a $2+1-3=0$, donc $1$ est racine. B convient. Pour $h(x)=x^2+x-2$, on a $1+1-2=0$, donc $1$ est racine. C convient.

**Étape 3 — Tester D.**
Pour $k(x)=x^2-2x+3$, on a $1-2+3=2 \ne 0$, donc $k(1) \ne 0$ : $1$ n'est pas racine. D ne convient pas. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2-3x+2$ », la proposition B : « $2x^2+x-3$ » et la proposition C : « $x^2+x-2$ ».`,
    r`**Étape 1 — Vérifier la racine évidente.**
Pour $f(x)=5x^2-7x+2$, on a $a=5$, $b=-7$ et $c=2$. On calcule $a+b+c=5-7+2=0$, donc $1$ est racine.

**Étape 2 — Calculer l'autre racine.**
Le produit des racines vaut $\dfrac{c}{a}=\dfrac{2}{5}$. Comme l'une des racines vaut $1$,
$$1 \times x_2=\dfrac{2}{5},\qquad\text{donc}\qquad x_2=\dfrac{2}{5}=0{,}4.$$

**Étape 3 — Vérifier.**
On a $5x^2-7x+2=(x-1)(5x-2)$. En développant, on retrouve $5x^2-2x-5x+2=5x^2-7x+2$. L'autre racine est bien $0{,}4$.

> **Conclusion.** L'autre racine est $\boxed{0.4}$.`,
    r`**Étape 1 — Trouver une racine évidente.**
Pour $3x^2-7x+2$, on a $a=3$, $b=-7$ et $c=2$. On a $a+b+c=3-7+2=-2 \ne 0$, mais $a-b+c=3-(-7)+2=12 \ne 0$. En revanche, en testant $2$ : $3 \times 2^2-7 \times 2+2=12-14+2=0$. Donc $2$ est racine. L'autre racine vaut $\dfrac{c}{a} \div 2=\dfrac{2}{3 \times 2}=\dfrac{1}{3}$.

**Étape 2 — Écrire la forme factorisée.**
Avec $a=3$, $x_1=\dfrac{1}{3}$ et $x_2=2$,
$$3x^2-7x+2=3\left(x-\dfrac{1}{3}\right)(x-2)=(3x-1)(x-2).$$

**Étape 3 — Éliminer les distracteurs.**
A développe $(3x+1)(x-2)=3x^2-5x-2$. B développe $3(x-1)(x-2)=3x^2-9x+6$. C développe $(3x-2)(x+1)=3x^2+x-2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(3x-1)(x-2)$ ».`,
    r`**Étape 1 — Trouver l'autre racine.**
Pour $2x^2-5x+3$, on a $a=2$, $b=-5$ et $c=3$. On a $a+b+c=2-5+3=0$, donc $1$ est racine évidente. L'autre racine vaut
$$x_2=\dfrac{c}{a}=\dfrac{3}{2}=1{,}5.$$

**Étape 2 — Comparer les deux racines.**
Les racines sont $1$ et $\dfrac{3}{2}$. On a $\dfrac{3}{2}=1{,}5>1$, donc la plus grande racine est $\dfrac{3}{2}$.

**Étape 3 — Vérifier.**
On a $2x^2-5x+3=(x-1)(2x-3)$. En développant, on retrouve $2x^2-3x-2x+3=2x^2-5x+3$. La plus grande racine est bien $1{,}5$.

> **Conclusion.** La plus grande racine est $\boxed{1.5}$.`,
    r`**Étape 1 — Calculer $f(1)$.**
Pour $f(x)=x^2-4x+3$, on a $a=1$, $b=-4$ et $c=3$. En remplaçant $x$ par $1$,
$$f(1)=1^2-4 \times 1+3=1-4+3=0.$$

**Étape 2 — Interpréter.**
On peut aussi calculer $a+b+c=1-4+3=0$. Cette condition équivaut à $f(1)=0$, donc $1$ est bien une racine du trinôme.

**Étape 3 — Conclure et vérifier l'autre racine.**
L'autre racine vaut $\dfrac{c}{a}=3$, et $x^2-4x+3=(x-1)(x-3)$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $x^2-4x+3$, on a $a+b+c=0$, donc $1$ est racine.`,
    r`**Étape 1 — Vérifier A.**
A : pour $f(x)=x^2-3x-4$, on calcule $f(-1)=(-1)^2-3 \times (-1)-4=1+3-4=0$. Donc $-1$ est racine. A convient.

**Étape 2 — Vérifier B.**
B : pour $g(x)=2x^2+5x+3$, on a $a-b+c=2-5+3=0$. Donc $g(-1)=0$ et $-1$ est racine. B convient.

**Étape 3 — Réfuter C et D.**
C : pour $h(x)=x^2+2x-3$, on a $h(-1)=1-2-3=-4 \ne 0$, donc $-1$ n'est pas racine ; c'est $1$ qui est racine car $1+2-3=0$. D : pour $k(x)=x^2-2x+3$, on a $k(-1)=1+2+3=6 \ne 0$, donc $-1$ n'est pas racine. Les bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2-3x-4$ » et la proposition B : « $2x^2+5x+3$ ».`,
    r`**Étape 1 — Utiliser $a+b+c=0$.**
Pour $f(x)=2x^2+bx+c$, on a $a=2$, donc $a+b+c=2+b+c$. L'existence de la racine évidente $1$ donne $2+b+c=0$. On peut aussi utiliser directement le produit des racines.

**Étape 2 — Calculer le produit des racines.**
Les racines sont $1$ et $2$. Leur produit vaut $1 \times 2=2$. D'après la formule de Viète, ce produit est aussi égal à $\dfrac{c}{a}=\dfrac{c}{2}$.

**Étape 3 — Résoudre et vérifier.**
On a donc $\dfrac{c}{2}=2$, d'où $c=4$. La somme des racines vaut $1+2=3=-\dfrac{b}{2}$, donc $b=-6$. Le trinôme est $2x^2-6x+4=2(x-1)(x-2)$, ce qui confirme $c=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire la condition de racine évidente.**
Pour $f(x)=2x^2+mx-3$, on a $a=2$, $b=m$ et $c=-3$. Le réel $1$ est racine si et seulement si $a+b+c=0$, c'est-à-dire
$$2+m-3=0.$$

**Étape 2 — Résoudre.**
On obtient $m-1=0$, donc
$$m=1.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $m=1$, le trinôme est $2x^2+x-3$. On a $f(1)=2+1-3=0$, donc $1$ est racine ; l'autre racine vaut $-\dfrac{3}{2}$. Les valeurs $-1$, $5$ et $0$ ne donnent pas $f(1)=0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m=1$ ».`,
    r`**Étape 1 — Traduire la condition.**
Pour $f(x)=x^2+(m-1)x+3$, on a $a=1$, $b=m-1$ et $c=3$. Le réel $-1$ est racine si et seulement si $a-b+c=0$, c'est-à-dire
$$1-(m-1)+3=0.$$

**Étape 2 — Résoudre l'équation en $m$.**
On développe :
$$1-m+1+3=0,\qquad 5-m=0,\qquad m=5.$$

**Étape 3 — Vérifier.**
Pour $m=5$, le trinôme devient $x^2+4x+3$. On a $f(-1)=1-4+3=0$, donc $-1$ est racine, et l'autre racine vaut $-\dfrac{c}{a}=-3$. La valeur $m=5$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $f(-1)$.**
Pour $f(x)=ax^2+bx+c$, on a
$$f(-1)=a(-1)^2+b(-1)+c=a-b+c.$$
Si $a-b+c=0$, alors $f(-1)=0$.

**Étape 2 — Conclure sur la racine.**
L'égalité $f(-1)=0$ signifie exactement que $-1$ est une racine du trinôme. L'autre racine se déduit du produit : $(-1)x_2=\dfrac{c}{a}$, donc $x_2=-\dfrac{c}{a}$.

**Étape 3 — Répondre.**
La condition $a-b+c=0$ équivaut donc à la présence de la racine évidente $-1$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $a-b+c=0$ avec $a \ne 0$, alors $f(-1)=0$ et $-1$ est racine de $ax^2+bx+c$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $a+b+c=0$, alors $f(1)=0$, donc $1$ est racine. Le produit des racines vaut $\dfrac{c}{a}$, donc l'autre racine est $\dfrac{c}{a}$. A est vraie. B : si $a-b+c=0$, alors $f(-1)=0$, donc $-1$ est racine. Le produit $(-1)x_2=\dfrac{c}{a}$ donne $x_2=-\dfrac{c}{a}$. B est vraie.

**Étape 2 — Réfuter C.**
C : la condition $a+b+c=0$ donne $f(1)=0$, pas $f(-1)=0$. Par exemple, pour $x^2-3x+2$, on a $a+b+c=0$ et $f(-1)=1+3+2=6 \ne 0$. C est fausse.

**Étape 3 — Vérifier D.**
D : pour $f(x)=2x^2+4x-6$, on a $2+4-6=0$, donc $1$ est racine. L'autre racine vaut $\dfrac{c}{a}=\dfrac{-6}{2}=-3$. Ainsi $f(x)=2(x-1)(x-(-3))=2(x-1)(x+3)$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a+b+c=0$, alors $1$ est racine et l'autre racine vaut $\dfrac{c}{a}$. », la proposition B : « Si $a-b+c=0$, alors $-1$ est racine et l'autre racine vaut $-\dfrac{c}{a}$. » et la proposition D : « Pour $f(x)=2x^2+4x-6$, on a $2+4-6=0$, donc $f(x)=2(x-1)(x+3)$. ».`,
    r`**Étape 1 — Trouver $m$ grâce à la racine $-1$.**
Pour $f(x)=x^2+(m-2)x+3$, on a $a=1$, $b=m-2$ et $c=3$. La condition $f(-1)=0$ s'écrit $a-b+c=0$, soit
$$1-(m-2)+3=0,\qquad 1-m+2+3=0,\qquad 6-m=0.$$
Donc $m=6$.

**Étape 2 — Déterminer l'autre racine.**
Pour $m=6$, l'équation devient $x^2+4x+3=0$. On sait que $-1$ est racine. Le produit des racines vaut $\dfrac{c}{a}=3$. Comme $(-1) \times x_2=3$, on obtient
$$x_2=-3.$$

**Étape 3 — Vérifier.**
On a $x^2+4x+3=(x+1)(x+3)$. Ses racines sont $-1$ et $-3$, et la somme $-1+(-3)=-4=-\dfrac{4}{1}$ est cohérente. L'autre racine est bien $-3$.

> **Conclusion.** L'autre racine est $\boxed{-3}$.`,
  ],
  "1re-second-degre-p3-s3": [
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+x+1$, on a $a=1$, $b=1$ et $c=1$. Son discriminant vaut
$$\Delta=b^2-4ac=1^2-4 \times 1 \times 1=1-4=-3.$$

**Étape 2 — Conclure sur les racines et la factorisation.**
Comme $\Delta=-3<0$, l'équation $x^2+x+1=0$ n'admet aucune racine réelle. Or une écriture $a(x-x_1)(x-x_2)$ s'annule en $x_1$ et en $x_2$ : elle est donc impossible avec $x_1,x_2$ réels. Le trinôme ne se factorise pas dans $\mathbb{R}$.

**Étape 3 — Éliminer les distracteurs.**
B donne un discriminant faux. C contredit le calcul de $\Delta$. D est faux car le coefficient dominant vaut $1$, pas $0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que son discriminant vaut $\Delta=-3<0$. ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x^2+x+1$, on a $a=1$, $b=1$ et $c=1$.

**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=1^2-4 \times 1 \times 1=1-4=-3.$$

**Étape 3 — Interpréter le signe.**
On obtient $\Delta=-3<0$. D'après le théorème de résolution, l'équation $x^2+x+1=0$ n'admet aucune solution réelle. C'est ce signe négatif qui fait de $x^2+x+1$ un contre-exemple de trinôme factorisable dans $\mathbb{R}$.

> **Conclusion.** Le discriminant vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+x+1$, on a $a=1$, $b=1$ et $c=1$, donc
$$\Delta=1^2-4 \times 1 \times 1=-3.$$

**Étape 2 — Interpréter.**
Comme $\Delta<0$, l'équation $x^2+x+1=0$ n'admet aucune solution réelle. Il n'y a donc pas deux racines réelles distinctes ; il n'y en a aucune.

**Étape 3 — Répondre.**
Le trinôme ne s'annule pour aucun réel $x$. La réponse est non.

> **Conclusion.** La réponse est « non » : le trinôme $x^2+x+1$ n'admet aucune racine réelle, car son discriminant vaut $-3<0$.`,
    r`**Étape 1 — Développer la première expression.**
On développe
$$\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}=x^2+2 \times x \times \dfrac{1}{2}+\dfrac{1}{4}+\dfrac{3}{4}=x^2+x+1.$$
La proposition B est donc correcte.

**Étape 2 — Vérifier les autres expressions.**
A : $\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}=x^2+x+\dfrac{1}{4}-\dfrac{3}{4}=x^2+x-\dfrac{1}{2}$, ce qui n'est pas $x^2+x+1$. C : $(x+1)^2+1=x^2+2x+2$. D : $\left(x-\dfrac{1}{2}\right)^2+\dfrac{3}{4}=x^2-x+\dfrac{1}{4}+\dfrac{3}{4}=x^2-x+1$.

**Étape 3 — Conclure.**
Seule l'expression B redonne $x^2+x+1$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$ ».`,
    r`**Étape 1 — Identifier la forme factorisée.**
Le trinôme $3x^2-11x+6$ a pour coefficient dominant $a=3$. Dans l'écriture $a(x-x_1)(x-x_2)$, le réel $k$ placé devant le produit doit donc être égal à $a$.

**Étape 2 — Vérifier avec les racines.**
On a $3 \times \left(\dfrac{2}{3}\right)^2-11 \times \dfrac{2}{3}+6=\dfrac{4}{3}-\dfrac{22}{3}+6=-\dfrac{18}{3}+6=-6+6=0$, donc $\dfrac{2}{3}$ est racine. De même, $3 \times 3^2-11 \times 3+6=27-33+6=0$, donc $3$ est racine.

**Étape 3 — Conclure.**
La factorisation est $3x^2-11x+6=3\left(x-\dfrac{2}{3}\right)(x-3)$. Le coefficient cherché est donc $k=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les racines.**
Pour $2x^2-5x+2$, on a $\Delta=(-5)^2-4 \times 2 \times 2=25-16=9$. Les racines sont
$$x_1=\dfrac{5-3}{4}=\dfrac{1}{2},\qquad x_2=\dfrac{5+3}{4}=2.$$

**Étape 2 — Écrire la factorisation avec le coefficient dominant.**
Le théorème de factorisation donne
$$2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-2).$$

**Étape 3 — Éliminer les distracteurs.**
A oublie le coefficient $2$ : son développement vaut $x^2-\dfrac{5}{2}x+1$. B utilise $x+\dfrac{1}{2}$, ce qui change une racine en $-\dfrac{1}{2}$. D développe $(2x-1)(x+2)=2x^2+3x-2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2\left(x-\dfrac{1}{2}\right)(x-2)$ ».`,
    r`**Étape 1 — Développer le produit.**
On développe
$$\left(x-\dfrac{1}{2}\right)(x-2)=x^2-2x-\dfrac{1}{2}x+\dfrac{1}{2} \times 2=x^2-\dfrac{5}{2}x+1.$$

**Étape 2 — Lire le coefficient de $x$.**
Dans cette expression, le coefficient de $x$ vaut $-\dfrac{5}{2}$, soit $-2{,}5$.

**Étape 3 — Comparer au trinôme initial.**
Le trinôme $2x^2-5x+2$ a pour coefficient de $x$ le nombre $-5$. On constate que $-5=2 \times (-2{,}5)$ : le coefficient $2$ oublié devant le produit divise tous les coefficients par $2$. Le coefficient de $x$ dans le produit seul est donc bien $-2{,}5$.

> **Conclusion.** Le coefficient de $x$ vaut $\boxed{-2.5}$.`,
    r`**Étape 1 — Écrire la forme canonique.**
On complète le carré :
$$x^2+x+1=x^2+x+\dfrac{1}{4}+\dfrac{3}{4}=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}.$$

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, le carré $\left(x+\dfrac{1}{2}\right)^2$ est positif ou nul. En ajoutant $\dfrac{3}{4}>0$, on obtient
$$x^2+x+1 \ge \dfrac{3}{4}>0.$$

**Étape 3 — Conclure.**
Le trinôme est strictement positif pour tout réel $x$. En particulier, il ne s'annule jamais. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$ pour tout réel $x$.`,
    r`**Étape 1 — Étudier A.**
A : pour $x^2+x+1$, le discriminant vaut $\Delta=1^2-4 \times 1 \times 1=-3<0$. Le trinôme n'admet aucune racine réelle et ne peut pas être factorisé dans $\mathbb{R}$. A convient.

**Étape 2 — Étudier B et D.**
B : $x^2-1=(x-1)(x+1)$ est un produit de deux facteurs du premier degré réels. B ne convient pas. D : $x^2-4x+4=(x-2)^2$ est également factorisable dans $\mathbb{R}$. D ne convient pas.

**Étape 3 — Étudier C.**
C : pour $x^2+2x+5$, on a $\Delta=2^2-4 \times 1 \times 5=4-20=-16<0$. Le trinôme n'a aucune racine réelle et n'est pas factorisable dans $\mathbb{R}$. C convient. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+x+1$ » et la proposition C : « $x^2+2x+5$ ».`,
    r`**Étape 1 — Développer le produit sans coefficient.**
On développe
$$(x-1)(x-3)=x^2-3x-x+3=x^2-4x+3.$$

**Étape 2 — Multiplier par $k$.**
On cherche $k$ tel que
$$k(x^2-4x+3)=4x^2-16x+12.$$
En comparant les coefficients de $x^2$, on obtient $k=4$. On vérifie : $4 \times (-4)=-16$ et $4 \times 3=12$.

**Étape 3 — Conclure.**
Le coefficient à placer devant le produit est donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $(x+1)^2=x^2+2x+1$, qui n'est pas $x^2+x+1$. A est fausse. B : le discriminant de $x^2+x+1$ vaut $\Delta=1^2-4=-3<0$, donc le trinôme n'admet aucune racine réelle. B est fausse.

**Étape 2 — Vérifier C.**
C : en développant $\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}$, on obtient $x^2+x+\dfrac{1}{4}-\dfrac{3}{4}=x^2+x-\dfrac{1}{2}$, et non $x^2+x+1$. C est fausse.

**Étape 3 — Vérifier D.**
D : on a $\Delta=-3<0$ et la forme canonique donne
$$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$$
pour tout réel $x$. D est vraie. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\Delta=-3$ et $f(x)>0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2-2x+3$, on a $a=2$, $b=-2$ et $c=3$.

**Étape 2 — Calculer le discriminant.**
$$\Delta=b^2-4ac=(-2)^2-4 \times 2 \times 3=4-24=-20.$$

**Étape 3 — Interpréter.**
On obtient $\Delta=-20<0$. Le trinôme $2x^2-2x+3$ n'admet donc aucune racine réelle : c'est un contre-exemple de trinôme factorisable dans $\mathbb{R}$.

> **Conclusion.** Le discriminant vaut $\boxed{-20}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-2x+3$, on a $a=2$, $b=-2$ et $c=3$, donc
$$\Delta=(-2)^2-4 \times 2 \times 3=4-24=-20.$$

**Étape 2 — Utiliser le théorème de factorisation.**
Une écriture $a(x-x_1)(x-x_2)$ avec $x_1,x_2$ réels s'annule en $x_1$ et en $x_2$ : le trinôme aurait donc au moins une racine réelle. Or $\Delta<0$ interdit toute racine réelle.

**Étape 3 — Conclure.**
Le trinôme ne peut pas s'écrire sous cette forme avec des racines réelles. La réponse est non.

> **Conclusion.** La réponse est « non » : $2x^2-2x+3$ a pour discriminant $-20<0$, donc aucune racine réelle et aucune factorisation dans $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A.**
A : en développant $\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$, on obtient $x^2+x+\dfrac{1}{4}+\dfrac{3}{4}=x^2+x+1$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : $\left(x+\dfrac{1}{2}\right)^2-\dfrac{3}{4}=x^2+x-\dfrac{1}{2}$, ce n'est pas $x^2+x+1$. B est fausse. C : $\left(x+\dfrac{1}{2}\right)^2 \ge 0$, donc en ajoutant $\dfrac{3}{4}$, on obtient $x^2+x+1 \ge \dfrac{3}{4}>0$ pour tout réel $x$. C est vraie.

**Étape 3 — Vérifier D.**
D : pour $x^2+x+1$, on a $a=1$, $b=1$ et $c=1$, donc $\Delta=1^2-4 \times 1 \times 1=-3$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}$ pour tout réel $x$. », la proposition C : « $x^2+x+1>0$ pour tout réel $x$. » et la proposition D : « Le discriminant de $x^2+x+1$ vaut $-3$. ».`,
    r`**Étape 1 — Utiliser le produit des racines.**
Pour le trinôme $2x^2-5x+2$, le produit des racines vaut
$$x_1x_2=\dfrac{c}{a}=\dfrac{2}{2}=1.$$
Ici $x_1=\dfrac{1}{2}$, donc
$$\dfrac{1}{2} \times x_2=1,\qquad\text{d'où}\qquad x_2=2.$$

**Étape 2 — Vérifier par la somme.**
La somme des racines vaut $-\dfrac{b}{a}=-\dfrac{-5}{2}=\dfrac{5}{2}$. Or $\dfrac{1}{2}+2=\dfrac{1}{2}+\dfrac{4}{2}=\dfrac{5}{2}$, ce qui confirme $x_2=2$.

**Étape 3 — Vérifier la factorisation.**
On a $2\left(x-\dfrac{1}{2}\right)(x-2)=(2x-1)(x-2)=2x^2-5x+2$. La seconde racine est bien $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Développer l'expression de l'élève.**
On développe
$$\left(x-\dfrac{1}{2}\right)(x-2)=x^2-2x-\dfrac{1}{2}x+1=x^2-\dfrac{5}{2}x+1.$$
Ce n'est pas le trinôme $2x^2-5x+2$.

**Étape 2 — Identifier l'erreur.**
Les racines $\dfrac{1}{2}$ et $2$ sont correctes, mais le coefficient dominant a été oublié. La factorisation correcte est
$$2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-2)=(2x-1)(x-2).$$

**Étape 3 — Éliminer les distracteurs.**
B et C sont faux car l'écriture sans le $2$ ne donne pas le bon trinôme, même si les racines sont bonnes. D est faux car le trinôme est bien factorisable : son discriminant vaut $9>0$. Seule A décrit correctement l'erreur.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est fausse : il manque le facteur $2$, car le développement donne $x^2-\dfrac{5}{2}x+1$. ».`,
    r`**Étape 1 — Développer la forme factorisée.**
On développe
$$(x-3)(x+2)=x^2+2x-3x-6=x^2-x-6.$$
En multipliant par $a$, on obtient
$$a(x-3)(x+2)=ax^2-ax-6a.$$

**Étape 2 — Utiliser le terme constant.**
Le terme constant de ce trinôme vaut $-6a$. L'énoncé indique qu'il vaut $-30$, donc
$$-6a=-30,\qquad\text{d'où}\qquad a=\dfrac{-30}{-6}=5.$$

**Étape 3 — Vérifier.**
Pour $a=5$, le trinôme est $5x^2-5x-30$, dont le terme constant est bien $-30$. Le coefficient dominant $5$ est non nul.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Comparer les deux membres.**
L'égalité $2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-2)$ est vraie. Si l'on supprime le coefficient $2$ devant le produit, le membre de droite devient $\left(x-\dfrac{1}{2}\right)(x-2)$.

**Étape 2 — Développer sans le coefficient.**
On a
$$\left(x-\dfrac{1}{2}\right)(x-2)=x^2-\dfrac{5}{2}x+1.$$
Or le trinôme de départ est $2x^2-5x+2$. Les deux expressions sont différentes : par exemple, pour $x=0$, la première vaut $1$ et la seconde vaut $2$.

**Étape 3 — Conclure.**
Le coefficient $2$ ne peut pas être supprimé. La réponse est non.

> **Conclusion.** La réponse est « non » : sans le coefficient $2$, le produit $\left(x-\dfrac{1}{2}\right)(x-2)$ vaut $x^2-\dfrac{5}{2}x+1$ et non $2x^2-5x+2$.`,
    r`**Étape 1 — Vérifier A.**
A : pour $x^2+x+1$, on a $\Delta=1^2-4 \times 1 \times 1=-3<0$. Le trinôme n'admet aucune racine réelle. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{1}{4}+\dfrac{3}{4}-\dfrac{1}{4}$ ; plus directement, $\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}=x^2+x+\dfrac{1}{4}+\dfrac{3}{4}=x^2+x+1$, et cette quantité est strictement positive. B est vraie. C : une écriture $(x-x_1)(x-x_2)$ avec $x_1,x_2$ réels s'annule en $x_1$ et $x_2$, donc le trinôme aurait des racines réelles. C'est impossible ici. C est fausse.

**Étape 3 — Vérifier D.**
D : si l'on oublie $a$ dans $a(x-x_1)(x-x_2)$, le coefficient de $x^2$ devient $1$ au lieu de $a$. Par exemple, $2x^2-5x+2=2\left(x-\dfrac{1}{2}\right)(x-2)$ a pour coefficient dominant $2$, alors que le produit seul a pour coefficient dominant $1$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+x+1$ n'admet aucune racine réelle car $\Delta=-3<0$. », la proposition B : « $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$ pour tout réel $x$. » et la proposition D : « Dans $a(x-x_1)(x-x_2)$, oublier le coefficient $a$ peut modifier le coefficient dominant du trinôme. ».`,
    r`**Étape 1 — Calculer le discriminant en fonction de $k$.**
Pour $x^2+kx+1$, on a $a=1$, $b=k$ et $c=1$. Donc
$$\Delta=k^2-4 \times 1 \times 1=k^2-4.$$

**Étape 2 — Traduire l'absence de factorisation.**
Le trinôme ne peut pas être factorisé dans $\mathbb{R}$ si et seulement si $\Delta<0$, c'est-à-dire
$$k^2-4<0 \iff -2<k<2.$$

**Étape 3 — Compter les entiers.**
Parmi les entiers $\{-3,-2,-1,0,1,2,3\}$, ceux qui vérifient $-2<k<2$ sont $-1$, $0$ et $1$. Il y en a donc $3$. Pour $k=-2$ ou $k=2$, on a $\Delta=0$ et le trinôme est factorisable avec une racine double.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{3}$.`,
  ],
  "1re-second-degre-p4-s0": [
    r`**Étape 1 — Factoriser le trinôme.**
Comme $\Delta>0$ et que les racines sont $x_1<x_2$, on peut écrire
$$f(x)=a(x-x_1)(x-x_2).$$

**Étape 2 — Étudier le signe des deux facteurs.**
Pour $x\in]x_1\,;\,x_2[$, on a $x-x_1>0$ et $x-x_2<0$. Le produit $(x-x_1)(x-x_2)$ est donc négatif, et $f(x)$ a le signe opposé à celui de $a$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A décrit le signe de $f$ à l'extérieur des racines. Les propositions C et D sont fausses car le signe dépend de $a$ : avec $a=1$, $f$ est négatif entre les racines, avec $a=-1$, $f$ y est positif. Le raisonnement de D suppose $a>0$ sans le dire. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « a le signe opposé à celui de $a$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=x^2-5x+6$, on lit $a=1$, $b=-5$ et $c=6$.

**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=(-5)^2-4\times1\times6=25-24=1.$$

**Étape 3 — Interpréter.**
Comme $\Delta=1>0$, le trinôme admet deux racines réelles distinctes : $x_1=\frac{5-1}{2}=2$ et $x_2=\frac{5+1}{2}=3$. On vérifie que $f(x)=(x-2)(x-3)=x^2-5x+6$. Le discriminant vaut bien $1$.

> **Conclusion.** On obtient $\Delta=\boxed{1}$.`,
    r`**Étape 1 — Utiliser la forme canonique.**
Pour $f(x)=ax^2+bx+c$ avec $a\ne0$,
$$f(x)=a\left[\left(x+\frac{b}{2a}\right)^2+\frac{-\Delta}{4a^2}\right].$$

**Étape 2 — Étudier le signe du crochet.**
Ici $\Delta<0$, donc $-\Delta>0$ et $\frac{-\Delta}{4a^2}>0$. De plus $\left(x+\frac{b}{2a}\right)^2\ge0$ pour tout réel $x$, donc le crochet est strictement positif pour tout réel $x$. Comme $a>0$, le produit $a\times(\text{crochet})$ est strictement positif pour tout réel $x$.

**Étape 3 — Conclure.**
Le trinôme garde le signe de $a$ et ne s'annule jamais : $f(x)>0$ pour tout réel $x$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=-2x^2+8x-6$, on a $\Delta=8^2-4\times(-2)\times(-6)=64-48=16$. Comme $\Delta>0$, il y a deux racines réelles.

**Étape 2 — Calculer et ordonner les racines.**
$$x_1=\frac{-8-\sqrt{16}}{2\times(-2)}=\frac{-12}{-4}=3,\qquad x_2=\frac{-8+\sqrt{16}}{-4}=\frac{-4}{-4}=1.$$
Les deux racines sont $1$ et $3$, donc la plus grande est $3$.

**Étape 3 — Vérifier.**
On peut factoriser : $-2x^2+8x-6=-2(x-1)(x-3)$. En développant, $-2(x^2-4x+3)=-2x^2+8x-6$. La plus grande racine est bien $3$.

> **Conclusion.** La plus grande racine est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le discriminant et les racines.**
Pour $f(x)=x^2-4x+3$, on a $\Delta=(-4)^2-4\times1\times3=16-12=4>0$, d'où les racines $\frac{4-2}{2}=1$ et $\frac{4+2}{2}=3$. Donc $f(x)=(x-1)(x-3)$.

**Étape 2 — Dresser le signe.**
Comme $a=1>0$, $f(x)$ est du signe de $a$ à l'extérieur des racines, c'est-à-dire positif sur $]-\infty\,;\,1[\cup]3\,;\,+\infty[$, et du signe opposé entre les racines, c'est-à-dire strictement négatif sur $]1\,;\,3[$. La proposition A est donc vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition B décrit l'extérieur des racines, où $f$ est positif : elle est fausse. La proposition C est fausse puisque $f(2)=4-8+3=-1<0$. La proposition D est fausse : un trinôme de discriminant strictement positif change de signe à ses racines et ne peut pas être positif partout. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)<0$ pour tout $x\in]1\,;\,3[$ ».`,
    r`**Étape 1 — Résoudre l'équation associée.**
$x^2+x-6=0$ a pour discriminant $\Delta=1^2-4\times1\times(-6)=1+24=25$, donc deux racines $x_1=\frac{-1-5}{2}=-3$ et $x_2=\frac{-1+5}{2}=2$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=1>0$, le trinôme est positif à l'extérieur des racines : $x^2+x-6>0$ équivaut à $x<-3$ ou $x>2$, soit $S=]-\infty\,;\,-3[\cup]2\,;\,+\infty[$.

**Étape 3 — Identifier $\beta$.**
On lit $\alpha=-3$ et $\beta=2$. La borne demandée est donc $\beta=2$. On vérifie au point $x=0$ : $f(0)=-6<0$, ce qui confirme que $]-3\,;\,2[$ est bien l'intervalle où $f$ est négatif.

> **Conclusion.** On obtient $\beta=\boxed{2}$.`,
    r`**Étape 1 — Factoriser avec une racine double.**
Si $\Delta=0$, le trinôme s'écrit $f(x)=a(x-x_0)^2$, où $x_0=-\frac{b}{2a}$ est l'unique racine.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, on a $(x-x_0)^2\ge0$, avec égalité seulement en $x=x_0$. Donc $f(x)$ a le signe de $a$ pour tout $x\ne x_0$, et $f(x_0)=0$. En particulier, si $a<0$, alors $f(x)\le0$ pour tout réel $x$ : la proposition A est vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse car $(x-x_0)^2$ ne change pas de signe : $f$ s'annule en $x_0$ sans changer de signe. La proposition C est fausse car avec $a<0$, $f(x)\le0$. La proposition D est fausse car $\Delta=0$ signifie justement que le trinôme s'annule en $x_0$, même s'il garde le signe de $a$ partout ailleurs. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « si $a<0$, alors $f(x)\le0$ pour tout réel $x$, avec $f(x_0)=0$ ».`,
    r`**Étape 1 — Remarquer un carré parfait.**
On a $-x^2+6x-9=-(x^2-6x+9)=-(x-3)^2$.

**Étape 2 — Résoudre l'inéquation.**
Pour tout réel $x$, $(x-3)^2\ge0$, donc $-(x-3)^2\le0$. L'inéquation $-(x-3)^2\ge0$ impose donc $(x-3)^2\le0$, ce qui n'est possible que si $(x-3)^2=0$, c'est-à-dire $x=3$.

**Étape 3 — Vérifier par le discriminant.**
On a $\Delta=6^2-4\times(-1)\times(-9)=36-36=0$ et $a=-1<0$ : le trinôme est négatif ou nul partout et s'annule en $x_0=\frac{-6}{-2}=3$. L'unique solution est bien $3$.

> **Conclusion.** L'unique solution est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser.**
Comme $\Delta>0$, on peut écrire $f(x)=a(x-x_1)(x-x_2)$ avec $x_1<x_2$.

**Étape 2 — Étudier le signe entre les racines.**
Pour $x_1<x<x_2$, on a $x-x_1>0$ et $x-x_2<0$. Le produit des deux facteurs est alors négatif, donc $f(x)=a\times(\text{négatif})$ a le signe opposé à celui de $a$.

**Étape 3 — Conclure.**
L'affirmation proposée dit que $f$ est du signe de $a$ entre les racines : c'est le contraire de ce que l'on vient de démontrer. Le trinôme est du signe de $a$ à l'extérieur des racines et du signe opposé à l'intérieur. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : si $\Delta<0$, le trinôme garde le signe de $a$ pour tout réel et ne s'annule jamais. B est vraie : si $\Delta=0$, il y a une racine double $x_0=-\frac{b}{2a}$ et $f(x)=a(x-x_0)^2$ s'annule uniquement en $x_0$.

**Étape 2 — Vérifier la proposition C.**
Si $\Delta>0$, de racines $x_1<x_2$, et $a>0$, le trinôme est du signe de $a$ à l'extérieur des racines et du signe opposé entre les racines. Donc $f(x)<0$ pour tout $x\in]x_1\,;\,x_2[$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $\Delta>0$, de racines $x_1<x_2$, et $a<0$, alors $f$ est du signe opposé à $a$ entre les racines, c'est-à-dire strictement négatif sur $]x_1\,;\,x_2[$, et non positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\Delta<0$, alors $f(x)$ ne s'annule jamais. », la proposition B : « Si $\Delta=0$, alors $f(x)$ s'annule en une seule valeur réelle $x_0$. » et la proposition C : « Si $\Delta>0$, de racines $x_1<x_2$, et $a>0$, alors $f(x)<0$ pour tout $x\in]x_1\,;\,x_2[$ ».`,
    r`**Étape 1 — Résoudre l'équation associée.**
$-2x^2+3x+5=0$ a pour discriminant $\Delta=3^2-4\times(-2)\times5=9+40=49$, donc les racines sont $x_1=\frac{-3-7}{-4}=\frac{5}{2}$ et $x_2=\frac{-3+7}{-4}=-1$.

**Étape 2 — Déterminer le signe.**
Comme $a=-2<0$, le trinôme est positif entre les racines : $-2x^2+3x+5>0$ équivaut à $-1<x<\frac{5}{2}$.

**Étape 3 — Trouver le plus grand entier solution.**
Les entiers relatifs dans $]-1\,;\,\frac52[$ sont $0$, $1$ et $2$. Le plus grand est $2$. On vérifie que $f(2)=-8+6+5=3>0$.

> **Conclusion.** Le plus grand entier solution est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-2x+2$, on a $\Delta=(-2)^2-4\times1\times2=4-8=-4<0$.

**Étape 2 — Conclure sur le signe.**
Le coefficient dominant est $a=1>0$. Comme $\Delta<0$, le trinôme garde le signe de $a$ pour tout réel $x$ et ne s'annule jamais : $f(x)>0$ pour tout réel $x$. La proposition C est vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $f$ est toujours strictement positif (par exemple $f(0)=2>0$). Les propositions B et D sont fausses car $f$ ne s'annule en aucun réel : en effet $f(x)=(x-1)^2+1\ge1>0$, donc $x=1$ n'est pas une racine. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)>0$ pour tout réel $x$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$x^2-7x+10=0$ a pour discriminant $\Delta=49-40=9$, donc deux racines $x_1=\frac{7-3}{2}=2$ et $x_2=\frac{7+3}{2}=5$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=1>0$, le trinôme est négatif ou nul entre les racines : $x^2-7x+10\le0$ équivaut à $2\le x\le5$.

**Étape 3 — Compter les entiers.**
Les entiers relatifs dans $[2\,;\,5]$ sont $2$, $3$, $4$ et $5$, donc il y en a $4$. On vérifie que $f(2)=0$, $f(5)=0$ et $f(3)=-2<0$.

> **Conclusion.** Il y a $\boxed{4}$ entiers solutions.`,
    r`**Étape 1 — Utiliser la forme canonique.**
On écrit
$$f(x)=a\left[\left(x+\frac{b}{2a}\right)^2+\frac{-\Delta}{4a^2}\right].$$

**Étape 2 — Étudier le signe du crochet.**
Comme $\Delta<0$, on a $-\Delta>0$, donc $\frac{-\Delta}{4a^2}>0$. Le carré est positif ou nul, donc le crochet est strictement positif pour tout réel $x$. En multipliant par $a<0$, on obtient $f(x)<0$ pour tout réel $x$.

**Étape 3 — Conclure.**
Le trinôme garde le signe de $a$, qui est négatif, et ne s'annule jamais. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $\Delta>0$ et $x_1<x_2$, alors $f(x)=a(x-x_1)(x-x_2)$. Pour $x<x_1$ ou $x>x_2$, les deux facteurs sont de même signe, donc $f$ a le signe de $a$ : A est vraie. Pour $x_1<x<x_2$, les facteurs sont de signes contraires, donc $f$ a le signe opposé à celui de $a$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Par définition, $x_1$ et $x_2$ sont les racines de $f$, donc $f(x_1)=0$ et $f(x_2)=0$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
Comme $f$ est du signe opposé à $a$ sur $]x_1\,;\,x_2[$ et que cet intervalle n'est pas vide (car $x_1<x_2$), $f$ ne garde pas le signe de $a$ sur tout $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)$ a le signe de $a$ sur $]-\infty\,;\,x_1[\cup]x_2\,;\,+\infty[$. », la proposition B : « $f(x)$ a le signe opposé à celui de $a$ sur $]x_1\,;\,x_2[$. » et la proposition C : « $f(x_1)=f(x_2)=0$. ».`,
    r`**Étape 1 — Écrire le discriminant.**
Pour $f_m(x)=x^2-2mx+m+2$, on a $a=1$, $b=-2m$ et $c=m+2$, donc
$$\Delta=(-2m)^2-4\times1\times(m+2)=4m^2-4m-8=4(m^2-m-2)=4(m-2)(m+1).$$

**Étape 2 — Traduire la condition.**
Comme $a=1>0$, le trinôme est strictement positif pour tout réel $x$ si et seulement si $\Delta<0$. Or $4>0$, donc $\Delta<0$ équivaut à $(m-2)(m+1)<0$, c'est-à-dire $-1<m<2$.

**Étape 3 — Calculer la somme des bornes.**
On a $\alpha=-1$ et $\beta=2$, donc $\alpha+\beta=1$. Pour $m=0$ par exemple, $f_0(x)=x^2+2>0$ pour tout réel $x$, ce qui confirme que $0$ convient.

> **Conclusion.** On obtient $\alpha+\beta=\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-2(m+1)x+m^2+1$, on a
$$\Delta=4(m+1)^2-4(m^2+1)=4(m^2+2m+1-m^2-1)=8m.$$

**Étape 2 — Traduire la condition.**
Le coefficient dominant est $a=1>0$. Le trinôme est strictement positif pour tout réel $x$ si et seulement si $\Delta<0$, c'est-à-dire $8m<0$, soit $m<0$. La proposition D est exacte.

**Étape 3 — Écarter les autres propositions.**
Pour $m=0$, $f(x)=(x-1)^2$ s'annule en $x=1$ : il n'est pas strictement positif partout, donc B et C sont fausses. Pour $m=1$, $\Delta=8>0$ et $f$ prend des valeurs négatives entre ses racines : A est fausse. La condition est bien $m<0$.

> **Conclusion.** La bonne réponse est la proposition D : « $m<0$ ».`,
    r`**Étape 1 — Résoudre l'équation associée.**
$-2x^2+4x+6=0$ a pour discriminant $\Delta=4^2-4\times(-2)\times6=16+48=64$, d'où les racines
$$x_1=\frac{-4-8}{-4}=3,\qquad x_2=\frac{-4+8}{-4}=-1.$$

**Étape 2 — Déterminer l'intervalle solution.**
Comme $a=-2<0$, le trinôme est positif entre les racines : $f(x)>0$ équivaut à $-1<x<3$. L'intervalle solution est donc $]-1\,;\,3[$.

**Étape 3 — Calculer la longueur.**
On a $\alpha=-1$ et $\beta=3$, donc $\beta-\alpha=3-(-1)=4$. On vérifie que $f(1)=-2+4+6=8>0$, ce qui est cohérent avec le fait que $1$ appartient à l'intervalle solution.

> **Conclusion.** On obtient $\beta-\alpha=\boxed{4}$.`,
    r`**Étape 1 — Traiter le cas où le coefficient de $x^2$ s'annule.**
Si $m=1$, le trinôme devient $2x+3$, qui n'est pas strictement positif pour tout réel $x$ (par exemple pour $x=-2$, il vaut $-1$). Donc $m=1$ ne convient pas.

**Étape 2 — Traiter le cas $m\ne1$.**
Le discriminant de $(m-1)x^2+2mx+3$ vaut
$$\Delta=(2m)^2-4(m-1)\times3=4m^2-12m+12=4(m^2-3m+3).$$
Or le discriminant du trinôme $m^2-3m+3$ est $9-12=-3<0$, donc $m^2-3m+3>0$ pour tout réel $m$, et $\Delta>0$ pour tout $m\ne1$.

**Étape 3 — Conclure.**
Si $m<1$, le coefficient $m-1$ est négatif : le trinôme prend des valeurs négatives pour $x$ assez grand, il n'est pas positif partout. Si $m>1$, le coefficient est positif mais $\Delta>0$ : le trinôme a deux racines et il est négatif entre elles, donc il n'est pas positif partout. Il n'existe aucune valeur entière de $m$ qui convienne : la réponse est $0$.

> **Conclusion.** Le nombre de valeurs entières convenables est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : si $a>0$ et $\Delta<0$, le trinôme garde le signe de $a$ pour tout réel, donc $f(x)>0$ partout. B est vraie : si $a<0$ et $\Delta<0$, alors $f(x)<0$ partout ; si $a<0$ et $\Delta=0$, alors $f(x)\le0$ partout avec $f(x_0)=0$. Dans les deux cas $f(x)\le0$.

**Étape 2 — Vérifier la proposition C.**
Si $\Delta>0$, avec $x_1<x_2$, le trinôme a le signe de $a$ à l'extérieur des racines et le signe opposé entre les racines. Il change donc de signe en $x_1$ et en $x_2$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $\Delta=0$, alors $f(x)=a(x-x_0)^2$ n'est nul qu'en $x_0$ et n'est pas identiquement nul puisque $a\ne0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$ et $\Delta<0$, alors $f(x)>0$ pour tout réel $x$. », la proposition B : « Si $a<0$ et $\Delta\le0$, alors $f(x)\le0$ pour tout réel $x$. » et la proposition C : « Si $\Delta>0$, alors $f(x)$ change de signe en chacune de ses deux racines $x_1$ et $x_2$. ».`,
  ],
  "1re-second-degre-p4-s1": [
    r`**Étape 1 — Ramener tout dans le membre de gauche.**
On retranche $5x-4$ aux deux membres :
$$3x^2-2x+1-(5x-4)=3x^2-2x+1-5x+4=3x^2-7x+5.$$
L'inéquation équivaut donc à $3x^2-7x+5\ge0$.

**Étape 2 — Justifier que c'est la bonne étape.**
C'est la première étape de la méthode : on se ramène à une inéquation du type $ax^2+bx+c\ge0$ avant de calculer le discriminant et de dresser le tableau de signes. La proposition A est exacte.

**Étape 3 — Écarter les autres propositions.**
La proposition B ajoute $5x-4$ au lieu de le retrancher : on obtient $3x^2-2x+1+5x-4=3x^2+3x-3$, ce qui ne conserve pas l'équivalence. Les propositions C et D sont fausses : on ne résout pas deux inéquations séparément, et toute inéquation du second degré se ramène bien à un seul trinôme comparé à $0$.

> **Conclusion.** La bonne réponse est la proposition A : « Tout ramener dans le membre de gauche : $3x^2-7x+5\ge0$ ».`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
On a $x^2-9=(x-3)(x+3)$. Les racines sont donc $-3$ et $3$.

**Étape 2 — Dresser le signe.**
Le coefficient dominant est $a=1>0$ : le trinôme est négatif ou nul entre les racines, donc $x^2-9\le0$ équivaut à $-3\le x\le3$.

**Étape 3 — Chercher le plus grand entier solution.**
Les entiers solutions sont $-3,-2,\dots,2,3$. Le plus grand est $3$, qui vérifie bien $3^2-9=0\le0$.

> **Conclusion.** Le plus grand entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Regrouper les termes.**
On retranche $2x-4$ aux deux membres :
$$x^2+3x-(2x-4)=x^2+3x-2x+4=x^2+x+4.$$

**Étape 2 — Vérifier l'équivalence.**
Soustraire une même quantité aux deux membres d'une inégalité conserve le sens de l'inégalité. Donc $x^2+3x<2x-4$ équivaut à $x^2+x+4<0$.

**Étape 3 — Résoudre pour contrôler.**
Le trinôme obtenu a pour discriminant $\Delta=1-16=-15<0$ et $a=1>0$, donc il est strictement positif pour tout réel $x$. L'inéquation n'a pas de solution, mais l'équivalence annoncée est correcte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les racines.**
$x^2-5x+4=0$ a pour discriminant $\Delta=25-16=9$, d'où les racines $\frac{5-3}{2}=1$ et $\frac{5+3}{2}=4$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a=1>0$, le trinôme est strictement négatif entre les racines : $S=]1\,;\,4[$. On a donc $\alpha=1$ et $\beta=4$.

**Étape 3 — Calculer la somme.**
On obtient $\alpha+\beta=1+4=5$. On vérifie que $f(2)=4-10+4=-2<0$, ce qui est cohérent avec l'appartenance de $2$ à l'intervalle solution.

> **Conclusion.** On obtient $\alpha+\beta=\boxed{5}$.`,
    r`**Étape 1 — Reconnaître un carré parfait.**
On a $x^2+2x+1=(x+1)^2$. Le trinôme a une racine double $x_0=-1$ et $\Delta=0$.

**Étape 2 — Résoudre.**
Pour tout réel $x$, $(x+1)^2\ge0$, avec égalité si et seulement si $x=-1$. L'inéquation $(x+1)^2\le0$ n'est donc vérifiée que pour $x=-1$. L'ensemble des solutions est $\{-1\}$ : la proposition C est exacte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car pour $x=0$, $f(0)=1>0$. La proposition B est fausse car $x=-1$ est solution. La proposition D est fausse : le trinôme n'est négatif ou nul qu'en $x=-1$, et pas sur toute la demi-droite $]-\infty\,;\,-1]$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-3x-5$, on a $\Delta=(-3)^2-4\times2\times(-5)=9+40=49$, d'où les racines
$$x_1=\frac{3-7}{4}=-1,\qquad x_2=\frac{3+7}{4}=\frac52.$$

**Étape 2 — Résoudre l'inéquation.**
Comme $a=2>0$, le trinôme est positif ou nul à l'extérieur des racines : $S=]-\infty\,;\,-1]\cup[\frac52\,;\,+\infty[$.

**Étape 3 — Chercher le plus petit entier strictement positif solution.**
Les entiers strictement positifs solutions sont ceux qui vérifient $x\ge\frac52$, donc $x\ge3$. Le plus petit est $3$. On vérifie que $f(3)=18-9-5=4\ge0$ et $f(2)=8-6-5=-3<0$.

> **Conclusion.** Le plus petit entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les racines.**
$x^2-2x-3=0$ a pour discriminant $\Delta=4+12=16$, d'où les racines $\frac{2-4}{2}=-1$ et $\frac{2+4}{2}=3$.

**Étape 2 — Dresser le signe.**
Le coefficient dominant est $a=1>0$. Le trinôme est donc positif à l'extérieur des racines et négatif ou nul entre les racines : $f(x)\le0$ équivaut à $-1\le x\le3$, soit $S=[-1\,;\,3]$.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse car elle exclut les racines et décrit le signe positif à l'extérieur. La proposition C est fausse car les bornes sont inversées : $f(-3)=9+6-3=12>0$. La proposition D est fausse car elle donne l'ensemble où $f\ge0$ et non celui où $f\le0$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,3]$ ».`,
    r`**Étape 1 — Ramener à une inéquation du second degré.**
L'inéquation $4x-x^2\ge0$ s'écrit aussi $-x^2+4x\ge0$, ou encore $x^2-4x\le0$ en multipliant par $-1$, ce qui change le sens de l'inégalité.

**Étape 2 — Résoudre.**
Or $x^2-4x=x(x-4)$ a pour racines $0$ et $4$. Comme $a=1>0$, $x(x-4)\le0$ équivaut à $0\le x\le4$. L'ensemble des solutions est donc $[0\,;\,4]$.

**Étape 3 — Sommer les entiers solutions.**
Les entiers solutions sont $0,1,2,3,4$, de somme $0+1+2+3+4=10$.

> **Conclusion.** La somme des entiers solutions est $\boxed{10}$.`,
    r`**Étape 1 — Résoudre l'équation associée.**
$x^2-2x-8=0$ a pour discriminant $\Delta=4+32=36$, d'où les racines $\frac{2-6}{2}=-2$ et $\frac{2+6}{2}=4$.

**Étape 2 — Appliquer la règle du signe.**
Le coefficient dominant est $a=1>0$ : le trinôme est du signe de $a$ à l'extérieur des racines, donc positif sur $]-\infty\,;\,-2[\cup]4\,;\,+\infty[$, et négatif ou nul entre les racines. Ainsi $x^2-2x-8\le0$ équivaut à $-2\le x\le4$, soit $S=[-2\,;\,4]$.

**Étape 3 — Comparer avec l'affirmation.**
L'ensemble proposé est la réunion $]-\infty\,;\,-2]\cup[4\,;\,+\infty[$, qui est en fait l'ensemble où le trinôme est positif ou nul, et non négatif ou nul. Les signes aux bornes sont de plus inversés par rapport au bon ensemble. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : si $a>0$, le trinôme est négatif ou nul entre les racines, donc $f(x)\le0$ équivaut à $x\in[x_1\,;\,x_2]$. B est vraie : si $a<0$, le trinôme est négatif ou nul à l'extérieur des racines, donc $f(x)\le0$ équivaut à $x\in]-\infty\,;\,x_1]\cup[x_2\,;\,+\infty[$.

**Étape 2 — Vérifier la proposition C.**
Si $a<0$, le trinôme est strictement positif entre les racines, donc $f(x)>0$ équivaut à $x\in]x_1\,;\,x_2[$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $a>0$, le trinôme est strictement positif à l'extérieur des racines et strictement négatif entre les racines. Donc $f(x)>0$ équivaut à $x\in]-\infty\,;\,x_1[\cup]x_2\,;\,+\infty[$, et non à $x\in]x_1\,;\,x_2[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, l'ensemble des solutions de $f(x)\le0$ est $[x_1\,;\,x_2]$. », la proposition B : « Si $a<0$, l'ensemble des solutions de $f(x)\le0$ est $]-\infty\,;\,x_1]\cup[x_2\,;\,+\infty[$. » et la proposition C : « Si $a<0$, l'ensemble des solutions de $f(x)>0$ est $]x_1\,;\,x_2[$ ».`,
    r`**Étape 1 — Calculer le discriminant et les racines.**
Pour $3x^2+2x-8$, on a $\Delta=2^2-4\times3\times(-8)=4+96=100$, d'où les racines $\frac{-2-10}{6}=-2$ et $\frac{-2+10}{6}=\frac43$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a=3>0$, le trinôme est strictement négatif entre les racines : $3x^2+2x-8<0$ équivaut à $-2<x<\frac43$.

**Étape 3 — Compter les entiers solutions.**
Les entiers strictement compris entre $-2$ et $\frac43$ sont $-1$, $0$ et $1$. Il y en a donc $3$. On vérifie que $f(0)=-8<0$ et $f(2)=12+4-8=8>0$.

> **Conclusion.** Il y a $\boxed{3}$ entiers solutions.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=-x^2+4x-1$, on a $\Delta=4^2-4\times(-1)\times(-1)=16-4=12>0$, donc deux racines :
$$x_1=\frac{-4-\sqrt{12}}{-2}=2+\sqrt3,\qquad x_2=\frac{-4+\sqrt{12}}{-2}=2-\sqrt3.$$
Rangeons-les : $2-\sqrt3<2+\sqrt3$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a=-1<0$, le trinôme est positif ou nul entre les racines : $f(x)\ge0$ équivaut à $2-\sqrt3\le x\le2+\sqrt3$. L'ensemble des solutions est donc $[2-\sqrt3\,;\,2+\sqrt3]$. La proposition B est exacte.

**Étape 3 — Écarter les autres propositions.**
La proposition A décrit l'extérieur des racines, où $f$ est négatif. La proposition C exclut à tort la borne $2+\sqrt3$ alors que $f(2+\sqrt3)=0\ge0$. La proposition D est fausse : pour $x=3>2+\sqrt3$, $f(3)=-9+12-1=2>0$, mais pour $x=10$, $f(10)=-100+40-1=-61<0$ : le trinôme redevient négatif après la plus grande racine. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $[2-\sqrt3\,;\,2+\sqrt3]$ ».`,
    r`**Étape 1 — Calculer les racines.**
$x^2+5x+3=0$ a pour discriminant $\Delta=25-12=13>0$, donc deux racines
$$x_1=\frac{-5-\sqrt{13}}{2},\qquad x_2=\frac{-5+\sqrt{13}}{2}.$$

**Étape 2 — Résoudre l'inéquation.**
Comme $a=1>0$, le trinôme est positif ou nul à l'extérieur des racines : $S=]-\infty\,;\,\frac{-5-\sqrt{13}}{2}]\cup[\frac{-5+\sqrt{13}}{2}\,;\,+\infty[$. Ainsi $\alpha=\frac{-5-\sqrt{13}}{2}$ et $\beta=\frac{-5+\sqrt{13}}{2}$.

**Étape 3 — Calculer la somme.**
La somme des racines vaut $-\frac{b}{a}=-\frac51=-5$, donc $\alpha+\beta=-5$. Le calcul direct confirme : $\frac{-5-\sqrt{13}-5+\sqrt{13}}{2}=\frac{-10}{2}=-5$.

> **Conclusion.** On obtient $\alpha+\beta=\boxed{-5}$.`,
    r`**Étape 1 — Ramener tout à gauche.**
On retranche $x$ aux deux membres : $2x^2-3-x\le0$, soit $2x^2-x-3\le0$.

**Étape 2 — Vérifier l'équivalence.**
Retrancher $x$ est une opération licite sur une inégalité et ne change pas le sens. Les inéquations $2x^2-3\le x$ et $2x^2-x-3\le0$ sont donc équivalentes.

**Étape 3 — Résoudre pour contrôler.**
Le discriminant de $2x^2-x-3$ vaut $\Delta=1+24=25$, les racines sont $\frac{1-5}{4}=-1$ et $\frac{1+5}{4}=\frac32$. Comme $a=2>0$, la solution est $[-1\,;\,\frac32]$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Montrer que A et B sont possibles.**
A est réalisable avec $f(x)=(x+2)(x-5)=x^2-3x-10$ : $f(x)\le0$ équivaut à $x\in[-2\,;\,5]$. B est réalisable avec $g(x)=-(x+2)(x-5)=-x^2+3x+10$ : le coefficient dominant est négatif, donc $g(x)\le0$ à l'extérieur des racines, soit $S=]-\infty\,;\,-2]\cup[5\,;\,+\infty[$.

**Étape 2 — Montrer que C est possible.**
C est réalisable avec $x^2+1\le0$ : ce trinôme est strictement positif pour tout réel, donc son ensemble de solutions est $\varnothing$.

**Étape 3 — Montrer que D est impossible.**
L'intervalle $]2\,;\,5]$ n'est pas fermé en $2$. Or si $f(x)\le0$ pour une suite de réels $x_n$ tendant vers $2$ avec $x_n>2$, alors par continuité du trinôme $f(2)=\lim f(x_n)\le0$, donc $2$ serait solution, contrairement à l'ensemble proposé. D ne peut pas être l'ensemble exact des solutions.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $[-2\,;\,5]$ », la proposition B : « $]-\infty\,;\,-2]\cup[5\,;\,+\infty[$ » et la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Tout ramener dans le membre de gauche.**
$$x^2-3x+1\ge -x^2+2x-1\iff x^2-3x+1+x^2-2x+1\ge0\iff 2x^2-5x+2\ge0.$$

**Étape 2 — Résoudre.**
Pour $2x^2-5x+2$, on a $\Delta=25-16=9$, d'où les racines $\frac{5-3}{4}=\frac12$ et $\frac{5+3}{4}=2$. Comme $a=2>0$, l'inéquation équivaut à $x\le\frac12$ ou $x\ge2$. Ainsi $\alpha=\frac12$ et $\beta=2$.

**Étape 3 — Calculer la somme.**
$$\alpha+\beta=\frac12+2=\frac52=2{,}5.$$

> **Conclusion.** On obtient $\alpha+\beta=\boxed{2{,}5}$.`,
    r`**Étape 1 — Reconnaître un carré.**
$x^2-6x+9=(x-3)^2$. L'inéquation s'écrit donc $(x-3)^2>0$.

**Étape 2 — Résoudre.**
Un carré est toujours positif ou nul, et $(x-3)^2=0$ seulement lorsque $x=3$. Donc $(x-3)^2>0$ pour tout réel $x$ sauf $x=3$. L'ensemble des solutions est $\mathbb{R}\setminus\{3\}$ : la proposition D est exacte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $x=3$ n'est pas solution. La proposition B est fausse car $x=0$ est solution : $(0-3)^2=9>0$. La proposition C est fausse car l'inégalité est stricte et ne donne pas seulement la demi-droite $]3\,;\,+\infty[$ : tout réel différent de $3$, y compris $0$ ou $-5$, convient. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{R}\setminus\{3\}$ ».`,
    r`**Étape 1 — Ramener dans le membre de gauche.**
$$x^2-2x-8\le2x+1\iff x^2-4x-9\le0.$$

**Étape 2 — Résoudre.**
Le discriminant de $x^2-4x-9$ vaut $\Delta=16+36=52=4\times13$. Les racines sont
$$x_1=\frac{4-2\sqrt{13}}{2}=2-\sqrt{13},\qquad x_2=\frac{4+2\sqrt{13}}{2}=2+\sqrt{13}.$$
Comme $a=1>0$, la solution est $[2-\sqrt{13}\,;\,2+\sqrt{13}]$.

**Étape 3 — Compter les entiers.**
On a $\sqrt{13}\approx3{,}61$, donc $2-\sqrt{13}\approx-1{,}61$ et $2+\sqrt{13}\approx5{,}61$. Les entiers de cet intervalle sont $-1,0,1,2,3,4,5$, soit $7$ entiers.

> **Conclusion.** Il y a $\boxed{7}$ entiers solutions.`,
    r`**Étape 1 — Développer et tout ramener à gauche.**
$$(2x-1)^2\ge5x^2-4x\iff 4x^2-4x+1-5x^2+4x\ge0\iff -x^2+1\ge0\iff x^2\le1.$$

**Étape 2 — Résoudre.**
$x^2\le1$ équivaut à $-1\le x\le1$. Les entiers relatifs solutions sont donc $-1$, $0$ et $1$.

**Étape 3 — Compter.**
Il y a donc $3$ entiers solutions. On vérifie pour $x=1$ : $(2-1)^2=1$ et $5-4=1$, l'inégalité $1\ge1$ est vraie ; pour $x=2$ : $9\ge12$ est fausse.

> **Conclusion.** Il y a $\boxed{3}$ entiers solutions.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : si $a>0$ et $\Delta<0$, le trinôme est strictement positif pour tout réel, donc $f(x)\le0$ n'a aucune solution. B est vraie : si $a<0$ et $\Delta<0$, le trinôme est strictement négatif pour tout réel, donc $f(x)\ge0$ n'a aucune solution.

**Étape 2 — Vérifier la proposition C.**
Si $a>0$ et $\Delta=0$, alors $f(x)=a(x-x_0)^2$. Cette quantité est strictement positive pour $x\ne x_0$ et nulle en $x_0$. Donc $f(x)\le0$ équivaut à $x=x_0$ : l'ensemble des solutions est $\{x_0\}$. C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $a>0$ et $\Delta>0$, le trinôme est négatif ou nul entre les racines, donc $f(x)\le0$ a pour ensemble de solutions $[x_1\,;\,x_2]$. L'ensemble $]-\infty\,;\,x_1]\cup[x_2\,;\,+\infty[$ est celui de $f(x)\ge0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$ et $\Delta<0$, alors l'inéquation $f(x)\le0$ n'a aucune solution. », la proposition B : « Si $a<0$ et $\Delta<0$, alors l'inéquation $f(x)\ge0$ n'a aucune solution. » et la proposition C : « Si $a>0$ et $\Delta=0$, alors l'inéquation $f(x)\le0$ a pour ensemble de solutions $\{x_0\}$, où $x_0$ est la racine double. ».`,
  ],
  "1re-second-degre-p4-s2": [
    r`**Étape 1 — Identifier la valeur interdite.**
Dans le quotient $\frac{(x-2)(x+1)}{x-4}$, le dénominateur $x-4$ s'annule pour $x=4$. Cette valeur est donc interdite : le quotient n'est pas défini en $x=4$.

**Étape 2 — Traduire la conséquence pour le tableau de signes.**
On dresse un tableau de signes avec les valeurs qui annulent le numérateur ($2$ et $-1$) et la valeur interdite $4$. Sous $x=4$, on place une double barre, et $4$ est exclu de l'ensemble des solutions. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : le numérateur en $x=4$ vaut $(4-2)(4+1)=10\ne0$, et de toute façon un dénominateur nul ne donne jamais de quotient. La proposition C est fausse : même pour une inégalité large, une valeur interdite reste exclue. La proposition D est fausse : un quotient n'est pas défini quand son dénominateur s'annule. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « On l'exclut de l'ensemble des solutions et on place une double barre en $x=4$ dans le tableau de signes ».`,
    r`**Étape 1 — Dresser le tableau de signes.**
Le numérateur $x-3$ s'annule en $3$ et le dénominateur $x+1$ s'annule en $-1$, valeur interdite. Le coefficient dominant du quotient est positif, donc le quotient est positif à l'extérieur des racines et négatif entre elles. Ainsi
$$\frac{x-3}{x+1}\ge0\iff x\in]-\infty\,;\,-1[\cup[3\,;\,+\infty[.$$

**Étape 2 — Chercher les entiers strictement négatifs solutions.**
Les entiers strictement négatifs solutions sont ceux qui vérifient $x\le-2$ : ce sont $-2,-3,-4,\dots$ Le plus grand d'entre eux est $-2$. On vérifie que $-1$ est interdit et que pour $x=-2$, le quotient vaut $\frac{-5}{-1}=5\ge0$.

**Étape 3 — Conclure.**
Le plus grand entier strictement négatif solution est donc $-2$.

> **Conclusion.** Le plus grand entier strictement négatif solution est $\boxed{-2}$.`,
    r`**Étape 1 — Définir l'ensemble de définition.**
Un quotient $\frac{A(x)}{B(x)}$ n'est défini que pour les valeurs de $x$ telles que $B(x)\ne0$. Les valeurs qui annulent $B(x)$, appelées valeurs interdites, ne peuvent jamais être solutions, même si l'inégalité est large.

**Étape 2 — Appliquer à un exemple.**
Pour $\frac{x-3}{x+1}\ge0$, la valeur $x=-1$ annule le dénominateur : elle est exclue et signalée par une double barre dans le tableau de signes. L'ensemble des solutions est $]-\infty\,;\,-1[\cup[3\,;\,+\infty[$, qui ne contient pas $-1$.

**Étape 3 — Conclure.**
La règle énoncée est correcte : on exclut toujours les valeurs qui annulent le dénominateur. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dresser le tableau de signes.**
Le numérateur $x-1$ s'annule en $1$ et le dénominateur $x+2$ s'annule en $-2$, valeur interdite. Le quotient est du signe du coefficient dominant à l'extérieur des racines et du signe opposé entre elles : il est négatif ou nul sur $]-2\,;\,1]$.

**Étape 2 — Identifier les bornes.**
Ainsi $\frac{x-1}{x+2}\le0$ équivaut à $-2<x\le1$. L'ensemble des solutions est donc $]-2\,;\,1]$, de la forme $]\alpha\,;\,\beta]$ avec $\alpha=-2$ et $\beta=1$.

**Étape 3 — Calculer la longueur.**
On obtient $\beta-\alpha=1-(-2)=3$. On vérifie que $-2$ est exclu (dénominateur nul) et que $1$ est inclus (numérateur nul, dénominateur non nul).

> **Conclusion.** On obtient $\beta-\alpha=\boxed{3}$.`,
    r`**Étape 1 — Dresser le tableau de signes.**
Le quotient $\frac{x-2}{x+1}$ s'annule en $x=2$ et n'est pas défini en $x=-1$ (valeur interdite). Comme les coefficients dominants sont positifs, le quotient est positif à l'extérieur de $[-1\,;\,2]$ et négatif entre $-1$ et $2$.

**Étape 2 — Résoudre l'inéquation.**
On cherche les valeurs de $x$ pour lesquelles le quotient est strictement négatif : ce sont les réels de $]-1\,;\,2[$, bornes exclues. La valeur $-1$ est de plus interdite.

**Étape 3 — Écarter les autres propositions.**
La proposition B décrit l'extérieur des racines, où le quotient est positif. La proposition C inclut à tort $-1$, valeur interdite, et $2$, où le quotient est nul. La proposition D est fausse : le quotient n'est pas du signe de $x-2$ sur tout son domaine de définition, car le dénominateur $x+1$ change de signe en $-1$. Par exemple, pour $x=-2$, le quotient vaut $\frac{-4}{-1}=4>0$ alors que $x-2=-4<0$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-1\,;\,2[$ ».`,
    r`**Étape 1 — Dresser le tableau de signes.**
Les valeurs qui annulent le numérateur sont $1$ et $-3$ ; la valeur interdite est $2$. Le quotient $\frac{(x-1)(x+3)}{x-2}$ est du signe positif à l'extérieur des racines et négatif entre elles, avec une double barre en $2$. On obtient $\frac{(x-1)(x+3)}{x-2}\le0$ équivaut à $x\in]-\infty\,;\,-3]\cup[1\,;\,2[$.

**Étape 2 — Sélectionner les entiers de $[-5\,;\,5]$.**
Dans $]-\infty\,;\,-3]\cap[-5\,;\,5]$, on trouve $-5,-4,-3$. Dans $[1\,;\,2[\cap[-5\,;\,5]$, on trouve $1$ seulement, car $2$ est exclu.

**Étape 3 — Compter.**
Les entiers solutions sont $-5,-4,-3$ et $1$, soit $4$ entiers. On vérifie que pour $x=1$ le numérateur est nul et le dénominateur vaut $-1\ne0$, donc $1$ est bien solution.

> **Conclusion.** Il y a $\boxed{4}$ entiers solutions.`,
    r`**Étape 1 — Étudier le signe du dénominateur.**
Pour tout réel $x\ne1$, on a $(x-1)^2>0$ ; en $x=1$, le dénominateur est nul et $1$ est une valeur interdite. Le signe du quotient $\frac{(x-2)(x+5)}{(x-1)^2}$ est donc, pour $x\ne1$, celui du numérateur $(x-2)(x+5)$.

**Étape 2 — Résoudre.**
Le numérateur est négatif ou nul entre ses racines $-5$ et $2$ : $(x-2)(x+5)\le0$ équivaut à $-5\le x\le2$. Le quotient est donc négatif ou nul sur $[-5\,;\,2]$, sauf en $x=1$ où il n'est pas défini. Ainsi $S=[-5\,;\,1[\cup]1\,;\,2]$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie la valeur interdite $1$. La proposition B décrit l'extérieur des racines, où le quotient est positif. La proposition D est fausse car $x=1$ annule le dénominateur : le quotient n'existe pas en $x=1$ et ne peut pas être solution. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $[-5\,;\,1[\cup]1\,;\,2]$ ».`,
    r`**Étape 1 — Dresser le tableau de signes.**
Le numérateur $x+4$ s'annule en $-4$ et le dénominateur $x-1$ s'annule en $1$, valeur interdite. Le quotient est positif ou nul à l'extérieur des racines : $\frac{x+4}{x-1}\ge0$ équivaut à $x\in]-\infty\,;\,-4]\cup]1\,;\,+\infty[$.

**Étape 2 — Comparer avec l'ensemble proposé.**
L'ensemble $]-\infty\,;\,-4]\cup[1\,;\,+\infty[$ contient la valeur $1$, alors que le dénominateur s'annule en $1$ : cette valeur est interdite et doit rester exclue.

**Étape 3 — Conclure.**
La borne $1$ doit être ouverte : le bon ensemble est $]-\infty\,;\,-4]\cup]1\,;\,+\infty[$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Ramener tout dans le membre de gauche.**
On retranche $1$ aux deux membres :
$$\frac{2x-1}{x+3}-1=\frac{2x-1-(x+3)}{x+3}=\frac{x-4}{x+3}.$$
L'inéquation équivaut donc à $\frac{x-4}{x+3}\ge0$, avec $x\ne-3$.

**Étape 2 — Dresser le tableau de signes.**
Le numérateur s'annule en $4$, le dénominateur en $-3$ (valeur interdite). Le quotient est positif ou nul à l'extérieur des racines : $S=]-\infty\,;\,-3[\cup[4\,;\,+\infty[$.

**Étape 3 — Chercher le plus petit entier strictement positif solution.**
Les entiers strictement positifs solutions sont ceux qui vérifient $x\ge4$, donc $4,5,6,\dots$ Le plus petit est $4$. On vérifie que $x=3$ ne convient pas : $\frac{7}{6}<1$.

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans un tableau de signes de quotient, on place une double barre sous chaque valeur qui annule le dénominateur : A est vraie. Ces valeurs sont interdites et ne peuvent jamais figurer dans l'ensemble des solutions, même pour une inégalité large : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le signe d'un quotient est le quotient des signes de $A(x)$ et de $B(x)$. Si $B(x)<0$ sur un intervalle, diviser par un nombre négatif change le signe : le quotient y est donc du signe opposé à celui de $A(x)$. C est vraie.

**Étape 3 — Écarter la proposition D.**
On ne peut pas multiplier les deux membres d'une inéquation par $B(x)$ sans discussion, car le sens de l'inégalité dépend du signe de $B(x)$, qui change avec $x$. De plus, le quotient n'a pas toujours le signe de $A(x)$ : cela dépend du signe de $B(x)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On place une double barre dans le tableau de signes sous chaque valeur qui annule $B(x)$. », la proposition B : « On exclut toujours de l'ensemble des solutions les valeurs qui annulent $B(x)$. » et la proposition C : « Si $B(x)<0$ sur un intervalle, le signe du quotient sur cet intervalle est le signe opposé à celui de $A(x)$. ».`,
    r`**Étape 1 — Factoriser et dresser le tableau de signes.**
On a $x^2-4=(x-2)(x+2)$. Les valeurs qui annulent le numérateur sont $-2$ et $2$ ; la valeur interdite est $1$. Le quotient $\frac{(x-2)(x+2)}{x-1}$ est positif à l'extérieur de $[-2\,;\,2]$ et négatif à l'intérieur, avec une double barre en $1$.

**Étape 2 — Résoudre l'inéquation.**
Le signe du quotient est positif sur $]-\infty\,;\,-2]$, négatif sur $]-2\,;\,1[$, négatif sur $]1\,;\,2[$, puis positif sur $[2\,;\,+\infty[$. Donc
$$S=]-\infty\,;\,-2]\cup[2\,;\,+\infty[.$$

**Étape 3 — Sommer les entiers solutions de $[-3\,;\,4]$.**
Les entiers de $[-3\,;\,4]$ appartenant à $]-\infty\,;\,-2]$ sont $-3$ et $-2$. Ceux appartenant à $[2\,;\,+\infty[$ sont $2$, $3$ et $4$. Les entiers $-1$, $0$ et $1$ sont entre $-2$ et $2$ et ne conviennent pas. La somme vaut donc $-3-2+2+3+4=4$.

> **Conclusion.** La somme des entiers solutions est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe du numérateur et du dénominateur.**
On factorise $x^2-3x+2=(x-1)(x-2)$. Le numérateur est strictement positif sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ et strictement négatif sur $]1\,;\,2[$. Le dénominateur $(x+1)^2$ est strictement positif pour tout $x\ne-1$ et s'annule en $-1$, valeur interdite.

**Étape 2 — Résoudre l'inéquation stricte.**
Pour $x\ne-1$, le quotient a le signe du numérateur. Il est donc strictement positif sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$, privé de la valeur $-1$. Ainsi
$$S=]-\infty\,;\,-1[\cup]-1\,;\,1[\cup]2\,;\,+\infty[.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie la valeur interdite $-1$. La proposition C donne l'intervalle où le numérateur est négatif, donc le quotient négatif. La proposition D oublie la valeur interdite $-1$ et considère à tort qu'un carré au dénominateur ne peut pas s'annuler. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,-1[\cup]-1\,;\,1[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On a $x^2-5x+6=(x-2)(x-3)$. Pour $x\ne2$, le quotient se simplifie :
$$\frac{x^2-5x+6}{x-2}=\frac{(x-2)(x-3)}{x-2}=x-3.$$

**Étape 2 — Résoudre en tenant compte de la valeur interdite.**
Le quotient n'est défini que pour $x\ne2$. Pour $x\ne2$, l'inéquation équivaut à $x-3\ge0$, c'est-à-dire $x\ge3$. La valeur $2$ ne vérifie de toute façon pas $x\ge3$, donc l'ensemble des solutions est $[3\,;\,+\infty[$.

**Étape 3 — Comparer avec l'ensemble proposé.**
L'ensemble $]-\infty\,;\,2[\cup[3\,;\,+\infty[$ contient par exemple $x=0$, pour lequel le quotient vaut $\frac{6}{-2}=-3<0$ : cet ensemble est faux. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Ramener tout dans le membre de gauche.**
$$\frac{x+2}{x-3}\le2\iff\frac{x+2}{x-3}-2\le0\iff\frac{x+2-2(x-3)}{x-3}\le0\iff\frac{8-x}{x-3}\le0.$$

**Étape 2 — Dresser le tableau de signes.**
Le numérateur $8-x$ s'annule en $8$ et le dénominateur $x-3$ s'annule en $3$, valeur interdite. Le quotient est du signe négatif à l'extérieur des racines et positif entre elles : il est négatif ou nul sur $]-\infty\,;\,3[\cup[8\,;\,+\infty[$.

**Étape 3 — Sommer les entiers de $[0\,;\,10]$.**
Les entiers solutions dans $[0\,;\,10]$ sont $0,1,2$ puis $8,9,10$. Leur somme vaut $0+1+2+8+9+10=30$.

> **Conclusion.** La somme des entiers solutions est $\boxed{30}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La fonction $x\mapsto\frac{x^2-4}{x-2}$ est définie pour $x-2\ne0$, soit $x\ne2$ : son ensemble de définition est $\mathbb{R}\setminus\{2\}$. A est vraie. Pour $x\ne2$, on factorise $x^2-4=(x-2)(x+2)$, donc le quotient vaut $x+2$. B est vraie.

**Étape 2 — Écarter la proposition C.**
La simplification n'est valable que pour $x\ne2$. L'inéquation $\frac{x^2-4}{x-2}\ge0$ équivaut donc à $x+2\ge0$ et $x\ne2$, soit $x\in[-2\,;\,2[\cup]2\,;\,+\infty[$, et non $[-2\,;\,+\infty[$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $x\ne3$, $\frac{x^2-9}{x-3}=x+3$. L'inéquation équivaut à $x+3\le0$ et $x\ne3$, soit $x\le-3$. L'ensemble des solutions est $]-\infty\,;\,-3]$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble de définition de $x\mapsto\frac{x^2-4}{x-2}$ est $\mathbb{R}\setminus\{2\}$. », la proposition B : « Pour tout réel $x\ne2$, on a $\frac{x^2-4}{x-2}=x+2$. » et la proposition D : « L'inéquation $\frac{x^2-9}{x-3}\le0$ a pour ensemble de solutions $]-\infty\,;\,-3]$. ».`,
    r`**Étape 1 — Factoriser numérateur et dénominateur.**
$$x^2-3x-4=(x-4)(x+1),\qquad x^2-4=(x-2)(x+2).$$
Le quotient est donc $\frac{(x-4)(x+1)}{(x-2)(x+2)}$, défini pour $x\ne-2$ et $x\ne2$.

**Étape 2 — Dresser le tableau de signes.**
Les valeurs qui annulent le numérateur sont $-1$ et $4$ ; les valeurs interdites sont $-2$ et $2$. Le quotient est positif à l'extérieur de ses zéros et négatif sur $]-2\,;\,-1[\cup]2\,;\,4[$. Ainsi
$$S=]-\infty\,;\,-2[\cup[-1\,;\,2[\cup[4\,;\,+\infty[.$$

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Dans la première partie : $-5,-4,-3$. Dans $[-1\,;\,2[$ : $-1,0,1$. Dans $[4\,;\,+\infty[$ : $4,5$. Cela fait $3+3+2=8$ entiers solutions. On vérifie que $-2$ et $2$ sont exclus et que $-1$ et $4$ sont inclus.

> **Conclusion.** Il y a $\boxed{8}$ entiers solutions.`,
    r`**Étape 1 — Étudier le numérateur et le domaine.**
Le numérateur $x^2-4x+4=(x-2)^2$ est positif ou nul pour tout réel $x$, et il s'annule uniquement en $x=2$. Le dénominateur $x-1$ s'annule en $x=1$, valeur interdite.

**Étape 2 — Résoudre l'inéquation.**
Pour $x\ne1$, le quotient est négatif ou nul dans deux situations : soit le numérateur est nul, c'est-à-dire $x=2$ (valeur autorisée car le dénominateur y vaut $1\ne0$) ; soit le numérateur est strictement positif et le dénominateur est strictement négatif, c'est-à-dire $x<1$. Ainsi
$$S=]-\infty\,;\,1[\cup\{2\}.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie la solution isolée $x=2$. Les propositions C et D incluent la valeur $1$, qui annule le dénominateur et n'est donc pas solution, même si l'inégalité est large. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,1[\cup\{2\}$ ».`,
    r`**Étape 1 — Factoriser le dénominateur et repérer les valeurs interdites.**
On a $x^2-9=(x-3)(x+3)$, donc le quotient $\frac{x+1}{(x-3)(x+3)}$ est défini pour $x\ne-3$ et $x\ne3$. Le numérateur s'annule en $-1$.

**Étape 2 — Dresser le tableau de signes.**
Les valeurs remarquables sont $-3$ (interdite), $-1$ (numérateur nul) et $3$ (interdite). Le quotient est du signe positif à l'extérieur de ses zéros : il est négatif sur $]-\infty\,;\,-3[$, positif sur $]-3\,;\,-1[$, négatif sur $]-1\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 3 — Résoudre et sommer les entiers de $[-5\,;\,5]$.**
Le quotient est négatif ou nul sur $]-\infty\,;\,-3[\cup[-1\,;\,3[$. Les entiers de $[-5\,;\,5]$ solutions sont $-5,-4$ puis $-1,0,1,2$. Leur somme vaut $-5-4-1+0+1+2=-7$.

> **Conclusion.** La somme des entiers solutions est $\boxed{-7}$.`,
    r`**Étape 1 — Ramener tout dans le membre de gauche.**
$$\frac{2x+1}{x-2}>3\iff\frac{2x+1}{x-2}-3>0\iff\frac{2x+1-3(x-2)}{x-2}>0\iff\frac{7-x}{x-2}>0.$$

**Étape 2 — Dresser le tableau de signes.**
Le numérateur $7-x$ s'annule en $7$ et le dénominateur $x-2$ s'annule en $2$, valeur interdite. Le quotient est strictement positif entre ses racines : $\frac{7-x}{x-2}>0$ équivaut à $2<x<7$.

**Étape 3 — Sommer les entiers solutions.**
Les entiers solutions sont $3,4,5,6$, de somme $3+4+5+6=18$. On vérifie que $x=2$ est exclu et que $x=7$ ne convient pas, car le quotient y est nul.

> **Conclusion.** La somme des entiers solutions est $\boxed{18}$.`,
    r`**Étape 1 — Écarter les propositions A et D.**
Pour $x\ne1$, $\frac{x^2-1}{x-1}=x+1$. L'inéquation $\frac{x^2-1}{x-1}\le0$ équivaut donc à $x+1\le0$ et $x\ne1$, soit $x\le-1$ : l'ensemble des solutions est $]-\infty\,;\,-1]$, et non $[-1\,;\,1]$. A est fausse. Pour $\frac{3}{x-2}<0$, comme $3>0$, il faut $x-2<0$, soit $x<2$ : l'ensemble des solutions est $]-\infty\,;\,2[$. D est fausse.

**Étape 2 — Vérifier la proposition B.**
Pour tout réel $x\ne1$, on factorise $x^2-1=(x-1)(x+1)$, puis on simplifie par $x-1\ne0$ : $\frac{x^2-1}{x-1}=x+1$. B est vraie.

**Étape 3 — Vérifier la proposition C.**
Le quotient $\frac{(x-1)(x+2)}{x-2}$ s'annule en $-2$ et $1$, et $2$ est une valeur interdite. Son signe est négatif sur $]-\infty\,;\,-2[$, positif sur $[-2\,;\,1]$, négatif sur $]1\,;\,2[$ et positif sur $]2\,;\,+\infty[$. Donc $\frac{(x-1)(x+2)}{x-2}\ge0$ équivaut à $x\in[-2\,;\,1]\cup]2\,;\,+\infty[$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout réel $x\ne1$, on a $\frac{x^2-1}{x-1}=x+1$. » et la proposition C : « L'ensemble des solutions de l'inéquation $\frac{(x-1)(x+2)}{x-2}\ge0$ est $[-2\,;\,1]\cup]2\,;\,+\infty[$. ».`,
  ],
  "1re-second-degre-p5-s0": [
    r`**Étape 1 — Remplacer $m$ par $2$.**
Lorsque $m=2$, l'équation devient
$$(2-2)x^2+3x-1=0,\quad\text{c'est-à-dire}\quad 3x-1=0.$$

**Étape 2 — Résoudre l'équation obtenue.**
Le coefficient de $x^2$ est nul : l'équation n'est plus du second degré mais du premier degré. Elle équivaut à $3x=1$, soit $x=\frac13$. Il y a donc une seule solution réelle. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : le coefficient de $x^2$ nul ne supprime pas l'équation, il la rend simplement du premier degré, et $x=\frac13$ est bien solution. La proposition B est fausse : une équation du premier degré non dégénérée n'a qu'une solution. La proposition D est fausse : $3x-1=0$ n'admet pas une infinité de solutions. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « Une seule solution réelle, $x=\frac13$ ».`,
    r`**Étape 1 — Repérer le coefficient dominant.**
Dans l'équation $(m-3)x^2+2x-5=0$, le coefficient de $x^2$ est $m-3$. L'équation est du second degré si et seulement si ce coefficient est non nul, c'est-à-dire $m\ne3$.

**Étape 2 — Trouver la valeur qui annule ce coefficient.**
On résout $m-3=0$, ce qui donne $m=3$. Pour $m=3$, l'équation devient $2x-5=0$, une équation du premier degré, et non plus une équation du second degré.

**Étape 3 — Conclure.**
La valeur cherchée est donc $m=3$.

> **Conclusion.** On obtient $m=\boxed{3}$.`,
    r`**Étape 1 — Remplacer $m$ par $4$.**
Lorsque $m=4$, le coefficient de $x^2$ vaut $m-4=4-4=0$. L'équation s'écrit alors
$$0\cdot x^2+5x-2=0,\quad\text{soit}\quad 5x-2=0.$$

**Étape 2 — Reconnaître le degré.**
L'équation obtenue est bien de la forme $ax+b=0$ avec $a=5\ne0$ : c'est une équation du premier degré, qui admet l'unique solution $x=\frac25$.

**Étape 3 — Conclure.**
L'équation $(m-4)x^2+5x-2=0$ devient donc une équation du premier degré lorsque $m=4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-2x+m$, on a $a=1$, $b=-2$ et $c=m$, donc
$$\Delta=b^2-4ac=(-2)^2-4\times1\times m=4-4m.$$

**Étape 2 — Imposer la condition de racine double.**
Le trinôme admet une racine double si et seulement si $\Delta=0$, c'est-à-dire $4-4m=0$, soit $m=1$.

**Étape 3 — Vérifier.**
Pour $m=1$, $f(x)=x^2-2x+1=(x-1)^2$ : le trinôme s'annule bien en $x=1$ qui est une racine double.

> **Conclusion.** On obtient $m=\boxed{1}$.`,
    r`**Étape 1 — Se placer dans le cas d'une équation du second degré.**
Pour que $(m+2)x^2-3x+1=0$ soit une équation du second degré, il faut $m+2\ne0$, soit $m\ne-2$.

**Étape 2 — Calculer et annuler le discriminant.**
Pour $m\ne-2$, on a
$$\Delta=(-3)^2-4(m+2)\times1=9-4m-8=1-4m.$$
Une racine double correspond à $\Delta=0$, donc $1-4m=0$, soit $m=\frac14$. Cette valeur est bien différente de $-2$.

**Étape 3 — Écarter les autres propositions.**
Pour $m=-\frac14$, $\Delta=2\ne0$. Pour $m=4$, $\Delta=-15<0$. Pour $m=-2$, l'équation devient $-3x+1=0$ : elle admet une seule solution $x=\frac13$, mais c'est une solution simple d'une équation du premier degré, pas une racine double. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=\frac14$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-4x+m=0$, on a $a=1$, $b=-4$ et $c=m$, donc $\Delta=(-4)^2-4\times1\times m=16-4m$.

**Étape 2 — Traduire la condition de deux solutions distinctes.**
Le trinôme admet deux racines réelles distinctes si et seulement si $\Delta>0$, soit $16-4m>0$, c'est-à-dire $m<4$. Le coefficient $a=1$ ne s'annule jamais, il n'y a pas de cas dégénéré à envisager.

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Les entiers $m$ de $[-5\,;\,5]$ vérifiant $m<4$ sont $-5,-4,-3,-2,-1,0,1,2,3$, soit $9$ valeurs. La valeur $4$ est exclue car elle donne $\Delta=0$ et une racine double.

> **Conclusion.** Il y a $\boxed{9}$ valeurs entières qui conviennent.`,
    r`**Étape 1 — Traiter le cas du coefficient dominant nul.**
Si $m=2$, l'expression $(m-2)x^2+4x+1$ devient $4x+1$ : ce n'est plus un trinôme du second degré et il n'a pas de racines au sens d'une équation du second degré. Il faut donc imposer $m\ne2$.

**Étape 2 — Calculer le discriminant.**
Pour $m\ne2$, le discriminant vaut
$$\Delta=4^2-4(m-2)\times1=16-4m+8=24-4m=4(6-m).$$
Deux racines réelles distinctes correspondent à $\Delta>0$, soit $6-m>0$, c'est-à-dire $m<6$.

**Étape 3 — Réunir les conditions et conclure.**
On obtient $m<6$ et $m\ne2$, ce qui correspond à la proposition C. La proposition A oublie le cas dégénéré $m=2$, la proposition B donne le mauvais sens d'inégalité, et la proposition D est fausse car un coefficient dominant négatif n'est pas nécessaire pour avoir deux racines. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $m<6$ et $m\ne2$ ».`,
    r`**Étape 1 — Traiter le cas $m=2$.**
Si $m=2$, l'équation $(m-2)x^2+2mx+1=0$ devient $4x+1=0$, qui admet l'unique solution $x=-\frac14$. Elle n'admet donc pas deux solutions réelles distinctes, ce qui contredit déjà l'affirmation qui porte sur tout $m\le2$.

**Étape 2 — Étudier le cas $m<2$.**
Si $m<2$, alors $m-2\ne0$ et l'équation est bien du second degré. Son discriminant vaut
$$\Delta=(2m)^2-4(m-2)\times1=4m^2-4m+8=4(m^2-m+2).$$
Or le trinôme $m^2-m+2$ a pour discriminant $1-8=-7<0$ et un coefficient dominant positif : il est strictement positif pour tout réel $m$. Ainsi $\Delta>0$ pour $m<2$, et l'équation admet deux solutions distinctes dans ce cas.

**Étape 3 — Conclure.**
L'affirmation est vraie pour $m<2$ mais fausse pour $m=2$ : elle est donc fausse telle qu'elle est énoncée.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Remplacer $x$ par la solution connue.**
Puisque $x=2$ est solution de $x^2-mx+6=0$, on remplace $x$ par $2$ :
$$2^2-m\times2+6=0,$$
ce qui donne $4-2m+6=0$.

**Étape 2 — Résoudre l'équation en $m$.**
On obtient $10-2m=0$, donc $2m=10$ et $m=5$.

**Étape 3 — Vérifier.**
Pour $m=5$, l'équation devient $x^2-5x+6=0$, qui se factorise en $(x-2)(x-3)=0$. On vérifie que $x=2$ est bien solution, et l'autre solution est $x=3$.

> **Conclusion.** On obtient $m=\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $m=3$, l'équation $(m-3)x^2+2x-1=0$ devient $2x-1=0$, soit $x=\frac12$ : elle admet exactement une solution réelle. A est vraie. Pour $m\ne3$, le discriminant vaut
$$\Delta=2^2-4(m-3)(-1)=4+4(m-3)=4m-8=4(m-2).$$
B est vraie.

**Étape 2 — Écarter la proposition C.**
Si $m<2$, alors $m\ne3$ et $\Delta=4(m-2)<0$ : l'équation n'admet aucune solution réelle, et non deux solutions distinctes. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $m>2$ et $m\ne3$, alors le coefficient $m-3$ est non nul et $\Delta=4(m-2)>0$ : l'équation est du second degré avec discriminant strictement positif, donc elle admet deux solutions réelles distinctes. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m=3$, l'équation admet exactement une solution réelle. », la proposition B : « Si $m\ne3$, le discriminant vaut $\Delta=4(m-2)$. » et la proposition D : « Si $m>2$ et $m\ne3$, l'équation admet deux solutions réelles distinctes. ».`,
    r`**Étape 1 — Écarter le cas du coefficient dominant nul.**
Pour que $(m-1)x^2-2mx+m+2=0$ soit une équation du second degré, il faut $m-1\ne0$, c'est-à-dire $m\ne1$.

**Étape 2 — Calculer le discriminant et le factoriser.**
Pour $m\ne1$,
$$\Delta=(-2m)^2-4(m-1)(m+2)=4m^2-4(m^2+m-2)=4m^2-4m^2-4m+8=4(2-m).$$
Il y a deux solutions réelles distinctes si et seulement si $\Delta>0$, soit $2-m>0$, c'est-à-dire $m<2$.

**Étape 3 — Réunir les conditions et compter.**
Les valeurs entières de $m$ dans $[-4\,;\,4]$ qui vérifient $m<2$ et $m\ne1$ sont $-4,-3,-2,-1,0$, soit $5$ valeurs. La valeur $1$ est exclue car l'équation devient alors $-2x+3=0$, une équation du premier degré.

> **Conclusion.** Il y a $\boxed{5}$ valeurs entières qui conviennent.`,
    r`**Étape 1 — Traiter le cas du coefficient dominant nul.**
Si $m=1$, l'équation $(m-1)x^2-2mx+m+2=0$ devient $-2x+3=0$, une équation du premier degré avec une seule solution. Elle n'admet donc pas deux solutions réelles distinctes, et la condition devra exclure $m=1$.

**Étape 2 — Calculer le discriminant pour $m\ne1$.**
Pour $m\ne1$,
$$\Delta=(-2m)^2-4(m-1)(m+2)=4(2-m).$$
Deux solutions réelles distinctes équivalent à $\Delta>0$, soit $4(2-m)>0$, c'est-à-dire $m<2$.

**Étape 3 — Conclure et écarter les autres propositions.**
La condition complète est donc $m<2$ et $m\ne1$ : c'est la proposition B. La proposition A oublie le cas $m=1$, la proposition C donne le sens contraire, et la proposition D est fausse car un coefficient dominant positif n'est pas nécessaire (par exemple $m=0<1$ convient et le coefficient dominant est négatif). La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $m<2$ et $m\ne1$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour l'équation $x^2-2mx+m^2+1=0$, on a $a=1$, $b=-2m$ et $c=m^2+1$, donc
$$\Delta=(-2m)^2-4\times1\times(m^2+1)=4m^2-4m^2-4=-4.$$

**Étape 2 — Interpréter le signe du discriminant.**
Pour toute valeur de $m$, on a $\Delta=-4<0$. L'équation n'admet donc aucune solution réelle, et en particulier jamais deux solutions réelles distinctes. On peut aussi écrire $x^2-2mx+m^2+1=(x-m)^2+1\ge1>0$.

**Étape 3 — Conclure.**
L'affirmation qui annonce deux solutions réelles distinctes pour toute valeur de $m$ est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour l'équation $x^2+2mx+m+2=0$, on a $a=1$, $b=2m$ et $c=m+2$, donc
$$\Delta=(2m)^2-4\times1\times(m+2)=4m^2-4m-8=4(m^2-m-2).$$

**Étape 2 — Factoriser et résoudre l'inéquation.**
On factorise $m^2-m-2=(m-2)(m+1)$. Comme $a=1>0$ ne s'annule jamais, l'équation admet deux solutions réelles distinctes si et seulement si $\Delta>0$, c'est-à-dire $(m-2)(m+1)>0$. Ce produit est strictement positif à l'extérieur des racines $-1$ et $2$ : $m<-1$ ou $m>2$.

**Étape 3 — Identifier les bornes.**
Ainsi $\alpha=-1$ et $\beta=2$, et
$$\alpha+\beta=-1+2=1.$$

> **Conclusion.** On obtient $\alpha+\beta=\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $m=-1$, l'équation $(m+1)x^2-2x+m=0$ devient $-2x-1=0$, soit $x=-\frac12$ : elle admet exactement une solution réelle. A est vraie. Pour $m\ne-1$, le discriminant vaut
$$\Delta=(-2)^2-4(m+1)m=4-4m^2-4m=4(1-m-m^2).$$
B est vraie.

**Étape 2 — Écarter la proposition C.**
Si $m=1$, l'équation devient $2x^2-2x+1=0$. Son discriminant vaut $\Delta=(-2)^2-4\times2\times1=4-8=-4<0$ : l'équation n'admet aucune solution réelle. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $m=0$, l'équation devient $x^2-2x=0$, soit $x(x-2)=0$. Elle admet donc les deux solutions réelles distinctes $x=0$ et $x=2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $m=-1$, l'équation admet exactement une solution réelle. », la proposition B : « Pour $m\ne-1$, le discriminant vaut $\Delta=4(1-m-m^2)$. » et la proposition D : « Pour $m=0$, l'équation admet deux solutions réelles distinctes. ».`,
    r`**Étape 1 — Calculer le discriminant et la somme et le produit des racines.**
Pour l'équation $x^2-(m+2)x+2m-3=0$, on a $a=1$, $b=-(m+2)$ et $c=2m-3$, donc
$$\Delta=(m+2)^2-4(2m-3)=m^2+4m+4-8m+12=m^2-4m+16=(m-2)^2+12.$$
Comme $(m-2)^2\ge0$, on a $\Delta\ge12>0$ pour tout réel $m$ : il y a toujours deux racines réelles distinctes. De plus, la somme des racines vaut $S=m+2$ et leur produit vaut $P=2m-3$.

**Étape 2 — Traduire la condition de positivité.**
Les deux racines sont réelles distinctes positives si et seulement si $\Delta>0$, $S>0$ et $P>0$. Or $P>0$ équivaut à $2m-3>0$, soit $m>\frac32$. Pour $m>\frac32$, on a aussi $S=m+2>\frac72>0$. La condition est donc $m>\frac32$.

**Étape 3 — Chercher le plus petit entier relatif.**
Les entiers relatifs strictement supérieurs à $\frac32$ sont $2,3,4,\dots$ Le plus petit est $2$. On vérifie que pour $m=2$, l'équation $x^2-4x+1=0$ a bien deux racines positives (somme $4$, produit $1$).

> **Conclusion.** Le plus petit entier relatif solution est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-2(m-1)x+m^2-3=0$, on a $a=1$, $b=-2(m-1)$ et $c=m^2-3$, donc
$$\Delta=4(m-1)^2-4(m^2-3)=4(m^2-2m+1-m^2+3)=4(4-2m)=8(2-m).$$
Deux racines réelles distinctes exigent $\Delta>0$, soit $2-m>0$, donc $m<2$.

**Étape 2 — Traduire la positivité des racines.**
La somme des racines vaut $S=2(m-1)$ et leur produit vaut $P=m^2-3$. Les deux racines sont positives si et seulement si $S>0$ et $P>0$. Or $S>0$ équivaut à $m>1$, et $P>0$ équivaut à $m<-\sqrt3$ ou $m>\sqrt3$.

**Étape 3 — Réunir les conditions.**
On doit avoir à la fois $m<2$, $m>1$ et ($m<-\sqrt3$ ou $m>\sqrt3$). Comme $\sqrt3\approx1{,}73>1$, la condition finale est $\sqrt3<m<2$. C'est la proposition D. La proposition A oublie la condition sur le produit, la proposition B oublie la condition sur la somme, et la proposition C affirme à tort que le produit est positif pour tout $m>1$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt3<m<2$ ».`,
    r`**Étape 1 — Traiter le cas du coefficient dominant nul.**
Si $m=-2$, l'équation $(m+2)x^2-2mx+1=0$ devient $4x+1=0$, une équation du premier degré avec une seule solution : il n'y a pas de racine double. On suppose donc $m\ne-2$.

**Étape 2 — Calculer et annuler le discriminant.**
Pour $m\ne-2$,
$$\Delta=(-2m)^2-4(m+2)\times1=4m^2-4m-8=4(m^2-m-2)=4(m-2)(m+1).$$
Une racine double correspond à $\Delta=0$, donc $m=2$ ou $m=-1$. Ces deux valeurs sont différentes de $-2$ et conviennent.

**Étape 3 — Calculer le produit des valeurs trouvées.**
Les valeurs de $m$ sont $2$ et $-1$, donc leur produit vaut $2\times(-1)=-2$. On vérifie : pour $m=2$, $4x^2-4x+1=(2x-1)^2$ ; pour $m=-1$, $x^2+2x+1=(x+1)^2$.

> **Conclusion.** Le produit cherché est $\boxed{-2}$.`,
    r`**Étape 1 — Traiter le cas $m=2$.**
Si $m=2$, l'inéquation $(m-2)x^2+2mx+1\le0$ devient $4x+1\le0$, soit $x\le-\frac14$. Elle n'est donc pas vraie pour tout réel $x$ : la valeur $m=2$ ne convient pas.

**Étape 2 — Traiter le cas $m\ne2$.**
Pour $m\ne2$, le trinôme $(m-2)x^2+2mx+1$ est du second degré. Il est négatif ou nul pour tout réel $x$ si et seulement si son coefficient dominant est strictement négatif et son discriminant est négatif ou nul. Or
$$\Delta=(2m)^2-4(m-2)\times1=4m^2-4m+8=4(m^2-m+2).$$
Le trinôme $m^2-m+2$ a pour discriminant $1-8=-7<0$ et un coefficient dominant positif : il est donc strictement positif pour tout réel $m$. Ainsi $\Delta>0$ pour tout $m\ne2$.

**Étape 3 — Conclure.**
Avec $\Delta>0$, le trinôme du second degré change de signe et prend des valeurs strictement positives à l'extérieur de ses racines, donc il n'est jamais négatif ou nul sur tout $\mathbb{R}$. Aucun réel $m$ ne convient, en particulier aucune valeur entière.

> **Conclusion.** Le nombre de valeurs entières convenables est $\boxed{0}$.`,
    r`**Étape 1 — Écarter les propositions A et C.**
Si $m=3$, l'équation $(m+1)x^2+2(m-1)x+m-2=0$ devient $4x^2+4x+1=0$, soit $(2x+1)^2=0$ : elle admet une seule solution réelle, $x=-\frac12$, qui est double. A est fausse. Par ailleurs, pour $m\ne-1$, l'équation est du second degré et admet deux solutions réelles distinctes si et seulement si $\Delta>0$, soit $m<3$ d'après l'étape suivante, avec la condition supplémentaire $m\ne-1$. La proposition C oublie ce cas dégénéré : en $m=-1$, l'équation devient $-4x-3=0$, une seule solution. C est fausse.

**Étape 2 — Vérifier la proposition B.**
Pour $m\ne-1$, le discriminant vaut
$$\Delta=4(m-1)^2-4(m+1)(m-2)=4\left[(m^2-2m+1)-(m^2-m-2)\right]=4(3-m).$$
B est vraie.

**Étape 3 — Vérifier la proposition D.**
Si $m=0$, l'équation devient $x^2-2x-2=0$. Son produit de racines vaut $P=\frac{c}{a}=-2<0$ : les deux racines réelles ont donc des signes contraires. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour $m\ne-1$, le discriminant vaut $\Delta=4(3-m)$. » et la proposition D : « Pour $m=0$, les deux racines sont de signes contraires. ».`,
  ],
  "1re-second-degre-p6-s0": [
    r`**Étape 1 — Regrouper les termes en $x$.**
On écrit
$$f(x)=x^2-6x+5=(x-3)^2-9+5,$$
car $(x-3)^2=x^2-6x+9$, donc $x^2-6x=(x-3)^2-9$.

**Étape 2 — Simplifier la constante.**
On obtient $f(x)=(x-3)^2-4$. Comme $a=1>0$, cette forme canonique montre que $f$ admet un minimum égal à $-4$ atteint en $x=3$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $(x-3)^2+4$ : la constante devrait être $-4$ et non $+4$. La proposition B utilise $(x+3)^2$ au lieu de $(x-3)^2$. La proposition D ajoute $9$ au lieu de le retrancher, ce qui donne une constante fausse. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-3)^2-4$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=2x^2-8x+3$, on a $a=2$, $b=-8$ et $c=3$. Comme $a>0$, la parabole est tournée vers le haut et le trinôme admet un minimum au sommet.

**Étape 2 — Calculer l'abscisse du sommet.**
L'abscisse du sommet est donnée par
$$\alpha=-\frac{b}{2a}=-\frac{-8}{2\times2}=\frac{8}{4}=2.$$

**Étape 3 — Vérifier par la forme canonique.**
On a $f(x)=2(x-2)^2+3-8=2(x-2)^2-5$. Le minimum vaut $-5$ et il est atteint en $x=2$, ce qui confirme le résultat.

> **Conclusion.** Le minimum est atteint pour $x=\boxed{2}$.`,
    r`**Étape 1 — Reconnaître une forme canonique.**
La fonction $f(x)=-3(x-4)^2+7$ est écrite sous la forme $a(x-\alpha)^2+\beta$ avec $a=-3$, $\alpha=4$ et $\beta=7$.

**Étape 2 — Interpréter le signe de $a$.**
Comme $a=-3<0$, la fonction admet un maximum. Pour tout réel $x$, on a $(x-4)^2\ge0$, donc $-3(x-4)^2\le0$, donc $f(x)\le7$. L'égalité $f(x)=7$ est obtenue lorsque $(x-4)^2=0$, c'est-à-dire en $x=4$.

**Étape 3 — Conclure.**
Le maximum de $f$ vaut bien $7$ et il est atteint pour $x=4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
On a
$$f(x)=x^2+4x-1=(x+2)^2-4-1=(x+2)^2-5.$$
En effet $(x+2)^2=x^2+4x+4$, donc $x^2+4x=(x+2)^2-4$.

**Étape 2 — Interpréter la forme canonique.**
Comme $(x+2)^2\ge0$ pour tout réel $x$, on a $f(x)\ge-5$, avec égalité lorsque $(x+2)^2=0$, c'est-à-dire $x=-2$.

**Étape 3 — Conclure.**
Le trinôme atteint un minimum égal à $-5$ au point $x=-2$. On peut vérifier que $f(-2)=4-8-1=-5$.

> **Conclusion.** La valeur du minimum est $\boxed{-5}$.`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
On a
$$f(x)=-x^2+6x-2=-(x^2-6x)-2=-\left((x-3)^2-9\right)-2=-(x-3)^2+7.$$

**Étape 2 — Interpréter le signe de $a$.**
Comme $a=-1<0$, la fonction admet un maximum. Pour tout réel $x$, $-(x-3)^2\le0$, donc $f(x)\le7$, avec égalité lorsque $x=3$.

**Étape 3 — Écarter les autres propositions.**
La valeur $9$ correspond à la constante $+9$ obtenue avant de la sortir de la parenthèse et d'appliquer le signe moins. La valeur $-2$ est $f(0)$ et non le maximum. La valeur $25$ provient du calcul erroné $3^2+6\times3-2$, qui oublie le signe moins de $-x^2$. Le maximum est bien $7$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Exprimer le produit en fonction d'une seule variable.**
Comme $x+y=12$, on a $y=12-x$. Le produit s'écrit donc
$$xy=x(12-x)=12x-x^2=-x^2+12x.$$

**Étape 2 — Mettre ce trinôme sous forme canonique.**
On complète le carré :
$$-x^2+12x=-(x^2-12x)=-\left((x-6)^2-36\right)=-(x-6)^2+36.$$
Comme $a=-1<0$, ce trinôme admet un maximum égal à $36$, atteint en $x=6$.

**Étape 3 — Vérifier et conclure.**
Pour $x=6$, on a $y=12-6=6$ et $xy=36$. Le produit maximal est donc $36$.

> **Conclusion.** La valeur maximale du produit est $\boxed{36}$.`,
    r`**Étape 1 — Mettre le bénéfice sous forme canonique.**
On a
$$B(x)=-2x^2+40x-150=-2(x^2-20x)-150=-2\left((x-10)^2-100\right)-150=-2(x-10)^2+50.$$

**Étape 2 — Vérifier l'appartenance du sommet à l'intervalle.**
Le sommet est d'abscisse $\alpha=10$. Or $0\le10\le15$, donc $\alpha$ appartient bien à l'intervalle d'étude $[0\,;\,15]$. Comme $a=-2<0$, le bénéfice maximal vaut $B(10)=50$ euros.

**Étape 3 — Écarter les autres propositions.**
Les valeurs $100$ et $150$ ne correspondent à aucun calcul correct du maximum. La valeur $200$ correspond à $-2\times10^2+40\times10=200$, en oubliant de retrancher la constante $150$. Le bénéfice maximal est donc $50$ euros, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $50$ euros ».`,
    r`**Étape 1 — Calculer le discriminant ou étudier la forme canonique.**
On a
$$f(x)=-x^2+8x-12=-(x^2-8x)-12=-\left((x-4)^2-16\right)-12=-(x-4)^2+4.$$
Ce trinôme s'annule en $x=2$ et $x=6$, et il est strictement positif seulement entre ces deux racines.

**Étape 2 — Chercher un contre-exemple.**
Pour $x=0$, on obtient $f(0)=-12<0$. Le trinôme n'est donc pas positif ou nul pour tout réel $x$ ; il est négatif sur $]-\infty\,;\,2[\cup]6\,;\,+\infty[$.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer les deux dimensions.**
Soit $x$ la longueur du rectangle, avec $0<x<14$. Le demi-périmètre vaut $14$, donc la largeur est $14-x$. L'aire est
$$A(x)=x(14-x)=-x^2+14x.$$

**Étape 2 — Mettre l'aire sous forme canonique.**
On a
$$A(x)=-(x^2-14x)=-\left((x-7)^2-49\right)=-(x-7)^2+49.$$
Comme $a=-1<0$, l'aire admet un maximum égal à $49$, atteint en $x=7$. La largeur vaut alors $14-7=7$ : le rectangle optimal est un carré.

**Étape 3 — Vérifier l'appartenance du sommet au domaine.**
Le sommet $x=7$ appartient bien à $]0\,;\,14[$, donc l'aire maximale est bien atteinte à l'intérieur du domaine de définition.

> **Conclusion.** L'aire maximale est $\boxed{49}$ mètres carrés.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans $f(x)=a(x-\alpha)^2+\beta$, on a $f(x)-\beta=a(x-\alpha)^2$. Si $a>0$, alors $f(x)\ge\beta$ pour tout $x$, avec égalité en $x=\alpha$ : le minimum vaut $\beta$. A est vraie. Si $a<0$, alors $f(x)\le\beta$, avec égalité en $x=\alpha$ : le maximum vaut $\beta$. B est vraie.

**Étape 2 — Écarter la proposition C.**
Lorsque $a>0$, la parabole est tournée vers le haut et admet un minimum, pas un maximum. C est fausse.

**Étape 3 — Vérifier la proposition D.**
En développant $a(x-\alpha)^2+\beta$, le coefficient de $x$ vaut $-2a\alpha$ ; on a donc $b=-2a\alpha$, d'où $\alpha=-\frac{b}{2a}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, $f$ admet un minimum égal à $\beta$ atteint en $x=\alpha$. », la proposition B : « Si $a<0$, $f$ admet un maximum égal à $\beta$ atteint en $x=\alpha$. » et la proposition D : « L'abscisse du sommet de la parabole est $\alpha=-\frac{b}{2a}$. ».`,
    r`**Étape 1 — Exprimer le bénéfice.**
On a $C(x)=x^2-15x+200$ et le prix de vente total vaut $45x$, donc
$$B(x)=45x-(x^2-15x+200)=-x^2+60x-200.$$

**Étape 2 — Mettre le bénéfice sous forme canonique.**
$$B(x)=-(x^2-60x)-200=-\left((x-30)^2-900\right)-200=-(x-30)^2+700.$$
Comme $a=-1<0$, le bénéfice admet un maximum égal à $700$, atteint en $x=30$.

**Étape 3 — Vérifier l'appartenance du sommet à l'intervalle.**
La valeur $x=30$ appartient bien à l'intervalle $[0\,;\,40]$. Le bénéfice maximal est donc $700$ euros, pour $30$ objets fabriqués et vendus.

> **Conclusion.** Le bénéfice maximal est $\boxed{700}$ euros.`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.**
On a
$$f(x)=x^2-8x+20=(x-4)^2-16+20=(x-4)^2+4.$$
Le sommet de la parabole est donc le point d'abscisse $4$ et d'ordonnée $4$.

**Étape 2 — Vérifier l'appartenance du sommet à l'intervalle.**
Le sommet est en $x=4$, qui n'appartient pas à l'intervalle $[0\,;\,2]$. Sur cet intervalle, la fonction est donc strictement décroissante : le minimum sur $[0\,;\,2]$ est atteint au bord droit, en $x=2$.

**Étape 3 — Calculer et écarter les autres propositions.**
On obtient $f(2)=(2-4)^2+4=8$. La valeur $4$ est le minimum sur $\mathbb{R}$, atteint hors de l'intervalle d'étude ; $20$ est $f(0)$. Le minimum sur $[0\,;\,2]$ vaut $8$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.**
On a
$$f(x)=x^2-4x+7=(x-2)^2-4+7=(x-2)^2+3.$$
Le sommet de la parabole est donc le point d'abscisse $2$.

**Étape 2 — En déduire les variations.**
Comme $a=1>0$, la fonction est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. En particulier, sur l'intervalle $[0\,;\,2]$, la fonction $f$ est décroissante.

**Étape 3 — Conclure.**
La fonction n'est donc pas croissante sur $[0\,;\,2]$ : par exemple $f(0)=7>f(2)=3$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Choisir l'inconnue et exprimer les dimensions.**
Soit $x$ la largeur perpendiculaire au mur, avec $0<x<40$. La longueur parallèle au mur est obtenue avec les $80$ mètres restants : elle vaut $80-2x$.

**Étape 2 — Exprimer l'aire et la mettre sous forme canonique.**
L'aire est
$$A(x)=x(80-2x)=-2x^2+80x=-2(x^2-40x)=-2\left((x-20)^2-400\right)=-2(x-20)^2+800.$$
Comme $a=-2<0$, l'aire admet un maximum égal à $800$, atteint en $x=20$.

**Étape 3 — Vérifier l'appartenance du sommet au domaine.**
La valeur $x=20$ appartient bien à $]0\,;\,40[$. La longueur vaut alors $80-40=40$ mètres, et l'aire maximale est $20\times40=800$ mètres carrés.

> **Conclusion.** L'aire maximale est $\boxed{800}$ mètres carrés.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Choisir l'inconnue et préciser son intervalle de variation fait partie de la démarche générale : A est vraie. La forme canonique $a(x-\alpha)^2+\beta$ permet de lire l'abscisse $\alpha$ du sommet et la valeur extrémale $\beta$ : B est vraie.

**Étape 2 — Écarter la proposition C.**
Si $\alpha\notin I$, le sommet n'appartient pas à l'intervalle d'étude : l'extremum sur $I$ n'est pas atteint au sommet. Sur $I$, la fonction est monotone et l'extremum est atteint à l'une des bornes de $I$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Lorsque $\alpha\notin I$, on utilise bien la monotonie de la fonction sur $I$ pour déterminer l'extremum aux bords de l'intervalle. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On précise l'intervalle de variation de $x$ avant d'optimiser. », la proposition B : « On met le trinôme sous forme canonique pour lire $\alpha$ et $\beta$. » et la proposition D : « Si $\alpha\notin I$, on utilise la monotonie de la fonction sur $I$ pour déterminer l'extremum aux bords. ».`,
    r`**Étape 1 — Mettre le bénéfice sous forme canonique.**
On a
$$B(x)=-2x^2+29x-40=-2\left(x-\frac{29}{4}\right)^2+\beta,$$
avec $\alpha=\frac{29}{4}=7{,}25$. Comme $a=-2<0$, le maximum sur $\mathbb{R}$ est atteint en $x=7{,}25$.

**Étape 2 — Tenir compte de la contrainte entière.**
Le nombre d'objets $x$ doit être un entier compris entre $0$ et $20$. Le sommet $7{,}25$ n'est pas entier : le maximum sur les entiers est atteint par l'un des deux entiers encadrant $7{,}25$, c'est-à-dire $7$ ou $8$. Calculons
$$B(7)=-2\times49+29\times7-40=-98+203-40=65,$$
$$B(8)=-2\times64+29\times8-40=-128+232-40=64.$$

**Étape 3 — Conclure.**
Le plus grand des deux est $65$, obtenu pour $x=7$. Le bénéfice maximal est donc $65$ euros.

> **Conclusion.** Le bénéfice maximal est $\boxed{65}$.`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.**
On a
$$f(x)=-x^2+6x-5=-(x^2-6x)-5=-\left((x-3)^2-9\right)-5=-(x-3)^2+4.$$
Le sommet de la parabole est donc le point d'abscisse $3$ et d'ordonnée $4$.

**Étape 2 — Vérifier l'appartenance du sommet à l'intervalle.**
Le sommet $x=3$ n'appartient pas à l'intervalle $[4\,;\,7]$. Comme $a=-1<0$, la fonction est croissante sur $]-\infty\,;\,3]$ puis décroissante sur $[3\,;\,+\infty[$ : sur $[4\,;\,7]$, elle est donc strictement décroissante. Son maximum sur cet intervalle est atteint au bord gauche, en $x=4$.

**Étape 3 — Calculer et écarter les autres propositions.**
On obtient $f(4)=-16+24-5=3$. La valeur $4$ est le maximum sur $\mathbb{R}$, atteint hors de l'intervalle d'étude, et $-12$ est $f(7)$. Le maximum sur $[4\,;\,7]$ vaut $3$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Mettre $B$ sous forme canonique.**
On a
$$B(x)=-x^2+10x-9=-(x^2-10x)-9=-\left((x-5)^2-25\right)-9=-(x-5)^2+16.$$
Le sommet est d'abscisse $5$ et le maximum sur $\mathbb{R}$ vaut $16$.

**Étape 2 — Vérifier l'appartenance du sommet à l'intervalle.**
Le sommet $x=5$ n'appartient pas à l'intervalle d'étude $[6\,;\,20]$. La fonction $B$ est donc strictement décroissante sur $[6\,;\,20]$, puisque $a=-1<0$ et que l'intervalle est situé à droite du sommet.

**Étape 3 — Calculer le maximum au bord.**
Le maximum sur $[6\,;\,20]$ est atteint au bord gauche, en $x=6$ :
$$B(6)=-36+60-9=15.$$
La valeur maximale de $B(x)$ sur cet intervalle est donc $15$ centaines d'euros.

> **Conclusion.** La valeur maximale de $B(x)$ est $\boxed{15}$.`,
    r`**Étape 1 — Exprimer le produit en fonction d'une seule variable.**
De la contrainte $2x+y=18$, on tire $y=18-2x$. Le produit s'écrit donc
$$xy=x(18-2x)=18x-2x^2=-2x^2+18x.$$

**Étape 2 — Mettre ce trinôme sous forme canonique.**
On factorise par $-2$ :
$$-2x^2+18x=-2(x^2-9x)=-2\left(\left(x-\frac92\right)^2-\frac{81}{4}\right)=-2\left(x-\frac92\right)^2+\frac{81}{2}.$$
Comme $a=-2<0$, le produit admet un maximum égal à $\frac{81}{2}$, atteint en $x=\frac92$.

**Étape 3 — Vérifier et donner la valeur décimale.**
Pour $x=\frac92=4{,}5$, on a $y=18-2\times\frac92=9$ et $xy=\frac92\times9=\frac{81}{2}=40{,}5$. Le produit maximal vaut donc $40{,}5$.

> **Conclusion.** La valeur maximale du produit est $\boxed{40{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $G(x)=a(x-\alpha)^2+\beta$ avec $a<0$ et $\alpha\in I$, alors $G(x)\le\beta$ pour tout $x$ et l'égalité a lieu en $\alpha\in I$ : le maximum sur $I$ vaut $\beta$. A est vraie. Si $a>0$ et $\alpha\notin I$, la fonction est monotone sur $I$ et son minimum est atteint à l'une des bornes de $I$ : B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $G(x)=-2(x-3)^2+10$ sur $[5\,;\,8]$, le sommet est en $x=3$, qui n'appartient pas à $[5\,;\,8]$. La fonction est strictement décroissante sur cet intervalle, donc le maximum sur $[5\,;\,8]$ est $G(5)=-2\times4+10=2$, et non $10$. C est fausse.

**Étape 3 — Écarter la proposition D.**
Pour $G(x)=x^2-4x+1$ sur $[0\,;\,1]$, le sommet est en $x=2$, hors de $[0\,;\,1]$. La fonction est décroissante sur $[0\,;\,1]$, donc le minimum sur $[0\,;\,1]$ est $G(1)=1-4+1=-2$, et non $-3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $G(x)=a(x-\alpha)^2+\beta$ avec $a<0$ et $\alpha\in I$, alors le maximum de $G$ sur $I$ vaut $\beta$. » et la proposition B : « Si $a>0$ et $\alpha\notin I$, le minimum de $G$ sur $I$ peut être atteint à une borne de $I$. ».`,
  ],
  "1re-second-degre-p7-s0": [
    r`**Étape 1 — Identifier la somme et le produit.**
On a $S=x+y=5$ et $P=xy=6$. Si deux réels ont pour somme $S$ et pour produit $P$, ils sont racines de l'équation $t^2-St+P=0$.

**Étape 2 — Écrire l'équation.**
En remplaçant $S$ et $P$ par leurs valeurs, on obtient $t^2-5t+6=0$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B utilise $+5t$ au lieu de $-5t$, ce qui correspond à une somme $-5$. C utilise $-6$ au lieu de $+6$, ce qui correspond à un produit $-6$. D échange les rôles de la somme et du produit.

> **Conclusion.** La bonne réponse est la proposition A : « $t^2 - 5t + 6 = 0$ ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=5$ et pour produit $P=6$. Ils sont donc racines de $t^2-5t+6=0$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1.$$
Comme $\Delta>0$, l'équation admet deux racines réelles distinctes.

**Étape 3 — Trouver les racines.**
Les racines sont $t_1=\frac{5-1}{2}=2$ et $t_2=\frac{5+1}{2}=3$. Les deux valeurs sont donc $2$ et $3$, et la plus grande est $3$.

> **Conclusion.** La plus grande valeur est $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Ici $S=4$ et $P=3$. Les réels $x$ et $y$ sont racines de $t^2-4t+3=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=(-4)^2-4\times1\times3=16-12=4$. Les racines sont $t_1=\frac{4-2}{2}=1$ et $t_2=\frac{4+2}{2}=3$.

**Étape 3 — Former les couples.**
Les valeurs de $x$ et $y$ sont donc $1$ et $3$, dans un ordre quelconque. Les couples ordonnés solutions sont $(1\,;3)$ et $(3\,;1)$, soit $2$ couples. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « 2 ».`,
    r`**Étape 1 — Vérifier A.**
En développant $(t-x)(t-y)=t^2-(x+y)t+xy$, on obtient $t^2-St+P$. Donc $x$ et $y$ sont bien racines de $t^2-St+P=0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
L'équation $t^2-St+P=0$ a des racines réelles si et seulement si son discriminant $\Delta=S^2-4P$ est positif ou nul : B est vraie. Si les racines $t_1$ et $t_2$ sont distinctes, on peut attribuer $t_1$ à $x$ et $t_2$ à $y$, ou l'inverse, d'où les deux couples $(t_1\,;t_2)$ et $(t_2\,;t_1)$ : C est vraie.

**Étape 3 — Éliminer D.**
Lorsque $\Delta<0$, il n'y a aucun couple solution ; lorsque $\Delta=0$, il n'y a qu'un seul couple. Le système n'admet donc pas toujours deux couples solutions : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x$ et $y$ sont racines de $t^2 - S t + P = 0$. », B : « Le système admet des solutions réelles si et seulement si $S^2 - 4P \ge 0$. » et C : « Si les racines $t_1$ et $t_2$ sont distinctes, les solutions sont $(t_1\,;t_2)$ et $(t_2\,;t_1)$. ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=7$ et pour produit $P=12$. Ils sont racines de $t^2-7t+12=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=(-7)^2-4\times1\times12=49-48=1$. Les racines sont $t_1=\frac{7-1}{2}=3$ et $t_2=\frac{7+1}{2}=4$.

**Étape 3 — Conclure.**
Les deux valeurs sont $3$ et $4$. La plus petite des deux est donc $3$.

> **Conclusion.** La plus petite valeur est « 3 ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=8$ et pour produit $P=15$. Ils sont racines de $t^2-8t+15=0$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = (-8)^2 - 4 \times 1 \times 15 = 64 - 60 = 4.$$
Les racines sont $t_1=\frac{8-2}{2}=3$ et $t_2=\frac{8+2}{2}=5$.

**Étape 3 — Conclure.**
Les deux valeurs sont $3$ et $5$. La plus grande est donc $5$.

> **Conclusion.** La plus grande valeur est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
On sait que $(x+y)^2=x^2+2xy+y^2$, donc $x^2+y^2=(x+y)^2-2xy$. En remplaçant, on obtient $20=6^2-2xy$.

**Étape 2 — Isoler xy.**
On a $20=36-2xy$, donc $2xy=36-20=16$, puis $xy=8$.

**Étape 3 — Choisir la proposition.**
La valeur de $xy$ est $8$, ce qui correspond à la proposition C. A donnerait $16$, soit $2xy$ au lieu de $xy$ ; B et D ne correspondent à aucun calcul cohérent.

> **Conclusion.** La bonne réponse est la proposition C : « 8 ».`,
    r`**Étape 1 — Calculer xy.**
On a $x^2+y^2=(x+y)^2-2xy$. Donc $25=7^2-2xy=49-2xy$, d'où $2xy=24$ et $xy=12$. A est vraie et D est fausse.

**Étape 2 — Écrire l'équation.**
Les réels $x$ et $y$ ont pour somme $7$ et pour produit $12$ : ils sont racines de $t^2-7t+12=0$. B est vraie.

**Étape 3 — Résoudre et former les couples.**
Le discriminant vaut $49-48=1$, donc les racines sont $\frac{7-1}{2}=3$ et $\frac{7+1}{2}=4$. Les couples solutions sont $(3\,;4)$ et $(4\,;3)$. C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $xy=12$ », B : « $x$ et $y$ sont racines de $t^2-7t+12=0$ » et C : « Les solutions sont $(3\,;4)$ et $(4\,;3)$ ».`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
On développe $(x+y)^2=x^2+2xy+y^2$, donc $x^2+y^2=(x+y)^2-2xy$. En remplaçant par les valeurs de l'énoncé, on obtient $58=10^2-2xy$.

**Étape 2 — Isoler xy.**
Ainsi $58=100-2xy$, donc $2xy=100-58=42$, puis $xy=21$. On peut aussi vérifier que $x$ et $y$ existent : ils sont racines de $t^2-10t+21=0$, de discriminant $100-84=16>0$.

**Étape 3 — Vérifier.**
Si $xy=21$, alors $x^2+y^2=100-2\times21=100-42=58$, ce qui correspond bien à l'énoncé. Le résultat est cohérent.

> **Conclusion.** La valeur de $xy$ est $\boxed{21}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=9$ et pour produit $P=14$. Ils sont racines de $t^2-9t+14=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=(-9)^2-4\times1\times14=81-56=25$. Les racines sont $t_1=\frac{9-5}{2}=2$ et $t_2=\frac{9+5}{2}=7$.

**Étape 3 — Conclure.**
Les deux valeurs sont $2$ et $7$. La plus grande est donc $7$.

> **Conclusion.** La plus grande valeur est « 7 ».`,
    r`**Étape 1 — Calculer xy.**
On a $x^2+y^2=(x+y)^2-2xy$. Donc $74=12^2-2xy=144-2xy$, d'où $2xy=144-74=70$ et $xy=35$.

**Étape 2 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $12$ et pour produit $35$. Ils sont racines de $t^2-12t+35=0$.

**Étape 3 — Résoudre et conclure.**
Le discriminant vaut $\Delta=144-140=4$. Les racines sont $\frac{12-2}{2}=5$ et $\frac{12+2}{2}=7$. La plus grande valeur est donc $7$.

> **Conclusion.** La plus grande valeur est $\boxed{7}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Ici $S=3$ et $P=5$. Les réels $x$ et $y$ seraient racines de $t^2-3t+5=0$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = (-3)^2 - 4 \times 1 \times 5 = 9 - 20 = -11.$$
Comme $\Delta<0$, l'équation n'admet aucune racine réelle.

**Étape 3 — Conclure.**
Il n'existe donc aucun couple de réels vérifiant le système : le nombre de couples solutions est $0$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « 0 ».`,
    r`**Étape 1 — Rappeler la condition d'existence.**
Le système $x+y=S$ et $xy=P$ admet au moins une solution réelle si et seulement si l'équation $t^2-St+P=0$ a au moins une racine réelle, c'est-à-dire si et seulement si $\Delta=S^2-4P\ge0$.

**Étape 2 — Tester A et B.**
Pour A, $S=5$ et $P=6$ : $\Delta=25-24=1\ge0$, donc A convient. Pour B, $S=4$ et $P=5$ : $\Delta=16-20=-4<0$, donc B ne convient pas.

**Étape 3 — Tester C et D.**
Pour C, $S=6$ et $P=9$ : $\Delta=36-36=0\ge0$, donc C convient. Pour D, $S=2$ et $P=3$ : $\Delta=4-12=-8<0$, donc D ne convient pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $S=5$ et $P=6$ » et C : « $S=6$ et $P=9$ ».`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
On développe $(x+y)^2=x^2+2xy+y^2$, donc $x^2+y^2=(x+y)^2-2xy$. En remplaçant, on obtient $61=11^2-2xy$.

**Étape 2 — Isoler xy.**
Ainsi $61=121-2xy$, donc $2xy=121-61=60$, puis $xy=30$. On peut aussi vérifier que $x$ et $y$ existent : ils sont racines de $t^2-11t+30=0$, de discriminant $121-120=1>0$.

**Étape 3 — Vérifier.**
Avec $xy=30$, on retrouve $x^2+y^2=121-2\times30=121-60=61$. Le résultat est donc cohérent avec l'énoncé.

> **Conclusion.** La valeur de $xy$ est $\boxed{30}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=6$ et pour produit $P=9$. Ils sont racines de $t^2-6t+9=0$.

**Étape 2 — Résoudre l'équation.**
On remarque que $t^2-6t+9=(t-3)^2$. Le discriminant vaut $\Delta=36-36=0$, donc l'équation admet une racine double $t=3$.

**Étape 3 — Former les couples.**
Les deux réels $x$ et $y$ valent donc tous deux $3$. Le seul couple ordonné solution est $(3\,;3)$, soit $1$ couple distinct.

> **Conclusion.** Le nombre de couples solutions est « 1 ».`,
    r`**Étape 1 — Calculer xy.**
On a $x^2+y^2=(x+y)^2-2xy$. Donc $13=5^2-2xy=25-2xy$, d'où $2xy=12$ et $xy=6$.

**Étape 2 — Utiliser l'identité pour les cubes.**
On sait que $x^3+y^3=(x+y)^3-3xy(x+y)$. En remplaçant, on obtient
$$x^3+y^3=5^3-3\times6\times5=125-90=35.$$

**Étape 3 — Vérifier.**
Les réels $x$ et $y$ sont racines de $t^2-5t+6=0$, donc valent $2$ et $3$. On vérifie $2^3+3^3=8+27=35$, ce qui confirme le résultat.

> **Conclusion.** La valeur de $x^3+y^3$ est $\boxed{35}$.`,
    r`**Étape 1 — Calculer xy.**
On a $x^2+y^2=(x+y)^2-2xy$. Donc $10=4^2-2xy=16-2xy$, d'où $2xy=6$ et $xy=3$.

**Étape 2 — Calculer la somme des cubes.**
On utilise $x^3+y^3=(x+y)^3-3xy(x+y)$. Ainsi
$$x^3+y^3=4^3-3\times3\times4=64-36=28.$$

**Étape 3 — Choisir la proposition.**
La valeur obtenue est $28$, ce qui correspond à la proposition A. B et C ne correspondent pas au calcul, et D est la valeur de $(x+y)^3$ sans soustraction.

> **Conclusion.** La bonne réponse est la proposition A : « 28 ».`,
    r`**Étape 1 — Résoudre le système.**
Les réels $x$ et $y$ ont pour somme $5$ et pour produit $4$. Ils sont racines de $t^2-5t+4=0$, dont les racines sont $1$ et $4$. Les couples solutions sont donc $(1\,;4)$ et $(4\,;1)$ : A est vraie.

**Étape 2 — Vérifier B et D.**
On a $x^2+y^2=(x+y)^2-2xy=25-2\times4=17$. B est vraie et D est fausse.

**Étape 3 — Vérifier C.**
On a $x^3+y^3=(x+y)^3-3xy(x+y)=125-3\times4\times5=125-60=65$. C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions sont $(1\,;4)$ et $(4\,;1)$. », B : « $x^2+y^2=17$ » et C : « $x^3+y^3=65$ ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $4$ et pour produit $m$. Ils sont racines de $t^2-4t+m=0$.

**Étape 2 — Condition d'unicité du couple.**
Le système admet un unique couple ordonné solution si et seulement si l'équation admet une racine double, c'est-à-dire si et seulement si son discriminant est nul :
$$\Delta = (-4)^2 - 4 \times 1 \times m = 16 - 4m = 0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $4m=16$, donc $m=4$. L'équation devient $t^2-4t+4=(t-2)^2=0$, de racine double $2$ : le seul couple solution est $(2\,;2)$.

> **Conclusion.** La valeur du paramètre est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $10$ et pour produit $24$. Ils sont racines de $t^2-10t+24=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=(-10)^2-4\times1\times24=100-96=4$. Les racines sont $t_1=\frac{10-2}{2}=4$ et $t_2=\frac{10+2}{2}=6$.

**Étape 3 — Calculer l'écart.**
Comme $y>x$, on a $y=6$ et $x=4$. Donc $y-x=6-4=2$.

> **Conclusion.** L'écart cherché est $\boxed{2}$.`,
  ],
  "1re-second-degre-p7-s1": [
    r`**Étape 1 — Substituer y par x + 1.**
Dans la seconde équation $x^2+y^2=5$, on remplace $y$ par $x+1$. On obtient $x^2+(x+1)^2=5$.

**Étape 2 — Développer et simplifier.**
On développe $(x+1)^2=x^2+2x+1$, donc $x^2+x^2+2x+1=5$, soit $2x^2+2x-4=0$. En divisant par $2$, on obtient $x^2+x-2=0$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B a un signe constant faux, C un signe de $x$ faux et D oublie la division par $2$ ainsi que le terme constant. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+x-2=0$ ».`,
    r`**Étape 1 — Obtenir l'équation en x.**
En substituant $y=x+1$ dans $x^2+y^2=5$, on obtient $x^2+(x+1)^2=5$, soit $2x^2+2x-4=0$, puis $x^2+x-2=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=1^2-4\times1\times(-2)=1+8=9$. Les solutions sont $x_1=\frac{-1-3}{2}=-2$ et $x_2=\frac{-1+3}{2}=1$.

**Étape 3 — Conclure.**
Les valeurs possibles de $x$ sont $-2$ et $1$. La plus grande est donc $1$.

> **Conclusion.** La plus grande valeur de $x$ est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre en x.**
La substitution $y=x+1$ donne $x^2+(x+1)^2=5$, soit $x^2+x-2=0$. Le discriminant vaut $9$, donc $x=-2$ ou $x=1$.

**Étape 2 — Calculer les ordonnées.**
Pour $x=1$, on a $y=x+1=2$, d'où le couple $(1\,;2)$. Pour $x=-2$, on a $y=-2+1=-1$, d'où le couple $(-2\,;-1)$.

**Étape 3 — Choisir la proposition.**
Les deux couples solutions sont $(1\,;2)$ et $(-2\,;-1)$, ce qui correspond à la proposition B. A et C n'en donnent qu'un seul, D échange les coordonnées du second couple.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;2)$ et $(-2\,;-1)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La méthode par substitution consiste à remplacer $y$ par son expression $x+1$ dans la seconde équation : A est vraie. On obtient alors $x^2+(x+1)^2=5$ : B est vraie.

**Étape 2 — Vérifier C.**
Après développement, on obtient une équation du second degré en $x$, qu'on résout par discriminant ou factorisation : C est vraie.

**Étape 3 — Éliminer D.**
De $y=x+1$, on tire $x=y-1$ et non $x=y+1$. Remplacer $x$ par $y+1$ dans la seconde équation serait donc incorrect : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On remplace $y$ par $x+1$ dans la seconde équation. », B : « On obtient $x^2+(x+1)^2=5$. » et C : « On résout l'équation du second degré obtenue en $x$. ».`,
    r`**Étape 1 — Obtenir l'équation en x.**
En substituant $y=x+1$ dans $x^2+y^2=5$, on obtient $x^2+(x+1)^2=5$. En développant, $x^2+x^2+2x+1=5$, donc $2x^2+2x-4=0$, puis $x^2+x-2=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=1^2-4\times1\times(-2)=1+8=9$. Les solutions sont $x=\frac{-1-3}{2}=-2$ et $x=\frac{-1+3}{2}=1$.

**Étape 3 — Conclure.**
Les valeurs possibles de $x$ sont $-2$ et $1$. La plus petite est donc $-2$. On vérifie que pour $x=-2$, $y=-1$ et $(-2)^2+(-1)^2=5$.

> **Conclusion.** La plus petite valeur de $x$ est « -2 ».`,
    r`**Étape 1 — Substituer y par 2x.**
Dans $x^2+y^2=5$, on remplace $y$ par $2x$. On obtient $x^2+(2x)^2=5$, soit $x^2+4x^2=5$, donc $5x^2=5$.

**Étape 2 — Résoudre.**
Ainsi $x^2=1$, ce qui donne $x=-1$ ou $x=1$. Pour $x=1$, $y=2$ ; pour $x=-1$, $y=-2$. Les couples solutions sont donc $(1\,;2)$ et $(-1\,;-2)$.

**Étape 3 — Conclure.**
Les valeurs possibles de $x$ sont $-1$ et $1$. La plus grande est donc $1$.

> **Conclusion.** La plus grande valeur de $x$ est $\boxed{1}$.`,
    r`**Étape 1 — Substituer y par x - 1.**
Dans $x^2+y^2=5$, on remplace $y$ par $x-1$. On obtient $x^2+(x-1)^2=5$.

**Étape 2 — Développer et simplifier.**
On a $x^2+x^2-2x+1=5$, donc $2x^2-2x-4=0$, puis en divisant par $2$, $x^2-x-2=0$. Le discriminant vaut $\Delta=1+8=9$, donc $x=\frac{1-3}{2}=-1$ ou $x=\frac{1+3}{2}=2$.

**Étape 3 — Calculer les ordonnées et choisir.**
Pour $x=2$, $y=2-1=1$, d'où $(2\,;1)$. Pour $x=-1$, $y=-1-1=-2$, d'où $(-1\,;-2)$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\,;1)$ et $(-1\,;-2)$ ».`,
    r`**Étape 1 — Vérifier A.**
En substituant $y=x-1$ dans $x^2+y^2=5$, on obtient $x^2+(x-1)^2=5$, soit $2x^2-2x-4=0$, puis $x^2-x-2=0$. A est vraie.

**Étape 2 — Vérifier B.**
Les racines de $x^2-x-2=0$ sont $x=2$ et $x=-1$. Les ordonnées correspondantes sont $y=1$ et $y=-2$, d'où les couples $(2\,;1)$ et $(-1\,;-2)$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme des valeurs de $x$ solutions vaut $2+(-1)=1$ : C est vraie. Le système admet bien deux solutions, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En substituant, on obtient $x^2-x-2=0$. », B : « Les solutions sont $(2\,;1)$ et $(-1\,;-2)$. » et C : « La somme des valeurs de $x$ solutions vaut $1$. ».`,
    r`**Étape 1 — Substituer y par x + 2.**
Dans l'équation $xy=3$, on remplace $y$ par $x+2$. On obtient $x(x+2)=3$, soit $x^2+2x-3=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=2^2-4\times1\times(-3)=4+12=16$. Les solutions sont $x=\frac{-2-4}{2}=-3$ et $x=\frac{-2+4}{2}=1$.

**Étape 3 — Conclure.**
Les valeurs possibles de $x$ sont $-3$ et $1$. La plus grande est donc $1$.

> **Conclusion.** La plus grande valeur de $x$ est $\boxed{1}$.`,
    r`**Étape 1 — Substituer y par 3x.**
Dans $x^2+y^2=10$, on remplace $y$ par $3x$. On obtient $x^2+(3x)^2=10$, soit $x^2+9x^2=10$.

**Étape 2 — Résoudre.**
Ainsi $10x^2=10$, donc $x^2=1$, ce qui donne $x=1$ ou $x=-1$. Pour $x=1$, $y=3$ ; pour $x=-1$, $y=-3$.

**Étape 3 — Compter les couples.**
Les couples solutions sont $(1\,;3)$ et $(-1\,;-3)$, soit $2$ couples ordonnés distincts.

> **Conclusion.** Le système admet « 2 » couples solutions.`,
    r`**Étape 1 — Substituer y par x + 3.**
Dans $x^2+y^2=17$, on remplace $y$ par $x+3$. On obtient $x^2+(x+3)^2=17$, soit $2x^2+6x+9=17$.

**Étape 2 — Résoudre en x.**
On simplifie : $2x^2+6x-8=0$, puis $x^2+3x-4=0$. Le discriminant vaut $\Delta=9+16=25$, donc $x=\frac{-3-5}{2}=-4$ ou $x=\frac{-3+5}{2}=1$.

**Étape 3 — Calculer les ordonnées et leur somme.**
Pour $x=-4$, $y=-4+3=-1$. Pour $x=1$, $y=1+3=4$. La somme des valeurs de $y$ est donc $4+(-1)=3$.

> **Conclusion.** La somme des ordonnées est $\boxed{3}$.`,
    r`**Étape 1 — Résoudre en x.**
La substitution $y=x+3$ donne $x^2+(x+3)^2=17$, soit $x^2+3x-4=0$. Les racines sont $x=1$ et $x=-4$.

**Étape 2 — Calculer les ordonnées.**
Pour $x=1$, $y=1+3=4$, d'où $(1\,;4)$. Pour $x=-4$, $y=-4+3=-1$, d'où $(-4\,;-1)$.

**Étape 3 — Choisir la proposition.**
Les couples solutions sont $(1\,;4)$ et $(-4\,;-1)$, ce qui correspond à la proposition D. A échange les coordonnées du second couple, B et C n'en donnent qu'un seul.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;4)$ et $(-4\,;-1)$ ».`,
    r`**Étape 1 — Vérifier A.**
En substituant $y=x+3$ dans $x^2+y^2=17$, on obtient $x^2+(x+3)^2=17$, soit $2x^2+6x-8=0$, puis $x^2+3x-4=0$. A est vraie.

**Étape 2 — Vérifier B.**
Les racines de $x^2+3x-4=0$ sont $x=1$ et $x=-4$. Les ordonnées sont $y=4$ et $y=-1$, d'où les couples $(1\,;4)$ et $(-4\,;-1)$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme des valeurs de $x$ solutions vaut $1+(-4)=-3$ : C est vraie. Le système admet deux solutions, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En substituant, on obtient $x^2+3x-4=0$. », B : « Les solutions sont $(1\,;4)$ et $(-4\,;-1)$. » et C : « La somme des valeurs de $x$ solutions vaut $-3$. ».`,
    r`**Étape 1 — Substituer y par 2x - 1.**
Dans $x^2+y^2=2$, on remplace $y$ par $2x-1$. On obtient $x^2+(2x-1)^2=2$.

**Étape 2 — Développer et simplifier.**
On a $x^2+4x^2-4x+1=2$, donc $5x^2-4x-1=0$. Le discriminant vaut $\Delta=(-4)^2-4\times5\times(-1)=16+20=36$.

**Étape 3 — Calculer les racines et leur somme.**
Les solutions sont $x=\frac{4-6}{10}=-\frac15$ et $x=\frac{4+6}{10}=1$. Leur somme vaut $1-\frac15=\frac45=0.8$.

> **Conclusion.** La somme des abscisses est $\boxed{0.8}$.`,
    r`**Étape 1 — Substituer y par x + 1.**
Dans l'équation $xy=6$, on remplace $y$ par $x+1$. On obtient $x(x+1)=6$, soit $x^2+x-6=0$.

**Étape 2 — Résoudre l'équation.**
Le discriminant vaut $\Delta=1^2-4\times1\times(-6)=1+24=25$. Les solutions sont $x=\frac{-1-5}{2}=-3$ et $x=\frac{-1+5}{2}=2$.

**Étape 3 — Conclure.**
Les valeurs possibles de $x$ sont $-3$ et $2$. La plus petite est donc $-3$.

> **Conclusion.** La plus petite valeur de $x$ est « -3 ».`,
    r`**Étape 1 — Substituer y par x + 1.**
Dans $x^2+y^2=25$, on remplace $y$ par $x+1$. On obtient $x^2+(x+1)^2=25$, soit $2x^2+2x+1=25$.

**Étape 2 — Résoudre en x.**
On simplifie : $2x^2+2x-24=0$, puis $x^2+x-12=0$. Le discriminant vaut $\Delta=1+48=49$, donc $x=\frac{-1-7}{2}=-4$ ou $x=\frac{-1+7}{2}=3$.

**Étape 3 — Calculer la somme.**
Les valeurs de $x$ solutions sont $-4$ et $3$. Leur somme vaut $-4+3=-1$.

> **Conclusion.** La somme des abscisses est $\boxed{-1}$.`,
    r`**Étape 1 — Résoudre en x.**
La substitution $y=x+1$ donne $x^2+(x+1)^2=25$, soit $x^2+x-12=0$. Les racines sont $x=3$ et $x=-4$.

**Étape 2 — Calculer les ordonnées.**
Pour $x=3$, $y=3+1=4$, d'où $(3\,;4)$. Pour $x=-4$, $y=-4+1=-3$, d'où $(-4\,;-3)$.

**Étape 3 — Choisir la proposition.**
Les couples solutions sont $(3\,;4)$ et $(-4\,;-3)$, ce qui correspond à la proposition A. B échange les coordonnées du second couple, C et D n'en donnent qu'un seul.

> **Conclusion.** La bonne réponse est la proposition A : « $(3\,;4)$ et $(-4\,;-3)$ ».`,
    r`**Étape 1 — Vérifier A.**
En substituant $y=x+1$ dans $x^2+y^2=25$, on obtient $x^2+(x+1)^2=25$, soit $2x^2+2x-24=0$, puis $x^2+x-12=0$. A est vraie.

**Étape 2 — Vérifier B.**
Les racines de $x^2+x-12=0$ sont $x=3$ et $x=-4$. Les ordonnées sont $y=4$ et $y=-3$, d'où les couples $(3\,;4)$ et $(-4\,;-3)$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme des valeurs de $x$ solutions vaut $3+(-4)=-1$ : C est vraie. Le système admet deux solutions, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En substituant, on obtient $x^2+x-12=0$. », B : « Les solutions sont $(3\,;4)$ et $(-4\,;-3)$. » et C : « La somme des valeurs de $x$ solutions vaut $-1$. ».`,
    r`**Étape 1 — Substituer y par x + 1.**
Dans $x^2+y^2=m$, on remplace $y$ par $x+1$. On obtient $x^2+(x+1)^2=m$, soit $2x^2+2x+1-m=0$.

**Étape 2 — Écrire la condition d'unicité.**
Le système admet un unique couple solution si et seulement si cette équation du second degré admet une racine double, c'est-à-dire si son discriminant est nul :
$$\Delta = 2^2 - 4 \times 2 \times (1-m) = 4 - 8(1-m) = 8m - 4.$$

**Étape 3 — Résoudre et vérifier.**
On a $8m-4=0$, donc $m=\frac12=0.5$. Pour $m=0.5$, l'équation devient $2x^2+2x+0.5=0$, soit $(2x+1)^2=0$, de racine double $x=-0.5$ ; alors $y=0.5$, ce qui donne un unique couple.

> **Conclusion.** La valeur du paramètre est $\boxed{0.5}$.`,
    r`**Étape 1 — Substituer y par 2x.**
Dans $x^2+y^2=20$, on remplace $y$ par $2x$. On obtient $x^2+(2x)^2=20$, soit $x^2+4x^2=20$.

**Étape 2 — Résoudre en x.**
Ainsi $5x^2=20$, donc $x^2=4$, ce qui donne $x=2$ ou $x=-2$.

**Étape 3 — Calculer les ordonnées et conclure.**
Pour $x=2$, $y=2\times2=4$. Pour $x=-2$, $y=2\times(-2)=-4$. La plus grande valeur de $y$ est donc $4$.

> **Conclusion.** La plus grande ordonnée est « 4 ».`,
  ],
  "1re-second-degre-p7-s2": [
    r`**Étape 1 — Reconnaître la forme biquarrée.**
L'équation $x^4-5x^2+4=0$ est de la forme $ax^4+bx^2+c=0$ avec $a=1$, $b=-5$ et $c=4$. On pose $X=x^2$, avec la contrainte $X\ge0$.

**Étape 2 — Écrire l'équation en X.**
En remplaçant $x^4$ par $X^2$ et $x^2$ par $X$, on obtient $X^2-5X+4=0$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B poserait $X=x^4$, ce qui ne ramène pas à une équation du second degré en $X$. C et D ne font pas apparaître $x^2$ comme une seule variable. Seule la substitution $X=x^2$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $X=x^2$ ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2$, avec $X\ge0$. L'équation $x^4-5x^2+4=0$ devient $X^2-5X+4=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-5)^2-4\times1\times4=25-16=9$. Les racines sont $X=\frac{5-3}{2}=1$ et $X=\frac{5+3}{2}=4$. Elles sont toutes deux positives, donc acceptables.

**Étape 3 — Revenir à x.**
$X=1$ donne $x^2=1$, soit $x=-1$ ou $x=1$. $X=4$ donne $x^2=4$, soit $x=-2$ ou $x=2$. Il y a donc $4$ solutions réelles.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions réelles.`,
    r`**Étape 1 — Résoudre en X.**
Avec $X=x^2\ge0$, l'équation devient $X^2-5X+4=0$. Ses racines sont $X=1$ et $X=4$, toutes deux positives.

**Étape 2 — Revenir à x.**
$X=1$ donne $x^2=1$, donc $x=-1$ ou $x=1$. $X=4$ donne $x^2=4$, donc $x=-2$ ou $x=2$.

**Étape 3 — Choisir la proposition.**
L'ensemble des solutions est $\{-2\,;-1\,;1\,;2\}$, ce qui correspond à la proposition B. A oublie les solutions issues de $X=4$, C oublie celles issues de $X=1$, D utilise les valeurs de $X$ au lieu de $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-2\,;-1\,;1\,;2\}$ ».`,
    r`**Étape 1 — Vérifier A.**
L'équation $x^4-3x^2+2=0$ est de la forme $ax^4+bx^2+c=0$ avec $a=1$, $b=-3$ et $c=2$ : A est biquarrée.

**Étape 2 — Éliminer B.**
L'équation $x^4+2x^3-1=0$ contient un terme en $x^3$ : elle n'est pas de la forme $ax^4+bx^2+c=0$. B n'est pas biquarrée.

**Étape 3 — Vérifier C et D.**
$2x^4-x^2-1=0$ est biquarrée avec $a=2$, $b=-1$, $c=-1$ : C convient. $x^4-5=0$ est biquarrée avec $a=1$, $b=0$, $c=-5$ : D convient.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x^4-3x^2+2=0$ », C : « $2x^4-x^2-1=0$ » et D : « $x^4-5=0$ ».`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x^2\ge0$. L'équation $x^4-5x^2+4=0$ devient $X^2-5X+4=0$. Son discriminant vaut $\Delta=(-5)^2-4\times1\times4=25-16=9$, donc ses racines sont $X=\frac{5-3}{2}=1$ et $X=\frac{5+3}{2}=4$, toutes deux positives.

**Étape 2 — Revenir à x.**
$X=1$ donne $x^2=1$, soit $x=\pm1$, et $X=4$ donne $x^2=4$, soit $x=\pm2$. Les solutions réelles sont donc $-2$, $-1$, $1$ et $2$.

**Étape 3 — Conclure.**
La plus grande de ces quatre solutions est $2$.

> **Conclusion.** La plus grande solution est « 2 ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-13x^2+36=0$ devient $X^2-13X+36=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-13)^2-4\times1\times36=169-144=25$. Les racines sont $X=\frac{13-5}{2}=4$ et $X=\frac{13+5}{2}=9$. Elles sont positives.

**Étape 3 — Revenir à x.**
$X=4$ donne $x=\pm2$ et $X=9$ donne $x=\pm3$. La plus grande solution réelle est donc $3$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4+x^2-6=0$ devient $X^2+X-6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=1^2-4\times1\times(-6)=1+24=25$. Les racines sont $X=\frac{-1-5}{2}=-3$ et $X=\frac{-1+5}{2}=2$.

**Étape 3 — Rejeter la racine négative et revenir à x.**
La racine $X=-3$ est rejetée car $X=x^2\ge0$. Seule $X=2$ convient, donc $x^2=2$, soit $x=-\sqrt2$ ou $x=\sqrt2$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-\sqrt2\,;\sqrt2\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Avec $X=x^2$, l'équation $x^4+x^2-6=0$ devient $X^2+X-6=0$ : A est vraie. Le discriminant vaut $25$, donc les racines en $X$ sont $\frac{-1-5}{2}=-3$ et $\frac{-1+5}{2}=2$ : B est vraie.

**Étape 2 — Vérifier C.**
Comme $X=x^2\ge0$, la racine $X=-3$ est rejetée : C est vraie.

**Étape 3 — Éliminer D.**
Seule $X=2$ est acceptable, donc $x^2=2$ et $x=\pm\sqrt2$. Les valeurs $\pm\sqrt3$ proviendraient de $X=3$, qui n'est pas racine. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=x^2$, on obtient $X^2+X-6=0$. », B : « Les racines en $X$ sont $2$ et $-3$. » et C : « La racine $X=-3$ est rejetée car $X$ doit être positif ou nul. ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-7x^2+12=0$ devient $X^2-7X+12=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-7)^2-4\times1\times12=49-48=1$. Les racines sont $X=\frac{7-1}{2}=3$ et $X=\frac{7+1}{2}=4$, toutes deux positives.

**Étape 3 — Revenir à x.**
$X=3$ donne $x=\pm\sqrt3$ et $X=4$ donne $x=\pm2$. La plus grande solution réelle est donc $2$.

> **Conclusion.** La plus grande solution est $\boxed{2}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4+x^2-6=0$ devient $X^2+X-6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=1+24=25$. Les racines sont $X=\frac{-1-5}{2}=-3$ et $X=\frac{-1+5}{2}=2$.

**Étape 3 — Revenir à x et compter.**
La racine $X=-3$ est rejetée. La racine $X=2$ donne $x^2=2$, soit $x=-\sqrt2$ ou $x=\sqrt2$. Il y a donc $2$ solutions réelles.

> **Conclusion.** L'équation admet « 2 » solutions réelles.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-10x^2+9=0$ devient $X^2-10X+9=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-10)^2-4\times1\times9=100-36=64$. Les racines sont $X=\frac{10-8}{2}=1$ et $X=\frac{10+8}{2}=9$, toutes deux positives.

**Étape 3 — Revenir à x et calculer la somme des carrés.**
$X=1$ donne $x=\pm1$ et $X=9$ donne $x=\pm3$. Les carrés des solutions sont $1$, $1$, $9$ et $9$, dont la somme vaut $1+1+9+9=20$.

> **Conclusion.** La somme des carrés des solutions est $\boxed{20}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4+2x^2+1=0$ devient $X^2+2X+1=0$.

**Étape 2 — Résoudre en X.**
On reconnaît $(X+1)^2=0$, donc $X=-1$. Le discriminant vaut $\Delta=4-4=0$, ce qui confirme la racine double $X=-1$.

**Étape 3 — Rejeter la racine et choisir.**
La racine $X=-1$ est négative, donc rejetée car $X=x^2\ge0$. L'équation n'admet aucune solution réelle, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « aucune solution réelle ».`,
    r`**Étape 1 — Vérifier A et B.**
Avec $X=x^2$, l'équation $x^4-10x^2+9=0$ devient $X^2-10X+9=0$ : A est vraie. Le discriminant vaut $64$, donc les racines sont $X=\frac{10-8}{2}=1$ et $X=\frac{10+8}{2}=9$ : B est vraie.

**Étape 2 — Vérifier C.**
$X=1$ donne $x=\pm1$ et $X=9$ donne $x=\pm3$. Les solutions sont donc $x=\pm1$ et $x=\pm3$ : C est vraie.

**Étape 3 — Éliminer D.**
La somme des solutions réelles vaut $(-3)+(-1)+1+3=0$, et non $4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=x^2$, on obtient $X^2-10X+9=0$. », B : « Les racines en $X$ sont $1$ et $9$. » et C : « Les solutions sont $x=\pm1$ et $x=\pm3$. ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-4x^2=0$ devient $X^2-4X=0$.

**Étape 2 — Résoudre en X.**
On factorise : $X(X-4)=0$, donc $X=0$ ou $X=4$. Les deux racines sont positives ou nulles, donc acceptables.

**Étape 3 — Revenir à x.**
$X=0$ donne $x^2=0$, soit $x=0$. $X=4$ donne $x^2=4$, soit $x=-2$ ou $x=2$. Les solutions sont $-2$, $0$ et $2$, soit $3$ solutions réelles.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x^2\ge0$. L'équation $x^4-4x^2=0$ devient $X^2-4X=0$. On factorise par $X$ : $X(X-4)=0$, donc les racines sont $X=0$ et $X=4$. Le discriminant vaut $\Delta=(-4)^2-4\times1\times0=16$, ce qui redonne $X=\frac{4-4}{2}=0$ et $X=\frac{4+4}{2}=4$.

**Étape 2 — Revenir à x.**
$X=0$ donne $x^2=0$, soit $x=0$ seulement. $X=4$ donne $x^2=4$, soit $x=-2$ ou $x=2$. Les solutions réelles sont donc $-2$, $0$ et $2$.

**Étape 3 — Calculer la somme.**
La somme de toutes les solutions vaut $(-2)+0+2=0$. Les termes $-2$ et $2$ s'annulent, et $0$ ne change pas le résultat.

> **Conclusion.** La somme des solutions réelles est « 0 ».`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x^2\ge0$. L'équation $x^4-5x^2+4=0$ devient $X^2-5X+4=0$, de racines $X=1$ et $X=4$, toutes deux positives.

**Étape 2 — Revenir à x.**
$X=1$ donne $x=\pm1$ et $X=4$ donne $x=\pm2$. Les solutions réelles sont $-2$, $-1$, $1$ et $2$.

**Étape 3 — Calculer la somme des carrés.**
Les carrés sont $(-2)^2=4$, $(-1)^2=1$, $1^2=1$ et $2^2=4$. Leur somme vaut $4+1+1+4=10$.

> **Conclusion.** La somme des carrés des solutions est $\boxed{10}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-6x^2+8=0$ devient $X^2-6X+8=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-6)^2-4\times1\times8=36-32=4$. Les racines sont $X=\frac{6-2}{2}=2$ et $X=\frac{6+2}{2}=4$, toutes deux positives.

**Étape 3 — Revenir à x et choisir.**
$X=2$ donne $x=\pm\sqrt2$ et $X=4$ donne $x=\pm2$. L'ensemble des solutions est $\{-\sqrt2\,;\sqrt2\,;-2\,;2\}$, ce qui correspond à la proposition A. B et C oublient des solutions, D ajoute des valeurs étrangères.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-\sqrt2\,;\sqrt2\,;-2\,;2\}$ ».`,
    r`**Étape 1 — Vérifier A.**
Avec $X=x^2$, l'équation $x^4-6x^2+8=0$ devient $X^2-6X+8=0$. Le discriminant vaut $4$, donc les racines sont $X=\frac{6-2}{2}=2$ et $X=\frac{6+2}{2}=4$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$X=2$ donne $x=\pm\sqrt2$ et $X=4$ donne $x=\pm2$. Les solutions sont donc $x=\pm\sqrt2$ et $x=\pm2$, soit $4$ solutions réelles : B et C sont vraies.

**Étape 3 — Éliminer D.**
La racine $X=2$ est positive, donc elle est acceptable et ne doit pas être rejetée. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les racines en $X$ sont $2$ et $4$. », B : « Les solutions sont $x=\pm\sqrt2$ et $x=\pm2$. » et C : « Le nombre de solutions réelles est $4$. ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-5x^2+m=0$ devient $X^2-5X+m=0$.

**Étape 2 — Condition pour quatre solutions distinctes.**
Pour obtenir exactement quatre solutions réelles distinctes en $x$, l'équation en $X$ doit avoir deux racines réelles distinctes strictement positives. Le discriminant doit donc être strictement positif :
$$\Delta = (-5)^2 - 4 \times 1 \times m = 25 - 4m > 0,$$
soit $m<\frac{25}{4}=6.25$. De plus, le produit des racines vaut $m$ et la somme vaut $5>0$ : il faut donc $m>0$.

**Étape 3 — Trouver le plus grand entier.**
Les valeurs réelles de $m$ convenant sont $0<m<6.25$. Le plus grand entier $m$ est donc $6$. Pour $m=6$, l'équation en $X$ est $X^2-5X+6=0$, de racines $2$ et $3$, positives, d'où quatre solutions $x=\pm\sqrt2$ et $x=\pm\sqrt3$.

> **Conclusion.** Le plus grand entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x^2\ge0$. L'équation $x^4-6x^2+8=0$ devient $X^2-6X+8=0$, de racines $X=2$ et $X=4$, toutes deux positives.

**Étape 2 — Revenir à x.**
$X=2$ donne $x=\pm\sqrt2$ et $X=4$ donne $x=\pm2$. Les solutions réelles sont $-\sqrt2$, $\sqrt2$, $-2$ et $2$.

**Étape 3 — Calculer le produit.**
Le produit vaut $(-\sqrt2)\times\sqrt2\times(-2)\times2=(-2)\times(-4)=8$.

> **Conclusion.** Le produit des solutions réelles est « 8 ».`,
  ],
  "1re-second-degre-p7-s3": [
    r`**Étape 1 — Repérer l'expression répétée.**
Dans l'équation $(x+1)^2-3(x+1)+2=0$, l'expression $x+1$ apparaît deux fois : au carré et au premier degré. On pose donc $X=x+1$.

**Étape 2 — Écrire l'équation en X.**
En remplaçant $x+1$ par $X$, l'équation devient $X^2-3X+2=0$, qui est bien une équation du second degré en $X$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B poserait $X=x-1$, ce qui ne fait pas apparaître $x+1$ comme une seule variable. C ferait apparaître $x^2$ et non $x+1$. D ne simplifie pas l'équation. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $X=x+1$ ».`,
    r`**Étape 1 — Poser X = x + 1.**
L'expression $x+1$ se répète dans l'équation $(x+1)^2-3(x+1)+2=0$. On pose $X=x+1$, ce qui donne $X^2-3X+2=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times2=9-8=1$. Les racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$.

**Étape 3 — Revenir à x.**
$X=1$ donne $x+1=1$, soit $x=0$. $X=2$ donne $x+1=2$, soit $x=1$. La plus grande solution est donc $1$.

> **Conclusion.** La plus grande solution est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x+1$. L'équation devient $X^2-3X+2=0$, de discriminant $9-8=1$, donc de racines $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$.

**Étape 2 — Revenir à x.**
$X=1$ donne $x+1=1$, soit $x=0$. $X=2$ donne $x+1=2$, soit $x=1$. L'ensemble des solutions est donc $\{0\,;1\}$.

**Étape 3 — Choisir la proposition.**
L'ensemble $\{0\,;1\}$ correspond à la proposition C. A donne les valeurs de $X$ et non de $x$, B et D contiennent des valeurs qui ne vérifient pas l'équation.

> **Conclusion.** La bonne réponse est la proposition C : « $\{0\,;1\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En posant $X=x+1$, l'équation $(x+1)^2-3(x+1)+2=0$ devient $X^2-3X+2=0$ : A est vraie. Son discriminant vaut $9-8=1$, donc ses racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$ : B est vraie.

**Étape 2 — Vérifier C.**
$X=1$ donne $x+1=1$, soit $x=0$. $X=2$ donne $x+1=2$, soit $x=1$. Les solutions en $x$ sont donc $0$ et $1$ : C est vraie.

**Étape 3 — Éliminer D.**
Les solutions sont $0$ et $1$, et non $1$ et $2$ : D est fausse, car $1$ et $2$ sont les valeurs de $X$ et non celles de $x$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=x+1$, on obtient $X^2-3X+2=0$. », B : « Les racines en $X$ sont $1$ et $2$. » et C : « Les solutions en $x$ sont $0$ et $1$. ».`,
    r`**Étape 1 — Poser X = x + 1.**
On reconnaît l'expression répétée $x+1$. En posant $X=x+1$, l'équation $(x+1)^2-3(x+1)+2=0$ devient $X^2-3X+2=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times2=9-8=1$. Les racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$.

**Étape 3 — Revenir à x et conclure.**
$X=1$ donne $x+1=1$, soit $x=0$. $X=2$ donne $x+1=2$, soit $x=1$. La plus petite des deux solutions est donc $0$.

> **Conclusion.** La plus petite solution est « 0 ».`,
    r`**Étape 1 — Poser X = x - 2.**
L'expression $x-2$ se répète dans l'équation $(x-2)^2-4(x-2)+3=0$. On pose $X=x-2$, ce qui donne $X^2-4X+3=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-4)^2-4\times1\times3=16-12=4$. Les racines sont $X=\frac{4-2}{2}=1$ et $X=\frac{4+2}{2}=3$.

**Étape 3 — Revenir à x.**
$X=1$ donne $x-2=1$, soit $x=3$. $X=3$ donne $x-2=3$, soit $x=5$. La plus grande solution est donc $5$.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=x-2$. L'équation devient $X^2-4X+3=0$, de discriminant $16-12=4$, donc de racines $X=\frac{4-2}{2}=1$ et $X=\frac{4+2}{2}=3$.

**Étape 2 — Revenir à x.**
$X=1$ donne $x-2=1$, soit $x=3$. $X=3$ donne $x-2=3$, soit $x=5$. L'ensemble des solutions est donc $\{3\,;5\}$.

**Étape 3 — Choisir la proposition.**
L'ensemble $\{3\,;5\}$ correspond à la proposition B. A donne les valeurs de $X$ et non de $x$, C mélange une valeur de $X$ et une valeur de $x$, D ne vérifie pas l'équation.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\,;5\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En posant $X=x-2$, l'équation $(x-2)^2-4(x-2)+3=0$ devient $X^2-4X+3=0$ : A est vraie. Son discriminant vaut $16-12=4$, donc ses racines sont $X=\frac{4-2}{2}=1$ et $X=\frac{4+2}{2}=3$ : B est vraie.

**Étape 2 — Vérifier C.**
$X=1$ donne $x-2=1$, soit $x=3$. $X=3$ donne $x-2=3$, soit $x=5$. Les solutions en $x$ sont donc $3$ et $5$ : C est vraie.

**Étape 3 — Éliminer D.**
La correspondance $x\mapsto x-2$ est affine de coefficient $1$ non nul : elle est bijective. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=x-2$, on obtient $X^2-4X+3=0$. », B : « Les racines en $X$ sont $1$ et $3$. » et C : « Les solutions en $x$ sont $3$ et $5$. ».`,
    r`**Étape 1 — Poser X = 2x - 1.**
L'expression $2x-1$ se répète dans l'équation $(2x-1)^2-5(2x-1)+6=0$. On pose $X=2x-1$, ce qui donne $X^2-5X+6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-5)^2-4\times1\times6=25-24=1$. Les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$.

**Étape 3 — Revenir à x.**
$X=2$ donne $2x-1=2$, soit $2x=3$ et $x=\frac32$. $X=3$ donne $2x-1=3$, soit $2x=4$ et $x=2$. La plus grande solution est donc $2$.

> **Conclusion.** La plus grande solution est $\boxed{2}$.`,
    r`**Étape 1 — Poser X = 2x - 1.**
On reconnaît l'expression répétée $2x-1$. En posant $X=2x-1$, l'équation $(2x-1)^2-5(2x-1)+6=0$ devient $X^2-5X+6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=25-24=1$. Les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$.

**Étape 3 — Revenir à x et conclure.**
$X=2$ donne $2x-1=2$, soit $x=\frac32$. $X=3$ donne $2x-1=3$, soit $x=2$. La plus petite des deux solutions est donc $\frac32$.

> **Conclusion.** La plus petite solution est « 3/2 » (soit $1.5$).`,
    r`**Étape 1 — Poser X = racine de x.**
L'équation $(\sqrt{x})^2-3\sqrt{x}+2=0$ n'est définie que pour $x\ge0$. On pose $X=\sqrt{x}$, avec $X\ge0$, et on obtient $X^2-3X+2=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times2=9-8=1$. Les racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$, toutes deux positives ou nulles, donc acceptables.

**Étape 3 — Revenir à x.**
$X=1$ donne $\sqrt{x}=1$, soit $x=1$. $X=2$ donne $\sqrt{x}=2$, soit $x=4$. La plus grande solution est donc $4$.

> **Conclusion.** La plus grande solution est $\boxed{4}$.`,
    r`**Étape 1 — Résoudre en X.**
On pose $X=\sqrt{x}$ avec $X\ge0$ et $x\ge0$. L'équation devient $X^2-3X+2=0$, de discriminant $9-8=1$, donc de racines $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$, toutes deux acceptables.

**Étape 2 — Revenir à x.**
$X=1$ donne $\sqrt{x}=1$, soit $x=1$. $X=2$ donne $\sqrt{x}=2$, soit $x=4$. L'ensemble des solutions est donc $\{1\,;4\}$.

**Étape 3 — Choisir la proposition.**
L'ensemble $\{1\,;4\}$ correspond à la proposition D. A donne les valeurs de $X$ et non de $x$, B et C contiennent des valeurs qui ne vérifient pas l'équation.

> **Conclusion.** La bonne réponse est la proposition D : « $\{1\,;4\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En posant $X=\sqrt{x}$, l'équation $(\sqrt{x})^2-3\sqrt{x}+2=0$ devient $X^2-3X+2=0$ : A est vraie. La racine carrée impose $x\ge0$, et $X=\sqrt{x}$ impose $X\ge0$ : B est vraie.

**Étape 2 — Vérifier C.**
Le discriminant de $X^2-3X+2=0$ vaut $9-8=1$, donc $X=1$ ou $X=2$. Alors $\sqrt{x}=1$ donne $x=1$ et $\sqrt{x}=2$ donne $x=4$. Les solutions sont $1$ et $4$ : C est vraie.

**Étape 3 — Éliminer D.**
La valeur $x=-1$ est impossible car la racine carrée $\sqrt{x}$ n'est pas définie pour $x<0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=\sqrt{x}$, on obtient $X^2-3X+2=0$. », B : « La contrainte est $X\ge0$ et $x\ge0$. » et C : « Les solutions en $x$ sont $1$ et $4$. ».`,
    r`**Étape 1 — Poser X = racine de x.**
L'équation $(\sqrt{x})^2-5\sqrt{x}+6=0$ impose $x\ge0$. On pose $X=\sqrt{x}$, avec $X\ge0$, et on obtient $X^2-5X+6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-5)^2-4\times1\times6=25-24=1$. Les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$, toutes deux positives, donc acceptables.

**Étape 3 — Revenir à x.**
$X=2$ donne $\sqrt{x}=2$, soit $x=4$. $X=3$ donne $\sqrt{x}=3$, soit $x=9$. La plus grande solution est donc $9$.

> **Conclusion.** La plus grande solution est $\boxed{9}$.`,
    r`**Étape 1 — Poser X = racine de x.**
On se place sur $x\ge0$ et on pose $X=\sqrt{x}$, avec $X\ge0$. L'équation $(\sqrt{x})^2-5\sqrt{x}+6=0$ devient $X^2-5X+6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=25-24=1$. Les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$, toutes deux positives ou nulles.

**Étape 3 — Revenir à x et conclure.**
$X=2$ donne $\sqrt{x}=2$, soit $x=4$. $X=3$ donne $\sqrt{x}=3$, soit $x=9$. La plus petite des deux solutions est donc $4$.

> **Conclusion.** La plus petite solution est « 4 ».`,
    r`**Étape 1 — Poser X = racine de x + 1.**
L'équation $(\sqrt{x+1})^2-4\sqrt{x+1}+3=0$ impose $x+1\ge0$, soit $x\ge-1$. On pose $X=\sqrt{x+1}$, avec $X\ge0$, et on obtient $X^2-4X+3=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-4)^2-4\times1\times3=16-12=4$. Les racines sont $X=\frac{4-2}{2}=1$ et $X=\frac{4+2}{2}=3$, toutes deux acceptables.

**Étape 3 — Revenir à x et choisir.**
$X=1$ donne $\sqrt{x+1}=1$, soit $x+1=1$ et $x=0$. $X=3$ donne $\sqrt{x+1}=3$, soit $x+1=9$ et $x=8$. L'ensemble des solutions est $\{0\,;8\}$, ce qui correspond à la proposition A. B donne les valeurs de $X$, C et D sont incomplètes ou fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\,;8\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En posant $X=\sqrt{x+1}$, l'équation $(\sqrt{x+1})^2-4\sqrt{x+1}+3=0$ devient $X^2-4X+3=0$ : A est vraie. Son discriminant vaut $16-12=4$, donc ses racines sont $X=\frac{4-2}{2}=1$ et $X=\frac{4+2}{2}=3$ : B est vraie.

**Étape 2 — Vérifier C.**
$X=1$ donne $\sqrt{x+1}=1$, soit $x+1=1$ et $x=0$. $X=3$ donne $\sqrt{x+1}=3$, soit $x+1=9$ et $x=8$. Les solutions sont $0$ et $8$ : C est vraie.

**Étape 3 — Éliminer D.**
La racine carrée $\sqrt{x+1}$ est définie dès que $x+1\ge0$, soit $x\ge-1$, et non $x\ge1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=\sqrt{x+1}$, on obtient $X^2-4X+3=0$. », B : « Les racines en $X$ sont $1$ et $3$. » et C : « Les solutions en $x$ sont $0$ et $8$. ».`,
    r`**Étape 1 — Poser X = racine de 2x + 1.**
L'équation $(\sqrt{2x+1})^2-3\sqrt{2x+1}+2=0$ impose $2x+1\ge0$, soit $x\ge-\frac12$. On pose $X=\sqrt{2x+1}$, avec $X\ge0$, et on obtient $X^2-3X+2=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times2=9-8=1$. Les racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$, toutes deux acceptables.

**Étape 3 — Revenir à x.**
$X=1$ donne $\sqrt{2x+1}=1$, soit $2x+1=1$ et $x=0$. $X=2$ donne $\sqrt{2x+1}=2$, soit $2x+1=4$ et $x=\frac32=1.5$. La plus grande solution est donc $1.5$.

> **Conclusion.** La plus grande solution est $\boxed{1.5}$.`,
    r`**Étape 1 — Poser X = x + 1.**
L'expression $x+1$ se répète dans l'équation $(x+1)^2-3(x+1)+m=0$. On pose $X=x+1$, ce qui donne $X^2-3X+m=0$.

**Étape 2 — Condition d'unicité.**
L'équation en $x$ admet une unique solution réelle si et seulement si l'équation en $X$ admet une racine double, c'est-à-dire si son discriminant est nul :
$$\Delta = (-3)^2 - 4 \times 1 \times m = 9 - 4m = 0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $4m=9$, donc $m=\frac94=2.25$. Pour cette valeur, l'équation devient $X^2-3X+\frac94=(X-\frac32)^2=0$, de racine double $X=\frac32$, d'où l'unique solution $x=\frac12$.

> **Conclusion.** La valeur du paramètre est $\boxed{2.25}$.`,
    r`**Étape 1 — Poser X = x - 1.**
L'expression $x-1$ se répète dans l'équation $(x-1)^2+2(x-1)-3=0$. On pose $X=x-1$, ce qui donne $X^2+2X-3=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=2^2-4\times1\times(-3)=4+12=16$. Les racines sont $X=\frac{-2-4}{2}=-3$ et $X=\frac{-2+4}{2}=1$.

**Étape 3 — Revenir à x et calculer le produit.**
$X=-3$ donne $x-1=-3$, soit $x=-2$. $X=1$ donne $x-1=1$, soit $x=2$. Le produit des solutions vaut $(-2)\times2=-4$.

> **Conclusion.** Le produit des solutions est « -4 ».`,
  ],
  "1re-second-degre-p8-s0": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $d(x)=x^2-3x+2$, on lit $a=1$, $b=-3$ et $c=2$.

**Étape 2 — Appliquer la formule du discriminant.**
$\Delta=b^2-4ac=(-3)^2-4\times 1\times 2=9-8=1$.

**Étape 3 — Conclure.**
Le discriminant vaut $1>0$. La parabole et la droite se coupent donc en deux points distincts, ce qui est cohérent avec la factorisation $d(x)=(x-1)(x-2)$.

> **Conclusion.** Le discriminant vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer la différence.**
On a $d(x)=(x^2+2x+5)-(x+1)=x^2+x+4$. Les coefficients sont $a=1$, $b=1$ et $c=4$.

**Étape 2 — Calculer le discriminant.**
$\Delta=b^2-4ac=1^2-4\times 1\times 4=1-16=-15$.

**Étape 3 — Éliminer les distracteurs.**
B et D sont positifs, ce qui donnerait deux intersections à tort. C donnerait $1-8=-7$, en prenant $c=2$ au lieu de $4$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-15$ ».`,
    r`**Étape 1 — Utiliser le signe de $a$.**
Le trinôme $d(x)=ax^2+bx+c$ a pour coefficient dominant $a>0$. Sa parabole est donc tournée vers le haut.

**Étape 2 — Utiliser le signe de $\Delta$.**
Comme $\Delta<0$, le trinôme n'a aucune racine réelle et ne change jamais de signe. Puisque $a>0$, il est strictement positif pour tout réel $x$.

**Étape 3 — Conclure.**
$d(x)>0$ signifie que la parabole est strictement au-dessus de la droite. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $d(x)>0$ pour tout réel $x$.`,
    r`**Étape 1 — Résoudre l'équation.**
On cherche les solutions de $d(x)=0$, soit $x^2-4=0$. Cette équation se factorise en $(x-2)(x+2)=0$.

**Étape 2 — Trouver les deux solutions.**
On obtient $x=2$ ou $x=-2$. Les points d'intersection ont donc pour abscisses $-2$ et $2$.

**Étape 3 — Choisir la plus petite.**
La plus petite des deux solutions est $-2$. On vérifie que $d(-2)=4-4=0$.

> **Conclusion.** La plus petite solution vaut $\boxed{-2}$.`,
    r`**Étape 1 — Interpréter $\Delta=0$.**
L'équation $d(x)=0$ admet une racine double lorsque $\Delta=0$. Cela signifie que la parabole et la droite se rencontrent en un seul point.

**Étape 2 — Identifier la configuration.**
En ce point unique, la droite est tangente à la parabole. Il n'y a ni deux points distincts ni absence de point : c'est le cas intermédiaire entre $\Delta>0$ et $\Delta<0$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $\Delta>0$, B à $\Delta<0$ et D n'a aucun sens pour une parabole et une droite. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « un seul point, la droite est tangente à la parabole ».`,
    r`**Étape 1 — Résoudre $d(x)=0$.**
On a $d(x)=(x-1)(x-2)$. Le produit est nul si et seulement si $x-1=0$ ou $x-2=0$, donc $x=1$ ou $x=2$.

**Étape 2 — Calculer la somme.**
Les abscisses des points d'intersection sont $1$ et $2$, leur somme vaut $1+2=3$.

**Étape 3 — Vérifier.**
On peut aussi développer $d(x)=x^2-3x+2$ : la somme des racines vaut $-b/a=3$, ce qui confirme le résultat.

> **Conclusion.** La somme des abscisses vaut $\boxed{3}$.`,
    r`**Étape 1 — Traduire la position relative.**
La parabole est strictement en dessous de la droite si et seulement si $d(x)<0$. Or $d(x)=(x-1)(x-2)$ est un trinôme du second degré avec $a=1>0$.

**Étape 2 — Étudier le signe.**
Pour $a>0$, le trinôme est négatif entre ses racines $1$ et $2$, et positif à l'extérieur. On a donc $d(x)<0$ sur $]1\,;\,2[$.

**Étape 3 — Éliminer les distracteurs.**
A inclut les points d'intersection où $d(x)=0$ ; C est l'intervalle où $d(x)>0$ ; D est faux. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $]1\,;\,2[$ ».`,
    r`**Étape 1 — Reconnaître un carré.**
On développe $(x-1)^2=x^2-2x+1$, donc $d(x)=(x-1)^2$.

**Étape 2 — Étudier le signe.**
Un carré est toujours positif ou nul : $(x-1)^2\ge 0$ pour tout réel $x$, avec égalité seulement lorsque $x=1$.

**Étape 3 — Conclure.**
Le trinôme $d(x)$ est donc positif ou nul pour tout réel $x$. La réponse est positive. La parabole reste au-dessus ou sur la droite, avec contact au point d'abscisse $1$.

> **Conclusion.** La réponse est « oui » : $d(x)=(x-1)^2\ge 0$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $d(x)=(x-1)(x-2)$ est positif à l'extérieur des racines, soit sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ : vraie. B : il est négatif entre les racines, soit sur $]1\,;\,2[$ : vraie.

**Étape 2 — Vérifier C.**
C : $d(x)>0$ signifie que la parabole est strictement au-dessus de la droite. C'est le cas sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ : vraie.

**Étape 3 — Réfuter D.**
D : $d(1{,}5)=(1{,}5-1)(1{,}5-2)=0{,}5\times(-0{,}5)=-0{,}25<0$ et non positif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(x)>0$ sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ », la proposition B : « $d(x)<0$ sur $]1\,;\,2[$ » et la proposition C : « la parabole est au-dessus de la droite sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d(x)=x^2-x+2$, on lit $a=1$, $b=-1$ et $c=2$.

**Étape 2 — Calculer le discriminant.**
$\Delta=b^2-4ac=(-1)^2-4\times 1\times 2=1-8=-7$.

**Étape 3 — Interpréter.**
Comme $\Delta<0$ et $a>0$, le trinôme est strictement positif pour tout réel $x$ : la parabole est strictement au-dessus de la droite et il n'y a aucun point d'intersection.

> **Conclusion.** Le discriminant vaut $\boxed{-7}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $d(x)=2x^2-5x+2$, on lit $a=2$, $b=-5$ et $c=2$.

**Étape 2 — Calculer le discriminant.**
$\Delta=b^2-4ac=(-5)^2-4\times 2\times 2=25-16=9$.

**Étape 3 — Interpréter.**
$\Delta=9>0$, donc $d(x)=0$ admet deux solutions réelles distinctes : la parabole et la droite se coupent en deux points. On peut vérifier que $d(x)=(2x-1)(x-2)$.

> **Conclusion.** Le discriminant vaut $\boxed{9}$.`,
    r`**Étape 1 — Factoriser et identifier le signe de $a$.**
On a $d(x)=-x^2+4x-3=-(x^2-4x+3)=-(x-1)(x-3)$. Le coefficient dominant est $a=-1<0$.

**Étape 2 — Étudier le signe.**
Comme $a<0$, le trinôme est positif entre ses racines $1$ et $3$, et négatif à l'extérieur. On a donc $d(x)>0$ sur $]1\,;\,3[$.

**Étape 3 — Conclure et éliminer.**
La parabole est strictement au-dessus de la droite lorsque $d(x)>0$, soit sur $]1\,;\,3[$. A est l'intervalle où $d(x)<0$, B inclut les points d'intersection et C est incomplet. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $]1\,;\,3[$ ».`,
    r`**Étape 1 — Calculer la différence.**
On soustrait l'équation de la droite à celle de la parabole : $d(x)=x^2-(2x-1)=x^2-2x+1$.

**Étape 2 — Reconnaître une identité remarquable.**
On a $d(x)=(x-1)^2$. Son discriminant vaut $\Delta=(-2)^2-4\times 1\times 1=0$ et $d(x)=0$ a pour unique solution $x=1$.

**Étape 3 — Conclure.**
La droite rencontre la parabole en un seul point, le point de coordonnées $(1\,;\,1)$ : elle est tangente à la parabole. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $d(x)=(x-1)^2$ s'annule une seule fois, donc la droite est tangente à la parabole.`,
    r`**Étape 1 — Vérifier A et B.**
A : $d(1)=(1-1)(1-2)=0$ : vraie. B : $d(2)=(2-1)(2-2)=0$ : vraie.

**Étape 2 — Vérifier C.**
C : $d(1{,}5)=(1{,}5-1)(1{,}5-2)=0{,}5\times(-0{,}5)=-0{,}25<0$ : vraie.

**Étape 3 — Réfuter D.**
D : $d(3)=(3-1)(3-2)=2\times 1=2>0$ et non négatif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(1)=0$ », la proposition B : « $d(2)=0$ » et la proposition C : « $d(1{,}5)<0$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $d(x)=2x^2+x+3$, on a $a=2$, $b=1$ et $c=3$. Donc $\Delta=b^2-4ac=1^2-4\times 2\times 3=1-24=-23$.

**Étape 2 — Interpréter le signe de $\Delta$.**
Comme $\Delta<0$, l'équation $d(x)=0$ n'admet aucune solution réelle. De plus $a=2>0$, donc $d(x)>0$ pour tout réel $x$.

**Étape 3 — Conclure.**
La parabole est strictement au-dessus de la droite sur tout $\mathbb{R}$ : elle ne la coupe jamais. Le nombre de points d'intersection est donc $0$.

> **Conclusion.** Le nombre de points d'intersection vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer la différence.**
On a $d(x)=(x^2+mx+1)-x=x^2+(m-1)x+1$. La tangence correspond à $\Delta=0$.

**Étape 2 — Calculer le discriminant.**
$\Delta=(m-1)^2-4\times 1\times 1=(m-1)^2-4$.

**Étape 3 — Résoudre $\Delta=0$.**
On a $(m-1)^2=4$, donc $m-1=2$ ou $m-1=-2$, c'est-à-dire $m=3$ ou $m=-1$.

**Étape 4 — Éliminer les distracteurs.**
B et C donnent des valeurs qui ne vérifient pas $(m-1)^2=4$ ; D oublie une solution. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=3$ ou $m=-1$ ».`,
    r`**Étape 1 — Écrire la différence.**
On a $d(x)=x^2-(2x-1)=x^2-2x+1=(x-1)^2$.

**Étape 2 — Résoudre $d(x)=0$.**
Le carré $(x-1)^2$ est nul si et seulement si $x-1=0$, donc $x=1$.

**Étape 3 — Conclure.**
La différence s'annule pour $x=1$. On vérifie que la parabole et la droite passent alors toutes deux par le point $(1\,;\,1)$, ce qui confirme la tangence. En effet, $d(1)=1^2-2\times 1+1=0$ et $d(x)=(x-1)^2\ge 0$ pour tout réel $x$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $d(x)=x^2+x+1$, on a $a=1$, $b=1$ et $c=1$, donc $\Delta=1^2-4\times 1\times 1=1-4=-3<0$.

**Étape 2 — Étudier le signe.**
Un trinôme dont le discriminant est négatif garde le signe de son coefficient dominant $a$. Ici $a=1>0$, donc $d(x)>0$ pour tout réel $x$.

**Étape 3 — Conclure.**
Comme $d(x)>0$ pour tout $x$, la parabole est strictement au-dessus de la droite sur tout $\mathbb{R}$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $d(x)=x^2+x+1>0$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $d(x)=0$ équivaut à $x=1$ ou $x=2$, donc les points d'intersection ont bien pour abscisses $1$ et $2$ : vraie. B : pour $a>0$, le trinôme est positif à l'extérieur des racines, soit sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ : vraie.

**Étape 2 — Vérifier C.**
C : entre les racines, le trinôme est négatif, donc $d(x)<0$ sur $]1\,;\,2[$ : vraie.

**Étape 3 — Réfuter D.**
D : $d(1{,}5)=-0{,}25<0$, donc $d(x)\ge 0$ pour tout réel $x$ est faux. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les points d'intersection ont pour abscisses $1$ et $2$ », la proposition B : « $d(x)>0$ sur $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ » et la proposition C : « $d(x)<0$ sur $]1\,;\,2[$ ».`,
    r`**Étape 1 — Calculer la différence.**
On soustrait l'équation de la droite $y=0$ à celle de la parabole : $d(x)=x^2-2x+m$.

**Étape 2 — Écrire la condition de tangence.**
La droite est tangente à la parabole lorsque l'équation $d(x)=0$ admet une unique solution, c'est-à-dire lorsque $\Delta=0$. Ici $\Delta=(-2)^2-4\times 1\times m=4-4m$.

**Étape 3 — Résoudre et éliminer.**
$4-4m=0$ donne $m=1$. A donne $m=-1$, B donne $m=2$ et D donne $m=0$, qui ne conviennent pas. C est correcte. Pour $m=1$, $d(x)=(x-1)^2$ et le point de tangence est $(1\,;\,0)$.

> **Conclusion.** La bonne réponse est la proposition C : « $m=1$ ».`,
  ],
  "1re-second-degre-p8-s1": [
    r`**Étape 1 — Identifier les coefficients de $d$.**
La différence est $d(x)=x^2-1$, donc $a=1$, $b=0$ et $c=-1$.

**Étape 2 — Calculer le discriminant.**
$\Delta=b^2-4ac=0^2-4\times 1\times(-1)=0+4=4$.

**Étape 3 — Conclure.**
Le discriminant vaut $4>0$ : la différence s'annule deux fois, donc les deux paraboles se coupent en deux points distincts. On peut retrouver ces abscisses en résolvant $x^2-1=0$, ce qui donne $x=-1$ ou $x=1$.

> **Conclusion.** Le discriminant vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation d'intersection.**
Les paraboles se coupent lorsque $x^2=2x^2-1$, c'est-à-dire lorsque $x^2-1=0$.

**Étape 2 — Résoudre l'équation.**
On factorise $x^2-1=(x-1)(x+1)$. Le produit est nul si et seulement si $x=1$ ou $x=-1$.

**Étape 3 — Éliminer les distracteurs.**
B et C n'isolent qu'une seule solution ou une valeur qui ne convient pas ; D donne $x^2=4$, ce qui correspondrait à $x^2-4=0$. A est correcte. Les points d'intersection sont $(-1\,;\,1)$ et $(1\,;\,1)$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=-1$ ou $x=1$ ».`,
    r`**Étape 1 — Calculer les ordonnées en $x=0$.**
Pour la première parabole $y=x^2$, on obtient $y=0^2=0$. Pour la seconde $y=2x^2-1$, on obtient $y=2\times 0^2-1=-1$.

**Étape 2 — Comparer les positions.**
À l'abscisse $0$, la seconde parabole passe par le point $(0\,;\,-1)$ et la première par le point $(0\,;\,0)$. Comme $-1<0$, la seconde est en dessous de la première.

**Étape 3 — Conclure.**
La comparaison confirme que la seconde parabole est bien en dessous de la première en $x=0$, ce qui correspond à $d(0)=-1<0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : en $x=0$, la seconde parabole est en dessous de la première car $d(0)=-1<0$.`,
    r`**Étape 1 — Écrire la différence.**
On a $d(x)=(2x^2-1)-x^2=x^2-1$.

**Étape 2 — Remplacer par $x=2$.**
$d(2)=2^2-1=4-1=3$.

**Étape 3 — Interpréter.**
Comme $d(2)=3>0$, la seconde parabole est au-dessus de la première en $x=2$. On vérifie directement : $2\times 2^2-1=7$ et $2^2=4$, donc $7-4=3$. On peut aussi calculer $d(0)=-1$ pour vérifier que la différence change bien de signe entre $0$ et $2$.

> **Conclusion.** La valeur de $d(2)$ est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le signe de $d$.**
La seconde parabole est strictement au-dessus de la première si et seulement si $d(x)>0$, c'est-à-dire $x^2-1>0$.

**Étape 2 — Factoriser et étudier le signe.**
On a $d(x)=(x-1)(x+1)$, trinôme avec $a=1>0$ et racines $-1$ et $1$. Il est positif à l'extérieur des racines, donc sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$.

**Étape 3 — Éliminer les distracteurs.**
A inclut les points d'égalité, B est l'intervalle où $d(x)<0$ et D est faux. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Écrire l'équation d'intersection.**
Les paraboles se coupent lorsque $x^2=-x^2+2$, c'est-à-dire $2x^2=2$, ou encore $x^2=1$.

**Étape 2 — Résoudre.**
L'équation $x^2=1$ admet deux solutions : $x=-1$ et $x=1$. Les points d'intersection sont donc $(-1\,;\,1)$ et $(1\,;\,1)$.

**Étape 3 — Conclure.**
Il y a deux points d'intersection. On vérifie que la différence $-2x^2+2$ a pour discriminant $16>0$.

> **Conclusion.** Le nombre de points d'intersection est $\boxed{2}$.`,
    r`**Étape 1 — Traduire la position relative.**
La seconde parabole est strictement en dessous de la première si et seulement si $d(x)<0$, c'est-à-dire $x^2-4<0$.

**Étape 2 — Étudier le signe.**
Le trinôme $x^2-4=(x-2)(x+2)$ a pour coefficient dominant $a=1>0$ et pour racines $-2$ et $2$. Il est négatif entre ses racines, donc sur $]-2\,;\,2[$.

**Étape 3 — Éliminer les distracteurs.**
A est l'intervalle où $d(x)>0$, C inclut les points d'intersection et D est faux. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $]-2\,;\,2[$ ».`,
    r`**Étape 1 — Écrire la différence.**
On a $d(x)=(x^2+3)-x^2=3$.

**Étape 2 — Chercher les intersections.**
Les paraboles se coupent si et seulement si $d(x)=0$. Or $d(x)=3$ pour tout réel $x$, et $3\ne 0$.

**Étape 3 — Conclure.**
L'équation $d(x)=0$ n'a aucune solution : les deux paraboles n'ont aucun point d'intersection. La parabole $y=x^2+3$ est strictement au-dessus de $y=x^2$. La réponse est négative.

> **Conclusion.** La réponse est « non » : $d(x)=3\ne 0$ pour tout réel $x$, donc les paraboles ne se coupent pas.`,
    r`**Étape 1 — Vérifier A et B.**
A : $x^2=2x^2-1$ équivaut à $x^2=1$, donc aux abscisses $-1$ et $1$ : vraie. B : $d(x)=x^2-1$ est positif à l'extérieur des racines, donc la seconde est au-dessus sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ : vraie.

**Étape 2 — Vérifier C.**
C : entre les racines, $d(x)<0$, donc la seconde est en dessous de la première sur $]-1\,;\,1[$ : vraie.

**Étape 3 — Réfuter D.**
D : en $x=0$, la seconde vaut $-1$ et la première vaut $0$ ; la seconde n'est donc pas toujours au-dessus. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elles se coupent aux points d'abscisses $-1$ et $1$ », la proposition B : « la seconde est au-dessus de la première sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ » et la proposition C : « la seconde est en dessous de la première sur $]-1\,;\,1[$ ».`,
    r`**Étape 1 — Écrire la condition d'intersection.**
Les paraboles se coupent lorsque $x^2=x^2-2x+5$, ce qui équivaut à $d(x)=-2x+5=0$.

**Étape 2 — Résoudre l'équation affine.**
$-2x+5=0$ donne $-2x=-5$, donc $x=\frac{5}{2}=2{,}5$.

**Étape 3 — Vérifier.**
En $x=2{,}5$, la première parabole vaut $2{,}5^2=6{,}25$ et la seconde vaut $2{,}5^2-2\times 2{,}5+5=6{,}25-5+5=6{,}25$ : les deux valeurs sont égales.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Chercher les abscisses d'intersection.**
On résout $d(x)=0$, soit $2x^2-8=0$. On obtient $2x^2=8$, donc $x^2=4$, d'où $x=-2$ ou $x=2$.

**Étape 2 — Calculer le produit.**
Les abscisses sont $-2$ et $2$. Leur produit vaut $(-2)\times 2=-4$.

**Étape 3 — Vérifier.**
On peut aussi écrire $d(x)=2(x-2)(x+2)$ : les racines sont bien $-2$ et $2$, et leur produit est bien $-4$.

> **Conclusion.** Le produit des abscisses vaut $\boxed{-4}$.`,
    r`**Étape 1 — Étudier le signe de $d$.**
La seconde parabole est strictement au-dessus de la première si et seulement si $d(x)=2x^2-8>0$.

**Étape 2 — Factoriser.**
On a $d(x)=2(x^2-4)=2(x-2)(x+2)$. Comme $a=2>0$, le trinôme est positif à l'extérieur de ses racines $-2$ et $2$.

**Étape 3 — Conclure et éliminer.**
$d(x)>0$ sur $]-\infty\,;\,-2[\cup]2\,;\,+\infty[$. A est l'intervalle où $d(x)<0$, B inclut les points d'intersection et C est faux. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-2[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Écrire l'équation d'intersection.**
Les paraboles se coupent lorsque $x^2=x^2-2x+5$, c'est-à-dire lorsque la différence $-2x+5$ s'annule.

**Étape 2 — Résoudre.**
L'équation affine $-2x+5=0$ admet une unique solution : $x=\frac{5}{2}=2{,}5$.

**Étape 3 — Conclure.**
Il y a donc exactement un point d'intersection, de coordonnées $(2{,}5\,;\,6{,}25)$. La réponse est positive. On remarque que lorsque les coefficients de $x^2$ sont égaux, la différence est affine et donne au plus un point d'intersection.

> **Conclusion.** La réponse est « oui » : l'équation $-2x+5=0$ admet une seule solution, donc les paraboles ont exactement un point d'intersection.`,
    r`**Étape 1 — Vérifier A et B.**
A : $x^2=-x^2+2$ équivaut à $2x^2=2$, donc à $x=-1$ ou $x=1$ : vraie. B : $d(x)=(-x^2+2)-x^2=-2x^2+2=-2(x-1)(x+1)$ est positif entre ses racines, donc la seconde est au-dessus sur $]-1\,;\,1[$ : vraie.

**Étape 2 — Vérifier C.**
C : comme $a=-2<0$, le trinôme est négatif à l'extérieur des racines, donc la seconde est en dessous sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ : vraie.

**Étape 3 — Réfuter D.**
D : en $x=0$, la seconde vaut $2$ et la première vaut $0$ ; en $x=2$, la seconde vaut $-2$ et la première vaut $4$. La seconde n'est donc pas toujours au-dessus. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elles se coupent aux points d'abscisses $-1$ et $1$ », la proposition B : « la seconde est au-dessus de la première sur $]-1\,;\,1[$ » et la proposition C : « la seconde est en dessous de la première sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Vérifier les abscisses.**
Les points d'intersection de $y=x^2$ et $y=-x^2+8$ vérifient $x^2=-x^2+8$, soit $2x^2=8$, donc $x^2=4$ et $x=\pm 2$.

**Étape 2 — Calculer la distance.**
Les abscisses sont $-2$ et $2$. La distance qui les sépare vaut $2-(-2)=2+2=4$.

**Étape 3 — Conclure.**
La distance entre les deux abscisses est $4$. On vérifie que les points d'intersection sont $(-2\,;\,4)$ et $(2\,;\,4)$.

> **Conclusion.** La distance entre les abscisses vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire la différence.**
La différence seconde moins première vaut $d(x)=(2x^2+m)-x^2=x^2+m$.

**Étape 2 — Imposer les intersections en $x=\pm 1$.**
Pour que les paraboles se coupent en $x=1$, il faut $d(1)=0$, soit $1^2+m=0$, donc $m=-1$. Pour $x=-1$, on obtient le même résultat : $(-1)^2+m=1+m=0$.

**Étape 3 — Vérifier et éliminer.**
Avec $m=-1$, $d(x)=x^2-1$ et les intersections sont bien en $x=-1$ et $x=1$. A, C et D ne donnent pas $d(\pm 1)=0$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $m=-1$ ».`,
    r`**Étape 1 — Écrire l'équation d'intersection.**
Les paraboles se coupent lorsque $x^2=x^2+2x-3$, c'est-à-dire lorsque $d(x)=2x-3=0$.

**Étape 2 — Résoudre l'équation affine.**
$2x-3=0$ donne $2x=3$, donc $x=\frac{3}{2}=1{,}5$.

**Étape 3 — Vérifier.**
En $x=1{,}5$, la première parabole vaut $1{,}5^2=2{,}25$ et la seconde vaut $1{,}5^2+2\times 1{,}5-3=2{,}25+3-3=2{,}25$. Les deux valeurs coïncident.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Calculer la différence.**
On a $d(x)=(x^2+1)-x^2=1$.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $d(x)=1>0$. La différence est strictement positive et ne s'annule jamais.

**Étape 3 — Conclure.**
Comme $d(x)>0$ pour tout réel $x$, la parabole $y=x^2+1$ est strictement au-dessus de la parabole $y=x^2$. La réponse est positive. Les deux paraboles ne se coupent pas.

> **Conclusion.** La réponse est « oui » : $d(x)=1>0$ pour tout réel $x$, donc $y=x^2+1$ est strictement au-dessus de $y=x^2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $d(x)=(3x^2-8)-x^2=2x^2-8$ : vraie. B : $2x^2-8=0$ donne $x^2=4$, donc $x=-2$ ou $x=2$ : vraie.

**Étape 2 — Vérifier C.**
C : $d(x)=2(x-2)(x+2)$ avec $a=2>0$ est positif à l'extérieur des racines, donc la seconde est au-dessus sur $]-\infty\,;\,-2[\cup]2\,;\,+\infty[$ : vraie.

**Étape 3 — Réfuter D.**
D : l'équation $d(x)=0$ admet deux solutions, $x=-2$ et $x=2$ ; les paraboles se coupent donc en deux points et non en un seul. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la différence seconde moins première vaut $2x^2-8$ », la proposition B : « elles se coupent aux points d'abscisses $-2$ et $2$ » et la proposition C : « la seconde est au-dessus de la première sur $]-\infty\,;\,-2[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Étudier le signe de $d$.**
La seconde parabole est strictement au-dessus de la première si et seulement si $d(x)=-2x^2+4x>0$.

**Étape 2 — Factoriser.**
On a $d(x)=-2x^2+4x=-2x(x-2)$. Les racines sont $0$ et $2$, et le coefficient dominant est $a=-2<0$.

**Étape 3 — Conclure et éliminer.**
Comme $a<0$, le trinôme est positif entre ses racines, donc sur $]0\,;\,2[$. A est l'intervalle où $d(x)<0$, B inclut les points d'intersection et D est faux. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $]0\,;\,2[$ ».`,
  ],
  "1re-second-degre-p8-s2": [
    r`**Étape 1 — Lire la forme canonique.**
La fonction est $f(x)=2(x-2)^2-3$, de la forme $a(x-\alpha)^2+\beta$ avec $a=2$, $\alpha=2$ et $\beta=-3$.

**Étape 2 — Utiliser le signe de $a$.**
Comme $a=2>0$, la parabole est tournée vers le haut : la fonction admet un minimum, atteint en $x=\alpha=2$. Ce minimum vaut $\beta=-3$.

**Étape 3 — Vérifier.**
Pour tout réel $x$, $(x-2)^2\ge 0$, donc $2(x-2)^2-3\ge -3$, avec égalité en $x=2$. Le minimum est bien $-3$.

> **Conclusion.** Le minimum de $f$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Se ramener à une équation simple.**
On résout $2(x-2)^2-3=-3$, ce qui donne $2(x-2)^2=0$, puis $(x-2)^2=0$.

**Étape 2 — Résoudre.**
Un carré est nul si et seulement si son contenu est nul : $x-2=0$, donc $x=2$. Il y a une seule solution.

**Étape 3 — Interpréter graphiquement.**
La droite horizontale $y=-3$ passe par le sommet de la parabole : elle touche la courbe en un seul point. Il n'y a donc ni deux solutions ni aucune solution. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « une seule solution ».`,
    r`**Étape 1 — Résoudre l'équation.**
On a $f(x)=(x-1)^2+2$. L'équation $f(x)=2$ équivaut à $(x-1)^2+2=2$, soit $(x-1)^2=0$.

**Étape 2 — Trouver la solution.**
Le carré $(x-1)^2$ est nul si et seulement si $x-1=0$, donc $x=1$. Il y a exactement une solution.

**Étape 3 — Interpréter.**
Le minimum de $f$ vaut $2$, atteint en $x=1$. La droite $y=2$ est tangente à la parabole en son sommet : elle ne la coupe qu'en un point. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $f(x)=2$ admet l'unique solution $x=1$.`,
    r`**Étape 1 — Isoler le carré.**
On résout $2(x-2)^2-3=5$. On ajoute $3$ : $2(x-2)^2=8$, puis on divise par $2$ : $(x-2)^2=4$.

**Étape 2 — Résoudre $(x-2)^2=4$.**
On a $x-2=2$ ou $x-2=-2$, donc $x=4$ ou $x=0$. Les deux solutions sont $0$ et $4$.

**Étape 3 — Choisir la plus petite.**
La plus petite solution est $0$. On vérifie que $f(0)=2\times(-2)^2-3=8-3=5$.

> **Conclusion.** La plus petite solution vaut $\boxed{0}$.`,
    r`**Étape 1 — Interpréter graphiquement.**
L'équation $f(x)=k$ correspond aux intersections de la parabole $y=f(x)$ avec la droite horizontale $y=k$. Le sommet est $(\alpha\,;\,\beta)$ et $a>0$, donc la parabole est tournée vers le haut.

**Étape 2 — Compter les intersections.**
Si $k<\beta$, la droite est sous le sommet et ne coupe pas la parabole. Si $k=\beta$, elle touche le sommet en un point. Si $k>\beta$, elle coupe la parabole en deux points symétriques.

**Étape 3 — Choisir la proposition.**
Deux solutions distinctes correspondent à $k>\beta$. A donne aucune solution, B une solution et D est une condition sur l'abscisse du sommet. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $k>\beta$ ».`,
    r`**Étape 1 — Vérifier les solutions.**
L'énoncé donne les solutions $0$ et $4$. On peut le vérifier : $f(0)=2\times(-2)^2-3=8-3=5$ et $f(4)=2\times 2^2-3=8-3=5$.

**Étape 2 — Additionner.**
La somme des deux solutions vaut $0+4=4$.

**Étape 3 — Interpréter.**
Les deux solutions sont symétriques par rapport à l'abscisse du sommet $x=2$ : en effet, $0$ et $4$ sont à la même distance $2$ de $2$. Leur somme vaut donc $2\alpha=4$.

> **Conclusion.** La somme des solutions vaut $\boxed{4}$.`,
    r`**Étape 1 — Isoler le carré.**
On résout $(x+1)^2-4=0$, ce qui donne $(x+1)^2=4$.

**Étape 2 — Résoudre.**
On a $x+1=2$ ou $x+1=-2$, donc $x=1$ ou $x=-3$. Il y a deux solutions distinctes.

**Étape 3 — Éliminer les distracteurs.**
B serait le cas d'un discriminant nul ; C serait le cas où $k$ est inférieur au minimum $-4$ ; D est impossible pour une équation non constante. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Analyser la fonction.**
On a $f(x)=-(x-3)^2+5$, de la forme $a(x-\alpha)^2+\beta$ avec $a=-1<0$, $\alpha=3$ et $\beta=5$. Comme $a<0$, la parabole est tournée vers le bas : le maximum de $f$ vaut $5$, atteint en $x=3$.

**Étape 2 — Comparer $k=6$ au maximum.**
L'équation $f(x)=6$ demanderait $f(x)>5$, ce qui est impossible puisque $f(x)\le 5$ pour tout réel $x$ : en effet, $-(x-3)^2+5\le 5$.

**Étape 3 — Conclure.**
La droite $y=6$ est au-dessus du sommet : elle ne coupe pas la parabole. L'équation n'admet aucune solution. La réponse est négative.

> **Conclusion.** La réponse est « non » : $f(x)\le 5<6$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $f(x)=2(x-2)^2-3$ a pour minimum $-3$ atteint en $x=2$ : vraie. B : $f(x)=-3$ équivaut à $(x-2)^2=0$, donc à $x=2$ unique : vraie.

**Étape 2 — Vérifier C.**
C : $f(x)=0$ équivaut à $2(x-2)^2=3$, soit $(x-2)^2=\frac{3}{2}$. Comme $\frac{3}{2}>0$, il y a deux solutions distinctes : vraie.

**Étape 3 — Réfuter D.**
D : le minimum de $f$ est $-3$, donc $f(x)\ge -3$ pour tout $x$ ; l'équation $f(x)=-5$ n'a aucune solution. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le minimum de $f$ vaut $-3$, atteint en $x=2$ », la proposition B : « l'équation $f(x)=-3$ admet une seule solution » et la proposition C : « l'équation $f(x)=0$ admet deux solutions distinctes ».`,
    r`**Étape 1 — Isoler le carré.**
On résout $-(x-1)^2+4=0$. On obtient $(x-1)^2=4$.

**Étape 2 — Résoudre.**
On a $x-1=2$ ou $x-1=-2$, donc $x=3$ ou $x=-1$. Les deux solutions sont $-1$ et $3$.

**Étape 3 — Choisir la plus grande.**
La plus grande solution est $3$. On vérifie que $f(3)=-(3-1)^2+4=-4+4=0$. On peut aussi vérifier la plus petite solution : $f(-1)=-(-1-1)^2+4=-4+4=0$. Les deux solutions $-1$ et $3$ sont symétriques par rapport à l'abscisse du sommet $x=1$.

> **Conclusion.** La plus grande solution vaut $\boxed{3}$.`,
    r`**Étape 1 — Isoler le carré.**
On résout $(x-3)^2+1=5$. On obtient $(x-3)^2=4$.

**Étape 2 — Résoudre.**
On a $x-3=2$ ou $x-3=-2$, donc $x=5$ ou $x=1$. Les solutions sont $1$ et $5$.

**Étape 3 — Choisir la plus petite.**
La plus petite solution est $1$. On vérifie que $f(1)=(1-3)^2+1=4+1=5$. Les deux solutions sont symétriques par rapport à $x=3$. On peut aussi vérifier la seconde : $f(5)=(5-3)^2+1=4+1=5$, et la somme $1+5=6$ vaut bien $2\times 3$.

> **Conclusion.** La plus petite solution vaut $\boxed{1}$.`,
    r`**Étape 1 — Identifier les paramètres.**
La fonction est $f(x)=-2(x-1)^2+3$, donc $a=-2<0$, $\alpha=1$ et $\beta=3$. La parabole est tournée vers le bas et son maximum vaut $3$.

**Étape 2 — Compter les intersections.**
Pour $a<0$, la droite $y=k$ coupe la parabole en deux points lorsque $k$ est strictement en dessous du maximum, c'est-à-dire $k<3$. Si $k=3$, il y a un seul point ; si $k>3$, aucun.

**Étape 3 — Choisir la proposition.**
A donne aucune solution, B une seule et C inclut le cas d'une seule solution, ce qui est faux puisque $k=3$ ne doit pas être retenu. D est correcte. On peut tester $k=1<3$ : l'équation $-2(x-1)^2+3=1$ donne $(x-1)^2=1$, soit $x=0$ ou $x=2$, donc bien deux solutions.

> **Conclusion.** La bonne réponse est la proposition D : « $k<3$ ».`,
    r`**Étape 1 — Vérifier les solutions.**
Pour $f(x)=(x-2)^2$, on a $f(1)=(1-2)^2=1$ et $f(3)=(3-2)^2=1$. Les deux valeurs $1$ et $3$ sont donc bien solutions de $f(x)=1$.

**Étape 2 — Étudier la symétrie.**
L'axe de symétrie de la parabole est la droite verticale $x=2$. Les abscisses $1$ et $3$ sont à la même distance de $2$ : $2-1=1$ et $3-2=1$.

**Étape 3 — Conclure.**
Les deux solutions sont symétriques par rapport à $x=2$. La réponse est positive. On retrouve que leur somme vaut $2\times 2=4$.

> **Conclusion.** La réponse est « oui » : $x=1$ et $x=3$ sont symétriques par rapport à $x=2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $f(x)=(x-3)^2+1$ a pour minimum $1$, atteint en $x=3$ : vraie. B : $f(x)=1$ équivaut à $(x-3)^2=0$, donc à $x=3$ unique : vraie.

**Étape 2 — Vérifier C.**
C : $f(x)=2$ équivaut à $(x-3)^2=1$, donc à $x=2$ ou $x=4$. Ces deux solutions sont bien symétriques par rapport à $x=3$ : vraie.

**Étape 3 — Réfuter D.**
D : le minimum de $f$ vaut $1$, donc $f(x)\ge 1$ pour tout $x$ et l'équation $f(x)=0$ n'a aucune solution. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le minimum de $f$ vaut $1$, atteint en $x=3$ », la proposition B : « l'équation $f(x)=1$ admet une seule solution » et la proposition C : « l'équation $f(x)=2$ admet deux solutions symétriques par rapport à $x=3$ ».`,
    r`**Étape 1 — Isoler le carré.**
On résout $-2(x-1)^2+3=1$. On obtient $-2(x-1)^2=-2$, puis $(x-1)^2=1$.

**Étape 2 — Résoudre.**
On a $x-1=1$ ou $x-1=-1$, donc $x=2$ ou $x=0$. Les deux solutions sont $0$ et $2$.

**Étape 3 — Calculer la somme.**
Leur somme vaut $0+2=2$. On vérifie qu'elle est égale à $2\alpha=2\times 1=2$, ce qui est cohérent avec la symétrie par rapport à $x=1$.

> **Conclusion.** La somme des solutions vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier le minimum.**
La fonction $f(x)=2(x-2)^2-3$ a pour coefficient dominant $a=2>0$. Son minimum vaut $\beta=-3$, atteint en $x=2$.

**Étape 2 — Compter les intersections.**
Comme la parabole est tournée vers le haut, la droite horizontale $y=k$ ne la coupe pas lorsque $k$ est strictement en dessous du minimum, c'est-à-dire $k<-3$. Si $k=-3$, il y a un seul point ; si $k>-3$, deux points.

**Étape 3 — Choisir la proposition.**
A correspond à $k<-3$, B à une solution unique, C à deux solutions et D à un cas particulier de C. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $k<-3$ ».`,
    r`**Étape 1 — Isoler le carré.**
On résout $3(x-4)^2+1=13$. On obtient $3(x-4)^2=12$, puis $(x-4)^2=4$.

**Étape 2 — Résoudre.**
On a $x-4=2$ ou $x-4=-2$, donc $x=6$ ou $x=2$. Les solutions sont $2$ et $6$.

**Étape 3 — Choisir la plus grande.**
La plus grande solution est $6$. On vérifie que $f(6)=3\times 2^2+1=12+1=13$. Les deux solutions sont symétriques par rapport à $x=4$.

> **Conclusion.** La plus grande solution vaut $\boxed{6}$.`,
    r`**Étape 1 — Identifier le maximum.**
La fonction $f(x)=-3(x+2)^2+7$ a pour coefficient dominant $a=-3<0$. La parabole est tournée vers le bas : le maximum vaut $7$, atteint en $x=-2$.

**Étape 2 — Résoudre $f(x)=7$.**
On a $-3(x+2)^2+7=7$, donc $-3(x+2)^2=0$, puis $(x+2)^2=0$. L'unique solution est $x=-2$.

**Étape 3 — Conclure.**
L'équation admet exactement une solution, qui correspond au sommet de la parabole. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $f(x)=7$ admet l'unique solution $x=-2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $f(x)=-(x-1)^2+4$ a pour maximum $4$, atteint en $x=1$ : vraie. B : $f(x)=4$ équivaut à $(x-1)^2=0$, donc à $x=1$ unique : vraie.

**Étape 2 — Vérifier C.**
C : $f(x)=0$ équivaut à $(x-1)^2=4$, donc à $x=3$ ou $x=-1$ : il y a deux solutions distinctes : vraie.

**Étape 3 — Réfuter D.**
D : le maximum de $f$ vaut $4$, donc $f(x)\le 4$ pour tout $x$ ; l'équation $f(x)=5$ n'a aucune solution. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le maximum de $f$ vaut $4$, atteint en $x=1$ », la proposition B : « l'équation $f(x)=4$ admet une seule solution » et la proposition C : « l'équation $f(x)=0$ admet deux solutions distinctes ».`,
    r`**Étape 1 — Isoler le carré.**
On résout $-(x-3)^2+5=1$. On obtient $-(x-3)^2=-4$, donc $(x-3)^2=4$.

**Étape 2 — Résoudre.**
On a $x-3=2$ ou $x-3=-2$, donc $x=5$ ou $x=1$. Les deux solutions sont $1$ et $5$.

**Étape 3 — Calculer la somme et éliminer.**
La somme vaut $1+5=6$. A donnerait $4$, C donnerait l'abscisse du sommet $3$ et D donnerait $2$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
  ],
  "1re-second-degre-p9-s0": [
    r`**Étape 1 — Identifier le coefficient de $x^2$.**
Pour $f(x)=(m-4)x^2+2x-1$, le coefficient dominant est $a=m-4$. La fonction est du second degré si et seulement si $a\ne 0$.

**Étape 2 — Résoudre $a=0$.**
On a $m-4=0$, donc $m=4$. Pour cette valeur, $f(x)=2x-1$ est une fonction affine, et non du second degré.

**Étape 3 — Conclure.**
La valeur de $m$ à exclure est donc $4$. On vérifie que pour tout $m\ne 4$, le terme en $x^2$ est bien présent.

> **Conclusion.** La valeur exclue est $\boxed{4}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=2x^2-8x+5$, on lit $a=2$, $b=-8$ et $c=5$. L'abscisse du sommet est donnée par la formule $\alpha=-\frac{b}{2a}$.

**Étape 2 — Appliquer la formule avec les signes.**
On a $\alpha=-\frac{-8}{2\times 2}=\frac{8}{4}=2$. L'erreur fréquente consiste à écrire $-2$ en oubliant le signe moins devant $b$.

**Étape 3 — Éliminer les distracteurs.**
A et D donnent le mauvais signe ; C correspondrait à $\frac{b}{a}=4$. B est correcte. On vérifie que $f(2)=8-16+5=-3$ est bien l'ordonnée du sommet.

> **Conclusion.** La bonne réponse est la proposition B : « $x=2$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $d(x)=x^2+x+1$, on a $a=1$, $b=1$ et $c=1$, donc $\Delta=b^2-4ac=1-4=-3$.

**Étape 2 — Interpréter $\Delta<0$.**
Dans l'ensemble des réels, un nombre négatif n'a pas de racine carrée : l'écriture $\sqrt{-3}$ n'a aucun sens dans $\mathbb{R}$. On ne peut donc pas appliquer les formules de racines.

**Étape 3 — Conclure.**
L'équation $d(x)=0$ n'admet aucune solution réelle. La réponse est négative. On retiendra qu'il faut d'abord calculer $\Delta$ et conclure « aucune solution réelle » lorsque $\Delta<0$.

> **Conclusion.** La réponse est « non » : $\sqrt{\Delta}$ n'existe pas dans $\mathbb{R}$ lorsque $\Delta=-3<0$.`,
    r`**Étape 1 — Comparer les termes de plus haut degré.**
En développant $a\left(x-\frac12\right)(x-2)$, le terme de plus haut degré est $a\times x\times x=ax^2$. Dans $2x^2-5x+2$, le coefficient de $x^2$ est $2$.

**Étape 2 — En déduire $a$.**
On obtient donc $a=2$. Pour vérifier, on développe $2\left(x-\frac12\right)(x-2)=2\left(x^2-2x-\frac{x}{2}+1\right)=2\left(x^2-\frac52x+1\right)=2x^2-5x+2$.

**Étape 3 — Conclure.**
Le facteur oublié fréquemment est bien présent : il vaut $2$. Sans lui, on obtiendrait $x^2-\frac52x+1$, qui n'est pas le trinôme de départ.

> **Conclusion.** La valeur du réel $a$ est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la règle du signe.**
Pour un trinôme du second degré de coefficient dominant $a$, le signe est celui de $a$ à l'extérieur des racines et le signe opposé entre les racines lorsque $\Delta>0$.

**Étape 2 — Appliquer avec $a>0$.**
Ici $a>0$, donc le trinôme est strictement positif à l'extérieur des racines et strictement négatif entre les deux racines. Il s'annule seulement aux racines.

**Étape 3 — Éliminer les distracteurs.**
A décrit le signe à l'extérieur des racines ; C correspond aux racines seules ; D est faux, le signe entre les racines ne dépend pas de $b$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « il est strictement négatif ».`,
    r`**Étape 1 — Poser $X=x^2$.**
On pose $X=x^2$, avec la contrainte $X\ge 0$. L'équation devient $X^2-5X+4=0$.

**Étape 2 — Résoudre en $X$.**
On factorise $X^2-5X+4=(X-1)(X-4)$. Les solutions sont $X=1$ et $X=4$, toutes deux positives et donc acceptables.

**Étape 3 — Revenir à $x$.**
$X=1$ donne $x^2=1$, soit $x=-1$ ou $x=1$. $X=4$ donne $x^2=4$, soit $x=-2$ ou $x=2$. On obtient quatre solutions réelles distinctes : $-2$, $-1$, $1$ et $2$.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions réelles.`,
    r`**Étape 1 — Prendre en compte les deux signes.**
L'équation $x^2=4$ équivaut à $x^2-4=0$, soit $(x-2)(x+2)=0$. Un carré égal à $4$ peut avoir pour base $2$ ou $-2$.

**Étape 2 — Trouver les solutions.**
On obtient $x-2=0$ ou $x+2=0$, donc $x=2$ ou $x=-2$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution négative et B oublie la solution positive. D est faux puisque $2^2=4$. C est correcte : les deux solutions doivent être données.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ ou $x=-2$ ».`,
    r`**Étape 1 — Chercher les racines.**
Pour $x^2-5x+6$, le discriminant vaut $\Delta=25-24=1$. Les racines sont $\frac{5-1}{2}=2$ et $\frac{5+1}{2}=3$. On a $x^2-5x+6=(x-2)(x-3)$.

**Étape 2 — Étudier le signe.**
Le coefficient dominant est $a=1>0$. Le trinôme est donc positif à l'extérieur des racines, soit sur $]-\infty\,;\,2[\cup]3\,;\,+\infty[$, et négatif entre les racines.

**Étape 3 — Réfuter l'intervalle proposé.**
L'intervalle $]2\,;\,3[$ est celui où le trinôme est négatif, pas positif. Un test simple le confirme : en $x=0$, on a $x^2-5x+6=6>0$, donc $0$ doit appartenir à l'ensemble solution. La réponse est négative.

> **Conclusion.** La réponse est « non » : l'ensemble solution est $]-\infty\,;\,2[\cup]3\,;\,+\infty[$ et non $]2\,;\,3[$.`,
    r`**Étape 1 — Vérifier A et B.**
A : dans $f(x)=-x^2+4x-1$, le coefficient de $x^2$ est $a=-1$ : vraie. B : comme $a=-1<0$, la parabole est tournée vers le bas : vraie.

**Étape 2 — Vérifier C.**
C : le terme linéaire est $4x$, donc son coefficient est $b=4$ : vraie. On ne confond pas $a$, coefficient de $x^2$, et $b$, coefficient de $x$.

**Étape 3 — Réfuter D.**
D : le coefficient dominant est $a=-1$ et non $4$ ; le nombre $4$ est le coefficient de $x$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le coefficient dominant est $a=-1$ », la proposition B : « la parabole est tournée vers le bas » et la proposition C : « le coefficient du terme linéaire est $b=4$ ».`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=3x^2-12x+7$, on a $a=3$ et $b=-12$, donc $\alpha=-\frac{b}{2a}=-\frac{-12}{2\times 3}=\frac{12}{6}=2$.

**Étape 2 — Calculer l'ordonnée du sommet.**
Le sommet a pour ordonnée $\beta=f(\alpha)=f(2)$. On remplace : $f(2)=3\times 2^2-12\times 2+7=12-24+7=-5$.

**Étape 3 — Vérifier la cohérence.**
On a bien $\beta=f(\alpha)$ et non $\beta=-\frac{\Delta}{4a}$ appliqué avec une erreur de signe. Le sommet est le point $(2\,;\,-5)$ et $-5$ est l'ordonnée cherchée.

> **Conclusion.** L'ordonnée du sommet vaut $\boxed{-5}$.`,
    r`**Étape 1 — Identifier le signe de $a$.**
On a $d(x)=-x^2+4x-3=-(x-1)(x-3)$. Le coefficient dominant est $a=-1<0$ : la parabole est tournée vers le bas et le trinôme est positif entre ses racines.

**Étape 2 — Dresser le signe.**
Les racines sont $1$ et $3$. Comme $a<0$, $d(x)>0$ sur $]1\,;\,3[$, $d(x)<0$ sur $]-\infty\,;\,1[\cup]3\,;\,+\infty[$ et $d(x)=0$ en $1$ et en $3$.

**Étape 3 — Éliminer les distracteurs.**
A est l'ensemble où $d(x)<0$ ; B inclut les racines où $d(x)=0$ ; D est faux. C est correcte. On peut tester $x=2$ : $d(2)=-4+8-3=1>0$.

> **Conclusion.** La bonne réponse est la proposition C : « $]1\,;\,3[$ ».`,
    r`**Étape 1 — Identifier le dénominateur.**
Dans le quotient $\frac{x^2-3x+2}{x-2}$, le dénominateur est $x-2$. Il ne doit pas être nul, donc on doit exclure la valeur qui annule $x-2$.

**Étape 2 — Résoudre $x-2=0$.**
On a $x-2=0$ si et seulement si $x=2$. La valeur $2$ est donc interdite, même si le numérateur s'annule aussi en $2$.

**Étape 3 — Interpréter dans le tableau de signes.**
En $x=2$, le quotient prendrait la forme indéterminée $\frac{0}{0}$ et n'est pas défini. Dans un tableau de signes, on place une double barre en $x=2$ et un crochet ouvert à la valeur interdite. La réponse est positive.

> **Conclusion.** La réponse est « oui » : $x=2$ annule le dénominateur et est donc une valeur interdite.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=x^2-4x+1$, on a $a=1$ et $b=-4$, donc $\alpha=-\frac{b}{2a}=\frac{4}{2}=2$. La forme canonique est $f(x)=(x-2)^2-3$.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
L'intervalle d'étude est $[0\,;\,1]$. Or $2\notin[0\,;\,1]$ : le sommet n'est pas dans l'intervalle. On ne peut donc pas répondre que le minimum vaut $f(2)=-3$.

**Étape 3 — Étudier sur l'intervalle.**
Pour $x\in[0\,;\,1]$, on a $x\le 1<2$, donc la fonction $f$ est décroissante sur $[0\,;\,1]$. Le minimum est atteint au bord droit : $f(1)=1-4+1=-2$. On vérifie que $f(0)=1>-2$.

> **Conclusion.** Le minimum de $f$ sur $[0\,;\,1]$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Comparer le terme de plus haut degré.**
En développant $a\left(x-\frac13\right)(x-3)$, le coefficient de $x^2$ est $a$. Dans $3x^2-10x+3$, le coefficient de $x^2$ est $3$, donc $a=3$.

**Étape 2 — Vérifier le développement.**
On a $3\left(x-\frac13\right)(x-3)=3\left(x^2-3x-\frac{x}{3}+1\right)=3\left(x^2-\frac{10}{3}x+1\right)=3x^2-10x+3$.

**Étape 3 — Conclure.**
Le facteur $a$ vaut bien $3$. L'oublier donnerait $x^2-\frac{10}{3}x+1$, qui n'est pas égal au trinôme initial. La réponse est positive.

> **Conclusion.** La réponse est « oui » : le réel $a$ vaut bien $3$.`,
    r`**Étape 1 — Factoriser le trinôme.**
On a $-x^2+2x+3=-(x^2-2x-3)=-(x-3)(x+1)$. Les racines sont donc $-1$ et $3$, et le coefficient dominant est $a=-1<0$.

**Étape 2 — Étudier le signe.**
Comme $a<0$, le trinôme est positif entre ses racines et négatif à l'extérieur. On cherche les solutions de $-x^2+2x+3\ge 0$ : l'intervalle entre les racines est inclus car l'inégalité est large.

**Étape 3 — Éliminer les distracteurs.**
A est l'ensemble où le trinôme est négatif ; B et C ne correspondent pas aux racines $-1$ et $3$ ; C exclut à tort les bornes. D est correcte. On vérifie avec $x=0$ : $-0+0+3=3\ge 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $[-1\,;\,3]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $m=2$, $m^2-4=0$ et $m-2=0$, donc $f_2(x)=1$, qui n'est pas du second degré : vraie. B : pour $m=-2$, $m^2-4=0$ et $m-2=-4$, donc $f_{-2}(x)=-4x+1$, qui n'est pas du second degré : vraie.

**Étape 2 — Vérifier C.**
C : pour $m=0$, le coefficient de $x^2$ vaut $0^2-4=-4\ne 0$, donc $f_0$ est bien du second degré : vraie.

**Étape 3 — Réfuter D.**
D : les cas $m=2$ et $m=-2$ montrent que $f_m$ n'est pas toujours du second degré. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $m=2$, $f_m$ n'est pas du second degré », la proposition B : « pour $m=-2$, $f_m$ n'est pas du second degré » et la proposition C : « pour $m=0$, $f_m$ est du second degré ».`,
    r`**Étape 1 — Poser $X=x^2$.**
On pose $X=x^2$, avec la contrainte $X\ge 0$. L'équation $x^4+2x^2-3=0$ devient $X^2+2X-3=0$.

**Étape 2 — Résoudre en $X$.**
On factorise $X^2+2X-3=(X-1)(X+3)$. Les solutions sont $X=1$ et $X=-3$. Mais $X=x^2\ge 0$, donc la solution $X=-3$ est à rejeter.

**Étape 3 — Revenir à $x$.**
Il reste $X=1$, soit $x^2=1$, donc $x=1$ ou $x=-1$. L'équation admet deux solutions réelles distinctes. L'erreur fréquente serait d'accepter $X=-3$ ou d'oublier $x=-1$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Calculer l'abscisse du sommet.**
Pour $f(x)=-x^2+6x-5$, on a $a=-1$ et $b=6$, donc $\alpha=-\frac{b}{2a}=-\frac{6}{-2}=3$. Comme $a=-1<0$, la parabole est tournée vers le bas et le sommet donne le maximum.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
L'intervalle d'étude est $[0\,;\,4]$. On a bien $3\in[0\,;\,4]$, donc le maximum sur l'intervalle est atteint au sommet.

**Étape 3 — Calculer ce maximum.**
On a $f(3)=-3^2+6\times 3-5=-9+18-5=4$. On vérifie aux bornes : $f(0)=-5$ et $f(4)=-16+24-5=3$, tous deux inférieurs à $4$. Le maximum vaut donc $4$.

> **Conclusion.** Le maximum de $f$ sur $[0\,;\,4]$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : en développant $2\left(x-\frac12\right)(x-2)$, on obtient $2x^2-5x+2$ : vraie. B : $\Delta=(-5)^2-4\times 2\times 2=25-16=9$ : vraie.

**Étape 2 — Vérifier C.**
C : les racines sont $\frac{5-3}{4}=\frac12$ et $\frac{5+3}{4}=2$. Comme $a=2>0$, le trinôme est négatif entre ses racines, donc sur $\left]\frac12\,;\,2\right[$ : vraie.

**Étape 3 — Réfuter D.**
D : le développement de $\left(x-\frac12\right)(x-2)$ vaut $x^2-\frac52x+1$, soit la moitié de $f(x)$ ; il manque le facteur $a=2$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « sa factorisation est $2\left(x-\frac12\right)(x-2)$ », la proposition B : « son discriminant vaut $9$ » et la proposition C : « il est négatif entre ses racines $\frac12$ et $2$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
On a $x^2-3x+2=(x-1)(x-2)$. L'équation $x^2-3x+2=0$ équivaut donc à $x-1=0$ ou $x-2=0$, soit $x=1$ ou $x=2$.

**Étape 2 — Identifier le bon objet mathématique.**
L'ensemble des solutions se note avec des accolades, car il s'agit d'un ensemble fini de deux nombres : $\{1\,;\,2\}$. Les crochets sont réservés aux intervalles, et écrire « $S=1$ et $2$ » n'est pas une écriture d'ensemble.

**Étape 3 — Éliminer les distracteurs.**
B utilise des crochets d'intervalle, ce qui inclurait tous les réels entre $1$ et $2$ ; C n'est pas une écriture d'ensemble correcte ; D est faux puisque $1$ et $2$ sont solutions. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\{1\,;\,2\}$ ».`,
  ],
  "1re-second-degre-p10-s0": [
    r`**Étape 1 — Écrire le discriminant réduit.** 
Lorsque $b = 2b'$, on pose :
$$\Delta' = b'^2 - ac.$$
Cette quantité divise par $4$ le discriminant classique $\Delta = b^2 - 4ac$, car $b^2 = 4b'^2$.

**Étape 2 — Vérifier la relation avec $\Delta$.** 
$$\Delta = (2b')^2 - 4ac = 4b'^2 - 4ac = 4(b'^2 - ac) = 4\Delta'.$$
Le signe de $\Delta'$ est donc le même que celui de $\Delta$.

**Étape 3 — Éliminer les autres propositions.** 
A remplace $ac$ par $4ac$ ; C double $b'^2$ sans raison ; D utilise $b^2$ au lieu de $b'^2$. Seule la proposition B reproduit la définition.

> **Conclusion.** La bonne réponse est la proposition B : « $b'^2 - ac$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et $b'$.** 
Pour $2x^2 + 6x + 1$, on a $a = 2$, $b = 6$ et $c = 1$. Comme $b = 6 = 2 \times 3$, on pose $b' = 3$.

**Étape 2 — Appliquer la formule $\Delta' = b'^2 - ac$.** 
$$\Delta' = 3^2 - 2 \times 1 = 9 - 2 = 7.$$

**Étape 3 — Vérifier par le discriminant classique.** 
$$\Delta = b^2 - 4ac = 6^2 - 4 \times 2 \times 1 = 36 - 8 = 28 = 4 \times 7.$$
On retrouve bien $\Delta' = \frac{\Delta}{4} = 7$.

> **Conclusion.** Le discriminant réduit vaut $\boxed{7}$.`,
    r`**Étape 1 — Repérer $b'$ et les coefficients.** 
Pour $5x^2 - 8x + 3$, on a $a = 5$, $b = -8$ et $c = 3$. Comme $b = 2 \times (-4)$, on pose $b' = -4$.

**Étape 2 — Calculer $\Delta'$.** 
$$\Delta' = b'^2 - ac = (-4)^2 - 5 \times 3 = 16 - 15 = 1.$$

**Étape 3 — Éliminer les autres propositions.** 
$4$ est le discriminant classique $\Delta = (-8)^2 - 4 \times 5 \times 3 = 64 - 60 = 4 = 4\Delta'$ ; $-1$ et $16$ ne correspondent à aucun calcul correct. Seule la proposition C donne $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $x^2 - 2x - 3 = 0$, on a $a = 1$, $b = -2$ donc $b' = -1$, et $c = -3$. Ainsi :
$$\Delta' = b'^2 - ac = (-1)^2 - 1 \times (-3) = 1 + 3 = 4.$$

**Étape 2 — Appliquer la formule des racines.** 
Comme $\Delta' = 4 > 0$ et $\sqrt{\Delta'} = 2$ :
$$x = \frac{-b' \pm \sqrt{\Delta'}}{a} = \frac{1 \pm 2}{1}.$$
On obtient $x_1 = 1 - 2 = -1$ et $x_2 = 1 + 2 = 3$.

**Étape 3 — Vérifier.** 
$(-1)^2 - 2(-1) - 3 = 1 + 2 - 3 = 0$ et $3^2 - 2 \times 3 - 3 = 9 - 6 - 3 = 0$. La plus grande solution est $3$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la relation entre $\Delta$ et $\Delta'$.** 
Si $b = 2b'$, alors :
$$\Delta = b^2 - 4ac = 4b'^2 - 4ac = 4(b'^2 - ac) = 4\Delta'.$$
La proposition A est vraie.

**Étape 2 — Vérifier la formule de $\Delta'$ et le nombre de racines.** 
- B : la définition du discriminant réduit est bien $\Delta' = b'^2 - ac$. B est vraie.
- C : $\Delta = 4\Delta'$ a le signe de $\Delta'$, donc $\Delta' > 0$ équivaut à $\Delta > 0$, et l'équation admet deux solutions réelles distinctes. C est vraie.

**Étape 3 — Éliminer la proposition D.** 
Les racines s'écrivent $x = \frac{-b' \pm \sqrt{\Delta'}}{a}$ et non avec $2a$ au dénominateur : le facteur $2$ a déjà été absorbé dans $b'$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $b = 2b'$, alors $\Delta = 4\Delta'$. », la proposition B : « $\Delta' = b'^2 - ac$. » et la proposition C : « Si $\Delta' > 0$, l'équation $ax^2 + bx + c = 0$ ($a \neq 0$) admet deux solutions réelles distinctes. ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $2x^2 - 6x + 3 = 0$, on a $a = 2$, $b = -6$ donc $b' = -3$, et $c = 3$. Donc :
$$\Delta' = b'^2 - ac = (-3)^2 - 2 \times 3 = 9 - 6 = 3.$$

**Étape 2 — Appliquer la formule des racines.** 
Comme $\Delta' = 3 > 0$ :
$$x = \frac{-b' \pm \sqrt{\Delta'}}{a} = \frac{3 \pm \sqrt{3}}{2}.$$

**Étape 3 — Éliminer les autres propositions.** 
B donne le signe opposé pour la partie rationnelle ; C oublie la division par $a = 2$ ; D utilise $\sqrt{15}$ alors que $\Delta = 4\Delta' = 12$ et non $60$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{3 \pm \sqrt{3}}{2}$ ».`,
    r`**Étape 1 — Exprimer le discriminant réduit en fonction de $m$.** 
Pour $x^2 - 4x + m$, on a $a = 1$, $b = -4$ donc $b' = -2$, et $c = m$. Ainsi :
$$\Delta' = (-2)^2 - 1 \times m = 4 - m.$$

**Étape 2 — Imposer la condition de racine double.** 
Le trinôme admet une racine double si et seulement si $\Delta' = 0$, c'est-à-dire :
$$4 - m = 0 \iff m = 4.$$

**Étape 3 — Vérifier.** 
Pour $m = 4$, le trinôme devient $x^2 - 4x + 4 = (x-2)^2$, qui admet bien la racine double $x = 2$. La valeur cherchée est $4$.

> **Conclusion.** La valeur de $m$ est $\boxed{4}$.`,
    r`**Étape 1 — Identifier $b'$ et les coefficients.** 
Pour $3x^2 + 4x - 1$, on a $a = 3$, $b = 4$ donc $b' = 2$, et $c = -1$.

**Étape 2 — Calculer $\Delta'$.** 
$$\Delta' = b'^2 - ac = 2^2 - 3 \times (-1) = 4 + 3 = 7.$$

**Étape 3 — Éliminer les autres propositions.** 
$4$ est $b'^2$ seul (l'oubli du terme $-ac$), $28$ est le discriminant classique $\Delta = 4 \times 7$ et $1$ ne correspond à aucun calcul. Seule la proposition D donne $7$.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $2x^2 - 5x + 2 = 0$, on a $a = 2$, $b = -5$ donc $b' = -\frac{5}{2}$, et $c = 2$. Ainsi :
$$\Delta' = b'^2 - ac = \left(-\frac{5}{2}\right)^2 - 2 \times 2 = \frac{25}{4} - 4 = \frac{9}{4}.$$

**Étape 2 — Appliquer la formule des racines.** 
Comme $\Delta' = \frac{9}{4} > 0$ et $\sqrt{\Delta'} = \frac{3}{2}$ :
$$x = \frac{-b' \pm \sqrt{\Delta'}}{a} = \frac{\frac{5}{2} \pm \frac{3}{2}}{2}.$$
On calcule séparément : $\frac{5}{2} - \frac{3}{2} = 1$, d'où $x_1 = \frac{1}{2}$ ; puis $\frac{5}{2} + \frac{3}{2} = 4$, d'où $x_2 = \frac{4}{2} = 2$.

**Étape 3 — Vérifier.** 
$2 \times \left(\frac{1}{2}\right)^2 - 5 \times \frac{1}{2} + 2 = \frac{1}{2} - \frac{5}{2} + 2 = 0$ et $2 \times 2^2 - 5 \times 2 + 2 = 8 - 10 + 2 = 0$. La plus petite solution est $\frac{1}{2} = 0{,}5$.

> **Conclusion.** La plus petite solution est $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier $b'$ et calculer $\Delta'$.** 
Pour $f(x) = 4x^2 - 12x + 5$, on a $a = 4$, $b = -12$ donc $b' = -6$ : la proposition A est vraie. Ensuite :
$$\Delta' = (-6)^2 - 4 \times 5 = 36 - 20 = 16.$$
La proposition B, qui annonce $32$, est fausse. On a $\Delta = 4\Delta' = 64$ : la proposition D est vraie.

**Étape 2 — Résoudre $f(x) = 0$.** 
Comme $\Delta' = 16 > 0$ et $\sqrt{\Delta'} = 4$ :
$$x = \frac{-b' \pm \sqrt{\Delta'}}{a} = \frac{6 \pm 4}{4}.$$
Donc $x_1 = \frac{6 - 4}{4} = \frac{1}{2}$ et $x_2 = \frac{6 + 4}{4} = \frac{5}{2}$. La proposition C est vraie.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $b' = -6$ », la proposition C : « L'équation $f(x) = 0$ a pour solutions $\frac{1}{2}$ et $\frac{5}{2}$. » et la proposition D : « $\Delta = 4\Delta'$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit de $f$.** 
Pour $f(x) = x^2 - 2mx + m + 2$, on a $a = 1$, $b = -2m$ donc $b' = -m$, et $c = m + 2$. Donc :
$$\Delta' = b'^2 - ac = (-m)^2 - 1 \times (m + 2) = m^2 - m - 2.$$

**Étape 2 — Factoriser et étudier le signe.** 
On remarque que $m = -1$ et $m = 2$ sont racines de $m^2 - m - 2$, donc :
$$\Delta' = (m + 1)(m - 2).$$
Un trinôme $m^2 - m - 2$ de coefficient dominant $1 > 0$ est strictement positif à l'extérieur de ses racines. Ainsi $\Delta' > 0$ si et seulement si :
$$m < -1 \quad\text{ou}\quad m > 2.$$

**Étape 3 — Éliminer les autres propositions.** 
A correspond à $\Delta' < 0$ (aucune racine réelle) ; C et D incluent les valeurs $m = -1$ et $m = 2$ pour lesquelles $\Delta' = 0$ (racine double). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $m \in ]-\infty\,;\,-1[ \cup ]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $(m-1)x^2 + 2mx + m + 2$, on a $a = m - 1 \neq 0$, $b = 2m$ donc $b' = m$, et $c = m + 2$. Ainsi :
$$\Delta' = b'^2 - ac = m^2 - (m - 1)(m + 2).$$

**Étape 2 — Développer et simplifier.** 
$$(m-1)(m+2) = m^2 + 2m - m - 2 = m^2 + m - 2,$$
donc :
$$\Delta' = m^2 - (m^2 + m - 2) = 2 - m.$$

**Étape 3 — Imposer la condition de racine double.** 
Le trinôme admet une racine double si et seulement si $\Delta' = 0$ :
$$2 - m = 0 \iff m = 2.$$
Pour $m = 2$, le trinôme vaut $x^2 + 4x + 4 = (x+2)^2$, qui a bien une racine double.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $mx^2 + 2(m+1)x + m - 1$, on a $a = m \neq 0$, $b = 2(m+1)$ donc $b' = m + 1$, et $c = m - 1$. Donc :
$$\Delta' = (m+1)^2 - m(m-1).$$

**Étape 2 — Simplifier.** 
$$(m+1)^2 = m^2 + 2m + 1, \qquad m(m-1) = m^2 - m,$$
d'où :
$$\Delta' = m^2 + 2m + 1 - m^2 + m = 3m + 1.$$

**Étape 3 — Résoudre et éliminer les autres propositions.** 
La racine double correspond à $\Delta' = 0$, soit $3m + 1 = 0$ et $m = -\frac{1}{3}$. Cette valeur est non nulle, donc acceptable. Les valeurs $\frac{1}{3}$, $3$ et $-3$ ne donnent pas $\Delta' = 0$ (elles donnent respectivement $2$, $10$ et $-8$). Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m = -\frac{1}{3}$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit en fonction de $m$.** 
Pour $x^2 - 2mx + 3m - 2$, on a $a = 1$, $b = -2m$ donc $b' = -m$, et $c = 3m - 2$. Ainsi :
$$\Delta' = (-m)^2 - 1 \times (3m - 2) = m^2 - 3m + 2.$$

**Étape 2 — Factoriser et trouver les valeurs de $m$.** 
On remarque $m^2 - 3m + 2 = (m - 1)(m - 2)$. La racine double apparaît pour $\Delta' = 0$, c'est-à-dire $m = 1$ ou $m = 2$.

**Étape 3 — Vérifier et additionner.** 
- Pour $m = 1$ : $x^2 - 2x + 1 = (x-1)^2$, racine double $1$.
- Pour $m = 2$ : $x^2 - 4x + 4 = (x-2)^2$, racine double $2$.
La somme des deux valeurs de $m$ est $1 + 2 = 3$.

> **Conclusion.** La somme des deux valeurs de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $\Delta'$ et vérifier les propositions A et B.** 
Avec $a = 1$, $b = -2(m+1)$ donc $b' = -(m+1)$, et $c = m^2 + 1$ :
$$\Delta' = (m+1)^2 - (m^2 + 1) = m^2 + 2m + 1 - m^2 - 1 = 2m.$$
La proposition A est vraie. Comme $a = 1 > 0$, $f$ a deux racines distinctes si et seulement si $\Delta' > 0$, soit $2m > 0$ ou $m > 0$. La proposition B est vraie.

**Étape 2 — Étudier le cas $m = 0$.** 
Pour $m = 0$, $f(x) = x^2 - 2x + 1 = (x-1)^2$ : la racine double est $x = 1$, et non $x = 0$. La proposition C est fausse et la proposition D est vraie.

**Étape 3 — Conclure.** 
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta' = 2m$ », la proposition B : « $f$ admet deux racines réelles distinctes si et seulement si $m > 0$. » et la proposition D : « Pour $m = 0$, $f(x) = (x-1)^2$. ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $mx^2 + 2(m-1)x + m + 3$, on a $a = m \neq 0$, $b = 2(m-1)$ donc $b' = m - 1$, et $c = m + 3$. Ainsi :
$$\Delta' = (m-1)^2 - m(m+3).$$

**Étape 2 — Développer et réduire.** 
$$(m-1)^2 = m^2 - 2m + 1, \qquad m(m+3) = m^2 + 3m,$$
d'où :
$$\Delta' = m^2 - 2m + 1 - m^2 - 3m = 1 - 5m.$$

**Étape 3 — Résoudre et tenir compte de $m \neq 0$.** 
Deux solutions réelles distinctes équivalent à $\Delta' > 0$, soit $1 - 5m > 0$, c'est-à-dire $m < \frac{1}{5}$. Comme $m \neq 0$, on exclut $0$ :
$$m \in ]-\infty\,;\,0[ \cup ]0\,;\,\frac{1}{5}[.$$
Les propositions A (qui oublie $m \neq 0$), B et D sont donc incorrectes. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $m \in ]-\infty\,;\,0[ \cup ]0\,;\,\frac{1}{5}[$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $(m-1)x^2 + 2mx + m + 3$ avec $m \neq 1$, on a $a = m - 1$, $b = 2m$ donc $b' = m$, et $c = m + 3$. Donc :
$$\Delta' = m^2 - (m-1)(m+3).$$

**Étape 2 — Développer et simplifier.** 
$$(m-1)(m+3) = m^2 + 3m - m - 3 = m^2 + 2m - 3,$$
d'où :
$$\Delta' = m^2 - (m^2 + 2m - 3) = 3 - 2m.$$

**Étape 3 — Résoudre et vérifier.** 
La racine double correspond à $\Delta' = 0$ :
$$3 - 2m = 0 \iff m = \frac{3}{2} = 1{,}5.$$
Cette valeur est différente de $1$. Pour $m = 1{,}5$ : $0{,}5x^2 + 3x + 4{,}5 = 0{,}5(x^2 + 6x + 9) = 0{,}5(x+3)^2$, racine double $-3$. La valeur cherchée est $1{,}5$.

> **Conclusion.** La valeur de $m$ est $\boxed{1.5}$.`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $mx^2 + 2x + \frac{1}{m} = 0$ avec $m \neq 0$, on a $a = m$, $b = 2$ donc $b' = 1$, et $c = \frac{1}{m}$. Ainsi :
$$\Delta' = b'^2 - ac = 1^2 - m \times \frac{1}{m} = 1 - 1 = 0.$$

**Étape 2 — Interpréter $\Delta' = 0$.** 
Le discriminant réduit est nul pour tout $m \neq 0$ : l'équation admet donc une unique solution réelle, qui est une racine double :
$$x = \frac{-b'}{a} = \frac{-1}{m} = -\frac{1}{m}.$$

**Étape 3 — Vérifier et éliminer les autres propositions.** 
On peut vérifier : $m\left(-\frac{1}{m}\right)^2 + 2\left(-\frac{1}{m}\right) + \frac{1}{m} = \frac{1}{m} - \frac{2}{m} + \frac{1}{m} = 0$. Les propositions A et B contredisent $\Delta' = 0$, et C donne le mauvais signe. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « une unique solution réelle égale à $-\frac{1}{m}$ ».`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $x^2 - 2(m+1)x + m^2 + 3m + 2$, on a $a = 1$, $b = -2(m+1)$ donc $b' = -(m+1)$, et $c = m^2 + 3m + 2$. Donc :
$$\Delta' = (m+1)^2 - (m^2 + 3m + 2).$$

**Étape 2 — Simplifier.** 
$$(m+1)^2 = m^2 + 2m + 1,$$
d'où :
$$\Delta' = m^2 + 2m + 1 - m^2 - 3m - 2 = -m - 1.$$

**Étape 3 — Résoudre et conclure.** 
Le trinôme admet au moins une racine réelle si et seulement si $\Delta' \ge 0$ :
$$-m - 1 \ge 0 \iff m \le -1.$$
La plus grande valeur possible de $m$ est donc $-1$. Pour $m = -1$, le trinôme vaut $x^2$, qui admet la racine double $0$.

> **Conclusion.** La plus grande valeur de $m$ est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le discriminant réduit.** 
Pour $f_m(x) = mx^2 + 2(m-1)x + m + 1$ avec $m \neq 0$, on a $a = m$, $b = 2(m-1)$ donc $b' = m - 1$, et $c = m + 1$. Ainsi :
$$\Delta' = (m-1)^2 - m(m+1) = m^2 - 2m + 1 - m^2 - m = 1 - 3m.$$
La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.** 
Comme $a = m$ peut être positif ou négatif, le nombre de racines est régi par le signe de $\Delta = 4\Delta'$, indépendamment du signe de $a$ : deux racines distinctes si et seulement si $\Delta' > 0$, soit $1 - 3m > 0$ et $m < \frac{1}{3}$, avec $m \neq 0$. La proposition B est vraie.

**Étape 3 — Vérifier les cas particuliers et la proposition C.** 
- Pour $m = \frac{1}{3}$ : $\Delta' = 0$ et la racine double vaut $x = \frac{-b'}{a} = \frac{1 - m}{m} = \frac{\frac{2}{3}}{\frac{1}{3}} = 2$, et non $-2$. La proposition C est fausse.
- Pour $m = 1$ : $f_1(x) = x^2 + 2$, ce qui confirme la proposition D. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta' = 1 - 3m$ », la proposition B : « $f_m$ admet deux racines réelles distinctes si et seulement si $m < \frac{1}{3}$ et $m \neq 0$. » et la proposition D : « Pour $m = 1$, $f_1(x) = x^2 + 2$. ».`,
  ],
  "1re-second-degre-p10-s1": [
    r`**Étape 1 — Reconnaître la forme canonique de l'expression.** 
En développant chaque carré :
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2(a^2+b^2+c^2-ab-bc-ca).$$
Ainsi :
$$a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right].$$

**Étape 2 — Étudier le signe.** 
Une somme de carrés est positive ou nulle, donc cette quantité est positive ou nulle. Elle est nulle si et seulement si les trois carrés sont nuls, c'est-à-dire $a=b$, $b=c$ et $c=a$, soit $a=b=c$.

**Étape 3 — Éliminer les autres propositions.** 
A est fausse car l'expression vaut $0$ lorsque $a=b=c$ ; C est fausse car l'expression n'est jamais strictement négative ; D est fausse car le signe ne dépend pas de $a+b+c$ (avec $(a,b,c)=(1,1,-1)$, l'expression vaut $4 > 0$). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « positive ou nulle, avec égalité si et seulement si $a = b = c$. ».`,
    r`**Étape 1 — Utiliser l'identité de la forme canonique.** 
Pour $x > 0$, on écrit :
$$x + \frac{1}{x} - 2 = \left(\sqrt{x} - \frac{1}{\sqrt{x}}\right)^2 \ge 0.$$
Donc $x + \frac{1}{x} \ge 2$ pour tout $x > 0$.

**Étape 2 — Atteindre la borne.** 
L'égalité a lieu si et seulement si $\sqrt{x} = \frac{1}{\sqrt{x}}$, c'est-à-dire $x = 1$. En $x = 1$, on obtient bien $1 + 1 = 2$.

**Étape 3 — Conclure.** 
La valeur $2$ est atteinte : c'est donc le minimum de $x + \frac{1}{x}$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La valeur minimale est $\boxed{2}$.`,
    r`**Étape 1 — Relier l'égalité à la forme canonique.** 
On sait que pour tous réels $a$, $b$, $c$ :
$$a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right].$$

**Étape 2 — Caractériser l'égalité.** 
L'égalité demandée équivaut à $(a-b)^2+(b-c)^2+(c-a)^2 = 0$. Une somme de carrés est nulle si et seulement si chaque carré est nul, donc $a=b$, $b=c$ et $c=a$.

**Étape 3 — Éliminer les autres propositions.** 
A ne convient pas (par exemple $a=b=1$, $c=-1$ donne $6 \neq 0$) ; B est une condition sur la somme, insuffisante ; D est trop restrictive et ne caractérise pas l'égalité. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $a = b = c$ ».`,
    r`**Étape 1 — Écrire sous forme canonique.** 
Pour $x > 0$ :
$$x + \frac{4}{x} - 4 = \left(\sqrt{x} - \frac{2}{\sqrt{x}}\right)^2 \ge 0.$$
On en déduit $x + \frac{4}{x} \ge 4$.

**Étape 2 — Chercher le cas d'égalité.** 
L'égalité a lieu lorsque $\sqrt{x} = \frac{2}{\sqrt{x}}$, soit $x = 2$. En $x = 2$, on obtient $2 + 2 = 4$.

**Étape 3 — Conclure.** 
La borne $4$ est atteinte pour $x = 2$, c'est donc le minimum cherché.

> **Conclusion.** La valeur minimale est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier l'inégalité générale.** 
La forme canonique donne
$$a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right] \ge 0,$$
donc $a^2+b^2+c^2 \ge ab+bc+ca$. La proposition A est vraie, et le cas d'égalité impose $a=b=c$ : la proposition B est vraie.

**Étape 2 — Vérifier l'inégalité pour $x > 0$.** 
$$x + \frac{1}{x} - 2 = \left(\sqrt{x} - \frac{1}{\sqrt{x}}\right)^2 \ge 0,$$
donc $x + \frac{1}{x} \ge 2$ pour tout $x > 0$. La proposition C est vraie.

**Étape 3 — Éliminer la proposition D.** 
L'égalité $x + \frac{1}{x} = 2$ a lieu pour $x = 1$, et non $x = 2$ (pour $x=2$, on obtient $2 + \frac12 = 2{,}5$). La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a$, $b$, $c$, $a^2+b^2+c^2 \ge ab+bc+ca$. », la proposition B : « L'égalité $a^2+b^2+c^2 = ab+bc+ca$ a lieu si et seulement si $a = b = c$. » et la proposition C : « Pour tout $x > 0$, $x + \frac{1}{x} \ge 2$. ».`,
    r`**Étape 1 — Mettre sous forme canonique.** 
Pour $x > 0$ :
$$x + \frac{9}{x} - 6 = \left(\sqrt{x} - \frac{3}{\sqrt{x}}\right)^2 \ge 0.$$
Donc $x + \frac{9}{x} \ge 6$.

**Étape 2 — Atteindre la borne.** 
L'égalité a lieu lorsque $\sqrt{x} = \frac{3}{\sqrt{x}}$, soit $x = 3$. En $x = 3$, on obtient $3 + 3 = 6$.

**Étape 3 — Éliminer les autres propositions.** 
$3$ est la valeur de $x$ donnant le minimum, $9$ le produit $x \times \frac{9}{x}$ et $12$ la valeur en $x = 4$ ($4 + \frac{9}{4} \neq 12$). Seule la proposition A donne le minimum.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Faire apparaître une somme $u + \frac{k}{u}$.** 
Pour $x > 0$ :
$$3x + \frac{12}{x} = 3\left(x + \frac{4}{x}\right).$$

**Étape 2 — Appliquer l'inégalité $u + \frac{4}{u} \ge 4$.** 
On sait que pour $x > 0$, $x + \frac{4}{x} \ge 4$, avec égalité pour $x = 2$. Donc :
$$3x + \frac{12}{x} \ge 3 \times 4 = 12.$$

**Étape 3 — Vérifier l'atteinte.** 
Pour $x = 2$, on obtient $3 \times 2 + \frac{12}{2} = 6 + 6 = 12$. Le minimum est donc atteint et vaut $12$.

> **Conclusion.** La valeur minimale est $\boxed{12}$.`,
    r`**Étape 1 — Développer chaque carré.** 
$$(a-b)^2+(b-c)^2+(c-a)^2 = (a^2-2ab+b^2)+(b^2-2bc+c^2)+(c^2-2ca+a^2).$$

**Étape 2 — Regrouper les termes.** 
Chaque carré $a^2$, $b^2$, $c^2$ apparaît deux fois, et chaque produit $ab$, $bc$, $ca$ apparaît avec le coefficient $-2$ :
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2a^2+2b^2+2c^2-2ab-2bc-2ca = 2(a^2+b^2+c^2-ab-bc-ca).$$

**Étape 3 — Éliminer les autres propositions.** 
A oublie le facteur $2$ ; B et C ont des signes plus erronés. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2(a^2+b^2+c^2-ab-bc-ca)$ ».`,
    r`**Étape 1 — Se ramener à $x > 0$.** 
Posons $y = -x > 0$. Alors :
$$x + \frac{1}{x} = -\left(y + \frac{1}{y}\right).$$

**Étape 2 — Appliquer l'inégalité pour $y > 0$.** 
On sait que $y + \frac{1}{y} \ge 2$ pour $y > 0$, avec égalité en $y = 1$. En multipliant par $-1$ :
$$x + \frac{1}{x} = -\left(y + \frac{1}{y}\right) \le -2.$$

**Étape 3 — Vérifier l'atteinte.** 
Pour $x = -1$, on obtient $-1 + \frac{1}{-1} = -2$. La borne $-2$ est donc atteinte : c'est la plus grande valeur.

> **Conclusion.** La plus grande valeur est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.** 
L'identité donnée s'écrit
$$x + \frac{4}{x} - 4 = \left(\sqrt{x} - \frac{2}{\sqrt{x}}\right)^2 \ge 0,$$
donc $x + \frac{4}{x} \ge 4$ pour tout $x > 0$ : A et D sont vraies.

**Étape 2 — Chercher le cas d'égalité.** 
L'égalité a lieu si et seulement si $\sqrt{x} = \frac{2}{\sqrt{x}}$, soit $x = 2$ (car $x > 0$). La proposition B est vraie.

**Étape 3 — Éliminer la proposition C.** 
Pour $x = 4$, on obtient $4 + \frac{4}{4} = 5 \neq 4$ : l'égalité n'a pas lieu en $x = 4$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x > 0$, $x + \frac{4}{x} \ge 4$. », la proposition B : « L'égalité est obtenue pour $x = 2$. » et la proposition D : « Pour tout $x > 0$, $x + \frac{4}{x} - 4 \ge 0$. ».`,
    r`**Étape 1 — Relier $a^2+b^2+c^2$ à $ab+bc+ca$.** 
La forme canonique donne :
$$a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right] \ge 0,$$
donc $a^2+b^2+c^2 \ge ab+bc+ca$.

**Étape 2 — Utiliser la condition $a+b+c = 3$.** 
En élevant au carré :
$$(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca),$$
soit $9 = a^2+b^2+c^2+2(ab+bc+ca)$, d'où $ab+bc+ca = \frac{9-(a^2+b^2+c^2)}{2}$.

**Étape 3 — En déduire la minoration et l'atteinte.** 
En notant $Q = a^2+b^2+c^2$ :
$$Q \ge \frac{9-Q}{2} \iff 3Q \ge 9 \iff Q \ge 3.$$
Pour $a=b=c=1$, on a bien $Q = 3$. Le minimum est donc $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Utiliser l'inégalité fondamentale.** 
Pour tous réels $a$, $b$, $c$ :
$$a^2+b^2+c^2 \ge ab+bc+ca.$$
Ici $ab+bc+ca = 1$, donc $a^2+b^2+c^2 \ge 1$.

**Étape 2 — Vérifier que la borne est atteinte.** 
Prenons $a = b = c = \frac{1}{\sqrt{3}}$. Alors :
$$a^2+b^2+c^2 = 3 \times \frac{1}{3} = 1, \qquad ab+bc+ca = 3 \times \frac{1}{3} = 1.$$
La condition est bien respectée et la valeur $1$ est atteinte.

**Étape 3 — Conclure.** 
La valeur minimale de $a^2+b^2+c^2$ sous la contrainte $ab+bc+ca = 1$ est donc $1$.

> **Conclusion.** La valeur minimale est $\boxed{1}$.`,
    r`**Étape 1 — Se ramener à une équation du second degré.** 
Pour $x > 0$, multiplions l'inéquation par $2x > 0$ :
$$x + \frac{1}{x} \le \frac{5}{2} \iff 2x^2+2 \le 5x \iff 2x^2-5x+2 \le 0.$$

**Étape 2 — Factoriser le trinôme.** 
Le discriminant vaut $\Delta = 25 - 16 = 9$, les racines sont $\frac{5-3}{4} = \frac12$ et $\frac{5+3}{4} = 2$. Donc :
$$2x^2-5x+2 = 2\left(x-\frac12\right)(x-2).$$
Comme $2 > 0$, ce trinôme est négatif entre ses racines : l'inéquation équivaut à $x \in \left[\frac12\,;\,2\right]$.

**Étape 3 — Tenir compte de $x > 0$ et éliminer les autres propositions.** 
L'intervalle $\left[\frac12\,;\,2\right]$ est entièrement contenu dans $]0\,;\,+\infty[$. Les autres propositions contiennent des valeurs supérieures à $2$ ou inférieures à $\frac12$ qui ne conviennent pas. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x \in [\frac12\,;\,2]$ ».`,
    r`**Étape 1 — Exprimer $ab+bc+ca$ à l'aide de la somme.** 
On sait que :
$$(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca).$$
Avec $a+b+c = 6$ et $a^2+b^2+c^2 = 14$ :
$$36 = 14 + 2(ab+bc+ca) \implies ab+bc+ca = \frac{36-14}{2} = 11.$$

**Étape 2 — Utiliser l'identité des carrés des écarts.** 
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2(a^2+b^2+c^2-ab-bc-ca).$$

**Étape 3 — Calculer.** 
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2(14 - 11) = 2 \times 3 = 6.$$
La valeur est bien positive, comme attendu pour une somme de carrés.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.** 
La forme canonique donne $g(x) - 2 = \left(\sqrt{x}-\frac{1}{\sqrt{x}}\right)^2 \ge 0$, donc $g(x) \ge 2$ pour tout $x > 0$, avec égalité si et seulement si $x = 1$. A et D sont vraies.

**Étape 2 — Éliminer la proposition B.** 
L'équation $g(x) = 2$ équivaut à $x = 1$ (et non $x = 2$) : B est fausse.

**Étape 3 — Résoudre $g(x) = \frac{5}{2}$.** 
$$x + \frac{1}{x} = \frac{5}{2} \iff 2x^2 - 5x + 2 = 0 \iff x = \frac12 \text{ ou } x = 2.$$
Ces deux solutions sont strictement positives et distinctes : l'équation admet exactement deux solutions dans $]0\,;\,+\infty[$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x > 0$, $g(x) \ge 2$. », la proposition C : « L'équation $g(x) = \frac{5}{2}$ admet exactement deux solutions dans $]0\,;\,+\infty[$. » et la proposition D : « Pour tout $x > 0$, $g(x) = 2$ si et seulement si $x = 1$. ».`,
    r`**Étape 1 — Développer la condition $a+b+c = 0$.** 
$$(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca) = 0,$$
d'où :
$$a^2+b^2+c^2 = -2(ab+bc+ca).$$

**Étape 2 — Vérifier que le dénominateur est non nul.** 
Si $ab+bc+ca = 0$, alors $a^2+b^2+c^2 = 0$, donc $a=b=c=0$, ce qui est exclu par l'hypothèse « non nuls ». Ainsi $ab+bc+ca \neq 0$.

**Étape 3 — Calculer le rapport et éliminer les autres propositions.** 
En divisant par $ab+bc+ca \neq 0$ :
$$\frac{a^2+b^2+c^2}{ab+bc+ca} = -2.$$
Les valeurs $2$, $-1$ et $1$ ne correspondent pas à cette identité. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Poser $t = x + \frac{1}{x}$.** 
Pour $x > 0$, on a $t \ge 2$ d'après la forme canonique. De plus :
$$\left(x+\frac{1}{x}\right)^2 = x^2+2+\frac{1}{x^2} \implies x^2+\frac{1}{x^2} = t^2-2.$$

**Étape 2 — Réécrire l'expression en fonction de $t$.** 
$$x^2+\frac{1}{x^2}-2\left(x+\frac{1}{x}\right)+5 = (t^2-2)-2t+5 = t^2-2t+3.$$

**Étape 3 — Minimiser sur $t \ge 2$.** 
$$t^2-2t+3 = (t-1)^2+2.$$
Cette expression est croissante pour $t \ge 1$, donc sur $t \ge 2$ elle est minimale en $t = 2$ : la valeur minimale est $(2-1)^2+2 = 3$. Le choix $t=2$ correspond à $x=1$.

> **Conclusion.** La valeur minimale est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser l'inégalité fondamentale.** 
Pour tous réels $a$, $b$, $c$ :
$$a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right] \ge 0.$$
Ainsi $ab+bc+ca \le a^2+b^2+c^2 = 1$.

**Étape 2 — Vérifier l'égalité.** 
Prenons $a = b = c = \frac{1}{\sqrt{3}}$. Alors $a^2+b^2+c^2 = 1$ et :
$$ab+bc+ca = 3 \times \frac13 = 1.$$
La valeur $1$ est donc atteinte sous la contrainte $a^2+b^2+c^2 = 1$.

**Étape 3 — Éliminer les autres propositions.** 
$\frac12$, $3$ et $\frac13$ sont strictement inférieurs à $1$ : ce ne sont pas des maxima. Seule la proposition D donne la valeur maximale.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Utiliser l'identité des carrés des écarts.** 
Pour tous réels $a$, $b$, $c$ :
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2(a^2+b^2+c^2-ab-bc-ca).$$

**Étape 2 — Remplacer par les valeurs données.** 
Avec $a^2+b^2+c^2 = 25$ et $ab+bc+ca = 21$ :
$$(a-b)^2+(b-c)^2+(c-a)^2 = 2(25-21) = 2 \times 4 = 8.$$

**Étape 3 — Vérifier la cohérence.** 
La valeur obtenue est positive, comme une somme de carrés. Les données sont d'ailleurs compatibles : on peut choisir $(a,b,c)$ tels que $a^2+b^2+c^2=25$ et $ab+bc+ca=21$ (par exemple $a=3$, $b=4$, $c=0$ convient). La valeur cherchée est $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Éliminer la proposition A.** 
L'égalité $a^2+b^2+c^2 = ab+bc+ca$ n'est pas toujours vraie : pour $a=1$, $b=0$, $c=0$, on obtient $1 \neq 0$. A est fausse.

**Étape 2 — Vérifier les propositions B et C.** 
- B : c'est l'identité de la forme canonique, obtenue en développant $\frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$. B est vraie.
- C : si $a+b+c = 0$, alors $a^2+b^2+c^2+2(ab+bc+ca) = 0$, donc $a^2+b^2+c^2 = -2(ab+bc+ca)$. C est vraie.

**Étape 3 — Vérifier la proposition D.** 
Pour $x > 0$, $x+\frac{1}{x} = 2 \iff x^2-2x+1 = 0 \iff (x-1)^2 = 0 \iff x = 1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tous réels $a$, $b$, $c$, $a^2+b^2+c^2-ab-bc-ca = \frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$. », la proposition C : « Pour tous réels $a$, $b$, $c$ tels que $a+b+c = 0$, on a $a^2+b^2+c^2 = -2(ab+bc+ca)$. » et la proposition D : « Pour tout $x > 0$, $x + \frac{1}{x} = 2$ si et seulement si $x = 1$. ».`,
  ],
  "1re-second-degre-p10-s2": [
    r`**Étape 1 — Écrire les racines en fonction des coefficients.** 
Pour $ax^2+bx+c = 0$ avec $a \neq 0$ et $\Delta > 0$, les racines sont :
$$x_1 = \frac{-b-\sqrt{\Delta}}{2a}, \qquad x_2 = \frac{-b+\sqrt{\Delta}}{2a}.$$

**Étape 2 — Calculer la somme et le produit.** 
$$S = x_1+x_2 = \frac{-2b}{2a} = -\frac{b}{a},$$
$$P = x_1x_2 = \frac{(-b)^2-(\sqrt{\Delta})^2}{4a^2} = \frac{b^2-(b^2-4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}.$$

**Étape 3 — Éliminer les autres propositions.** 
A et D donnent le signe opposé pour $S$, A et C pour $P$. Seule la proposition B donne les deux relations correctes.

> **Conclusion.** La bonne réponse est la proposition B : « $S = -\frac{b}{a}$ et $P = \frac{c}{a}$ ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Dans $x^2 - 7x + 12$, on a $a = 1$, $b = -7$ et $c = 12$.

**Étape 2 — Appliquer la relation $S = -\frac{b}{a}$.** 
$$S = x_1 + x_2 = -\frac{-7}{1} = 7.$$

**Étape 3 — Vérifier par le calcul des racines.** 
Le discriminant vaut $\Delta = 49 - 48 = 1$, les racines sont $\frac{7-1}{2} = 3$ et $\frac{7+1}{2} = 4$. Leur somme vaut $3 + 4 = 7$, ce qui confirme le résultat.

> **Conclusion.** La somme des racines est $\boxed{7}$.`,
    r`**Étape 1 — Étudier le produit $P$.** 
On sait que $P = x_1x_2 > 0$ : les deux racines ont donc le même signe (toutes deux positives ou toutes deux négatives).

**Étape 2 — Utiliser la somme $S$.** 
De plus $S = x_1 + x_2 < 0$. La somme de deux nombres de même signe est négative précisément lorsque ces deux nombres sont négatifs.

**Étape 3 — Éliminer les autres propositions.** 
A est exclue car $P > 0$ ; B est exclue car une somme de nombres positifs serait positive ; D est exclue car $P < 0$ si l'une des racines était nulle. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « strictement négatives. ».`,
    r`**Étape 1 — Identifier les coefficients.** 
Pour $2x^2 + 8x + 6$, on a $a = 2$, $b = 8$ et $c = 6$.

**Étape 2 — Appliquer la formule de la somme.** 
$$S = x_1+x_2 = -\frac{b}{a} = -\frac{8}{2} = -4.$$

**Étape 3 — Vérifier.** 
Le discriminant vaut $\Delta = 8^2 - 4 \times 2 \times 6 = 64 - 48 = 16 > 0$, donc le trinôme admet bien deux racines réelles. Le trinôme se factorise : $2x^2+8x+6 = 2(x^2+4x+3) = 2(x+1)(x+3)$, donc les racines sont $-1$ et $-3$. Leur somme vaut bien $-1 + (-3) = -4$, ce qui confirme la formule de Viète $S = -\frac{b}{a}$.

> **Conclusion.** La somme des racines est $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : si $P = x_1x_2 < 0$, les deux racines sont de signes contraires. A est vraie.
- B : si $P = x_1x_2 = 0$, alors $x_1 = 0$ ou $x_2 = 0$ : l'une au moins des racines est nulle. B est vraie.

**Étape 2 — Vérifier la proposition C.** 
Si $S > 0$ et $P > 0$, les racines ont le même signe (car $P > 0$) et leur somme est positive ; deux nombres de même signe dont la somme est positive sont tous deux positifs. C est vraie.

**Étape 3 — Éliminer la proposition D.** 
Si $P < 0$, les racines sont de signes contraires : elles ne peuvent pas être toutes deux positives. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P < 0$, les racines sont de signes contraires. », la proposition B : « Si $P = 0$, alors l'une au moins des racines est nulle. » et la proposition C : « Si $S > 0$ et $P > 0$, les deux racines sont strictement positives. ».`,
    r`**Étape 1 — Calculer le produit des racines.** 
Pour $2x^2 - 3x - 5$, on a $a = 2$, $b = -3$, $c = -5$, donc :
$$P = \frac{c}{a} = \frac{-5}{2} = -2{,}5 < 0.$$

**Étape 2 — En déduire le signe des racines.** 
Un produit strictement négatif signifie que les deux racines sont de signes contraires. De plus, $\Delta = (-3)^2 - 4 \times 2 \times (-5) = 9 + 40 = 49 > 0$, donc les deux racines sont bien réelles et distinctes.

**Étape 3 — Éliminer les autres propositions.** 
B et C sont exclues puisque les racines n'ont pas le même signe ; D est exclue car $P \neq 0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Elles sont réelles et de signes contraires. ».`,
    r`**Étape 1 — Écrire les conditions pour deux racines strictement positives.** 
Pour $2x^2 - 6x + m$, avec $a = 2$, $b = -6$, $c = m$, il faut et il suffit que :
$$\Delta > 0, \qquad S > 0, \qquad P > 0.$$

**Étape 2 — Traduire chaque condition.** 
$$\Delta = 36 - 8m > 0 \iff m < 4{,}5,$$
$$S = -\frac{-6}{2} = 3 > 0 \quad \text{(toujours vrai)}, \qquad P = \frac{m}{2} > 0 \iff m > 0.$$
Ainsi les valeurs réelles convenables sont $m \in ]0\,;\,4{,}5[$.

**Étape 3 — Chercher le plus grand entier.** 
Les entiers de cet intervalle sont $1$, $2$, $3$ et $4$. Le plus grand est $4$. Pour $m = 4$, le trinôme vaut $2(x-1)(x-2)$ et ses racines $1$ et $2$ sont bien strictement positives.

> **Conclusion.** La plus grande valeur entière de $m$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer somme et produit.** 
Pour $x^2 + 4x + 1$, on a $a = 1$, $b = 4$, $c = 1$ :
$$S = -\frac{b}{a} = -4, \qquad P = \frac{c}{a} = 1.$$
De plus $\Delta = 16 - 4 = 12 > 0$ : les racines sont réelles et distinctes.

**Étape 2 — Déterminer les signes.** 
$P = 1 > 0$ indique que les deux racines ont le même signe ; $S = -4 < 0$ indique que ce signe commun est négatif.

**Étape 3 — Éliminer les autres propositions.** 
A est exclue car $P \neq 0$ ; B est exclue car $P > 0$ ; C est exclue car la somme de deux nombres positifs serait positive. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « strictement négatives. ».`,
    r`**Étape 1 — Traduire la condition « signes contraires ».** 
Pour $x^2 - 3x + m$, on a $a = 1$, $b = -3$, $c = m$. Les racines sont de signes contraires si et seulement si leur produit est strictement négatif :
$$P = \frac{c}{a} = m < 0.$$

**Étape 2 — Vérifier que le discriminant est alors strictement positif.** 
$$\Delta = (-3)^2 - 4 \times 1 \times m = 9 - 4m.$$
Si $m < 0$, alors $-4m > 0$, donc $\Delta = 9 - 4m > 9 > 0$ : les deux racines sont bien réelles et distinctes.

**Étape 3 — Chercher le plus grand entier.** 
Les entiers strictement négatifs sont $-1$, $-2$, $-3$, etc. Le plus grand d'entre eux est $-1$, et pour $m = -1$, $\Delta = 13 > 0$ convient.

> **Conclusion.** La plus grande valeur entière de $m$ est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $S$ et $P$.** 
Pour $3x^2 + 6x - 9$, on a $a = 3$, $b = 6$, $c = -9$ :
$$S = -\frac{6}{3} = -2, \qquad P = \frac{-9}{3} = -3.$$
La proposition A est vraie et la proposition D est vraie.

**Étape 2 — En déduire les signes.** 
Comme $P = -3 < 0$, les deux racines sont de signes contraires : la proposition C est vraie. On peut aussi factoriser $3x^2+6x-9 = 3(x+3)(x-1)$, de racines $-3$ et $1$.

**Étape 3 — Éliminer la proposition B.** 
Les racines $-3$ et $1$ ne sont pas toutes deux positives (et $P < 0$ l'interdit déjà). La proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le produit des racines vaut $-3$. », la proposition C : « Les deux racines sont de signes contraires. » et la proposition D : « La somme des racines vaut $-2$. ».`,
    r`**Étape 1 — Exprimer $S$, $P$ et $\Delta$ en fonction de $m$.** 
Pour $x^2 - (m-1)x + m + 2$, on a $a = 1$, $b = -(m-1)$ et $c = m+2$. Donc :
$$S = m-1, \qquad P = m+2,$$
$$\Delta = (m-1)^2 - 4(m+2) = m^2 - 2m + 1 - 4m - 8 = m^2 - 6m - 7 = (m-7)(m+1).$$

**Étape 2 — Traduire les trois conditions.** 
Pour deux racines réelles distinctes strictement positives :
- $\Delta > 0 \iff m < -1$ ou $m > 7$ ;
- $S > 0 \iff m > 1$ ;
- $P > 0 \iff m > -2$.

**Étape 3 — Prendre l'intersection et éliminer les autres propositions.** 
L'intersection de $m > 1$ avec $m < -1$ ou $m > 7$ est $m > 7$, et elle est bien compatible avec $m > -2$. Les autres intervalles oublient une condition ou prennent une union trop large. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $m \in ]7\,;\,+\infty[$ ».`,
    r`**Étape 1 — Utiliser les relations de Viète.** 
Pour $x^2 - 8x + m = 0$, on a $a = 1$, $b = -8$, $c = m$, donc :
$$S = x_1 + x_2 = 8, \qquad P = x_1x_2 = m.$$

**Étape 2 — Exprimer $x_1^2 + x_2^2$.** 
$$x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = S^2 - 2P = 64 - 2m.$$

**Étape 3 — Résoudre et vérifier.** 
$$64 - 2m = 40 \iff 2m = 24 \iff m = 12.$$
Pour $m = 12$, le trinôme vaut $x^2 - 8x + 12 = (x-2)(x-6)$, de racines $2$ et $6$, réelles positives, et $2^2+6^2 = 4+36 = 40$.

> **Conclusion.** La valeur de $m$ est $\boxed{12}$.`,
    r`**Étape 1 — Écrire les conditions pour deux racines strictement négatives.** 
Pour $x^2 + mx + 4$, on a $a = 1$, $b = m$, $c = 4$, donc :
$$S = -m, \qquad P = 4, \qquad \Delta = m^2 - 16.$$
Il faut $\Delta > 0$, $S < 0$ et $P > 0$.

**Étape 2 — Résoudre chaque condition.** 
- $P = 4 > 0$ : toujours vrai ;
- $S = -m < 0 \iff m > 0$ ;
- $\Delta = m^2 - 16 > 0 \iff m < -4$ ou $m > 4$.

**Étape 3 — Prendre l'intersection.** 
Avec $m > 0$, la condition $m < -4$ est impossible ; il reste $m > 4$. Les intervalles $m > 0$, $m < -4$ et $0 < m < 4$ ne conviennent pas. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $m > 4$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $f_m(x) = x^2 - 2mx + m^2 - 1$, on a $a = 1$, $b = -2m$, $c = m^2-1$ :
$$\Delta = (-2m)^2 - 4(m^2-1) = 4m^2 - 4m^2 + 4 = 4.$$
Comme $\Delta = 4 > 0$ pour tout $m$, l'équation admet toujours deux racines réelles distinctes.

**Étape 2 — Exprimer les racines.** 
$$x = \frac{2m \pm 2}{2} = m \pm 1.$$
Les deux racines sont donc $x_1 = m-1$ et $x_2 = m+1$.

**Étape 3 — Imposer qu'elles soient strictement positives.** 
On veut $m-1 > 0$ et $m+1 > 0$. La condition la plus forte est $m > 1$ (qui implique $m > -1$). Ainsi le réel $a$ cherché vaut $1$.

> **Conclusion.** La valeur de $a$ est $\boxed{1}$.`,
    r`**Étape 1 — Identifier somme et produit.** 
Pour $x^2 - 3x + 1 = 0$, on a $a = 1$, $b = -3$, $c = 1$, donc :
$$S = x_1+x_2 = 3, \qquad P = x_1x_2 = 1.$$
Le discriminant vaut $\Delta = 9 - 4 = 5 > 0$ : les racines sont réelles, distinctes et non nulles.

**Étape 2 — Réécrire l'expression.** 
$$\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{x_1^2 + x_2^2}{x_1x_2}.$$
Or $x_1^2 + x_2^2 = S^2 - 2P = 3^2 - 2 \times 1 = 9 - 2 = 7$.

**Étape 3 — Calculer et éliminer les autres propositions.** 
$$\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{7}{1} = 7.$$
Les valeurs $9$, $3$ et $11$ proviennent d'erreurs de formule ($S^2$, $S$ ou $S^2+2P$). Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Calculer $S$ et $P$.** 
Pour $x^2 - 4x + 1 = 0$, on a $a = 1$, $b = -4$, $c = 1$, donc :
$$S = x_1+x_2 = 4, \qquad P = x_1x_2 = 1.$$
Le discriminant vaut $\Delta = 16 - 4 = 12 > 0$ : les racines sont réelles.

**Étape 2 — Utiliser l'identité des cubes.** 
Pour tous réels $x_1$, $x_2$ :
$$x_1^3 + x_2^3 = (x_1+x_2)^3 - 3x_1x_2(x_1+x_2) = S^3 - 3PS.$$

**Étape 3 — Calculer.** 
$$x_1^3+x_2^3 = 4^3 - 3 \times 1 \times 4 = 64 - 12 = 52.$$
On peut vérifier avec $x_1 = 2+\sqrt3$ et $x_2 = 2-\sqrt3$ : le résultat est bien entier.

> **Conclusion.** La valeur de $x_1^3+x_2^3$ est $\boxed{52}$.`,
    r`**Étape 1 — Exprimer $S$, $P$ et $\Delta$.** 
Pour $x^2 + (m-3)x + m - 1$, on a $a = 1$, $b = m-3$, $c = m-1$ :
$$S = -(m-3) = 3-m, \qquad P = m-1,$$
$$\Delta = (m-3)^2 - 4(m-1) = m^2 - 6m + 9 - 4m + 4 = m^2 - 10m + 13.$$

**Étape 2 — Résoudre les trois conditions.** 
- $S < 0 \iff 3-m < 0 \iff m > 3$ ;
- $P > 0 \iff m-1 > 0 \iff m > 1$ ;
- $\Delta > 0$ : les racines de $m^2-10m+13$ sont $5-2\sqrt3 \approx 1{,}54$ et $5+2\sqrt3 \approx 8{,}46$, donc $\Delta > 0 \iff m < 5-2\sqrt3$ ou $m > 5+2\sqrt3$.

**Étape 3 — Prendre l'intersection et chercher le plus petit entier.** 
Avec $m > 3$, seule la branche $m > 5+2\sqrt3 \approx 8{,}46$ convient, donc $m \geq 9$. Pour $m = 9$, le trinôme vaut $x^2+6x+8 = (x+2)(x+4)$, de racines $-2$ et $-4$, strictement négatives et distinctes. Seule la proposition D donne $9$.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Traduire les conditions de racines positives distinctes.** 
Pour $x^2 - 2mx + m + 2$, on a $a = 1$, $b = -2m$, $c = m+2$ :
$$S = 2m, \qquad P = m+2, \qquad \Delta = 4m^2 - 4(m+2) = 4(m^2-m-2) = 4(m-2)(m+1).$$
Il faut $\Delta > 0$, $S > 0$ et $P > 0$. Or $\Delta > 0 \iff m < -1$ ou $m > 2$, $S > 0 \iff m > 0$ et $P > 0 \iff m > -2$. L'intersection est donc $m > 2$.

**Étape 2 — Exprimer la somme des carrés.** 
$$x_1^2+x_2^2 = S^2 - 2P = 4m^2 - 2(m+2) = 4m^2 - 2m - 4.$$
La condition $x_1^2+x_2^2 = 26$ donne :
$$4m^2 - 2m - 4 = 26 \iff 2m^2 - m - 15 = 0.$$

**Étape 3 — Résoudre et retenir la solution compatible.** 
Le discriminant de $2m^2-m-15$ est $1 + 120 = 121$, donc $m = \frac{1 \pm 11}{4}$, soit $m = 3$ ou $m = -\frac{5}{2}$. La condition $m > 2$ ne retient que $m = 3$. Pour $m = 3$, le trinôme vaut $x^2-6x+5 = (x-1)(x-5)$, de racines $1$ et $5$, positives, et $1^2+5^2 = 26$.

> **Conclusion.** La valeur de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $S$ et $P$.** 
Pour $x^2 - 6x + 2 = 0$, on a $a = 1$, $b = -6$, $c = 2$, donc :
$$S = x_1+x_2 = 6, \qquad P = x_1x_2 = 2.$$
Ainsi la proposition A est vraie et la proposition B est vraie. De plus $\Delta = 36 - 8 = 28 > 0$, les racines sont réelles, distinctes et non nulles.

**Étape 2 — Déterminer les signes.** 
$P = 2 > 0$ et $S = 6 > 0$ : les deux racines ont le même signe et leur somme est positive, elles sont donc strictement positives. La proposition C, qui annonce des racines négatives, est fausse.

**Étape 3 — Calculer la somme des inverses.** 
$$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1+x_2}{x_1x_2} = \frac{S}{P} = \frac{6}{2} = 3.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x_1 + x_2 = 6$ », la proposition B : « $x_1x_2 = 2$ » et la proposition D : « $\frac{1}{x_1} + \frac{1}{x_2} = 3$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
Pour $x^2 - 5x + 3 = 0$, on a $a = 1$, $b = -5$, $c = 3$, donc :
$$S = x_1+x_2 = -\frac{b}{a} = 5, \qquad P = x_1x_2 = \frac{c}{a} = 3.$$
La proposition A, qui annonce $-5$, est fausse ; la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.** 
Le discriminant vaut $\Delta = 25 - 12 = 13 > 0$ : les racines sont réelles et distinctes. Comme $P = 3 > 0$, elles ont le même signe, et comme $S = 5 > 0$, ce signe est positif. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.** 
$$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1+x_2}{x_1x_2} = \frac{S}{P} = \frac{5}{3}.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x_1x_2 = 3$ », la proposition C : « $x_1$ et $x_2$ sont strictement positives. » et la proposition D : « $\frac{1}{x_1} + \frac{1}{x_2} = \frac{5}{3}$ ».`,
  ],
  "1re-second-degre-p10-s3": [
    r`**Étape 1 — Écrire les racines avec le discriminant.** 
Pour $ax^2+bx+c = 0$ avec $a \neq 0$ et $\Delta > 0$, les racines sont :
$$x_1 = \frac{-b-\sqrt{\Delta}}{2a}, \qquad x_2 = \frac{-b+\sqrt{\Delta}}{2a}.$$

**Étape 2 — Examiner la nature de $\sqrt{\Delta}$.** 
Ici $a$, $b$ sont des entiers, donc $x_1$ et $x_2$ sont rationnels si et seulement si $\sqrt{\Delta}$ est rationnel. Or la racine carrée d'un entier est rationnelle si et seulement si cet entier est un carré parfait. Comme $\Delta > 0$ n'est pas un carré parfait dans $\mathbb{Z}$, $\sqrt{\Delta}$ est irrationnel, et $x_1$, $x_2$ le sont aussi.

**Étape 3 — Éliminer les autres propositions.** 
D est exclue puisque $\Delta > 0$ donne deux racines réelles distinctes ; A et C sont exclues car $\sqrt{\Delta}$ irrationnel rend les racines irrationnelles. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « irrationnelles. ».`,
    r`**Étape 1 — Chercher une racine évidente.** 
Pour $x^2-5x+6$, la somme des coefficients vaut $1-5+6 = 2 \neq 0$. En testant $x=2$ : $4-10+6 = 0$, donc $2$ est racine.

**Étape 2 — Factoriser.** 
Le produit des racines vaut $6$ et leur somme $5$ : si $x_1 = 2$, alors $x_2 = 3$. Ainsi :
$$x^2-5x+6 = (x-2)(x-3).$$

**Étape 3 — Conclure.** 
Les racines sont $2$ et $3$. La plus grande est $3$.

> **Conclusion.** La plus grande racine est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $2x^2-x-1$, on a $\Delta = (-1)^2 - 4 \times 2 \times (-1) = 1 + 8 = 9 = 3^2$.

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{1-3}{4} = -\frac12, \qquad x_2 = \frac{1+3}{4} = 1.$$
La forme factorisée est donc $2(x-1)\left(x+\frac12\right)$.

**Étape 3 — Écrire avec des coefficients entiers et éliminer les autres propositions.** 
En distribuant le $2$ dans le second facteur :
$$2(x-1)\left(x+\frac12\right) = (x-1)(2x+1).$$
A redonne $2x^2-3x+1$, B donne $2x^2+x-1$, D donne $2x^2+5x+1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-1)(2x+1)$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $2x^2-3x+1$, on a $\Delta = (-3)^2 - 4 \times 2 \times 1 = 9 - 8 = 1 = 1^2$.

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{3-1}{4} = \frac{1}{2}, \qquad x_2 = \frac{3+1}{4} = 1.$$

**Étape 3 — Conclure.** 
Le trinôme se factorise en $2\left(x-\frac12\right)(x-1) = (2x-1)(x-1)$, et ses deux racines $\frac12$ et $1$ sont rationnelles (même entières pour l'une). Le trinôme admet donc $2$ racines rationnelles.

> **Conclusion.** Le nombre de racines rationnelles est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions sur le discriminant.** 
- A : si $\Delta = k^2$ avec $k \in \mathbb{Z}$, alors les racines valent $\frac{-b \pm k}{2a}$, qui sont rationnelles. A est vraie.
- B : si $\Delta > 0$ n'est pas un carré parfait, alors $\sqrt{\Delta}$ est irrationnel et les racines le sont aussi. B est vraie.
- D : si $\Delta = 0$, la racine double vaut $-\frac{b}{2a}$, quotient d'entiers : elle est rationnelle. D est vraie.

**Étape 2 — Éliminer la proposition C.** 
Le trinôme $x^2+x-1$ a pour discriminant $5$, qui n'est pas un carré parfait : ses racines $\frac{-1 \pm \sqrt5}{2}$ sont irrationnelles et il ne se factorise pas en facteurs à coefficients entiers. C est fausse.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\Delta$ est le carré d'un entier, les racines sont rationnelles. », la proposition B : « Si $\Delta > 0$ n'est pas un carré parfait dans $\mathbb{Z}$, les racines sont irrationnelles. » et la proposition D : « Si $\Delta = 0$, la racine double est rationnelle. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $3x^2-2x-1$, on a $\Delta = (-2)^2 - 4 \times 3 \times (-1) = 4 + 12 = 16 = 4^2$.

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{2-4}{6} = -\frac13, \qquad x_2 = \frac{2+4}{6} = 1.$$

**Étape 3 — Factoriser et éliminer les autres propositions.** 
Avec la racine $1$ et la racine $-\frac13$ :
$$3x^2-2x-1 = 3(x-1)\left(x+\frac13\right) = (x-1)(3x+1).$$
B donne $3x^2+2x-1$, C donne $3x^2+4x+1$ et D donne $3x^2-4x+1$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)(3x+1)$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $2x^2+7x+3$, on a $\Delta = 7^2 - 4 \times 2 \times 3 = 49 - 24 = 25 = 5^2$.

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{-7-5}{4} = \frac{-12}{4} = -3, \qquad x_2 = \frac{-7+5}{4} = \frac{-2}{4} = -\frac12.$$

**Étape 3 — Conclure.** 
Le trinôme se factorise en $2(x+3)\left(x+\frac12\right) = (x+3)(2x+1)$ et ses racines sont $-3$ et $-\frac12$. La plus petite est $-3$.

> **Conclusion.** La plus petite racine est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $x^2+x-1$, on a $a = 1$, $b = 1$, $c = -1$ :
$$\Delta = 1^2 - 4 \times 1 \times (-1) = 1 + 4 = 5 > 0.$$

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{-1-\sqrt5}{2}, \qquad x_2 = \frac{-1+\sqrt5}{2}.$$

**Étape 3 — Éliminer les autres propositions.** 
Comme $5$ n'est pas un carré parfait, $\sqrt5$ est irrationnel et les deux racines sont irrationnelles : A est fausse. Les racines sont réelles et distinctes, donc B et C sont fausses. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « deux nombres irrationnels. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $x^2-2x-1$, on a :
$$\Delta = (-2)^2 - 4 \times 1 \times (-1) = 4 + 4 = 8 > 0.$$

**Étape 2 — Examiner la racine carrée du discriminant.** 
Les racines s'écrivent $x = \frac{2 \pm \sqrt8}{2} = 1 \pm \sqrt2$. Or $8$ n'est pas un carré parfait et $\sqrt2$ est irrationnel.

**Étape 3 — Conclure.** 
Les deux racines $1-\sqrt2$ et $1+\sqrt2$ sont irrationnelles. Le trinôme n'admet donc aucune racine rationnelle, soit $0$ racine rationnelle.

> **Conclusion.** Le nombre de racines rationnelles est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $\Delta$ et les racines.** 
Pour $f(x) = x^2+x-1$, on a $\Delta = 1^2 - 4 \times 1 \times (-1) = 5 > 0$. Les racines sont :
$$x_1 = \frac{-1-\sqrt5}{2}, \qquad x_2 = \frac{-1+\sqrt5}{2}.$$
La proposition A est vraie et la proposition D est vraie.

**Étape 2 — Éliminer la proposition B.** 
Comme $5$ n'est pas un carré parfait dans $\mathbb{Z}$, $\sqrt5$ est irrationnel et les racines ne sont pas rationnelles. La proposition B est fausse.

**Étape 3 — Vérifier la factorisation réelle.** 
Tout trinôme $a(x-x_1)(x-x_2)$ avec $a = 1$ et les racines ci-dessus donne :
$$f(x) = \left(x - \frac{-1+\sqrt5}{2}\right)\left(x - \frac{-1-\sqrt5}{2}\right).$$
La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta = 5$ », la proposition C : « $f(x) = \left(x - \frac{-1+\sqrt5}{2}\right)\left(x - \frac{-1-\sqrt5}{2}\right)$ pour tout réel $x$. » et la proposition D : « Les racines de $f$ sont $\frac{-1 \pm \sqrt5}{2}$. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $6x^2+5x-6$, on a :
$$\Delta = 5^2 - 4 \times 6 \times (-6) = 25 + 144 = 169 = 13^2.$$

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{-5-13}{12} = -\frac{18}{12} = -\frac32, \qquad x_2 = \frac{-5+13}{12} = \frac{8}{12} = \frac23.$$

**Étape 3 — Factoriser et éliminer les autres propositions.** 
$$6x^2+5x-6 = 6\left(x-\frac23\right)\left(x+\frac32\right) = (3x-2)(2x+3).$$
A donne $6x^2-5x-6$, C donne $6x^2-13x+6$ et D donne $6x^2+35x-6$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(3x-2)(2x+3)$ ».`,
    r`**Étape 1 — Calculer la somme des racines.** 
Pour $12x^2-11x+2$, on a $a = 12$, $b = -11$, $c = 2$, donc :
$$S = x_1+x_2 = -\frac{b}{a} = \frac{11}{12}.$$

**Étape 2 — Vérifier que la fraction est irréductible.** 
$11$ est un nombre premier qui ne divise pas $12$, donc la fraction $\frac{11}{12}$ est irréductible. On a bien $a = 11$ et $b = 12$ entiers positifs.

**Étape 3 — Conclure et vérifier.** 
Le discriminant vaut $\Delta = 121 - 96 = 25 = 5^2$, les racines sont $\frac{11-5}{24} = \frac14$ et $\frac{11+5}{24} = \frac23$, rationnelles, et leur somme $\frac14+\frac23 = \frac{3+8}{12} = \frac{11}{12}$ est bien cohérente. Ainsi $a+b = 11+12 = 23$.

> **Conclusion.** La valeur de $a+b$ est $\boxed{23}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $4x^2+7x-2$, on a :
$$\Delta = 7^2 - 4 \times 4 \times (-2) = 49 + 32 = 81 = 9^2.$$

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{-7-9}{8} = \frac{-16}{8} = -2, \qquad x_2 = \frac{-7+9}{8} = \frac{2}{8} = \frac14.$$

**Étape 3 — Éliminer les autres propositions.** 
Les racines sont $\frac14$ et $-2$. A propose $2$ et $-\frac14$ (signes erronés), B propose $-2$ et $-\frac14$, D propose $4$ et $-\frac12$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ et $-2$ ».`,
    r`**Étape 1 — Traduire l'hypothèse de racines entières.** 
Soient $p$ et $q$ les deux racines entières de $x^2+mx-18 = 0$. Par les relations de Viète :
$$p+q = -m, \qquad pq = -18.$$

**Étape 2 — Lister les paires d'entiers de produit $-18$.** 
Les diviseurs de $18$ donnent les paires $(1,-18)$, $(-1,18)$, $(2,-9)$, $(-2,9)$, $(3,-6)$, $(-3,6)$. Leurs sommes sont respectivement $-17$, $17$, $-7$, $7$, $-3$, $3$. Comme $m = -(p+q)$, les valeurs possibles de $m$ sont $17$, $-17$, $7$, $-7$, $3$, $-3$.

**Étape 3 — Conclure.** 
La plus grande valeur possible est $17$, obtenue pour $p = 1$ et $q = -18$ : le trinôme est alors $x^2+17x-18 = (x-1)(x+18)$, de racines entières $1$ et $-18$.

> **Conclusion.** La plus grande valeur possible de $m$ est $\boxed{17}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $3x^2+2x-8$, on a :
$$\Delta = 2^2 - 4 \times 3 \times (-8) = 4 + 96 = 100 = 10^2.$$

**Étape 2 — Calculer les racines.** 
$$x_1 = \frac{-2-10}{6} = -2, \qquad x_2 = \frac{-2+10}{6} = \frac{8}{6} = \frac43.$$

**Étape 3 — Retenir la racine positive et éliminer les autres propositions.** 
La racine strictement positive est $\frac43$, et $-2$ est négative. B propose $\frac23$, C propose $-2$ et D propose $\frac83$ : aucune ne convient. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac43$ ».`,
    r`**Étape 1 — Traduire l'hypothèse de racines entières.** 
Soient $p$ et $q$ les deux racines entières distinctes de $x^2+mx+12 = 0$. Alors :
$$p+q = -m, \qquad pq = 12.$$

**Étape 2 — Lister les paires d'entiers de produit $12$.** 
Les paires non ordonnées de produit $12$ sont $(1,12)$, $(-1,-12)$, $(2,6)$, $(-2,-6)$, $(3,4)$, $(-3,-4)$. Leurs sommes valent respectivement $13$, $-13$, $8$, $-8$, $7$ et $-7$. Comme $m = -(p+q)$, les valeurs possibles de $m$ sont donc $-13$, $13$, $-8$, $8$, $-7$ et $7$.

**Étape 3 — Compter les valeurs distinctes.** 
Ces six valeurs sont deux à deux distinctes. De plus, aucune paire n'a de racines égales car $12$ n'est pas un carré parfait, et pour chaque paire le trinôme correspondant admet bien deux racines entières distinctes. Il y a donc $6$ entiers $m$ possibles.

> **Conclusion.** Le nombre d'entiers $m$ est $\boxed{6}$.`,
    r`**Étape 1 — Écrire les relations de Viète.** 
Soient $p$ et $q$ les deux racines entières distinctes de $x^2-mx+6 = 0$. Alors :
$$p+q = m, \qquad pq = 6.$$

**Étape 2 — Lister les paires possibles.** 
Les paires d'entiers de produit $6$ sont $(1,6)$, $(-1,-6)$, $(2,3)$, $(-2,-3)$, de sommes respectives $7$, $-7$, $5$ et $-5$. Les valeurs possibles de $m$ sont donc $7$, $-7$, $5$ et $-5$.

**Étape 3 — Éliminer les autres propositions.** 
Il y a exactement $4$ valeurs de $m$, et aucune paire n'a de racines égales puisque $6$ n'est pas un carré parfait. Les nombres $2$, $3$ et $5$ ne correspondent pas au décompte. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Écrire la condition de rationalité des racines.** 
Pour $6x^2+ax+4$, le discriminant vaut :
$$\Delta = a^2 - 4 \times 6 \times 4 = a^2 - 96.$$
Les racines sont rationnelles si et seulement si $\Delta$ est un carré parfait dans $\mathbb{Z}$. Il faut de plus $\Delta > 0$ pour deux racines distinctes.

**Étape 2 — Chercher le plus petit entier $a > 0$.** 
Pour $1 \leq a \leq 9$, on a $a^2 \leq 81 < 96$, donc $\Delta = a^2-96 < 0$ : aucune racine réelle. Pour $a = 10$ :
$$\Delta = 100 - 96 = 4 = 2^2 > 0.$$
La condition est donc satisfaite pour $a = 10$.

**Étape 3 — Vérifier.** 
Pour $a = 10$, $6x^2+10x+4 = 2(3x^2+5x+2) = 2(3x+2)(x+1)$, de racines $-\frac23$ et $-1$, rationnelles et distinctes. La plus petite valeur possible de $a$ est donc $10$.

> **Conclusion.** La plus petite valeur possible de $a$ est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser l'équation vérifiée par $\alpha$.** 
Comme $\alpha$ est racine de $x^2-x-1 = 0$, on a :
$$\alpha^2 - \alpha - 1 = 0 \implies \alpha^2 = \alpha + 1.$$
La proposition A est vraie et la proposition D est vraie.

**Étape 2 — Calculer $\frac{1}{\alpha}$.** 
Comme $\alpha \neq 0$ et $\alpha^2-\alpha = 1$, on factorise par $\alpha$ :
$$\alpha(\alpha-1) = 1 \implies \frac{1}{\alpha} = \alpha - 1.$$
Ainsi $\alpha - \frac{1}{\alpha} = \alpha - (\alpha-1) = 1$ : la proposition B est vraie. En revanche $\frac{1}{\alpha} = \alpha-1 \neq \alpha+1$ : la proposition C est fausse.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha^2 = \alpha + 1$ », la proposition B : « $\alpha - \frac{1}{\alpha} = 1$ » et la proposition D : « $\alpha$ est racine de $x^2 - x - 1 = 0$. ».`,
    r`**Étape 1 — Calculer le discriminant et les racines.** 
Pour $f(x) = 4x^2-4x-3$ :
$$\Delta = (-4)^2 - 4 \times 4 \times (-3) = 16 + 48 = 64 = 8^2.$$
Les racines sont :
$$x_1 = \frac{4-8}{8} = -\frac12, \qquad x_2 = \frac{4+8}{8} = \frac32.$$
Elles sont rationnelles, donc la proposition A est fausse.

**Étape 2 — Vérifier la somme des racines.** 
$$x_1+x_2 = -\frac12 + \frac32 = 1.$$
La proposition B est vraie.

**Étape 3 — Vérifier la factorisation et le produit.** 
$$(2x-3)(2x+1) = 4x^2+2x-6x-3 = 4x^2-4x-3 = f(x),$$
donc la proposition C est vraie. Enfin :
$$x_1x_2 = -\frac12 \times \frac32 = -\frac34 = \frac{c}{a},$$
donc la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La somme des racines vaut $1$. », la proposition C : « $f(x) = (2x-3)(2x+1)$ pour tout réel $x$. » et la proposition D : « Le produit des racines vaut $-\frac34$. ».`,
  ],
  "1re-second-degre-p10-s4": [
    r`**Étape 1 — Identifier les coefficients.** 
Dans $f_m(x) = x^2 - (m+1)x + 1$, on a $a = 1$, $b = -(m+1)$ et $c = 1$.

**Étape 2 — Calculer le discriminant.** 
$$\Delta = b^2 - 4ac = (-(m+1))^2 - 4 \times 1 \times 1 = (m+1)^2 - 4.$$
C'est une différence de carrés :
$$\Delta = (m+1-2)(m+1+2) = (m-1)(m+3).$$

**Étape 3 — Éliminer les autres propositions.** 
A développe $(m+1)(m-3) = m^2-2m-3$, C donne $(m-1)(m-3) = m^2-4m+3$ et D donne $(m+1)(m+3) = m^2+4m+3$, alors que $\Delta = m^2+2m-3$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(m-1)(m+3)$ ».`,
    r`**Étape 1 — Former le trinôme pour $m=-3$.** 
On remplace $m$ par $-3$ :
$$f_{-3}(x) = x^2 - (-3+1)x + 1 = x^2 + 2x + 1.$$

**Étape 2 — Reconnaître une identité remarquable.** 
$$x^2 + 2x + 1 = (x+1)^2.$$

**Étape 3 — Conclure.** 
L'équation $(x+1)^2 = 0$ admet la racine double $x = -1$. On peut aussi utiliser la formule de la racine double $\frac{m+1}{2} = \frac{-3+1}{2} = -1$, ce qui confirme le résultat.

> **Conclusion.** La racine double est $\boxed{-1}$.`,
    r`**Étape 1 — Étudier le signe du discriminant.** 
On sait que $\Delta = (m-1)(m+3)$. Le trinôme en $m$ de coefficient dominant $1 > 0$ est strictement négatif entre ses racines $-3$ et $1$. Donc si $-3 < m < 1$, alors $\Delta < 0$.

**Étape 2 — Utiliser le signe de $a$.** 
Pour tout trinôme $ax^2+bx+c$ avec $a > 0$ et $\Delta < 0$, on a $ax^2+bx+c > 0$ pour tout réel $x$. Ici $a = 1 > 0$ et $\Delta < 0$.

**Étape 3 — Éliminer les autres propositions.** 
A et D supposent un changement de signe ou la négativité, incompatibles avec $a>0$ et $\Delta<0$. B décrit le cas $\Delta=0$ et non $\Delta<0$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f_m(x) > 0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Écrire le trinôme pour $m=0$.** 
$$f_0(x) = x^2 - (0+1)x + 1 = x^2 - x + 1.$$

**Étape 2 — Calculer le discriminant.** 
$$\Delta = (-1)^2 - 4 \times 1 \times 1 = 1 - 4 = -3.$$

**Étape 3 — Interpréter le signe du discriminant.** 
Comme $\Delta = -3 < 0$ et $a = 1 > 0$, le trinôme $f_0(x) = x^2-x+1$ est strictement positif pour tout réel $x$ : on peut aussi l'écrire
$$x^2-x+1 = \left(x-\frac12\right)^2 + \frac34 \ge \frac34 > 0.$$
La courbe représentative de $f_0$ ne coupe donc jamais l'axe des abscisses : l'équation $f_0(x) = 0$ n'admet aucune solution réelle. Le trinôme $f_0$ admet bien $0$ racine réelle.

> **Conclusion.** Le nombre de racines réelles est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : $\Delta = (-(m+1))^2 - 4 = m^2+2m+1-4 = m^2+2m-3 = (m-1)(m+3)$. A est vraie.
- B : pour $m=0$, $f_0(x) = x^2 - x + 1$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Pour $m=-3$, $f_{-3}(x) = x^2+2x+1 = (x+1)^2$ admet la racine double $x=-1$ : elle n'est pas sans racine réelle. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Pour $-3 < m < 1$, on a $\Delta = (m-1)(m+3) < 0$ et $a = 1 > 0$. Un trinôme de coefficient dominant positif et de discriminant strictement négatif est strictement positif sur $\mathbb{R}$. Donc $f_m(x) > 0$ pour tout réel $x$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta = (m-1)(m+3)$ », la proposition B : « $f_0(x) = x^2 - x + 1$ » et la proposition D : « Pour $-3 < m < 1$, $f_m(x) > 0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Identifier le signe de $a$ et de $\Delta$.** 
Pour $f_m(x) = x^2-(m+1)x+1$, on a $a = 1 > 0$. Lorsque $m<-3$ ou $m>1$, le produit $(m-1)(m+3)$ est strictement positif, donc $\Delta > 0$ : le trinôme s'annule en deux racines réelles distinctes $x_1 < x_2$.

**Étape 2 — Appliquer la règle du signe d'un trinôme.** 
Un trinôme de coefficient dominant positif est du signe de $a$, donc positif, à l'extérieur de l'intervalle formé par ses racines, et du signe opposé à $a$, donc négatif, à l'intérieur.

**Étape 3 — Éliminer les autres propositions.** 
B inverse les signes ; C et D décrivent respectivement les cas $\Delta<0$ et un cas impossible avec $a>0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f_m(x) > 0$ à l'extérieur de $[x_1\,;\,x_2]$ et $f_m(x) < 0$ à l'intérieur. ».`,
    r`**Étape 1 — Traduire la positivité stricte.** 
$f_m(x) = x^2-(m+1)x+1$ est strictement positif pour tout réel $x$ si et seulement si $a = 1 > 0$ (vrai) et $\Delta < 0$.

**Étape 2 — Résoudre l'inéquation en $m$.** 
$$\Delta = (m-1)(m+3) < 0 \iff m \in ]-3\,;\,1[.$$

**Étape 3 — Chercher le plus petit entier.** 
Les entiers de l'intervalle $]-3\,;\,1[$ sont $-2$, $-1$ et $0$. Le plus petit d'entre eux est $-2$. Pour $m=-2$, $\Delta = (-3)(1) = -3 < 0$, donc $f_{-2}(x) > 0$ pour tout réel $x$.

> **Conclusion.** Le plus petit entier $m$ est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer le discriminant pour $m=2$.** 
$$f_2(x) = x^2 - 3x + 1, \qquad \Delta = (-3)^2 - 4 \times 1 \times 1 = 9 - 4 = 5.$$

**Étape 2 — Interpréter le signe de $\Delta$.** 
Comme $\Delta = 5 > 0$ et $a = 1 \neq 0$, l'équation $f_2(x) = 0$ admet deux solutions réelles distinctes :
$$x_1 = \frac{3-\sqrt5}{2}, \qquad x_2 = \frac{3+\sqrt5}{2}.$$

**Étape 3 — Éliminer les autres propositions.** 
A exclue car $\Delta \neq 0$ ; B exclue car $\Delta>0$ ; C exclue car un trinôme non nul a au plus deux racines. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « deux racines réelles distinctes. ».`,
    r`**Étape 1 — Écrire la condition $\Delta > 0$.** 
On a $\Delta = (m-1)(m+3)$. Le trinôme en $m$ est strictement positif à l'extérieur de ses racines $-3$ et $1$ :
$$\Delta > 0 \iff m < -3 \quad \text{ou} \quad m > 1.$$

**Étape 2 — Lister les entiers dans $[-5\,;\,5]$.** 
- Pour $m < -3$ : $m \in \{-5,-4\}$, soit $2$ valeurs.
- Pour $m > 1$ : $m \in \{2,3,4,5\}$, soit $4$ valeurs.
Les entiers $-3$, $-2$, $-1$, $0$ et $1$ sont exclus.

**Étape 3 — Conclure.** 
Le nombre total d'entiers convenables est $2 + 4 = 6$.

> **Conclusion.** Le nombre d'entiers $m$ est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.** 
Pour $f_3(x) = x^2 - 4x + 1$ :
$$\Delta = (-4)^2 - 4 \times 1 \times 1 = 16 - 4 = 12.$$
La proposition A est vraie. Comme $\Delta = 12 > 0$, l'équation $f_3(x) = 0$ admet deux racines réelles distinctes : B est vraie. D'après Viète, la somme des racines vaut $-\frac{b}{a} = 4$ : C est vraie.

**Étape 2 — Éliminer la proposition D.** 
Le produit des racines vaut $\frac{c}{a} = \frac11 = 1$, et non $-1$. La proposition D est fausse.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta = 12$ », la proposition B : « $f_3$ admet deux racines réelles distinctes. » et la proposition C : « La somme des racines de $f_3$ vaut $4$. ».`,
    r`**Étape 1 — Relier l'unicité de la solution à $\Delta$.** 
Une équation du second degré admet exactement une solution réelle si et seulement si son discriminant est nul (racine double). Ici :
$$\Delta = (m-1)(m+3).$$

**Étape 2 — Résoudre $\Delta = 0$.** 
$$(m-1)(m+3) = 0 \iff m = 1 \quad \text{ou} \quad m = -3.$$

**Étape 3 — Vérifier et éliminer les autres propositions.** 
- Pour $m=1$, $f_1(x) = x^2-2x+1 = (x-1)^2$ : racine double $1$.
- Pour $m=-3$, $f_{-3}(x) = x^2+2x+1 = (x+1)^2$ : racine double $-1$.
Les réponses A et C oublient l'une des deux valeurs ; D correspond à $\Delta < 0$ (aucune solution). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $m = -3$ ou $m = 1$ ».`,
    r`**Étape 1 — Exprimer la somme et le produit des racines.** 
Si $x_1$ et $x_2$ sont les deux racines de $f_m(x) = x^2-(m+1)x+1$, alors :
$$S = x_1+x_2 = m+1, \qquad P = x_1x_2 = 1.$$

**Étape 2 — Exprimer $x_1^2+x_2^2$.** 
$$x_1^2+x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = (m+1)^2 - 2.$$
La condition $x_1^2+x_2^2 = 14$ donne :
$$(m+1)^2 - 2 = 14 \iff (m+1)^2 = 16 \iff m+1 = \pm 4.$$
Ainsi $m = 3$ ou $m = -5$.

**Étape 3 — Retenir la valeur strictement positive et vérifier.** 
Comme $m > 0$, on retient $m = 3$. Pour $m = 3$, $\Delta = (3-1)(3+3) = 12 > 0$, donc $f_3$ admet bien deux racines réelles :
$$x_{1,2} = \frac{4 \pm \sqrt{12}}{2} = 2 \pm \sqrt3, \qquad x_1^2+x_2^2 = (2+\sqrt3)^2+(2-\sqrt3)^2 = 14.$$

> **Conclusion.** La valeur de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Traduire la condition $f_m(x) \ge 0$ pour tout réel $x$.** 
Comme $a = 1 > 0$, le trinôme $f_m$ est positif ou nul sur $\mathbb{R}$ si et seulement si $\Delta \le 0$.

**Étape 2 — Résoudre l'inéquation en $m$.** 
$$\Delta = (m-1)(m+3) \le 0.$$
Le trinôme en $m$, de coefficient dominant $1 > 0$, est négatif ou nul entre ses racines $-3$ et $1$. L'ensemble cherché est donc $[-3\,;\,1]$.

**Étape 3 — Éliminer les autres propositions.** 
A oublie les valeurs où $\Delta=0$ (racine double) ; B correspond à $\Delta \ge 0$ ; D est une demi-droite incomplète. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[-3\,;\,1]$ ».`,
    r`**Étape 1 — Calculer le discriminant de $g_m$.** 
Pour $g_m(x) = x^2-2mx+m+2$, on a $a = 1$, $b = -2m$, $c = m+2$ :
$$\Delta = (-2m)^2 - 4 \times 1 \times (m+2) = 4m^2 - 4m - 8 = 4(m^2-m-2).$$
Or $m^2-m-2 = (m-2)(m+1)$, donc $\Delta = 4(m-2)(m+1)$.

**Étape 2 — Imposer $\Delta < 0$.** 
$g_m(x) > 0$ pour tout réel $x$ si et seulement si $a > 0$ (vrai) et $\Delta < 0$, c'est-à-dire :
$$(m-2)(m+1) < 0 \iff -1 < m < 2.$$

**Étape 3 — Chercher les valeurs entières.** 
Les seuls entiers de $]-1\,;\,2[$ sont $m = 0$ et $m = 1$, soit $2$ valeurs. Pour $m=0$, $g_0(x)=x^2+2>0$ ; pour $m=1$, $g_1(x)=x^2-2x+3=(x-1)^2+2>0$.

> **Conclusion.** Le nombre de valeurs entières est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour $g_m(x) = x^2-2mx+m+2$, on a :
$$\Delta = 4m^2 - 4(m+2) = 4(m^2-m-2) = 4(m-2)(m+1).$$

**Étape 2 — Traduire « deux racines réelles distinctes ».** 
Un trinôme du second degré admet deux racines réelles distinctes si et seulement si $\Delta > 0$, soit ici :
$$(m-2)(m+1) > 0.$$

**Étape 3 — Résoudre et éliminer les autres propositions.** 
Le trinôme en $m$ de coefficient dominant $1 > 0$ est strictement positif à l'extérieur de ses racines $-1$ et $2$ :
$$m < -1 \quad \text{ou} \quad m > 2.$$
B correspond à $\Delta < 0$, C et D oublient l'une des deux branches. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m < -1$ ou $m > 2$ ».`,
    r`**Étape 1 — Écrire les conditions pour deux racines strictement positives.** 
Pour $f_m(x) = x^2-(m+1)x+1$, on a $a = 1$, $S = m+1$ et $P = 1$. Deux racines réelles distinctes strictement positives exigent :
$$\Delta > 0, \qquad S > 0, \qquad P > 0.$$
Or $\Delta = (m-1)(m+3) > 0 \iff m < -3$ ou $m > 1$, $S = m+1 > 0 \iff m > -1$, et $P = 1 > 0$ toujours.

**Étape 2 — Prendre l'intersection.** 
Avec $m > -1$, la branche $m < -3$ est exclue ; il reste $m > 1$.

**Étape 3 — Sommer les entiers convenables.** 
Les entiers $m \in [-5\,;\,5]$ tels que $m > 1$ sont $2$, $3$, $4$ et $5$. Leur somme vaut :
$$2+3+4+5 = 14.$$

> **Conclusion.** La somme cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Relier le signe des racines au produit.** 
Pour $g_m(x) = x^2-2mx+m+2$, les racines sont de signes contraires si et seulement si leur produit est strictement négatif :
$$P = \frac{c}{a} = \frac{m+2}{1} = m+2 < 0 \iff m < -2.$$

**Étape 2 — Vérifier que le discriminant est alors strictement positif.** 
$$\Delta = 4(m-2)(m+1).$$
Si $m < -2$, alors $m-2 < 0$ et $m+1 < 0$, donc leur produit est positif et $\Delta > 0$ : les deux racines sont bien réelles et distinctes. Cette vérification est automatique dès que $P < 0$.

**Étape 3 — Éliminer les autres propositions.** 
A et B donnent $P > 0$ (même signe) ; C est une condition trop large qui n'assure pas $P<0$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $m < -2$ ».`,
    r`**Étape 1 — Calculer le discriminant de $g_m$.** 
Pour $g_m(x) = x^2-2mx+m+2$, on a :
$$\Delta = (-2m)^2 - 4(m+2) = 4m^2-4m-8 = 4(m-2)(m+1).$$

**Étape 2 — Résoudre $\Delta > 0$.** 
Comme $4 > 0$, $\Delta > 0$ équivaut à $(m-2)(m+1) > 0$, c'est-à-dire :
$$m < -1 \quad \text{ou} \quad m > 2.$$

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.** 
- $m < -1$ : $-5,-4,-3,-2$, soit $4$ entiers ;
- $m > 2$ : $3,4,5$, soit $3$ entiers.
Le total est $4+3 = 7$ entiers.

> **Conclusion.** Le nombre d'entiers $m$ est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
$f_m(x) \ge 0$ pour tout réel $x$ si et seulement si $a > 0$ et $\Delta \le 0$. Ici $a = 1 > 0$ et $\Delta = (m-1)(m+3) \le 0 \iff -3 \le m \le 1$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.** 
Si $m > 1$, alors $m-1 > 0$ et $m+3 > 0$, donc $\Delta = (m-1)(m+3) > 0$ : $f_m$ admet deux racines réelles distinctes. La proposition B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
Si $m < -3$, alors $S = m+1 < -2 < 0$ et $P = 1 > 0$ : les racines sont de même signe et de somme négative, donc toutes deux strictement négatives, pas positives. C est fausse. Enfin $f_1(x) = x^2-2x+1 = (x-1)^2$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f_m(x) \ge 0$ pour tout réel $x$ si et seulement si $-3 \le m \le 1$. », la proposition B : « Si $m > 1$, alors $f_m$ admet deux racines réelles distinctes. » et la proposition D : « Pour $m = 1$, $f_1(x) = (x-1)^2$. ».`,
    r`**Étape 1 — Éliminer la proposition A.** 
$g_m(x) > 0$ pour tout réel $x$ si et seulement si $a > 0$ et $\Delta < 0$ (strictement). Or $\Delta = 4(m-2)(m+1) < 0 \iff -1 < m < 2$. Aux bornes $m=-1$ et $m=2$, on a $\Delta = 0$ et $g_m$ s'annule, donc l'inégalité n'est pas stricte partout. La condition comporte donc des inégalités strictes et A est fausse.

**Étape 2 — Vérifier la proposition B.** 
$g_m$ admet deux racines réelles distinctes si et seulement si $\Delta = 4(m-2)(m+1) > 0$, soit $m < -1$ ou $m > 2$. B est vraie.

**Étape 3 — Vérifier les cas particuliers C et D.** 
- Pour $m=-1$ : $g_{-1}(x) = x^2+2x+1 = (x+1)^2$. C est vraie.
- Pour $m=0$ : $g_0(x) = x^2+2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $g_m$ admet deux racines réelles distinctes si et seulement si $m < -1$ ou $m > 2$. », la proposition C : « Pour $m = -1$, $g_{-1}(x) = (x+1)^2$. » et la proposition D : « Pour $m = 0$, $g_0(x) = x^2 + 2$. ».`,
  ],
  "1re-second-degre-p10-s5": [
    r`**Étape 1 — Identifier la forme canonique.** 
La forme canonique $f(x) = a(x-\alpha)^2+\beta$ avec $a>0$ montre que :
$$f(x) - \beta = a(x-\alpha)^2 \ge 0$$
pour tout réel $x$, car un carré est positif ou nul et $a>0$.

**Étape 2 — En déduire le minimum.** 
Ainsi $f(x) \ge \beta$ pour tout réel $x$, et l'égalité a lieu lorsque $x-\alpha = 0$, c'est-à-dire $x = \alpha$. La valeur minimale est donc $\beta$, atteinte en $x=\alpha$.

**Étape 3 — Éliminer les autres propositions.** 
$\alpha$ est l'abscisse du sommet et non la valeur minimale ; $-\beta$ et $\frac{\beta}{\alpha}$ ne correspondent à aucune interprétation de la forme canonique. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\beta$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
Pour $f(x) = x^2-4x+7$, on reconnaît le début du carré $(x-2)^2 = x^2-4x+4$ :
$$f(x) = (x-2)^2 - 4 + 7 = (x-2)^2 + 3.$$

**Étape 2 — Interpréter la forme canonique.** 
Ici $a = 1 > 0$, $\alpha = 2$ et $\beta = 3$. Puisque $(x-2)^2 \ge 0$ pour tout réel $x$, on a $f(x) \ge 3$, avec égalité lorsque $x = 2$.

**Étape 3 — Conclure.** 
La valeur minimale de $f$ sur $\mathbb{R}$ est donc $3$, atteinte en $x = 2$.

> **Conclusion.** La valeur minimale est $\boxed{3}$.`,
    r`**Étape 1 — Repérer le sommet.** 
Pour $f(x) = 2(x-1)^2-5$, on a $a = 2 > 0$, $\alpha = 1$ et $\beta = -5$. La fonction admet un minimum global égal à $-5$ en $x=1$.

**Étape 2 — Vérifier que le sommet est dans l'intervalle.** 
L'intervalle d'étude est $[-2\,;\,3]$. Comme $-2 \le 1 \le 3$, le réel $\alpha = 1$ appartient à l'intervalle : le minimum de $f$ sur $[-2\,;\,3]$ est le même que sur $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.** 
$13 = f(-2)$ et $3 = f(3)$ sont les valeurs aux bornes, supérieures au minimum ; $-3$ ne correspond à aucune valeur remarquable. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-5$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
Pour $f(x) = -x^2+6x-2$, factorisons par $-1$ :
$$f(x) = -(x^2-6x+2) = -\left[(x-3)^2-9+2\right] = -(x-3)^2+7.$$
On vérifie : $-(x-3)^2+7 = -x^2+6x-9+7 = -x^2+6x-2$.

**Étape 2 — Interpréter la forme canonique.** 
Ici $a = -1 < 0$, $\alpha = 3$ et $\beta = 7$. Comme $-(x-3)^2 \le 0$ pour tout réel $x$, on a $f(x) \le 7$, avec égalité en $x = 3$.

**Étape 3 — Conclure.** 
La valeur maximale de $f$ sur $\mathbb{R}$ est donc $7$.

> **Conclusion.** La valeur maximale est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : si $\alpha \in [u\,;\,v]$, le sommet est dans l'intervalle d'étude. L'extremum global de $f$ sur $\mathbb{R}$, qui est atteint au sommet, est donc atteint dans l'intervalle. A est vraie.
- B : si $\alpha \notin [u\,;\,v]$, la fonction $f$ est monotone sur l'intervalle (croissante si l'intervalle est à droite du sommet pour $a>0$, décroissante s'il est à gauche, avec les sens inversés pour $a<0$). B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Si $a>0$ et $\alpha \in [u\,;\,v]$, alors $\beta$ est le minimum de $f$ sur l'intervalle, pas son maximum : le maximum est atteint à l'une des bornes $u$ ou $v$. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Si $\alpha \notin [u\,;\,v]$, $f$ est monotone sur $[u\,;\,v]$ : ses extremums sont donc atteints aux bornes, et valent $f(u)$ et $f(v)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\alpha \in [u\,;\,v]$, l'extremum global de $f$ sur $\mathbb{R}$ est atteint dans l'intervalle. », la proposition B : « Si $\alpha \notin [u\,;\,v]$, la fonction $f$ est monotone sur $[u\,;\,v]$. » et la proposition D : « Si $\alpha \notin [u\,;\,v]$, les extremums de $f$ sur $[u\,;\,v]$ sont $f(u)$ et $f(v)$. ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
Pour $f(x) = x^2-4x+1$ :
$$f(x) = (x-2)^2 - 4 + 1 = (x-2)^2 - 3.$$
Le sommet est $(2\,;\,-3)$ et $a = 1 > 0$.

**Étape 2 — Situer le sommet par rapport à l'intervalle.** 
Comme $2 \in [0\,;\,3]$, le minimum de $f$ sur $[0\,;\,3]$ vaut $f(2) = -3$. Le maximum, pour une fonction convexe, est atteint à l'une des bornes.

**Étape 3 — Comparer les valeurs aux bornes.** 
$$f(0) = 1, \qquad f(3) = 9-12+1 = -2.$$
Le maximum vaut $\max(1\,;\,-2) = 1$. Les valeurs $-3$ et $-2$ sont respectivement le minimum et $f(3)$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
Pour $f(x) = x^2-6x+4$ :
$$f(x) = (x-3)^2 - 9 + 4 = (x-3)^2 - 5.$$
Le sommet est $(3\,;\,-5)$ et $a = 1 > 0$.

**Étape 2 — Situer le sommet.** 
Comme $3 \in [0\,;\,4]$, le minimum sur $[0\,;\,4]$ vaut $-5$, atteint en $x=3$. Le maximum est atteint à l'une des bornes $0$ ou $4$.

**Étape 3 — Comparer les valeurs aux bornes.** 
$$f(0) = 4, \qquad f(4) = 16-24+4 = -4.$$
Le maximum cherché est $\max(4\,;\,-4) = 4$.

> **Conclusion.** La valeur maximale est $\boxed{4}$.`,
    r`**Étape 1 — Étudier la fonction $f(x) = -x^2+2x+3$.** 
Sa forme canonique est :
$$f(x) = -(x-1)^2 + 4.$$
Comme $a = -1 < 0$, $f$ est croissante sur $]-\infty\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$.

**Étape 2 — Restreindre à $[2\,;\,5]$.** 
Le sommet $x = 1$ n'appartient pas à $[2\,;\,5]$, qui est entièrement situé à droite du sommet. Sur cet intervalle, $f$ est donc strictement décroissante : son maximum est atteint en la borne de gauche $x = 2$.

**Étape 3 — Calculer et éliminer les autres propositions.** 
$$f(2) = -4+4+3 = 3, \qquad f(5) = -25+10+3 = -12.$$
Le maximum sur $[2\,;\,5]$ vaut $3$, atteint en $x=2$. La valeur $x=1$ est hors intervalle, $x=5$ donne le minimum et $x=3$ donne $f(3)=0$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x = 2$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
Pour $f(x) = 2x^2-12x+5$, factorisons par $2$ :
$$f(x) = 2(x^2-6x)+5 = 2\left[(x-3)^2-9\right]+5 = 2(x-3)^2 - 13.$$
Le sommet est $(3\,;\,-13)$ et $a = 2 > 0$.

**Étape 2 — Situer le sommet dans $[1\,;\,4]$.** 
Comme $3 \in [1\,;\,4]$, le minimum sur $[1\,;\,4]$ vaut $-13$, atteint en $x=3$. Le maximum est atteint à l'une des bornes $1$ ou $4$.

**Étape 3 — Comparer les valeurs aux bornes.** 
$$f(1) = 2-12+5 = -5, \qquad f(4) = 32-48+5 = -11.$$
Le maximum vaut $\max(-5\,;\,-11) = -5$.

> **Conclusion.** La valeur maximale est $\boxed{-5}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.** 
$f(x) = x^2-2x+3 = (x-1)^2+2$. Comme $a = 1 > 0$, le minimum de $f$ sur $\mathbb{R}$ vaut $2$, atteint en $x=1$. Or $1 \in [0\,;\,4]$, donc ce minimum est aussi celui sur $[0\,;\,4]$ : A est vraie. De plus $f$ est décroissante sur $]-\infty\,;\,1]$ et croissante sur $[1\,;\,+\infty[$, donc sur $[0\,;\,1]$ puis $[1\,;\,4]$ : D est vraie.

**Étape 2 — Éliminer la proposition B et vérifier C.** 
Pour $a>0$, le maximum sur un intervalle fermé est atteint à une borne :
$$f(0) = 3, \qquad f(4) = 16-8+3 = 11.$$
Le maximum vaut $11$, atteint en $x=4$, et non $2$. B est fausse, C est vraie.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le minimum de $f$ sur $[0\,;\,4]$ vaut $2$ et est atteint en $x = 1$. », la proposition C : « Le maximum de $f$ sur $[0\,;\,4]$ vaut $11$ et est atteint en $x = 4$. » et la proposition D : « $f$ est décroissante sur $[0\,;\,1]$ et croissante sur $[1\,;\,4]$. ».`,
    r`**Étape 1 — Mettre $f_m$ sous forme canonique.** 
$$f_m(x) = x^2-2mx+1 = (x-m)^2 + 1 - m^2.$$
Le sommet est $\alpha = m$ et le minimum global sur $\mathbb{R}$ vaut $1-m^2$.

**Étape 2 — Discuter suivant la position de $\alpha = m$ par rapport à $[0\,;\,2]$.** 
- Si $m \in [0\,;\,2]$, le sommet est dans l'intervalle : le minimum de $f_m$ sur $[0\,;\,2]$ est $1-m^2$.
- Si $m < 0$, $f_m$ est croissante sur $[0\,;\,2]$ (intervalle à droite du sommet) : le minimum vaut $f_m(0) = 1$.
- Si $m > 2$, $f_m$ est décroissante sur $[0\,;\,2]$ (intervalle à gauche du sommet) : le minimum vaut $f_m(2) = 5-4m$.

**Étape 3 — Conclure et éliminer les autres propositions.** 
Le minimum vaut $1-m^2$ exactement lorsque $0 \le m \le 2$ (les formules coïncident aux bornes). Les intervalles $m \le 0$, $m \ge 2$ ou « tout réel $m$ » sont incorrects. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0 \le m \le 2$ ».`,
    r`**Étape 1 — Étudier les variations de $f$.** 
$$f(x) = x^2-4x+5 = (x-2)^2+1.$$
Comme $a = 1 > 0$, $f$ est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. Sur $[0\,;\,a]$ avec $a > 2$, le sommet $2$ est intérieur : le maximum est atteint à l'une des bornes $0$ ou $a$.

**Étape 2 — Comparer $f(0)$ et $f(a)$.** 
$$f(0) = 5, \qquad f(a) = a^2-4a+5 = (a-2)^2+1.$$
Le maximum est atteint en $x = 0$ si et seulement si $f(0) \ge f(a)$, soit :
$$5 \ge (a-2)^2+1 \iff (a-2)^2 \le 4.$$

**Étape 3 — Résoudre avec $a > 2$.** 
$$(a-2)^2 \le 4 \iff -2 \le a-2 \le 2 \iff 0 \le a \le 4.$$
Comme $a > 2$, on obtient $2 < a \le 4$. La plus grande valeur possible est donc $a = 4$. Pour $a = 4$, $f(0) = f(4) = 5$ : le maximum est bien atteint en $x = 0$.

> **Conclusion.** La plus grande valeur de $a$ est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser l'abscisse du sommet.** 
Pour $f(x) = x^2+px+q$, l'abscisse du sommet est $-\frac{p}{2}$. Le minimum est atteint en $x=2$, donc :
$$-\frac{p}{2} = 2 \implies p = -4.$$

**Étape 2 — Utiliser la valeur du minimum.** 
La valeur minimale est $f(2) = -1$. Or :
$$f(2) = 2^2 + p \times 2 + q = 4 - 8 + q = q - 4.$$
Donc $q - 4 = -1$, d'où $q = 3$.

**Étape 3 — Calculer $p+q$ et vérifier.** 
$$p+q = -4+3 = -1.$$
On vérifie : $f(x) = x^2-4x+3 = (x-2)^2-1$, de minimum $-1$ en $x=2$. Les propositions $3$, $-4$ et $7$ ne correspondent pas à cette somme. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Traduire le périmètre.** 
Si $x$ et $y$ désignent les dimensions du rectangle en cm, alors $2x+2y = 24$, donc $x+y = 12$ et $y = 12-x$. L'aire vaut :
$$\mathcal{A}(x) = xy = x(12-x) = -x^2+12x.$$

**Étape 2 — Mettre l'aire sous forme canonique.** 
$$\mathcal{A}(x) = -\left[(x-6)^2-36\right] = -(x-6)^2+36.$$
Ici $a = -1 < 0$ : l'aire est maximale lorsque $x = 6$, et vaut $36$.

**Étape 3 — Vérifier les contraintes géométriques.** 
Pour $x = 6$, on a $y = 12-6 = 6 > 0$ : le rectangle est un carré de côté $6$ cm, bien défini, d'aire $6 \times 6 = 36$ cm². L'aire maximale est donc $36$ cm².

> **Conclusion.** L'aire maximale est $\boxed{36}$ cm².`,
    r`**Étape 1 — Mettre $f_m$ sous forme canonique.** 
$$f_m(x) = x^2-2x+m = (x-1)^2 + m - 1.$$
Le sommet est en $x = 1$ et $a = 1 > 0$.

**Étape 2 — Étudier sur $[1\,;\,3]$.** 
Comme le sommet $x = 1$ est la borne gauche de l'intervalle $[1\,;\,3]$ et que $f_m$ est croissante sur $[1\,;\,+\infty[$, le minimum de $f_m$ sur $[1\,;\,3]$ est atteint en $x = 1$ et vaut :
$$f_m(1) = (1-1)^2 + m - 1 = m - 1.$$

**Étape 3 — Résoudre et éliminer les autres propositions.** 
Le minimum vaut $0$ si et seulement si $m - 1 = 0$, soit $m = 1$. Les valeurs $2$, $3$ et $0$ donneraient respectivement une valeur minimale $1$, $2$ et $-1$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m = 1$ ».`,
    r`**Étape 1 — Exprimer le minimum de $f_m$ sur $[-1\,;\,2]$ selon $m$.** 
On a $f_m(x) = (x-m)^2 + 1 - m^2$, de sommet $x = m$.
- Si $m \in [-1\,;\,2]$ : le minimum vaut $1-m^2$.
- Si $m < -1$ : $f_m$ est croissante sur $[-1\,;\,2]$, le minimum vaut $f_m(-1) = 2+2m$.
- Si $m > 2$ : $f_m$ est décroissante sur $[-1\,;\,2]$, le minimum vaut $f_m(2) = 5-4m$.

**Étape 2 — Résoudre dans chaque cas l'équation « minimum $= -3$ ».** 
- $m \in [-1\,;\,2]$ : $1-m^2 = -3 \iff m^2 = 4 \iff m = 2$ ou $m = -2$. Seul $m = 2$ appartient à $[-1\,;\,2]$.
- $m < -1$ : $2+2m = -3 \iff m = -\frac{5}{2} = -2{,}5$, qui est bien strictement inférieur à $-1$.
- $m > 2$ : $5-4m = -3 \iff m = 2$, qui n'est pas strictement supérieur à $2$.

Les valeurs convenables sont donc $m = 2$ et $m = -2{,}5$.

**Étape 3 — Sommer.** 
$$2 + (-2{,}5) = -0{,}5.$$

> **Conclusion.** La somme des valeurs de $m$ est $\boxed{-0.5}$.`,
    r`**Étape 1 — Déterminer le minimum selon la position de $m$.** 
Pour $f_m(x) = x^2-2mx+1 = (x-m)^2+1-m^2$ sur $[-1\,;\,2]$ :
- $m \in [-1\,;\,2]$ : minimum $1-m^2$ ;
- $m < -1$ : minimum $f_m(-1) = 2+2m$ ;
- $m > 2$ : minimum $f_m(2) = 5-4m$.

**Étape 2 — Résoudre dans chaque intervalle.** 
- Sur $[-1\,;\,2]$ : $1-m^2 = -3 \iff m = \pm 2$, seule la valeur $m = 2$ convient.
- Sur $]-\infty\,;\,-1[$ : $2+2m = -3 \iff m = -2{,}5$, qui convient.
- Sur $]2\,;\,+\infty[$ : $5-4m = -3 \iff m = 2$, qui n'appartient pas à cet intervalle ouvert.

**Étape 3 — Compter et éliminer les autres propositions.** 
Il y a exactement deux valeurs convenables : $m = 2$ et $m = -2{,}5$. Les valeurs $0$, $1$ et $3$ ne correspondent pas à ce décompte. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Modéliser l'enclos.** 
Notons $x > 0$ la longueur des deux côtés perpendiculaires à la rivière et $y > 0$ la longueur du côté parallèle à la rivière. La clôture mesure trois côtés :
$$2x+y = 100 \implies y = 100-2x.$$
L'aire de l'enclos est :
$$\mathcal{A}(x) = xy = x(100-2x) = -2x^2+100x.$$

**Étape 2 — Mettre l'aire sous forme canonique.** 
$$\mathcal{A}(x) = -2(x^2-50x) = -2\left[(x-25)^2-625\right] = -2(x-25)^2+1250.$$
On vérifie : $-2(x-25)^2+1250 = -2x^2+100x-1250+1250 = -2x^2+100x$.

**Étape 3 — Conclure et vérifier.** 
Comme $-2 < 0$, l'aire est maximale lorsque $x = 25$ ; alors $y = 100-50 = 50 > 0$ et l'aire vaut $1250$ m². Les dimensions sont donc $25$ m par $50$ m, et $25 \times 50 = 1250$.

> **Conclusion.** L'aire maximale est $\boxed{1250}$ m².`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
On a $f_m(x) = (x-m)^2 + 1-m^2$.
- A : si $m \in [-1\,;\,2]$, le sommet $x=m$ est dans l'intervalle, donc le minimum sur $[-1\,;\,2]$ est le minimum global $1-m^2$. A est vraie.
- B : si $m > 2$, l'intervalle $[-1\,;\,2]$ est à gauche du sommet ; $f_m$ y est strictement décroissante, donc le minimum est atteint en $x=2$ et vaut $f_m(2) = 4-4m+1 = 5-4m$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Si $m = -2$, alors $f_{-2}(x) = x^2+4x+1$, qui est croissante sur $[-1\,;\,2]$ (sommet en $-2$, hors de l'intervalle). Le minimum sur $[-1\,;\,2]$ vaut donc $f_{-2}(-1) = 1-4+1 = -2$, et non $-3$. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Si $m < -1$, le sommet $m$ est strictement à gauche de $-1$ ; $f_m$ est croissante sur $[-1\,;\,2]$ et son minimum est atteint en la borne gauche $x=-1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m \in [-1\,;\,2]$, le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $1-m^2$. », la proposition B : « Si $m > 2$, le minimum de $f_m$ sur $[-1\,;\,2]$ vaut $5-4m$. » et la proposition D : « Si $m < -1$, le minimum de $f_m$ sur $[-1\,;\,2]$ est atteint en $x = -1$. ».`,
    r`**Étape 1 — Mettre $f$ sous forme canonique.** 
$$f(x) = x^2-4x+5 = (x-2)^2+1.$$
Le sommet est en $x=2$, avec $a = 1 > 0$ : $f$ est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

**Étape 2 — Éliminer la proposition A.** 
Pour $a=3$, le sommet $2$ est dans $[0\,;\,3]$. Le maximum est atteint à une borne :
$$f(0) = 5, \qquad f(3) = 9-12+5 = 2.$$
Le maximum vaut $5 = f(0)$, et non $f(3)=2$. La proposition A est fausse.

**Étape 3 — Vérifier les propositions B, C et D.** 
- Pour $a \in ]2\,;\,4]$ : $f(a) = (a-2)^2+1 \le 4+1 = 5 = f(0)$, donc le maximum sur $[0\,;\,a]$ vaut $f(0)$ et est atteint en $x=0$. B est vraie.
- Pour $a > 4$ : $f(a) = (a-2)^2+1 > 5 = f(0)$, donc le maximum est atteint en $x=a$. C est vraie.
- Pour tout $a > 2$ : le sommet $2$ appartient à $[0\,;\,a]$ et $a = 1 > 0$, donc le minimum sur $[0\,;\,a]$ vaut $f(2) = 1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour $a \in ]2\,;\,4]$, le maximum de $f$ sur $[0\,;\,a]$ est atteint en $x = 0$. », la proposition C : « Pour $a > 4$, le maximum de $f$ sur $[0\,;\,a]$ est atteint en $x = a$. » et la proposition D : « Pour tout $a > 2$, le minimum de $f$ sur $[0\,;\,a]$ vaut $1$. ».`,
  ],
  "1re-second-degre-p10-s6": [
    r`**Étape 1 — Remplacer $u_n$ par $r^n$.** 
Si $u_n = r^n$ pour tout $n$, alors $u_{n+1} = r^{n+1}$ et $u_{n+2} = r^{n+2}$. La relation $u_{n+2} = u_{n+1}+u_n$ devient :
$$r^{n+2} = r^{n+1}+r^n.$$

**Étape 2 — Factoriser par $r^n$.** 
Pour $r \neq 0$ (une solution nulle ne convient pas), on divise par $r^n$ :
$$r^2 = r+1 \iff r^2-r-1 = 0.$$
C'est l'équation caractéristique de la suite de Fibonacci.

**Étape 3 — Éliminer les autres propositions.** 
Les signes des autres propositions sont erronés ; en développant, seule $r^2-r-1=0$ redonne $r^2=r+1$. La proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $r^2 - r - 1 = 0$ ».`,
    r`**Étape 1 — Écrire les premiers termes.** 
On part de $F_0 = 0$ et $F_1 = 1$, puis on applique $F_{n+2} = F_{n+1}+F_n$ :
$$F_2 = 1, \quad F_3 = 2, \quad F_4 = 3, \quad F_5 = 5.$$

**Étape 2 — Calculer $F_6$.** 
$$F_6 = F_5 + F_4 = 5 + 3 = 8.$$

**Étape 3 — Vérifier la cohérence.** 
La suite commence par $0, 1, 1, 2, 3, 5, 8$ : chaque terme est bien la somme des deux précédents, et $F_6 = 8$ est le septième terme en comptant à partir de l'indice $0$.

> **Conclusion.** La valeur de $F_6$ est $\boxed{8}$.`,
    r`**Étape 1 — Résoudre l'équation du second degré.** 
Pour $r^2-r-1 = 0$, on a $\Delta = (-1)^2 - 4 \times 1 \times (-1) = 1 + 4 = 5 > 0$.

**Étape 2 — Écrire les racines.** 
Les solutions sont :
$$r_1 = \frac{1-\sqrt5}{2}, \qquad r_2 = \frac{1+\sqrt5}{2}.$$

**Étape 3 — Choisir la racine positive et éliminer les autres propositions.** 
Comme $\sqrt5 > 1$, on a $1-\sqrt5 < 0$, donc $r_1 < 0$, tandis que $1+\sqrt5 > 0$, donc $r_2 > 0$. La racine positive est $\frac{1+\sqrt5}{2}$. Les autres propositions donnent une racine négative ou une expression différente. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+\sqrt5}{2}$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.** 
La suite vérifie $u_{n+2} = u_{n+1}+u_n$ pour tout $n \ge 0$. Pour $n = 3$ :
$$u_5 = u_4 + u_3.$$

**Étape 2 — Repérer les valeurs données.** 
On a $u_3 = 12$ et $u_4 = 19$ d'après les premiers termes $2, 5, 7, 12, 19$. Donc :
$$u_5 = 19 + 12 = 31.$$

**Étape 3 — Vérifier la suite complète.** 
$u_0=2$, $u_1=5$, $u_2 = 2+5 = 7$, $u_3 = 5+7 = 12$, $u_4 = 7+12 = 19$, $u_5 = 12+19 = 31$. Chaque terme est bien la somme des deux précédents, ce qui confirme le résultat.

> **Conclusion.** La valeur de $u_5$ est $\boxed{31}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : la relation $u_{n+2} = u_{n+1}+u_n$ permet de calculer $u_2$ à partir de $u_0$ et $u_1$, puis $u_3$ à partir de $u_1$ et $u_2$, et ainsi de suite : la suite est entièrement déterminée par $u_0$ et $u_1$. A est vraie.
- B : en posant $u_n = r^n$, on obtient $r^{n+2} = r^{n+1}+r^n$, soit $r^2-r-1 = 0$ après division par $r^n$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Les racines de $r^2-r-1 = 0$ sont $\frac{1\pm\sqrt5}{2}$ : l'une est positive, l'autre est négative (environ $-0{,}618$). Elles ne sont pas toutes deux positives. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
$\varphi = \frac{1+\sqrt5}{2}$ est racine de $r^2-r-1 = 0$, donc $\varphi^2-\varphi-1 = 0$, soit $\varphi^2 = \varphi+1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une suite vérifiant $u_{n+2} = u_{n+1}+u_n$ est entièrement déterminée par $u_0$ et $u_1$. », la proposition B : « L'équation caractéristique est $r^2 - r - 1 = 0$. » et la proposition D : « Si $\varphi = \frac{1+\sqrt5}{2}$, alors $\varphi^2 = \varphi + 1$. ».`,
    r`**Étape 1 — Écrire les termes jusqu'à l'indice $10$.** 
À partir de $F_0 = 0$ et $F_1 = 1$ :
$$F_2=1,\ F_3=2,\ F_4=3,\ F_5=5,\ F_6=8,\ F_7=13,\ F_8=21,\ F_9=34.$$

**Étape 2 — Calculer $F_{10}$.** 
$$F_{10} = F_9 + F_8 = 34 + 21 = 55.$$

**Étape 3 — Éliminer les autres propositions.** 
$34$ est $F_9$, $21$ est $F_8$ et $89$ est $F_{11}$ (car $55+34 = 89$). Seule la proposition A donne $F_{10} = 55$.

> **Conclusion.** La bonne réponse est la proposition A : « $55$ ».`,
    r`**Étape 1 — Calculer les termes successifs.** 
On part de $u_0 = 1$ et $u_1 = 3$, puis on applique $u_{n+2} = u_{n+1}+u_n$ :
$$u_2 = 3+1 = 4, \qquad u_3 = 4+3 = 7, \qquad u_4 = 7+4 = 11.$$

**Étape 2 — Calculer $u_5$.** 
$$u_5 = u_4 + u_3 = 11 + 7 = 18.$$

**Étape 3 — Vérifier.** 
La suite est $1, 3, 4, 7, 11, 18$. Chaque terme à partir du troisième est bien la somme des deux précédents : $4=1+3$, $7=3+4$, $11=4+7$ et $18=7+11$. Le terme $u_5$ vaut $18$.

> **Conclusion.** La valeur de $u_5$ est $\boxed{18}$.`,
    r`**Étape 1 — Utiliser la relation $\varphi^2 = \varphi+1$.** 
Comme $\varphi$ est racine de $r^2-r-1 = 0$ et $\varphi \neq 0$, on divise $\varphi^2 = \varphi+1$ par $\varphi$ :
$$\varphi = 1 + \frac{1}{\varphi} \implies \frac{1}{\varphi} = \varphi - 1.$$

**Étape 2 — Remplacer dans l'expression.** 
$$\varphi - \frac{1}{\varphi} = \varphi - (\varphi - 1) = 1.$$

**Étape 3 — Éliminer les autres propositions.** 
La valeur $\sqrt5$ correspondrait à $\varphi+\frac{1}{\varphi} = 2\varphi-1$, et $0$, $2$ ne correspondent pas au calcul. Seule la proposition D donne $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Calculer $F_5$ et $F_6$.** 
La suite de Fibonacci commence par :
$$F_0=0,\quad F_1=1,\quad F_2=1,\quad F_3=2,\quad F_4=3,\quad F_5=5,\quad F_6=8.$$

**Étape 2 — Former le quotient.** 
$$\frac{F_6}{F_5} = \frac{8}{5} = 1{,}6.$$

**Étape 3 — Vérifier la cohérence.** 
Le quotient vaut $1{,}6$, proche du nombre d'or $\varphi = \frac{1+\sqrt5}{2} \approx 1{,}618$, ce qui est cohérent avec la convergence des rapports de termes consécutifs de la suite de Fibonacci. La valeur exacte demandée est $1{,}6$.

> **Conclusion.** Le quotient vaut $\boxed{1.6}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : c'est la relation de récurrence qui définit la suite de Fibonacci. A est vraie.
- B : par définition, $F_0 = 0$ et non $1$. B est fausse.

**Étape 2 — Vérifier la proposition C.** 
En utilisant deux fois la récurrence :
$$F_{n+3} = F_{n+2}+F_{n+1} = (F_{n+1}+F_n)+F_{n+1} = 2F_{n+1}+F_n.$$
C est vraie.

**Étape 3 — Vérifier la proposition D.** 
$$F_0+F_1+F_2+F_3+F_4+F_5 = 0+1+1+2+3+5 = 12.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n \ge 0$, $F_{n+2} = F_{n+1}+F_n$. », la proposition C : « Pour tout $n \ge 0$, $F_{n+3} = 2F_{n+1}+F_n$. » et la proposition D : « $F_0+F_1+F_2+F_3+F_4+F_5 = 12$ ».`,
    r`**Étape 1 — Vérifier la formule sur les premiers termes.** 
Avec $F_0 = 0$ et $F_1 = 1$, la formule de Binet doit donner :
- pour $n=0$ : $\frac{\varphi^0-\psi^0}{\sqrt5} = \frac{1-1}{\sqrt5} = 0 = F_0$ ;
- pour $n=1$ : $\frac{\varphi-\psi}{\sqrt5} = \frac{\sqrt5}{\sqrt5} = 1 = F_1$, car $\varphi-\psi = \sqrt5$.

**Étape 2 — Utiliser l'équation caractéristique.** 
Comme $\varphi$ et $\psi$ vérifient $r^2 = r+1$, on a $\varphi^{n+2} = \varphi^{n+1}+\varphi^n$ et $\psi^{n+2} = \psi^{n+1}+\psi^n$. En combinant :
$$\frac{\varphi^{n+2}-\psi^{n+2}}{\sqrt5} = \frac{\varphi^{n+1}-\psi^{n+1}}{\sqrt5} + \frac{\varphi^n-\psi^n}{\sqrt5}.$$
La suite définie par cette expression a mêmes deux premiers termes et même récurrence que $(F_n)$, donc elle lui est égale.

**Étape 3 — Éliminer les autres propositions.** 
A utilise $+$ au lieu de $-$ ; C et D oublient $\sqrt5$ au dénominateur. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $F_n = \frac{\varphi^n-\psi^n}{\sqrt5}$ ».`,
    r`**Étape 1 — Établir la récurrence vérifiée par $L_n$.** 
Comme $\varphi$ et $\psi$ sont racines de $r^2 = r+1$, on a pour tout $n \ge 0$ :
$$L_{n+2} = \varphi^{n+2}+\psi^{n+2} = (\varphi^{n+1}+\varphi^n)+(\psi^{n+1}+\psi^n) = L_{n+1}+L_n.$$

**Étape 2 — Calculer les premiers termes.** 
$$L_0 = \varphi^0+\psi^0 = 2, \qquad L_1 = \varphi+\psi = \frac{1+\sqrt5+1-\sqrt5}{2} = 1.$$
Puis :
$$L_2 = 2+1 = 3, \qquad L_3 = 3+1 = 4, \qquad L_4 = 4+3 = 7.$$

**Étape 3 — Vérifier.** 
On peut contrôler directement : $\varphi^4 = 3\varphi+2$ et $\psi^4 = 3\psi+2$, donc $L_4 = 3(\varphi+\psi)+4 = 3+4 = 7$. La valeur cherchée est bien $7$.

> **Conclusion.** La valeur de $L_4$ est $\boxed{7}$.`,
    r`**Étape 1 — Écrire le quotient à l'aide de la formule de Binet.** 
Pour $n \ge 1$ :
$$\frac{F_{n+1}}{F_n} = \frac{\varphi^{n+1}-\psi^{n+1}}{\varphi^n-\psi^n}.$$

**Étape 2 — Factoriser par $\varphi^n$.** 
$$\frac{F_{n+1}}{F_n} = \frac{\varphi^{n+1}\left(1-\left(\frac{\psi}{\varphi}\right)^{n+1}\right)}{\varphi^n\left(1-\left(\frac{\psi}{\varphi}\right)^n\right)} = \varphi \cdot \frac{1-\left(\frac{\psi}{\varphi}\right)^{n+1}}{1-\left(\frac{\psi}{\varphi}\right)^n}.$$

**Étape 3 — Passer à la limite.** 
Or $\psi \approx -0{,}618$ et $\varphi \approx 1{,}618$, donc $\left|\frac{\psi}{\varphi}\right| \approx 0{,}382 < 1$. Ainsi $\left(\frac{\psi}{\varphi}\right)^n \to 0$ et le quotient tend vers $\varphi \cdot \frac11 = \varphi = \frac{1+\sqrt5}{2}$. Les valeurs $1$, $\sqrt5$ et $\psi$ ne conviennent pas ; seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+\sqrt5}{2}$ ».`,
    r`**Étape 1 — Calculer les termes successifs.** 
On part de $u_0 = 2$, $u_1 = 5$ et on applique $u_{n+2} = u_{n+1}+u_n$ :
$$u_2 = 5+2 = 7, \quad u_3 = 7+5 = 12, \quad u_4 = 12+7 = 19.$$

**Étape 2 — Continuer jusqu'à $u_6$.** 
$$u_5 = u_4+u_3 = 19+12 = 31, \qquad u_6 = u_5+u_4 = 31+19 = 50.$$

**Étape 3 — Vérifier.** 
La suite est $2, 5, 7, 12, 19, 31, 50$. Chaque terme est bien la somme des deux précédents ; en particulier $31+19 = 50$, donc $u_6 = 50$.

> **Conclusion.** La valeur de $u_6$ est $\boxed{50}$.`,
    r`**Étape 1 — Reconnaître une racine de l'équation caractéristique.** 
$\psi = \frac{1-\sqrt5}{2}$ est racine de $r^2-r-1 = 0$, donc :
$$\psi^2 - \psi - 1 = 0.$$

**Étape 2 — Isoler $\psi^2$.** 
$$\psi^2 = \psi + 1.$$

**Étape 3 — Éliminer les autres propositions.** 
$\psi-1$ serait $1/\psi$, $1-\psi$ ne correspond pas et $-\psi$ non plus. Seule la proposition A donne l'identité correcte. On peut vérifier numériquement : $\psi \approx -0{,}618$, $\psi^2 \approx 0{,}382$ et $\psi+1 \approx 0{,}382$.

> **Conclusion.** La bonne réponse est la proposition A : « $\psi+1$ ».`,
    r`**Étape 1 — Identifier les coefficients de Fibonacci.** 
La formule donnée est $\varphi^n = F_n\varphi + F_{n-1}$ pour $n \ge 1$. Pour $n = 5$ :
$$\varphi^5 = F_5\varphi + F_4.$$

**Étape 2 — Calculer $F_4$ et $F_5$.** 
La suite de Fibonacci commence par $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$, $F_5=5$. Donc :
$$\varphi^5 = 5\varphi + 3.$$

**Étape 3 — Lire $a$, $b$ et conclure.** 
On a donc $a = 5$ et $b = 3$, d'où :
$$a+b = 5+3 = 8.$$
On peut vérifier par récurrence que $\varphi^n = F_n\varphi+F_{n-1}$ : c'est vrai pour $n=1$ et $n=2$, et la relation $\varphi^{n+1} = \varphi^n+\varphi^{n-1}$ reproduit la récurrence de Fibonacci.

> **Conclusion.** La valeur de $a+b$ est $\boxed{8}$.`,
    r`**Étape 1 — Tester l'identité sur les premiers entiers.** 
- Pour $n=1$ : $F_2F_0 - F_1^2 = 1 \times 0 - 1 = -1 = (-1)^1$.
- Pour $n=2$ : $F_3F_1 - F_2^2 = 2 \times 1 - 1 = 1 = (-1)^2$.
- Pour $n=3$ : $F_4F_2 - F_3^2 = 3 \times 1 - 4 = -1 = (-1)^3$.
Le signe alterne donc selon la parité de $n$.

**Étape 2 — Démontrer l'identité de Cassini.** 
On peut procéder par récurrence ou directement. En notant $D_n = F_{n+1}F_{n-1}-F_n^2$, on utilise $F_{n+1} = F_n+F_{n-1}$ :
$$D_n = (F_n+F_{n-1})F_{n-1}-F_n^2 = F_nF_{n-1}+F_{n-1}^2-F_n^2.$$
En regroupant : $F_{n-1}^2+F_nF_{n-1}-F_n^2 = F_{n-1}^2-F_n(F_n-F_{n-1}) = F_{n-1}^2-F_nF_{n-2} = -D_{n-1}$. De $D_1 = -1$, on tire $D_n = (-1)^n$ par récurrence.

**Étape 3 — Éliminer les autres propositions.** 
Les valeurs constantes $1$, $0$ ou le signe opposé $(-1)^{n+1}$ contredisent les tests ci-dessus. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(-1)^n$ ».`,
    r`**Étape 1 — Établir la récurrence et les premiers termes de $L_n$.** 
$L_n = \varphi^n+\psi^n$ vérifie $L_{n+2} = L_{n+1}+L_n$ car $\varphi$ et $\psi$ sont racines de $r^2 = r+1$. De plus :
$$L_0 = 1+1 = 2, \qquad L_1 = \varphi+\psi = \frac{1+\sqrt5+1-\sqrt5}{2} = 1.$$

**Étape 2 — Calculer les termes jusqu'à $L_8$.** 
$$L_2 = 3, \quad L_3 = 4, \quad L_4 = 7, \quad L_5 = 11, \quad L_6 = 18, \quad L_7 = 29.$$

**Étape 3 — Calculer $L_8$.** 
$$L_8 = L_7+L_6 = 29+18 = 47.$$
Chaque terme est bien la somme des deux précédents, ce qui assure le calcul. La valeur cherchée est $47$.

> **Conclusion.** La valeur de $L_8$ est $\boxed{47}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : c'est l'identité de Cassini, démontrée par récurrence à partir de $F_{n+1}F_{n-1}-F_n^2 = (-1)^n$ pour $n \ge 1$. A est vraie.
- B : c'est la formule de Binet, valable pour tout $n \ge 0$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Si le quotient était exactement constant égal à $\varphi$, la suite serait géométrique de raison $\varphi$. Or elle n'est pas géométrique : par exemple $\frac{F_3}{F_2} = \frac21 = 2$ et $\frac{F_4}{F_3} = \frac32 = 1{,}5$, deux valeurs différentes (et aucune n'est égale à $\varphi$). Le quotient ne tend vers $\varphi$ qu'à la limite. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
L'identité $F_{n+1}^2+F_n^2 = F_{2n+1}$ se démontre par récurrence ou à partir de la formule de Binet. Test pour $n=1$ : $F_2^2+F_1^2 = 1+1 = 2 = F_3$. Pour $n=2$ : $F_3^2+F_2^2 = 4+1 = 5 = F_5$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n \ge 1$, $F_{n+1}F_{n-1}-F_n^2 = (-1)^n$. », la proposition B : « Pour tout $n \ge 0$, $F_n = \frac{\varphi^n-\psi^n}{\sqrt5}$ avec $\psi = \frac{1-\sqrt5}{2}$. » et la proposition D : « Pour tout $n \ge 0$, $F_{n+1}^2+F_n^2 = F_{2n+1}$. ».`,
    r`**Étape 1 — Utiliser somme et produit des racines.** 
Pour $r^2-r-1 = 0$, la somme des racines vaut $\varphi+\psi = -\frac{-1}{1} = 1$ et leur produit vaut $\varphi\psi = \frac{-1}{1} = -1$. La proposition A, qui annonce $-1$ pour la somme, est donc fausse ; la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.** 
Comme $\varphi$ et $\psi$ vérifient $r^2 = r+1$ :
$$\varphi^2+\psi^2 = (\varphi+1)+(\psi+1) = (\varphi+\psi)+2 = 1+2 = 3.$$
La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.** 
Pour chaque racine non nulle $r$, $r^2 = r+1$ donne en divisant par $r$ : $r = 1+\frac{1}{r}$, donc $\frac{1}{r} = r-1$. Ainsi :
$$\frac{1}{\varphi}+\frac{1}{\psi} = (\varphi-1)+(\psi-1) = \varphi+\psi-2 = 1-2 = -1.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\varphi\psi = -1$ », la proposition C : « $\varphi^2+\psi^2 = 3$ » et la proposition D : « $\frac{1}{\varphi}+\frac{1}{\psi} = -1$ ».`,
  ],
  "1re-second-degre-p10-s7": [
    r`**Étape 1 — Lire la première instruction de l'algorithme.** 
L'algorithme commence par :
« si $a = 0$ alors erreur "pas du second degre" ».
En effet, si $a = 0$, l'équation $ax^2+bx+c = 0$ n'est pas du second degré et les formules prévues divisent par $a$.

**Étape 2 — Interpréter cette instruction.** 
Lorsque $a = 0$, l'algorithme s'arrête immédiatement et signale l'erreur « pas du second degré ». Il ne calcule ni discriminant ni racine dans ce cas.

**Étape 3 — Éliminer les autres propositions.** 
A, C et D décrivent des calculs qui supposent $a \neq 0$ et ne correspondent pas au test initial. Seule la proposition B reproduit le comportement de l'algorithme.

> **Conclusion.** La bonne réponse est la proposition B : « signale l'erreur « pas du second degré ». ».`,
    r`**Étape 1 — Identifier $a$, $b$, $c$ et calculer $\Delta$.** 
Pour racines(1, -3, 2) : $a = 1 \neq 0$, $b = -3$, $c = 2$.
$$\Delta = b^2-4ac = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1.$$

**Étape 2 — Appliquer la branche $\Delta > 0$.** 
Comme $\Delta = 1 > 0$, l'algorithme retourne :
$$\left(\frac{-b-\sqrt{\Delta}}{2a}\,;\,\frac{-b+\sqrt{\Delta}}{2a}\right) = \left(\frac{3-1}{2}\,;\,\frac{3+1}{2}\right) = (1\,;\,2).$$

**Étape 3 — Conclure.** 
Les deux valeurs retournées sont $1$ et $2$. La plus grande est $2$.

> **Conclusion.** La plus grande solution retournée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier $a \neq 0$ et calculer $\Delta$.** 
Pour racines(2, -4, 2) : $a = 2 \neq 0$, $b = -4$, $c = 2$.
$$\Delta = (-4)^2 - 4 \times 2 \times 2 = 16 - 16 = 0.$$

**Étape 2 — Appliquer la branche $\Delta = 0$.** 
Lorsque $\Delta = 0$, l'algorithme retourne une seule valeur :
$$\frac{-b}{2a} = \frac{-(-4)}{2 \times 2} = \frac{4}{4} = 1.$$

**Étape 3 — Éliminer les autres propositions.** 
A est exclue car $\Delta = 0$ n'est pas strictement négatif ; B décrit le cas $\Delta > 0$ ; D est exclue car $a \neq 0$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « La valeur $1$. ».`,
    r`**Étape 1 — Vérifier $a \neq 0$ et calculer $\Delta$.** 
Pour racines(1, 2, 5) : $a = 1 \neq 0$, $b = 2$, $c = 5$.
$$\Delta = 2^2 - 4 \times 1 \times 5 = 4 - 20 = -16.$$

**Étape 2 — Appliquer la branche $\Delta < 0$.** 
Comme $\Delta = -16 < 0$, l'algorithme s'arrête et retourne le message « aucune solution réelle ». Il ne retourne aucune valeur numérique.

**Étape 3 — Conclure.** 
Le nombre de solutions réelles retournées est donc $0$. On peut vérifier directement que $x^2+2x+5 = (x+1)^2+4 > 0$ pour tout réel $x$.

> **Conclusion.** Le nombre de solutions réelles retournées est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : le premier test de l'algorithme est bien « si $a = 0$ alors erreur "pas du second degre" ». A est vraie.
- B : l'algorithme calcule $\Delta = b^2-4ac$, ce qui s'écrit aussi $b \times b - 4 \times a \times c$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Lorsque $\Delta = 0$, l'algorithme retourne une seule valeur, $\frac{-b}{2a}$ (sans parenthèses ni duplication). Il ne retourne pas deux valeurs identiques écrites séparément. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Si $\Delta < 0$, l'algorithme retourne le message « aucune solution reelle ». D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a = 0$, l'algorithme signale l'erreur « pas du second degré ». », la proposition B : « L'algorithme calcule $\Delta = b \times b - 4 \times a \times c$. » et la proposition D : « Si $\Delta < 0$, l'algorithme retourne « aucune solution réelle ». ».`,
    r`**Étape 1 — Vérifier $a \neq 0$ et calculer $\Delta$.** 
Pour racines(1, 4, 4) : $a = 1 \neq 0$, $b = 4$, $c = 4$.
$$\Delta = 4^2 - 4 \times 1 \times 4 = 16 - 16 = 0.$$

**Étape 2 — Appliquer la branche $\Delta = 0$.** 
L'algorithme retourne l'unique valeur :
$$\frac{-b}{2a} = \frac{-4}{2 \times 1} = -2.$$

**Étape 3 — Éliminer les autres propositions.** 
On vérifie que $x^2+4x+4 = (x+2)^2$, dont la racine double est bien $-2$. Les valeurs $2$, $-4$ et $0$ ne correspondent pas au calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour racines(2, 1, -6) : $a = 2 \neq 0$, $b = 1$, $c = -6$.
$$\Delta = 1^2 - 4 \times 2 \times (-6) = 1 + 48 = 49.$$

**Étape 2 — Appliquer la branche $\Delta > 0$.** 
Comme $\sqrt{\Delta} = 7$, l'algorithme retourne :
$$\frac{-1-7}{2 \times 2} = \frac{-8}{4} = -2, \qquad \frac{-1+7}{4} = \frac{6}{4} = \frac32.$$

**Étape 3 — Conclure.** 
Les deux solutions retournées sont $-2$ et $\frac32$. La plus petite est $-2$. En effet $2(-2)^2+(-2)-6 = 8-2-6 = 0$.

> **Conclusion.** La plus petite solution retournée est $\boxed{-2}$.`,
    r`**Étape 1 — Repérer le rôle de chaque paramètre.** 
L'algorithme reçoit $a$, $b$, $c$ et teste d'abord si $a = 0$. En effet, si $a = 0$, l'équation $ax^2+bx+c = 0$ devient une équation du premier degré (ou n'est pas une équation), et les formules $\frac{-b\pm\sqrt{\Delta}}{2a}$ ne peuvent pas s'appliquer.

**Étape 2 — Identifier la branche d'erreur.** 
C'est uniquement le test « si $a = 0$ » qui déclenche le message d'erreur « pas du second degre ». Les valeurs de $b$ et de $\Delta$ n'interviennent qu'ensuite.

**Étape 3 — Éliminer les autres propositions.** 
Les cas $b=0$ ou $\Delta \le 0$ conduisent à d'autres branches de l'algorithme (calcul normal, valeur unique ou message « aucune solution reelle »), pas au message d'erreur. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $a = 0$ ».`,
    r`**Étape 1 — Vérifier $a \neq 0$ et calculer $\Delta$.** 
Pour racines(1, -2, 1) : $a = 1$, $b = -2$, $c = 1$.
$$\Delta = (-2)^2 - 4 \times 1 \times 1 = 4 - 4 = 0.$$

**Étape 2 — Appliquer la branche $\Delta = 0$.** 
L'algorithme retourne la valeur unique :
$$\frac{-b}{2a} = \frac{-(-2)}{2 \times 1} = \frac{2}{2} = 1.$$

**Étape 3 — Vérifier.** 
On a $x^2-2x+1 = (x-1)^2$, donc $1$ est bien la racine double. L'algorithme retourne le nombre $1$ et non un couple de valeurs.

> **Conclusion.** La valeur numérique unique retournée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $\Delta$ et vérifier les propositions A, B et C.** 
Pour racines(1, -5, 6) : $a = 1$, $b = -5$, $c = 6$.
$$\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1.$$
La proposition A est vraie. Comme $\Delta > 0$, l'algorithme retourne deux valeurs réelles :
$$\frac{5-1}{2} = 2, \qquad \frac{5+1}{2} = 3.$$
La proposition C est vraie et la proposition B, qui annonce l'absence de solution, est fausse.

**Étape 2 — Calculer la somme des valeurs retournées.** 
$$2+3 = 5.$$
La proposition D est vraie.

**Étape 3 — Conclure.** 
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\Delta = 1$ », la proposition C : « L'algorithme retourne les deux valeurs $2$ et $3$. » et la proposition D : « La somme des valeurs retournées vaut $5$. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour racines(2, -3, -1) : $a = 2 \neq 0$, $b = -3$, $c = -1$.
$$\Delta = (-3)^2 - 4 \times 2 \times (-1) = 9 + 8 = 17.$$

**Étape 2 — Appliquer la formule des racines.** 
Comme $\Delta = 17 > 0$, l'algorithme retourne :
$$\frac{-b-\sqrt{\Delta}}{2a} \quad \text{et} \quad \frac{-b+\sqrt{\Delta}}{2a},$$
c'est-à-dire :
$$\frac{3-\sqrt{17}}{4} \quad \text{et} \quad \frac{3+\sqrt{17}}{4}.$$

**Étape 3 — Éliminer les autres propositions.** 
A oublie le facteur $2$ au dénominateur (il utilise $2a = 4$ mais écrit $2$), C utilise $-3$ au lieu de $3 = -b$ et D omet le dénominateur. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3 \pm \sqrt{17}}{4}$ ».`,
    r`**Étape 1 — Écrire la condition d'une valeur unique.** 
Pour racines(1, m, 9), on a $a = 1 \neq 0$, $b = m$, $c = 9$. L'algorithme retourne une seule valeur si et seulement si le discriminant est nul :
$$\Delta = m^2 - 4 \times 1 \times 9 = m^2 - 36.$$

**Étape 2 — Résoudre $\Delta = 0$.** 
$$m^2 - 36 = 0 \iff m = 6 \quad \text{ou} \quad m = -6.$$

**Étape 3 — Retenir la valeur positive.** 
La valeur strictement positive de $m$ est donc $m = 6$. Pour $m = 6$, le trinôme vaut $x^2+6x+9 = (x+3)^2$ et l'algorithme retourne l'unique valeur $\frac{-6}{2} = -3$.

> **Conclusion.** La valeur positive de $m$ est $\boxed{6}$.`,
    r`**Étape 1 — Analyser la structure de l'algorithme.** 
L'algorithme commence par écarter le cas $a = 0$ (erreur). Ensuite, il ne retourne deux valeurs distinctes que dans la branche « si $\Delta > 0$ », et ces valeurs sont $\frac{-b\pm\sqrt{\Delta}}{2a}$.

**Étape 2 — Traduire la condition.** 
Il faut donc à la fois $a \neq 0$ (pour que l'équation soit du second degré et que la division par $2a$ ait un sens) et $\Delta > 0$ (pour obtenir deux valeurs réelles distinctes).

**Étape 3 — Éliminer les autres propositions.** 
A oublie la condition sur $a$ ; B inclut $\Delta = 0$ qui donne une valeur unique ; D omet $a \neq 0$, cas où l'algorithme s'arrête avec une erreur. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $a \neq 0$ et $\Delta > 0$ ».`,
    r`**Étape 1 — Analyser l'algorithme racines($m$, 2, 1).** 
Ici $a = m$, $b = 2$, $c = 1$. Pour que l'algorithme retourne deux valeurs réelles distinctes, il faut $a \neq 0$, soit $m \neq 0$, puis :
$$\Delta = b^2 - 4ac = 2^2 - 4 \times m \times 1 = 4 - 4m.$$

**Étape 2 — Résoudre $\Delta > 0$.** 
$$4 - 4m > 0 \iff 1 - m > 0 \iff m < 1.$$
Avec la condition $m \neq 0$, les réels convenables sont $m \in ]-\infty\,;\,0[ \cup ]0\,;\,1[$.

**Étape 3 — Compter les entiers de $-5$ à $5$.** 
Les entiers $m \in \{-5\,;\,\ldots\,;\,5\}$ tels que $m < 1$ et $m \neq 0$ sont $-5,-4,-3,-2,-1$, soit $5$ valeurs. Pour $m=1$, $\Delta=0$ (valeur unique) et pour $m=0$, l'algorithme signale une erreur.

> **Conclusion.** Le nombre d'entiers convenables est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour racines(-2, 3, 2) : $a = -2 \neq 0$, $b = 3$, $c = 2$.
$$\Delta = 3^2 - 4 \times (-2) \times 2 = 9 + 16 = 25.$$

**Étape 2 — Appliquer la formule avec $2a = -4$.** 
Comme $\sqrt{\Delta} = 5$ :
$$\frac{-b-\sqrt{\Delta}}{2a} = \frac{-3-5}{-4} = \frac{-8}{-4} = 2,$$
$$\frac{-b+\sqrt{\Delta}}{2a} = \frac{-3+5}{-4} = \frac{2}{-4} = -\frac12.$$

**Étape 3 — Vérifier et éliminer les autres propositions.** 
Les valeurs retournées sont $-\frac12$ et $2$. On contrôle : pour $x=2$, $-2(4)+3(2)+2 = -8+6+2 = 0$ ; pour $x=-\frac12$, $-2\left(\frac14\right)+3\left(-\frac12\right)+2 = -\frac12-\frac32+2 = 0$. B, C et D ont des signes ou des valeurs erronés. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac12$ et $2$ ».`,
    r`**Étape 1 — Calculer le discriminant en fonction de $m$.** 
Pour racines(2, -2m, m+1) : $a = 2$, $b = -2m$, $c = m+1$.
$$\Delta = (-2m)^2 - 4 \times 2 \times (m+1) = 4m^2 - 8m - 8 = 4(m^2 - 2m - 2).$$
Comme $a = 2 \neq 0$, l'algorithme retourne deux valeurs distinctes si et seulement si $\Delta > 0$, soit $m^2 - 2m - 2 > 0$.

**Étape 2 — Résoudre l'inéquation en $m$.** 
Le trinôme $m^2 - 2m - 2$ a pour racines :
$$m_1 = \frac{2 - \sqrt{12}}{2} = 1 - \sqrt3 \approx -0{,}73, \qquad m_2 = 1 + \sqrt3 \approx 2{,}73.$$
Il est strictement positif à l'extérieur de $[m_1\,;\,m_2]$. Les entiers $m \in \{-5\,;\,\ldots\,;\,5\}$ convenables sont donc :
- $m < 1 - \sqrt3$ : $-5, -4, -3, -2, -1$, soit $5$ valeurs ;
- $m > 1 + \sqrt3$ : $3, 4, 5$, soit $3$ valeurs.

**Étape 3 — Conclure.** 
Le nombre total d'entiers convenables est $5 + 3 = 8$. Pour $m = -1$ par exemple, $\Delta = 4(1+2-2) = 4 > 0$ : deux valeurs distinctes. Pour $m = 2$, $\Delta = 4(4-4-2) = -8 < 0$ : aucune valeur réelle, ce qui confirme l'exclusion de $2$.

> **Conclusion.** Le nombre d'entiers convenables est $\boxed{8}$.`,
    r`**Étape 1 — Exécuter l'algorithme sans le test sur $a$.** 
Avec $a = 0$, $b = 2$, $c = 4$, l'algorithme calcule d'abord :
$$\Delta = b^2 - 4ac = 2^2 - 4 \times 0 \times 4 = 4.$$
Comme $\Delta = 4 > 0$, il entre dans la branche prévue pour ce cas et s'apprête à calculer :
$$\frac{-b - \sqrt{\Delta}}{2a} \quad \text{et} \quad \frac{-b + \sqrt{\Delta}}{2a}.$$

**Étape 2 — Repérer l'opération impossible.** 
Le dénominateur vaut $2a = 2 \times 0 = 0$. Les formules demandent donc de diviser par $0$, ce qui n'est pas défini : l'algorithme s'interrompt sur une division par zéro.

**Étape 3 — Éliminer les autres propositions.** 
A décrit la solution de l'équation du premier degré $2x+4 = 0$, mais l'algorithme ne traite pas ce cas une fois le test supprimé. B est impossible puisque le test a justement été retiré ; C ne correspond à aucun calcul. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « L'algorithme effectue une division par zéro. ».`,
    r`**Étape 1 — Calculer le discriminant.** 
Pour racines($m$, $m+1$, $1$) : $a = m$, $b = m+1$, $c = 1$. On exige d'abord $a \neq 0$, c'est-à-dire $m \neq 0$. Ensuite :
$$\Delta = (m+1)^2 - 4 \times m \times 1 = m^2 + 2m + 1 - 4m = m^2 - 2m + 1 = (m-1)^2.$$

**Étape 2 — Résoudre $a \neq 0$ et $\Delta > 0$.** 
Le carré $(m-1)^2$ est strictement positif si et seulement si $m \neq 1$. Les conditions sont donc $m \neq 0$ et $m \neq 1$.

**Étape 3 — Compter les entiers de $-10$ à $10$.** 
Il y a $21$ entiers de $-10$ à $10$. On retire $m = 0$ (erreur « pas du second degré ») et $m = 1$ (discriminant nul, une seule valeur), soit $21 - 2 = 19$ entiers convenables. Pour $m = -1$, $\Delta = (-2)^2 = 4 > 0$, donc deux valeurs distinctes ; pour $m = 1$, l'équation est $x^2+2x+1 = (x+1)^2$, une seule valeur.

> **Conclusion.** Le nombre d'entiers convenables est $\boxed{19}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : les formules des racines contiennent $\frac{-b \pm \sqrt{\Delta}}{2a}$ et la valeur unique $\frac{-b}{2a}$ ; elles divisent par $a$. Le test « si $a = 0$ » doit donc précéder tout calcul pour éviter une division par zéro. A est vraie.
- B : pour racines(1, 0, 0), $\Delta = 0^2 - 4 \times 1 \times 0 = 0$, puis l'algorithme retourne $\frac{-0}{2 \times 1} = 0$. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Pour racines(1, 0, 1), $\Delta = 0^2 - 4 \times 1 \times 1 = -4 < 0$. L'algorithme retourne alors « aucune solution réelle » et non deux valeurs complexes : il ne traite que les solutions réelles. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Pour racines(2, -4, 2), $\Delta = (-4)^2 - 4 \times 2 \times 2 = 16 - 16 = 0$. L'algorithme retourne l'unique valeur $\frac{-(-4)}{2 \times 2} = \frac44 = 1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le test « si $a = 0$ » doit être placé avant tout calcul de racine, car les formules divisent par $a$. », la proposition B : « Pour racines(1, 0, 0), l'algorithme calcule $\Delta = 0$ puis retourne $0$. » et la proposition D : « Pour racines(2, -4, 2), l'algorithme retourne une seule valeur, égale à $1$. ».`,
    r`**Étape 1 — Calculer le discriminant en fonction de $m$.** 
Pour racines(1, -2m, m^2-1) : $a = 1 \neq 0$, $b = -2m$, $c = m^2-1$.
$$\Delta = (-2m)^2 - 4 \times 1 \times (m^2-1) = 4m^2 - 4m^2 + 4 = 4.$$
Ainsi $\Delta = 4 > 0$ pour tout réel $m$ : l'algorithme retourne toujours deux valeurs distinctes.

**Étape 2 — Expliciter les valeurs retournées.** 
$$\frac{-b-\sqrt{\Delta}}{2a} = \frac{2m-2}{2} = m-1, \qquad \frac{-b+\sqrt{\Delta}}{2a} = \frac{2m+2}{2} = m+1.$$
Pour $m = 1$, ces valeurs sont $0$ et $2$ ; pour $m = 0$, elles sont $-1$ et $1$.

**Étape 3 — Vérifier les propositions et éliminer A.** 
- B : $\Delta = 4$ pour tout réel $m$. B est vraie.
- C : pour $m = 1$, les valeurs retournées sont $0$ et $2$. C est vraie.
- D : pour $m = 0$, les valeurs retournées sont $-1$ et $1$. D est vraie.
- A : pour $m = 1$, $c = 1^2-1 = 0$, mais $\Delta = 4 > 0$ : l'algorithme retourne bien deux valeurs distinctes $0$ et $2$, et non une seule. A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout réel $m$, $\Delta = 4$. », la proposition C : « Pour $m = 1$, l'algorithme retourne les deux valeurs $0$ et $2$. » et la proposition D : « Pour $m = 0$, l'algorithme retourne les deux valeurs $-1$ et $1$. ».`,
  ],
  "1re-second-degre-p11-s0": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=2x^2-8x+5$, on a $a=2$, $b=-8$ et $c=5$. L'abscisse du sommet est donnée par la formule $\alpha=-\frac{b}{2a}$.

**Étape 2 — Calculer alpha.**
On remplace : $\alpha=-\frac{-8}{2\times2}=\frac{8}{4}=2$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donne $-2$, qui est l'opposé du résultat. C et D se trompent dans la division par $2a$ ou oublient le signe. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $f(x)=x^2-6x+2$, on a $a=1$, $b=-6$ et $c=2$. L'abscisse du sommet de la parabole est $\alpha=-\frac{b}{2a}$.

**Étape 2 — Calculer alpha.**
On obtient $\alpha=-\frac{-6}{2\times1}=\frac{6}{2}=3$. L'axe de symétrie de la parabole est donc la droite d'équation $x=3$.

**Étape 3 — Vérifier.**
En écrivant $f(x)=(x-3)^2-9+2=(x-3)^2-7$, on retrouve bien $\alpha=3$ et $\beta=-7$. La valeur de $\alpha$ est donc $3$.

> **Conclusion.** On a $\alpha=\boxed{3}$.`,
    r`**Étape 1 — Calculer alpha et beta.**
Pour $f(x)=x^2-4x+3$, on a $a=1$, $b=-4$ et $c=3$. Donc $\alpha=-\frac{-4}{2}=2$ et $\beta=f(2)=4-8+3=-1$.

**Étape 2 — Écrire la forme canonique.**
La forme canonique est $a(x-\alpha)^2+\beta$, soit $1\times(x-2)^2-1=(x-2)^2-1$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A utilise $(x+2)^2$, ce qui correspond à $\alpha=-2$. B a un signe constant faux. D donnerait $\beta=-7$, valeur de $f(2)$ mal calculée. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-2)^2-1$ ».`,
    r`**Étape 1 — Identifier la forme canonique.**
On a $f(x)=x^2-4x+3=(x-2)^2-1$. Cette écriture est de la forme $a(x-\alpha)^2+\beta$ avec $a=1$, $\alpha=2$ et $\beta=-1$.

**Étape 2 — Vérifier A et B.**
Le sommet de la parabole est $S(\alpha\,;\beta)=S(2\,;-1)$ : A est vraie. L'axe de symétrie est la droite d'équation $x=\alpha=2$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
Comme $a=1>0$, la parabole est tournée vers le haut : C est vraie. Le sommet est $S(2\,;-1)$ et non $S(-2\,;-1)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le sommet de la parabole est $S(2\,;-1)$. », B : « L'axe de symétrie est la droite d'équation $x=2$. » et C : « La parabole est tournée vers le haut. ».`,
    r`**Étape 1 — Mettre sous forme canonique.**
Pour $f(x)=x^2-4x+3$, on a $\alpha=-\frac{-4}{2}=2$ et $\beta=f(2)=4-8+3=-1$. Donc $f(x)=(x-2)^2-1$.

**Étape 2 — Utiliser le signe de a.**
Ici $a=1>0$ : la parabole est tournée vers le haut et $f$ admet un minimum en $x=\alpha=2$, égal à $\beta$.

**Étape 3 — Conclure.**
Le minimum de $f$ sur $\mathbb{R}$ vaut $\beta=-1$, atteint pour $x=2$. On vérifie que $(x-2)^2\ge0$, donc $f(x)\ge-1$.

> **Conclusion.** Le minimum de $f$ est « -1 ».`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=2x^2-12x+11$, on a $a=2$, $b=-12$ et $c=11$. Donc $\alpha=-\frac{-12}{2\times2}=\frac{12}{4}=3$.

**Étape 2 — Calculer beta.**
Le minimum est $\beta=f(\alpha)=f(3)=2\times3^2-12\times3+11=18-36+11=-7$.

**Étape 3 — Vérifier avec la formule.**
Le discriminant vaut $\Delta=(-12)^2-4\times2\times11=144-88=56$, donc $\beta=-\frac{\Delta}{4a}=-\frac{56}{8}=-7$. Les deux méthodes concordent.

> **Conclusion.** La valeur de $\beta$ est $\boxed{-7}$.`,
    r`**Étape 1 — Calculer alpha et beta.**
Pour $f(x)=2x^2-12x+11$, on a $a=2$, $b=-12$, $c=11$. Ainsi $\alpha=-\frac{-12}{4}=3$ et $\beta=f(3)=18-36+11=-7$.

**Étape 2 — Écrire la forme canonique.**
La forme canonique est $a(x-\alpha)^2+\beta=2(x-3)^2-7$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A utilise $(x+3)^2$, donc $\alpha=-3$. C a le signe de $\beta$ inversé. D oublie le facteur $a=2$ devant le carré. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2(x-3)^2-7$ ».`,
    r`**Étape 1 — Calculer alpha et beta.**
Pour $f(x)=-x^2+6x-5$, on a $a=-1$, $b=6$, $c=-5$. Donc $\alpha=-\frac{6}{2\times(-1)}=3$ et $\beta=f(3)=-9+18-5=4$.

**Étape 2 — Vérifier A et B.**
La forme canonique est $-(x-3)^2+4$ : A est vraie. Le sommet est $S(\alpha\,;\beta)=S(3\,;4)$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
Comme $a=-1<0$, la parabole est tournée vers le bas : $f$ admet un maximum égal à $\beta=4$ en $x=3$. C est vraie et D est fausse, car $f$ n'a pas de minimum sur $\mathbb{R}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=-(x-3)^2+4$. », B : « Le sommet est $S(3\,;4)$. » et C : « $f$ admet un maximum égal à $4$. ».`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=-x^2+6x-5$, on a $a=-1$, $b=6$ et $c=-5$. Donc $\alpha=-\frac{6}{2\times(-1)}=3$.

**Étape 2 — Calculer beta.**
On a $\beta=f(3)=-3^2+6\times3-5=-9+18-5=4$. La forme canonique est $f(x)=-(x-3)^2+4$.

**Étape 3 — Conclure.**
Comme $a=-1<0$, la parabole est tournée vers le bas : $f$ admet un maximum égal à $\beta=4$, atteint en $x=3$. On vérifie que $-(x-3)^2\le0$, donc $f(x)\le4$.

> **Conclusion.** Le maximum de $f$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=3x^2+6x+1$, on a $a=3$, $b=6$ et $c=1$. Donc $\alpha=-\frac{6}{2\times3}=-\frac{6}{6}=-1$.

**Étape 2 — Calculer beta.**
On a $\beta=f(-1)=3\times(-1)^2+6\times(-1)+1=3-6+1=-2$. La forme canonique est $f(x)=3(x+1)^2-2$.

**Étape 3 — Conclure.**
Comme $a=3>0$, la parabole est tournée vers le haut : $f$ admet un minimum égal à $\beta=-2$, atteint en $x=-1$.

> **Conclusion.** Le minimum de $f$ est « -2 ».`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=2x^2-8x+9$, on a $a=2$, $b=-8$ et $c=9$. Donc $\alpha=-\frac{-8}{2\times2}=\frac{8}{4}=2$.

**Étape 2 — Calculer beta.**
On a $\beta=f(2)=2\times2^2-8\times2+9=8-16+9=1$. La forme canonique est $f(x)=2(x-2)^2+1$.

**Étape 3 — Conclure.**
Comme $a=2>0$, la parabole est tournée vers le haut : $f$ admet un minimum égal à $\beta=1$, atteint en $x=2$.

> **Conclusion.** Le minimum de $f$ est $\boxed{1}$.`,
    r`**Étape 1 — Calculer alpha et beta.**
Pour $f(x)=-2x^2+4x+1$, on a $a=-2$, $b=4$, $c=1$. Donc $\alpha=-\frac{4}{2\times(-2)}=1$ et $\beta=f(1)=-2+4+1=3$.

**Étape 2 — Écrire la forme canonique.**
La forme canonique est $a(x-\alpha)^2+\beta=-2(x-1)^2+3$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A utilise $(x+1)^2$, donc $\alpha=-1$. B a le signe de $\beta$ inversé. C oublie le signe négatif de $a$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-2(x-1)^2+3$ ».`,
    r`**Étape 1 — Calculer la forme canonique.**
Pour $f(x)=x^2-2x+3$, on a $\alpha=-\frac{-2}{2}=1$ et $\beta=f(1)=1-2+3=2$. Donc $f(x)=(x-1)^2+2$ : A est vraie.

**Étape 2 — Vérifier B.**
Comme $a=1>0$, $f$ admet un minimum égal à $\beta=2$, atteint en $x=\alpha=1$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
Le sommet est $S(1\,;2)$ et $a>0$ : $f$ est décroissante sur $]-\infty\,;1]$ puis croissante sur $[1\,;+\infty[$. C est vraie, et D est fausse car $f$ n'est pas croissante sur $\mathbb{R}$ tout entier.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=(x-1)^2+2$. », B : « Le minimum de $f$ est $2$, atteint en $x=1$. » et C : « $f$ est décroissante sur $]-\infty\,;1]$ et croissante sur $[1\,;+\infty[$. ».`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=\frac12x^2-3x+1$, on a $a=\frac12$, $b=-3$ et $c=1$. Donc $\alpha=-\frac{-3}{2\times\frac12}=\frac{3}{1}=3$.

**Étape 2 — Calculer beta.**
On a $\beta=f(3)=\frac12\times9-3\times3+1=4.5-9+1=-3.5$. La forme canonique est $f(x)=\frac12(x-3)^2-3.5$.

**Étape 3 — Conclure.**
Comme $a=\frac12>0$, la parabole est tournée vers le haut : $f$ admet un minimum égal à $\beta=-3.5$, atteint en $x=3$.

> **Conclusion.** Le minimum de $f$ est $\boxed{-3.5}$.`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=2x^2+4x+5$, on a $a=2$, $b=4$ et $c=5$. Donc $\alpha=-\frac{4}{2\times2}=-\frac{4}{4}=-1$.

**Étape 2 — Calculer beta.**
On a $\beta=f(-1)=2\times(-1)^2+4\times(-1)+5=2-4+5=3$. La forme canonique est $f(x)=2(x+1)^2+3$.

**Étape 3 — Conclure.**
La valeur de $\beta$ est donc $3$. On peut vérifier avec la formule $\beta=-\frac{\Delta}{4a}$ : $\Delta=16-40=-24$, donc $\beta=-\frac{-24}{8}=3$.

> **Conclusion.** La valeur de $\beta$ est « 3 ».`,
    r`**Étape 1 — Mettre f sous forme canonique.**
Pour $f(x)=x^2-4x+5$, on a $\alpha=-\frac{-4}{2}=2$ et $\beta=f(2)=4-8+5=1$. Donc $f(x)=(x-2)^2+1$.

**Étape 2 — Interpréter l'équation f(x) = m.**
L'équation $f(x)=m$ s'écrit $(x-2)^2+1=m$, soit $(x-2)^2=m-1$. Elle admet deux solutions réelles distinctes si et seulement si $m-1>0$, c'est-à-dire $m>1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donne $m<1$ : alors $m-1<0$ et il n'y a aucune solution. C donne $m\ge1$ : pour $m=1$ il n'y a qu'une solution, $x=2$. D donne $m>0$ : pour $m=0.5$ par exemple, il n'y a aucune solution. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $m>1$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $f(x)=x^2-4x+5$, on a $\alpha=-\frac{-4}{2}=2$ et $\beta=f(2)=4-8+5=1$. Donc $f(x)=(x-2)^2+1$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour tout réel $x$, $(x-2)^2\ge0$, donc $f(x)\ge1$ : B est vraie. L'équation $f(x)=1$ équivaut à $(x-2)^2=0$, soit $x=2$ : elle admet une unique solution, donc C est vraie.

**Étape 3 — Éliminer D.**
L'équation $f(x)=0$ s'écrit $(x-2)^2+1=0$, soit $(x-2)^2=-1$, ce qui est impossible dans $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=(x-2)^2+1$. », B : « Pour tout réel $x$, $f(x)\ge1$. » et C : « L'équation $f(x)=1$ admet une unique solution $x=2$. ».`,
    r`**Étape 1 — Écrire l'équation aux intersections.**
Un point d'abscisse $x$ appartient aux deux paraboles si et seulement si $x^2-4x+5=-x^2+2x+1$.

**Étape 2 — Résoudre l'équation.**
On regroupe : $2x^2-6x+4=0$, puis en divisant par $2$, $x^2-3x+2=0$. Le discriminant vaut $\Delta=9-8=1$, donc les solutions sont $x=\frac{3-1}{2}=1$ et $x=\frac{3+1}{2}=2$.

**Étape 3 — Conclure.**
Les paraboles se coupent aux points d'abscisses $1$ et $2$. La plus grande abscisse est donc $2$.

> **Conclusion.** La plus grande abscisse d'intersection est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le minimum en fonction de m.**
Pour $f(x)=x^2-4x+m$, on a $a=1$, $b=-4$. Donc $\alpha=-\frac{-4}{2}=2$ et le minimum vaut $\beta=f(2)=4-8+m=m-4$.

**Étape 2 — Imposer la condition.**
On veut que ce minimum soit égal à $3$ : $m-4=3$, donc $m=7$.

**Étape 3 — Vérifier.**
Pour $m=7$, $f(x)=x^2-4x+7=(x-2)^2+3$. Son minimum est bien $3$, atteint en $x=2$. La valeur trouvée est cohérente.

> **Conclusion.** La valeur du paramètre est $\boxed{7}$.`,
    r`**Étape 1 — Calculer alpha.**
Pour $f(x)=x^2-6x+10$, on a $a=1$, $b=-6$ et $c=10$. Donc $\alpha=-\frac{-6}{2}=3$.

**Étape 2 — Calculer beta.**
On a $\beta=f(3)=3^2-6\times3+10=9-18+10=1$. La forme canonique est $f(x)=(x-3)^2+1$.

**Étape 3 — Conclure et vérifier.**
Comme $a=1>0$, la parabole est tournée vers le haut : $f$ admet un minimum égal à $\beta=1$, atteint en $x=3$. On vérifie que $(x-3)^2\ge0$ pour tout réel $x$, donc $f(x)\ge1$, avec égalité en $x=3$.

> **Conclusion.** Le minimum de $f$ est « 1 ».`,
  ],
  "1re-second-degre-p11-s1": [
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2-5x+3=0$, on a $a=2$, $b=-5$ et $c=3$. Le discriminant est $\Delta=b^2-4ac$.

**Étape 2 — Calculer le discriminant.**
$$\Delta=(-5)^2-4\times2\times3=25-24=1.$$
C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donne $49$, qui est $7^2$ et ne correspond à aucun calcul. C donne $-1$, signe opposé. D oublie le facteur $4$ ou le produit $ac$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $x^2-7x+10=0$, on a $a=1$, $b=-7$ et $c=10$. Le discriminant vaut $\Delta=b^2-4ac$.

**Étape 2 — Calculer.**
$$\Delta=(-7)^2-4\times1\times10=49-40=9.$$
Comme $\Delta=9>0$, l'équation admet deux racines réelles distinctes.

**Étape 3 — Vérifier.**
Les racines sont $x=\frac{7-3}{2}=2$ et $x=\frac{7+3}{2}=5$. On vérifie $2^2-7\times2+10=4-14+10=0$ et $25-35+10=0$.

> **Conclusion.** Le discriminant vaut $\boxed{9}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+x+1=0$, on a $a=1$, $b=1$ et $c=1$. Donc $\Delta=1^2-4\times1\times1=1-4=-3$.

**Étape 2 — Interpréter le signe de Delta.**
Ici $\Delta=-3<0$. Or une équation du second degré n'admet aucune racine réelle lorsque $\Delta<0$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A et D supposent une racine double, ce qui correspondrait à $\Delta=0$. B suppose deux solutions distinctes, ce qui correspondrait à $\Delta>0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « aucune solution réelle ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-5x+6=0$, on a $a=1$, $b=-5$, $c=6$. Donc $\Delta=(-5)^2-4\times1\times6=25-24=1$ : A est vraie.

**Étape 2 — Résoudre et vérifier B.**
Les racines sont $x=\frac{5-1}{2}=2$ et $x=\frac{5+1}{2}=3$. Les solutions sont $2$ et $3$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme vaut $2+3=5$, ce qui confirme $-\frac{b}{a}=5$ : C est vraie. Le produit vaut $2\times3=6$, et non $-6$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=1$. », B : « Les solutions sont $2$ et $3$. » et C : « $x_1+x_2=5$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-5x+6=0$, on a $a=1$, $b=-5$ et $c=6$. Donc $\Delta=(-5)^2-4\times1\times6=25-24=1$.

**Étape 2 — Calculer les racines.**
Comme $\Delta>0$, les racines sont $x_1=\frac{5-1}{2}=2$ et $x_2=\frac{5+1}{2}=3$.

**Étape 3 — Conclure.**
Les deux solutions sont $2$ et $3$. La plus grande est donc $3$. On vérifie que $3^2-5\times3+6=9-15+6=0$.

> **Conclusion.** La plus grande racine est « 3 ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $4x^2-12x+9=0$, on a $a=4$, $b=-12$ et $c=9$. Donc $\Delta=(-12)^2-4\times4\times9=144-144=0$.

**Étape 2 — Appliquer la formule de la racine double.**
Comme $\Delta=0$, l'équation admet une racine double $x_0=-\frac{b}{2a}=\frac{12}{2\times4}=\frac{12}{8}=1.5$.

**Étape 3 — Vérifier.**
On remarque que $4x^2-12x+9=(2x-3)^2$, qui s'annule pour $x=\frac32=1.5$. Le résultat est cohérent.

> **Conclusion.** La racine double est $\boxed{1.5}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2+5x-3=0$, on a $a=2$, $b=5$ et $c=-3$. Les formules donnent $S=-\frac{b}{a}$ et $P=\frac{c}{a}$.

**Étape 2 — Calculer S et P.**
On obtient $S=-\frac{5}{2}$ et $P=\frac{-3}{2}=-\frac32$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A donne $S=\frac52$, signe opposé. C donne $P=\frac32$, signe opposé. D oublie de diviser par $a=2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $S=-\frac52$ et $P=-\frac32$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-3x-4=0$, on a $a=1$, $b=-3$, $c=-4$. Donc $\Delta=(-3)^2-4\times1\times(-4)=9+16=25$ : A est vraie.

**Étape 2 — Résoudre et vérifier B.**
Les racines sont $x=\frac{3-5}{2}=-1$ et $x=\frac{3+5}{2}=4$. Les solutions sont $-1$ et $4$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme vaut $-1+4=3$, ce qui confirme $-\frac{b}{a}=3$ : C est vraie. Le produit vaut $-1\times4=-4$, et non $4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=25$. », B : « Les solutions sont $-1$ et $4$. » et C : « $x_1+x_2=3$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-7x+3=0$, on a $a=2$, $b=-7$ et $c=3$. Donc $\Delta=(-7)^2-4\times2\times3=49-24=25$.

**Étape 2 — Calculer les racines.**
Comme $\sqrt{\Delta}=5$, les racines sont $x_1=\frac{7-5}{4}=\frac{2}{4}=0.5$ et $x_2=\frac{7+5}{4}=\frac{12}{4}=3$.

**Étape 3 — Conclure.**
Les solutions sont $0.5$ et $3$. La plus petite est donc $0.5$.

> **Conclusion.** La plus petite racine est $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-4x+4=0$, on a $a=1$, $b=-4$ et $c=4$. Donc $\Delta=(-4)^2-4\times1\times4=16-16=0$.

**Étape 2 — Interpréter.**
Comme $\Delta=0$, l'équation admet une racine double $x_0=-\frac{b}{2a}=\frac{4}{2}=2$. On peut aussi écrire $x^2-4x+4=(x-2)^2$.

**Étape 3 — Conclure.**
L'équation admet donc une seule solution réelle, $x=2$. Le nombre de solutions est $1$.

> **Conclusion.** L'équation admet « 1 » solution réelle.`,
    r`**Étape 1 — Repérer b = 2b'.**
Pour $f(x)=x^2-6x+5$, on a $a=1$, $b=-6$ et $c=5$. Comme $b=-6=2\times(-3)$, on pose $b'=-3$.

**Étape 2 — Calculer le discriminant réduit.**
La formule est $\Delta'=b'^2-ac$. Donc $\Delta'=(-3)^2-1\times5=9-5=4$.

**Étape 3 — Vérifier avec Delta.**
Le discriminant complet vaut $\Delta=(-6)^2-4\times1\times5=36-20=16$, et on a bien $\Delta=4\Delta'=4\times4=16$. Le résultat est cohérent.

> **Conclusion.** Le discriminant réduit vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-6x+4$, on a $a=2$, $b=-6$, $c=4$. Donc $\Delta=(-6)^2-4\times2\times4=36-32=4$.

**Étape 2 — Trouver les racines.**
Les racines sont $x=\frac{6-2}{4}=1$ et $x=\frac{6+2}{4}=2$. La factorisation est $a(x-x_1)(x-x_2)=2(x-1)(x-2)$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $a=2$. B utilise les racines opposées. C utilise $x+2$ au lieu de $x-2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2(x-1)(x-2)$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=3x^2-2x+1$, on a $a=3$, $b=-2$, $c=1$. Donc $\Delta=(-2)^2-4\times3\times1=4-12=-8$ : A est vraie.

**Étape 2 — Vérifier B et éliminer D.**
Comme $\Delta=-8<0$, l'équation $f(x)=0$ n'admet aucune solution réelle : B est vraie et D est fausse, car il n'y a pas de racine double.

**Étape 3 — Vérifier C.**
Comme $\Delta<0$, $f(x)$ garde le signe de $a=3$ pour tout réel $x$, donc $f(x)>0$ pour tout réel $x$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=-8$. », B : « L'équation $f(x)=0$ n'admet aucune solution réelle. » et C : « $f(x)>0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Utiliser somme et produit.**
Pour $x^2-5x+6=0$, on a $a=1$, $b=-5$, $c=6$. Donc $S=x_1+x_2=-\frac{b}{a}=5$ et $P=x_1x_2=\frac{c}{a}=6$.

**Étape 2 — Exprimer la somme des carrés.**
On sait que $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=S^2-2P$. Donc $x_1^2+x_2^2=5^2-2\times6=25-12=13$.

**Étape 3 — Vérifier.**
Les racines sont $2$ et $3$, et $2^2+3^2=4+9=13$. Le résultat est confirmé.

> **Conclusion.** On a $x_1^2+x_2^2=\boxed{13}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2+3x-2=0$, on a $a=2$, $b=3$ et $c=-2$. Le produit des racines est donné par $P=\frac{c}{a}$.

**Étape 2 — Calculer le produit.**
On obtient $P=\frac{-2}{2}=-1$. On peut vérifier que $\Delta=9+16=25>0$, donc les deux racines existent bien.

**Étape 3 — Vérifier avec les racines.**
Les racines sont $x=\frac{-3-5}{4}=-2$ et $x=\frac{-3+5}{4}=\frac12$. Leur produit vaut $(-2)\times\frac12=-1$, ce qui confirme le résultat.

> **Conclusion.** Le produit des racines est « -1 ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-2x-3$, on a $a=1$, $b=-2$, $c=-3$. Donc $\Delta=(-2)^2-4\times1\times(-3)=4+12=16$.

**Étape 2 — Trouver les racines et factoriser.**
Les racines sont $x=\frac{2-4}{2}=-1$ et $x=\frac{2+4}{2}=3$. Comme $a=1$, $f(x)=(x-3)(x+1)$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B développe $x^2+2x-3$, C développe $x^2-4x+3$, D développe $x^2+4x+3$. Aucune ne redonne $x^2-2x-3$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-3)(x+1)$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=2x^2-8x+6$, on a $a=2$, $b=-8$, $c=6$. Donc $\Delta=(-8)^2-4\times2\times6=64-48=16$ : A est vraie.

**Étape 2 — Factoriser et vérifier B.**
Les racines sont $x=\frac{8-4}{4}=1$ et $x=\frac{8+4}{4}=3$. Donc $f(x)=2(x-1)(x-3)$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
La somme des racines vaut $1+3=4$, ce qui confirme $-\frac{b}{a}=\frac{8}{2}=4$ : C est vraie. Le produit vaut $1\times3=3$, et non $6$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=16$. », B : « $f(x)=2(x-1)(x-3)$. » et C : « $x_1+x_2=4$. ».`,
    r`**Étape 1 — Écrire la condition de racine double.**
Pour $2x^2+mx+8=0$, on a $a=2$, $b=m$ et $c=8$. L'équation admet une racine double si et seulement si $\Delta=m^2-4\times2\times8=0$.

**Étape 2 — Résoudre.**
On obtient $m^2-64=0$, donc $m=8$ ou $m=-8$. Comme l'énoncé impose $m>0$, la seule valeur possible est $m=8$.

**Étape 3 — Vérifier.**
Pour $m=8$, l'équation devient $2x^2+8x+8=2(x+2)^2=0$, de racine double $x=-2$. La condition est bien remplie.

> **Conclusion.** La valeur du paramètre est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser somme et produit.**
Pour $x^2-7x+5=0$, on a $a=1$, $b=-7$, $c=5$. Donc $S=x_1+x_2=-\frac{b}{a}=7$ et $P=x_1x_2=\frac{c}{a}=5$.

**Étape 2 — Réécrire l'expression.**
On met au même dénominateur : $\frac{1}{x_1}+\frac{1}{x_2}=\frac{x_1+x_2}{x_1x_2}=\frac{S}{P}$.

**Étape 3 — Calculer.**
On obtient $\frac{7}{5}=1.4$. On vérifie que $\Delta=49-20=29>0$, donc les deux racines sont bien réelles et non nulles.

> **Conclusion.** On a $\frac{1}{x_1}+\frac{1}{x_2}=\boxed{1.4}$.`,
    r`**Étape 1 — Utiliser somme et produit.**
Pour $2x^2-6x+1=0$, on a $a=2$, $b=-6$, $c=1$. Donc $S=x_1+x_2=-\frac{b}{a}=\frac{6}{2}=3$ et $P=x_1x_2=\frac{c}{a}=\frac12$.

**Étape 2 — Exprimer la somme des carrés.**
On a $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=S^2-2P$. Donc $x_1^2+x_2^2=3^2-2\times\frac12=9-1=8$.

**Étape 3 — Vérifier l'existence des racines.**
Le discriminant vaut $\Delta=36-8=28>0$, donc les deux racines réelles existent bien et la formule s'applique.

> **Conclusion.** La valeur de $x_1^2+x_2^2$ est « 8 ».`,
  ],
  "1re-second-degre-p11-s2": [
    r`**Étape 1 — Calculer a + b + c.**
Pour $2x^2-5x+3=0$, on a $a=2$, $b=-5$ et $c=3$. Donc $a+b+c=2-5+3=0$.

**Étape 2 — Appliquer la règle des racines évidentes.**
Lorsque $a+b+c=0$, les racines sont $1$ et $\frac{c}{a}$. Ici $\frac{c}{a}=\frac32$. Les racines sont donc $1$ et $\frac32$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B utilise $-1$, qui correspond au cas $a-b+c=0$. C et D donnent un produit ou un signe faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « 1 et 3/2 ».`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $4x^2-7x+3=0$, on a $a=4$, $b=-7$ et $c=3$. Donc $a+b+c=4-7+3=0$.

**Étape 2 — Appliquer la règle.**
Comme $a+b+c=0$, les racines sont $1$ et $\frac{c}{a}=\frac34=0.75$. La racine différente de $1$ est donc $0.75$.

**Étape 3 — Vérifier.**
On a $4\times0.75^2-7\times0.75+3=4\times0.5625-5.25+3=2.25-5.25+3=0$. La racine $0.75$ convient bien.

> **Conclusion.** La racine différente de $1$ est $\boxed{0.75}$.`,
    r`**Étape 1 — Calculer a - b + c.**
Pour $x^2+3x+2=0$, on a $a=1$, $b=3$ et $c=2$. Donc $a-b+c=1-3+2=0$.

**Étape 2 — Appliquer la règle des racines évidentes.**
Lorsque $a-b+c=0$, les racines sont $-1$ et $-\frac{c}{a}$. Ici $-\frac{c}{a}=-2$. Les racines sont donc $-1$ et $-2$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A et B donnent $2$ ou $-2$ avec le mauvais signe pour l'une des racines. D donne $1$ et $2$, qui ne vérifient pas l'équation. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-1$ et $x=-2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $2x^2+x-3=0$, on a $a=2$, $b=1$, $c=-3$. Donc $a+b+c=2+1-3=0$ : A est vraie. La règle donne alors $1$ pour racine : B est vraie.

**Étape 2 — Vérifier C.**
L'autre racine vaut $\frac{c}{a}=\frac{-3}{2}=-\frac32$ : C est vraie.

**Étape 3 — Éliminer D.**
D propose $-1$ et $\frac32$, qui sont les racines du cas $a-b+c=0$ et non celles de cette équation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a+b+c=0$. », B : « $1$ est racine. » et C : « L'autre racine est $-\frac32$. ».`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $x^2-5x+4=0$, on a $a=1$, $b=-5$ et $c=4$. Donc $a+b+c=1-5+4=0$. La condition $a+b+c=0$ est bien remplie.

**Étape 2 — Appliquer la règle des racines évidentes.**
Lorsque $a+b+c=0$, le nombre $1$ est racine et l'autre racine vaut $\frac{c}{a}$. Ici $\frac{c}{a}=\frac41=4$.

**Étape 3 — Conclure et vérifier.**
La racine autre que $1$ est donc $4$. On vérifie que $4^2-5\times4+4=16-20+4=0$, et que le produit des deux racines vaut $1\times4=4=\frac{c}{a}$.

> **Conclusion.** La racine autre que $1$ est « 4 ».`,
    r`**Étape 1 — Vérifier a - b + c = 0.**
Pour $2x^2+5x+3=0$, on a $a=2$, $b=5$ et $c=3$. Donc $a-b+c=2-5+3=0$.

**Étape 2 — Appliquer la règle.**
Comme $a-b+c=0$, les racines sont $-1$ et $-\frac{c}{a}=-\frac32=-1.5$. La racine autre que $-1$ est donc $-1.5$.

**Étape 3 — Vérifier.**
On a $2\times(-1.5)^2+5\times(-1.5)+3=2\times2.25-7.5+3=4.5-7.5+3=0$. Le résultat est cohérent.

> **Conclusion.** La racine autre que $-1$ est $\boxed{-1.5}$.`,
    r`**Étape 1 — Calculer a + b + c.**
Pour $5x^2-9x+4=0$, on a $a=5$, $b=-9$ et $c=4$. Donc $a+b+c=5-9+4=0$.

**Étape 2 — Appliquer la règle.**
Les racines sont $1$ et $\frac{c}{a}=\frac45$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A inverse le quotient en $\frac54$. C utilise $-1$ au lieu de $1$. D donne une racine négative qui ne vérifie pas l'équation. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « 1 et 4/5 ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $x^2+4x+3=0$, on a $a=1$, $b=4$, $c=3$. Donc $a-b+c=1-4+3=0$ : A est vraie. La règle donne alors $-1$ pour racine : B est vraie.

**Étape 2 — Vérifier C.**
L'autre racine vaut $-\frac{c}{a}=-\frac31=-3$ : C est vraie.

**Étape 3 — Éliminer D.**
D propose $1$ et $3$, qui ne vérifient pas l'équation : $1+4+3=8\neq0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a-b+c=0$. », B : « $-1$ est racine. » et C : « L'autre racine est $-3$. ».`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $4x^2-3x-1=0$, on a $a=4$, $b=-3$ et $c=-1$. Donc $a+b+c=4-3-1=0$.

**Étape 2 — Appliquer la règle.**
Comme $a+b+c=0$, les racines sont $1$ et $\frac{c}{a}=\frac{-1}{4}=-0.25$. La racine autre que $1$ est donc $-0.25$.

**Étape 3 — Vérifier.**
On a $4\times(-0.25)^2-3\times(-0.25)-1=4\times0.0625+0.75-1=0.25+0.75-1=0$. Le résultat est cohérent.

> **Conclusion.** La racine autre que $1$ est $\boxed{-0.25}$.`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $x^2+x-2=0$, on a $a=1$, $b=1$ et $c=-2$. Donc $a+b+c=1+1-2=0$. La condition $a+b+c=0$ est bien remplie.

**Étape 2 — Appliquer la règle des racines évidentes.**
Lorsque $a+b+c=0$, le nombre $1$ est racine et l'autre racine vaut $\frac{c}{a}$. Ici $\frac{c}{a}=\frac{-2}{1}=-2$.

**Étape 3 — Conclure et vérifier.**
La racine autre que $1$ est donc $-2$. On vérifie que $(-2)^2+(-2)-2=4-2-2=0$, et que le produit des deux racines vaut $1\times(-2)=-2=\frac{c}{a}$.

> **Conclusion.** La racine autre que $1$ est « -2 ».`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $8x^2-11x+3=0$, on a $a=8$, $b=-11$ et $c=3$. Donc $a+b+c=8-11+3=0$.

**Étape 2 — Trouver les racines.**
Les racines sont $1$ et $\frac{c}{a}=\frac38=0.375$.

**Étape 3 — Calculer la somme.**
La somme des deux racines vaut $1+0.375=1.375$. On peut vérifier avec $-\frac{b}{a}=\frac{11}{8}=1.375$. Les deux calculs concordent.

> **Conclusion.** La somme des racines est $\boxed{1.375}$.`,
    r`**Étape 1 — Calculer a - b + c.**
Pour $3x^2+7x+4=0$, on a $a=3$, $b=7$ et $c=4$. Donc $a-b+c=3-7+4=0$.

**Étape 2 — Appliquer la règle.**
Les racines sont $-1$ et $-\frac{c}{a}=-\frac43$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A donne $+\frac43$, signe faux. B utilise $1$ au lieu de $-1$. C inverse le quotient en $-\frac34$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « -1 et -4/3 ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $2x^2-7x+5=0$, on a $a=2$, $b=-7$, $c=5$. Donc $a+b+c=2-7+5=0$ : A est vraie. La règle donne alors $1$ pour racine : B est vraie.

**Étape 2 — Vérifier C.**
L'autre racine vaut $\frac{c}{a}=\frac52$ : C est vraie.

**Étape 3 — Éliminer D.**
D propose $\frac25$, qui est l'inverse de $\frac52$ et ne vérifie pas l'équation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a+b+c=0$. », B : « $1$ est racine. » et C : « L'autre racine est $\frac52$. ».`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $5x^2+4x-9=0$, on a $a=5$, $b=4$ et $c=-9$. Donc $a+b+c=5+4-9=0$.

**Étape 2 — Trouver les deux racines.**
Les racines sont $1$ et $\frac{c}{a}=\frac{-9}{5}=-1.8$.

**Étape 3 — Conclure.**
Les deux racines sont $-1.8$ et $1$. La plus petite est donc $-1.8$. On vérifie que $5\times(-1.8)^2+4\times(-1.8)-9=16.2-7.2-9=0$.

> **Conclusion.** La plus petite racine est $\boxed{-1.8}$.`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $x^2-7x+6=0$, on a $a=1$, $b=-7$ et $c=6$. Donc $a+b+c=1-7+6=0$. La condition $a+b+c=0$ est bien remplie.

**Étape 2 — Appliquer la règle des racines évidentes.**
Lorsque $a+b+c=0$, le nombre $1$ est racine et l'autre racine vaut $\frac{c}{a}$. Ici $\frac{c}{a}=\frac61=6$.

**Étape 3 — Conclure et vérifier.**
La racine autre que $1$ est donc $6$. On vérifie que $6^2-7\times6+6=36-42+6=0$, et que le produit des deux racines vaut $1\times6=6=\frac{c}{a}$.

> **Conclusion.** La racine autre que $1$ est « 6 ».`,
    r`**Étape 1 — Trouver les racines.**
Pour $2x^2+3x-5=0$, on a $a=2$, $b=3$, $c=-5$. Donc $a+b+c=2+3-5=0$ : les racines sont $1$ et $\frac{c}{a}=-\frac52$.

**Étape 2 — Factoriser.**
On a $f(x)=a(x-x_1)(x-x_2)=2(x-1)\left(x+\frac52\right)=(x-1)(2x+5)$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B développe $2x^2-3x-5$, C développe $2x^2-7x+5$, D développe $2x^2+7x+5$. Aucune ne redonne $2x^2+3x-5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)(2x+5)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $3x^2+2x-5=0$, on a $a=3$, $b=2$, $c=-5$. Donc $a+b+c=3+2-5=0$ : A est vraie. La règle donne alors $1$ pour racine : B est vraie.

**Étape 2 — Vérifier C.**
L'autre racine vaut $\frac{c}{a}=-\frac53$. Donc $f(x)=3(x-1)\left(x+\frac53\right)$, ce qui donne en développant $3x^2+2x-5$ : C est vraie.

**Étape 3 — Éliminer D.**
D propose $+\frac53$, qui ne vérifie pas l'équation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a+b+c=0$. », B : « $1$ est racine. » et C : « $f(x)=3(x-1)(x+\frac53)$. ».`,
    r`**Étape 1 — Traduire la condition.**
Dire que $1$ est racine du trinôme $2x^2-5x+m$ signifie que sa valeur en $x=1$ est nulle : $2\times1^2-5\times1+m=0$.

**Étape 2 — Résoudre.**
On obtient $2-5+m=0$, soit $m-3=0$, donc $m=3$.

**Étape 3 — Vérifier.**
Pour $m=3$, le trinôme est $2x^2-5x+3$. On a $a+b+c=2-5+3=0$, donc $1$ est bien racine, et l'autre racine est $\frac32$.

> **Conclusion.** La valeur du paramètre est $\boxed{3}$.`,
    r`**Étape 1 — Traduire la condition.**
Dire que $-1$ est racine du trinôme $x^2+mx-3$ signifie que sa valeur en $x=-1$ est nulle : $(-1)^2+m\times(-1)-3=0$.

**Étape 2 — Résoudre.**
On obtient $1-m-3=0$, soit $-m-2=0$, donc $m=-2$.

**Étape 3 — Vérifier.**
Pour $m=-2$, le trinôme est $x^2-2x-3$. On a $a-b+c=1-(-2)+(-3)=0$, donc $-1$ est bien racine, et l'autre racine est $-\frac{c}{a}=3$.

> **Conclusion.** La valeur du paramètre est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier a + b + c = 0.**
Pour $4x^2-9x+5=0$, on a $a=4$, $b=-9$ et $c=5$. Donc $a+b+c=4-9+5=0$. La condition $a+b+c=0$ est bien remplie.

**Étape 2 — Trouver les deux racines.**
Lorsque $a+b+c=0$, les racines sont $1$ et $\frac{c}{a}$. Ici les racines sont donc $1$ et $\frac54$.

**Étape 3 — Calculer la somme.**
La somme vaut $1+\frac54=\frac94=2.25$. On peut vérifier avec la formule générale $-\frac{b}{a}=\frac94$. Les deux calculs concordent.

> **Conclusion.** La somme des racines est « 9/4 » (soit $2.25$).`,
  ],
  "1re-second-degre-p11-s3": [
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2+x+1$, on a $a=1$, $b=1$, $c=1$. Donc $\Delta=1^2-4\times1\times1=-3$.

**Étape 2 — Appliquer la règle du signe.**
Comme $\Delta<0$, $f(x)$ garde le signe de $a=1>0$ pour tout réel $x$. Donc $f(x)>0$ pour tout réel $x$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donnerait le signe de $a<0$. C suppose que $f(0)=0$, or $f(0)=1$. D suppose un changement de signe, impossible quand $\Delta<0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)>0$ pour tout réel $x$ ».`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=x^2-5x+6$, on a $\Delta=25-24=1$, donc les racines sont $x_1=\frac{5-1}{2}=2$ et $x_2=\frac{5+1}{2}=3$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=1>0$, $f(x)$ est du signe opposé à $a$ entre les racines : $f(x)<0$ pour $x\in]2\,;3[$.

**Étape 3 — Conclure.**
L'ensemble des solutions de $f(x)<0$ est $]2\,;3[$. Sa borne supérieure, ouverte, est donc $3$.

> **Conclusion.** La borne supérieure est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les racines.**
Pour $x^2-5x+6$, on a $\Delta=25-24=1$, donc les racines sont $2$ et $3$. Comme $a=1>0$, le trinôme est négatif entre ses racines.

**Étape 2 — Conclure sur l'ensemble.**
L'inéquation $x^2-5x+6<0$ équivaut à $x\in]2\,;3[$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A correspond à $x^2-5x+6>0$. C et D incluent les racines $2$ et $3$, pour lesquelles le trinôme vaut $0$ et non un nombre strictement négatif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]2;3[$ ».`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=-x^2+4x-3$, on a $\Delta=16-12=4$, donc les racines sont $x=\frac{-4-2}{-2}=3$ et $x=\frac{-4+2}{-2}=1$.

**Étape 2 — Vérifier A et B.**
Comme $a=-1<0$, $f(x)$ est du signe opposé à $a$ entre les racines, donc $f(x)>0$ sur $]1\,;3[$ : A est vraie. À l'extérieur, $f(x)<0$ sur $]-\infty\,;1[\cup]3\,;+\infty[$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
$f(x)=0$ pour $x=1$ ou $x=3$ : C est vraie. D contredit B, car $f$ est négative à l'extérieur des racines. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)>0$ sur $]1\,;3[$ », B : « $f(x)<0$ sur $]-\infty\,;1[\cup]3\,;+\infty[$ » et C : « $f(x)=0$ pour $x=1$ ou $x=3$ ».`,
    r`**Étape 1 — Factoriser.**
On a $x^2-4=(x-2)(x+2)$. Les racines sont donc $-2$ et $2$, et $a=1>0$. On peut aussi calculer $\Delta=0^2-4\times1\times(-4)=16$, ce qui redonne les racines $\pm2$.

**Étape 2 — Appliquer la règle du signe.**
Le trinôme est négatif entre ses racines et positif à l'extérieur. Donc $x^2-4\le0$ équivaut à $x\in[-2\,;2]$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $[-2\,;2]$. Le plus grand réel solution est donc $2$.

> **Conclusion.** Le plus grand réel solution est « 2 ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-4x+4$, on a $\Delta=(-4)^2-4\times1\times4=16-16=0$. Il y a une racine double $x_0=-\frac{b}{2a}=2$.

**Étape 2 — Appliquer la règle du signe.**
Comme $\Delta=0$ et $a=1>0$, $f(x)>0$ pour tout $x\neq2$ et $f(2)=0$. On peut aussi écrire $f(x)=(x-2)^2$.

**Étape 3 — Résoudre l'inéquation.**
L'inéquation $(x-2)^2\le0$ n'est vérifiée que pour $x=2$. L'unique solution est donc $2$.

> **Conclusion.** L'unique solution est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe du quotient.**
Le numérateur $x-1$ s'annule en $1$ et le dénominateur $x+2$ s'annule en $-2$, valeur interdite. Le quotient est positif à l'extérieur des racines, c'est-à-dire sur $]-\infty\,;-2[$ et sur $[1\,;+\infty[$.

**Étape 2 — Conclure sur l'ensemble.**
L'ensemble des solutions de $\frac{x-1}{x+2}\ge0$ est $]-\infty\,;-2[\cup[1\,;+\infty[$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A et D donnent des intervalles bornés, alors que le quotient est positif pour $x$ très grand ou très petit. B inclut $-2$, valeur interdite. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty;-2[\cup[1;+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Dans $\frac{x-1}{x+2}\ge0$, le dénominateur s'annule en $x=-2$ : cette valeur est interdite, donc A est vraie. Dans le tableau de signes, on place une double barre à la valeur interdite $x=-2$ : B est vraie.

**Étape 2 — Vérifier C.**
Le quotient est positif pour $x<-2$ ou $x\ge1$. L'ensemble des solutions est $]-\infty\,;-2[\cup[1\,;+\infty[$ : C est vraie.

**Étape 3 — Éliminer D.**
En $x=1$, le numérateur vaut $0$ et le quotient vaut $0$, qui vérifie l'inégalité large $\ge0$. Le crochet en $1$ est donc fermé, et D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur $-2$ est interdite. », B : « Le tableau de signes comporte une double barre en $x=-2$. » et C : « L'ensemble des solutions est $]-\infty\,;-2[\cup[1\,;+\infty[$. ».`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=-x^2+2x+3$, on a $\Delta=2^2-4\times(-1)\times3=4+12=16$. Les racines sont $x=\frac{-2-4}{-2}=3$ et $x=\frac{-2+4}{-2}=-1$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=-1<0$, $f(x)$ est positif entre les racines : $f(x)>0$ pour $x\in]-1\,;3[$.

**Étape 3 — Conclure.**
Les entiers solutions sont $0$, $1$ et $2$. Le plus grand est donc $2$.

> **Conclusion.** Le plus grand entier solution est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On a $x^2+2x+1=(x+1)^2$. Le discriminant vaut $\Delta=4-4=0$ et la racine double est $x_0=-1$.

**Étape 2 — Appliquer la règle du signe.**
Comme $\Delta=0$ et $a=1>0$, $f(x)>0$ pour tout $x\neq-1$ et $f(-1)=0$.

**Étape 3 — Résoudre l'inéquation.**
L'inéquation $(x+1)^2\le0$ n'est vérifiée que pour $x=-1$. L'unique solution est donc $-1$.

> **Conclusion.** L'unique solution est « -1 ».`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=2x^2-3x-2$, on a $\Delta=(-3)^2-4\times2\times(-2)=9+16=25$. Les racines sont $x=\frac{3-5}{4}=-0.5$ et $x=\frac{3+5}{4}=2$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=2>0$, $f(x)\le0$ pour $x\in[-0.5\,;2]$. L'ensemble des solutions est donc l'intervalle $[a\,;b]$ avec $a=-0.5$ et $b=2$.

**Étape 3 — Calculer la somme.**
On a $a+b=-0.5+2=1.5$. On peut vérifier que la somme des deux racines vaut $-\frac{-3}{2}=\frac32=1.5$. Les deux calculs concordent.

> **Conclusion.** On a $a+b=\boxed{1.5}$.`,
    r`**Étape 1 — Déterminer les valeurs critiques.**
Le numérateur $x+3$ s'annule en $-3$ et le dénominateur $2-x$ s'annule en $2$, valeur interdite. On étudie le signe du quotient sur $]-\infty\,;-3]$, $[-3\,;2[$ et $]2\,;+\infty[$.

**Étape 2 — Dresser le signe.**
Pour $x<-3$, le numérateur est négatif et le dénominateur positif : le quotient est négatif. Pour $-3<x<2$, il est positif. Pour $x>2$, il est négatif. L'ensemble des solutions de $\frac{x+3}{2-x}\le0$ est $]-\infty\,;-3]\cup]2\,;+\infty[$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A et C donnent des intervalles bornés. B oublie que $-3$ est solution, car le quotient y vaut $0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty;-3]\cup]2;+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Dans $\frac{x+3}{2-x}\le0$, le dénominateur s'annule en $x=2$ : cette valeur est interdite, donc A est vraie. Le numérateur s'annule en $x=-3$, donc le quotient s'annule en $-3$ : B est vraie.

**Étape 2 — Vérifier C.**
Le quotient est négatif pour $x\le-3$ ou $x>2$. L'ensemble des solutions est $]-\infty\,;-3]\cup]2\,;+\infty[$ : C est vraie.

**Étape 3 — Éliminer D.**
La valeur $x=2$ annule le dénominateur : elle est interdite et ne peut pas être solution. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur $2$ est interdite. », B : « Le signe du quotient s'annule en $x=-3$. » et C : « L'ensemble des solutions est $]-\infty\,;-3]\cup]2\,;+\infty[$. ».`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=x^2-3x+2$, on a $\Delta=9-8=1$. Les racines sont $x=\frac{3-1}{2}=1$ et $x=\frac{3+1}{2}=2$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=1>0$, $f(x)\ge0$ pour $x\in]-\infty\,;1]\cup[2\,;+\infty[$. On a donc $a=1$ et $b=2$.

**Étape 3 — Calculer la somme.**
On obtient $a+b=1+2=3$. On peut vérifier que la somme des racines vaut $-\frac{-3}{1}=3$.

> **Conclusion.** On a $a+b=\boxed{3}$.`,
    r`**Étape 1 — Calculer les racines.**
Pour $f(x)=-x^2+4x-3$, on a $\Delta=16-12=4$. Les racines sont $x=\frac{-4-2}{-2}=3$ et $x=\frac{-4+2}{-2}=1$.

**Étape 2 — Appliquer la règle du signe.**
Comme $a=-1<0$, $f(x)\ge0$ entre les racines : l'ensemble des solutions est $[1\,;3]$.

**Étape 3 — Conclure.**
Le plus grand réel solution est donc $3$. On vérifie que $f(3)=-9+12-3=0$.

> **Conclusion.** Le plus grand réel solution est « 3 ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $f(x)=x^2-2x+2$, on a $a=1$, $b=-2$, $c=2$. Donc $\Delta=(-2)^2-4\times1\times2=4-8=-4$.

**Étape 2 — Appliquer la règle du signe.**
Comme $\Delta<0$, $f(x)$ garde le signe de $a=1>0$ pour tout réel $x$. Donc $f(x)>0$ pour tout réel $x$, et l'ensemble des solutions est $\mathbb{R}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donnerait l'ensemble vide, ce qui correspondrait à $f(x)<0$ partout. C et D excluent des valeurs alors que $f$ ne s'annule jamais. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $f(x)=x^2-2x+2$, on a $\Delta=(-2)^2-4\times1\times2=4-8=-4$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Comme $\Delta<0$ et $a=1>0$, $f(x)>0$ pour tout réel $x$ : B est vraie. On vérifie aussi $f(x)=(x-1)^2+1$, qui redonne bien $x^2-2x+2$ : C est vraie.

**Étape 3 — Éliminer D.**
L'équation $f(x)=0$ s'écrit $(x-1)^2+1=0$, soit $(x-1)^2=-1$, impossible dans $\mathbb{R}$. $f$ ne s'annule pas en $x=1$, car $f(1)=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=-4$. », B : « $f(x)>0$ pour tout réel $x$. » et C : « $f(x)=(x-1)^2+1$. ».`,
    r`**Étape 1 — Se ramener à une comparaison à zéro.**
L'inéquation $x^2-2x+2\le5$ équivaut à $x^2-2x-3\le0$.

**Étape 2 — Résoudre.**
Pour $x^2-2x-3$, on a $\Delta=4+12=16$, donc les racines sont $x=\frac{2-4}{2}=-1$ et $x=\frac{2+4}{2}=3$. Comme $a=1>0$, le trinôme est négatif entre les racines : l'ensemble des solutions est $[-1\,;3]$.

**Étape 3 — Conclure.**
Les entiers solutions sont $-1$, $0$, $1$, $2$ et $3$. Le plus grand est donc $3$.

> **Conclusion.** Le plus grand entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le signe du quotient.**
Le numérateur $x^2-4=(x-2)(x+2)$ s'annule en $-2$ et $2$. Le dénominateur $x-1$ s'annule en $1$, valeur interdite. On étudie le signe sur $]-\infty\,;-2]$, $[-2\,;1[$, $]1\,;2]$ et $[2\,;+\infty[$.

**Étape 2 — Dresser le signe.**
Le quotient est positif pour $x\le-2$ ou $x\ge2$, et négatif sinon. L'ensemble des solutions de $\frac{x^2-4}{x-1}\ge0$ est $]-\infty\,;-2]\cup[2\,;+\infty[$.

**Étape 3 — Conclure.**
Les entiers solutions sont tous les entiers inférieurs ou égaux à $-2$, et tous ceux supérieurs ou égaux à $2$. Le plus petit est donc $-2$.

> **Conclusion.** Le plus petit entier solution est $\boxed{-2}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On a $-x^2+6x-9=-(x^2-6x+9)=-(x-3)^2$. Le discriminant vaut $\Delta=36-36=0$ et la racine double est $x_0=3$.

**Étape 2 — Appliquer la règle du signe.**
Comme $\Delta=0$ et $a=-1<0$, $f(x)<0$ pour tout $x\neq3$ et $f(3)=0$.

**Étape 3 — Résoudre l'inéquation.**
L'inéquation $-(x-3)^2\ge0$ n'est vérifiée que pour $x=3$. L'unique solution est donc $3$.

> **Conclusion.** L'unique solution est « 3 ».`,
  ],
  "1re-second-degre-p11-s4": [
    r`**Étape 1 — Repérer le coefficient de x^2.**
Dans l'équation $(m-1)x^2+3x-2=0$, le coefficient de $x^2$ est $m-1$. Il dépend du paramètre $m$.

**Étape 2 — Identifier le cas à séparer.**
L'équation n'est du second degré que si $m-1\neq0$, c'est-à-dire $m\neq1$. Il faut donc étudier à part le cas $m=1$, où l'équation devient $3x-2=0$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B, C et D correspondent à des valeurs de $m$ pour lesquelles $m-1\neq0$ : l'équation reste du second degré. Seule la valeur $m=1$ annule le coefficient de $x^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $m=1$ ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=7$ et pour produit $P=12$. Ils sont donc racines de $t^2-St+P=0$, soit $t^2-7t+12=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-7)^2-4\times1\times12=49-48=1$. Les racines sont $t=\frac{7-1}{2}=3$ et $t=\frac{7+1}{2}=4$.

**Étape 3 — Conclure.**
Les deux valeurs sont $3$ et $4$. La plus grande est donc $4$.

> **Conclusion.** La plus grande valeur est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la condition d'existence.**
Le système $x+y=S$, $xy=P$ admet des solutions réelles si et seulement si $S^2-4P\ge0$.

**Étape 2 — Tester les propositions.**
A : $S^2-4P=9-16=-7<0$, aucune solution. B : $S^2-4P=16-16=0\ge0$, solutions réelles (racine double $t=2$). C : $S^2-4P=4-20=-16<0$. D : $S^2-4P=1-8=-7<0$. Seule B convient.

**Étape 3 — Vérifier B.**
Pour $S=4$ et $P=4$, l'équation est $t^2-4t+4=(t-2)^2=0$, de racine double $2$. Le couple $(2\,;2)$ est bien solution.

> **Conclusion.** La bonne réponse est la proposition B : « $S=4$, $P=4$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $m=2$, le coefficient de $x^2$ s'annule : l'équation devient $5x-1=0$ : A est vraie. Sa solution est $x=\frac15$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $m\neq2$, le coefficient $m-2$ est non nul : l'équation est bien du second degré : C est vraie.

**Étape 3 — Éliminer D.**
Pour $m=2$, l'équation $5x-1=0$ est du premier degré et admet une seule solution, $x=\frac15$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m=2$, l'équation devient $5x-1=0$. », B : « Si $m=2$, la solution est $x=\frac15$. » et C : « Si $m\neq2$, c'est une équation du second degré. ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2$, avec $X\ge0$. L'équation $x^4-5x^2+4=0$ devient $X^2-5X+4=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=25-16=9$, donc les racines sont $X=\frac{5-3}{2}=1$ et $X=\frac{5+3}{2}=4$. Les deux sont positives.

**Étape 3 — Conclure.**
Les valeurs possibles de $X$ sont $1$ et $4$. La plus grande valeur de $X$ est donc $4$.

> **Conclusion.** La plus grande valeur de $X$ est « 4 ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=9$ et pour produit $P=20$. Ils sont racines de $t^2-9t+20=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-9)^2-4\times1\times20=81-80=1$. Les racines sont $t=\frac{9-1}{2}=4$ et $t=\frac{9+1}{2}=5$.

**Étape 3 — Conclure.**
Les deux valeurs sont $4$ et $5$. La plus grande est donc $5$.

> **Conclusion.** La plus grande valeur est $\boxed{5}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-13x^2+36=0$ devient $X^2-13X+36=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=169-144=25$, donc les racines sont $X=\frac{13-5}{2}=4$ et $X=\frac{13+5}{2}=9$, toutes deux positives.

**Étape 3 — Revenir à x et choisir.**
$X=4$ donne $x=\pm2$ et $X=9$ donne $x=\pm3$. L'ensemble des solutions est $\{-3\,;-2\,;2\,;3\}$, ce qui correspond à la proposition B. A et C oublient des solutions, D utilise les valeurs de $X$ au lieu de $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-3;-2;2;3\}$ ».`,
    r`**Étape 1 — Vérifier A.**
Les réels $x$ et $y$ ont pour somme $6$ et pour produit $8$ : ils sont racines de $t^2-6t+8=0$ : A est vraie.

**Étape 2 — Vérifier B.**
On calcule $S^2-4P=6^2-4\times8=36-32=4\ge0$ : le système admet bien des solutions réelles : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
L'équation $t^2-6t+8=0$ a pour racines $t=2$ et $t=4$. Les couples solutions sont donc $(2\,;4)$ et $(4\,;2)$ : C est vraie, et D est fausse puisque des solutions existent.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x$ et $y$ sont racines de $t^2-6t+8=0$. », B : « $S^2-4P=4\ge0$, donc le système admet des solutions réelles. » et C : « Les solutions sont les couples $(2\,;4)$ et $(4\,;2)$. ».`,
    r`**Étape 1 — Traduire la condition.**
Dire que $x=1$ est solution de $(m+2)x^2-3x+1=0$ signifie que l'égalité est vraie pour $x=1$ : $(m+2)\times1^2-3\times1+1=0$.

**Étape 2 — Résoudre.**
On obtient $m+2-3+1=0$, soit $m=0$.

**Étape 3 — Vérifier.**
Pour $m=0$, l'équation devient $2x^2-3x+1=0$. On vérifie que $2-3+1=0$, donc $1$ est bien solution. L'autre solution est $\frac12$.

> **Conclusion.** La valeur du paramètre est $\boxed{0}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-6x^2+8=0$ devient $X^2-6X+8=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=36-32=4$, donc les racines sont $X=\frac{6-2}{2}=2$ et $X=\frac{6+2}{2}=4$, toutes deux positives.

**Étape 3 — Revenir à x et compter.**
$X=2$ donne $x=\pm\sqrt2$ et $X=4$ donne $x=\pm2$. Il y a donc $4$ solutions réelles distinctes.

> **Conclusion.** L'équation admet « 4 » solutions réelles.`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
On a $(x-y)^2=(x+y)^2-4xy$. Cette identité vient de $(x+y)^2=x^2+2xy+y^2$ et $(x-y)^2=x^2-2xy+y^2$. En remplaçant par $x+y=10$ et $xy=21$, on obtient $(x-y)^2=10^2-4\times21$.

**Étape 2 — Calculer.**
Ainsi $(x-y)^2=100-84=16$.

**Étape 3 — Vérifier.**
Les réels $x$ et $y$ sont racines de $t^2-10t+21=0$, de racines $3$ et $7$. Alors $(x-y)^2=(7-3)^2=16$ ou $(3-7)^2=16$. Le résultat est cohérent.

> **Conclusion.** On a $(x-y)^2=\boxed{16}$.`,
    r`**Étape 1 — Séparer le cas m = 1.**
Si $m=1$, le coefficient de $x^2$ s'annule : l'équation devient $2x+1=0$, de solution $x=-\frac12$. Il y a une unique solution.

**Étape 2 — Étudier le cas m différent de 1.**
Si $m\neq1$, l'équation est du second degré. Elle admet une unique solution si et seulement si son discriminant est nul : $\Delta=2^2-4(m-1)\times1=4-4m+4=8-4m=0$, donc $m=2$.

**Étape 3 — Conclure et éliminer.**
L'équation admet une unique solution pour $m=1$ ou $m=2$. C'est la proposition C. A et B oublient l'un des deux cas, D donne des valeurs fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $m=1$ ou $m=2$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $m=1$, l'équation devient $2x+1=0$, de solution $x=-\frac12$ : A est vraie.

**Étape 2 — Vérifier B.**
Si $m\neq1$, on a $a=m-1$, $b=2$, $c=1$. Donc $\Delta=2^2-4(m-1)\times1=4-4m+4=8-4m$ : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
Pour $m=2$, $\Delta=0$ et l'équation devient $x^2+2x+1=(x+1)^2=0$, de racine double $x=-1$ : C est vraie. Pour $m=1$, l'équation est du premier degré et n'admet qu'une solution : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m=1$, l'équation admet une unique solution $x=-\frac12$. », B : « Si $m\neq1$, le discriminant vaut $\Delta=4-4(m-1)=8-4m$. » et C : « Pour $m=2$, l'équation admet une racine double $x=-1$. ».`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
On a $x^2+y^2=(x+y)^2-2xy$. Cette identité vient du développement $(x+y)^2=x^2+2xy+y^2$. En remplaçant par $x+y=8$ et $xy=15$, on obtient $x^2+y^2=8^2-2\times15$.

**Étape 2 — Calculer.**
Ainsi $x^2+y^2=64-30=34$.

**Étape 3 — Vérifier.**
Les réels $x$ et $y$ sont racines de $t^2-8t+15=0$, de racines $3$ et $5$. Alors $3^2+5^2=9+25=34$. Le résultat est cohérent.

> **Conclusion.** On a $x^2+y^2=\boxed{34}$.`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-5x^2+6=0$ devient $X^2-5X+6=0$.

**Étape 2 — Résoudre en X.**
Le discriminant vaut $\Delta=25-24=1$, donc les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$, toutes deux positives.

**Étape 3 — Revenir à x et calculer la somme.**
$X=2$ donne $x=\pm\sqrt2$ et $X=3$ donne $x=\pm\sqrt3$. La somme des quatre solutions vaut $-\sqrt3-\sqrt2+\sqrt2+\sqrt3=0$.

> **Conclusion.** La somme des solutions réelles est « 0 ».`,
    r`**Étape 1 — Poser X = x^2.**
On pose $X=x^2\ge0$. L'équation $x^4-(m+1)x^2+4=0$ devient $X^2-(m+1)X+4=0$. Le produit des racines en $X$ vaut $4>0$ : les racines sont de même signe.

**Étape 2 — Analyser le nombre de solutions en x.**
Pour obtenir exactement deux solutions réelles distinctes en $x$, l'équation en $X$ doit avoir une racine double strictement positive. Son discriminant doit donc être nul : $\Delta=(m+1)^2-16=0$, soit $m+1=4$ ou $m+1=-4$.

**Étape 3 — Conclure et éliminer.**
Si $m+1=4$, alors $m=3$ et $X=2>0$, d'où $x=\pm\sqrt2$ : deux solutions. Si $m+1=-4$, alors $m=-5$ et $X=-2<0$, racine rejetée : aucune solution. Seule la valeur $m=3$ convient, ce qui correspond à la proposition D. A donne quatre solutions, B aussi, C inclut une valeur fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $m=3$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $m=3$, l'équation devient $x^4-4x^2+4=0$. En posant $X=x^2$, on obtient $X^2-4X+4=0$ : A est vraie.

**Étape 2 — Vérifier B.**
On a $X^2-4X+4=(X-2)^2=0$, donc $X=2$ est racine double : B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
$X=2$ donne $x^2=2$, soit $x=-\sqrt2$ ou $x=\sqrt2$ : C est vraie. Il n'y a que deux solutions réelles, et non quatre : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $X=x^2$, on obtient $X^2-4X+4=0$. », B : « $X=2$ est racine double. » et C : « Les solutions réelles sont $x=-\sqrt2$ et $x=\sqrt2$. ».`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=5$ et pour produit $P=m$. Ils sont racines de $t^2-5t+m=0$.

**Étape 2 — Condition d'unicité du couple.**
Le système admet un unique couple ordonné solution si et seulement si l'équation admet une racine double, c'est-à-dire si $\Delta=(-5)^2-4\times1\times m=25-4m=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $m=\frac{25}{4}=6.25$. Pour cette valeur, l'équation est $t^2-5t+6.25=(t-2.5)^2=0$, de racine double $2.5$ : le seul couple solution est $(2.5\,;2.5)$.

> **Conclusion.** La valeur du paramètre est $\boxed{6.25}$.`,
    r`**Étape 1 — Séparer le cas m = 2.**
Si $m=2$, l'équation devient $4x+2=0$, de solution unique $x=-\frac12$ : ce n'est pas une racine double.

**Étape 2 — Étudier le cas m différent de 2.**
Si $m\neq2$, l'équation est du second degré et admet une racine double si et seulement si $\Delta=4^2-4(m-2)\times2=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $16-8m+16=0$, soit $32=8m$, donc $m=4$. Pour $m=4$, l'équation est $2x^2+4x+2=2(x+1)^2=0$, de racine double $x=-1$. La valeur $m=4$ convient.

> **Conclusion.** La valeur du paramètre est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'équation associée.**
Les réels $x$ et $y$ ont pour somme $S=3$ et pour produit $P=-10$. Ils sont racines de $t^2-3t-10=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-3)^2-4\times1\times(-10)=9+40=49$. Les racines sont $t=\frac{3-7}{2}=-2$ et $t=\frac{3+7}{2}=5$.

**Étape 3 — Conclure.**
Les deux valeurs sont $-2$ et $5$. La plus grande est donc $5$.

> **Conclusion.** La plus grande valeur est « 5 ».`,
  ],
  "1re-second-degre-p11-s5": [
    r`**Étape 1 — Développer et reconnaître la forme canonique.**
Pour $A(x)=x(10-x)$, on développe : $A(x)=10x-x^2=-x^2+10x$. On reconnaît le début de $25-(x-5)^2=25-(x^2-10x+25)=10x-x^2$.

**Étape 2 — Majorer A(x).**
Ainsi $A(x)=25-(x-5)^2$. Comme $(x-5)^2\ge0$, on a $A(x)\le25$, avec égalité lorsque $x=5$. Le maximum est donc $25$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B donne $5$, qui est la valeur de $x$ réalisant le maximum, pas le maximum. C donne $10$, valeur de $A(0)$ ou $A(10)$. D donne $50$, impossible car $A(x)\le25$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $25$ ».`,
    r`**Étape 1 — Mettre sous forme canonique.**
Pour $A(x)=x(10-x)$, on développe : $A(x)=10x-x^2=25-(x-5)^2$.

**Étape 2 — Identifier le sommet.**
Comme $(x-5)^2\ge0$, on a $A(x)\le25$, avec égalité si et seulement si $x-5=0$, soit $x=5$.

**Étape 3 — Vérifier.**
On calcule $A(5)=5(10-5)=25$. Pour $x=4$, $A(4)=4\times6=24<25$; pour $x=6$, $A(6)=6\times4=24<25$. Le maximum est bien atteint en $x=5$.

> **Conclusion.** La valeur de $x$ qui maximise $A(x)$ est $\boxed{5}$.`,
    r`**Étape 1 — Étudier la différence avec 2.**
Pour $x>0$, on a $f(x)-2=x+\frac1x-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x}$.

**Étape 2 — Utiliser le signe.**
Comme $(x-1)^2\ge0$ et $x>0$, on a $f(x)-2\ge0$, soit $f(x)\ge2$. L'égalité a lieu pour $x=1$. Le minimum est donc $2$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A propose $1$, or $f(1)=2$. C propose $0$, impossible car $x>0$ et $\frac1x>0$. D propose $4$, valeur supérieure au minimum et non atteinte comme minimum. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
On a $f(x)-2=\frac{(x-1)^2}{x}$. Pour $x>0$, cette quantité est positive ou nulle, donc $f(x)\ge2$ : A est vraie. L'égalité correspond à $(x-1)^2=0$, soit $x=1$ : B est vraie.

**Étape 2 — Vérifier C.**
On calcule $f(2)=2+\frac12=\frac52$ : C est vraie.

**Étape 3 — Éliminer D.**
Puisque $f(x)\ge2$ et $f(1)=2$, la fonction admet un minimum égal à $2$ sur $]0\,;+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)\ge2$ pour tout $x>0$. », B : « L'égalité $f(x)=2$ est atteinte pour $x=1$. » et C : « $f(2)=\frac52$. ».`,
    r`**Étape 1 — Transformer l'équation.**
Pour $x>0$, l'équation $x+\frac1x=2$ équivaut à $x^2+1=2x$, soit $x^2-2x+1=0$. En effet, comme $x>0$, on multiplie les deux membres par $x$ sans changer le sens de l'égalité.

**Étape 2 — Factoriser.**
On reconnaît $x^2-2x+1=(x-1)^2$. On obtient donc $(x-1)^2=0$. Le carré d'un réel est nul si et seulement si ce réel est nul, donc $x=1$.

**Étape 3 — Vérifier.**
Pour $x=1$, $1+\frac11=2$. De plus, $f(x)-2=\frac{(x-1)^2}{x}\ge0$ montre que $2$ est bien le minimum, atteint uniquement en $x=1$.

> **Conclusion.** L'égalité est atteinte pour « 1 ».`,
    r`**Étape 1 — Remplacer x par 3.**
Pour $A(x)=x(10-x)$, on remplace $x$ par $3$ dans l'expression : $A(3)=3(10-3)$.

**Étape 2 — Calculer.**
On calcule d'abord la parenthèse : $10-3=7$. Puis on multiplie : $A(3)=3\times7=21$.

**Étape 3 — Vérifier avec la forme développée et la forme canonique.**
La forme développée donne $A(x)=10x-x^2$, donc $A(3)=10\times3-3^2=30-9=21$. La forme canonique donne $A(x)=25-(x-5)^2$, donc $A(3)=25-(3-5)^2=25-4=21$. Les trois calculs concordent.

> **Conclusion.** On a $A(3)=\boxed{21}$.`,
    r`**Étape 1 — Mettre sous forme canonique.**
Pour $A(x)=x(8-2x)$, on développe : $A(x)=8x-2x^2=-2(x^2-4x)=-2[(x-2)^2-4]=-2(x-2)^2+8$.

**Étape 2 — Identifier le maximum.**
Comme $-2(x-2)^2\le0$, on a $A(x)\le8$, avec égalité pour $x=2$. L'aire maximale est $8$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A donne $4$, valeur de $x$ et non aire maximale. B donne $16$, qui serait $L^2/4$ et non $L^2/8$. D donne $32$, supérieur au maximum. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Vérifier A.**
On développe $-2(x-2)^2+8=-2(x^2-4x+4)+8=-2x^2+8x$, ce qui est bien $x(8-2x)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Comme $-2(x-2)^2\le0$, on a $A(x)\le8$, avec égalité si $x=2$. Le maximum vaut $8$ et est atteint en $x=2$ : B et C sont vraies.

**Étape 3 — Éliminer D.**
La fonction admet un maximum, pas un minimum égal à $8$ : pour $x=0$, $A(0)=0<8$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $A(x)=-2(x-2)^2+8$. », B : « Le maximum de $A(x)$ est $8$. » et C : « Le maximum est atteint pour $x=2$. ».`,
    r`**Étape 1 — Remplacer x par 1.**
Pour $A(x)=x(8-2x)$, on remplace $x$ par $1$ dans l'expression : $A(1)=1\times(8-2\times1)$.

**Étape 2 — Calculer.**
On calcule d'abord le produit $2\times1=2$, puis la parenthèse $8-2=6$. Enfin $A(1)=1\times6=6$.

**Étape 3 — Vérifier avec la forme développée et la forme canonique.**
La forme développée donne $A(x)=8x-2x^2$, donc $A(1)=8\times1-2\times1^2=8-2=6$. La forme canonique donne $A(x)=-2(x-2)^2+8$, donc $A(1)=-2(1-2)^2+8=-2+8=6$. Les trois calculs concordent.

> **Conclusion.** On a $A(1)=\boxed{6}$.`,
    r`**Étape 1 — Établir l'inégalité.**
Pour $x>0$, on a $x+\frac1x-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x}$. Le numérateur est un carré, donc positif ou nul, et le dénominateur $x$ est strictement positif. Ainsi $x+\frac1x-2\ge0$.

**Étape 2 — Conclure.**
Donc $x+\frac1x\ge2$, avec égalité pour $x=1$. La valeur $2$ est atteinte et aucune valeur plus petite n'est possible : la valeur minimale est $2$.

**Étape 3 — Vérifier.**
Pour $x=1$, $1+\frac11=2$; pour $x=2$, $2+\frac12=2.5>2$; pour $x=\frac12$, $\frac12+2=2.5>2$. Le minimum est bien $2$.

> **Conclusion.** La valeur minimale est « 2 ».`,
    r`**Étape 1 — Utiliser la formule générale.**
Pour $A(x)=x(L-2x)$, on a $A(x)=-2\left(x-\frac L4\right)^2+\frac{L^2}{8}$. La largeur qui rend l'aire maximale est donc $x=\frac L4$, et la valeur du maximum est $\frac{L^2}{8}$.

**Étape 2 — Remplacer L par 12.**
On obtient $A(x)=-2(x-3)^2+\frac{144}{8}=-2(x-3)^2+18$. La largeur optimale est $x=\frac{12}{4}=3$.

**Étape 3 — Conclure et vérifier.**
Comme $-2(x-3)^2\le0$, l'aire maximale vaut $18$, atteinte pour $x=3$. On vérifie $A(3)=3(12-6)=3\times6=18$.

> **Conclusion.** L'aire maximale est $\boxed{18}$.`,
    r`**Étape 1 — Développer.**
Pour $A(x)=x(12-2x)$, on a $A(x)=12x-2x^2=-2x^2+12x$.

**Étape 2 — Mettre sous forme canonique.**
On factorise $-2$ : $A(x)=-2(x^2-6x)=-2[(x-3)^2-9]=-2(x-3)^2+18$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A utilise $x-6$ au lieu de $x-3$. B donne $-2(x-3)^2+9$, qui développé vaut $-2x^2+12x-9$. C a le mauvais signe devant le carré. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-2(x-3)^2+18$ ».`,
    r`**Étape 1 — Vérifier C.**
On développe $\frac12[(a-b)^2+(b-c)^2+(c-a)^2]=\frac12[2a^2+2b^2+2c^2-2ab-2bc-2ca]=a^2+b^2+c^2-ab-bc-ca$. C est vraie.

**Étape 2 — Vérifier A et B.**
Une somme de carrés est positive ou nulle, donc $a^2+b^2+c^2-ab-bc-ca\ge0$, soit $a^2+b^2+c^2\ge ab+bc+ca$ : A est vraie. L'égalité impose $a-b=0$, $b-c=0$ et $c-a=0$, donc $a=b=c$ : B est vraie.

**Étape 3 — Éliminer D.**
Si $a=b=c=2$, l'égalité est vérifiée sans que $a$, $b$, $c$ soient nuls. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a^2+b^2+c^2\ge ab+bc+ca$. », B : « L'égalité a lieu si et seulement si $a=b=c$. » et C : « $a^2+b^2+c^2-ab-bc-ca=\frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$. ».`,
    r`**Étape 1 — Calculer les carrés.**
Pour $a=b=c=2$, on a $a^2+b^2+c^2=2^2+2^2+2^2=4+4+4=12$.

**Étape 2 — Calculer les produits.**
On a $ab+bc+ca=2\times2+2\times2+2\times2=4+4+4=12$.

**Étape 3 — Soustraire et vérifier.**
On obtient $12-12=0$. C'est cohérent avec l'égalité $a^2+b^2+c^2=ab+bc+ca$ lorsque $a=b=c$. On peut aussi utiliser l'identité $a^2+b^2+c^2-ab-bc-ca=\frac12[(a-b)^2+(b-c)^2+(c-a)^2]$ : ici $a-b=b-c=c-a=0$, donc les trois carrés sont nuls et le résultat est bien $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Écrire la différence.**
Pour $x>0$, on a $x+\frac1x-2=\frac{(x-1)^2}{x}$.

**Étape 2 — Identifier le minimum.**
Cette quantité est nulle si et seulement si $x=1$, et strictement positive sinon. Le minimum est donc atteint en $x=1$.

**Étape 3 — Vérifier.**
Pour $x=1$, $1+\frac11=2$. Pour $x=2$, $2+\frac12=2.5>2$. Pour $x=\frac12$, $\frac12+2=2.5>2$. La valeur $x=1$ est bien la seule à réaliser le minimum.

> **Conclusion.** La valeur de $x$ qui minimise $x+\frac1x$ est « 1 ».`,
    r`**Étape 1 — Utiliser l'identité.**
On a $a^2+b^2+c^2-ab-bc-ca=\frac12[(a-b)^2+(b-c)^2+(c-a)^2]$.

**Étape 2 — Analyser l'égalité.**
L'égalité proposée équivaut à $(a-b)^2+(b-c)^2+(c-a)^2=0$. Une somme de carrés est nulle si et seulement si chaque carré est nul : $a=b$, $b=c$ et $c=a$, soit $a=b=c$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est un cas particulier de $a=b=c$, mais l'égalité vaut aussi pour $a=b=c=2$. C est fausse : si $a=1$, $b=1$, $c=0$, alors $a^2+b^2+c^2=2$ et $ab+bc+ca=1$. D est fausse : pour $a=1$, $b=1$, $c=-2$, on a $a+b+c=0$ mais $a^2+b^2+c^2=6$ et $ab+bc+ca=-3$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $a=b=c$ ».`,
    r`**Étape 1 — Vérifier A.**
On a $f(x)-2=x+\frac1x-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x}$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour $x>0$, $\frac{(x-1)^2}{x}\ge0$, donc $f(x)\ge2$ : B est vraie. L'égalité a lieu pour $x=1$, donc le minimum est atteint en $x=1$ : C est vraie.

**Étape 3 — Éliminer D.**
On calcule $f\left(\frac12\right)=\frac12+2=\frac52\neq2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)-2=\frac{(x-1)^2}{x}$. », B : « $f(x)\ge2$ pour tout $x>0$. » et C : « Le minimum de $f$ est atteint en $x=1$. ».`,
    r`**Étape 1 — Utiliser la formule générale.**
Pour $A(x)=x(L-2x)$, on a $A(x)=-2\left(x-\frac L4\right)^2+\frac{L^2}{8}$.

**Étape 2 — Remplacer L par 10.**
On obtient $A(x)=-2\left(x-\frac{10}{4}\right)^2+\frac{100}{8}=-2(x-2.5)^2+12.5$.

**Étape 3 — Conclure.**
Comme $-2(x-2.5)^2\le0$, l'aire maximale vaut $12.5$, atteinte pour $x=2.5$. On vérifie $A(2.5)=2.5(10-5)=12.5$.

> **Conclusion.** L'aire maximale est $\boxed{12.5}$.`,
    r`**Étape 1 — Écrire l'équation.**
L'équation $x(10-x)=24$ équivaut à $10x-x^2=24$, soit $x^2-10x+24=0$.

**Étape 2 — Résoudre.**
Le discriminant vaut $\Delta=(-10)^2-4\times1\times24=100-96=4$. Les solutions sont $x=\frac{10-2}{2}=4$ et $x=\frac{10+2}{2}=6$.

**Étape 3 — Conclure et vérifier.**
La plus petite solution est $4$. On vérifie $A(4)=4(10-4)=24$ et $A(6)=6(10-6)=24$.

> **Conclusion.** La plus petite valeur de $x$ est $\boxed{4}$.`,
    r`**Étape 1 — Remplacer b et c par a.**
Si $a=b=c$, alors $a^2+b^2+c^2=a^2+a^2+a^2=3a^2$ et $ab+bc+ca=a^2+a^2+a^2=3a^2$.

**Étape 2 — Calculer la différence.**
On obtient $a^2+b^2+c^2-ab-bc-ca=3a^2-3a^2=0$. Cette valeur ne dépend pas de $a$ : pour $a=1$, on obtient $3-3=0$; pour $a=5$, on obtient $75-75=0$.

**Étape 3 — Vérifier avec l'identité.**
On sait que $a^2+b^2+c^2-ab-bc-ca=\frac12[(a-b)^2+(b-c)^2+(c-a)^2]$. Ici les trois carrés sont nuls, donc la différence vaut bien $0$.

> **Conclusion.** La valeur de l'expression est « 0 ».`,
  ],
};
