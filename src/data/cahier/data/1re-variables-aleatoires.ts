import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-variables-aleatoires (Variables aléatoires et loi binomiale). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-variables-aleatoires-p0-s0": [
    { title: r`Reconnaître une variable aléatoire`, prompt: r`Laquelle des situations suivantes décrit une variable aléatoire réelle ?`, type: "qcm", options: [r`Le nombre de faces d'un dé cubique.`, r`Le gain d'un joueur à une loterie, qui dépend du ticket tiré.`, r`La probabilité de gagner à cette loterie, égale à $0{,}1$.`, r`Le nombre $6$, écrit sur la face du dé.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance d'un gain sur un dé`, prompt: r`On lance un dé équilibré. Un joueur gagne $10$ euros s'il obtient $6$ et perd $2$ euros sinon. On note $X$ son gain. Quelle est l'espérance $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Définition d'une variable aléatoire`, prompt: r`Une variable aléatoire réelle $X$ définie sur un univers fini $\Omega$ vérifie-t-elle $X(\omega)\in\mathbb{R}$ pour toute issue $\omega$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Quantités dépendant du hasard`, prompt: r`Lesquelles des quantités suivantes sont des variables aléatoires ?`, type: "multi", options: [r`Le nombre de piles obtenus en lançant trois fois une pièce équilibrée.`, r`La somme des points obtenus en lançant deux dés.`, r`La probabilité d'obtenir un $6$ avec un dé équilibré.`, r`Le temps d'attente d'un bus, qui dépend du trafic.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Score à cinq manches`, prompt: r`Un jeu comporte $5$ manches. Chaque manche réussie rapporte $4$ points et chaque manche ratée retire $1$ point. On note $X$ le score final et $n$ le nombre de manches réussies. Exprimer $X$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "5*n-5", variable: "n" }, difficulty: 2 },
    { title: r`Gain net d'un jeu payant`, prompt: r`Un joueur paie $3$ euros pour participer à un jeu. Il gagne $8$ euros avec la probabilité $\dfrac14$ et ne gagne rien sinon. On note $X$ son gain net, c'est-à-dire ses gains diminués de sa mise. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$2$`, r`$0{,}25$`, r`$-1$`, r`$-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance à partir de E(X) et E(X²)`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=4$ et $E(X^2)=25$. Quelle est la variance $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit une loi binomiale de paramètres $n=10$ et $p=0{,}3$. A-t-on $E(X)=3$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la variance et de l'écart type`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'écart type est toujours positif ou nul.`, r`La variance a la même unité que la variable $X$.`, r`L'écart type mesure la dispersion autour de l'espérance.`, r`Deux variables ayant la même espérance ont nécessairement le même écart type.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Espérance d'un gain dépendant de p`, prompt: r`Un joueur mise $5$ euros. Il gagne $20$ euros, soit un gain net de $15$ euros, avec la probabilité $p$, et perd sa mise, soit un gain net de $-5$ euros, avec la probabilité $1-p$. Exprimer l'espérance $E(X)$ de son gain net $X$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "20*p-5", variable: "p" }, difficulty: 3 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=3$ et $V(X)=4$. On pose $Y=2X+1$. Que vaut $V(Y)$ ?`, type: "qcm", options: [r`$8$`, r`$9$`, r`$4$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Dans un schéma de Bernoulli, on répète $n=20$ épreuves indépendantes de paramètre $p=0{,}25$ et on note $X$ le nombre de succès. Quelle est la variance $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.75 }, difficulty: 3 },
    { title: r`Égalité entre E(X²) et E(X)²`, prompt: r`Pour une variable aléatoire $X$, a-t-on toujours $E(X^2)=(E(X))^2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Conditions du schéma de Bernoulli`, prompt: r`Lesquelles des conditions suivantes caractérisent un schéma de Bernoulli permettant de définir une loi binomiale ?`, type: "multi", options: [r`L'expérience est répétée $n$ fois dans des conditions identiques et de façon indépendante.`, r`Chaque épreuve a exactement deux issues.`, r`La variable $X$ compte le nombre de succès.`, r`Les épreuves ont des probabilités de succès différentes à chaque fois.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance d'une variable affine`, prompt: r`Soit $X$ une variable aléatoire de variance $9$. On pose $Y=aX+b$, où $a$ et $b$ sont deux réels. Exprimer $V(Y)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "9*a^2", variable: "a" }, difficulty: 4 },
    { title: r`Calcul de la variance d'une variable simple`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$ et $3$ avec les probabilités respectives $\dfrac13$ et $\dfrac23$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$E(X^2)=4$`, r`$(E(X))^2=6$`, r`$V(X)=2$`, r`L'écart type de $X$ vaut $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Espérance d'un tirage de deux jetons`, prompt: r`Un sac contient $3$ jetons gagnants et $2$ jetons perdants, indiscernables au toucher. On tire simultanément $2$ jetons. Chaque jeton gagnant rapporte $4$ euros et chaque jeton perdant coûte $1$ euro. Quelle est l'espérance du gain total $X$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Variance nulle d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit une loi binomiale de paramètres $n=8$ et $p=1$. A-t-on $V(X)=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Espérance, variance et écart type binomiaux`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n$ et $p$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=np$`, r`$V(X)=np(1-p)$`, r`Si $p=0{,}5$ et $n=10$, alors $E(X)=V(X)$.`, r`L'écart type de $X$ vaut $\sqrt{np(1-p)}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Variance après taxe et bonus`, prompt: r`Un commerce réalise un bénéfice aléatoire $X$ de variance $2500$. Après une taxe fixe de $200$ euros et un bonus de $10$ pour cent du bénéfice, le nouveau bénéfice vaut $Y=1{,}1X-200$. On note $v=V(X)$. Exprimer $V(Y)$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "1.21*v", variable: "v" }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p1-s0": [
    { title: r`Valeurs du nombre de piles`, prompt: r`On lance une pièce de monnaie deux fois de suite et on note $X$ le nombre de piles obtenus. Quelles sont les valeurs que $X$ peut prendre ?`, type: "qcm", options: [r`$\{1;2\}$`, r`$\{0;1;2\}$`, r`$\{0;1;2;3\}$`, r`$\{\text{pile};\text{face}\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de valeurs du nombre de boules rouges`, prompt: r`Une urne contient $4$ boules rouges et $3$ boules bleues, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges obtenues. Combien de valeurs distinctes la variable $X$ peut-elle prendre ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Valeurs négatives d'une variable aléatoire`, prompt: r`Une variable aléatoire réelle $X$ définie sur un univers fini peut-elle prendre des valeurs strictement négatives ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Fonctions réelles sur les issues d'un dé`, prompt: r`On lance un dé cubique et on note $\omega$ le numéro obtenu. Lesquelles des quantités suivantes définissent une variable aléatoire réelle sur l'univers $\{1;2;3;4;5;6\}$ ?`, type: "multi", options: [r`$X(\omega)=\omega$`, r`$X(\omega)=\omega^2$`, r`$X(\omega)=0$ si $\omega$ est pair et $X(\omega)=1$ si $\omega$ est impair`, r`$X(\omega)$ est la couleur du dé.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Double du résultat diminué de 1`, prompt: r`On lance un dé cubique et on note $r$ le résultat obtenu. Une variable aléatoire $X$ est définie par « le double du résultat diminué de $1$ ». Exprimer $X$ en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "2*r-1", variable: "r" }, difficulty: 2 },
    { title: r`Valeurs possibles d'un tirage simultané`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges tirées. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$X$ prend uniquement les valeurs $0$ et $2$.`, r`$X$ prend exactement quatre valeurs : $0$, $1$, $2$ et $3$.`, r`$X$ prend exactement trois valeurs : $0$, $1$ et $2$.`, r`$X$ prend les valeurs $2$ et $3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeurs de la différence de deux dés`, prompt: r`On lance deux dés cubiques équilibrés et on note $D_1$ et $D_2$ les résultats obtenus. On pose $X=|D_1-D_2|$. Combien de valeurs distinctes la variable $X$ peut-elle prendre ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Nombre de valeurs distinctes sur cinq issues`, prompt: r`Un univers $\Omega$ comporte $5$ issues et $X$ est une variable aléatoire réelle définie sur $\Omega$. Peut-on affirmer que $X$ prend exactement $5$ valeurs distinctes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la définition`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour une variable aléatoire réelle $X$ définie sur un univers fini $\Omega$ ?`, type: "multi", options: [r`$X$ est une fonction définie sur $\Omega$.`, r`À une même issue $\omega$, $X$ associe un unique réel $X(\omega)$.`, r`Deux issues différentes peuvent donner la même valeur de $X$.`, r`$X$ prend nécessairement des valeurs entières positives.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Prix d'une course de taxi`, prompt: r`Un taxi facture $3$ euros de prise en charge, puis $2$ euros par kilomètre parcouru. On note $d$ la distance parcourue en kilomètres et $X$ le prix payé en euros. Exprimer $X$ en fonction de $d$.`, type: "expression", answer: { type: "expression", expected: "2*d+3", variable: "d" }, difficulty: 3 },
    { title: r`Variable indicatrice d'un roi`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. On pose $X=1$ si la carte est un roi et $X=0$ sinon. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$X$ prend $32$ valeurs distinctes.`, r`$X$ est constante égale à $1$.`, r`$X$ n'est pas une variable aléatoire car elle ne prend que deux valeurs.`, r`$X$ prend les valeurs $0$ et $1$ : c'est une variable aléatoire.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de lancers avant le premier pile`, prompt: r`On lance une pièce équilibrée jusqu'à obtenir pile, sans dépasser $4$ lancers. On note $X$ le nombre de lancers effectués. Combien de valeurs distinctes la variable $X$ peut-elle prendre ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Valeurs distinctes sur trois issues`, prompt: r`Soit $\Omega=\{\omega_1;\omega_2;\omega_3\}$ et $X$ la variable aléatoire définie par $X(\omega_1)=2$, $X(\omega_2)=2$ et $X(\omega_3)=5$. La variable $X$ prend-elle exactement $3$ valeurs distinctes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Lecture des valeurs sur six issues`, prompt: r`Soit $X$ une variable aléatoire définie sur $\Omega=\{\omega_1;\omega_2;\omega_3;\omega_4;\omega_5;\omega_6\}$ par $X(\omega_1)=X(\omega_2)=0$, $X(\omega_3)=X(\omega_4)=1$, $X(\omega_5)=X(\omega_6)=2$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$X$ prend exactement trois valeurs distinctes : $0$, $1$ et $2$.`, r`Les issues $\omega_3$ et $\omega_4$ donnent la même valeur de $X$.`, r`Chaque issue donne une valeur différente de $X$.`, r`$X(\omega_5)=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Aire restante après découpe`, prompt: r`On dispose d'un carré de côté $c$. On retire à chaque coin un carré de côté $2$. On note $X$ l'aire restante. Exprimer $X$ en fonction de $c$.`, type: "expression", answer: { type: "expression", expected: "c^2-16", variable: "c" }, difficulty: 4 },
    { title: r`Valeurs distinctes de la somme et du produit`, prompt: r`On lance deux dés cubiques équilibrés. On note $X$ la somme des deux résultats et $Y$ leur produit. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$X$ prend $11$ valeurs distinctes et $Y$ en prend davantage.`, r`$X$ et $Y$ prennent exactement le même nombre de valeurs distinctes, à savoir $11$.`, r`$Y$ prend exactement $11$ valeurs distinctes.`, r`$X$ prend exactement $18$ valeurs distinctes, soit plus que $Y$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeurs distinctes parmi trois dés`, prompt: r`On lance trois dés cubiques équilibrés et on note $X$ le nombre de valeurs distinctes parmi les trois résultats obtenus. Par exemple, pour les résultats $2$, $2$ et $5$, on a $X=2$. Combien de valeurs distinctes la variable $X$ peut-elle prendre ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Nombre de valeurs d'une variable sur n issues`, prompt: r`Une variable aléatoire réelle $X$ est définie sur un univers fini comportant $n$ issues. Peut-elle prendre strictement plus de $n$ valeurs distinctes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Propriétés globales d'une variable aléatoire`, prompt: r`Soit $X$ une variable aléatoire réelle définie sur un univers fini $\Omega$ non vide. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'ensemble des valeurs prises par $X$ est fini.`, r`L'ensemble des valeurs prises par $X$ peut être vide.`, r`Deux variables définies sur le même univers peuvent coïncider sur une issue et différer sur une autre.`, r`La donnée de $X(\omega)$ pour chaque issue $\omega$ détermine entièrement la variable $X$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Volume final d'un réservoir`, prompt: r`Un réservoir contient un volume aléatoire $v$ litres. On en retire $15$ litres, puis on ajoute la moitié de la quantité restante. On note $X$ le volume final. Exprimer $X$ en fonction de $v$.`, type: "expression", answer: { type: "expression", expected: "1.5*v-22.5", variable: "v" }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p1-s1": [
    { title: r`Événement X inférieur ou égal à 3`, prompt: r`On lance un dé cubique équilibré et on note $X$ le résultat obtenu. L'événement $(X\leq3)$ est formé des issues :`, type: "qcm", options: [r`$\{1;2\}$`, r`$\{1;2;3\}$`, r`$\{1;2;3;4\}$`, r`$\{4;5;6\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'un résultat pair`, prompt: r`On lance un dé cubique équilibré et on note $X$ le résultat obtenu. Quelle est la probabilité $P(X\in\{2;4;6\})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Définition de l'événement X égal à 2`, prompt: r`Soit $X$ une variable aléatoire définie sur un univers $\Omega$. L'événement $(X=2)$ est-il l'ensemble des issues $\omega$ telles que $X(\omega)=2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Événements contenant l'issue FFP`, prompt: r`On lance trois fois une pièce équilibrée et on note $X$ le nombre de piles obtenus. L'issue $FFP$ donne face, face puis pile. Lesquels des événements suivants contiennent cette issue ?`, type: "multi", options: [r`$(X=0)$`, r`$(X=1)$`, r`$(X\leq1)$`, r`$(X\geq2)$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 1 },
    { title: r`Probabilité d'obtenir le numéro 1`, prompt: r`Un dé équilibré possède $n$ faces numérotées de $1$ à $n$, où $n\geq1$. On note $X$ le résultat obtenu. Exprimer $P(X=1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 2 },
    { title: r`Probabilité d'au moins une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges obtenues. Que vaut $P(X\geq1)$ ?`, type: "qcm", options: [r`$\dfrac{1}{10}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{9}{10}$`, r`$\dfrac{3}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Probabilité d'obtenir exactement deux piles`, prompt: r`On lance trois fois une pièce équilibrée et on note $X$ le nombre de piles obtenus. Quelle est la probabilité $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Événements contraires`, prompt: r`Soit $X$ une variable aléatoire définie sur un univers $\Omega$ et $x$ un réel. Les événements $(X=x)$ et $(X\neq x)$ sont-ils incompatibles et de réunion $\Omega$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Additivité sur un dé`, prompt: r`On lance un dé cubique équilibré et on note $X$ le résultat obtenu. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X\leq3)+P(X>3)=1$`, r`$P(X\in\{1;2\})=P(X=1)+P(X=2)$`, r`$P(X\geq5)=P(X=5)+P(X=6)$`, r`$P(X\leq4)=P(X=4)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité de tirer une boule rouge`, prompt: r`Une urne contient $n$ boules indiscernables au toucher, dont exactement $3$ boules rouges, avec $n\geq3$. On tire une boule au hasard. On pose $X=1$ si la boule est rouge et $X=0$ sinon. Exprimer $P(X=1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/n", variable: "n" }, difficulty: 3 },
    { title: r`Probabilité d'au plus un pile`, prompt: r`On lance trois fois une pièce équilibrée et on note $X$ le nombre de piles obtenus. Que vaut $P(X\leq1)$ ?`, type: "qcm", options: [r`$\dfrac38$`, r`$\dfrac78$`, r`$\dfrac14$`, r`$\dfrac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'au plus un pile en quatre lancers`, prompt: r`On lance quatre fois une pièce équilibrée et on note $X$ le nombre de piles obtenus. Quelle est la probabilité $P(X\leq1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 3 },
    { title: r`Incompatibilité de deux valeurs distinctes`, prompt: r`Soient $a$ et $b$ deux réels distincts et $X$ une variable aléatoire. Les événements $(X=a)$ et $(X=b)$ sont-ils incompatibles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Probabilités avec la somme de deux dés`, prompt: r`On lance deux dés cubiques équilibrés et on note $X$ la somme des deux résultats. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X=2)=P(X=12)$`, r`$P(X=7)=\dfrac16$`, r`$P(X\leq6)=\dfrac12$`, r`$P(X\in\{2;12\})=\dfrac1{18}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Probabilité d'aucun pile`, prompt: r`On lance $n$ fois une pièce équilibrée, où $n\geq1$, et on note $X$ le nombre de piles obtenus. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(1/2)^n", variable: "n" }, difficulty: 4 },
    { title: r`Probabilité d'au plus une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges obtenues. Que vaut $P(X\leq1)$ ?`, type: "qcm", options: [r`$\dfrac{7}{10}$`, r`$\dfrac{3}{10}$`, r`$\dfrac{1}{10}$`, r`$\dfrac{9}{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Probabilité d'au moins deux succès`, prompt: r`Un joueur réussit chaque essai avec la probabilité $0{,}8$, de façon indépendante. Il effectue $3$ essais et on note $X$ le nombre de réussites. Quelle est la probabilité $P(X\geq2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.896 }, difficulty: 5 },
    { title: r`Événements complémentaires`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $0$, $1$ et $2$. Les événements $(X\leq1)$ et $(X=2)$ sont-ils complémentaires ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Événements liés à un tirage de deux boules`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges obtenues. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X=0)=\dfrac{1}{10}$`, r`$P(X=1)=\dfrac{6}{10}$`, r`$P(X\geq1)=\dfrac{9}{10}$`, r`$P(X\leq1)=\dfrac{1}{10}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Probabilité d'au moins un pile`, prompt: r`On lance $n$ fois une pièce équilibrée, où $n\geq1$, et on note $X$ le nombre de piles obtenus. Exprimer $P(X\geq1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(1/2)^n", variable: "n" }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p1-s2": [
    { title: r`Loi d'une pièce équilibrée`, prompt: r`On lance une pièce équilibrée et on pose $X=1$ si l'on obtient pile, $X=0$ si l'on obtient face. Quelle est la loi de probabilité de $X$ ?`, type: "qcm", options: [r`$P(X=0)=1$ et $P(X=1)=0$`, r`$P(X=0)=\dfrac12$ et $P(X=1)=\dfrac12$`, r`$P(X=0)=0$ et $P(X=1)=1$`, r`$P(X=0)=\dfrac12$ et $P(X=1)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité manquante d'une loi`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités respectives $0{,}2$, $0{,}5$ et $p$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Donnée d'une loi de probabilité`, prompt: r`La loi de probabilité d'une variable aléatoire $X$ est-elle entièrement déterminée par la donnée des valeurs $x_i$ et des probabilités $P(X=x_i)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Lecture d'une loi donnée`, prompt: r`Une variable aléatoire $X$ prend les valeurs $1$, $2$ et $3$ avec les probabilités respectives $0{,}2$, $0{,}3$ et $0{,}5$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X=1)=0{,}2$`, r`$P(X=2)=0{,}3$`, r`$P(X=3)=0{,}5$`, r`$P(X\in\{1;2\})=0{,}3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité de tirer une boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $n$ boules bleues, indiscernables au toucher, avec $n\geq1$. On tire une boule au hasard. On pose $X=1$ si la boule est rouge et $X=0$ sinon. Exprimer $P(X=1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/(n+3)", variable: "n" }, difficulty: 2 },
    { title: r`Dé truqué avec une face privilégiée`, prompt: r`Un dé cubique truqué vérifie $P(X=6)=0{,}4$ et les cinq autres faces sont équiprobables, où $X$ désigne le résultat du lancer. Que vaut $P(X=1)$ ?`, type: "qcm", options: [r`$0{,}1$`, r`$0{,}2$`, r`$0{,}12$`, r`$0{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dernière probabilité d'une loi`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$, $2$ et $3$ avec $P(X=0)=0{,}1$, $P(X=1)=0{,}25$ et $P(X=2)=0{,}35$. Quelle est $P(X=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Somme des probabilités supérieure à 1`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=0)=0{,}5$, $P(X=1)=0{,}5$ et $P(X=2)=0{,}2$. Cette liste définit-elle une loi de probabilité ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Listes définissant une loi de probabilité`, prompt: r`Lesquelles des listes de probabilités suivantes définissent une loi de probabilité ?`, type: "multi", options: [r`$P(X=-1)=\dfrac14$, $P(X=0)=\dfrac12$, $P(X=1)=\dfrac14$`, r`$P(X=1)=\dfrac13$, $P(X=2)=\dfrac13$, $P(X=3)=\dfrac13$`, r`$P(X=0)=\dfrac12$, $P(X=1)=\dfrac13$, $P(X=2)=\dfrac14$`, r`$P(X=0)=1{,}2$, $P(X=1)=-0{,}2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Probabilité d'un résultat inférieur ou égal à 4`, prompt: r`Un dé équilibré possède $n$ faces numérotées de $1$ à $n$, avec $n\geq4$. On note $X$ le résultat obtenu. Exprimer $P(X\leq4)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4/n", variable: "n" }, difficulty: 3 },
    { title: r`Loi du nombre de boules rouges`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules et on note $X$ le nombre de boules rouges obtenues. Quelle est la loi de $X$ ?`, type: "qcm", options: [r`$P(X=0)=\dfrac{1}{10}$, $P(X=1)=\dfrac{6}{10}$, $P(X=2)=\dfrac{3}{10}$`, r`$P(X=0)=\dfrac{3}{10}$, $P(X=1)=\dfrac{1}{10}$, $P(X=2)=\dfrac{6}{10}$`, r`$P(X=0)=\dfrac{6}{10}$, $P(X=1)=\dfrac{3}{10}$, $P(X=2)=\dfrac{1}{10}$`, r`$P(X=0)=\dfrac{3}{10}$, $P(X=1)=\dfrac{6}{10}$, $P(X=2)=\dfrac{1}{10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'une somme égale à 6`, prompt: r`Un sac contient $5$ jetons numérotés $1$, $2$, $3$, $4$ et $5$, indiscernables au toucher. On tire simultanément $2$ jetons et on note $X$ la somme des deux numéros obtenus. Quelle est la probabilité $P(X=6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Contrôle de la somme des probabilités`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=0)=0{,}4$, $P(X=1)=0{,}6$ et $P(X=2)=0{,}1$. La somme des probabilités vaut-elle $1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Probabilités de la somme de deux dés`, prompt: r`On lance deux dés cubiques équilibrés et on note $X$ la somme des deux résultats. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$P(X=2)=\dfrac{1}{36}$`, r`$P(X=5)=\dfrac{4}{36}$`, r`$P(X=7)=\dfrac{6}{36}$`, r`$P(X=12)=\dfrac{2}{36}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité de tirer une boule verte`, prompt: r`Une urne contient $2$ boules rouges, $3$ boules bleues et $n$ boules vertes, indiscernables au toucher, avec $n\geq1$. On tire une boule au hasard. On pose $X=1$ si elle est rouge, $X=2$ si elle est bleue et $X=3$ si elle est verte. Exprimer $P(X=3)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n/(n+5)", variable: "n" }, difficulty: 4 },
    { title: r`Dé truqué à deux types de faces`, prompt: r`Un dé cubique truqué vérifie $P(X=1)=P(X=2)=P(X=3)=a$ et $P(X=4)=P(X=5)=P(X=6)=2a$, où $X$ est le résultat obtenu. Quelle est la valeur de $a$ ?`, type: "qcm", options: [r`$\dfrac19$`, r`$\dfrac16$`, r`$\dfrac13$`, r`$\dfrac1{12}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Probabilité d'exactement deux boules rouges`, prompt: r`Une urne contient $3$ boules rouges, $2$ boules bleues et $5$ boules vertes, indiscernables au toucher. On tire simultanément $3$ boules et on note $X$ le nombre de boules rouges obtenues. Quelle est la probabilité $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.175 }, difficulty: 5 },
    { title: r`Égalité de deux lois`, prompt: r`Deux variables aléatoires $X$ et $Y$ définies sur la même expérience vérifient $P(X=x_i)=P(Y=x_i)$ pour toutes les valeurs $x_i$ prises. Ont-elles la même loi de probabilité, même si elles ne coïncident pas issue par issue ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Loi de la somme de deux jetons`, prompt: r`Un sac contient $4$ jetons numérotés $1$, $2$, $3$ et $4$, indiscernables au toucher. On tire simultanément $2$ jetons et on note $X$ la somme des deux numéros obtenus. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$X$ prend exactement $5$ valeurs : $3$, $4$, $5$, $6$ et $7$.`, r`$P(X=5)=\dfrac13$`, r`$P(X=3)=P(X=7)$`, r`$P(X=6)=\dfrac13$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Probabilité de tirer une boule non rouge`, prompt: r`Un dé possède $n$ faces, dont exactement $4$ faces rouges et les autres bleues, avec $n\geq4$. Les faces sont équiprobables. On lance le dé et on pose $X=1$ si la face est rouge et $X=0$ sinon. Exprimer $P(X=0)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n-4)/n", variable: "n" }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p1-s3": [
    { title: r`Caractérisation d'une loi de probabilité`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs distinctes $x_1,\ldots,x_m$, avec $p_i=P(X=x_i)$. Quelle condition caractérise une loi de probabilité ?`, type: "qcm", options: [r`$p_i>1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$`, r`$0\leq p_i\leq1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$`, r`$\sum_{i=1}^m p_i=0$`, r`$p_i\geq0$ pour tout $i$, sans condition sur la somme`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité manquante`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0{,}25$, $P(X=1)=0{,}4$ et $P(X=2)=p$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Somme des probabilités égale à 1`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs distinctes $x_1,\ldots,x_m$, et $p_i=P(X=x_i)$. A-t-on nécessairement $\sum_{i=1}^m p_i=1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vérification d'une loi donnée`, prompt: r`Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $1$ avec les probabilités respectives $0{,}2$, $0{,}5$ et $0{,}3$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Chaque probabilité est comprise entre $0$ et $1$.`, r`La somme des probabilités vaut $1$.`, r`$P(X=0)=0{,}5$.`, r`$P(X=-1)$ est négative.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité de l'événement contraire`, prompt: r`Soit $X$ une variable aléatoire qui prend les valeurs $0$ et $1$, avec $P(X=1)=a$ où $a\in[0\,;\,1]$. Exprimer $P(X=0)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1-a", variable: "a" }, difficulty: 2 },
    { title: r`Reconnaître une liste valide`, prompt: r`Laquelle des listes suivantes définit une loi de probabilité ?`, type: "qcm", options: [r`$P(X=0)=0{,}5$, $P(X=1)=0{,}6$`, r`$P(X=0)=1{,}2$, $P(X=1)=-0{,}2$`, r`$P(X=0)=0{,}25$, $P(X=1)=0{,}75$`, r`$P(X=0)=0{,}3$, $P(X=1)=0{,}3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Déterminer un paramètre a`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$, avec $P(X=0)=2a$, $P(X=1)=3a$ et $P(X=2)=5a$. Pour que cette liste définisse une loi de probabilité, quelle doit être la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Réciproque de la caractérisation`, prompt: r`Soit $x_1,\ldots,x_m$ des réels distincts et $p_1,\ldots,p_m$ des réels tels que $p_i\geq0$ pour tout $i$ et $\sum_{i=1}^m p_i=1$. Cette liste définit-elle une loi de probabilité sur ces valeurs ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une loi concrète`, prompt: r`Soit $X$ une variable aléatoire de loi $P(X=-2)=0{,}1$, $P(X=0)=0{,}3$ et $P(X=3)=0{,}6$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$0\leq P(X=x)\leq1$ pour chaque valeur $x$ prise par $X$.`, r`$P(X=-2)+P(X=0)+P(X=3)=1$.`, r`Les événements $(X=-2)$, $(X=0)$ et $(X=3)$ sont deux à deux incompatibles.`, r`$P(X=0)=0{,}6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Troisième probabilité en fonction de a`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$, avec $P(X=0)=a$ et $P(X=1)=2a$. Exprimer $P(X=2)$ en fonction de $a$ pour que la somme des probabilités vaille $1$.`, type: "expression", answer: { type: "expression", expected: "1-3*a", variable: "a" }, difficulty: 3 },
    { title: r`Intervalle des valeurs du paramètre`, prompt: r`Soit $a$ un réel et $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec $P(X=0)=a$, $P(X=1)=2a$ et $P(X=2)=1-3a$. Pour quelles valeurs de $a$ cette liste définit-elle une loi de probabilité ?`, type: "qcm", options: [r`$a\in[0\,;\,1]$`, r`$a\in\left[\dfrac13\,;\,1\right]$`, r`$a=\dfrac13$ seulement`, r`$a\in\left[0\,;\,\dfrac13\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Paramètre dans trois probabilités`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $1$, $2$ et $3$, avec $P(X=1)=a$, $P(X=2)=2a$ et $P(X=3)=a+0{,}1$. Pour que cette liste définisse une loi de probabilité, quelle doit être la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.225 }, difficulty: 3 },
    { title: r`Liste de somme inférieure à 1`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=0)=0{,}3$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}3$. Cette liste définit-elle une loi de probabilité ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Valeurs du paramètre dans une liste symétrique`, prompt: r`Soit $a$ un réel et $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec $P(X=0)=a$, $P(X=1)=1-2a$ et $P(X=2)=a$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$a=0$ convient.`, r`$a=\dfrac12$ convient.`, r`$a=\dfrac34$ convient.`, r`L'ensemble exact des valeurs de $a$ qui conviennent est $\left[0\,;\,\dfrac12\right]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Probabilité restante avec deux paramètres`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$, avec $P(X=0)=a$ et $P(X=1)=a+0{,}1$. Exprimer $P(X=2)$ en fonction de $a$ pour que la somme des probabilités vaille $1$.`, type: "expression", answer: { type: "expression", expected: "0.9-2*a", variable: "a" }, difficulty: 4 },
    { title: r`Loi définie par un carré`, prompt: r`Soit $a\in[0\,;\,1]$ et $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec $P(X=0)=a^2$, $P(X=1)=2a(1-a)$ et $P(X=2)=(1-a)^2$. Pourquoi cette liste définit-elle une loi de probabilité ?`, type: "qcm", options: [r`Chaque probabilité est dans $[0\,;\,1]$ et leur somme vaut $(a+1-a)^2=1$.`, r`Leur somme vaut $a^2+(1-a)^2=1$.`, r`Les trois probabilités sont égales pour tout $a$.`, r`Leur somme vaut $2a(1-a)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus grande valeur possible du paramètre`, prompt: r`Soit $a$ un réel et $X$ une variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec $P(X=0)=2a$, $P(X=1)=3a$ et $P(X=2)=1-5a$. Quelle est la plus grande valeur de $a$ pour laquelle cette liste définit une loi de probabilité ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 5 },
    { title: r`Probabilité strictement négative`, prompt: r`Soit $p_1,\ldots,p_m$ des réels de somme $1$. Si l'un des $p_i$ est strictement négatif, cette liste peut-elle définir une loi de probabilité ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Partition et somme des probabilités`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs distinctes $x_1,\ldots,x_m$, et $p_i=P(X=x_i)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Les événements $(X=x_1),\ldots,(X=x_m)$ sont deux à deux incompatibles.`, r`La réunion des événements $(X=x_1),\ldots,(X=x_m)$ est l'univers $\Omega$.`, r`On a $0\leq p_i\leq1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$.`, r`Il est possible que $\sum_{i=1}^m p_i=0{,}9$ lorsque tous les $p_i$ sont positifs ou nuls.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Quatrième probabilité en fonction de a`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $1$, $2$, $3$ et $4$, avec $P(X=1)=a$, $P(X=2)=a+0{,}1$ et $P(X=3)=2a$. Exprimer $P(X=4)$ en fonction de $a$ pour que la somme des probabilités vaille $1$.`, type: "expression", answer: { type: "expression", expected: "0.9-4*a", variable: "a" }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p2-s0": [
    { title: r`Calcul d'une espérance`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec les probabilités $\frac14$, $\frac12$ et $\frac14$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de l'espérance`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $x_1,\ldots,x_m$ avec les probabilités $p_1,\ldots,p_m$. L'espérance $E(X)$ est égale à :`, type: "qcm", options: [r`$\sum_{i=1}^{m} x_i^2p_i$`, r`$\sum_{i=1}^{m} x_ip_i$`, r`$\frac1m\sum_{i=1}^{m} x_i$`, r`$\left(\sum_{i=1}^{m} x_ip_i\right)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance et valeurs prises`, prompt: r`Si $X$ prend les valeurs $x_i$ avec les probabilités $p_i$ et si $E(X)=\sum_{i=1}^{m}x_ip_i$, l'espérance est-elle toujours égale à l'une des valeurs $x_i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Espérance avec des valeurs négatives`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $-2$, $0$ et $3$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Loi uniforme sur trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$, $2$ et $3$ avec la même probabilité $\frac13$. Alors $E(X)$ est égal à :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$\frac13$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Espérance d'une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $2$, $5$ et $8$ avec les probabilités $0{,}3$, $0{,}5$ et $0{,}2$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4.7 }, difficulty: 2 },
    { title: r`Somme des probabilités`, prompt: r`Pour une variable aléatoire $X$ prenant les valeurs $x_1,\ldots,x_m$ avec les probabilités $p_1,\ldots,p_m$, la somme $p_1+\cdots+p_m$ vaut :`, type: "qcm", options: [r`$1$`, r`$0$`, r`$E(X)$`, r`$m$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variable indicatrice`, prompt: r`Si $X$ prend les valeurs $0$ et $1$ avec $P(X=1)=p$ et $P(X=0)=1-p$, a-t-on $E(X)=p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de l'espérance`, prompt: r`Cocher les affirmations vraies pour une variable aléatoire $X$ prenant les valeurs $x_i$ avec les probabilités $p_i$.`, type: "multi", options: [r`$E(X)=\sum_{i=1}^{m}x_ip_i$`, r`$E(X)$ peut être négative`, r`$E(X)$ n'est pas nécessairement une valeur prise par $X$`, r`la somme des probabilités $p_i$ est nulle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Espérance d'une variable à deux valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$ et $4$ avec les probabilités $0{,}6$ et $0{,}4$. Alors $E(X)$ est égal à :`, type: "qcm", options: [r`$2$`, r`$2{,}5$`, r`$2{,}2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Espérance d'un gain`, prompt: r`Une urne contient $3$ boules vertes, $2$ boules blanches et $5$ boules rouges, indiscernables au toucher. On tire une boule : une verte rapporte $2$ €, une blanche rapporte $0$ € et une rouge fait perdre $4$ €. Quelle est l'espérance du gain ?`, type: "numeric", answer: { type: "numeric", value: -1.4 }, difficulty: 3 },
    { title: r`Calcul avec trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $-1$, $0$ et $2$ avec les probabilités $0{,}2$, $0{,}3$ et $0{,}5$. Alors $E(X)$ est égal à :`, type: "qcm", options: [r`$0{,}5$`, r`$0{,}8$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Même loi, même espérance`, prompt: r`Si deux variables aléatoires $X$ et $Y$ ont la même loi, c'est-à-dire les mêmes valeurs $x_i$ avec les mêmes probabilités $p_i$, a-t-on $E(X)=E(Y)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Lecture d'une espérance`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$, $3$ et $5$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=3{,}2$`, r`$E(X)=3$`, r`$E(X)>0$`, r`$E(X)$ est une moyenne pondérée des valeurs de $X$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Espérance au jeu de dé`, prompt: r`On lance un dé équilibré à six faces. Un joueur gagne $6$ € s'il obtient $6$, gagne $3$ € s'il obtient $4$ ou $5$, et ne gagne rien sinon. Quelle est l'espérance de son gain ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Probabilité pour un jeu équitable`, prompt: r`Un jeu rapporte un gain net de $8$ € avec la probabilité $p$ et une perte nette de $2$ € avec la probabilité $1-p$. Quelle est la valeur de $p$ pour que le jeu soit équitable, c'est-à-dire pour que $E(G)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Gain net espéré d'une loterie`, prompt: r`Un billet de loterie coûte $2$ €. Il rapporte $10$ € avec la probabilité $0{,}05$, $4$ € avec la probabilité $0{,}1$, et $0$ € sinon. Le gain net espéré est :`, type: "qcm", options: [r`$0{,}9$`, r`$2$`, r`$-0{,}9$`, r`$-1{,}1$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Jeu équitable`, prompt: r`Un jeu est équitable si et seulement si l'espérance de son gain net est nulle, c'est-à-dire $E(G)=0$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Espérance nulle`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`on peut avoir $E(X)=0$ alors que $X$ prend les valeurs $-1$ et $1$`, r`l'espérance d'un gain net peut être négative`, r`si $E(X)=0$, alors $X=0$ pour toutes les issues`, r`un jeu est équitable lorsque son gain net espéré est nul`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Gain net espéré par ticket`, prompt: r`Une loterie vend $1000$ tickets. Un ticket rapporte $500$ €, deux tickets rapportent $100$ € chacun, et les autres ne rapportent rien. Un ticket coûte $2$ €. Quelle est l'espérance du gain net par ticket ?`, type: "numeric", answer: { type: "numeric", value: -1.3 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p2-s1": [
    { title: r`Moyenne empirique attendue`, prompt: r`On répète $1000$ fois une expérience et $X$ prend les valeurs $2$ et $5$ avec les probabilités $0{,}3$ et $0{,}7$. Vers quelle valeur tend la moyenne empirique $\frac{X_1+\cdots+X_N}{N}$ ?`, type: "numeric", answer: { type: "numeric", value: 4.1 }, difficulty: 1 },
    { title: r`Limite de la moyenne empirique`, prompt: r`Si l'on répète $N$ fois une expérience et que $X_1,\ldots,X_N$ sont les valeurs observées, la moyenne $\frac{X_1+\cdots+X_N}{N}$ se rapproche, quand $N$ devient grand, de :`, type: "qcm", options: [r`$\frac{1}{N}\sum_{i=1}^{N}x_ip_i$`, r`$E(X)$`, r`$\sqrt{E(X)}$`, r`$E(X^2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Fréquence et probabilité`, prompt: r`Lorsque $N$ est grand, la fréquence d'apparition d'une valeur $x_i$ se rapproche-t-elle de sa probabilité $p_i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Moyenne de lancers de dé`, prompt: r`On lance $N$ fois un dé équilibré à six faces et on note la moyenne des résultats obtenus. Quand $N$ est grand, cette moyenne se rapproche de $E(X)$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 1 },
    { title: r`Interprétation d'une espérance négative`, prompt: r`Un jeu a pour gain net espéré $E(G)=-2$. Sur un grand nombre de parties, le joueur :`, type: "qcm", options: [r`gagne en moyenne $2$ € par partie`, r`perd à chaque partie`, r`ne peut pas savoir s'il perd`, r`perd en moyenne $2$ € par partie`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Gain total attendu`, prompt: r`Soit $X$ une variable aléatoire de loi $P(X=0)=0{,}2$, $P(X=1)=0{,}5$ et $P(X=2)=0{,}3$. Sur $2000$ répétitions indépendantes, quelle est la somme totale attendue $\sum_{i=1}^{2000}X_i$ ?`, type: "numeric", answer: { type: "numeric", value: 2200 }, difficulty: 2 },
    { title: r`Voisinage de la moyenne`, prompt: r`Lorsque $N$ est grand, la moyenne des valeurs observées $X_1,\ldots,X_N$ est voisine de :`, type: "qcm", options: [r`$E(X)$`, r`$0$`, r`$V(X)$`, r`$P(X)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Perte à chaque partie`, prompt: r`Si $E(G)=-2<0$, un joueur perd-il nécessairement à chaque partie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la moyenne à long terme`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la moyenne empirique sur un grand nombre de répétitions se rapproche de $E(X)$`, r`la fréquence d'une valeur $x_i$ se rapproche de sa probabilité $p_i$`, r`$E(X)$ peut ne pas être une valeur prise par $X$`, r`si $E(G)<0$, le joueur perd à chaque partie`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Perte totale estimée`, prompt: r`Un jeu coûte $3$ €. Le joueur reçoit $10$ € avec la probabilité $0{,}1$ et rien sinon, donc $E(G)=-2$. Sur $500$ parties, quelle perte totale moyenne peut-on anticiper ?`, type: "qcm", options: [r`$100$ €`, r`$500$ €`, r`$1000$ €`, r`$2000$ €`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Gain total sur 200 parties`, prompt: r`Un jeu rapporte un gain net de $10$ € avec la probabilité $0{,}05$ et une perte nette de $2$ € avec la probabilité $0{,}95$. Sur $200$ parties indépendantes, quel gain total peut-on anticiper ?`, type: "numeric", answer: { type: "numeric", value: -280 }, difficulty: 3 },
    { title: r`Lecture de $E(G)=-2$`, prompt: r`Si $E(G)=-2$, laquelle de ces affirmations est vraie sur un grand nombre de parties ?`, type: "qcm", options: [r`le joueur perd en moyenne $2$ € par partie`, r`le joueur gagne en moyenne $2$ € par partie`, r`le joueur perd toujours $2$ € par partie`, r`le joueur ne perd jamais`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Jeu favorable`, prompt: r`Si un jeu est favorable au joueur, a-t-on $E(G)>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Moyenne empirique et espérance`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la moyenne empirique se rapproche de $E(X)$ quand $N$ est grand`, r`les fréquences observées se rapprochent des probabilités $p_i$`, r`$E(X)$ est toujours une valeur prise par $X$`, r`un jeu favorable vérifie $E(G)>0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme attendue sur 1000 répétitions`, prompt: r`Soit $X$ prenant les valeurs $-1$, $0$ et $3$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Sur $1000$ répétitions indépendantes, quelle est la somme totale attendue $\sum_{i=1}^{1000}X_i$ ?`, type: "numeric", answer: { type: "numeric", value: 700 }, difficulty: 4 },
    { title: r`Nombre total de boules rouges`, prompt: r`Soit $X$ le nombre de boules rouges obtenues à un tirage, avec $P(X=0)=0{,}25$, $P(X=1)=0{,}5$ et $P(X=2)=0{,}25$. Sur $1000$ tirages indépendants, quel nombre total de boules rouges peut-on anticiper ?`, type: "numeric", answer: { type: "numeric", value: 1000 }, difficulty: 4 },
    { title: r`Urne et moyenne à long terme`, prompt: r`Soit $X$ le nombre de boules rouges obtenues à un tirage, avec $P(X=0)=0{,}25$, $P(X=1)=0{,}5$ et $P(X=2)=0{,}25$. Sur $1000$ tirages indépendants, le nombre total de boules rouges attendu est :`, type: "qcm", options: [r`$250$`, r`$500$`, r`$750$`, r`$1000$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Espérance nulle et variable non nulle`, prompt: r`Si $E(X)=0$, a-t-on nécessairement $X=0$ pour toutes les issues ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur l'interprétation`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $N$ est grand, la moyenne empirique est proche de $E(X)$`, r`si $E(G)<0$, le joueur perd à chaque partie`, r`la fréquence de $x_i$ se rapproche de $p_i$`, r`$E(X)$ n'est pas toujours une valeur prise par $X$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Gain total de l'organisateur`, prompt: r`Un organisateur vend $2000$ tickets à $5$ €. Un ticket rapporte $1000$ €, dix tickets rapportent $100$ € chacun et cent tickets rapportent $10$ € chacun ; les autres ne rapportent rien. Quelle est l'espérance du gain total de l'organisateur ?`, type: "numeric", answer: { type: "numeric", value: 7000 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p2-s2": [
    { title: r`Espérance d'une constante`, prompt: r`Soit $X$ la variable aléatoire prenant la valeur $7$ avec la probabilité $1$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Formule de l'espérance d'une constante`, prompt: r`Si $X$ prend la valeur $c$ avec la probabilité $1$, alors $E(X)$ est égal à :`, type: "qcm", options: [r`$c$`, r`$0$`, r`$1$`, r`$c^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Variable constante`, prompt: r`Si $P(X=4)=1$, a-t-on $E(X)=4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Constante négative`, prompt: r`Soit $X$ la variable aléatoire prenant la valeur $-3$ avec la probabilité $1$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Espérance de la constante $5$`, prompt: r`La variable aléatoire $X$ prend la valeur $5$ avec la probabilité $1$. Alors $E(X)$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Constante décimale`, prompt: r`Soit $X$ la variable aléatoire prenant la valeur $2{,}5$ avec la probabilité $1$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Identification de $E(X)$`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=c)=1$. Laquelle de ces égalités est vraie ?`, type: "qcm", options: [r`$E(X)=0$`, r`$E(X)=c$`, r`$E(X)=c^2$`, r`$E(X)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Constante et espérance donnée`, prompt: r`Si $X$ est une variable aléatoire constante telle que $E(X)=3$, a-t-on $P(X=3)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une variable constante`, prompt: r`Soit $X$ la variable aléatoire telle que $P(X=c)=1$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=c$`, r`$E(X)=1$`, r`$E(X)=c\times 1$`, r`$E(X^2)=c^2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Espérance du carré d'une constante`, prompt: r`La variable aléatoire $X$ prend la valeur $4$ avec la probabilité $1$. Quelle est la valeur de $E(X^2)$ ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$2$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Constante vérifiant une relation`, prompt: r`Soit $X$ la variable aléatoire constante prenant la valeur $c$ avec la probabilité $1$. On suppose que $E(X)=4c-6$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Écart à la valeur constante`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=c)=1$. Quelle est la valeur de $E(X)-c$ ?`, type: "qcm", options: [r`$c$`, r`$-c$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Constante négative et signe`, prompt: r`Si $P(X=-5)=1$, a-t-on $E(X)>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Deux variables constantes`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires telles que $P(X=c)=1$ et $P(Y=d)=1$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=c$`, r`si $c=0$, alors $E(X)=0$`, r`$E(X)-c=0$`, r`$E(X)=c^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Constante et relation affine`, prompt: r`Soit $X$ la variable aléatoire constante prenant la valeur $c$ avec la probabilité $1$. On suppose que $E(X)=3c+4$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Deux constantes liées`, prompt: r`Soient $X$ et $Y$ les variables aléatoires constantes définies par $P(X=c)=1$ et $P(Y=2c-1)=1$. On suppose que $E(X)+E(Y)=11$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Constantes et somme des espérances`, prompt: r`Soient $X$ et $Y$ les variables aléatoires constantes définies par $P(X=c)=1$ et $P(Y=2c+1)=1$. On suppose que $E(X)+E(Y)=13$. Alors $c$ vaut :`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Constante non nulle et espérance nulle`, prompt: r`Si $P(X=c)=1$ avec $c\ne 0$, peut-on avoir $E(X)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur les variables constantes`, prompt: r`Soient $X$ et $Y$ les variables aléatoires constantes définies par $P(X=c)=1$ et $P(Y=2c+1)=1$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=1$`, r`$E(X)=c$`, r`$E(Y)=2c+1$`, r`si $E(X)+E(Y)=7$, alors $c=2$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Somme de deux constantes`, prompt: r`Soient $X$ et $Y$ les variables aléatoires constantes définies par $P(X=c)=1$ et $P(Y=2c+5)=1$. On suppose que $E(X)+E(Y)=20$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p2-s3": [
    { title: r`Espérance d'une transformation affine`, prompt: r`On donne $E(X)=4$. Quelle est la valeur de $E(3X+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Formule de transformation affine`, prompt: r`Pour tous réels $a$ et $b$, l'espérance $E(aX+b)$ est égale à :`, type: "qcm", options: [r`$aE(X)$`, r`$E(X)+b$`, r`$aE(X)-b$`, r`$aE(X)+b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Ajout d'une constante`, prompt: r`Si $E(X)=5$, a-t-on $E(X+3)=8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Transformation affine complète`, prompt: r`On donne $E(X)=-2$. Quelle est la valeur de $E(4X-1)$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 1 },
    { title: r`Calcul de $E(2X+5)$`, prompt: r`On donne $E(X)=3$. Alors $E(2X+5)$ vaut :`, type: "qcm", options: [r`$6$`, r`$11$`, r`$10$`, r`$13$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient négatif`, prompt: r`On donne $E(X)=2$. Quelle est la valeur de $E(-3X+7)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Espérance de $-2X+1$`, prompt: r`On donne $E(X)=4$. Alors $E(-2X+1)$ vaut :`, type: "qcm", options: [r`$9$`, r`$7$`, r`$-7$`, r`$-9$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Multiplication par une constante`, prompt: r`Si $E(X)=2$, a-t-on $E(3X)=6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de transformation`, prompt: r`Cocher les affirmations vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$E(aX+b)=aE(X)+b$`, r`$E(X+b)=E(X)+b$`, r`$E(X-E(X))=E(X)$`, r`$E(-X)=-E(X)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Espérance des écarts`, prompt: r`On donne $E(X)=5$. Quelle est la valeur de $E(X-E(X))$ ?`, type: "qcm", options: [r`$0$`, r`$5$`, r`$10$`, r`$-5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Retrouver $E(X)$`, prompt: r`On donne $E(2X-3)=7$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Inversion de la relation affine`, prompt: r`On donne $E(3X+1)=10$. Alors $E(X)$ vaut :`, type: "qcm", options: [r`$10$`, r`$9$`, r`$11$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérification d'une valeur`, prompt: r`Si $E(2X+1)=7$, a-t-on $E(X)=3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Conséquences avec $E(X)=2$`, prompt: r`On donne $E(X)=2$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(3X+1)=7$`, r`$E(X^2)=4$`, r`$E(-X+5)=3$`, r`$E(X-2)=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Transformation avec signe`, prompt: r`On donne $E(5-2X)=11$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Équation aux espérances`, prompt: r`On donne $E(3X-1)=E(X)+7$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Équation affine`, prompt: r`On donne $E(4X+2)=3E(X)+10$. Alors $E(X)$ vaut :`, type: "qcm", options: [r`$2$`, r`$6$`, r`$8$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Espérance du carré`, prompt: r`Si $E(X)=1$, a-t-on nécessairement $E(X^2)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur la transformation affine`, prompt: r`On donne $E(X)=3$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(2X-1)=5$`, r`$E(X+4)=7$`, r`$E(-X)=-3$`, r`$E(X^2)=9$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Gain net et transformation`, prompt: r`Un jeu coûte $4$ €. Soit $X$ le gain brut et $G=X-4$ le gain net. On donne $E(2X-3)=11$. Quelle est la valeur de $E(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p3-s0": [
    { title: r`Variance d'une variable à deux valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$ et $2$ avec les probabilités $\frac12$ et $\frac12$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de la variance`, prompt: r`Soit $X$ une variable aléatoire prenant les valeurs $x_i$ avec les probabilités $p_i$ et $E(X)=\mu$. La variance $V(X)$ est égale à :`, type: "qcm", options: [r`$\sum_{i}(x_i-E(X))^2p_i$`, r`$\sum_{i}(x_i-E(X))p_i$`, r`$(E(X))^2$`, r`$\sum_{i}x_i^2p_i-E(X)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Signe de la variance`, prompt: r`A-t-on $V(X)\ge 0$ pour toute variable aléatoire $X$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Variance d'un jeu équitable`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $-1$ et $1$ avec les probabilités $\frac12$ et $\frac12$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de l'écart type`, prompt: r`L'écart type $\sigma(X)$ d'une variable aléatoire $X$ est égal à :`, type: "qcm", options: [r`$V(X)$`, r`$V(X)^2$`, r`$\sqrt{V(X)/2}$`, r`$\sqrt{V(X)}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Variance d'une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec les probabilités $\frac14$, $\frac12$ et $\frac14$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Écart type à partir de la variance`, prompt: r`Si $V(X)=9$, alors l'écart type $\sigma(X)$ vaut :`, type: "qcm", options: [r`$9$`, r`$3$`, r`$81$`, r`$4{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance d'une constante`, prompt: r`Si $X$ est une variable aléatoire constante, a-t-on $V(X)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la variance`, prompt: r`Cocher les affirmations vraies pour une variable aléatoire $X$.`, type: "multi", options: [r`$V(X)\ge 0$`, r`$\sigma(X)$ peut être strictement négatif`, r`$\sigma(X)=\sqrt{V(X)}$`, r`si $X$ est constante, alors $V(X)=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Variance autour de la moyenne`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $2$ et $4$ avec les probabilités $\frac12$ et $\frac12$. Quelle est la valeur de $V(X)$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variance d'une variable à quatre valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$, $2$, $3$ et $4$ avec les probabilités $0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Calcul d'une variance`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$ et $5$ avec les probabilités $0{,}25$ et $0{,}75$. Alors $V(X)$ vaut :`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Unité de l'écart type`, prompt: r`Si $X$ est exprimée en euros, l'écart type $\sigma(X)=\sqrt{V(X)}$ s'exprime-t-il aussi en euros ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Espérance, variance et écart type`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$ et $4$ avec les probabilités $\frac12$ et $\frac12$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=2$`, r`$V(X)=4$`, r`$\sigma(X)=4$`, r`$E(X^2)=8$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Écart type d'une variable à quatre valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $1$, $2$ et $3$ avec les probabilités $0{,}1$, $0{,}3$, $0{,}4$ et $0{,}2$. Quelle est la valeur de l'écart type $\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 4 },
    { title: r`Écart type d'une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $2$ et $4$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Quelle est la valeur de l'écart type $\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.4 }, difficulty: 4 },
    { title: r`Écart type d'une variable déséquilibrée`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$ et $3$ avec les probabilités $0{,}2$ et $0{,}8$. Quelle est la valeur de l'écart type $\sigma(X)$ ?`, type: "qcm", options: [r`$0{,}8$`, r`$0{,}64$`, r`$0{,}4$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Même espérance, variances différentes`, prompt: r`Peut-on avoir $E(X)=E(Y)$ et $V(X)\ne V(Y)$ pour deux variables aléatoires $X$ et $Y$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Variable symétrique`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $-2$ et $2$ avec les probabilités $\frac12$ et $\frac12$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=2$`, r`$E(X)=0$`, r`$V(X)=4$`, r`$\sigma(X)=2$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Écart type d'un gain net`, prompt: r`Soit $G$ le gain net d'un jeu : $G=10$ avec la probabilité $0{,}1$ et $G=-2$ avec la probabilité $0{,}9$. Quelle est la valeur de l'écart type $\sigma(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.6 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p3-s1": [
    { title: r`Variance par König-Huygens`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $1$ et $2$ avec les probabilités $\frac14$, $\frac12$ et $\frac14$. En utilisant $V(X)=E(X^2)-(E(X))^2$, quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Formule de König-Huygens`, prompt: r`Pour toute variable aléatoire $X$, la formule de König-Huygens s'écrit :`, type: "qcm", options: [r`$V(X)=E(X^2)+(E(X))^2$`, r`$V(X)=(E(X))^2-E(X^2)$`, r`$V(X)=E(X^2)-(E(X))^2$`, r`$V(X)=E(X^2)-E(X)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Égalité de König-Huygens`, prompt: r`A-t-on $V(X)=E(X^2)-(E(X))^2$ pour toute variable aléatoire $X$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Variance d'une variable centrée`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $-1$ et $1$ avec les probabilités $\frac12$ et $\frac12$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Variance à partir de $E(X^2)$`, prompt: r`On donne $E(X)=3$ et $E(X^2)=13$. Alors $V(X)$ vaut :`, type: "qcm", options: [r`$4$`, r`$22$`, r`$16$`, r`$10$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $V(X)$`, prompt: r`On donne $E(X)=2$ et $E(X^2)=7$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Application de la formule`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$ et $4$ avec les probabilités $\frac12$ et $\frac12$. Que vaut $E(X^2)-(E(X))^2$ ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$0$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Égalité $E(X^2)=(E(X))^2$`, prompt: r`A-t-on toujours $E(X^2)=(E(X))^2$ pour une variable aléatoire $X$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Conséquences de König-Huygens`, prompt: r`Cocher les affirmations vraies pour une variable aléatoire $X$.`, type: "multi", options: [r`$V(X)=E(X^2)-(E(X))^2$`, r`$V(X)\ge 0$`, r`$E(X^2)\le (E(X))^2$`, r`$E(X^2)\ge (E(X))^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Écart type par König-Huygens`, prompt: r`On donne $E(X)=1$ et $E(X^2)=5$. Alors l'écart type $\sigma(X)$ vaut :`, type: "qcm", options: [r`$4$`, r`$2$`, r`$6$`, r`$16$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Variance décimale`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $1$, $2$ et $3$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.49 }, difficulty: 3 },
    { title: r`König-Huygens sur trois valeurs`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $0$, $1$ et $3$ avec les probabilités $0{,}2$, $0{,}3$ et $0{,}5$. Alors $V(X)$ vaut :`, type: "qcm", options: [r`$1{,}56$`, r`$1{,}8$`, r`$3$`, r`$1{,}2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérification d'une variance`, prompt: r`Si $E(X^2)=10$ et $E(X)=2$, a-t-on $V(X)=6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Deux valeurs symétriques`, prompt: r`Soit $X$ la variable aléatoire prenant les valeurs $2$ et $4$ avec les probabilités $\frac12$ et $\frac12$. Cocher les affirmations vraies.`, type: "multi", options: [r`$E(X)=3$`, r`$E(X^2)=8$`, r`$V(X)=1$`, r`$E(X^2)-(E(X))^2=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Calculer une variance`, prompt: r`On donne $E(X)=4$ et $E(X^2)=25$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Retrouver $E(X^2)$`, prompt: r`On donne $E(X)=2$ et $V(X)=5$. Quelle est la valeur de $E(X^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`König-Huygens à l'envers`, prompt: r`On donne $E(X)=3$ et $V(X)=4$. Alors $E(X^2)$ vaut :`, type: "qcm", options: [r`$5$`, r`$13$`, r`$10$`, r`$25$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Signe de la variance`, prompt: r`Peut-on avoir $V(X)<0$ pour une variable aléatoire $X$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Variance et écart type`, prompt: r`On donne $E(X)=2$ et $E(X^2)=9$. Cocher les affirmations vraies.`, type: "multi", options: [r`$V(X)=5$`, r`$\sigma(X)=\sqrt5$`, r`$E(X^2)-(E(X))^2=5$`, r`$E(X^2)=(E(X))^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart type d'un gain net`, prompt: r`Soit $G$ le gain net d'un jeu : $G=5$ avec la probabilité $0{,}2$ et $G=-1$ avec la probabilité $0{,}8$. Quelle est la valeur de l'écart type $\sigma(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p3-s2": [
    { title: r`Variance après transformation`, prompt: r`On donne $V(X)=4$. Quelle est la valeur de $V(2X+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Formule de la variance affine`, prompt: r`Pour tous réels $a$ et $b$, la variance $V(aX+b)$ est égale à :`, type: "qcm", options: [r`$aV(X)+b$`, r`$a^2V(X)$`, r`$aV(X)$`, r`$a^2V(X)+b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Invariance par translation`, prompt: r`Si $V(X)=3$, a-t-on $V(X+5)=3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Écart type après transformation`, prompt: r`On donne $\sigma(X)=2$. Quelle est la valeur de $\sigma(3X-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Variance de l'opposé`, prompt: r`On donne $V(X)=2$. Alors $V(-X)$ vaut :`, type: "qcm", options: [r`$-2$`, r`$0$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance de $3X$`, prompt: r`On donne $V(X)=5$. Quelle est la valeur de $V(3X)$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 2 },
    { title: r`Écart type et coefficient`, prompt: r`On donne $\sigma(X)=3$. Alors $\sigma(2X+5)$ vaut :`, type: "qcm", options: [r`$6$`, r`$3$`, r`$12$`, r`$9$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Écart type de $2X$`, prompt: r`Si $V(X)=4$, a-t-on $\sigma(2X)=4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la variance affine`, prompt: r`Cocher les affirmations vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$V(X+b)=V(X)$`, r`$\sigma(aX+b)=|a|\sigma(X)$`, r`$V(aX+b)=a^2V(X)+b$`, r`$V(-X)=V(X)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Variance de $2X-3$`, prompt: r`On donne $V(X)=9$. Alors $V(2X-3)$ vaut :`, type: "qcm", options: [r`$15$`, r`$18$`, r`$21$`, r`$36$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart type avec coefficient négatif`, prompt: r`On donne $\sigma(X)=0{,}5$. Quelle est la valeur de $\sigma(-4X+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Retrouver $V(X)$`, prompt: r`On donne $V(2X+1)=12$. Alors $V(X)$ vaut :`, type: "qcm", options: [r`$12$`, r`$3$`, r`$6$`, r`$24$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Variance nulle`, prompt: r`Si $V(X)=0$, a-t-on $P(X=E(X))=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Conséquences avec $V(X)=4$`, prompt: r`On donne $V(X)=4$ et $\sigma(X)=2$. Cocher les affirmations vraies.`, type: "multi", options: [r`$V(3X+1)=36$`, r`$V(X-7)=11$`, r`$\sigma(-2X+3)=4$`, r`$V(2X)=16$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Retrouver un écart type`, prompt: r`On donne $\sigma(3X-2)=12$. Quelle est la valeur de $\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Retrouver une variance`, prompt: r`On donne $V(2X+5)=28$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Variance à partir de l'écart type transformé`, prompt: r`On donne $\sigma(2X-1)=6$. Alors $V(X)$ vaut :`, type: "qcm", options: [r`$3$`, r`$6$`, r`$9$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Variance de $2X$`, prompt: r`Si $V(2X)=8$, a-t-on $V(X)=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur la transformation affine`, prompt: r`On donne $V(2X+1)=20$. Cocher les affirmations vraies.`, type: "multi", options: [r`$V(X)=20$`, r`$V(X)=5$`, r`$\sigma(X)=\sqrt5$`, r`$\sigma(2X+1)=2\sqrt5$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Écart type d'un gain transformé`, prompt: r`On donne $\sigma(2X-1)=10$ et $Y=3X+4$. Quelle est la valeur de $\sigma(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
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
  "1re-variables-aleatoires-p9-s0": [
    { title: r`Écrire la loi sous forme de tableau`, prompt: r`Pour donner la loi d'une variable aléatoire $X$, que doit-on écrire ?`, type: "qcm", options: [r`un tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$`, r`seulement la valeur de l'espérance $E(X)$`, r`seulement une phrase décrivant l'expérience réalisée, sans aucune valeur numérique`, r`seulement la valeur de la variance $V(X)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des probabilités d'une loi`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0.2$, $P(X=1)=0.5$ et $P(X=2)=a$. Quelle est la valeur de $a$ pour que la loi de $X$ soit valide ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`L'espérance est-elle une issue ?`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$, et son espérance vaut $E(X)=0.8$. Que peut-on dire ?`, type: "qcm", options: [r`$X$ prend nécessairement la valeur $0.8$`, r`l'espérance est une moyenne pondérée, elle n'est pas forcément une valeur prise par $X$`, r`l'espérance d'une variable aléatoire doit toujours être égale à l'une des valeurs qu'elle peut prendre`, r`$X$ ne peut pas avoir une espérance égale à $0.8$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Erreurs à éviter dans la loi d'une variable`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La loi d'une variable aléatoire $X$ se présente sous forme de tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$.`, r`La somme des probabilités d'une loi doit valoir exactement $1$.`, r`L'espérance $E(X)$ est une moyenne pondérée et n'est pas nécessairement une valeur prise par $X$.`, r`Il suffit de donner $E(X)$ pour décrire complètement la loi de $X$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer une probabilité manquante`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0.1$, $P(X=1)=0.6$ et $P(X=2)=b$. Quelle est la valeur de $b$ ?`, type: "short", answer: { type: "short", accepted: ["0.3", "3/10"] }, difficulty: 2 },
    { title: r`Calcul de E(X²)`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0.2$, $P(X=1)=0.4$ et $P(X=2)=0.4$. Quelle est la valeur de $E(X^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Comparer E(X²) et (E(X))²`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=0.8$ et $E(X^2)=1$. Que vaut $V(X)$ ?`, type: "qcm", options: [r`$V(X)=1.8$`, r`$V(X)=0.2$`, r`$V(X)=0.36$`, r`$V(X)=0.64$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance, écart type et transformations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La variance d'une variable aléatoire est toujours positive ou nulle.`, r`L'écart type est la racine carrée de la variance.`, r`Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$.`, r`Pour tous réels $a$ et $b$, on a $V(aX+b)=aV(X)+b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Écart type d'une variable transformée`, prompt: r`Une variable aléatoire $X$ a pour variance $V(X)=4$. Quelle est la valeur de l'écart type $\sigma(3X+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Variance d'une variable transformée`, prompt: r`Une variable aléatoire $X$ a pour variance $V(X)=5$. Quelle est la valeur de $V(2X+3)$ ?`, type: "short", answer: { type: "short", accepted: ["20"] }, difficulty: 3 },
    { title: r`Variance après transformation affine`, prompt: r`Une variable aléatoire $X$ a pour variance $V(X)=2.5$. Quelle est la valeur de $V(4X-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Loi de Bernoulli ou loi binomiale`, prompt: r`On lance une pièce équilibrée une seule fois et on note $X$ le nombre de Pile obtenus. Alors :`, type: "qcm", options: [r`$X$ suit la loi binomiale $\mathcal{B}(2\,;\,0.5)$`, r`$X$ suit la loi binomiale $\mathcal{B}(0.5\,;\,1)$ car une seule épreuve est réalisée avec une probabilité de succès égale à $0.5$`, r`$X$ suit la loi binomiale $\mathcal{B}(1\,;\,1)$`, r`$X$ suit la loi de Bernoulli de paramètre $p=0.5$, cas particulier de $\mathcal{B}(1\,;\,0.5)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître les pièges de modélisation`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Des tirages sans remise ne relèvent pas d'un schéma de Bernoulli car les épreuves ne sont pas indépendantes.`, r`Une variable qui compte le nombre d'essais nécessaires pour obtenir le premier succès ne suit pas une loi binomiale car $n$ n'est pas fixé à l'avance.`, r`Si la probabilité de succès change à chaque épreuve, la loi binomiale ne s'applique pas.`, r`La loi binomiale s'applique dès que chaque épreuve a deux issues, même sans indépendance.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`On répète $10$ fois une épreuve à deux issues de probabilité de succès $p=0.05$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X\ge1)$, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.401 }, difficulty: 4 },
    { title: r`Probabilité d'au plus un succès`, prompt: r`On répète $3$ fois une épreuve à deux issues de probabilité de succès $p=0.2$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur exacte de $P(X\le1)$ ?`, type: "short", answer: { type: "short", accepted: ["0.896", "112/125"] }, difficulty: 4 },
    { title: r`Paramètres et exposants dans la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(5\,;\,0.3)$. Quelle expression donne $P(X=2)$ ?`, type: "qcm", options: [r`$\binom52\times0.3^2\times0.7^3$`, r`$\binom52\times0.3^3\times0.7^2$`, r`$\binom52\times0.3^2\times0.7^5$`, r`$\frac52\times0.3^2\times0.7^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Inégalités et arrondis`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`« Au moins $k$ succès » signifie $X\ge k$ et se calcule par $1-P(X\le k-1)$.`, r`« Au plus $k$ succès » signifie $X\le k$ et se calcule par $P(X=0)+\cdots+P(X=k)$.`, r`Il faut garder les valeurs exactes jusqu'au bout et préciser le rang de l'arrondi, par exemple « à $10^{-3}$ près ».`, r`On peut arrondir dès le premier calcul intermédiaire sans modifier le résultat final.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calcul exact puis arrondi`, prompt: r`On répète $10$ fois une épreuve à deux issues de probabilité de succès $p=0.05$, de façon indépendante. Soit $X$ le nombre de succès. Quelle est la valeur de $P(X=1)$, arrondie à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.315 }, difficulty: 5 },
    { title: r`Écart type après transformation`, prompt: r`Une variable aléatoire $X$ a pour écart type $\sigma(X)=3$. Quelle est la valeur de $\sigma(2X-5)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Vérification finale d'une loi`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$ et $2$ avec $P(X=0)=0.25$, $P(X=1)=0.5$ et $P(X=2)=0.25$. Quelle est la valeur de $V(X)$ ?`, type: "short", answer: { type: "short", accepted: ["0.5", "1/2"] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s0": [
    { title: r`Calculer $\binom{6}{2}$`, prompt: r`Que vaut le coefficient binomial $\binom{6}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Symétrie $\binom{9}{4}=\binom{9}{5}$`, prompt: r`Vrai ou faux : $\binom{9}{4}=\binom{9}{5}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer $\binom{8}{3}$`, prompt: r`Que vaut $\binom{8}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 1 },
    { title: r`Calculer $\binom{7}{3}$`, prompt: r`Que vaut le coefficient binomial $\binom{7}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 1 },
    { title: r`Reconnaître la relation de Pascal`, prompt: r`Pour $1\le k\le n$, laquelle des égalités suivantes est la relation de Pascal ?`, type: "qcm", options: [r`$\binom{n}{k}=\binom{n}{n-k}$`, r`$\binom{n+1}{k}=\binom{n}{k-1}+\binom{n+1}{k-1}$`, r`$\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$`, r`$\binom{n+1}{k}=\binom{n}{k}+\binom{n}{k+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $\binom{10}{4}$`, prompt: r`Que vaut $\binom{10}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 2 },
    { title: r`Symétrie $\binom{12}{5}=\binom{12}{7}$`, prompt: r`Vrai ou faux : $\binom{12}{5}=\binom{12}{7}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Somme $\binom{11}{5}+\binom{11}{6}$`, prompt: r`En utilisant la relation de Pascal, que vaut $\binom{11}{5}+\binom{11}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 924 }, difficulty: 2 },
    { title: r`Égalités vraies avec les coefficients binomiaux`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\binom{10}{3}=\binom{10}{7}$`, r`$\binom{9}{4}=\binom{8}{3}+\binom{8}{4}$`, r`$\binom{12}{5}+\binom{12}{6}=\binom{13}{6}$`, r`$\binom{7}{2}=\binom{7}{0}+\binom{6}{1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $\binom{9}{2}+\binom{9}{3}$`, prompt: r`Que vaut $\binom{9}{2}+\binom{9}{3}$ ?`, type: "qcm", options: [r`$84$`, r`$120$`, r`$126$`, r`$72$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer $\binom{13}{5}$`, prompt: r`Que vaut le coefficient binomial $\binom{13}{5}$ ?`, type: "numeric", answer: { type: "numeric", value: 1287 }, difficulty: 3 },
    { title: r`Relation de Pascal avec $n-1$`, prompt: r`Vrai ou faux : pour $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Décomposer $\binom{15}{7}$ par Pascal`, prompt: r`Laquelle des égalités suivantes donne correctement $\binom{15}{7}$ par la relation de Pascal ?`, type: "qcm", options: [r`$\binom{15}{7}=\binom{14}{6}+\binom{14}{8}$`, r`$\binom{15}{7}=\binom{14}{6}+\binom{14}{7}$`, r`$\binom{15}{7}=\binom{14}{7}+\binom{14}{8}$`, r`$\binom{15}{7}=\binom{15}{6}+\binom{15}{7}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Formes équivalentes de la relation de Pascal`, prompt: r`Pour $n\ge 1$ et $1\le k\le n$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$`, r`$\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$`, r`$\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$`, r`$\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme téléscopique $\sum_{j=0}^{4}\binom{5+j}{5}$`, prompt: r`En utilisant la relation de Pascal, que vaut $\sum_{j=0}^{4}\binom{5+j}{5}$ ?`, type: "qcm", options: [r`$126$`, r`$252$`, r`$210$`, r`$330$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Calculer $\binom{16}{6}$`, prompt: r`Que vaut le coefficient binomial $\binom{16}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 8008 }, difficulty: 4 },
    { title: r`Somme des coefficients binomiaux intermédiaires`, prompt: r`Vrai ou faux : pour $n\ge 1$, on a $\binom{n}{1}+\binom{n}{2}+\cdots+\binom{n}{n-1}=2^n-2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Somme $\sum_{k=1}^{10}\binom{k}{1}$`, prompt: r`En utilisant la relation de Pascal, que vaut $\sum_{k=1}^{10}\binom{k}{1}$ ?`, type: "numeric", answer: { type: "numeric", value: 55 }, difficulty: 5 },
    { title: r`Formule du bâton de hockey`, prompt: r`Pour $n\ge 0$ et $k\ge 0$, que vaut $\sum_{j=0}^{k}\binom{n+j}{n}$ ?`, type: "qcm", options: [r`$\binom{n+k}{n}$`, r`$\binom{n+k+1}{n}$`, r`$\binom{n+k}{n+1}$`, r`$\binom{n+k+1}{n+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur le triangle de Pascal`, prompt: r`Parmi les affirmations suivantes sur les coefficients binomiaux, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{j=0}^{k}\binom{n+j}{n}=\binom{n+k+1}{n+1}$`, r`$\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`Chaque ligne du triangle de Pascal commence et se termine par $1$.`, r`$\binom{n}{k}+\binom{n}{k+1}=\binom{n+1}{k}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s1": [
    { title: r`Calculer $\sum_{k=0}^{5}\binom{5}{k}$`, prompt: r`Que vaut la somme $\sum_{k=0}^{5}\binom{5}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Somme de tous les coefficients binomiaux`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n}\binom{n}{k}=2^n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Somme alternée pour $n=7$`, prompt: r`Que vaut la somme alternée $\sum_{k=0}^{7}(-1)^k\binom{7}{k}$ ?`, type: "qcm", options: [r`$0$`, r`$128$`, r`$64$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $2\binom{6}{2}$`, prompt: r`En utilisant l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$, que vaut $2\binom{6}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Identité $k\binom{n}{k}$`, prompt: r`Pour $1\le k\le n$, à quoi est égal $k\binom{n}{k}$ ?`, type: "qcm", options: [r`$n\binom{n}{k-1}$`, r`$n\binom{n-1}{k-1}$`, r`$k\binom{n-1}{k-1}$`, r`$(n-1)\binom{n}{k-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $\sum_{k=0}^{8}\binom{8}{k}$`, prompt: r`Que vaut la somme $\sum_{k=0}^{8}\binom{8}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 256 }, difficulty: 2 },
    { title: r`Somme alternée nulle pour $n\ge 1$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Calculer $4\binom{10}{4}$`, prompt: r`En utilisant $k\binom{n}{k}=n\binom{n-1}{k-1}$, que vaut $4\binom{10}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 840 }, difficulty: 2 },
    { title: r`Identités vraies sur les coefficients binomiaux`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{7}\binom{7}{k}=128$`, r`$\sum_{k=0}^{7}(-1)^k\binom{7}{k}=0$`, r`$k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$`, r`$\sum_{k=0}^{n}\binom{n}{k}=2^{n-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $\sum_{k=1}^{5}k\binom{5}{k}$`, prompt: r`Que vaut la somme $\sum_{k=1}^{5}k\binom{5}{k}$ ?`, type: "qcm", options: [r`$160$`, r`$32$`, r`$80$`, r`$40$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer $\sum_{k=1}^{10}k\binom{10}{k}$`, prompt: r`En dérivant ou en utilisant l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$, calculer $\sum_{k=1}^{10}k\binom{10}{k}$.`, type: "numeric", answer: { type: "numeric", value: 5120 }, difficulty: 3 },
    { title: r`Somme pondérée par $k$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Calculer $\sum_{k=1}^{6}k\binom{6}{k}$`, prompt: r`Que vaut la somme $\sum_{k=1}^{6}k\binom{6}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 192 }, difficulty: 4 },
    { title: r`Sommes pondérées et identité de la dérivée`, prompt: r`Pour $n\ge 1$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$`, r`$\sum_{k=1}^{n}k\binom{n}{k}=n\,2^n$`, r`$\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`$k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Calculer $\sum_{k=1}^{4}k\binom{4}{k}$`, prompt: r`Que vaut la somme $\sum_{k=1}^{4}k\binom{4}{k}$ ?`, type: "qcm", options: [r`$16$`, r`$48$`, r`$64$`, r`$32$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calculer $\sum_{k=0}^{4}(2k+1)\binom{4}{k}$`, prompt: r`En séparant la somme en deux, calculer $\sum_{k=0}^{4}(2k+1)\binom{4}{k}$.`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 4 },
    { title: r`Somme alternée et somme totale`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a à la fois $\sum_{k=0}^{n}\binom{n}{k}=2^n$ et $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Calculer $\sum_{k=1}^{5}k^2\binom{5}{k}$`, prompt: r`En écrivant $k^2\binom{n}{k}=kn\binom{n-1}{k-1}$ puis en posant $j=k-1$, calculer $\sum_{k=1}^{5}k^2\binom{5}{k}$.`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 5 },
    { title: r`Somme alternée pour $n=5$`, prompt: r`Que vaut la somme $\sum_{k=0}^{5}(-1)^k\binom{5}{k}$ ?`, type: "qcm", options: [r`$32$`, r`$0$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur les identités binomiales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ pour $n\ge 1$`, r`$k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$`, r`$\sum_{k=1}^{n}k\binom{n}{k}=n\,2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s2": [
    { title: r`Coefficient de $x^3$ dans $(x+1)^6$`, prompt: r`Dans le développement de $(x+1)^6$, quel est le coefficient de $x^3$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Développement de $(a+b)^3$ par la formule du binôme`, prompt: r`Vrai ou faux : $(a+b)^3=a^3+3a^2b+3ab^2+b^3$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Coefficient de $x^2$ dans $(x+2)^5$`, prompt: r`Dans le développement de $(x+2)^5$, quel est le coefficient de $x^2$ ?`, type: "qcm", options: [r`$80$`, r`$40$`, r`$10$`, r`$32$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient de $x$ dans $(x+1)^7$`, prompt: r`Dans le développement de $(x+1)^7$, quel est le coefficient de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Nombre de termes dans $(a+b)^5$`, prompt: r`Combien de termes comporte le développement de $(a+b)^5$ ?`, type: "qcm", options: [r`$5$`, r`$6$`, r`$4$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient de $x^3$ dans $(x-2)^5$`, prompt: r`Dans le développement de $(x-2)^5$, quel est le coefficient de $x^3$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Coefficient de $x^4$ dans $(x+1)^7$`, prompt: r`Vrai ou faux : dans le développement de $(x+1)^7$, le coefficient de $x^4$ vaut $\binom{7}{4}=35$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Coefficient de $x^2$ dans $(3x+1)^4$`, prompt: r`Dans le développement de $(3x+1)^4$, quel est le coefficient de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 2 },
    { title: r`Affirmations vraies sur le binôme de Newton`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(x+1)^4=x^4+4x^3+6x^2+4x+1$`, r`$(a-b)^3=a^3-3a^2b+3ab^2-b^3$`, r`$(a+b)^3=a^3+b^3$`, r`Dans $(x+1)^5$, le coefficient de $x^2$ est $10$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Coefficient de $x^3$ dans $(x-1)^6$`, prompt: r`Dans le développement de $(x-1)^6$, quel est le coefficient de $x^3$ ?`, type: "qcm", options: [r`$20$`, r`$-15$`, r`$-20$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Terme constant de $(x^2-\frac{1}{x})^6$`, prompt: r`Dans le développement de $(x^2-\frac{1}{x})^6$, quel est le terme constant (coefficient de $x^0$) ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Somme des coefficients de $(x+1)^n$`, prompt: r`Vrai ou faux : dans le développement de $(x+1)^n$, la somme des coefficients vaut $2^n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Calculer $\sum_{k=0}^{5}\binom{5}{k}3^k$`, prompt: r`En utilisant la formule du binôme, calculer $\sum_{k=0}^{5}\binom{5}{k}3^k$.`, type: "numeric", answer: { type: "numeric", value: 1024 }, difficulty: 4 },
    { title: r`Propriétés du développement de $(a+b)^n$`, prompt: r`Pour tout entier $n\ge 1$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`Dans $(1+x)^n$, le coefficient de $x^k$ est $\binom{n}{k}$.`, r`$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^kb^{n-k}$`, r`$(a+b)^n=a^n+b^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient de $x^2$ dans $(2x-3)^5$`, prompt: r`Dans le développement de $(2x-3)^5$, quel est le coefficient de $x^2$ ?`, type: "qcm", options: [r`$1080$`, r`$-270$`, r`$720$`, r`$-1080$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Coefficient de $x$ dans $(x^2+\frac{2}{x})^5$`, prompt: r`Dans le développement de $(x^2+\frac{2}{x})^5$, quel est le coefficient de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 4 },
    { title: r`Somme alternée $\sum_{k=0}^{n}(-1)^k 2^k\binom{n}{k}$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n}(-1)^k 2^k\binom{n}{k}=(-1)^n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Coefficient de $x^4$ dans $(1+x)^6+(1-x)^6$`, prompt: r`Quel est le coefficient de $x^4$ dans le développement de $(1+x)^6+(1-x)^6$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 5 },
    { title: r`Coefficient de $x^2$ dans $(x+\frac{1}{x})^8$`, prompt: r`Dans le développement de $(x+\frac{1}{x})^8$, quel est le coefficient de $x^2$ ?`, type: "qcm", options: [r`$70$`, r`$56$`, r`$28$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur les sommes binomiales pondérées`, prompt: r`Pour tout entier $n\ge 1$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}3^k=4^n$`, r`$\sum_{k=0}^{n}\binom{n}{k}2^k=3^n$`, r`$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$`, r`$\sum_{k=0}^{n}\binom{n}{k}2^k=2^{n+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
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
  "1re-variables-aleatoires-p10-s6": [
    { title: r`Appliquer Markov avec $E(X)=6$ et $a=10$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=6$. Que vaut le majorant $\frac{E(X)}{a}$ donné par l'inégalité de Markov pour $P(X\ge 10)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Hypothèse de positivité de l'inégalité de Markov`, prompt: r`Vrai ou faux : l'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ s'applique à toute variable aléatoire $X$, même si elle prend des valeurs négatives.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Appliquer Markov avec $E(X)=12$ et $a=20$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=12$. Que vaut le majorant de Markov pour $P(X\ge 20)$ ?`, type: "qcm", options: [r`$0,4$`, r`$0,6$`, r`$0,8$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appliquer Markov avec $E(X)=5$ et $a=25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=5$. Que vaut le majorant $\frac{E(X)}{a}$ donné par l'inégalité de Markov pour $P(X\ge 25)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Expression du majorant de Markov`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles et $a>0$. Par quelle quantité l'inégalité de Markov majore-t-elle $P(X\ge a)$ ?`, type: "qcm", options: [r`$\frac{a}{E(X)}$`, r`$E(X)\times a$`, r`$\frac{E(X)}{a}$`, r`$1-\frac{E(X)}{a}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Appliquer Markov avec $E(X)=21$ et $a=30$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=21$. Que vaut le majorant de Markov pour $P(X\ge 30)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Cas d'une espérance nulle`, prompt: r`Vrai ou faux : si $X$ est une variable aléatoire à valeurs positives ou nulles telle que $E(X)=0$, alors $P(X\ge a)=0$ pour tout $a>0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=15$. Quelle est la plus petite valeur de $a>0$ telle que le majorant de Markov de $P(X\ge a)$ soit inférieur ou égal à $0,25$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Propriétés vraies de l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov s'applique aux variables qui prennent des valeurs positives ou nulles.`, r`Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Le majorant $\frac{E(X)}{a}$ peut dépasser $1$, auquel cas il n'apporte rien par rapport à l'inégalité triviale $P(X\ge a)\le 1$.`, r`L'inégalité de Markov s'applique à toute variable aléatoire sans condition de signe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Appliquer Markov avec $E(X)=4$ et $a=5$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=4$. Que vaut le majorant de Markov pour $P(X\ge 5)$ ?`, type: "qcm", options: [r`$0,2$`, r`$0,5$`, r`$1,25$`, r`$0,8$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majorer la probabilité de dépasser $20$ défauts`, prompt: r`Une usine produit en moyenne $12$ défauts par jour. On note $X$ le nombre de défauts produits un jour donné, variable à valeurs positives ou nulles d'espérance $12$. Donner le majorant de Markov de $P(X\ge 20)$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Inégalité de Markov pour une loi binomiale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n$ et $p$, alors pour tout $a>0$, $P(X\ge a)\le\frac{np}{a}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,05$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=10$. Quelle est la plus petite valeur de $a>0$ telle que le majorant de Markov de $P(X\ge a)$ soit inférieur ou égal à $0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 4 },
    { title: r`Affirmations vraies sur l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Si $X\ge 0$ et $E(X)=50$, alors $P(X\ge 200)\le 0,25$.`, r`L'inégalité de Markov s'applique telle quelle à la variable $X-E(X)$ sans hypothèse supplémentaire.`, r`Si $X\ge 0$ et $E(X)=4$, alors $P(X\ge 8)\le 0,5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Comparer la borne de Markov à la valeur exacte`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=30$. Quelle inégalité peut-on affirmer pour $P(X\ge 50)$ ?`, type: "qcm", options: [r`$P(X\ge 50)\le 0,6$`, r`$P(X\ge 50)\ge 0,6$`, r`$P(X\ge 50)\le 0,4$`, r`$P(X\ge 50)=0,6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Majorant de Markov pour une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire qui prend les valeurs $0$, $2$ et $10$ avec les probabilités respectives $0,6$, $0,3$ et $0,1$. Que vaut le majorant de Markov de $P(X\ge 10)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 4 },
    { title: r`Exactitude de l'inégalité de Markov`, prompt: r`Vrai ou faux : l'inégalité de Markov donne toujours la valeur exacte de $P(X\ge a)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,05$ avec $E(X)=25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=25$. Quelle est la plus petite valeur de $a>0$ telle que l'inégalité de Markov garantisse $P(X\ge a)\le 0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 5 },
    { title: r`Condition sur $a$ pour un majorant borné`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=6$. Pour quelles valeurs de $a>0$ le majorant de Markov de $P(X\ge a)$ est-il inférieur ou égal à $0,3$ ?`, type: "qcm", options: [r`$a\le 20$`, r`$a\ge 0,05$`, r`$a\ge 20$`, r`$a\le 0,3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov exige que $X$ prenne des valeurs positives ou nulles.`, r`Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors $P(X\ge 80)\le 0,625$.`, r`Si $X\ge 0$ et $E(X)=8$, alors l'inégalité de Markov donne $P(X\ge 2)\le 0,25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s7": [
    { title: r`Appliquer Tchebychev avec $E(X)=10$, $V(X)=4$ et $\delta=4$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=4$. Que vaut le majorant $\frac{V(X)}{\delta^2}$ donné par l'inégalité de Bienaymé-Tchebychev pour $P(|X-10|\ge 4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Validité de Tchebychev pour $P(|X-E(X)|\ge\delta)$`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ d'espérance et de variance finies et tout $\delta>0$, on a $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$, sans condition de signe sur $X$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Appliquer Tchebychev avec $E(X)=50$, $V(X)=16$ et $\delta=8$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=50$ et $V(X)=16$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-50|\ge 8)$ ?`, type: "qcm", options: [r`$1$`, r`$0,5$`, r`$0,25$`, r`$0,0625$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Appliquer Tchebychev avec $E(X)=0$, $V(X)=20$ et $\delta=5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=0$ et $V(X)=20$. Que vaut le majorant $\frac{V(X)}{\delta^2}$ donné par l'inégalité de Bienaymé-Tchebychev pour $P(|X|\ge 5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Reconnaître l'inégalité de Bienaymé-Tchebychev`, prompt: r`Pour une variable aléatoire $X$ d'espérance et de variance finies et $\delta>0$, laquelle des inégalités suivantes est l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta}$`, r`$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$`, r`$P(|X-E(X)|\ge\delta)\ge\frac{V(X)}{\delta^2}$`, r`$P(|X-E(X)|\le\delta)\le\frac{V(X)}{\delta^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minorer $P(|X-20|<6)$ avec $V(X)=36$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=20$ et $V(X)=36$. Que vaut la minoration $1-\frac{V(X)}{\delta^2}$ de $P(|X-20|<6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Forme équivalente de l'inégalité de Tchebychev`, prompt: r`Vrai ou faux : pour tout réel $\delta>0$, on a $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Appliquer Tchebychev avec $E(X)=10$, $V(X)=5$ et $\delta=5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=5$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-10|\ge 5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Propriétés vraies de l'inégalité de Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$.`, r`L'inégalité de Bienaymé-Tchebychev exige que $X$ prenne des valeurs positives ou nulles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Appliquer Tchebychev à une loi binomiale $n=100$, $p=0,5$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=100$ et $p=0,5$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-50|\ge 20)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,5$`, r`$0,125$`, r`$0,0625$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minorer $P(41\le X\le 59)$ pour $X\sim\mathcal{B}(100\,;\,0,5)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=100$ et $p=0,5$. En utilisant l'inégalité de Bienaymé-Tchebychev, donner une minoration de $P(41\le X\le 59)$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Démonstration de Tchebychev par Markov`, prompt: r`Vrai ou faux : l'inégalité de Bienaymé-Tchebychev se déduit de l'inégalité de Markov appliquée à la variable $Y=(X-E(X))^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Minorer $P(38<X<62)$ avec $E(X)=50$ et $V(X)=16$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=50$ et $V(X)=16$. Donner la minoration de $P(38<X<62)$ fournie par l'inégalité de Bienaymé-Tchebychev, arrondie à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 0.8889 }, difficulty: 4 },
    { title: r`Affirmations vraies sur Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev s'obtient en appliquant l'inégalité de Markov à $Y=(X-E(X))^2$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge\frac{V(X)}{\delta^2}$.`, r`Si $V(X)=100$ et $\delta=10$, le majorant $\frac{V(X)}{\delta^2}$ vaut $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Minorer $P(180<X<220)$ pour $X\sim\mathcal{B}(400\,;\,0,5)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=400$ et $p=0,5$. Que vaut la minoration de $P(180<X<220)$ fournie par l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$0,75$`, r`$0,25$`, r`$0,5$`, r`$0,9375$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minorer $P(|X-300|<50)$ pour $X\sim\mathcal{B}(1000\,;\,0,3)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=1000$ et $p=0,3$. Que vaut la minoration de $P(|X-300|<50)$ fournie par l'inégalité de Bienaymé-Tchebychev ?`, type: "numeric", answer: { type: "numeric", value: 0.916 }, difficulty: 4 },
    { title: r`Minoration de $P(40<X<60)$ pour $X\sim\mathcal{B}(100\,;\,0,5)$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors l'inégalité de Bienaymé-Tchebychev donne $P(40<X<60)\ge 0,75$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Plus petit $\delta$ pour un majorant $\le 0,25$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=9$. Quelle est la plus petite valeur entière de $\delta>0$ telle que le majorant $\frac{V(X)}{\delta^2}$ de $P(|X-10|\ge\delta)$ soit inférieur ou égal à $0,25$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Plus petit $\delta$ pour un majorant $\le 0,01$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=100$ et $V(X)=25$. Quelle est la plus petite valeur de $\delta>0$ telle que le majorant $\frac{V(X)}{\delta^2}$ de $P(|X-100|\ge\delta)$ soit inférieur ou égal à $0,01$ ?`, type: "qcm", options: [r`$5$`, r`$25$`, r`$50$`, r`$2500$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur l'inégalité de Bienaymé-Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev est une conséquence de l'inégalité de Markov appliquée à $(X-E(X))^2$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Si $V(X)=9$ et $\delta=3$, alors $P(|X-E(X)|\ge 3)\le 1$, ce qui n'apporte aucune information.`, r`L'inégalité de Bienaymé-Tchebychev donne une minoration de $P(|X-E(X)|\ge\delta)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s8": [
    { title: r`Espérance de la fréquence $F_n$ pour $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$ la fréquence des succès. Pour $p=0,4$, que vaut $E(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Espérance de $F_n$ pour tout $n$ et tout $p$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$ et tout $p\in[0;1]$, si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $E(F_n)=p$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Variance de $F_n$ pour $p=0,5$ et $n=100$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $n=100$, que vaut $V(F_n)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,0025$`, r`$0,025$`, r`$25$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance de $F_n$ pour $p=0,3$ et $n=50$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,3$ et $n=50$, que vaut $V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0042 }, difficulty: 1 },
    { title: r`Formule de la variance de $F_n$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. À quoi est égale $V(F_n)$ ?`, type: "qcm", options: [r`$\frac{p(1-p)}{n^2}$`, r`$np(1-p)$`, r`$\frac{p(1-p)}{n}$`, r`$\frac{p^2}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majorant de Tchebychev pour $p=0,5$, $n=200$, $\varepsilon=0,1$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=200$ et $\varepsilon=0,1$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Limite du majorant de Tchebychev`, prompt: r`Vrai ou faux : pour $p\in[0;1]$ et $\varepsilon>0$ fixés, la quantité $\frac{p(1-p)}{n\varepsilon^2}$ tend vers $0$ lorsque $n$ tend vers $+\infty$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Majorant de Tchebychev pour $p=0,2$, $n=500$, $\varepsilon=0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,2$, $n=500$ et $\varepsilon=0,05$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.128 }, difficulty: 2 },
    { title: r`Propriétés vraies de la fréquence $F_n$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$ pour tout $n\ge 1$.`, r`$V(F_n)=\frac{p(1-p)}{n}$ pour tout $n\ge 1$.`, r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`$V(F_n)$ tend vers $p(1-p)$ quand $n$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majorant de Tchebychev pour $p=0,5$, $n=400$, $\varepsilon=0,1$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=400$ et $\varepsilon=0,1$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,1$`, r`$0,025$`, r`$0,0625$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petit $n$ pour un majorant $\le 0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $\varepsilon=0,1$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 3 },
    { title: r`Inégalité de Tchebychev pour la fréquence $F_n$`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors l'inégalité de Bienaymé-Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$ pour tout $\varepsilon>0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Plus petit $n$ pour un majorant $\le 0,01$ avec $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,4$ et $\varepsilon=0,05$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,01$ ?`, type: "numeric", answer: { type: "numeric", value: 9600 }, difficulty: 4 },
    { title: r`Propriétés de la loi faible des grands nombres`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$V(F_n)=\frac{p(1-p)}{n}$`, r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.`, r`$V(F_n)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`La loi faible des grands nombres affirme que $F_n=p$ pour tout $n$ assez grand.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit $n$ pour $p=0,5$, $\varepsilon=0,02$ et un majorant $\le 0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $\varepsilon=0,02$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,05$ ?`, type: "qcm", options: [r`$12500$`, r`$1250$`, r`$625$`, r`$25000$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus petit $n$ pour $p=0,3$, $\varepsilon=0,1$ et un majorant $\le 0,01$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,3$ et $\varepsilon=0,1$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,01$ ?`, type: "numeric", answer: { type: "numeric", value: 2100 }, difficulty: 4 },
    { title: r`Stabilisation des fréquences`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, la loi faible des grands nombres justifie que la fréquence observée $F_n$ se stabilise autour de $p$ quand $n$ augmente.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Limite de $n\,V(F_n)$ pour $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,4$, que vaut $\lim_{n\to+\infty} n\,V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 5 },
    { title: r`Inégalité obtenue pour $p=0,5$, $n=10000$, $\varepsilon=0,02$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=10000$ et $\varepsilon=0,02$, quelle inégalité obtient-on par l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$P(|F_n-0,5|\ge 0,02)\ge 0,0625$`, r`$P(|F_n-0,5|\le 0,02)\le 0,0625$`, r`$P(|F_n-0,5|\ge 0,02)\le 0,0625$`, r`$P(|F_n-0,5|\ge 0,02)\le 0,9375$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur la loi faible des grands nombres`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`Cette convergence s'obtient en appliquant l'inégalité de Bienaymé-Tchebychev à $F_n$.`, r`Pour $p=0,5$ et $\varepsilon=0,1$, il suffit que $n\ge 2500$ pour que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ soit inférieur ou égal à $0,001$.`, r`$E(F_n)=p$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s0": [
    { title: r`Retrouver une probabilité manquante`, prompt: r`La loi d'une variable aléatoire $X$ donne $P(X=1)=0{,}2$, $P(X=3)=0{,}5$ et $P(X=5)=p$. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Conditions d'une loi de probabilité`, prompt: r`Une variable aléatoire $X$ prend les valeurs $x_1,\ldots,x_m$ avec les probabilités $p_i=P(X=x_i)$. Quelle condition caractérise une loi de probabilité ?`, type: "qcm", options: [r`$\sum_{i=1}^m p_i=0$`, r`$\sum_{i=1}^m p_i=1$ sans autre condition sur les $p_i$`, r`$\sum_{i=1}^m p_i=1$ et $0\le p_i\le 1$ pour tout $i$`, r`$p_i=\frac1m$ pour tout $i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés des probabilités d'une loi`, prompt: r`Vrai ou faux : dans la loi d'une variable aléatoire $X$, les probabilités $p_i=P(X=x_i)$ vérifient $0\le p_i\le 1$ et $\sum_{i=1}^m p_i=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître la loi d'une variable aléatoire`, prompt: r`Pour une variable aléatoire $X$ de loi $(p_i)$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Donner la loi de $X$, c'est donner le tableau des valeurs $x_i$ et des probabilités $p_i=P(X=x_i)$.`, r`Les probabilités $p_i$ vérifient $0\le p_i\le 1$.`, r`La somme des probabilités $p_i$ vaut $1$.`, r`Une probabilité $p_i$ peut être égale à $1{,}2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Compléter une loi à trois valeurs`, prompt: r`La loi de $X$ vérifie $P(X=-1)=0{,}15$, $P(X=0)=0{,}45$ et $P(X=2)=p$. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Probabilité d'une réunion d'issues`, prompt: r`La loi de $X$ est donnée par $P(X=0)=0{,}2$, $P(X=1)=0{,}3$, $P(X=2)=0{,}4$ et $P(X=3)=0{,}1$. Que vaut $100\times P(X\ge 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Somme des probabilités d'une loi`, prompt: r`Vrai ou faux : la somme des probabilités $p_i=P(X=x_i)$ d'une variable aléatoire $X$ peut être différente de $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Compléter une loi avec une probabilité inconnue`, prompt: r`La loi de $X$ vérifie $P(X=1)=0{,}25$, $P(X=2)=0{,}35$ et $P(X=4)=p$. Que vaut $p$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}35$`, r`$0{,}6$`, r`$0{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Exploiter un tableau de loi`, prompt: r`La loi de $X$ est donnée par $P(X=-2)=0{,}1$, $P(X=0)=0{,}3$, $P(X=3)=0{,}4$ et $P(X=5)=0{,}2$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(X\ge 0)=0{,}9$.`, r`$P(X<3)=0{,}4$.`, r`$P(X=0\text{ ou }X=3)=0{,}7$.`, r`$P(X>5)=0{,}2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Loi à quatre valeurs`, prompt: r`La loi de $X$ vérifie $P(X=-3)=0{,}12$, $P(X=0)=0{,}28$, $P(X=2)=0{,}35$ et $P(X=4)=p$. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Probabilité d'une valeur d'une loi`, prompt: r`La loi de $X$ vérifie $P(X=0)=0{,}1$, $P(X=1)=0{,}2$, $P(X=2)=p$ et $P(X=3)=0{,}4$. Que vaut $p$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}4$`, r`$0{,}7$`, r`$0{,}3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Donner la loi d'une variable aléatoire`, prompt: r`Vrai ou faux : pour donner la loi d'une variable aléatoire $X$, il faut indiquer les valeurs $x_i$ prises par $X$ et leurs probabilités $p_i=P(X=x_i)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Probabilité d'un événement de la forme $X\le 1$`, prompt: r`La loi de $X$ est donnée par $P(X=-1)=0{,}05$, $P(X=0)=0{,}15$, $P(X=1)=0{,}25$ et $P(X=2)=0{,}55$. Que vaut $100\times P(X\le 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Calculs de probabilités à partir d'une loi`, prompt: r`La loi de $X$ est donnée par $P(X=0)=0{,}3$, $P(X=1)=0{,}2$, $P(X=2)=0{,}1$ et $P(X=3)=0{,}4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{i} P(X=x_i)=1$.`, r`$P(X\ge 2)=0{,}5$.`, r`$P(X\le 2)=0{,}6$.`, r`$P(X=1\text{ ou }X=2)=0{,}4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Loi proportionnelle à un paramètre`, prompt: r`La loi de $X$ vérifie $P(X=1)=p$, $P(X=2)=2p$ et $P(X=3)=p$. Que vaut $p$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}25$`, r`$0{,}3$`, r`$0{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilité d'un événement $X\ge 1$`, prompt: r`La loi de $X$ est donnée par $P(X=-2)=0{,}2$, $P(X=0)=0{,}25$, $P(X=1)=0{,}35$ et $P(X=4)=0{,}2$. Que vaut $100\times P(X\ge 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 55 }, difficulty: 4 },
    { title: r`Loi incomplète et probabilité $X\ge 1$`, prompt: r`La loi de $X$ vérifie $P(X=-1)=0{,}2$, $P(X=0)=0{,}35$, $P(X=1)=p$ et $P(X=2)=0{,}15$. Que vaut $P(X\ge 1)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}35$`, r`$0{,}45$`, r`$0{,}55$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Probabilité négative`, prompt: r`Vrai ou faux : dans la loi d'une variable aléatoire $X$, on peut avoir $P(X=2)=-0{,}1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Loi à quatre valeurs et probabilité inconnue`, prompt: r`La loi de $X$ vérifie $P(X=-4)=0{,}07$, $P(X=-1)=0{,}13$, $P(X=3)=0{,}44$ et $P(X=6)=p$. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
    { title: r`Probabilité d'un événement $X<3$`, prompt: r`La loi de $X$ est donnée par $P(X=-2)=0{,}1$, $P(X=1)=0{,}35$, $P(X=3)=0{,}3$ et $P(X=5)=0{,}25$. Que vaut $P(X<3)$ ?`, type: "qcm", options: [r`$0{,}45$`, r`$0{,}55$`, r`$0{,}3$`, r`$0{,}75$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s1": [
    { title: r`Espérance d'une loi à trois valeurs`, prompt: r`La loi d'une variable aléatoire $X$ est donnée par $P(X=-2)=0{,}2$, $P(X=0)=0{,}3$ et $P(X=3)=0{,}5$. Que vaut $10\times E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Espérance d'une variable constante`, prompt: r`Soit $c$ un nombre réel et $X$ la variable aléatoire constante égale à $c$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$0$`, r`$c$`, r`$1$`, r`$c^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ajouter une constante à une variable aléatoire`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(X+3)=E(X)+3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés de linéarité de l'espérance`, prompt: r`Pour une variable aléatoire $X$ et des nombres réels $a$ et $b$, lesquelles des affirmations suivantes sont toujours vraies ?`, type: "multi", options: [r`$E(aX+b)=aE(X)+b$`, r`$E(X+4)=E(X)+4$`, r`$E(2X)=2E(X)$`, r`$E(X^2)=\bigl(E(X)\bigr)^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Espérance d'une loi à deux valeurs`, prompt: r`La loi de $X$ vérifie $P(X=2)=0{,}5$ et $P(X=5)=0{,}5$. Que vaut $100\times E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 350 }, difficulty: 2 },
    { title: r`Calculer une espérance à quatre valeurs`, prompt: r`La loi de $X$ est donnée par $P(X=-1)=0{,}1$, $P(X=0)=0{,}2$, $P(X=2)=0{,}4$ et $P(X=5)=0{,}3$. Que vaut $10\times E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 2 },
    { title: r`Espérance d'une transformation affine`, prompt: r`On sait que $E(X)=2$. On pose $Y=3X-4$. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Espérance de l'opposé`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(-X)=-E(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Appliquer la linéarité à des valeurs numériques`, prompt: r`On sait que $E(X)=4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(2X)=8$`, r`$E(X-5)=-1$`, r`$E(-X)=4$`, r`$E(3X+1)=13$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Rechercher la probabilité d'équité`, prompt: r`Un jeu consiste à gagner $8$ euros avec la probabilité $p$ et à perdre $2$ euros avec la probabilité $1-p$. Le jeu est équitable. Que vaut $100p$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Déterminer la constante dans une transformation affine`, prompt: r`On sait que $E(X)=2$ et que $E(3X+b)=10$, où $b$ est un nombre réel. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Caractériser un jeu équitable`, prompt: r`Vrai ou faux : si l'espérance du gain net d'un jeu est égale à $0$, alors le jeu est équitable. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Affirmations sur une variable d'espérance connue`, prompt: r`On sait que $E(X)=4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X-4)=0$`, r`$E(-X)=-4$`, r`$E(2X+1)=9$`, r`$E(X^2)=16$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Définition d'un jeu équitable`, prompt: r`Un jeu est équitable si et seulement si :`, type: "qcm", options: [r`$E(\text{gain net})=1$`, r`$E(\text{gain brut})=0$`, r`$E(\text{gain net})=0$`, r`$E(\text{gain net})>0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Gain net d'un jeu payant`, prompt: r`Un jeu coûte $5$ euros. Le gain brut $G$ prend la valeur $0$ avec la probabilité $0{,}8$ et la valeur $20$ avec la probabilité $0{,}2$. Que vaut l'espérance du gain net $G-5$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Deux transformations successives`, prompt: r`On sait que $E(2X+3)=11$. Que vaut $E(-X+5)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Égalité vraie pour une espérance donnée`, prompt: r`On sait que $E(X)=3$. Laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$E(2X-1)=5$`, r`$E(2X-1)=6$`, r`$E(X^2)=9$`, r`$E\left(\frac{1}{X}\right)=\frac{1}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Espérance nulle et variable certaine`, prompt: r`Vrai ou faux : si $E(X)=0$, alors $X$ est nécessairement égale à $0$ avec certitude. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Analyser l'équité d'un jeu`, prompt: r`Un jeu coûte $4$ euros. Le gain brut $G$ prend les valeurs $0$, $5$ et $10$ avec les probabilités respectives $0{,}5$, $0{,}3$ et $0{,}2$. Que peut-on affirmer ?`, type: "qcm", options: [r`Le jeu est équitable car $E(G)=4$.`, r`Le jeu est défavorable au joueur car $E(G-4)=-0{,}5$.`, r`Le jeu est favorable au joueur car $E(G-4)=0{,}5$.`, r`Le jeu est équitable car $E(G-4)=0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Espérance d'une transformation affine complète`, prompt: r`La loi de $X$ est donnée par $P(X=-1)=0{,}2$, $P(X=2)=0{,}5$ et $P(X=6)=0{,}3$. On pose $Y=4X-3$. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$10{,}4$`, r`$13{,}4$`, r`$2{,}6$`, r`$7{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s2": [
    { title: r`Variance d'une loi à deux valeurs`, prompt: r`La loi de $X$ vérifie $P(X=1)=0{,}5$ et $P(X=3)=0{,}5$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de la variance`, prompt: r`Pour une variable aléatoire $X$ prenant les valeurs $x_i$ avec les probabilités $p_i$, la variance $V(X)$ est égale à :`, type: "qcm", options: [r`$\sum_i \bigl(x_i-E(X)\bigr)p_i$`, r`$\sum_i \bigl(x_i-E(X)\bigr)^2p_i$`, r`$\bigl(E(X)\bigr)^2$`, r`$\sum_i x_i^2p_i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signe de la variance`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(X)\ge 0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules de la variance et de l'écart type`, prompt: r`Pour une variable aléatoire $X$, lesquelles des affirmations suivantes sont toujours vraies ?`, type: "multi", options: [r`$V(X)\ge 0$`, r`$\sigma(X)=\sqrt{V(X)}$`, r`$V(X)=E(X^2)-\bigl(E(X)\bigr)^2$`, r`$V(X)=\bigl(E(X)\bigr)^2-E(X^2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une loi symétrique`, prompt: r`La loi de $X$ est donnée par $P(X=-2)=0{,}25$, $P(X=0)=0{,}5$ et $P(X=2)=0{,}25$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Variance par la formule de König-Huygens`, prompt: r`La loi de $X$ vérifie $P(X=0)=0{,}2$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}5$. Que vaut $100\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 61 }, difficulty: 2 },
    { title: r`Variance d'une transformation affine`, prompt: r`On sait que $V(X)=5$. On pose $Y=2X+3$. Que vaut $V(Y)$ ?`, type: "qcm", options: [r`$10$`, r`$13$`, r`$20$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance de l'opposé`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $V(-X)=V(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Exploiter variance et écart type`, prompt: r`On sait que $V(X)=9$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$V(2X)=36$`, r`$\sigma(X)=3$`, r`$V(X+5)=14$`, r`$\sigma(-X)=3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calculer une variance à trois valeurs`, prompt: r`La loi de $X$ est donnée par $P(X=1)=0{,}1$, $P(X=2)=0{,}4$ et $P(X=5)=0{,}5$. Que vaut $100\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 264 }, difficulty: 3 },
    { title: r`Caractériser une variance nulle`, prompt: r`Pour une variable aléatoire $X$, on a $V(X)=0$ si et seulement si :`, type: "qcm", options: [r`$E(X)=0$`, r`$X$ prend au moins deux valeurs distinctes`, r`$\sigma(X)\ne 0$`, r`$X$ est constante`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Variance d'une variable constante`, prompt: r`Vrai ou faux : si $X$ est la variable aléatoire constante égale à $7$, alors $V(X)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Effet des transformations affines sur les écarts types`, prompt: r`On sait que $\sigma(X)=2$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sigma(3X+1)=6$`, r`$\sigma(-2X+5)=4$`, r`$V(3X+1)=36$`, r`$V(-2X+5)=-8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance d'une loi à quatre valeurs`, prompt: r`La loi de $X$ vérifie $P(X=-3)=0{,}1$, $P(X=0)=0{,}3$, $P(X=2)=0{,}4$ et $P(X=5)=0{,}2$. Que vaut $100\times V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 525 }, difficulty: 4 },
    { title: r`Écart type d'une transformation affine`, prompt: r`On sait que $V(X)=4$. On pose $Y=-3X+2$. Que vaut $\sigma(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Écart type par König-Huygens`, prompt: r`La loi de $X$ est donnée par $P(X=1)=0{,}2$, $P(X=3)=0{,}5$ et $P(X=5)=0{,}3$. Que vaut $10\times\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Comparer $E(X^2)$ et $\bigl(E(X)\bigr)^2$`, prompt: r`Pour toute variable aléatoire $X$, laquelle des inégalités ou égalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$E(X^2)=\bigl(E(X)\bigr)^2$`, r`$E(X^2)\ge \bigl(E(X)\bigr)^2$`, r`$E(X^2)\le \bigl(E(X)\bigr)^2$`, r`$\bigl(E(X)\bigr)^2-E(X^2)=V(X)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Égalité entre moments`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, on a $E(X^2)=\bigl(E(X)\bigr)^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Étudier une loi symétrique`, prompt: r`La loi de $X$ vérifie $P(X=1)=0{,}5$ et $P(X=5)=0{,}5$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(X)=3$`, r`$V(X)=4$`, r`$\sigma(X)=2$`, r`$V(X+2)=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart type d'une loi à quatre valeurs`, prompt: r`La loi de $X$ est donnée par $P(X=-2)=0{,}1$, $P(X=0)=0{,}3$, $P(X=2)=0{,}4$ et $P(X=4)=0{,}2$. Que vaut $\sigma(X)$ ?`, type: "qcm", options: [r`$1{,}8$`, r`$3{,}24$`, r`$1{,}4$`, r`$18$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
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
  "1re-variables-aleatoires-p11-s5": [
    { title: r`Calculer un coefficient binomial`, prompt: r`Que vaut le coefficient binomial $\binom{6}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Valeur de $\binom{n}{0}$`, prompt: r`Pour tout entier $n\ge 1$, que vaut $\binom{n}{0}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$n$`, r`$n!$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tous entiers $n$ et $k$ tels que $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Valeurs particulières des coefficients binomiaux`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour tout entier $n\ge 1$ ?`, type: "multi", options: [r`$\binom{n}{0}=1$`, r`$\binom{n}{n}=1$`, r`$\binom{n}{1}=n$`, r`$\binom{n}{2}=n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer $\binom{10}{3}$`, prompt: r`Que vaut le coefficient binomial $\binom{10}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 2 },
    { title: r`Retrouver $n$ à partir de $\binom{n}{2}$`, prompt: r`Soit $n$ un entier tel que $n\ge 2$ et $\binom{n}{2}=28$. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Somme de tous les coefficients binomiaux`, prompt: r`Pour tout entier $n\ge 1$, que vaut $\sum_{k=0}^{n}\binom{n}{k}$ ?`, type: "qcm", options: [r`$n^2$`, r`$2n$`, r`$2^n$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient binomial d'indice $1$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\binom{n}{1}=n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Reconnaître la somme des probabilités binomiales`, prompt: r`Pour un entier $n\ge 1$ et un réel $p$ tel que $0\le p\le 1$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=1$`, r`Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors cette somme vaut $P(X\le n)$.`, r`Cette égalité s'obtient avec la formule du binôme appliquée à $\bigl((1-p)+p\bigr)^n$.`, r`Cette somme est égale à $p^n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Appliquer la relation de Pascal`, prompt: r`Que vaut la somme $\binom{7}{2}+\binom{7}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Identité $k\binom{n}{k}=n\binom{n-1}{k-1}$`, prompt: r`Pour tous entiers $n$ et $k$ tels que $1\le k\le n$, que vaut $k\binom{n}{k}$ ?`, type: "qcm", options: [r`$n\binom{n}{k-1}$`, r`$k\binom{n-1}{k}$`, r`$n\binom{n-1}{k}$`, r`$n\binom{n-1}{k-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme alternée des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Coefficients du développement de $(a+b)^4$`, prompt: r`Dans le développement de $(a+b)^4$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le coefficient de $a^3b$ est $4$.`, r`Le coefficient de $a^2b^2$ est $6$.`, r`Le coefficient de $ab^3$ est $4$.`, r`Le coefficient de $b^4$ est $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Exploiter l'identité $k\binom{n}{k}$`, prompt: r`Que vaut le produit $5\times\binom{7}{5}$ ?`, type: "numeric", answer: { type: "numeric", value: 105 }, difficulty: 4 },
    { title: r`Coefficient d'un terme du binôme`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(x+2)^5$ ?`, type: "qcm", options: [r`$40$`, r`$10$`, r`$20$`, r`$80$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Symétrie avec de grands nombres`, prompt: r`Que vaut le coefficient binomial $\binom{100}{98}$ ?`, type: "numeric", answer: { type: "numeric", value: 4950 }, difficulty: 4 },
    { title: r`Coefficient d'un terme de $(2x-1)^5$`, prompt: r`Quel est le coefficient de $x^4$ dans le développement de $(2x-1)^5$ ?`, type: "qcm", options: [r`$80$`, r`$-10$`, r`$-80$`, r`$10$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme des coefficients du binôme`, prompt: r`Vrai ou faux : la somme de tous les coefficients du développement de $(a+b)^n$ vaut $2^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Identités sur les coefficients binomiaux`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$.`, r`Pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$.`, r`Pour $1\le k\le n$, on a $k\binom{n}{k}=n\binom{n-1}{k-1}$.`, r`Pour $n\ge 1$, on a $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=2^n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Origine de la normalisation binomiale`, prompt: r`Quelle identité permet d'affirmer que $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=1$ pour tout réel $p$ et tout entier $n\ge 1$ ?`, type: "qcm", options: [r`La formule du binôme appliquée à $\bigl((1-p)+p\bigr)^n$.`, r`La formule du binôme appliquée à $(p+p)^n$.`, r`La symétrie $\binom{n}{k}=\binom{n}{n-k}$.`, r`La somme alternée $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s6": [
    { title: r`Espérance d'une somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $E(X)=3$ et $E(Y)=5$. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance`, prompt: r`Lesquelles des égalités suivantes sont vraies pour toutes variables aléatoires $X$ et $Y$ ?`, type: "qcm", options: [r`$E(XY)=E(X)E(Y)$`, r`$V(X+Y)=V(X)+V(Y)$`, r`$E(X+Y)=E(X)+E(Y)$`, r`$E(X+Y)=E(X)E(Y)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Linéarité sans hypothèse d'indépendance`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Exploiter l'indépendance de deux variables`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=2$, $E(Y)=5$, $V(X)=3$ et $V(Y)=4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(XY)=10$`, r`$V(X+Y)=7$`, r`$E(X+Y)=7$`, r`$E(XY)=7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=6$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Comparer espérance d'un produit et espérance d'une somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=4$ et $E(Y)=3$. Que vaut $E(XY)-E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Appliquer l'inégalité de Markov`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=6$. L'inégalité de Markov donne $P(X\ge 10)\le m$. Que vaut $m$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$1{,}5$`, r`$0{,}6$`, r`$\frac{2}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance d'une somme sous indépendance`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Conditions et application de Markov`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov s'applique lorsque $X\ge 0$.`, r`Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$.`, r`Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\ge \frac{E(X)}{a}$.`, r`Si $X\ge 0$, $E(X)=10$ et $a=20$, alors $P(X\ge 20)\le 0{,}5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Majorant de Bienaymé-Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=4$. Pour $\delta=4$, que vaut le majorant $\frac{V(X)}{\delta^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Inégalité de la loi faible des grands nombres`, prompt: r`Soit $X_n$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$ et $\varepsilon>0$. Quelle inégalité fournit la loi faible des grands nombres pour $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)$ ?`, type: "qcm", options: [r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n^2\varepsilon}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{n\varepsilon^2}{p(1-p)}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)\varepsilon^2}{n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inégalité de Bienaymé-Tchebychev`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ et tout réel $\delta>0$, on a $P\left(\lvert X-E(X)\rvert\ge \delta\right)\le \frac{V(X)}{\delta^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Les deux formes de Bienaymé-Tchebychev`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$`, r`$P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$`, r`Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$.`, r`Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert<2\bigr)\le \frac14$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Loi faible des grands nombres avec des valeurs`, prompt: r`Soit $X_{100}$ une variable aléatoire de loi binomiale $\mathcal{B}(100\,;\,0{,}5)$. La loi faible des grands nombres majore $P\left(\left\lvert\frac{X_{100}}{100}-0{,}5\right\rvert\ge 0{,}2\right)$ par $b$. Que vaut $10000b$ ?`, type: "numeric", answer: { type: "numeric", value: 625 }, difficulty: 4 },
    { title: r`Markov avec un seuil élevé`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=12$. L'inégalité de Markov donne $P(X\ge 30)\le m$. Que vaut $m$ ?`, type: "qcm", options: [r`$2{,}5$`, r`$0{,}6$`, r`$1{,}2$`, r`$0{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Borne inférieure de Bienaymé-Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=5$ et $V(X)=4$. Que vaut $100\times\left(1-\frac{V(X)}{\delta^2}\right)$ pour $\delta=4$ ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 4 },
    { title: r`Indépendance et espérance d'un produit`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=3$, $E(Y)=4$, $V(X)=2$ et $V(Y)=5$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$E(XY)=12$`, r`$V(X+Y)=3$`, r`$E(X+Y)=12$`, r`$V(XY)=10$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Espérance d'un produit sous indépendance`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Propriétés de la moyenne empirique`, prompt: r`Soit $X_n$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$ avec $n\ge 1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E\left(\frac{X_n}{n}\right)=p$`, r`$V\left(\frac{X_n}{n}\right)=\frac{p(1-p)}{n}$`, r`Pour tout $\varepsilon>0$, $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$.`, r`La loi faible des grands nombres affirme que $\frac{X_n}{n}=p$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Cas limite de l'inégalité de Markov`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=0$. Que peut-on affirmer ?`, type: "qcm", options: [r`Rien, car l'inégalité de Markov exige $a<E(X)$.`, r`Pour tout $a>0$, $P(X\ge a)=0$, donc $X=0$ avec la probabilité $1$.`, r`$E(X)=0$ n'apporte aucune information sur la loi de $X$.`, r`Pour tout $a>0$, $P(X\ge a)\ge \frac{E(X)}{a}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-variables-aleatoires-p0-s0": [
    r`**Étape 1 — Rappeler ce qu'est une variable aléatoire.**
Une variable aléatoire réelle $X$ associe à chaque issue $\omega$ d'une expérience aléatoire un nombre réel $X(\omega)$. Sa valeur dépend donc du résultat de l'expérience et n'est pas connue à l'avance.

**Étape 2 — Examiner chaque situation.**
Le nombre de faces d'un dé cubique vaut toujours $6$ : ce n'est pas une quantité aléatoire. La probabilité de gagner est fixée à $0{,}1$ : c'est une constante, pas une variable. Le nombre $6$ inscrit sur le dé est une étiquette fixe.

**Étape 3 — Conclure.**
Seul le gain du joueur change selon le ticket tiré : c'est bien une variable aléatoire. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Le gain d'un joueur à une loterie, qui dépend du ticket tiré. ».`,
    r`**Étape 1 — Identifier les issues et les gains.**
Le dé est équilibré : chaque face a pour probabilité $\dfrac16$. Avec la face $6$, le gain vaut $10$ euros. Avec les cinq autres faces, le gain vaut $-2$ euros. Ainsi $X$ prend les valeurs $10$ et $-2$.

**Étape 2 — Appliquer la définition de l'espérance.**
L'espérance est la moyenne pondérée des valeurs par leurs probabilités :
$$E(X)=10\times\dfrac16+(-2)\times\dfrac56=\dfrac{10}{6}-\dfrac{10}{6}=0.$$

**Étape 3 — Interpréter.**
En moyenne, sur un grand nombre de parties, le joueur ne gagne ni ne perd d'argent : le jeu est équitable.

> **Conclusion.** L'espérance du gain est $\boxed{0}$.`,
    r`**Étape 1 — Relire la définition.**
Une variable aléatoire réelle définie sur un univers fini $\Omega$ est une fonction qui, à chaque issue $\omega\in\Omega$, associe un nombre réel $X(\omega)$.

**Étape 2 — Vérifier la condition.**
Par définition, pour toute issue $\omega$, la valeur $X(\omega)$ appartient à $\mathbb{R}$. Il n'y a donc aucune exception : une variable aléatoire réelle prend toujours des valeurs réelles.

**Étape 3 — Conclure.**
L'égalité $X(\omega)\in\mathbb{R}$ est vraie pour toute issue $\omega$, ce qui correspond exactement à la définition étudiée.

> **Conclusion.** La réponse est « oui » : pour toute issue $\omega$, on a $X(\omega)\in\mathbb{R}$.`,
    r`**Étape 1 — Définir le critère.**
Une quantité est une variable aléatoire lorsqu'elle dépend du résultat d'une expérience et prend donc des valeurs qui ne sont pas connues à l'avance.

**Étape 2 — Examiner les trois quantités aléatoires.**
Le nombre de piles en trois lancers varie de $0$ à $3$ selon les résultats : c'est une variable aléatoire. La somme des points de deux dés varie de $2$ à $12$ : c'est aussi une variable aléatoire. Le temps d'attente d'un bus dépend du trafic et de l'heure : c'est encore une variable aléatoire.

**Étape 3 — Éliminer la quantité fixe.**
La probabilité d'obtenir un $6$ avec un dé équilibré vaut toujours $\dfrac16$ : c'est une constante, pas une variable aléatoire. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre de piles obtenus en lançant trois fois une pièce équilibrée. », la proposition B : « La somme des points obtenus en lançant deux dés. » et la proposition D : « Le temps d'attente d'un bus, qui dépend du trafic. ».`,
    r`**Étape 1 — Traduire le score en fonction de n.**
Parmi les $5$ manches, $n$ sont réussies et $5-n$ sont ratées. Les manches réussies rapportent $4n$ points et les manches ratées retirent $1$ point chacune, soit $-(5-n)$ points.

**Étape 2 — Mettre l'expression sous forme réduite.**
Le score final vaut donc $X=4n-(5-n)=4n-5+n=5n-5$.

**Étape 3 — Vérifier sur deux cas.**
Si $n=5$, toutes les manches sont réussies et $X=5\times5-5=20$, ce qui correspond à $5\times4$ points. Si $n=0$, aucune manche n'est réussie et $X=-5$, ce qui correspond à cinq manches ratées. La formule est cohérente.

> **Conclusion.** L'expression du score est $\boxed{5n-5}$.`,
    r`**Étape 1 — Définir le gain net.**
Si le joueur gagne, il reçoit $8$ euros mais a payé $3$ euros : son gain net vaut $8-3=5$ euros. S'il ne gagne rien, il perd sa mise : son gain net vaut $-3$ euros.

**Étape 2 — Calculer l'espérance.**
La probabilité de gagner est $\dfrac14$ et celle de ne rien gagner est $\dfrac34$. Donc
$$E(X)=5\times\dfrac14+(-3)\times\dfrac34=\dfrac54-\dfrac94=-1.$$

**Étape 3 — Éliminer les autres propositions.**
La valeur $2$ oublie la mise, $0{,}25$ est seulement $\dfrac14$ et $-3$ est le gain en cas de perte. Seule la valeur $-1$ est exacte. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Rappeler la formule de la variance.**
Pour toute variable aléatoire $X$, la variance est donnée par $V(X)=E(X^2)-(E(X))^2$. On utilise ici la variance plutôt que l'écart type.

**Étape 2 — Remplacer les données.**
On sait que $E(X)=4$, donc $(E(X))^2=4^2=16$. D'autre part $E(X^2)=25$. Ainsi $V(X)=25-16=9$.

**Étape 3 — Vérifier la cohérence.**
La variance $9$ est positive, ce qui est toujours le cas. L'écart type vaudrait $\sqrt9=3$, mais la question demande bien la variance.

> **Conclusion.** La variance de $X$ est $\boxed{9}$.`,
    r`**Étape 1 — Reconnaître une loi binomiale.**
La variable $X$ compte le nombre de succès dans $n=10$ épreuves identiques et indépendantes, chacune de probabilité de succès $p=0{,}3$. Elle suit donc la loi binomiale $\mathcal{B}(10\,;\,0{,}3)$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour une loi binomiale, $E(X)=np$. Ici $E(X)=10\times0{,}3=3$.

**Étape 3 — Vérifier.**
L'espérance représente le nombre moyen de succès sur un grand nombre de répétitions de l'expérience : $3$ succès sur $10$ épreuves correspond bien à $30$ pour cent de réussite.

> **Conclusion.** La réponse est « oui » : $E(X)=np=10\times0{,}3=3$.`,
    r`**Étape 1 — Étudier l'écart type.**
L'écart type $\sigma(X)$ est la racine carrée de la variance $V(X)$. Comme une variance est toujours positive ou nulle, sa racine carrée est définie et positive ou nulle. A est vraie.

**Étape 2 — Étudier la variance et la dispersion.**
La variance s'exprime dans l'unité de $X$ au carré, tandis que l'écart type a la même unité que $X$ : B est fausse. L'écart type mesure bien la dispersion autour de l'espérance : plus il est grand, plus les valeurs sont étalées. C est vraie.

**Étape 3 — Réfuter D.**
Deux variables peuvent avoir la même espérance et des dispersions très différentes. Par exemple, une variable constante égale à $0$ et une variable prenant $-1$ et $1$ avec probabilité $\dfrac12$ ont toutes deux pour espérance $0$, mais pas le même écart type. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'écart type est toujours positif ou nul. » et la proposition C : « L'écart type mesure la dispersion autour de l'espérance. ».`,
    r`**Étape 1 — Exprimer les deux gains possibles.**
Avec la probabilité $p$, le joueur gagne $20$ euros après avoir misé $5$ euros : son gain net est $20-5=15$ euros. Avec la probabilité $1-p$, il perd sa mise : son gain net est $-5$ euros.

**Étape 2 — Appliquer la formule de l'espérance.**
On pondère chaque gain par sa probabilité :
$$E(X)=15\times p+(-5)\times(1-p)=15p-5+5p.$$

**Étape 3 — Réduire l'expression.**
On obtient $E(X)=20p-5$. Pour $p=0{,}25$, cela donne $E(X)=5-5=0$, ce qui est cohérent avec un jeu équitable.

> **Conclusion.** L'espérance du gain net est $\boxed{20p-5}$.`,
    r`**Étape 1 — Rappeler l'effet d'une transformation affine sur la variance.**
Pour tous réels $a$ et $b$ et toute variable aléatoire $X$, on a $V(aX+b)=a^2V(X)$. L'ajout de la constante $b$ ne modifie pas la dispersion, tandis que la multiplication par $a$ multiplie la variance par $a^2$.

**Étape 2 — Appliquer la formule.**
Ici $a=2$, $b=1$ et $V(X)=4$. Donc $V(Y)=V(2X+1)=2^2\times V(X)=4\times4=16$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $8$ correspondrait à $2V(X)$, $4$ à une variance inchangée et $9$ à $(2\times3+1)^2$ ou à une confusion avec l'espérance. Seule la valeur $16$ est correcte. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La variable $X$ compte les succès de $n=20$ épreuves de Bernoulli indépendantes et identiques, de paramètre $p=0{,}25$. Elle suit donc la loi binomiale $\mathcal{B}(20\,;\,0{,}25)$.

**Étape 2 — Appliquer la formule de la variance.**
Pour une loi binomiale, $V(X)=np(1-p)$. On calcule $1-p=1-0{,}25=0{,}75$, puis
$$V(X)=20\times0{,}25\times0{,}75=5\times0{,}75=3{,}75.$$

**Étape 3 — Vérifier l'ordre de grandeur.**
La variance $3{,}75$ est positive et inférieure à l'espérance $np=5$ puisque $1-p<1$. L'écart type vaudrait $\sqrt{3{,}75}$, mais la question demande la variance.

> **Conclusion.** La variance de $X$ est $\boxed{3.75}$.`,
    r`**Étape 1 — Rappeler la relation entre les deux quantités.**
La variance vérifie $V(X)=E(X^2)-(E(X))^2$, donc $E(X^2)=V(X)+(E(X))^2$. Comme $V(X)\geq0$, on a toujours $E(X^2)\geq(E(X))^2$, avec égalité seulement si la variance est nulle.

**Étape 2 — Construire un contre-exemple.**
Prenons $X$ égale à $0$ ou $2$, chacune avec probabilité $\dfrac12$. Alors $E(X)=1$, donc $(E(X))^2=1$. Mais $E(X^2)=\dfrac12\times0^2+\dfrac12\times2^2=2$. Ainsi $E(X^2)=2$ et $(E(X))^2=1$.

**Étape 3 — Conclure.**
Les deux quantités ne sont pas toujours égales. L'égalité n'a lieu que dans le cas particulier où $V(X)=0$, c'est-à-dire lorsque $X$ est constante.

> **Conclusion.** La réponse est « non » : on a seulement $E(X^2)=V(X)+(E(X))^2$, donc $E(X^2)\neq(E(X))^2$ en général.`,
    r`**Étape 1 — Vérifier la répétition et l'indépendance.**
Un schéma de Bernoulli consiste à répéter $n$ fois, dans des conditions identiques et de façon indépendante, une même épreuve. A est donc une condition correcte.

**Étape 2 — Vérifier les deux issues et le comptage.**
Chaque épreuve de Bernoulli possède exactement deux issues, souvent appelées succès et échec : B est correcte. La variable binomiale compte le nombre de succès obtenus parmi les $n$ épreuves : C est correcte.

**Étape 3 — Réfuter D.**
Dans un schéma de Bernoulli, la probabilité de succès $p$ est la même à chaque épreuve ; sinon la loi du nombre de succès n'est pas binomiale. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'expérience est répétée $n$ fois dans des conditions identiques et de façon indépendante. », la proposition B : « Chaque épreuve a exactement deux issues. » et la proposition C : « La variable $X$ compte le nombre de succès. ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. La constante $b$ n'a aucune influence sur la variance, car elle décale toutes les valeurs sans modifier leur étalement.

**Étape 2 — Remplacer V(X) par 9.**
Ici $V(Y)=V(aX+b)=a^2\times V(X)=9a^2$.

**Étape 3 — Vérifier.**
Si $a=2$, alors $Y=2X+b$ et $V(Y)=9\times4=36$. On retrouve bien $a^2V(X)=4\times9=36$. Si $a=0$, $Y$ est constante et $V(Y)=0$, ce que donne aussi $9\times0^2$.

> **Conclusion.** L'expression de la variance est $\boxed{9a^2}$.`,
    r`**Étape 1 — Calculer l'espérance.**
La variable $X$ prend $0$ avec la probabilité $\dfrac13$ et $3$ avec la probabilité $\dfrac23$. Donc
$$E(X)=0\times\dfrac13+3\times\dfrac23=2.$$

**Étape 2 — Calculer E(X²) puis la variance.**
On a $E(X^2)=0^2\times\dfrac13+3^2\times\dfrac23=9\times\dfrac23=6$. La variance vaut alors $V(X)=E(X^2)-(E(X))^2=6-2^2=6-4=2$.

**Étape 3 — Éliminer les autres propositions.**
$E(X^2)$ vaut $6$ et non $4$ : A est fausse. $(E(X))^2=4$ et non $6$ : B est fausse. L'écart type vaut $\sqrt2$ et non $2$ : D est fausse. Seule C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $V(X)=2$ ».`,
    r`**Étape 1 — Dénombrer les tirages et les gains.**
Il y a $\binom{5}{2}=10$ paires de jetons également probables. Notons $G$ le nombre de jetons gagnants tirés. Le gain vaut $X=4G-1\times(2-G)=5G-2$ : pour $G=0$, $X=-2$ ; pour $G=1$, $X=3$ ; pour $G=2$, $X=8$.

**Étape 2 — Calculer les probabilités.**
On a $P(G=0)=\dfrac{\binom{3}{0}\binom{2}{2}}{10}=\dfrac{1}{10}$, $P(G=1)=\dfrac{\binom{3}{1}\binom{2}{1}}{10}=\dfrac{6}{10}$ et $P(G=2)=\dfrac{\binom{3}{2}\binom{2}{0}}{10}=\dfrac{3}{10}$.

**Étape 3 — Calculer l'espérance.**
$$E(X)=-2\times\dfrac{1}{10}+3\times\dfrac{6}{10}+8\times\dfrac{3}{10}=\dfrac{-2+18+24}{10}=\dfrac{40}{10}=4.$$
La somme des probabilités vaut bien $\dfrac{1+6+3}{10}=1$.

> **Conclusion.** L'espérance du gain total est $\boxed{4}$.`,
    r`**Étape 1 — Identifier la loi de X.**
La variable $X$ suit la loi binomiale de paramètres $n=8$ et $p=1$. Chaque épreuve est un succès certain, donc $X$ prend toujours la valeur $8$.

**Étape 2 — Appliquer la formule de la variance.**
Pour une loi binomiale, $V(X)=np(1-p)$. Ici $1-p=1-1=0$, donc $V(X)=8\times1\times0=0$.

**Étape 3 — Interpréter.**
Une variance nulle signifie que la variable ne s'écarte jamais de son espérance : ici $X$ est constante, égale à $8$. L'écart type est également nul.

> **Conclusion.** La réponse est « oui » : $V(X)=np(1-p)=8\times1\times0=0$.`,
    r`**Étape 1 — Vérifier les formules de l'espérance et de la variance.**
Pour une loi binomiale de paramètres $n$ et $p$, on sait que $E(X)=np$ et $V(X)=np(1-p)$. Les propositions A et B sont donc vraies.

**Étape 2 — Étudier le cas p égal à 0,5.**
Si $p=0{,}5$ et $n=10$, alors $E(X)=10\times0{,}5=5$ et $V(X)=10\times0{,}5\times0{,}5=2{,}5$. Ainsi $E(X)\neq V(X)$ : la proposition C est fausse.

**Étape 3 — Vérifier l'écart type.**
L'écart type est la racine carrée de la variance, donc $\sigma(X)=\sqrt{np(1-p)}$. La proposition D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=np$ », la proposition B : « $V(X)=np(1-p)$ » et la proposition D : « L'écart type de $X$ vaut $\sqrt{np(1-p)}$. ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. La constante $-200$ ne modifie pas la variance ; seul le coefficient $1{,}1$ intervient.

**Étape 2 — Calculer le coefficient au carré.**
Ici $a=1{,}1$, donc $a^2=1{,}1^2=1{,}21$. En notant $v=V(X)$, on obtient $V(Y)=1{,}21v$.

**Étape 3 — Vérifier avec la valeur donnée.**
Comme $V(X)=2500$, on trouve $V(Y)=1{,}21\times2500=3025$. L'écart type initial vaut $50$ et le nouvel écart type vaut $1{,}1\times50=55$, dont le carré est bien $3025$.

> **Conclusion.** L'expression de la variance est $\boxed{1.21v}$.`,
  ],
  "1re-variables-aleatoires-p1-s0": [
    r`**Étape 1 — Décrire les issues possibles.**
En lançant deux fois une pièce, les résultats possibles sont $PP$, $PF$, $FP$ et $FF$. La variable $X$ compte le nombre de piles obtenus.

**Étape 2 — Calculer les valeurs de X.**
Pour $PP$, on obtient $X=2$ ; pour $PF$ ou $FP$, on obtient $X=1$ ; pour $FF$, on obtient $X=0$. Ainsi $X$ peut prendre les valeurs $0$, $1$ et $2$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $3$ est impossible avec deux lancers, donc $\{0;1;2\}$ est le bon ensemble de valeurs. Les mots « pile » et « face » ne sont pas des nombres réels. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0;1;2\}$ ».`,
    r`**Étape 1 — Comprendre la variable X.**
L'urne contient $4$ boules rouges et $3$ boules bleues, et on tire simultanément $2$ boules. La variable $X$ compte le nombre de boules rouges parmi ces deux boules.

**Étape 2 — Lister les valeurs possibles.**
Les deux boules tirées peuvent être toutes les deux bleues, ce qui donne $X=0$ ; une rouge et une bleue, ce qui donne $X=1$ ; toutes les deux rouges, ce qui donne $X=2$. Comme il n'y a que deux boules tirées, $X$ ne peut pas dépasser $2$.

**Étape 3 — Conclure.**
La variable $X$ peut donc prendre exactement les valeurs $0$, $1$ et $2$, soit trois valeurs distinctes.

> **Conclusion.** Le nombre de valeurs distinctes prises par $X$ est $\boxed{3}$.`,
    r`**Étape 1 — Relire la définition.**
Une variable aléatoire réelle sur un univers fini $\Omega$ est une fonction qui associe à chaque issue $\omega$ un nombre réel $X(\omega)$. L'ensemble d'arrivée est $\mathbb{R}$ tout entier.

**Étape 2 — Donner un exemple.**
Si un joueur mise $5$ euros et perd, son gain net vaut $-5$ euros. Cette quantité dépend du résultat du jeu et prend une valeur négative : c'est bien une variable aléatoire réelle.

**Étape 3 — Conclure.**
Rien dans la définition n'impose que les valeurs soient positives ou entières. Une variable aléatoire réelle peut donc prendre des valeurs strictement négatives.

> **Conclusion.** La réponse est « oui » : une variable aléatoire réelle peut prendre des valeurs négatives, par exemple $X(\omega)=-5$.`,
    r`**Étape 1 — Vérifier les deux premières applications.**
Pour $X(\omega)=\omega$, chaque issue $1,\ldots,6$ reçoit un nombre réel : c'est une variable aléatoire. Pour $X(\omega)=\omega^2$, chaque issue reçoit son carré, qui est aussi un réel : c'est encore une variable aléatoire.

**Étape 2 — Vérifier l'application codée.**
La règle qui associe $0$ aux issues paires et $1$ aux issues impaires donne bien un réel à chaque issue. C'est donc une variable aléatoire réelle, qui ne prend que les valeurs $0$ et $1$.

**Étape 3 — Éliminer la couleur.**
La couleur du dé n'est pas un nombre réel : l'application proposée en D ne va pas dans $\mathbb{R}$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X(\omega)=\omega$ », la proposition B : « $X(\omega)=\omega^2$ » et la proposition C : « $X(\omega)=0$ si $\omega$ est pair et $X(\omega)=1$ si $\omega$ est impair ».`,
    r`**Étape 1 — Traduire l'énoncé.**
Le résultat du dé est noté $r$. Le double de ce résultat vaut $2r$, et « diminué de $1$ » signifie que l'on retranche $1$ à ce double.

**Étape 2 — Écrire l'expression.**
On obtient donc $X=2r-1$. Pour chaque issue $r\in\{1;2;3;4;5;6\}$, cette formule donne un réel : $X$ est bien une variable aléatoire.

**Étape 3 — Vérifier sur des exemples.**
Si $r=1$, alors $X=2\times1-1=1$. Si $r=4$, alors $X=2\times4-1=7$. Si $r=6$, alors $X=11$. Ces valeurs sont cohérentes avec la définition.

> **Conclusion.** L'expression de $X$ est $\boxed{2r-1}$.`,
    r`**Étape 1 — Décrire les tirages possibles.**
On tire deux boules parmi les cinq de l'urne. Le nombre de boules rouges tirées peut être nul, égal à un ou égal à deux. Comme il n'y a que deux boules tirées et seulement deux rouges dans l'urne, aucune autre valeur n'est possible.

**Étape 2 — Vérifier que chaque valeur est atteignable.**
$X=0$ correspond à un tirage de deux boules blanches, possible car il y a trois boules blanches. $X=1$ correspond à une boule rouge et une boule blanche, possible. $X=2$ correspond aux deux boules rouges, possible.

**Étape 3 — Éliminer les autres propositions.**
$X$ ne prend ni la valeur $3$ (seulement deux boules tirées) ni seulement les valeurs $0$ et $2$ (le cas d'une rouge et une blanche est possible). Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $X$ prend exactement trois valeurs : $0$, $1$ et $2$. ».`,
    r`**Étape 1 — Déterminer les valeurs possibles de la différence.**
Les résultats $D_1$ et $D_2$ appartiennent à $\{1;2;3;4;5;6\}$. La différence $D_1-D_2$ peut prendre toutes les valeurs entières de $-5$ à $5$, donc sa valeur absolue $X=|D_1-D_2|$ peut prendre les valeurs $0$, $1$, $2$, $3$, $4$ et $5$.

**Étape 2 — Vérifier que chaque valeur est atteignable.**
Par exemple, $0$ est obtenu avec $3$ et $3$ ; $1$ avec $3$ et $2$ ; $2$ avec $4$ et $2$ ; $3$ avec $5$ et $2$ ; $4$ avec $5$ et $1$ ; $5$ avec $6$ et $1$.

**Étape 3 — Conclure.**
Il y a donc exactement six valeurs distinctes possibles pour $X$.

> **Conclusion.** Le nombre de valeurs distinctes prises par $X$ est $\boxed{6}$.`,
    r`**Étape 1 — Analyser la question.**
L'univers comporte $5$ issues et $X$ est une fonction de cet univers vers $\mathbb{R}$. Le nombre de valeurs distinctes prises par $X$ est le nombre d'images distinctes des $5$ issues.

**Étape 2 — Montrer que le nombre de valeurs peut être inférieur à 5.**
Rien n'interdit que deux issues différentes donnent la même valeur. Par exemple, si $\Omega=\{\omega_1;\ldots;\omega_5\}$ et si $X(\omega)=0$ pour toutes les issues, alors $X$ ne prend qu'une seule valeur distincte, $0$.

**Étape 3 — Conclure.**
Une variable aléatoire définie sur $5$ issues peut donc prendre entre $1$ et $5$ valeurs distinctes, et pas nécessairement exactement $5$.

> **Conclusion.** La réponse est « non » : par exemple, si $X(\omega)=0$ pour toute issue $\omega$, alors $X$ ne prend qu'une seule valeur distincte.`,
    r`**Étape 1 — Vérifier A et B.**
Une variable aléatoire réelle est par définition une fonction définie sur l'univers $\Omega$ : A est vraie. Pour chaque issue $\omega$, la fonction $X$ associe un unique nombre réel $X(\omega)$ : B est vraie.

**Étape 2 — Vérifier C.**
Rien n'oblige la fonction $X$ à être injective. Par exemple, en lançant deux dés et en notant la somme, les issues $(1;4)$ et $(2;3)$ donnent toutes deux la valeur $5$. C est vraie.

**Étape 3 — Réfuter D.**
Une variable aléatoire réelle peut prendre des valeurs négatives ou non entières, comme un gain net de $-3$ euros ou une longueur de $0{,}8$ mètre. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ est une fonction définie sur $\Omega$. », la proposition B : « À une même issue $\omega$, $X$ associe un unique réel $X(\omega)$. » et la proposition C : « Deux issues différentes peuvent donner la même valeur de $X$. ».`,
    r`**Étape 1 — Identifier la partie fixe et la partie variable.**
Le taxi facture $3$ euros de prise en charge, quel que soit le trajet : c'est une constante. Chaque kilomètre parcouru coûte $2$ euros, donc $d$ kilomètres coûtent $2d$ euros.

**Étape 2 — Additionner les deux contributions.**
Le prix total est la somme de la prise en charge et du prix des kilomètres : $X=3+2d$, ce qui s'écrit aussi $X=2d+3$.

**Étape 3 — Vérifier.**
Pour $d=0$, la formule donne $X=3$, ce qui correspond à la prise en charge seule. Pour $d=5$, elle donne $X=2\times5+3=13$ euros. Pour $d=10$, elle donne $X=23$ euros.

> **Conclusion.** L'expression du prix est $\boxed{2d+3}$.`,
    r`**Étape 1 — Vérifier que X est une variable aléatoire.**
À chaque carte tirée, la règle attribue le nombre $1$ si la carte est un roi et le nombre $0$ sinon. On définit ainsi une fonction de l'univers des $32$ cartes vers $\mathbb{R}$ : $X$ est bien une variable aléatoire réelle.

**Étape 2 — Déterminer ses valeurs.**
Les seules valeurs possibles sont $0$ et $1$. Il y a $4$ rois dans le jeu, donc les deux valeurs sont effectivement atteintes : $X$ n'est pas constante.

**Étape 3 — Éliminer les autres propositions.**
$X$ ne prend pas $32$ valeurs, n'est pas constante égale à $1$ et reste une variable aléatoire même si elle ne prend que deux valeurs. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $X$ prend les valeurs $0$ et $1$ : c'est une variable aléatoire. ».`,
    r`**Étape 1 — Déterminer les lancers possibles.**
On s'arrête dès que l'on obtient pile, avec au maximum $4$ lancers. Le nombre de lancers effectués peut donc être $1$, $2$, $3$ ou $4$.

**Étape 2 — Vérifier que chaque valeur est possible.**
$X=1$ si le premier lancer donne pile. $X=2$ si le premier donne face et le deuxième pile. $X=3$ si les deux premiers donnent face et le troisième pile. $X=4$ si les trois premiers donnent face, que le quatrième donne pile ou face puisqu'on s'arrête au quatrième lancer.

**Étape 3 — Conclure.**
La variable $X$ prend exactement les quatre valeurs $1$, $2$, $3$ et $4$.

> **Conclusion.** Le nombre de valeurs distinctes prises par $X$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les valeurs de X sur les trois issues.**
On a $X(\omega_1)=2$, $X(\omega_2)=2$ et $X(\omega_3)=5$. L'ensemble des valeurs prises par $X$ est donc $\{2;5\}$.

**Étape 2 — Compter les valeurs distinctes.**
Le nombre $2$ apparaît deux fois, pour $\omega_1$ et $\omega_2$, mais il ne compte qu'une seule valeur distincte. Il y a donc seulement deux valeurs distinctes : $2$ et $5$.

**Étape 3 — Conclure.**
La variable $X$ ne prend pas exactement $3$ valeurs distinctes, mais $2$ valeurs distinctes.

> **Conclusion.** La réponse est « non » : $X(\omega_1)=X(\omega_2)=2$, donc $X$ ne prend que deux valeurs distinctes, $2$ et $5$.`,
    r`**Étape 1 — Lister les valeurs prises.**
D'après l'énoncé, $X$ prend la valeur $0$ sur $\omega_1$ et $\omega_2$, la valeur $1$ sur $\omega_3$ et $\omega_4$, et la valeur $2$ sur $\omega_5$ et $\omega_6$. L'ensemble des valeurs est donc $\{0;1;2\}$.

**Étape 2 — Vérifier chaque affirmation.**
$X$ prend exactement trois valeurs distinctes : A est vraie. Les issues $\omega_3$ et $\omega_4$ donnent toutes deux $X=1$ : B est vraie. $X(\omega_5)=2$ : D est vraie.

**Étape 3 — Réfuter C.**
Les issues $\omega_1$ et $\omega_2$ donnent la même valeur $0$, donc toutes les issues ne donnent pas des valeurs différentes. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ prend exactement trois valeurs distinctes : $0$, $1$ et $2$. », la proposition B : « Les issues $\omega_3$ et $\omega_4$ donnent la même valeur de $X$. » et la proposition D : « $X(\omega_5)=2$. ».`,
    r`**Étape 1 — Calculer l'aire du grand carré.**
Le carré initial a pour côté $c$, donc son aire vaut $c^2$. On retire quatre petits carrés, un à chaque coin.

**Étape 2 — Calculer l'aire retirée.**
Chaque petit carré a pour côté $2$, donc pour aire $2^2=4$. Les quatre coins retirent au total $4\times4=16$.

**Étape 3 — Soustraire pour obtenir l'aire restante.**
L'aire restante est donc $X=c^2-16$. Pour que la découpe soit possible, on doit avoir $c\geq4$, ce qui garantit $X\geq0$.

> **Conclusion.** L'expression de l'aire restante est $\boxed{c^2-16}$.`,
    r`**Étape 1 — Compter les valeurs de la somme X.**
Les résultats des deux dés vont de $1$ à $6$. La somme $X$ peut donc prendre toutes les valeurs entières de $1+1=2$ à $6+6=12$, soit $12-2+1=11$ valeurs distinctes.

**Étape 2 — Compter les valeurs du produit Y.**
En calculant les produits $a\times b$ pour $1\leq a,b\leq6$, on obtient les valeurs distinctes suivantes : $1$, $2$, $3$, $4$, $5$, $6$, $8$, $9$, $10$, $12$, $15$, $16$, $18$, $20$, $24$, $25$, $30$ et $36$. Il y a donc $18$ valeurs distinctes, bien plus que $11$.

**Étape 3 — Éliminer les autres propositions.**
$X$ et $Y$ n'ont pas le même nombre de valeurs, $Y$ n'en prend pas $11$ et $X$ n'en prend pas $18$. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $X$ prend $11$ valeurs distinctes et $Y$ en prend davantage. ».`,
    r`**Étape 1 — Encadrer le nombre de valeurs distinctes.**
Avec trois dés, les trois résultats peuvent être tous égaux, comporter exactement deux valeurs différentes ou être tous distincts. Il y a au moins une valeur distincte et au plus trois.

**Étape 2 — Vérifier que les trois cas sont possibles.**
$X=1$ est obtenu avec les résultats $4$, $4$ et $4$. $X=2$ est obtenu avec $2$, $2$ et $5$. $X=3$ est obtenu avec $1$, $3$ et $6$.

**Étape 3 — Conclure.**
Les seules valeurs possibles de $X$ sont donc $1$, $2$ et $3$, soit trois valeurs distinctes.

> **Conclusion.** Le nombre de valeurs distinctes prises par $X$ est $\boxed{3}$.`,
    r`**Étape 1 — Analyser l'ensemble des valeurs prises.**
La variable $X$ associe à chacune des $n$ issues un nombre réel. L'ensemble des valeurs prises par $X$ est l'image de l'univers $\Omega$ par la fonction $X$.

**Étape 2 — Comparer les cardinaux.**
Une fonction ne peut pas produire plus d'images distinctes qu'elle n'a d'éléments dans son ensemble de départ. Ici, il y a $n$ issues, donc au plus $n$ images distinctes. Le nombre de valeurs distinctes de $X$ est donc inférieur ou égal à $n$.

**Étape 3 — Conclure.**
$X$ ne peut pas prendre strictement plus de $n$ valeurs distinctes. Le maximum $n$ est atteint lorsque toutes les issues donnent des valeurs différentes.

> **Conclusion.** La réponse est « non » : une variable définie sur $n$ issues prend au plus $n$ valeurs distinctes.`,
    r`**Étape 1 — Vérifier A et B.**
L'univers $\Omega$ est fini et $X$ prend ses valeurs parmi les images des issues de $\Omega$. Il n'y a donc qu'un nombre fini de valeurs possibles : A est vraie. Comme $\Omega$ est non vide, il possède au moins une issue $\omega$, et $X(\omega)$ est une valeur prise par $X$ : l'ensemble des valeurs ne peut pas être vide. B est fausse.

**Étape 2 — Vérifier C.**
Deux variables définies sur le même univers sont deux fonctions qui peuvent différer en au moins une issue. Par exemple, sur $\Omega=\{\omega_1;\omega_2\}$, posons $X(\omega_1)=X(\omega_2)=0$, $Y(\omega_1)=0$ et $Y(\omega_2)=1$. Les deux variables coïncident en $\omega_1$ et diffèrent en $\omega_2$. C est vraie.

**Étape 3 — Vérifier D.**
Une fonction est entièrement déterminée par les images de tous les éléments de son ensemble de départ. Donner $X(\omega)$ pour chaque issue $\omega$ définit donc complètement $X$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble des valeurs prises par $X$ est fini. », la proposition C : « Deux variables définies sur le même univers peuvent coïncider sur une issue et différer sur une autre. » et la proposition D : « La donnée de $X(\omega)$ pour chaque issue $\omega$ détermine entièrement la variable $X$. ».`,
    r`**Étape 1 — Retirer les 15 litres.**
Après avoir retiré $15$ litres, il reste $v-15$ litres dans le réservoir.

**Étape 2 — Ajouter la moitié de la quantité restante.**
On ajoute $\dfrac{v-15}{2}$ litres, donc le volume final vaut
$$X=(v-15)+\dfrac{v-15}{2}=\dfrac{3(v-15)}{2}.$$

**Étape 3 — Développer et vérifier.**
En développant, $X=\dfrac{3v}{2}-\dfrac{45}{2}=1{,}5v-22{,}5$. Pour $v=45$, il reste $30$ litres puis on en ajoute $15$, soit $45$ litres ; la formule donne $1{,}5\times45-22{,}5=67{,}5-22{,}5=45$.

> **Conclusion.** L'expression du volume final est $\boxed{1.5v-22.5}$.`,
  ],
  "1re-variables-aleatoires-p1-s1": [
    r`**Étape 1 — Traduire l'événement.**
L'événement $(X\leq3)$ est l'ensemble des issues $\omega$ pour lesquelles $X(\omega)\leq3$. Ici $X$ est le résultat du dé, donc il s'agit des faces dont le numéro est inférieur ou égal à $3$.

**Étape 2 — Lister les issues.**
Les numéros possibles sont $1$, $2$, $3$ et $4$, $5$, $6$. Ceux qui vérifient la condition sont $1$, $2$ et $3$. Ainsi $(X\leq3)=\{1;2;3\}$.

**Étape 3 — Éliminer les autres propositions.**
$\{1;2\}$ oublie la face $3$, $\{1;2;3;4\}$ inclut la face $4$ qui ne convient pas, et $\{4;5;6\}$ correspond à $(X\geq4)$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1;2;3\}$ ».`,
    r`**Étape 1 — Identifier l'événement.**
L'événement $(X\in\{2;4;6\})$ est formé des issues qui donnent un résultat pair, c'est-à-dire $2$, $4$ et $6$. Il contient donc $3$ issues sur les $6$ issues équiprobables du dé.

**Étape 2 — Calculer la probabilité.**
Comme le dé est équilibré, chaque face a pour probabilité $\dfrac16$. Donc
$$P(X\in\{2;4;6\})=P(X=2)+P(X=4)+P(X=6)=\dfrac16+\dfrac16+\dfrac16=\dfrac36=\dfrac12=0{,}5.$$

**Étape 3 — Vérifier.**
Un dé possède trois faces paires et trois faces impaires : la probabilité d'obtenir un résultat pair est bien la moitié.

> **Conclusion.** La probabilité vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Relire la définition de l'événement.**
Pour un réel $x$, l'événement $(X=x)$ est l'ensemble des issues $\omega$ de l'univers $\Omega$ telles que $X(\omega)=x$.

**Étape 2 — Appliquer avec x égal à 2.**
En remplaçant $x$ par $2$, l'événement $(X=2)$ est donc l'ensemble $\{\omega\in\Omega\,:\,X(\omega)=2\}$. C'est exactement la formulation de la question.

**Étape 3 — Conclure.**
La réponse est affirmative : l'événement $(X=2)$ rassemble bien toutes les issues dont l'image par $X$ vaut $2$.

> **Conclusion.** La réponse est « oui » : $(X=2)$ est l'ensemble des issues $\omega$ telles que $X(\omega)=2$.`,
    r`**Étape 1 — Calculer X pour l'issue FFP.**
L'issue $FFP$ comporte deux faces et un pile. Comme $X$ compte les piles obtenus, on a $X(FFP)=1$.

**Étape 2 — Tester chaque événement.**
L'issue appartient à $(X=1)$ puisque $X(FFP)=1$. Elle appartient aussi à $(X\leq1)$ car $1\leq1$. En revanche, $X(FFP)=1$ n'est ni égal à $0$, ni supérieur ou égal à $2$.

**Étape 3 — Conclure.**
Les événements B et C contiennent l'issue $FFP$, tandis que A et D ne la contiennent pas. Les bonnes réponses sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(X=1)$ » et la proposition C : « $(X\leq1)$ ».`,
    r`**Étape 1 — Dénombrer les issues.**
Le dé possède $n$ faces numérotées de $1$ à $n$ et il est équilibré. Il y a donc $n$ issues équiprobables, chacune de probabilité $\dfrac1n$.

**Étape 2 — Identifier l'événement.**
L'événement $(X=1)$ est formé d'une seule issue : la face numérotée $1$. Sa probabilité est donc le nombre d'issues favorables divisé par le nombre total d'issues.

**Étape 3 — Conclure.**
On obtient $P(X=1)=\dfrac1n$. Pour $n=6$, on retrouve bien $\dfrac16$.

> **Conclusion.** L'expression de la probabilité est $\boxed{1/n}$.`,
    r`**Étape 1 — Dénombrer les tirages.**
L'urne contient $5$ boules et on en tire $2$ simultanément. Le nombre total de tirages est $\binom{5}{2}=10$, tous équiprobables.

**Étape 2 — Calculer la probabilité de l'événement contraire.**
L'événement contraire de $(X\geq1)$ est $(X=0)$ : les deux boules tirées sont blanches. Il y a $\binom{2}{2}=1$ tirage de deux boules blanches, donc $P(X=0)=\dfrac{1}{10}$.

**Étape 3 — Conclure.**
Ainsi $P(X\geq1)=1-P(X=0)=1-\dfrac{1}{10}=\dfrac{9}{10}$. Les autres propositions sont incorrectes. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{9}{10}$ ».`,
    r`**Étape 1 — Décrire les issues favorables.**
En lançant trois fois une pièce équilibrée, il y a $2^3=8$ issues équiprobables. L'événement $(X=2)$ signifie que l'on obtient exactement deux piles et donc une face.

**Étape 2 — Dénombrer les issues favorables.**
Les positions possibles de la face sont la première, la deuxième ou la troisième : il y a donc $3$ issues favorables, à savoir $PPF$, $PFP$ et $FPP$.

**Étape 3 — Calculer la probabilité.**
On obtient $P(X=2)=\dfrac{3}{8}=0{,}375$. On vérifie que la somme des probabilités de $X=0$, $X=1$, $X=2$ et $X=3$ vaut bien $\dfrac{1+3+3+1}{8}=1$.

> **Conclusion.** La probabilité vaut $\boxed{0.375}$.`,
    r`**Étape 1 — Montrer l'incompatibilité.**
Une issue $\omega$ ne peut pas vérifier à la fois $X(\omega)=x$ et $X(\omega)\neq x$. Les événements $(X=x)$ et $(X\neq x)$ n'ont donc aucune issue en commun : ils sont incompatibles.

**Étape 2 — Montrer que leur réunion est l'univers.**
Pour toute issue $\omega$, soit $X(\omega)=x$, soit $X(\omega)\neq x$. Ainsi toute issue appartient à l'un au moins des deux événements : leur réunion est $\Omega$.

**Étape 3 — Conclure.**
Les deux événements sont incompatibles et de réunion $\Omega$ : ils sont contraires, et $P(X=x)+P(X\neq x)=1$.

> **Conclusion.** La réponse est « oui » : $(X=x)$ et $(X\neq x)$ sont incompatibles et leur réunion est $\Omega$.`,
    r`**Étape 1 — Vérifier A.**
Les événements $(X\leq3)$ et $(X>3)$ sont contraires : toute issue vérifie l'une ou l'autre condition, mais pas les deux. Donc $P(X\leq3)+P(X>3)=1$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Les événements $(X=1)$ et $(X=2)$ sont incompatibles, donc $P(X\in\{1;2\})=P(X=1)+P(X=2)$ : B est vraie. De même, $(X=5)$ et $(X=6)$ sont incompatibles et leur réunion est $(X\geq5)$, donc $P(X\geq5)=P(X=5)+P(X=6)$ : C est vraie.

**Étape 3 — Réfuter D.**
L'événement $(X\leq4)$ contient les issues $1$, $2$, $3$ et $4$, tandis que $(X=4)$ ne contient que l'issue $4$. Leurs probabilités valent respectivement $\dfrac46$ et $\dfrac16$, elles ne sont pas égales. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\leq3)+P(X>3)=1$ », la proposition B : « $P(X\in\{1;2\})=P(X=1)+P(X=2)$ » et la proposition C : « $P(X\geq5)=P(X=5)+P(X=6)$ ».`,
    r`**Étape 1 — Dénombrer les issues.**
L'urne contient $n$ boules équiprobables, dont $3$ boules rouges. Il y a donc $n$ issues possibles au tirage d'une boule.

**Étape 2 — Identifier les issues favorables.**
L'événement $(X=1)$ correspond à l'obtention d'une boule rouge. Il y a exactement $3$ boules rouges, donc $3$ issues favorables.

**Étape 3 — Conclure.**
La probabilité vaut donc $P(X=1)=\dfrac{3}{n}$. Pour $n=10$, cela donne $0{,}3$, ce qui est cohérent avec $3$ boules rouges sur $10$.

> **Conclusion.** L'expression de la probabilité est $\boxed{3/n}$.`,
    r`**Étape 1 — Dénombrer les issues.**
En lançant trois fois une pièce équilibrée, il y a $2^3=8$ issues équiprobables. La variable $X$ compte le nombre de piles obtenus.

**Étape 2 — Calculer les probabilités utiles.**
$X=0$ correspond à l'unique issue $FFF$, donc $P(X=0)=\dfrac18$. $X=1$ correspond aux issues $PFF$, $FPF$ et $FFP$, donc $P(X=1)=\dfrac38$.

**Étape 3 — Additionner et éliminer les autres propositions.**
Les événements $(X=0)$ et $(X=1)$ sont incompatibles, donc $P(X\leq1)=P(X=0)+P(X=1)=\dfrac18+\dfrac38=\dfrac48=\dfrac12$. Les valeurs $\dfrac38$, $\dfrac78$ et $\dfrac14$ sont incorrectes. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac12$ ».`,
    r`**Étape 1 — Dénombrer les issues.**
En lançant quatre fois une pièce équilibrée, il y a $2^4=16$ issues équiprobables. La variable $X$ compte le nombre de piles obtenus.

**Étape 2 — Calculer P(X=0) et P(X=1).**
$X=0$ correspond à l'unique issue $FFFF$, donc $P(X=0)=\dfrac{1}{16}$. $X=1$ correspond aux issues comportant exactement un pile : il y en a $4$, donc $P(X=1)=\dfrac{4}{16}$.

**Étape 3 — Additionner.**
Les deux événements sont incompatibles, donc $P(X\leq1)=P(X=0)+P(X=1)=\dfrac{1}{16}+\dfrac{4}{16}=\dfrac{5}{16}=0{,}3125$.

> **Conclusion.** La probabilité vaut $\boxed{0.3125}$.`,
    r`**Étape 1 — Montrer l'incompatibilité.**
Si $a$ et $b$ sont deux réels distincts, une issue $\omega$ ne peut pas vérifier simultanément $X(\omega)=a$ et $X(\omega)=b$. Les événements $(X=a)$ et $(X=b)$ n'ont donc aucune issue en commun.

**Étape 2 — Interpréter.**
Comme les deux événements sont disjoints, leur intersection est vide : ils sont incompatibles. On peut donc additionner leurs probabilités : $P(X\in\{a;b\})=P(X=a)+P(X=b)$.

**Étape 3 — Conclure.**
L'incompatibilité est vraie dès que $a\neq b$, ce qui est l'hypothèse de l'énoncé.

> **Conclusion.** La réponse est « oui » : si $a\neq b$, les événements $(X=a)$ et $(X=b)$ sont incompatibles.`,
    r`**Étape 1 — Étudier les issues de la somme.**
Il y a $36$ issues équiprobables pour le lancer de deux dés. La somme $X$ varie de $2$ à $12$. Les sommes $2$ et $12$ sont obtenues chacune par une seule issue, $(1;1)$ et $(6;6)$, donc $P(X=2)=P(X=12)=\dfrac{1}{36}$ : A est vraie.

**Étape 2 — Vérifier B et D.**
La somme $7$ est obtenue par $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$ et $(6;1)$, soit $6$ issues : $P(X=7)=\dfrac{6}{36}=\dfrac16$. B est vraie. Les événements $(X=2)$ et $(X=12)$ sont incompatibles, donc $P(X\in\{2;12\})=\dfrac{1}{36}+\dfrac{1}{36}=\dfrac{2}{36}=\dfrac{1}{18}$. D est vraie.

**Étape 3 — Réfuter C.**
Les sommes inférieures ou égales à $6$ correspondent à $1+2+3+4+5=15$ issues, donc $P(X\leq6)=\dfrac{15}{36}=\dfrac{5}{12}\neq\dfrac12$. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=2)=P(X=12)$ », la proposition B : « $P(X=7)=\dfrac16$ » et la proposition D : « $P(X\in\{2;12\})=\dfrac1{18}$ ».`,
    r`**Étape 1 — Décrire l'événement X égal à 0.**
$X=0$ signifie qu'aucun pile n'est obtenu, donc que toutes les pièces donnent face. Il n'y a qu'une seule issue favorable, l'issue formée de $n$ faces, parmi les $2^n$ issues équiprobables.

**Étape 2 — Écrire la probabilité comme une puissance.**
Chaque lancer donne face avec la probabilité $\dfrac12$, de façon indépendante. Donc
$$P(X=0)=\underbrace{\dfrac12\times\dfrac12\times\cdots\times\dfrac12}_{n\text{ facteurs}}=\left(\dfrac12\right)^n.$$

**Étape 3 — Vérifier.**
Pour $n=1$, on obtient $\dfrac12$, ce qui est la probabilité d'obtenir face. Pour $n=3$, on obtient $\dfrac18$, ce qui correspond à l'unique issue $FFF$ sur $8$ issues.

> **Conclusion.** L'expression de la probabilité est $\boxed{(1/2)^n}$.`,
    r`**Étape 1 — Dénombrer les tirages.**
L'urne contient $5$ boules et on en tire $2$ simultanément, soit $\binom{5}{2}=10$ tirages équiprobables. La variable $X$ compte les boules rouges tirées.

**Étape 2 — Calculer la probabilité de X égal à 2.**
$X=2$ signifie que les deux boules tirées sont rouges. Il y a $\binom{3}{2}=3$ tirages favorables, donc $P(X=2)=\dfrac{3}{10}$.

**Étape 3 — Utiliser l'événement contraire.**
Les événements $(X\leq1)$ et $(X=2)$ sont contraires, donc $P(X\leq1)=1-P(X=2)=1-\dfrac{3}{10}=\dfrac{7}{10}$. Les autres propositions sont incorrectes. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{7}{10}$ ».`,
    r`**Étape 1 — Décrire les cas favorables.**
Le joueur effectue $3$ essais indépendants, chacun réussi avec la probabilité $0{,}8$. L'événement $(X\geq2)$ est la réunion de $(X=2)$ et de $(X=3)$, qui sont incompatibles.

**Étape 2 — Calculer P(X=2).**
Il y a $3$ positions possibles pour l'essai raté, donc
$$P(X=2)=3\times0{,}8^2\times0{,}2=3\times0{,}64\times0{,}2=0{,}384.$$

**Étape 3 — Calculer P(X=3) et additionner.**
$$P(X=3)=0{,}8^3=0{,}512.$$
Ainsi $P(X\geq2)=0{,}384+0{,}512=0{,}896$. On peut vérifier que $P(X\leq1)=1-0{,}896=0{,}104$.

> **Conclusion.** La probabilité vaut $\boxed{0.896}$.`,
    r`**Étape 1 — Identifier les événements.**
La variable $X$ ne prend que les valeurs $0$, $1$ et $2$. L'événement $(X\leq1)$ est formé des issues où $X$ vaut $0$ ou $1$, c'est-à-dire $(X=0)\cup(X=1)$.

**Étape 2 — Montrer qu'ils sont complémentaires.**
L'événement $(X=2)$ est formé des issues où $X$ vaut $2$. Une issue ne peut pas donner à la fois $X\leq1$ et $X=2$, donc les événements sont incompatibles. Comme les seules valeurs possibles sont $0$, $1$ et $2$, leur réunion est l'univers tout entier.

**Étape 3 — Conclure.**
Les événements $(X\leq1)$ et $(X=2)$ sont incompatibles et de réunion $\Omega$ : ils sont complémentaires, et $P(X\leq1)+P(X=2)=1$.

> **Conclusion.** La réponse est « oui » : $(X\leq1)$ et $(X=2)$ sont complémentaires.`,
    r`**Étape 1 — Dénombrer les tirages et calculer P(X=0).**
Il y a $\binom{5}{2}=10$ tirages équiprobables. $X=0$ signifie que les deux boules sont bleues : il y a $\binom{2}{2}=1$ tirage favorable, donc $P(X=0)=\dfrac{1}{10}$. A est vraie.

**Étape 2 — Calculer P(X=1) et P(X≥1).**
$X=1$ signifie tirer une rouge et une bleue : il y a $3\times2=6$ tirages favorables, donc $P(X=1)=\dfrac{6}{10}$. B est vraie. Enfin $P(X\geq1)=1-P(X=0)=1-\dfrac{1}{10}=\dfrac{9}{10}$. C est vraie.

**Étape 3 — Réfuter D.**
$P(X\leq1)=P(X=0)+P(X=1)=\dfrac{1}{10}+\dfrac{6}{10}=\dfrac{7}{10}$, et non $\dfrac{1}{10}$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=0)=\dfrac{1}{10}$ », la proposition B : « $P(X=1)=\dfrac{6}{10}$ » et la proposition C : « $P(X\geq1)=\dfrac{9}{10}$ ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement $(X\geq1)$ signifie qu'au moins un pile est obtenu. Son événement contraire est $(X=0)$ : aucun pile n'est obtenu, c'est-à-dire que tous les lancers donnent face.

**Étape 2 — Calculer P(X=0).**
Comme les $n$ lancers sont indépendants et que la pièce est équilibrée, $P(X=0)=\left(\dfrac12\right)^n$.

**Étape 3 — Soustraire de 1.**
On obtient donc $P(X\geq1)=1-P(X=0)=1-\left(\dfrac12\right)^n$. Pour $n=1$, cela donne $1-\dfrac12=\dfrac12$. Pour $n=3$, cela donne $1-\dfrac18=\dfrac78$.

> **Conclusion.** L'expression de la probabilité est $\boxed{1-(1/2)^n}$.`,
  ],
  "1re-variables-aleatoires-p1-s2": [
    r`**Étape 1 — Identifier les valeurs prises par X.**
La pièce est équilibrée : les deux issues, pile et face, ont la même probabilité $\dfrac12$. La variable $X$ vaut $1$ pour pile et $0$ pour face. Elle prend donc les valeurs $0$ et $1$.

**Étape 2 — Donner les probabilités correspondantes.**
L'issue face donne $X=0$, donc $P(X=0)=\dfrac12$. L'issue pile donne $X=1$, donc $P(X=1)=\dfrac12$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
La somme des probabilités vaut $\dfrac12+\dfrac12=1$. Les propositions A et C donnent une variable constante, et D donne une somme égale à $\dfrac32$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X=0)=\dfrac12$ et $P(X=1)=\dfrac12$ ».`,
    r`**Étape 1 — Rappeler la propriété de la loi.**
Les valeurs prises par $X$ sont distinctes et forment une partition des issues. La somme des probabilités associées doit donc être égale à $1$ : $0{,}2+0{,}5+p=1$.

**Étape 2 — Résoudre l'équation.**
On a $0{,}2+0{,}5=0{,}7$, donc $p=1-0{,}7=0{,}3$.

**Étape 3 — Vérifier.**
La probabilité obtenue est bien comprise entre $0$ et $1$, et $0{,}2+0{,}5+0{,}3=1$. La loi est donc cohérente.

> **Conclusion.** La valeur de $p$ est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler la définition.**
La loi de probabilité de $X$ est la donnée de toutes les valeurs distinctes $x_i$ prises par $X$ et des probabilités $p_i=P(X=x_i)$ correspondantes.

**Étape 2 — Expliquer pourquoi ces données suffisent.**
Connaître chaque $P(X=x_i)$ permet de calculer la probabilité de tout événement associé à $X$ en additionnant les probabilités des valeurs qui le composent. Il n'y a rien d'autre à préciser pour déterminer la loi.

**Étape 3 — Conclure.**
La liste des valeurs et de leurs probabilités détermine donc entièrement la loi de probabilité de $X$.

> **Conclusion.** La réponse est « oui » : la donnée des valeurs $x_i$ et des probabilités $P(X=x_i)$ détermine entièrement la loi de $X$.`,
    r`**Étape 1 — Lire les probabilités de la loi.**
D'après l'énoncé, $P(X=1)=0{,}2$, $P(X=2)=0{,}3$ et $P(X=3)=0{,}5$. Les propositions A, B et C correspondent exactement à ces données : elles sont vraies.

**Étape 2 — Calculer P(X dans {1;2}).**
Les événements $(X=1)$ et $(X=2)$ sont incompatibles, donc
$$P(X\in\{1;2\})=P(X=1)+P(X=2)=0{,}2+0{,}3=0{,}5.$$

**Étape 3 — Réfuter D et vérifier.**
La proposition D annonce $0{,}3$ au lieu de $0{,}5$ : elle est fausse. On vérifie au passage que $0{,}2+0{,}3+0{,}5=1$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=1)=0{,}2$ », la proposition B : « $P(X=2)=0{,}3$ » et la proposition C : « $P(X=3)=0{,}5$ ».`,
    r`**Étape 1 — Dénombrer les boules.**
L'urne contient $3$ boules rouges et $n$ boules bleues, soit $n+3$ boules au total. Toutes sont indiscernables au toucher, donc chaque boule a la même probabilité d'être tirée.

**Étape 2 — Identifier les issues favorables.**
L'événement $(X=1)$ signifie que la boule tirée est rouge. Il y a $3$ boules rouges, donc $3$ issues favorables sur $n+3$ issues possibles.

**Étape 3 — Donner la loi et vérifier.**
Ainsi $P(X=1)=\dfrac{3}{n+3}$ et $P(X=0)=\dfrac{n}{n+3}$. Leur somme vaut $\dfrac{3+n}{n+3}=1$, ce qui confirme que l'on obtient bien une loi de probabilité.

> **Conclusion.** L'expression de la probabilité est $\boxed{3/(n+3)}$.`,
    r`**Étape 1 — Calculer la probabilité totale des cinq autres faces.**
La somme des probabilités de toutes les faces vaut $1$. Comme $P(X=6)=0{,}4$, les cinq autres faces ont une probabilité totale égale à $1-0{,}4=0{,}6$.

**Étape 2 — Répartir également entre les cinq faces.**
Les cinq autres faces sont équiprobables, donc chacune a pour probabilité $\dfrac{0{,}6}{5}=0{,}12$. En particulier, $P(X=1)=0{,}12$.

**Étape 3 — Éliminer les autres propositions.**
$0{,}1$ correspondrait à une somme totale de $0{,}9$, $0{,}2$ à une somme de $1{,}4$ et $0{,}6$ est la probabilité totale des cinq autres faces. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}12$ ».`,
    r`**Étape 1 — Appliquer la propriété de la loi.**
Les valeurs $0$, $1$, $2$ et $3$ sont distinctes et exhaustives. La somme de leurs probabilités doit donc être égale à $1$ :
$$P(X=0)+P(X=1)+P(X=2)+P(X=3)=1.$$

**Étape 2 — Additionner les probabilités connues.**
On a $0{,}1+0{,}25+0{,}35=0{,}70$. Donc $0{,}70+P(X=3)=1$.

**Étape 3 — Isoler la probabilité cherchée.**
On obtient $P(X=3)=1-0{,}70=0{,}3$. Cette valeur est bien comprise entre $0$ et $1$.

> **Conclusion.** La probabilité vaut $\boxed{0.3}$.`,
    r`**Étape 1 — Additionner les probabilités données.**
La liste proposée associe à $X$ les probabilités $0{,}5$, $0{,}5$ et $0{,}2$. Leur somme vaut $0{,}5+0{,}5+0{,}2=1{,}2$.

**Étape 2 — Comparer à la condition nécessaire.**
Pour définir une loi de probabilité, la somme des probabilités doit être exactement égale à $1$. Ici elle vaut $1{,}2$, ce qui est impossible puisque la réunion des événements $(X=0)$, $(X=1)$ et $(X=2)$ est l'univers tout entier.

**Étape 3 — Conclure.**
Cette liste ne définit donc pas une loi de probabilité. Il faudrait par exemple réduire une des probabilités pour que la somme soit $1$.

> **Conclusion.** La réponse est « non » : la somme $0{,}5+0{,}5+0{,}2=1{,}2$ est différente de $1$.`,
    r`**Étape 1 — Vérifier la première liste.**
Les probabilités sont $\dfrac14$, $\dfrac12$ et $\dfrac14$. Elles sont toutes comprises entre $0$ et $1$ et leur somme vaut $\dfrac14+\dfrac12+\dfrac14=1$. La liste A définit donc une loi de probabilité.

**Étape 2 — Vérifier la deuxième liste.**
Les trois probabilités valent $\dfrac13$ : elles sont positives et leur somme vaut $3\times\dfrac13=1$. La liste B définit donc aussi une loi de probabilité.

**Étape 3 — Éliminer les deux dernières listes.**
Pour C, la somme vaut $\dfrac12+\dfrac13+\dfrac14=\dfrac{6+4+3}{12}=\dfrac{13}{12}\neq1$. Pour D, la probabilité $-0{,}2$ est négative, ce qui est impossible. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=-1)=\dfrac14$, $P(X=0)=\dfrac12$, $P(X=1)=\dfrac14$ » et la proposition B : « $P(X=1)=\dfrac13$, $P(X=2)=\dfrac13$, $P(X=3)=\dfrac13$ ».`,
    r`**Étape 1 — Dénombrer les issues.**
Le dé possède $n$ faces numérotées de $1$ à $n$ et il est équilibré. Il y a donc $n$ issues équiprobables, chacune de probabilité $\dfrac1n$.

**Étape 2 — Dénombrer les issues favorables.**
L'événement $(X\leq4)$ correspond aux résultats $1$, $2$, $3$ et $4$. Comme $n\geq4$, ces quatre faces existent bien. Il y a donc $4$ issues favorables.

**Étape 3 — Calculer la probabilité.**
On obtient $P(X\leq4)=P(X=1)+P(X=2)+P(X=3)+P(X=4)=4\times\dfrac1n=\dfrac4n$. Pour $n=6$, cela donne $\dfrac46=\dfrac23$, ce qui est cohérent.

> **Conclusion.** L'expression de la probabilité est $\boxed{4/n}$.`,
    r`**Étape 1 — Dénombrer les tirages.**
L'urne contient $5$ boules et on en tire $2$ simultanément. Le nombre total de tirages est $\binom{5}{2}=10$, tous équiprobables. La variable $X$ compte les boules rouges parmi les deux boules tirées.

**Étape 2 — Calculer chaque probabilité.**
$X=0$ signifie que les deux boules sont blanches : $\binom{3}{2}=3$ tirages, donc $P(X=0)=\dfrac{3}{10}$. $X=1$ signifie une rouge et une blanche : $2\times3=6$ tirages, donc $P(X=1)=\dfrac{6}{10}$. $X=2$ signifie deux rouges : $\binom{2}{2}=1$ tirage, donc $P(X=2)=\dfrac{1}{10}$.

**Étape 3 — Vérifier et choisir.**
La somme vaut $\dfrac{3+6+1}{10}=1$. Les propositions A, B et C permutent les probabilités. Seule la proposition D donne la bonne répartition.

> **Conclusion.** La bonne réponse est la proposition D : « $P(X=0)=\dfrac{3}{10}$, $P(X=1)=\dfrac{6}{10}$, $P(X=2)=\dfrac{1}{10}$ ».`,
    r`**Étape 1 — Dénombrer les tirages.**
Le sac contient $5$ jetons et on en tire $2$ simultanément. Il y a $\binom{5}{2}=10$ tirages équiprobables. La somme $X$ vaut $6$ pour les paires dont les numéros additionnés donnent $6$.

**Étape 2 — Lister les tirages favorables.**
Les paires possibles sont $\{1;5\}$ et $\{2;4\}$. La paire $\{3;3\}$ est impossible car il n'y a qu'un seul jeton numéroté $3$. Il y a donc $2$ tirages favorables sur $10$.

**Étape 3 — Calculer la probabilité.**
On obtient $P(X=6)=\dfrac{2}{10}=\dfrac15=0{,}2$. On peut vérifier les autres sommes : $3$, $4$, $5$, $7$, $8$ et $9$ se répartissent sur les $8$ tirages restants.

> **Conclusion.** La probabilité vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Additionner les trois probabilités.**
Les probabilités données sont $0{,}4$, $0{,}6$ et $0{,}1$. Leur somme vaut $0{,}4+0{,}6+0{,}1=1{,}1$.

**Étape 2 — Comparer à la condition nécessaire.**
Les événements $(X=0)$, $(X=1)$ et $(X=2)$ sont incompatibles et leur réunion est l'univers, puisque $X$ ne prend que ces trois valeurs. Leur somme devrait donc valoir exactement $1$.

**Étape 3 — Conclure.**
Ici la somme vaut $1{,}1$, ce qui est impossible pour une loi de probabilité. Les données sont donc incohérentes.

> **Conclusion.** La réponse est « non » : $0{,}4+0{,}6+0{,}1=1{,}1\neq1$.`,
    r`**Étape 1 — Dénombrer les issues.**
Le lancer de deux dés équilibrés donne $36$ issues équiprobables. La somme $X$ varie de $2$ à $12$. On compte les issues favorables pour chaque somme proposée.

**Étape 2 — Vérifier A, B et C.**
$X=2$ n'est obtenu que par $(1;1)$, soit $P(X=2)=\dfrac{1}{36}$ : A est vraie. $X=5$ est obtenu par $(1;4)$, $(2;3)$, $(3;2)$ et $(4;1)$, soit $P(X=5)=\dfrac{4}{36}$ : B est vraie. $X=7$ est obtenu par $6$ issues, soit $P(X=7)=\dfrac{6}{36}$ : C est vraie.

**Étape 3 — Réfuter D.**
$X=12$ n'est obtenu que par $(6;6)$, donc $P(X=12)=\dfrac{1}{36}$ et non $\dfrac{2}{36}$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X=2)=\dfrac{1}{36}$ », la proposition B : « $P(X=5)=\dfrac{4}{36}$ » et la proposition C : « $P(X=7)=\dfrac{6}{36}$ ».`,
    r`**Étape 1 — Dénombrer les boules.**
L'urne contient $2$ boules rouges, $3$ boules bleues et $n$ boules vertes, soit $2+3+n=n+5$ boules au total. Toutes les boules sont équiprobables.

**Étape 2 — Identifier les issues favorables.**
L'événement $(X=3)$ signifie que la boule tirée est verte. Il y a $n$ boules vertes, donc $n$ issues favorables sur $n+5$ issues possibles.

**Étape 3 — Vérifier la loi complète.**
On a $P(X=1)=\dfrac{2}{n+5}$, $P(X=2)=\dfrac{3}{n+5}$ et $P(X=3)=\dfrac{n}{n+5}$. La somme vaut $\dfrac{2+3+n}{n+5}=1$, ce qui confirme la cohérence du résultat.

> **Conclusion.** L'expression de la probabilité est $\boxed{n/(n+5)}$.`,
    r`**Étape 1 — Écrire la somme des probabilités.**
Les six faces sont distinctes et exhaustives. La somme de leurs probabilités doit donc valoir $1$ :
$$a+a+a+2a+2a+2a=1.$$

**Étape 2 — Résoudre l'équation.**
Le membre de gauche vaut $3a+6a=9a$. Ainsi $9a=1$, donc $a=\dfrac19$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Les probabilités sont alors $\dfrac19$ pour les faces $1$, $2$, $3$ et $\dfrac29$ pour les faces $4$, $5$, $6$. Leur somme vaut $3\times\dfrac19+3\times\dfrac29=\dfrac39+\dfrac69=1$. Les valeurs $\dfrac16$, $\dfrac13$ et $\dfrac1{12}$ ne conviennent pas. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac19$ ».`,
    r`**Étape 1 — Dénombrer les tirages.**
L'urne contient $3+2+5=10$ boules et on en tire $3$ simultanément. Le nombre total de tirages est $\binom{10}{3}=120$, tous équiprobables.

**Étape 2 — Dénombrer les tirages favorables.**
Pour avoir exactement deux boules rouges, on choisit $2$ boules parmi les $3$ rouges et $1$ boule parmi les $7$ boules non rouges. Il y a donc $\binom{3}{2}\times\binom{7}{1}=3\times7=21$ tirages favorables.

**Étape 3 — Calculer la probabilité.**
On obtient $P(X=2)=\dfrac{21}{120}=\dfrac{7}{40}=0{,}175$. Les autres valeurs possibles de $X$ sont $0$, $1$ et $3$, mais la question ne demande que $P(X=2)$.

> **Conclusion.** La probabilité vaut $\boxed{0.175}$.`,
    r`**Étape 1 — Rappeler ce qui définit une loi.**
La loi de probabilité d'une variable aléatoire est la donnée des valeurs qu'elle prend et des probabilités de chacune de ces valeurs. Elle ne dépend pas de la façon dont les issues sont réparties entre les valeurs.

**Étape 2 — Comparer les deux variables.**
L'énoncé donne $P(X=x_i)=P(Y=x_i)$ pour toutes les valeurs $x_i$ prises. Les deux variables ont donc exactement les mêmes valeurs avec les mêmes probabilités.

**Étape 3 — Conclure.**
Même si $X$ et $Y$ ne coïncident pas issue par issue, elles possèdent la même loi de probabilité. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : si $P(X=x_i)=P(Y=x_i)$ pour toutes les valeurs $x_i$, alors $X$ et $Y$ ont la même loi.`,
    r`**Étape 1 — Lister les tirages et les sommes.**
Il y a $\binom{4}{2}=6$ tirages équiprobables : $\{1;2\}$ donne $3$, $\{1;3\}$ donne $4$, $\{1;4\}$ donne $5$, $\{2;3\}$ donne $5$, $\{2;4\}$ donne $6$ et $\{3;4\}$ donne $7$. Les valeurs prises par $X$ sont donc $3$, $4$, $5$, $6$ et $7$ : A est vraie.

**Étape 2 — Calculer les probabilités.**
La somme $5$ apparaît deux fois, donc $P(X=5)=\dfrac{2}{6}=\dfrac13$ : B est vraie. Les sommes $3$ et $7$ apparaissent chacune une fois, donc $P(X=3)=P(X=7)=\dfrac16$ : C est vraie.

**Étape 3 — Réfuter D.**
La somme $6$ n'apparaît qu'une seule fois, donc $P(X=6)=\dfrac16$ et non $\dfrac13$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ prend exactement $5$ valeurs : $3$, $4$, $5$, $6$ et $7$. », la proposition B : « $P(X=5)=\dfrac13$ » et la proposition C : « $P(X=3)=P(X=7)$ ».`,
    r`**Étape 1 — Identifier les faces bleues.**
Le dé possède $n$ faces, dont $4$ faces rouges. Les autres faces sont bleues, donc il y a $n-4$ faces bleues. Comme $n\geq4$, ce nombre est positif ou nul.

**Étape 2 — Calculer la probabilité.**
Les $n$ faces sont équiprobables. L'événement $(X=0)$ correspond à l'obtention d'une face bleue. Il y a $n-4$ issues favorables sur $n$ issues possibles, donc $P(X=0)=\dfrac{n-4}{n}$.

**Étape 3 — Vérifier.**
On a aussi $P(X=1)=\dfrac{4}{n}$, et $P(X=0)+P(X=1)=\dfrac{n-4}{n}+\dfrac{4}{n}=\dfrac{n}{n}=1$. Pour $n=10$, on obtient $P(X=0)=\dfrac{6}{10}=0{,}6$, ce qui est cohérent avec $6$ faces bleues sur $10$.

> **Conclusion.** L'expression de la probabilité est $\boxed{(n-4)/n}$.`,
  ],
  "1re-variables-aleatoires-p1-s3": [
    r`**Étape 1 — Rappeler la caractérisation.**
Pour qu'une liste $p_1,\ldots,p_m$ soit une loi de probabilité, chaque probabilité doit être comprise entre $0$ et $1$, et la somme de toutes les probabilités doit valoir $1$.

**Étape 2 — Comparer les propositions.**
La proposition A impose $p_i>1$, ce qui est impossible pour une probabilité. La proposition C impose une somme nulle, alors qu'elle doit valoir $1$. La proposition D oublie la condition sur la somme : une liste comme $0{,}6$ et $0{,}6$ serait acceptée à tort.

**Étape 3 — Conclure.**
Seule la proposition B réunit les deux conditions nécessaires et suffisantes. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0\leq p_i\leq1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$ ».`,
    r`**Étape 1 — Écrire la condition sur la somme.**
Les valeurs $0$, $1$ et $2$ sont distinctes et exhaustives. La somme de leurs probabilités doit donc être égale à $1$ :
$$P(X=0)+P(X=1)+P(X=2)=1.$$

**Étape 2 — Remplacer et isoler p.**
On a $0{,}25+0{,}4+p=1$, soit $0{,}65+p=1$. Donc $p=1-0{,}65=0{,}35$.

**Étape 3 — Vérifier les conditions.**
La valeur $p=0{,}35$ est bien comprise entre $0$ et $1$, et la somme $0{,}25+0{,}4+0{,}35=1$. La liste définit donc bien une loi de probabilité.

> **Conclusion.** La valeur de $p$ est $\boxed{0.35}$.`,
    r`**Étape 1 — Interpréter les événements.**
Les événements $(X=x_1),\ldots,(X=x_m)$ sont deux à deux incompatibles, car une issue ne peut pas donner deux valeurs différentes à $X$. De plus, leur réunion est l'univers $\Omega$, car toute issue donne une valeur à $X$.

**Étape 2 — Appliquer l'additivité.**
Comme ces événements forment une partition de $\Omega$, la probabilité de leur réunion est la somme de leurs probabilités. Or la probabilité de $\Omega$ vaut $1$.

**Étape 3 — Conclure.**
On obtient bien $\sum_{i=1}^m p_i=\sum_{i=1}^m P(X=x_i)=P(\Omega)=1$.

> **Conclusion.** La réponse est « oui » : on a nécessairement $\sum_{i=1}^m p_i=1$.`,
    r`**Étape 1 — Vérifier l'encadrement et la somme.**
Les probabilités $0{,}2$, $0{,}5$ et $0{,}3$ sont toutes comprises entre $0$ et $1$. Leur somme vaut $0{,}2+0{,}5+0{,}3=1$. Les propositions A et B sont donc vraies.

**Étape 2 — Lire la probabilité de X égal à 0.**
Par définition de la loi donnée, $P(X=0)=0{,}5$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
La probabilité $P(X=-1)$ vaut $0{,}2$, qui est strictement positive. Une probabilité ne peut d'ailleurs jamais être négative. La proposition D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque probabilité est comprise entre $0$ et $1$. », la proposition B : « La somme des probabilités vaut $1$. » et la proposition C : « $P(X=0)=0{,}5$. ».`,
    r`**Étape 1 — Utiliser la somme des probabilités.**
La variable $X$ ne prend que les valeurs $0$ et $1$. Les événements $(X=0)$ et $(X=1)$ sont incompatibles et de réunion $\Omega$, donc
$$P(X=0)+P(X=1)=1.$$

**Étape 2 — Remplacer P(X=1) par a.**
On a $P(X=0)+a=1$. En isolant $P(X=0)$, on obtient $P(X=0)=1-a$.

**Étape 3 — Vérifier le domaine.**
Comme $a\in[0\,;\,1]$, la valeur $1-a$ appartient aussi à $[0\,;\,1]$. Pour $a=0{,}3$, on retrouve $P(X=0)=0{,}7$, et la somme vaut bien $1$.

> **Conclusion.** L'expression de la probabilité est $\boxed{1-a}$.`,
    r`**Étape 1 — Éliminer les listes A et B.**
Pour la liste A, la somme vaut $0{,}5+0{,}6=1{,}1\neq1$ : elle ne définit pas une loi. Pour la liste B, la probabilité $-0{,}2$ est négative, ce qui est impossible pour une probabilité.

**Étape 2 — Vérifier la liste C.**
Les probabilités $0{,}25$ et $0{,}75$ sont dans $[0\,;\,1]$ et leur somme vaut $0{,}25+0{,}75=1$. La liste C définit donc une loi de probabilité.

**Étape 3 — Éliminer la liste D.**
Pour la liste D, la somme vaut $0{,}3+0{,}3=0{,}6\neq1$. Elle ne convient pas. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $P(X=0)=0{,}25$, $P(X=1)=0{,}75$ ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Les trois valeurs $0$, $1$ et $2$ sont distinctes. La somme des probabilités doit donc valoir $1$ :
$$2a+3a+5a=1.$$

**Étape 2 — Résoudre l'équation.**
Le membre de gauche se réduit à $10a$. Ainsi $10a=1$, donc $a=\dfrac{1}{10}=0{,}1$.

**Étape 3 — Vérifier l'encadrement.**
Les probabilités valent alors $0{,}2$, $0{,}3$ et $0{,}5$. Elles sont toutes comprises entre $0$ et $1$, et leur somme vaut $0{,}2+0{,}3+0{,}5=1$. La liste définit bien une loi.

> **Conclusion.** La valeur de $a$ est $\boxed{0.1}$.`,
    r`**Étape 1 — Vérifier la première condition.**
Par hypothèse, chaque $p_i$ est positif ou nul. De plus, comme la somme des $p_i$ vaut $1$, chaque $p_i$ est nécessairement inférieur ou égal à $1$.

**Étape 2 — Vérifier la seconde condition.**
La somme des probabilités est donnée égale à $1$. Les deux conditions de la caractérisation d'une loi de probabilité sont donc réunies.

**Étape 3 — Conclure.**
Réciproquement, toute liste de valeurs distinctes munie de probabilités positives ou nulles de somme $1$ définit bien une loi de probabilité sur ces valeurs.

> **Conclusion.** La réponse est « oui » : si $p_i\geq0$ et $\sum_{i=1}^m p_i=1$, la liste définit une loi de probabilité.`,
    r`**Étape 1 — Vérifier l'encadrement et la somme.**
Les probabilités $0{,}1$, $0{,}3$ et $0{,}6$ sont comprises entre $0$ et $1$, et $0{,}1+0{,}3+0{,}6=1$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier l'incompatibilité.**
Les valeurs $-2$, $0$ et $3$ sont distinctes. Une issue ne peut pas donner simultanément deux valeurs différentes à $X$, donc les événements $(X=-2)$, $(X=0)$ et $(X=3)$ sont deux à deux incompatibles. La proposition C est vraie.

**Étape 3 — Réfuter D.**
La loi donne $P(X=0)=0{,}3$ et non $0{,}6$. La proposition D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0\leq P(X=x)\leq1$ pour chaque valeur $x$ prise par $X$. », la proposition B : « $P(X=-2)+P(X=0)+P(X=3)=1$. » et la proposition C : « Les événements $(X=-2)$, $(X=0)$ et $(X=3)$ sont deux à deux incompatibles. ».`,
    r`**Étape 1 — Écrire la condition de somme.**
La variable $X$ prend les valeurs $0$, $1$ et $2$. La somme des trois probabilités doit valoir $1$ :
$$P(X=0)+P(X=1)+P(X=2)=1.$$

**Étape 2 — Remplacer les données.**
On a $a+2a+P(X=2)=1$, soit $3a+P(X=2)=1$.

**Étape 3 — Isoler l'inconnue.**
En retranchant $3a$ des deux membres, on obtient $P(X=2)=1-3a$. Pour $a=0{,}2$, cela donne $P(X=2)=0{,}4$, et la somme $0{,}2+0{,}4+0{,}4$ vaut bien $1$.

> **Conclusion.** L'expression de la probabilité est $\boxed{1-3a}$.`,
    r`**Étape 1 — Écrire les trois conditions de positivité.**
Les probabilités doivent être positives ou nulles : $a\geq0$, $2a\geq0$ et $1-3a\geq0$. La deuxième condition est équivalente à $a\geq0$, et la troisième donne $3a\leq1$, soit $a\leq\dfrac13$.

**Étape 2 — Vérifier les majorations par 1.**
Pour $a\in\left[0\,;\,\dfrac13\right]$, on a $a\leq\dfrac13\leq1$, $2a\leq\dfrac23\leq1$ et $1-3a\leq1$. Les trois probabilités sont donc bien dans $[0\,;\,1]$. Leur somme vaut $a+2a+1-3a=1$ pour tout $a$.

**Étape 3 — Conclure et éliminer les autres propositions.**
L'ensemble exact des valeurs convenables est donc $\left[0\,;\,\dfrac13\right]$. Les intervalles plus larges donnent des probabilités négatives, et la valeur unique $\dfrac13$ oublie les autres possibilités. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $a\in\left[0\,;\,\dfrac13\right]$ ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Les valeurs $1$, $2$ et $3$ sont distinctes. La somme des probabilités doit donc être égale à $1$ :
$$a+2a+(a+0{,}1)=1.$$

**Étape 2 — Résoudre l'équation.**
Le membre de gauche se réduit à $4a+0{,}1$. Ainsi $4a=1-0{,}1=0{,}9$, donc $a=\dfrac{0{,}9}{4}=0{,}225$.

**Étape 3 — Vérifier l'encadrement.**
Les probabilités valent alors $0{,}225$, $0{,}45$ et $0{,}325$. Elles sont toutes comprises entre $0$ et $1$, et leur somme vaut $0{,}225+0{,}45+0{,}325=1$. La liste définit bien une loi.

> **Conclusion.** La valeur de $a$ est $\boxed{0.225}$.`,
    r`**Étape 1 — Additionner les probabilités.**
La liste proposée donne $P(X=0)=0{,}3$, $P(X=1)=0{,}3$ et $P(X=2)=0{,}3$. La somme vaut donc $0{,}3+0{,}3+0{,}3=0{,}9$.

**Étape 2 — Comparer à la condition nécessaire.**
Pour définir une loi de probabilité, la somme des probabilités doit être exactement égale à $1$. Ici elle vaut $0{,}9$, ce qui laisse une probabilité manquante de $0{,}1$ sur l'ensemble de l'univers.

**Étape 3 — Conclure.**
Cette liste ne définit donc pas une loi de probabilité. Les trois probabilités sont bien dans $[0\,;\,1]$, mais la condition sur la somme n'est pas vérifiée.

> **Conclusion.** La réponse est « non » : $0{,}3+0{,}3+0{,}3=0{,}9\neq1$.`,
    r`**Étape 1 — Établir les conditions.**
Pour $P(X=0)=a$, $P(X=1)=1-2a$ et $P(X=2)=a$, il faut $a\geq0$ et $1-2a\geq0$, soit $a\leq\dfrac12$. Pour $a\in\left[0\,;\,\dfrac12\right]$, on a aussi $a\leq1$ et $1-2a\leq1$. La somme vaut $a+1-2a+a=1$.

**Étape 2 — Tester les valeurs proposées.**
Pour $a=0$, les probabilités sont $0$, $1$ et $0$ : la liste convient. Pour $a=\dfrac12$, elles valent $\dfrac12$, $0$ et $\dfrac12$ : elle convient aussi. Les propositions A et B sont vraies.

**Étape 3 — Tester a égal à 3/4 et conclure.**
Pour $a=\dfrac34$, on obtient $P(X=1)=1-\dfrac32=-\dfrac12<0$ : la liste ne convient pas. C est fausse. L'ensemble exact est $\left[0\,;\,\dfrac12\right]$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a=0$ convient. », la proposition B : « $a=\dfrac12$ convient. » et la proposition D : « L'ensemble exact des valeurs de $a$ qui conviennent est $\left[0\,;\,\dfrac12\right]$. ».`,
    r`**Étape 1 — Écrire la condition de somme.**
La variable $X$ prend les valeurs $0$, $1$ et $2$. La somme des probabilités doit valoir $1$ :
$$P(X=0)+P(X=1)+P(X=2)=1.$$

**Étape 2 — Remplacer les données.**
On a $a+(a+0{,}1)+P(X=2)=1$, soit $2a+0{,}1+P(X=2)=1$.

**Étape 3 — Isoler l'inconnue.**
On obtient $P(X=2)=1-0{,}1-2a=0{,}9-2a$. Pour $a=0{,}2$, cela donne $P(X=2)=0{,}5$, et la somme $0{,}2+0{,}3+0{,}5$ vaut bien $1$.

> **Conclusion.** L'expression de la probabilité est $\boxed{0.9-2a}$.`,
    r`**Étape 1 — Vérifier l'appartenance à [0;1].**
Pour $a\in[0\,;\,1]$, on a $a^2\in[0\,;\,1]$ et $(1-a)^2\in[0\,;\,1]$. De plus $2a(1-a)\geq0$ et $2a(1-a)\leq\dfrac12\leq1$ car le produit $a(1-a)$ est maximal pour $a=\dfrac12$. Ainsi chaque probabilité est dans $[0\,;\,1]$.

**Étape 2 — Calculer la somme.**
En développant,
$$a^2+2a(1-a)+(1-a)^2=a^2+2a-2a^2+1-2a+a^2=1.$$
On peut aussi écrire cette somme comme $(a+(1-a))^2=1^2=1$.

**Étape 3 — Éliminer les autres propositions.**
La somme n'est pas $a^2+(1-a)^2$, qui vaudrait par exemple $\dfrac12$ pour $a=\dfrac12$, et elle n'est pas $2a(1-a)$. Les trois probabilités ne sont pas égales pour tout $a$. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Chaque probabilité est dans $[0\,;\,1]$ et leur somme vaut $(a+1-a)^2=1$. ».`,
    r`**Étape 1 — Écrire les conditions de positivité.**
Les trois probabilités $2a$, $3a$ et $1-5a$ doivent être positives ou nulles. Les deux premières donnent $a\geq0$ ; la troisième donne $1-5a\geq0$, soit $a\leq\dfrac15$.

**Étape 2 — Vérifier les majorations par 1.**
Pour $a\in\left[0\,;\,\dfrac15\right]$, on a $2a\leq\dfrac25\leq1$, $3a\leq\dfrac35\leq1$ et $1-5a\leq1$. La somme vaut $2a+3a+1-5a=1$. Ainsi toute valeur de cet intervalle convient.

**Étape 3 — Trouver le maximum.**
La plus grande valeur possible est donc la borne supérieure $a=\dfrac15=0{,}2$. Pour cette valeur, les probabilités sont $0{,}4$, $0{,}6$ et $0$, qui sont bien dans $[0\,;\,1]$ et de somme $1$.

> **Conclusion.** La plus grande valeur possible de $a$ est $\boxed{0.2}$.`,
    r`**Étape 1 — Rappeler la première condition.**
Pour définir une loi de probabilité, chaque probabilité $p_i$ doit vérifier $0\leq p_i\leq1$. En particulier, aucune probabilité ne peut être strictement négative.

**Étape 2 — Appliquer à l'hypothèse.**
L'énoncé suppose que l'un des $p_i$ est strictement négatif. Même si la somme des $p_i$ vaut $1$, cette valeur viole la condition $p_i\geq0$.

**Étape 3 — Conclure.**
La liste ne peut donc pas définir une loi de probabilité. La condition sur la somme est nécessaire mais pas suffisante : il faut aussi que chaque probabilité soit positive ou nulle.

> **Conclusion.** La réponse est « non » : une probabilité strictement négative viole la condition $0\leq p_i\leq1$, même si $\sum_{i=1}^m p_i=1$.`,
    r`**Étape 1 — Vérifier l'incompatibilité et la réunion.**
Les valeurs $x_1,\ldots,x_m$ sont distinctes : une issue ne peut pas donner deux valeurs différentes à $X$. Les événements $(X=x_i)$ sont donc deux à deux incompatibles. De plus, toute issue donne l'une de ces valeurs, donc leur réunion est $\Omega$. A et B sont vraies.

**Étape 2 — Vérifier l'encadrement et la somme.**
Comme $p_i=P(X=x_i)$ est une probabilité, on a $0\leq p_i\leq1$. Comme les événements forment une partition de $\Omega$, l'additivité donne $\sum_{i=1}^m p_i=P(\Omega)=1$. C est vraie.

**Étape 3 — Réfuter D.**
Si tous les $p_i$ sont positifs ou nuls, leur somme est nécessairement égale à $1$, et non à $0{,}9$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les événements $(X=x_1),\ldots,(X=x_m)$ sont deux à deux incompatibles. », la proposition B : « La réunion des événements $(X=x_1),\ldots,(X=x_m)$ est l'univers $\Omega$. » et la proposition C : « On a $0\leq p_i\leq1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$. ».`,
    r`**Étape 1 — Écrire la condition de somme.**
La variable $X$ prend les quatre valeurs $1$, $2$, $3$ et $4$. La somme des quatre probabilités doit valoir $1$ :
$$P(X=1)+P(X=2)+P(X=3)+P(X=4)=1.$$

**Étape 2 — Remplacer les données.**
On a $a+(a+0{,}1)+2a+P(X=4)=1$, soit $4a+0{,}1+P(X=4)=1$.

**Étape 3 — Isoler l'inconnue.**
On obtient $P(X=4)=1-0{,}1-4a=0{,}9-4a$. Pour $a=0{,}1$, cela donne $P(X=4)=0{,}5$, et la somme $0{,}1+0{,}2+0{,}2+0{,}5$ vaut bien $1$.

> **Conclusion.** L'expression de la probabilité est $\boxed{0.9-4a}$.`,
  ],
  "1re-variables-aleatoires-p2-s0": [
    r`**Étape 1 — Appliquer la définition de l'espérance.**
On a $E(X)=\sum x_ip_i$, c'est-à-dire ici $E(X)=0\times\frac14+1\times\frac12+2\times\frac14$.

**Étape 2 — Calculer chaque terme.**
On obtient $0+\frac12+\frac12=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. L'espérance est bien comprise entre la plus petite valeur $0$ et la plus grande valeur $2$. On peut vérifier que la somme des probabilités vaut $\frac14+\frac12+\frac14=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.**
Par définition, l'espérance d'une variable aléatoire $X$ prenant les valeurs $x_i$ avec les probabilités $p_i$ est $E(X)=\sum_{i=1}^{m}x_ip_i$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition B. A est l'espérance de $X^2$, C est la moyenne simple et D est le carré de l'espérance.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $0$ et $1$ avec probabilités $\frac12$ et $\frac12$, on obtient $E(X)=0\times\frac12+1\times\frac12=\frac12$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sum_{i=1}^{m} x_ip_i$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $X$ prenant les valeurs $0$ et $2$ avec les probabilités $\frac12$ et $\frac12$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(X)=0\times\frac12+2\times\frac12=1$.

**Étape 3 — Comparer aux valeurs prises.**
La valeur $1$ n'est pas prise par $X$, qui ne vaut que $0$ ou $2$. L'espérance n'est donc pas nécessairement une valeur de la variable.

> **Conclusion.** La réponse est « non » : $E(X)$ n'est pas toujours égale à l'une des valeurs prises par $X$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $E(X)=(-2)\times 0{,}2+0\times 0{,}5+3\times 0{,}3$.

**Étape 2 — Calculer terme à terme.**
On obtient $-0{,}4+0+0{,}9=0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. Le résultat est cohérent : il est compris entre la plus petite valeur $-2$ et la plus grande valeur $3$. On peut vérifier que $0{,}2+0{,}5+0{,}3=1$, donc la loi de $X$ est bien une loi de probabilité.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire les probabilités.**
La variable $X$ prend les valeurs $1$, $2$ et $3$, chacune avec la probabilité $\frac13$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(X)=1\times\frac13+2\times\frac13+3\times\frac13=\frac{1+2+3}{3}=\frac63=2$.

**Étape 3 — Éliminer les distracteurs.**
A est la plus petite valeur, B la plus grande et C est la probabilité commune. D est correcte. L'espérance est bien le centre de la loi uniforme.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Appliquer la définition.**
On a $E(X)=2\times 0{,}3+5\times 0{,}5+8\times 0{,}2$.

**Étape 2 — Calculer chaque produit.**
On obtient $0{,}6+2{,}5+1{,}6=4{,}7$.

**Étape 3 — Conclure.**
La valeur cherchée est $4{,}7$. La valeur $2$ a une probabilité $0{,}3$ supérieure à celle de $8$ qui vaut $0{,}2$, ce qui explique un résultat $4{,}7$ inférieur à la moyenne simple $5$. On vérifie que $0{,}3+0{,}5+0{,}2=1$ et que $4{,}7$ est bien compris entre $2$ et $8$.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}7}$.`,
    r`**Étape 1 — Rappeler la loi de probabilité.**
La somme des probabilités des issues d'une expérience aléatoire vaut toujours $1$ : $p_1+\cdots+p_m=1$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette propriété. B est la valeur de l'événement impossible, C est l'espérance et D est le nombre de valeurs prises par $X$.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $0$, $1$ et $2$ avec probabilités $\frac14$, $\frac12$ et $\frac14$, on a bien $\frac14+\frac12+\frac14=1$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Écrire l'espérance.**
Pour $X$ prenant $0$ et $1$ avec les probabilités $1-p$ et $p$, on a $E(X)=0\times(1-p)+1\times p$.

**Étape 2 — Simplifier.**
On obtient $E(X)=p$. L'espérance d'une variable indicatrice est donc égale à la probabilité de l'événement qu'elle indique.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $p=0{,}3$, on obtient $E(X)=0{,}3$.

> **Conclusion.** La réponse est « oui » : si $P(X=1)=p$, alors $E(X)=p$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la définition de l'espérance : vraie. B : une valeur négative peut avoir une probabilité positive et contribuer négativement à la somme, donc $E(X)$ peut être négatif : vraie. C : par exemple $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $1$, qui n'est pas une valeur prise : vraie.

**Étape 2 — Réfuter D.**
D est fausse : la somme des probabilités d'une loi vaut $1$ et non $0$. C'est une propriété fondamentale de toute loi de probabilité.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=\sum_{i=1}^{m}x_ip_i$ », la proposition B : « $E(X)$ peut être négative » et la proposition C : « $E(X)$ n'est pas nécessairement une valeur prise par $X$ ».`,
    r`**Étape 1 — Appliquer la définition.**
On a $E(X)=1\times 0{,}6+4\times 0{,}4$.

**Étape 2 — Calculer.**
On obtient $0{,}6+1{,}6=2{,}2$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à ce calcul. C est correcte. On peut vérifier que $2{,}2$ est bien compris entre les valeurs extrêmes $1$ et $4$, et plus proche de $1$ car $P(X=1)=0{,}6>0{,}4=P(X=4)$.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}2$ ».`,
    r`**Étape 1 — Déterminer la loi du gain.**
L'urne contient $10$ boules. Les probabilités de tirer une verte, une blanche et une rouge sont respectivement $\frac{3}{10}=0{,}3$, $\frac{2}{10}=0{,}2$ et $\frac{5}{10}=0{,}5$. Les gains associés sont $2$, $0$ et $-4$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(G)=2\times 0{,}3+0\times 0{,}2+(-4)\times 0{,}5=0{,}6-2=-1{,}4$.

**Étape 3 — Conclure.**
L'espérance du gain est $-1{,}4$ € : le jeu est en moyenne défavorable. On peut vérifier que $0{,}3+0{,}2+0{,}5=1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1{,}4}$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $E(X)=(-1)\times 0{,}2+0\times 0{,}3+2\times 0{,}5$.

**Étape 2 — Calculer.**
On obtient $-0{,}2+0+1=0{,}8$.

**Étape 3 — Éliminer les distracteurs.**
A, C et D ne correspondent pas à ce calcul. B est correcte. On vérifie que $0{,}2+0{,}3+0{,}5=1$. Le résultat est cohérent : il est compris entre $-1$ et $2$, et la valeur $2$, de probabilité $0{,}5$, pèse le plus dans la moyenne.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}8$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Si $X$ et $Y$ ont la même loi, elles prennent les mêmes valeurs $x_i$ avec les mêmes probabilités $p_i$.

**Étape 2 — Comparer les espérances.**
On a $E(X)=\sum x_ip_i$ et $E(Y)=\sum x_ip_i$, donc $E(X)=E(Y)$.

**Étape 3 — Conclure.**
Les deux variables ont donc la même espérance. La réponse est positive. L'espérance ne dépend que de la loi de la variable, pas du nom qu'on lui donne.

> **Conclusion.** La réponse est « oui » : deux variables ayant la même loi ont la même espérance.`,
    r`**Étape 1 — Vérifier A.**
On a $E(X)=1\times 0{,}2+3\times 0{,}5+5\times 0{,}3=0{,}2+1{,}5+1{,}5=3{,}2$ : A est vraie, B est fausse.

**Étape 2 — Vérifier C et D.**
Comme $E(X)=3{,}2>0$, C est vraie. Par définition, $E(X)$ est la moyenne des valeurs $x_i$ pondérées par les probabilités $p_i$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=3{,}2$ », la proposition C : « $E(X)>0$ » et la proposition D : « $E(X)$ est une moyenne pondérée des valeurs de $X$ ».`,
    r`**Étape 1 — Déterminer la loi du gain.**
Un dé équilibré a six issues équiprobables. La probabilité d'obtenir $6$ est $\frac16$, celle d'obtenir $4$ ou $5$ est $\frac26=\frac13$, et celle d'obtenir $1$, $2$ ou $3$ est $\frac36=\frac12$. Les gains correspondants sont $6$, $3$ et $0$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(G)=6\times\frac16+3\times\frac13+0\times\frac12=1+1+0=2$.

**Étape 3 — Conclure.**
L'espérance du gain est $2$ €. On peut vérifier que les probabilités $\frac16+\frac13+\frac12=1$ et que le gain moyen est cohérent avec les valeurs proposées.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'espérance du gain net.**
Le gain net $G$ prend la valeur $8$ avec la probabilité $p$ et la valeur $-2$ avec la probabilité $1-p$. Donc $E(G)=8p-2(1-p)$.

**Étape 2 — Simplifier.**
On obtient $E(G)=8p-2+2p=10p-2$.

**Étape 3 — Résoudre l'équation d'équité.**
Le jeu est équitable lorsque $E(G)=0$, soit $10p-2=0$, donc $10p=2$ et $p=\frac{2}{10}=0{,}2$. La valeur cherchée est $0{,}2$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer l'espérance des recettes.**
Les recettes $R$ valent $10$, $4$ ou $0$ avec les probabilités $0{,}05$, $0{,}1$ et $0{,}85$. Donc $E(R)=10\times 0{,}05+4\times 0{,}1+0\times 0{,}85=0{,}5+0{,}4=0{,}9$.

**Étape 2 — Tenir compte du prix du billet.**
Le gain net est $G=R-2$, donc $E(G)=E(R)-2=0{,}9-2=-1{,}1$.

**Étape 3 — Éliminer les distracteurs.**
A est l'espérance des recettes, B est le prix du billet et C omet le prix dans le calcul. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-1{,}1$ ».`,
    r`**Étape 1 — Définir le gain net.**
Le gain net $G$ est la recette diminuée de la mise. Dire que le jeu est équitable signifie que ni le joueur ni l'organisateur n'est favorisé en moyenne.

**Étape 2 — Traduire avec l'espérance.**
Cette condition s'écrit $E(G)=0$. Si $E(G)>0$, le jeu est favorable au joueur ; si $E(G)<0$, il lui est défavorable.

**Étape 3 — Conclure.**
L'équivalence proposée est vraie. La réponse est positive. Par exemple, un gain net prenant $+2$ et $-2$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $0$ : le jeu est équitable.

> **Conclusion.** La réponse est « oui » : un jeu est équitable si et seulement si $E(G)=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $X$ prend $-1$ et $1$ avec probabilités $\frac12$ et $\frac12$, alors $E(X)=-1\times\frac12+1\times\frac12=0$ : vraie. B : un gain net peut être négatif en moyenne, par exemple $E(G)=-1{,}4$ ci-dessus : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : le même exemple $X\in\{-1\,;\,1\}$ avec $E(X)=0$ montre que $X$ n'est pas identiquement nulle. D est vraie : c'est la définition d'un jeu équitable.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on peut avoir $E(X)=0$ alors que $X$ prend les valeurs $-1$ et $1$ », la proposition B : « l'espérance d'un gain net peut être négative » et la proposition D : « un jeu est équitable lorsque son gain net espéré est nul ».`,
    r`**Étape 1 — Calculer l'espérance des recettes.**
Il y a un ticket à $500$ €, deux tickets à $100$ € et $997$ tickets à $0$ € sur $1000$ tickets. Donc $E(R)=500\times\frac{1}{1000}+100\times\frac{2}{1000}+0\times\frac{997}{1000}=0{,}5+0{,}2=0{,}7$.

**Étape 2 — Retrancher le prix du ticket.**
Le gain net est $G=R-2$, donc $E(G)=E(R)-2=0{,}7-2=-1{,}3$.

**Étape 3 — Conclure.**
L'espérance du gain net par ticket est $-1{,}3$ €. On peut vérifier que $500\times 1+100\times 2=700$, soit $0{,}7$ € de recette moyenne par ticket.

> **Conclusion.** La valeur cherchée est $\boxed{-1{,}3}$.`,
  ],
  "1re-variables-aleatoires-p2-s1": [
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=2\times 0{,}3+5\times 0{,}7=0{,}6+3{,}5=4{,}1$.

**Étape 2 — Interpréter la moyenne empirique.**
Quand $N$ est grand, la moyenne $\frac{X_1+\cdots+X_N}{N}$ se rapproche de $E(X)$ par la loi des grands nombres.

**Étape 3 — Conclure.**
La moyenne empirique tend donc vers $4{,}1$. On peut vérifier que $4{,}1$ est bien compris entre les valeurs extrêmes $2$ et $5$.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}1}$.`,
    r`**Étape 1 — Rappeler l'interprétation.**
Si l'on répète l'expérience un grand nombre de fois, la moyenne des valeurs observées se rapproche de l'espérance $E(X)$.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cette interprétation. A est une moyenne pondérée par des probabilités mais divisée par $N$, C n'a pas de sens général et D est l'espérance du carré.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$, on a $E(X)=1$. Sur un grand nombre de lancers, la moyenne observée est voisine de $1$, et non de $\sqrt1$ ou de $E(X^2)=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X)$ ».`,
    r`**Étape 1 — Interpréter la fréquence.**
La fréquence d'une valeur $x_i$ est le quotient de son effectif par le nombre $N$ de répétitions.

**Étape 2 — Utiliser la moyenne à long terme.**
Quand $N$ devient grand, la fréquence observée de $x_i$ se rapproche de la probabilité $p_i$ de cette valeur. C'est le point de départ de l'interprétation de l'espérance comme moyenne à long terme.

**Étape 3 — Conclure.**
La fréquence se rapproche bien de $p_i$. La réponse est positive. Par exemple, pour un dé équilibré, la fréquence du $6$ se rapproche de $\frac16$.

> **Conclusion.** La réponse est « oui » : la fréquence de $x_i$ se rapproche de $p_i$.`,
    r`**Étape 1 — Écrire la loi du dé.**
Un dé équilibré prend les valeurs $1$, $2$, $3$, $4$, $5$ et $6$, chacune avec la probabilité $\frac16$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(X)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=3{,}5$.

**Étape 3 — Interpréter.**
Quand $N$ est grand, la moyenne des résultats se rapproche de $E(X)=3{,}5$. La valeur cherchée est $3{,}5$. Elle n'est pas une valeur prise par le dé, ce qui illustre qu'une espérance n'est pas nécessairement une valeur de la variable.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}5}$.`,
    r`**Étape 1 — Rappeler l'interprétation du gain net.**
L'espérance $E(G)$ représente le gain net moyen par partie sur un grand nombre de parties.

**Étape 2 — Interpréter le signe.**
Ici $E(G)=-2<0$ : le jeu est défavorable au joueur. En moyenne, sur un grand nombre de parties, le joueur perd $2$ € par partie.

**Étape 3 — Éliminer les distracteurs.**
A est le signe opposé, B est fausse car le joueur peut gagner certaines parties et C contredit l'interprétation de l'espérance. D est correcte. Le mot important est « en moyenne ».

> **Conclusion.** La bonne réponse est la proposition D : « perd en moyenne $2$ € par partie ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
On a $E(X)=0\times 0{,}2+1\times 0{,}5+2\times 0{,}3=0+0{,}5+0{,}6=1{,}1$.

**Étape 2 — Multiplier par le nombre de répétitions.**
La somme totale attendue sur $N=2000$ répétitions vaut $N\,E(X)=2000\times 1{,}1$.

**Étape 3 — Calculer.**
On obtient $2000\times 1{,}1=2200$. La valeur cherchée est $2200$. On peut vérifier que la moyenne par répétition est bien $1{,}1$.

> **Conclusion.** La valeur cherchée est $\boxed{2200}$.`,
    r`**Étape 1 — Rappeler le résultat de convergence.**
Si $X_1,\ldots,X_N$ sont les valeurs observées lors de répétitions indépendantes, la moyenne empirique $\frac{X_1+\cdots+X_N}{N}$ se rapproche de $E(X)$ quand $N$ devient grand.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette interprétation. B, C et D ne sont pas des valeurs vers lesquelles la moyenne observée converge en général.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $1$ et $3$ avec probabilités $\frac12$ et $\frac12$, on a $E(X)=2$. Sur un grand nombre de répétitions, la moyenne observée est voisine de $2$, valeur qui n'est pourtant pas prise par $X$.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X)$ ».`,
    r`**Étape 1 — Interpréter $E(G)$.**
L'espérance du gain net $G$ est le gain moyen par partie sur un grand nombre de parties. Ici $E(G)=-2<0$, donc le jeu est défavorable au joueur.

**Étape 2 — Distinguer moyenne et cas particulier.**
Une espérance négative signifie que le joueur perd en moyenne $2$ € par partie, mais elle ne dit rien du résultat d'une partie isolée : il peut gagner $10$ € sur certaines parties.

**Étape 3 — Conclure.**
Le joueur ne perd donc pas nécessairement à chaque partie. La réponse est négative. Sur un grand nombre de parties seulement, la perte moyenne s'approche de $2$ €.

> **Conclusion.** La réponse est « non » : $E(G)<0$ ne signifie pas que le joueur perd à chaque partie.`,
    r`**Étape 1 — Vérifier A.**
A est l'interprétation de l'espérance comme moyenne à long terme : la moyenne empirique se rapproche de $E(X)$ : vraie.

**Étape 2 — Vérifier B et C.**
B est la convergence des fréquences vers les probabilités : vraie. C est vraie : par exemple, $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $1$, qui n'est pas une valeur prise.

**Étape 3 — Réfuter D et conclure.**
D est fausse : un jeu peut avoir $E(G)<0$ tout en permettant de gagner sur certaines parties. Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la moyenne empirique sur un grand nombre de répétitions se rapproche de $E(X)$ », la proposition B : « la fréquence d'une valeur $x_i$ se rapproche de sa probabilité $p_i$ » et la proposition C : « $E(X)$ peut ne pas être une valeur prise par $X$ ».`,
    r`**Étape 1 — Utiliser la perte moyenne.**
On donne $E(G)=-2$, donc le joueur perd en moyenne $2$ € par partie sur un grand nombre de parties.

**Étape 2 — Multiplier par le nombre de parties.**
Sur $500$ parties, la perte totale moyenne est $500\times 2=1000$ €.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $100$ parties, B à $250$ parties et D à $1000$ parties. C est correcte. On peut vérifier que $500\times(-2)=-1000$, soit une perte de $1000$ €.

> **Conclusion.** La bonne réponse est la proposition C : « $1000$ € ».`,
    r`**Étape 1 — Calculer l'espérance du gain net.**
On a $E(G)=10\times 0{,}05+(-2)\times 0{,}95=0{,}5-1{,}9=-1{,}4$.

**Étape 2 — Multiplier par le nombre de parties.**
Sur $200$ parties indépendantes, le gain total attendu vaut $200\times E(G)=200\times(-1{,}4)$.

**Étape 3 — Calculer.**
On obtient $200\times(-1{,}4)=-280$. La valeur cherchée est $-280$. Le signe négatif signifie une perte moyenne totale de $280$ €.

> **Conclusion.** La valeur cherchée est $\boxed{-280}$.`,
    r`**Étape 1 — Interpréter l'espérance.**
L'espérance $E(G)$ est le gain net moyen par partie lorsque l'on répète le jeu un grand nombre de fois.

**Étape 2 — Traduire $E(G)=-2$.**
Ici $E(G)=-2<0$ : en moyenne, le joueur perd $2$ € par partie. La proposition A est donc vraie.

**Étape 3 — Éliminer les distracteurs.**
B est le signe opposé, C est fausse car le joueur ne perd pas exactement $2$ € à chaque partie et D est contraire à une espérance négative. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « le joueur perd en moyenne $2$ € par partie ».`,
    r`**Étape 1 — Définir un jeu favorable.**
Un jeu est favorable au joueur lorsque son gain net espéré est strictement positif, c'est-à-dire $E(G)>0$.

**Étape 2 — Interpréter sur un grand nombre de parties.**
Si $E(G)>0$, alors sur un grand nombre de parties le gain moyen par partie est positif : le joueur gagne en moyenne $E(G)$ euros par partie.

**Étape 3 — Conclure.**
L'équivalence est vraie. La réponse est positive. Si $E(G)=0$, le jeu est équitable ; si $E(G)<0$, il est défavorable.

> **Conclusion.** La réponse est « oui » : un jeu favorable vérifie $E(G)>0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'interprétation de l'espérance comme moyenne à long terme : vraie. B est la convergence des fréquences observées vers les probabilités : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : par exemple, $X$ prenant $-1$ et $1$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $0$, qui n'est pas une valeur prise. D est vraie : c'est la définition d'un jeu favorable.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la moyenne empirique se rapproche de $E(X)$ quand $N$ est grand », la proposition B : « les fréquences observées se rapprochent des probabilités $p_i$ » et la proposition D : « un jeu favorable vérifie $E(G)>0$ ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
On a $E(X)=(-1)\times 0{,}2+0\times 0{,}5+3\times 0{,}3=-0{,}2+0+0{,}9=0{,}7$.

**Étape 2 — Multiplier par le nombre de répétitions.**
La somme totale attendue sur $1000$ répétitions vaut $1000\times E(X)$.

**Étape 3 — Calculer.**
On obtient $1000\times 0{,}7=700$. La valeur cherchée est $700$. La moyenne par répétition reste $0{,}7$.

> **Conclusion.** La valeur cherchée est $\boxed{700}$.`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
On a $E(X)=0\times 0{,}25+1\times 0{,}5+2\times 0{,}25=0+0{,}5+0{,}5=1$.

**Étape 2 — Interpréter sur $1000$ tirages.**
La somme totale attendue sur $1000$ tirages indépendants vaut $1000\times E(X)=1000\times 1$.

**Étape 3 — Calculer.**
On obtient $1000$. La valeur cherchée est $1000$. On peut vérifier que la moyenne par tirage est bien $1$ boule rouge.

> **Conclusion.** La valeur cherchée est $\boxed{1000}$.`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=0\times 0{,}25+1\times 0{,}5+2\times 0{,}25=0+0{,}5+0{,}5=1$.

**Étape 2 — Multiplier par le nombre de tirages.**
Sur $1000$ tirages indépendants, le nombre total attendu de boules rouges vaut $1000\times E(X)=1000$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à ce calcul. D est correcte. On peut vérifier que $1000$ boules rouges pour $1000$ tirages correspond à $1$ boule rouge par tirage en moyenne.

> **Conclusion.** La bonne réponse est la proposition D : « $1000$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $X$ prenant les valeurs $-1$ et $1$ avec les probabilités $\frac12$ et $\frac12$.

**Étape 2 — Calculer l'espérance.**
On obtient $E(X)=(-1)\times\frac12+1\times\frac12=0$. Pourtant $X$ n'est jamais nulle : elle vaut $-1$ ou $1$.

**Étape 3 — Conclure.**
L'espérance nulle ne signifie donc pas que la variable est identiquement nulle. La réponse est négative. Une espérance nulle peut correspondre à des gains et des pertes qui se compensent en moyenne.

> **Conclusion.** La réponse est « non » : $E(X)=0$ n'entraîne pas $X=0$ pour toutes les issues.`,
    r`**Étape 1 — Vérifier A et C.**
A est l'interprétation de l'espérance comme moyenne à long terme : vraie. C est la convergence des fréquences vers les probabilités : vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : si $E(G)<0$, le joueur perd en moyenne mais peut gagner certaines parties. D est vraie : par exemple, $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$ a pour espérance $1$, qui n'est pas une valeur prise.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $N$ est grand, la moyenne empirique est proche de $E(X)$ », la proposition C : « la fréquence de $x_i$ se rapproche de $p_i$ » et la proposition D : « $E(X)$ n'est pas toujours une valeur prise par $X$ ».`,
    r`**Étape 1 — Calculer les recettes et les gains versés.**
L'organisateur encaisse $2000\times 5=10000$ €. Il verse $1000\times 1+100\times 10+10\times 100=1000+1000+1000=3000$ €.

**Étape 2 — Calculer le gain total.**
Le gain total de l'organisateur vaut donc $10000-3000=7000$ €.

**Étape 3 — Vérifier par l'espérance par ticket.**
Le gain net moyen par ticket est $5-\frac{3000}{2000}=5-1{,}5=3{,}5$ €, donc le gain total attendu vaut $2000\times 3{,}5=7000$ €. La valeur cherchée est $7000$.

> **Conclusion.** La valeur cherchée est $\boxed{7000}$.`,
  ],
  "1re-variables-aleatoires-p2-s2": [
    r`**Étape 1 — Appliquer la définition de l'espérance.**
Ici $X$ prend une seule valeur, $7$, avec la probabilité $p_1=1$. Donc $E(X)=7\times 1$.

**Étape 2 — Calculer.**
On obtient $E(X)=7$.

**Étape 3 — Interpréter.**
Plus généralement, si $X$ prend la valeur $c$ avec la probabilité $1$, alors $E(X)=c\times 1=c$. La valeur cherchée est $7$. On peut vérifier que la somme des probabilités vaut bien $1$ et que l'unique terme de la somme est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer la définition.**
Si $X$ prend la valeur $c$ avec la probabilité $1$, alors $E(X)=c\times 1$.

**Étape 2 — Simplifier.**
On obtient $E(X)=c$. C'est la propriété de l'espérance d'une constante.

**Étape 3 — Identifier la proposition.**
La proposition A est correcte. B correspond à la valeur de la probabilité, C à $1\times 1$ et D au carré de la constante.

> **Conclusion.** La bonne réponse est la proposition A : « $c$ ».`,
    r`**Étape 1 — Utiliser la propriété de l'espérance d'une constante.**
Si $X$ prend la valeur $4$ avec la probabilité $1$, alors $E(X)=4\times 1=4$.

**Étape 2 — Vérifier par la définition.**
La somme $\sum x_ip_i$ se réduit ici au seul terme $4\times 1$, qui vaut $4$.

**Étape 3 — Conclure.**
L'égalité $E(X)=4$ est donc vraie. La réponse est positive. Une variable constante a pour espérance cette constante elle-même.

> **Conclusion.** La réponse est « oui » : si $P(X=4)=1$, alors $E(X)=4$.`,
    r`**Étape 1 — Appliquer la définition.**
La variable $X$ prend la valeur $-3$ avec la probabilité $1$. Ainsi $E(X)=(-3)\times 1$.

**Étape 2 — Calculer.**
On obtient $E(X)=-3$. Le signe de la constante est conservé.

**Étape 3 — Vérifier.**
La propriété $E(c)=c$ s'applique à toute constante réelle $c$, positive ou négative. Ici $c=-3$, donc $E(X)=-3$. La valeur cherchée est $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Reconnaître une variable constante.**
La variable $X$ prend la valeur $5$ avec la probabilité $1$ : elle est constante.

**Étape 2 — Appliquer la propriété.**
Pour une variable constante de valeur $c$, on a $E(X)=c$. Ici $c=5$, donc $E(X)=5$.

**Étape 3 — Éliminer les distracteurs.**
A est la valeur de l'événement impossible, B est la probabilité, D est le carré de la constante. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Appliquer la définition.**
La variable $X$ prend la valeur $2{,}5$ avec la probabilité $1$. Donc $E(X)=2{,}5\times 1$.

**Étape 2 — Calculer.**
On obtient $E(X)=2{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $2{,}5$. On peut vérifier que la somme des probabilités vaut $1$ et que l'unique terme de la somme est $2{,}5\times 1=2{,}5$. Ce calcul illustre la propriété $E(c)=c$ pour une constante décimale.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Utiliser l'hypothèse.**
On sait que $P(X=c)=1$ : la variable $X$ est constante de valeur $c$.

**Étape 2 — Appliquer la propriété.**
L'espérance d'une variable constante est égale à cette constante, donc $E(X)=c$.

**Étape 3 — Éliminer les distracteurs.**
A est faux sauf si $c=0$, C est faux en général et D est la valeur de la probabilité. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X)=c$ ».`,
    r`**Étape 1 — Interpréter l'hypothèse.**
Dire que $X$ est constante et que $E(X)=3$ signifie que $X$ prend une seule valeur, disons $c$, avec la probabilité $1$, et que $E(X)=c$.

**Étape 2 — Identifier la valeur.**
On a donc $c=E(X)=3$. Ainsi $X$ prend la valeur $3$ avec la probabilité $1$.

**Étape 3 — Conclure.**
On a bien $P(X=3)=1$. La réponse est positive. Réciproquement, si $P(X=3)=1$, alors $E(X)=3$.

> **Conclusion.** La réponse est « oui » : si $X$ est constante et $E(X)=3$, alors $P(X=3)=1$.`,
    r`**Étape 1 — Vérifier A et C.**
A : $E(X)=c$ par la propriété de l'espérance d'une constante : vraie. C : $E(X)=c\times 1=c$ : vraie.

**Étape 2 — Vérifier D et réfuter B.**
D : $X^2$ prend la valeur $c^2$ avec la probabilité $1$, donc $E(X^2)=c^2$ : vraie. B est fausse en général : $E(X)=1$ seulement si $c=1$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=c$ », la proposition C : « $E(X)=c\times 1$ » et la proposition D : « $E(X^2)=c^2$ ».`,
    r`**Étape 1 — Déterminer la loi de $X^2$.**
La variable $X$ prend la valeur $4$ avec la probabilité $1$, donc $X^2$ prend la valeur $4^2=16$ avec la probabilité $1$.

**Étape 2 — Calculer l'espérance.**
Ainsi $E(X^2)=16\times 1=16$.

**Étape 3 — Éliminer les distracteurs.**
A est $E(X)$, B est $2\times 4$ et C n'a pas de sens ici. D est correcte. On vérifie que $E(X)^2=4^2=16$ coïncide avec $E(X^2)$, ce qui est particulier aux variables constantes.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Utiliser la propriété de l'espérance d'une constante.**
Comme $X$ prend la valeur $c$ avec la probabilité $1$, on a $E(X)=c$.

**Étape 2 — Remplacer dans la relation donnée.**
La relation $E(X)=4c-6$ devient $c=4c-6$.

**Étape 3 — Résoudre.**
On obtient $6=3c$, donc $c=2$. La valeur cherchée est $2$. On vérifie que $E(X)=2$ et que $4c-6=8-6=2$. La solution est unique car l'équation obtenue est du premier degré en $c$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la propriété.**
La variable $X$ prend la valeur $c$ avec la probabilité $1$, donc $E(X)=c$.

**Étape 2 — Calculer la différence.**
On obtient $E(X)-c=c-c=0$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à ce calcul. C est correcte. Ce résultat traduit le fait que l'espérance d'une variable constante est centrée sur sa valeur.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Appliquer la propriété de l'espérance d'une constante.**
La variable $X$ prend la valeur $-5$ avec la probabilité $1$, donc $E(X)=-5$.

**Étape 2 — Étudier le signe.**
On a $E(X)=-5<0$. L'espérance n'est donc pas strictement positive.

**Étape 3 — Conclure.**
La réponse est négative. Une variable constante négative a une espérance négative, égale à cette constante.

> **Conclusion.** La réponse est « non » : si $P(X=-5)=1$, alors $E(X)=-5<0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $E(X)=c$ : vraie. B : si $c=0$, alors $E(X)=0$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $E(X)-c=c-c=0$ : vraie. D est fausse en général : $E(X)=c$ et non $c^2$, sauf si $c=0$ ou $c=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=c$ », la proposition B : « si $c=0$, alors $E(X)=0$ » et la proposition C : « $E(X)-c=0$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
Comme $X$ prend la valeur $c$ avec la probabilité $1$, on a $E(X)=c$.

**Étape 2 — Écrire l'équation.**
La relation $E(X)=3c+4$ devient $c=3c+4$.

**Étape 3 — Résoudre.**
On obtient $-2c=4$, donc $c=-2$. La valeur cherchée est $-2$. On vérifie que $3c+4=-6+4=-2=c$. La solution est unique car l'équation $c=3c+4$ est du premier degré en $c$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Exprimer chaque espérance.**
Comme $X$ et $Y$ sont constantes, $E(X)=c$ et $E(Y)=2c-1$.

**Étape 2 — Écrire l'équation.**
La condition $E(X)+E(Y)=11$ devient $c+(2c-1)=11$.

**Étape 3 — Résoudre.**
On obtient $3c-1=11$, donc $3c=12$ et $c=4$. La valeur cherchée est $4$. On vérifie que $E(X)=4$, $E(Y)=7$ et $4+7=11$. La solution est unique car l'équation obtenue est du premier degré en $c$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer chaque espérance.**
Comme $X$ et $Y$ sont constantes, $E(X)=c$ et $E(Y)=2c+1$.

**Étape 2 — Écrire l'équation.**
La condition $E(X)+E(Y)=13$ devient $c+(2c+1)=13$, soit $3c+1=13$.

**Étape 3 — Résoudre et éliminer les distracteurs.**
On obtient $3c=12$, donc $c=4$. A, C et D ne vérifient pas cette équation. B est correcte. On vérifie que $4+9=13$.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
La variable $X$ prend la valeur $c$ avec la probabilité $1$, donc $E(X)=c$.

**Étape 2 — Utiliser l'hypothèse $c\ne 0$.**
On aurait $E(X)=0$ si et seulement si $c=0$. Or $c$ est supposé non nul.

**Étape 3 — Conclure.**
Il est donc impossible d'avoir $E(X)=0$. La réponse est négative. L'espérance d'une constante non nulle est égale à cette constante, donc non nulle.

> **Conclusion.** La réponse est « non » : si $P(X=c)=1$ avec $c\ne 0$, alors $E(X)=c\ne 0$.`,
    r`**Étape 1 — Vérifier B et C.**
B : $E(X)=c$ : vraie. C : $E(Y)=2c+1$ : vraie.

**Étape 2 — Vérifier D et réfuter A.**
D : $E(X)+E(Y)=c+(2c+1)=3c+1$. Si cette somme vaut $7$, alors $3c=6$, donc $c=2$ : vraie. A est fausse en général : $E(X)=c$ et non $1$, sauf si $c=1$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $E(X)=c$ », la proposition C : « $E(Y)=2c+1$ » et la proposition D : « si $E(X)+E(Y)=7$, alors $c=2$ ».`,
    r`**Étape 1 — Exprimer chaque espérance.**
Comme $X$ et $Y$ sont constantes, $E(X)=c$ et $E(Y)=2c+5$.

**Étape 2 — Écrire l'équation.**
La condition $E(X)+E(Y)=20$ devient $c+(2c+5)=20$, soit $3c+5=20$.

**Étape 3 — Résoudre.**
On obtient $3c=15$, donc $c=5$. La valeur cherchée est $5$. On vérifie que $E(X)=5$, $E(Y)=15$ et $5+15=20$. La solution est unique car l'équation obtenue est du premier degré en $c$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "1re-variables-aleatoires-p2-s3": [
    r`**Étape 1 — Appliquer la propriété de transformation affine.**
Pour tous réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$. Ici $a=3$ et $b=2$.

**Étape 2 — Remplacer par la donnée.**
On obtient $E(3X+2)=3E(X)+2=3\times 4+2$.

**Étape 3 — Calculer.**
Ainsi $E(3X+2)=12+2=14$. La valeur cherchée est $14$. Cette propriété permet de calculer l'espérance d'une expression affine sans connaître la loi complète de $X$.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Pour tous réels $a$ et $b$, l'espérance d'une transformation affine vérifie $E(aX+b)=aE(X)+b$.

**Étape 2 — Identifier la proposition.**
La proposition D reproduit cette formule. A oublie la constante $b$, B oublie le coefficient $a$ et C utilise un signe moins au lieu d'un signe plus.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ constante de valeur $2$, $a=3$ et $b=1$, on a $aX+b=7$, donc $E(3X+1)=7$. La formule donne $3E(X)+1=3\times 2+1=7$, ce qui confirme D.

> **Conclusion.** La bonne réponse est la proposition D : « $aE(X)+b$ ».`,
    r`**Étape 1 — Utiliser la propriété pour $a=1$.**
On a $E(X+b)=E(X)+b$. Ici $b=3$ et $E(X)=5$.

**Étape 2 — Calculer.**
On obtient $E(X+3)=5+3=8$.

**Étape 3 — Conclure.**
L'égalité $E(X+3)=8$ est donc vraie. La réponse est positive. Ajouter $3$ à la variable ajoute $3$ à son espérance : c'est le cas particulier $a=1$ de la transformation affine $E(aX+b)=aE(X)+b$.

> **Conclusion.** La réponse est « oui » : si $E(X)=5$, alors $E(X+3)=8$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $E(aX+b)=aE(X)+b$ avec $a=4$ et $b=-1$. Donc $E(4X-1)=4E(X)-1$.

**Étape 2 — Remplacer par la donnée.**
Comme $E(X)=-2$, on obtient $E(4X-1)=4\times(-2)-1$.

**Étape 3 — Calculer.**
Ainsi $E(4X-1)=-8-1=-9$. La valeur cherchée est $-9$. On peut vérifier que $4E(X)-1=4\times(-2)-1=-9$ coïncide avec le résultat du calcul direct.

> **Conclusion.** La valeur cherchée est $\boxed{-9}$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $E(2X+5)=2E(X)+5$ avec $a=2$ et $b=5$.

**Étape 2 — Remplacer par la donnée.**
Comme $E(X)=3$, on obtient $E(2X+5)=2\times 3+5$.

**Étape 3 — Éliminer les distracteurs.**
On trouve $6+5=11$. A est $2E(X)$, C est $2E(X)+4$ et D est $2E(X)+7$. B est correcte. On peut contrôler que $E(X)=3$ donne bien $2\times 3+5=11$.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
On a $E(-3X+7)=-3E(X)+7$.

**Étape 2 — Remplacer par la donnée.**
Comme $E(X)=2$, on obtient $E(-3X+7)=-3\times 2+7$.

**Étape 3 — Calculer.**
Ainsi $E(-3X+7)=-6+7=1$. La valeur cherchée est $1$. Le coefficient négatif diminue l'espérance avant l'ajout de $7$. La propriété $E(aX+b)=aE(X)+b$ s'applique en effet quel que soit le signe de $a$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $E(-2X+1)=-2E(X)+1$.

**Étape 2 — Remplacer par la donnée.**
Comme $E(X)=4$, on obtient $E(-2X+1)=-2\times 4+1=-8+1$.

**Étape 3 — Éliminer les distracteurs.**
On trouve $-8+1=-7$. A et B sont positives et ne peuvent pas convenir ; D correspondrait à $-2E(X)-1$. C est correcte. On vérifie que $-2\times 4+1=-7$.

> **Conclusion.** La bonne réponse est la proposition C : « $-7$ ».`,
    r`**Étape 1 — Utiliser la propriété pour $b=0$.**
On a $E(aX)=aE(X)$. Ici $a=3$ et $E(X)=2$.

**Étape 2 — Calculer.**
On obtient $E(3X)=3\times 2=6$.

**Étape 3 — Conclure.**
L'égalité $E(3X)=6$ est vraie. La réponse est positive. Multiplier la variable par $3$ multiplie son espérance par $3$. C'est le cas particulier $b=0$ de la transformation affine $E(aX+b)=aE(X)+b$.

> **Conclusion.** La réponse est « oui » : si $E(X)=2$, alors $E(3X)=6$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la propriété de transformation affine : $E(aX+b)=aE(X)+b$ : vraie. B est le cas $a=1$ : $E(X+b)=E(X)+b$ : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $E(X-E(X))=E(X)-E(X)=0$ et non $E(X)$. D est vraie : $E(-X)=-E(X)$ en prenant $a=-1$ et $b=0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(aX+b)=aE(X)+b$ », la proposition B : « $E(X+b)=E(X)+b$ » et la proposition D : « $E(-X)=-E(X)$ ».`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
On a $X-E(X)=X-5$, donc $E(X-E(X))=E(X)-5$.

**Étape 2 — Remplacer par la donnée.**
Comme $E(X)=5$, on obtient $E(X-E(X))=5-5=0$.

**Étape 3 — Éliminer les distracteurs.**
A est correcte. B et C ne correspondent pas au calcul et D est l'opposé de $E(X)$. On retient A. Plus généralement, $E(X-E(X))=0$ pour toute variable $X$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Appliquer la transformation affine.**
On a $E(2X-3)=2E(X)-3$.

**Étape 2 — Écrire l'équation.**
La condition $E(2X-3)=7$ devient $2E(X)-3=7$.

**Étape 3 — Résoudre.**
On obtient $2E(X)=10$, donc $E(X)=5$. La valeur cherchée est $5$. On vérifie que $2\times 5-3=7$. La propriété $E(aX+b)=aE(X)+b$ a permis de ramener le calcul à une équation du premier degré en $E(X)$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la transformation affine.**
On a $E(3X+1)=3E(X)+1$.

**Étape 2 — Écrire l'équation.**
La condition $E(3X+1)=10$ devient $3E(X)+1=10$, soit $3E(X)=9$.

**Étape 3 — Résoudre et éliminer les distracteurs.**
On obtient $E(X)=3$. A recopie $10$, B et C ne correspondent pas à la résolution. D est correcte. On peut vérifier que $3\times 3+1=10$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Appliquer la transformation affine.**
On a $E(2X+1)=2E(X)+1$.

**Étape 2 — Écrire l'équation.**
La condition $E(2X+1)=7$ devient $2E(X)+1=7$, donc $2E(X)=6$.

**Étape 3 — Résoudre et vérifier.**
On obtient $E(X)=3$. L'égalité proposée est donc vraie. La réponse est positive. On vérifie que $2\times 3+1=7$. C'est une application de $E(aX+b)=aE(X)+b$ avec $a=2$ et $b=1$.

> **Conclusion.** La réponse est « oui » : si $E(2X+1)=7$, alors $E(X)=3$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $E(3X+1)=3\times 2+1=7$ : vraie. C : $E(-X+5)=-2+5=3$ : vraie. D : $E(X-2)=2-2=0$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse en général : $E(X^2)$ n'est pas forcément égal à $(E(X))^2$. Par exemple, si $X$ prend $0$ et $4$ avec probabilités $\frac12$ et $\frac12$, alors $E(X)=2$, $E(X)$ au carré vaut $4$, mais $E(X^2)=8$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(3X+1)=7$ », la proposition C : « $E(-X+5)=3$ » et la proposition D : « $E(X-2)=0$ ».`,
    r`**Étape 1 — Appliquer la transformation affine.**
On a $E(5-2X)=5-2E(X)$.

**Étape 2 — Écrire l'équation.**
La condition $E(5-2X)=11$ devient $5-2E(X)=11$.

**Étape 3 — Résoudre.**
On obtient $-2E(X)=6$, donc $E(X)=-3$. La valeur cherchée est $-3$. On vérifie que $5-2\times(-3)=5+6=11$. La valeur négative de $E(X)$ compense le coefficient négatif $-2$ dans l'expression $5-2X$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Exprimer les deux membres.**
On a $E(3X-1)=3E(X)-1$. L'équation devient donc $3E(X)-1=E(X)+7$.

**Étape 2 — Regrouper les termes.**
En retranchant $E(X)$ et en ajoutant $1$ aux deux membres, on obtient $2E(X)=8$.

**Étape 3 — Résoudre.**
Ainsi $E(X)=4$. La valeur cherchée est $4$. On vérifie que $E(3X-1)=3\times 4-1=11$ et que $E(X)+7=4+7=11$. La méthode s'applique de la même façon à toute équation linéaire portant sur $E(X)$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer les deux membres.**
On a $E(4X+2)=4E(X)+2$. L'équation devient $4E(X)+2=3E(X)+10$.

**Étape 2 — Regrouper les termes.**
En retranchant $3E(X)$ et $2$ aux deux membres, on obtient $E(X)=8$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne vérifient pas l'équation : pour $E(X)=8$, on a $4\times 8+2=34$ et $3\times 8+10=34$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $X$ prenant les valeurs $0$ et $2$ avec les probabilités $\frac12$ et $\frac12$.

**Étape 2 — Calculer $E(X)$ et $E(X^2)$.**
On a $E(X)=0\times\frac12+2\times\frac12=1$. Par ailleurs $X^2$ prend $0$ et $4$ avec les mêmes probabilités, donc $E(X^2)=0\times\frac12+4\times\frac12=2$.

**Étape 3 — Conclure.**
Ainsi $E(X)=1$ mais $E(X^2)=2\ne 1$. L'égalité $E(X^2)=(E(X))^2$ n'est pas vraie en général. La réponse est négative.

> **Conclusion.** La réponse est « non » : $E(X)=1$ n'entraîne pas $E(X^2)=1$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $E(2X-1)=2\times 3-1=5$ : vraie. B : $E(X+4)=3+4=7$ : vraie. C : $E(-X)=-3$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse en général : $E(X^2)$ n'est pas nécessairement égal à $(E(X))^2=9$. Par exemple, si $X$ prend $1$ et $5$ avec probabilités $\frac12$ et $\frac12$, alors $E(X)=3$ mais $E(X^2)=13$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(2X-1)=5$ », la proposition B : « $E(X+4)=7$ » et la proposition C : « $E(-X)=-3$ ».`,
    r`**Étape 1 — Retrouver $E(X)$.**
On a $E(2X-3)=2E(X)-3$. La condition $E(2X-3)=11$ donne $2E(X)-3=11$, donc $2E(X)=14$ et $E(X)=7$.

**Étape 2 — Exprimer $E(G)$.**
Le gain net est $G=X-4$, donc $E(G)=E(X)-4$.

**Étape 3 — Calculer.**
Ainsi $E(G)=7-4=3$. La valeur cherchée est $3$. Le jeu est favorable au joueur puisque son gain net espéré est positif. On vérifie au passage que $E(2X-3)=2\times 7-3=11$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "1re-variables-aleatoires-p3-s0": [
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=0\times\frac12+2\times\frac12=1$.

**Étape 2 — Appliquer la définition de la variance.**
On obtient $V(X)=(0-1)^2\times\frac12+(2-1)^2\times\frac12=1\times\frac12+1\times\frac12$.

**Étape 3 — Calculer.**
Ainsi $V(X)=\frac12+\frac12=1$. La valeur cherchée est $1$. L'écart type vaut également $1$, ce qui signifie que les valeurs $0$ et $2$ s'écartent en moyenne de $1$ autour de l'espérance $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.**
La variance est la moyenne pondérée des carrés des écarts à l'espérance : $V(X)=\sum_{i}(x_i-E(X))^2p_i$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette définition. B oublie le carré, C est le carré de l'espérance et D est une expression incorrecte de König-Huygens.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$, on a $E(X)=1$ et $V(X)=(0-1)^2\times\frac12+(2-1)^2\times\frac12=1$, ce qui correspond bien à A.

> **Conclusion.** La bonne réponse est la proposition A : « $\sum_{i}(x_i-E(X))^2p_i$ ».`,
    r`**Étape 1 — Examiner les termes de la somme.**
Dans $V(X)=\sum_{i}(x_i-E(X))^2p_i$, chaque terme est le produit d'un carré $(x_i-E(X))^2$ par une probabilité $p_i$.

**Étape 2 — Étudier les signes.**
Un carré est positif ou nul et une probabilité est positive ou nulle. Chaque terme est donc positif ou nul, et leur somme l'est aussi.

**Étape 3 — Conclure.**
On a bien $V(X)\ge 0$ pour toute variable aléatoire $X$. La réponse est positive. De plus, $V(X)=0$ si et seulement si $X$ est constante.

> **Conclusion.** La réponse est « oui » : $V(X)\ge 0$ pour toute variable aléatoire $X$.`,
    r`**Étape 1 — Calculer l'espérance.**
Comme la loi est symétrique, $E(X)=(-1)\times\frac12+1\times\frac12=0$.

**Étape 2 — Appliquer la définition.**
On obtient $V(X)=(-1-0)^2\times\frac12+(1-0)^2\times\frac12=1\times\frac12+1\times\frac12$.

**Étape 3 — Calculer.**
Ainsi $V(X)=1$. La valeur cherchée est $1$. L'écart type vaut aussi $1$, ce qui mesure la dispersion autour de l'espérance nulle.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition de l'écart type.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond à cette définition. A est la variance elle-même, B est le carré de la variance et C divise la variance par $2$ avant de prendre la racine.

**Étape 3 — Vérifier sur un exemple.**
Si $V(X)=9$, alors $\sigma(X)=\sqrt9=3$, ce qui correspond à D et non à $9$ ou $81$.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{V(X)}$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=0\times\frac14+1\times\frac12+2\times\frac14=0+\frac12+\frac12=1$.

**Étape 2 — Appliquer la définition.**
On obtient $V(X)=(0-1)^2\times\frac14+(1-1)^2\times\frac12+(2-1)^2\times\frac14$.

**Étape 3 — Calculer.**
Ainsi $V(X)=\frac14+0+\frac14=\frac12=0{,}5$. La valeur cherchée est $0{,}5$. L'écart type vaut $\sqrt{0{,}5}\approx 0{,}707$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la définition de l'écart type.**
On a $\sigma(X)=\sqrt{V(X)}$.

**Étape 2 — Remplacer par la donnée.**
Comme $V(X)=9$, on obtient $\sigma(X)=\sqrt9$.

**Étape 3 — Éliminer les distracteurs.**
On trouve $\sigma(X)=3$. A recopie la variance, C est le carré de la variance et D est la moitié de la variance. B est correcte. On vérifie que $3^2=9=V(X)$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Appliquer la définition.**
Si $X$ est constante de valeur $c$, alors $E(X)=c$ et $X$ ne prend que la valeur $c$ avec la probabilité $1$.

**Étape 2 — Calculer les écarts.**
Pour cette unique valeur, $x_i-E(X)=c-c=0$. Ainsi $V(X)=(c-c)^2\times 1=0$.

**Étape 3 — Conclure.**
On a bien $V(X)=0$. La réponse est positive. Réciproquement, $V(X)=0$ entraîne que $X$ est constante.

> **Conclusion.** La réponse est « oui » : si $X$ est constante, alors $V(X)=0$.`,
    r`**Étape 1 — Vérifier A et C.**
A : une variance est une somme de termes positifs ou nuls, donc $V(X)\ge 0$ : vraie. C est la définition de l'écart type : $\sigma(X)=\sqrt{V(X)}$ : vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : une racine carrée est positive ou nulle, donc $\sigma(X)$ ne peut pas être strictement négatif. D est vraie : une variable constante n'a aucun écart à sa moyenne.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)\ge 0$ », la proposition C : « $\sigma(X)=\sqrt{V(X)}$ » et la proposition D : « si $X$ est constante, alors $V(X)=0$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=2\times\frac12+4\times\frac12=1+2=3$.

**Étape 2 — Appliquer la définition.**
On obtient $V(X)=(2-3)^2\times\frac12+(4-3)^2\times\frac12=1\times\frac12+1\times\frac12$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $V(X)=1$. A est la valeur de l'écart type au carré près, B est une valeur prise et D est la moyenne des valeurs. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=1\times 0{,}1+2\times 0{,}2+3\times 0{,}3+4\times 0{,}4=0{,}1+0{,}4+0{,}9+1{,}6=3$.

**Étape 2 — Calculer $E(X^2)$ puis utiliser König-Huygens.**
On a $E(X^2)=1\times 0{,}1+4\times 0{,}2+9\times 0{,}3+16\times 0{,}4=0{,}1+0{,}8+2{,}7+6{,}4=10$. Donc $V(X)=E(X^2)-(E(X))^2=10-9=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que l'écart type vaut aussi $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=1\times 0{,}25+5\times 0{,}75=0{,}25+3{,}75=4$.

**Étape 2 — Appliquer la définition.**
On obtient $V(X)=(1-4)^2\times 0{,}25+(5-4)^2\times 0{,}75=9\times 0{,}25+1\times 0{,}75$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $V(X)=2{,}25+0{,}75=3$. A, B et C ne correspondent pas au calcul. D est correcte. L'écart type vaut $\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Examiner les grandeurs.**
La variance est une moyenne de carrés d'écarts : elle s'exprime dans l'unité de $X$ au carré.

**Étape 2 — Passer à la racine carrée.**
L'écart type $\sigma(X)=\sqrt{V(X)}$ est la racine carrée d'une grandeur exprimée en euros au carré. Il s'exprime donc à nouveau en euros.

**Étape 3 — Conclure.**
Si $X$ est en euros, alors $\sigma(X)$ est aussi en euros. La réponse est positive. C'est cette propriété qui rend l'écart type plus facile à interpréter que la variance.

> **Conclusion.** La réponse est « oui » : l'écart type $\sigma(X)$ s'exprime dans la même unité que $X$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $E(X)=0\times\frac12+4\times\frac12=2$, donc A est vraie. Puis $V(X)=(0-2)^2\times\frac12+(4-2)^2\times\frac12=2+2=4$, donc B est vraie.

**Étape 2 — Vérifier C et D.**
C est fausse : $\sigma(X)=\sqrt{4}=2$ et non $4$. D est vraie : $E(X^2)=0^2\times\frac12+4^2\times\frac12=8$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=2$ », la proposition B : « $V(X)=4$ » et la proposition D : « $E(X^2)=8$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=0\times 0{,}1+1\times 0{,}3+2\times 0{,}4+3\times 0{,}2=0+0{,}3+0{,}8+0{,}6=1{,}7$.

**Étape 2 — Calculer $E(X^2)$ et la variance.**
On a $E(X^2)=0+1\times 0{,}3+4\times 0{,}4+9\times 0{,}2=0+0{,}3+1{,}6+1{,}8=3{,}7$. Donc $V(X)=3{,}7-1{,}7^2=3{,}7-2{,}89=0{,}81$.

**Étape 3 — Prendre la racine carrée.**
Ainsi $\sigma(X)=\sqrt{0{,}81}=0{,}9$. La valeur cherchée est $0{,}9$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}9}$.`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=0\times 0{,}2+2\times 0{,}5+4\times 0{,}3=0+1+1{,}2=2{,}2$.

**Étape 2 — Calculer $E(X^2)$ et la variance.**
On a $E(X^2)=0+4\times 0{,}5+16\times 0{,}3=0+2+4{,}8=6{,}8$. Donc $V(X)=6{,}8-2{,}2^2=6{,}8-4{,}84=1{,}96$.

**Étape 3 — Prendre la racine carrée.**
Ainsi $\sigma(X)=\sqrt{1{,}96}=1{,}4$. La valeur cherchée est $1{,}4$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}4}$.`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(X)=1\times 0{,}2+3\times 0{,}8=0{,}2+2{,}4=2{,}6$.

**Étape 2 — Calculer la variance.**
On a $E(X^2)=1\times 0{,}2+9\times 0{,}8=0{,}2+7{,}2=7{,}4$, donc $V(X)=7{,}4-2{,}6^2=7{,}4-6{,}76=0{,}64$. Ainsi $\sigma(X)=\sqrt{0{,}64}=0{,}8$.

**Étape 3 — Éliminer les distracteurs.**
A est correcte. B est la variance, C est $\sigma(X)/2$ et D ne correspond pas au calcul. On retient A.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}8$ ».`,
    r`**Étape 1 — Construire un exemple.**
Prenons $X$ prenant $-1$ et $1$ avec probabilités $\frac12$ et $\frac12$, et $Y$ prenant $-2$ et $2$ avec probabilités $\frac12$ et $\frac12$.

**Étape 2 — Comparer les espérances.**
Les deux lois sont symétriques autour de $0$, donc $E(X)=0$ et $E(Y)=0$.

**Étape 3 — Comparer les variances.**
On a $V(X)=1$ et $V(Y)=4$. Ainsi $E(X)=E(Y)$ mais $V(X)\ne V(Y)$. La réponse est positive : l'espérance seule ne suffit pas à décrire une loi.

> **Conclusion.** La réponse est « oui » : on peut avoir $E(X)=E(Y)$ et $V(X)\ne V(Y)$.`,
    r`**Étape 1 — Vérifier B et C.**
B : $E(X)=(-2)\times\frac12+2\times\frac12=0$ : vraie. C : $V(X)=(-2-0)^2\times\frac12+(2-0)^2\times\frac12=2+2=4$ : vraie.

**Étape 2 — Vérifier D et réfuter A.**
D : $\sigma(X)=\sqrt{4}=2$ : vraie. A est fausse : l'espérance vaut $0$ et non $2$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $E(X)=0$ », la proposition C : « $V(X)=4$ » et la proposition D : « $\sigma(X)=2$ ».`,
    r`**Étape 1 — Calculer l'espérance du gain net.**
On a $E(G)=10\times 0{,}1+(-2)\times 0{,}9=1-1{,}8=-0{,}8$.

**Étape 2 — Calculer $E(G^2)$ et la variance.**
On a $E(G^2)=10^2\times 0{,}1+(-2)^2\times 0{,}9=10+3{,}6=13{,}6$. Donc $V(G)=13{,}6-(-0{,}8)^2=13{,}6-0{,}64=12{,}96$.

**Étape 3 — Prendre la racine carrée.**
Ainsi $\sigma(G)=\sqrt{12{,}96}=3{,}6$. La valeur cherchée est $3{,}6$. Le jeu est défavorable et très dispersé.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}6}$.`,
  ],
  "1re-variables-aleatoires-p3-s1": [
    r`**Étape 1 — Calculer $E(X)$ et $E(X^2)$.**
On a $E(X)=0\times\frac14+1\times\frac12+2\times\frac14=1$ et $E(X^2)=0^2\times\frac14+1^2\times\frac12+2^2\times\frac14=\frac12+1=\frac32$.

**Étape 2 — Appliquer König-Huygens.**
On obtient $V(X)=E(X^2)-(E(X))^2=\frac32-1^2$.

**Étape 3 — Calculer.**
Ainsi $V(X)=\frac32-1=\frac12=0{,}5$. La valeur cherchée est $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Énoncer le théorème.**
La formule de König-Huygens affirme que pour toute variable aléatoire $X$, $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Identifier la proposition.**
La proposition C reproduit cette formule. A ajoute les deux termes, B les inverse et D oublie le carré de l'espérance.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $0$ et $2$ avec probabilités $\frac12$ et $\frac12$, on a $E(X)=1$ et $E(X^2)=2$, donc $E(X^2)-(E(X))^2=2-1=1=V(X)$. C est bien correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $V(X)=E(X^2)-(E(X))^2$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
La formule de König-Huygens est $V(X)=E(X^2)-(E(X))^2$, où $E(X^2)=\sum x_i^2p_i$ et $E(X)=\sum x_ip_i$.

**Étape 2 — Justifier l'égalité.**
En développant $(x_i-E(X))^2=x_i^2-2E(X)x_i+(E(X))^2$ et en sommant avec les poids $p_i$, on obtient $V(X)=E(X^2)-2(E(X))^2+(E(X))^2=E(X^2)-(E(X))^2$.

**Étape 3 — Conclure.**
L'égalité est donc vraie pour toute variable aléatoire $X$. La réponse est positive. Elle permet de calculer la variance sans passer par les écarts un par un.

> **Conclusion.** La réponse est « oui » : $V(X)=E(X^2)-(E(X))^2$ pour toute variable aléatoire $X$.`,
    r`**Étape 1 — Calculer $E(X)$ et $E(X^2)$.**
La loi est symétrique, donc $E(X)=(-1)\times\frac12+1\times\frac12=0$. Ensuite $E(X^2)=(-1)^2\times\frac12+1^2\times\frac12=1$.

**Étape 2 — Appliquer König-Huygens.**
On obtient $V(X)=E(X^2)-(E(X))^2=1-0^2$.

**Étape 3 — Calculer.**
Ainsi $V(X)=1$. La valeur cherchée est $1$. L'écart type vaut lui aussi $1$. On retrouve bien la dispersion d'une variable qui prend les valeurs $-1$ et $1$ autour de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire König-Huygens.**
On a $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X)=3$ et $E(X^2)=13$, on obtient $V(X)=13-3^2=13-9$.

**Étape 3 — Éliminer les distracteurs.**
On trouve $V(X)=4$. A est correcte. B est la somme, C est $13+3$ et D est $13-3$. Seule A convient. On vérifie que $E(X^2)-(E(X))^2=13-9=4$. La variance est bien positive, comme attendu.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Appliquer la formule de König-Huygens.**
On a $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X)=2$ et $E(X^2)=7$, on obtient $V(X)=7-2^2$.

**Étape 3 — Calculer.**
Ainsi $V(X)=7-4=3$. La valeur cherchée est $3$. On peut vérifier que la variance est bien positive et que l'écart type vaut $\sigma(X)=\sqrt3$. Ce résultat est cohérent avec l'inégalité $E(X^2)\ge (E(X))^2$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $E(X)$ et $E(X^2)$.**
On a $E(X)=0\times\frac12+4\times\frac12=2$ et $E(X^2)=0^2\times\frac12+4^2\times\frac12=8$.

**Étape 2 — Appliquer König-Huygens.**
On obtient $E(X^2)-(E(X))^2=8-2^2=8-4$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi le résultat vaut $4$. A est $E(X^2)$, B est $(E(X))^2$ et C est $E(X^2)-4-4$. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $X$ prenant les valeurs $0$ et $2$ avec les probabilités $\frac12$ et $\frac12$.

**Étape 2 — Calculer les deux membres.**
On a $E(X)=1$, donc $(E(X))^2=1$. Par ailleurs $E(X^2)=0^2\times\frac12+2^2\times\frac12=2$.

**Étape 3 — Conclure.**
Ainsi $E(X^2)=2\ne 1=(E(X))^2$. L'égalité n'est pas vraie en général. La différence $E(X^2)-(E(X))^2=1$ est justement la variance.

> **Conclusion.** La réponse est « non » : on n'a pas toujours $E(X^2)=(E(X))^2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème de König-Huygens : vraie. B est vrai car une variance est une somme de termes positifs ou nuls.

**Étape 2 — Comparer C et D.**
C et D sont contradictoires. Comme $V(X)=E(X^2)-(E(X))^2\ge 0$, on a $E(X^2)\ge (E(X))^2$. Donc C est fausse et D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=E(X^2)-(E(X))^2$ », la proposition B : « $V(X)\ge 0$ » et la proposition D : « $E(X^2)\ge (E(X))^2$ ».`,
    r`**Étape 1 — Calculer la variance.**
Par König-Huygens, $V(X)=E(X^2)-(E(X))^2=5-1^2=4$.

**Étape 2 — Calculer l'écart type.**
On a $\sigma(X)=\sqrt{V(X)}=\sqrt4$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $\sigma(X)=2$. A est la variance, C est la somme $5+1$ et D est le carré de la variance. B est correcte. On vérifie que $\sigma(X)^2=2^2=4=V(X)$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a $E(X)=1\times 0{,}2+2\times 0{,}5+3\times 0{,}3=0{,}2+1+0{,}9=2{,}1$.

**Étape 2 — Calculer $E(X^2)$ et appliquer König-Huygens.**
On a $E(X^2)=1\times 0{,}2+4\times 0{,}5+9\times 0{,}3=0{,}2+2+2{,}7=4{,}9$. Donc $V(X)=4{,}9-2{,}1^2=4{,}9-4{,}41=0{,}49$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}49$. L'écart type vaut $0{,}7$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}49}$.`,
    r`**Étape 1 — Calculer $E(X)$.**
On a $E(X)=0\times 0{,}2+1\times 0{,}3+3\times 0{,}5=0+0{,}3+1{,}5=1{,}8$.

**Étape 2 — Calculer $E(X^2)$.**
On a $E(X^2)=0^2\times 0{,}2+1^2\times 0{,}3+3^2\times 0{,}5=0+0{,}3+4{,}5=4{,}8$.

**Étape 3 — Appliquer König-Huygens.**
Ainsi $V(X)=4{,}8-1{,}8^2=4{,}8-3{,}24=1{,}56$. A est correcte. B et C sont des valeurs prises ou une somme, D est $1{,}2$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}56$ ».`,
    r`**Étape 1 — Appliquer König-Huygens.**
On a $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X^2)=10$ et $E(X)=2$, on obtient $V(X)=10-2^2=10-4$.

**Étape 3 — Conclure.**
Ainsi $V(X)=6$. L'égalité proposée est vraie. La réponse est positive. On peut vérifier que $\sigma(X)=\sqrt6$. La formule de König-Huygens donne directement $10-2^2=6$.

> **Conclusion.** La réponse est « oui » : si $E(X^2)=10$ et $E(X)=2$, alors $V(X)=6$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $E(X)=2\times\frac12+4\times\frac12=3$ : vraie. B est fausse : $E(X^2)=2^2\times\frac12+4^2\times\frac12=2+8=10$ et non $8$.

**Étape 2 — Vérifier C et D.**
C : $V(X)=10-3^2=10-9=1$ : vraie. D : $E(X^2)-(E(X))^2=10-9=1$ : vraie, c'est la même égalité.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=3$ », la proposition C : « $V(X)=1$ » et la proposition D : « $E(X^2)-(E(X))^2=1$ ».`,
    r`**Étape 1 — Appliquer König-Huygens.**
On a $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X)=4$ et $E(X^2)=25$, on obtient $V(X)=25-4^2=25-16$.

**Étape 3 — Calculer.**
Ainsi $V(X)=9$. La valeur cherchée est $9$. L'écart type vaut $3$. On vérifie que $V(X)+(E(X))^2=9+16=25=E(X^2)$. On peut aussi écrire directement $V(X)=25-4^2=25-16=9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Isoler $E(X^2)$ dans König-Huygens.**
De $V(X)=E(X^2)-(E(X))^2$, on tire $E(X^2)=V(X)+(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X)=2$ et $V(X)=5$, on obtient $E(X^2)=5+2^2$.

**Étape 3 — Calculer.**
Ainsi $E(X^2)=5+4=9$. La valeur cherchée est $9$. On peut vérifier que $9-2^2=5=V(X)$. Cette lecture inversée de la formule est utile quand la variance est donnée.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Isoler $E(X^2)$.**
La formule $V(X)=E(X^2)-(E(X))^2$ donne $E(X^2)=V(X)+(E(X))^2$.

**Étape 2 — Remplacer par les données.**
Avec $E(X)=3$ et $V(X)=4$, on obtient $E(X^2)=4+3^2=4+9$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $E(X^2)=13$. A est $V(X)+1$, C est $V(X)+E(X)$ et D est $(E(X)+V(X))^2$. B est correcte. On vérifie que $13-3^2=4=V(X)$.

> **Conclusion.** La bonne réponse est la proposition B : « $13$ ».`,
    r`**Étape 1 — Utiliser la définition.**
La variance est $V(X)=\sum_{i}(x_i-E(X))^2p_i$, une somme de termes de la forme $(x_i-E(X))^2p_i$.

**Étape 2 — Étudier chaque terme.**
Chaque carré $(x_i-E(X))^2$ est positif ou nul et chaque probabilité $p_i$ est positive ou nulle. Chaque terme est donc positif ou nul.

**Étape 3 — Conclure.**
Leur somme est positive ou nulle : on ne peut pas avoir $V(X)<0$. La réponse est négative. De plus, $V(X)=0$ seulement si $X$ est constante.

> **Conclusion.** La réponse est « non » : on ne peut pas avoir $V(X)<0$.`,
    r`**Étape 1 — Calculer la variance.**
Par König-Huygens, $V(X)=E(X^2)-(E(X))^2=9-2^2=9-4=5$. Donc A est vraie.

**Étape 2 — Calculer l'écart type et vérifier C.**
On a $\sigma(X)=\sqrt{V(X)}=\sqrt5$, donc B est vraie. C est la même égalité que König-Huygens : $9-4=5$, donc C est vraie.

**Étape 3 — Réfuter D et conclure.**
D est fausse : $E(X^2)=9$ et $(E(X))^2=4$, donc $E(X^2)\ne (E(X))^2$. Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)=5$ », la proposition B : « $\sigma(X)=\sqrt5$ » et la proposition C : « $E(X^2)-(E(X))^2=5$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
On a $E(G)=5\times 0{,}2+(-1)\times 0{,}8=1-0{,}8=0{,}2$.

**Étape 2 — Calculer $E(G^2)$ et la variance.**
On a $E(G^2)=5^2\times 0{,}2+(-1)^2\times 0{,}8=5+0{,}8=5{,}8$. Donc $V(G)=5{,}8-0{,}2^2=5{,}8-0{,}04=5{,}76$.

**Étape 3 — Prendre la racine carrée.**
Ainsi $\sigma(G)=\sqrt{5{,}76}=2{,}4$. La valeur cherchée est $2{,}4$. Le jeu est légèrement favorable mais très dispersé.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}4}$.`,
  ],
  "1re-variables-aleatoires-p3-s2": [
    r`**Étape 1 — Appliquer la propriété de transformation affine.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. Ici $a=2$ et $b=1$.

**Étape 2 — Remplacer par la donnée.**
On obtient $V(2X+1)=2^2V(X)=4\times 4$.

**Étape 3 — Calculer.**
Ainsi $V(2X+1)=16$. La valeur cherchée est $16$. La constante $1$ ne modifie pas la variance. On vérifie que $4\times 4=16$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Pour tous réels $a$ et $b$, la variance d'une transformation affine vérifie $V(aX+b)=a^2V(X)$.

**Étape 2 — Identifier la proposition.**
La proposition B reproduit cette formule. A est la formule de l'espérance, C oublie le carré et D ajoute la constante $b$ à la variance.

**Étape 3 — Vérifier sur un exemple.**
Pour $X$ prenant $-1$ et $1$ avec probabilités $\frac12$ et $\frac12$, on a $V(X)=1$ et $2X+1$ prend $-1$ et $3$, donc $V(2X+1)=4=2^2\times 1$. B est bien correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a^2V(X)$ ».`,
    r`**Étape 1 — Utiliser la propriété pour $a=1$.**
On a $V(X+b)=V(X)$. Ici $b=5$ et $V(X)=3$.

**Étape 2 — Calculer.**
On obtient $V(X+5)=V(X)=3$.

**Étape 3 — Conclure.**
L'égalité $V(X+5)=3$ est donc vraie. La réponse est positive. Ajouter une constante décale la distribution sans modifier sa dispersion. C'est le cas particulier $a=1$ de la formule $V(aX+b)=a^2V(X)$.

> **Conclusion.** La réponse est « oui » : si $V(X)=3$, alors $V(X+5)=3$.`,
    r`**Étape 1 — Appliquer la propriété de l'écart type.**
Pour tous réels $a$ et $b$, on a $\sigma(aX+b)=|a|\sigma(X)$. Ici $a=3$, donc $|a|=3$.

**Étape 2 — Remplacer par la donnée.**
On obtient $\sigma(3X-1)=|3|\times\sigma(X)=3\times 2$.

**Étape 3 — Calculer.**
Ainsi $\sigma(3X-1)=6$. La valeur cherchée est $6$. La constante $-1$ ne modifie pas l'écart type. On peut vérifier que $\sigma(3X-1)^2=36=9V(X)$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $V(-X)=(-1)^2V(X)=V(X)$.

**Étape 2 — Remplacer par la donnée.**
Comme $V(X)=2$, on obtient $V(-X)=2$.

**Étape 3 — Éliminer les distracteurs.**
A est l'opposé de la variance, B correspond à une variable constante et D est le carré de la variance. C est correcte. Changer le signe ne change pas la dispersion.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Appliquer la propriété pour $b=0$.**
On a $V(aX)=a^2V(X)$. Ici $a=3$ et $V(X)=5$.

**Étape 2 — Remplacer par la donnée.**
On obtient $V(3X)=3^2\times 5=9\times 5$.

**Étape 3 — Calculer.**
Ainsi $V(3X)=45$. La valeur cherchée est $45$. L'écart type correspondant vaut $\sqrt{45}=3\sqrt5$. On vérifie que $V(3X)=9V(X)=9\times 5=45$. La variance est multipliée par $9$ lorsqu'on multiplie $X$ par $3$.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Appliquer la propriété de l'écart type.**
On a $\sigma(aX+b)=|a|\sigma(X)$. Ici $a=2$, donc $|a|=2$.

**Étape 2 — Remplacer par la donnée.**
Comme $\sigma(X)=3$, on obtient $\sigma(2X+5)=2\times 3$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $\sigma(2X+5)=6$. A est correcte. B recopie $\sigma(X)$, C est $4\sigma(X)$ et D est $3\sigma(X)$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Calculer $\sigma(X)$.**
On a $V(X)=4$, donc $\sigma(X)=\sqrt4=2$.

**Étape 2 — Appliquer la propriété.**
On obtient $\sigma(2X)=|2|\sigma(X)=2\times 2$.

**Étape 3 — Conclure.**
Ainsi $\sigma(2X)=4$. L'égalité proposée est donc vraie. La réponse est positive. On vérifie que $V(2X)=4V(X)=16$ et $\sqrt{16}=4$. Ce résultat est cohérent avec $\sigma(2X)^2=16=V(2X)$.

> **Conclusion.** La réponse est « oui » : si $V(X)=4$, alors $\sigma(2X)=4$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la conséquence pour $a=1$ : $V(X+b)=V(X)$ : vraie. B est la formule de l'écart type affine : vraie. D est le cas $a=-1$ : $V(-X)=V(X)$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : la constante $b$ ne s'ajoute pas à la variance. La bonne formule est $V(aX+b)=a^2V(X)$, sans terme en $b$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X+b)=V(X)$ », la proposition B : « $\sigma(aX+b)=|a|\sigma(X)$ » et la proposition D : « $V(-X)=V(X)$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
On a $V(2X-3)=2^2V(X)=4V(X)$.

**Étape 2 — Remplacer par la donnée.**
Comme $V(X)=9$, on obtient $V(2X-3)=4\times 9$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $V(2X-3)=36$. A est $V(X)+2\times 3$, B est $2V(X)$ et C est $V(X)+12$. D est correcte. On vérifie que $4\times 9=36$. La variance est multipliée par $4$ lorsqu'on remplace $X$ par $2X-3$.

> **Conclusion.** La bonne réponse est la proposition D : « $36$ ».`,
    r`**Étape 1 — Appliquer la propriété de l'écart type.**
On a $\sigma(-4X+2)=|-4|\sigma(X)=4\sigma(X)$.

**Étape 2 — Remplacer par la donnée.**
Comme $\sigma(X)=0{,}5$, on obtient $\sigma(-4X+2)=4\times 0{,}5$.

**Étape 3 — Calculer.**
Ainsi $\sigma(-4X+2)=2$. La valeur cherchée est $2$. Le coefficient négatif est remplacé par sa valeur absolue. On peut vérifier que $\sigma(-4X+2)^2=4=16\times 0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $V(2X+1)=2^2V(X)=4V(X)$.

**Étape 2 — Écrire l'équation.**
La condition $V(2X+1)=12$ devient $4V(X)=12$.

**Étape 3 — Résoudre et éliminer les distracteurs.**
On obtient $V(X)=3$. A recopie $12$, C est $12/2$ et D est $2\times 12$. B est correcte. On vérifie que $4\times 3=12$. La variance de $X$ est donc quatre fois plus petite que celle de $2X+1$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Utiliser la définition de la variance.**
On a $V(X)=\sum_{i}(x_i-E(X))^2p_i$. Chaque terme $(x_i-E(X))^2p_i$ est positif ou nul.

**Étape 2 — Exploiter $V(X)=0$.**
Si la somme de termes positifs ou nuls est nulle, chaque terme est nul. Comme chaque $p_i>0$, on obtient $x_i=E(X)$ pour tout $i$.

**Étape 3 — Conclure.**
La variable $X$ prend donc uniquement la valeur $E(X)$ avec la probabilité $1$. La réponse est positive. Une variance nulle caractérise une variable constante.

> **Conclusion.** La réponse est « oui » : si $V(X)=0$, alors $P(X=E(X))=1$.`,
    r`**Étape 1 — Vérifier A et C.**
A : $V(3X+1)=3^2V(X)=9\times 4=36$ : vraie. C : $\sigma(-2X+3)=|-2|\sigma(X)=2\times 2=4$ : vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $V(X-7)=V(X)=4$ et non $11$. D est vraie : $V(2X)=2^2V(X)=4\times 4=16$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(3X+1)=36$ », la proposition C : « $\sigma(-2X+3)=4$ » et la proposition D : « $V(2X)=16$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
On a $\sigma(3X-2)=|3|\sigma(X)=3\sigma(X)$.

**Étape 2 — Écrire l'équation.**
La condition $\sigma(3X-2)=12$ devient $3\sigma(X)=12$.

**Étape 3 — Résoudre.**
On obtient $\sigma(X)=4$. La valeur cherchée est $4$. La variance correspondante vaut $V(X)=16$. On vérifie que $\sigma(3X-2)=3\times 4=12$. L'écart type est donc divisé par $3$ pour revenir à $X$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la propriété.**
On a $V(2X+5)=2^2V(X)=4V(X)$.

**Étape 2 — Écrire l'équation.**
La condition $V(2X+5)=28$ devient $4V(X)=28$.

**Étape 3 — Résoudre.**
On obtient $V(X)=7$. La valeur cherchée est $7$. On vérifie que $4\times 7=28$. La solution est unique car on isole $V(X)$ en divisant par $4$. La variance de $X$ est quatre fois plus petite que celle de $2X+5$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer la propriété de l'écart type.**
On a $\sigma(2X-1)=|2|\sigma(X)=2\sigma(X)$.

**Étape 2 — Trouver $\sigma(X)$.**
La condition $\sigma(2X-1)=6$ donne $2\sigma(X)=6$, donc $\sigma(X)=3$.

**Étape 3 — Calculer la variance et éliminer les distracteurs.**
Ainsi $V(X)=\sigma(X)^2=3^2=9$. A est $\sigma(X)$, B est $2\sigma(X)$ et D est $6^2$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
On a $V(2X)=2^2V(X)=4V(X)$.

**Étape 2 — Écrire l'équation.**
La condition $V(2X)=8$ devient $4V(X)=8$.

**Étape 3 — Résoudre et vérifier.**
On obtient $V(X)=2$. L'égalité proposée est donc vraie. La réponse est positive. On vérifie que $4\times 2=8$, donc $V(2X)=8$. La variance est multipliée par $4$ lorsqu'on remplace $X$ par $2X$.

> **Conclusion.** La réponse est « oui » : si $V(2X)=8$, alors $V(X)=2$.`,
    r`**Étape 1 — Trouver $V(X)$.**
On a $V(2X+1)=4V(X)$. La condition $V(2X+1)=20$ donne $4V(X)=20$, donc $V(X)=5$. A est fausse, B est vraie.

**Étape 2 — Trouver les écarts types.**
On a $\sigma(X)=\sqrt{V(X)}=\sqrt5$, donc C est vraie. Enfin $\sigma(2X+1)=2\sigma(X)=2\sqrt5$, donc D est vraie.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $V(X)=5$ », la proposition C : « $\sigma(X)=\sqrt5$ » et la proposition D : « $\sigma(2X+1)=2\sqrt5$ ».`,
    r`**Étape 1 — Trouver $\sigma(X)$.**
On a $\sigma(2X-1)=2\sigma(X)$. La condition $\sigma(2X-1)=10$ donne $2\sigma(X)=10$, donc $\sigma(X)=5$.

**Étape 2 — Appliquer la propriété à $Y$.**
Comme $Y=3X+4$, on a $\sigma(Y)=|3|\sigma(X)=3\sigma(X)$.

**Étape 3 — Calculer.**
Ainsi $\sigma(Y)=3\times 5=15$. La valeur cherchée est $15$. La constante $4$ ne modifie pas l'écart type.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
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
  "1re-variables-aleatoires-p9-s0": [
    r`**Étape 1 — Rappeler ce qu'est la loi d'une variable aléatoire.**
La loi de $X$ est la donnée de toutes les valeurs $x_i$ que $X$ peut prendre et de leurs probabilités $P(X=x_i)$. On la présente sous forme de tableau à deux lignes.

**Étape 2 — Identifier la bonne proposition.**
Seule la proposition A décrit ce tableau : « un tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$ ».

**Étape 3 — Éliminer les autres propositions.**
L'espérance $E(X)$ et la variance $V(X)$ sont des nombres calculés à partir de la loi : ils ne remplacent pas le tableau. Une phrase décrivant l'expérience ne donne pas les probabilités. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « un tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$ ».`,
    r`**Étape 1 — Rappeler la condition sur les probabilités.**
Pour une loi de probabilité, la somme des probabilités de toutes les issues vaut exactement $1$ : $P(X=0)+P(X=1)+P(X=2)=1$.

**Étape 2 — Écrire l'équation.**
On a donc $0.2+0.5+a=1$, soit $0.7+a=1$.

**Étape 3 — Résoudre et vérifier.**
On obtient $a=1-0.7=0.3$. On vérifie : $0.2+0.5+0.3=1$, et $a$ est bien compris entre $0$ et $1$. La loi est valide.

> **Conclusion.** La valeur est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler la définition de l'espérance.**
L'espérance est la moyenne pondérée des valeurs de $X$ par leurs probabilités : $E(X)=\sum x_i P(X=x_i)$.

**Étape 2 — Analyser l'exemple.**
Ici $X$ prend les valeurs $0$, $1$ et $2$, et $E(X)=0.8$. La valeur $0.8$ n'est pas dans $\{0\,;\,1\,;\,2\}$ : l'espérance n'est donc pas forcément une valeur prise par $X$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $X$ ne prend jamais la valeur $0.8$. La proposition C est fausse : une moyenne pondérée peut se situer entre les valeurs extrêmes sans être égale à l'une d'elles. La proposition D est fausse : $0.8$ est bien compris entre $0$ et $2$, donc c'est une espérance possible. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « l'espérance est une moyenne pondérée, elle n'est pas forcément une valeur prise par $X$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La loi se présente sous forme de tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$ : A est vraie. La somme des probabilités doit valoir exactement $1$ : B est vraie.

**Étape 2 — Vérifier C.**
L'espérance $E(X)=\sum x_i P(X=x_i)$ est une moyenne pondérée : elle peut être comprise entre deux valeurs de $X$ sans être elle-même une valeur prise par $X$. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $E(X)$ est un seul nombre, qui ne détermine pas la loi. Par exemple, deux lois différentes peuvent avoir la même espérance sans être identiques. Il faut donner le tableau complet des valeurs et des probabilités.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La loi d'une variable aléatoire $X$ se présente sous forme de tableau donnant les valeurs $x_i$ et les probabilités $P(X=x_i)$. », B : « La somme des probabilités d'une loi doit valoir exactement $1$. » et C : « L'espérance $E(X)$ est une moyenne pondérée et n'est pas nécessairement une valeur prise par $X$. ».`,
    r`**Étape 1 — Rappeler la condition sur les probabilités.**
La somme des probabilités d'une loi vaut $1$ : $P(X=0)+P(X=1)+P(X=2)=1$.

**Étape 2 — Écrire l'équation.**
On a $0.1+0.6+b=1$, soit $0.7+b=1$.

**Étape 3 — Résoudre et vérifier.**
On obtient $b=1-0.7=0.3$. On vérifie que $0.1+0.6+0.3=1$ et que $b$ est compris entre $0$ et $1$. La valeur est donc $0.3$, soit $\frac{3}{10}$.

> **Conclusion.** La valeur est « 0.3 » (soit $\frac{3}{10}$).`,
    r`**Étape 1 — Rappeler la formule de E(X²).**
Pour une variable aléatoire discrète, $E(X^2)=\sum x_i^2 P(X=x_i)$.

**Étape 2 — Calculer chaque terme.**
On a $E(X^2)=0^2\times0.2+1^2\times0.4+2^2\times0.4=0+0.4+1.6$.

**Étape 3 — Conclure et vérifier.**
On obtient $E(X^2)=2$. On peut vérifier que $E(X)=0\times0.2+1\times0.4+2\times0.4=1.2$, donc $(E(X))^2=1.44$ et $V(X)=2-1.44=0.56$, ce qui est positif.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la formule de la variance.**
On a $V(X)=E(X^2)-(E(X))^2$. Il ne faut pas confondre $E(X^2)$ et $(E(X))^2$.

**Étape 2 — Calculer.**
Ici $E(X^2)=1$ et $(E(X))^2=0.8^2=0.64$, donc $V(X)=1-0.64=0.36$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $1.8$, additionne $E(X^2)$ et $(E(X))^2$ au lieu de soustraire. La proposition B, $0.2$, est $1-0.8$ et oublie le carré. La proposition D, $0.64$, est $(E(X))^2$ et non la variance. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $V(X)=0.36$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Une variance est toujours positive ou nulle : A est vraie. L'écart type est la racine carrée de la variance : B est vraie.

**Étape 2 — Vérifier C.**
La variance ne subit pas la translation et le coefficient $a$ est élevé au carré : $V(aX+b)=a^2V(X)$. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : elle ajoute $b$ et oublie le carré de $a$. La formule correcte est $V(aX+b)=a^2V(X)$, sans terme en $b$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La variance d'une variable aléatoire est toujours positive ou nulle. », B : « L'écart type est la racine carrée de la variance. » et C : « Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. ».`,
    r`**Étape 1 — Calculer l'écart type de X.**
L'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}=\sqrt{4}=2$.

**Étape 2 — Appliquer la formule de transformation.**
Pour tous réels $a$ et $b$, on a $\sigma(aX+b)=|a|\sigma(X)$. Ici $a=3$ et $b=2$, donc $\sigma(3X+2)=|3|\times\sigma(X)=3\times2$.

**Étape 3 — Conclure.**
On obtient $\sigma(3X+2)=6$. La translation de $+2$ ne change pas l'écart type, et le coefficient $3$ multiplie l'écart type par $3$.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. La translation de $b$ ne modifie pas la variance.

**Étape 2 — Appliquer avec a=2.**
Ici $a=2$ et $b=3$, donc $V(2X+3)=2^2\times V(X)=4\times5$.

**Étape 3 — Conclure et vérifier.**
On obtient $V(2X+3)=20$. La variance est positive, ce qui est cohérent. On peut aussi vérifier que l'écart type est multiplié par $|2|=2$ : $\sigma(2X+3)=2\sigma(X)$, ce qui reste cohérent avec une variance multipliée par $4$.

> **Conclusion.** La valeur est « 20 ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. Le terme $b$ ne joue aucun rôle dans la variance.

**Étape 2 — Appliquer avec a=4.**
Ici $a=4$ et $b=-1$, donc $V(4X-1)=4^2\times V(X)=16\times2.5$.

**Étape 3 — Calculer et interpréter.**
On obtient $V(4X-1)=40$. La variance est positive, ce qui est cohérent. Le coefficient $a=4$ est élevé au carré, ce qui multiplie la variance par $16$ ; le terme $-1$ n'a aucune influence sur la dispersion.

> **Conclusion.** La valeur est $\boxed{40}$.`,
    r`**Étape 1 — Analyser l'expérience.**
On réalise une seule épreuve à deux issues : Pile (succès) et Face (échec), avec $p=0.5$. La variable $X$ compte les succès et prend les valeurs $0$ ou $1$.

**Étape 2 — Identifier la loi.**
$X$ suit donc la loi de Bernoulli de paramètre $p=0.5$, qui est le cas particulier $n=1$ de la loi binomiale $\mathcal{B}(1\,;\,0.5)$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $n=2$ alors qu'il n'y a qu'une épreuve. La proposition B inverse les paramètres. La proposition C utilise $p=1$, ce qui donnerait toujours Pile. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $X$ suit la loi de Bernoulli de paramètre $p=0.5$, cas particulier de $\mathcal{B}(1\,;\,0.5)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sans remise, la composition de l'urne change et les tirages ne sont pas indépendants : la loi binomiale ne s'applique pas. A est vraie. Si l'on compte les essais jusqu'au premier succès, le nombre d'épreuves n'est pas fixé à l'avance : B est vraie.

**Étape 2 — Vérifier C.**
La loi binomiale exige une probabilité de succès $p$ constante. Si $p$ change à chaque épreuve, la condition de stabilité échoue : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la loi binomiale exige aussi l'indépendance et la stabilité de $p$. Deux issues par épreuve ne suffisent pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Des tirages sans remise ne relèvent pas d'un schéma de Bernoulli car les épreuves ne sont pas indépendantes. », B : « Une variable qui compte le nombre d'essais nécessaires pour obtenir le premier succès ne suit pas une loi binomiale car $n$ n'est pas fixé à l'avance. » et C : « Si la probabilité de succès change à chaque épreuve, la loi binomiale ne s'applique pas. ».`,
    r`**Étape 1 — Utiliser l'événement contraire.**
L'événement « au moins un succès » est le contraire de « aucun succès ». Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer P(X=0).**
Comme $X$ suit $\mathcal{B}(10\,;\,0.05)$, on a $P(X=0)=(1-0.05)^{10}=0.95^{10}\approx0.598737$.

**Étape 3 — Calculer et arrondir.**
On obtient $P(X\ge1)=1-0.95^{10}\approx1-0.598737=0.401263$, soit $0.401$ à $10^{-3}$ près. Ce n'est ni $np=0.5$, ni $P(X=1)\approx0.315$.

> **Conclusion.** La valeur est $\boxed{0.401}$.`,
    r`**Étape 1 — Traduire « au plus un succès ».**
« Au plus un succès » signifie $X\le1$, c'est-à-dire $X=0$ ou $X=1$. Donc $P(X\le1)=P(X=0)+P(X=1)$.

**Étape 2 — Calculer chaque probabilité.**
Comme $X$ suit $\mathcal{B}(3\,;\,0.2)$, on a $P(X=0)=0.8^3=0.512$ et $P(X=1)=\binom31\times0.2\times0.8^2=3\times0.2\times0.64=0.384$.

**Étape 3 — Additionner.**
On obtient $P(X\le1)=0.512+0.384=0.896$, soit $\frac{112}{125}$. Il ne faut pas calculer $1-P(X=0)$, qui correspond à « au moins un succès ».

> **Conclusion.** La valeur est « 0.896 » (soit $\frac{112}{125}$).`,
    r`**Étape 1 — Rappeler la formule de la loi binomiale.**
Pour $X\sim\mathcal{B}(n\,;\,p)$, on a $P(X=k)=\binom nk p^k(1-p)^{n-k}$.

**Étape 2 — Appliquer avec n=5, p=0.3 et k=2.**
On obtient $P(X=2)=\binom52\times0.3^2\times0.7^3$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B échange les exposants de $0.3$ et $0.7$. La proposition C utilise l'exposant $5$ pour $0.7$ au lieu de $3$. La proposition D remplace $\binom52$ par $\frac52$, ce qui est faux car $\binom52=10$ et $\frac52=2.5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom52\times0.3^2\times0.7^3$ ».`,
    r`**Étape 1 — Vérifier A et B.**
« Au moins $k$ succès » signifie $X\ge k$ ; son contraire est $X\le k-1$, donc $P(X\ge k)=1-P(X\le k-1)$ : A est vraie. « Au plus $k$ succès » signifie $X\le k$, donc $P(X\le k)=P(X=0)+\cdots+P(X=k)$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour éviter les erreurs d'arrondi, on garde les valeurs exactes jusqu'au bout et on précise le rang de l'arrondi, par exemple « à $10^{-3}$ près » : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : arrondir dès le premier calcul intermédiaire peut modifier le résultat final, surtout si les probabilités sont petites ou si l'on enchaîne plusieurs opérations.

> **Conclusion.** Les bonnes réponses sont les propositions A : « « Au moins $k$ succès » signifie $X\ge k$ et se calcule par $1-P(X\le k-1)$. », B : « « Au plus $k$ succès » signifie $X\le k$ et se calcule par $P(X=0)+\cdots+P(X=k)$. » et C : « Il faut garder les valeurs exactes jusqu'au bout et préciser le rang de l'arrondi, par exemple « à $10^{-3}$ près ». ».`,
    r`**Étape 1 — Écrire la probabilité exacte.**
Comme $X$ suit $\mathcal{B}(10\,;\,0.05)$, on a $P(X=1)=\binom{10}1\times0.05^1\times0.95^9=10\times0.05\times0.95^9$.

**Étape 2 — Calculer sans arrondir trop tôt.**
On a $10\times0.05=0.5$ et $0.95^9\approx0.630249$, donc $P(X=1)\approx0.5\times0.630249=0.3151245$.

**Étape 3 — Arrondir.**
On obtient $P(X=1)\approx0.315$ à $10^{-3}$ près. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** La valeur est $\boxed{0.315}$.`,
    r`**Étape 1 — Rappeler la formule de l'écart type.**
Pour tous réels $a$ et $b$, on a $\sigma(aX+b)=|a|\sigma(X)$. La translation de $b$ ne modifie pas l'écart type.

**Étape 2 — Appliquer avec a=2.**
Ici $a=2$ et $b=-5$, donc $\sigma(2X-5)=|2|\times\sigma(X)=2\times3$.

**Étape 3 — Conclure et interpréter.**
On obtient $\sigma(2X-5)=6$. L'écart type est positif, ce qui est cohérent. Le coefficient $a=2$ multiplie l'écart type par $|2|=2$, tandis que la translation de $-5$ ne modifie pas la dispersion.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier la loi.**
On a $0.25+0.5+0.25=1$ : la somme des probabilités vaut $1$, la loi est valide.

**Étape 2 — Calculer E(X) et E(X²).**
On a $E(X)=0\times0.25+1\times0.5+2\times0.25=1$ et $E(X^2)=0^2\times0.25+1^2\times0.5+2^2\times0.25=0.5+1=1.5$.

**Étape 3 — Calculer la variance.**
On obtient $V(X)=E(X^2)-(E(X))^2=1.5-1^2=0.5$. La variance est positive, ce qui est cohérent ; l'écart type vaut $\sigma(X)=\sqrt{0.5}\approx0.707$.

> **Conclusion.** La valeur est « 0.5 » (soit $\frac12$).`,
  ],
  "1re-variables-aleatoires-p10-s0": [
    r`**Étape 1 — Écrire la formule du coefficient binomial.**
Pour $0\le k\le n$, $\binom{n}{k}=\frac{n!}{k!(n-k)!}$.

**Étape 2 — Calculer $\binom{6}{2}$.**
On obtient
$$\binom{6}{2}=\frac{6!}{2!\,4!}=\frac{6\times 5}{2}=\frac{30}{2}=15.$$

**Étape 3 — Vérifier par la symétrie.**
On a aussi $\binom{6}{2}=\binom{6}{4}$, et le triangle de Pascal donne la ligne $1,\ 6,\ 15,\ 20,\ 15,\ 6,\ 1$, ce qui confirme le résultat.

> **Conclusion.** On a $\binom{6}{2}=\boxed{15}$.`,
    r`**Étape 1 — Rappeler la symétrie.**
Pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$.

**Étape 2 — Appliquer avec $n=9$.**
Pour $k=4$, on obtient $\binom{9}{4}=\binom{9}{9-4}=\binom{9}{5}$.

**Étape 3 — Conclure.**
L'égalité $\binom{9}{4}=\binom{9}{5}$ est donc vraie : choisir $4$ éléments parmi $9$ revient à choisir les $5$ éléments laissés de côté. On peut vérifier que $\binom{9}{4}=126$ et $\binom{9}{5}=126$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{8}{3}=\frac{8!}{3!\,5!}$.

**Étape 2 — Simplifier.**
En développant seulement les trois derniers facteurs du numérateur,
$$\binom{8}{3}=\frac{8\times 7\times 6}{3\times 2\times 1}=\frac{336}{6}=56.$$

**Étape 3 — Vérifier et interpréter.**
On peut contrôler que $\binom{8}{3}=\binom{8}{5}=56$ par symétrie. Le résultat compte le nombre de sous-ensembles de $3$ éléments choisis parmi $8$, ce qui est bien un entier positif.

> **Conclusion.** On a $\binom{8}{3}=\boxed{56}$.`,
    r`**Étape 1 — Écrire la formule du coefficient binomial.**
On a
$$\binom{7}{3}=\frac{7!}{3!\,4!}.$$

**Étape 2 — Simplifier et calculer.**
En développant les facteurs du numérateur jusqu'à $4!$,
$$\binom{7}{3}=\frac{7\times 6\times 5}{3\times 2\times 1}=\frac{210}{6}=35.$$

**Étape 3 — Vérifier.**
Par symétrie, $\binom{7}{3}=\binom{7}{4}=35$. La ligne $n=7$ du triangle de Pascal contient bien $35$ en quatrième position.

> **Conclusion.** On a $\binom{7}{3}=\boxed{35}$.`,
    r`**Étape 1 — Énoncer la relation de Pascal.**
Pour $1\le k\le n$, la relation de Pascal est
$$\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}.$$

**Étape 2 — Vérifier son sens combinatoire.**
Pour choisir $k$ éléments parmi $n+1$, soit on choisit l'élément $n+1$ et il reste $k-1$ éléments à choisir parmi $n$, soit on ne le choisit pas et on choisit $k$ éléments parmi $n$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est la symétrie et non Pascal. Les propositions B et D décalent les indices de façon incorrecte. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{10}{4}=\frac{10!}{4!\,6!}$.

**Étape 2 — Simplifier.**
En développant les quatre derniers facteurs du numérateur,
$$\binom{10}{4}=\frac{10\times 9\times 8\times 7}{4\times 3\times 2\times 1}=\frac{5040}{24}=210.$$

**Étape 3 — Contrôler.**
Par symétrie, $\binom{10}{4}=\binom{10}{6}=210$. Le triangle de Pascal donne aussi $210$ à la ligne $n=10$, ce qui confirme le calcul.

> **Conclusion.** On a $\binom{10}{4}=\boxed{210}$.`,
    r`**Étape 1 — Rappeler la symétrie des coefficients binomiaux.**
Pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$.

**Étape 2 — Appliquer avec $n=12$ et $k=5$.**
On obtient $\binom{12}{5}=\binom{12}{12-5}=\binom{12}{7}$.

**Étape 3 — Conclure.**
Les deux coefficients comptent les mêmes choix, exprimés soit par les $5$ éléments choisis, soit par les $7$ éléments non choisis. L'égalité est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la relation de Pascal.**
Pour $1\le k\le n$, $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$. Ici $n=11$ et $k=6$.

**Étape 2 — Appliquer l'identité.**
On a donc
$$\binom{11}{5}+\binom{11}{6}=\binom{12}{6}.$$

**Étape 3 — Calculer.**
On obtient $\binom{12}{6}=\frac{12!}{6!\,6!}=924$. La somme vaut bien $924$, et non $462+462$ séparément.

> **Conclusion.** On a $\binom{11}{5}+\binom{11}{6}=\boxed{924}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : par symétrie, $\binom{10}{3}=\binom{10}{7}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : la relation de Pascal avec $n=8$ et $k=4$ donne $\binom{9}{4}=\binom{8}{3}+\binom{8}{4}$. Vraie.
C : la relation de Pascal avec $n=12$ et $k=6$ donne $\binom{13}{6}=\binom{12}{5}+\binom{12}{6}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\binom{7}{2}=21$, tandis que $\binom{7}{0}+\binom{6}{1}=1+6=7$. L'égalité est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{10}{3}=\binom{10}{7}$ », la proposition B : « $\binom{9}{4}=\binom{8}{3}+\binom{8}{4}$ » et la proposition C : « $\binom{12}{5}+\binom{12}{6}=\binom{13}{6}$ ».`,
    r`**Étape 1 — Utiliser la relation de Pascal.**
Pour $n=9$ et $k=3$, on a
$$\binom{9}{2}+\binom{9}{3}=\binom{10}{3}.$$

**Étape 2 — Calculer $\binom{10}{3}$.**
On obtient
$$\binom{10}{3}=\frac{10\times 9\times 8}{3\times 2\times 1}=\frac{720}{6}=120.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $84$ est $\binom{9}{3}$, $126$ est $\binom{9}{4}$ et $72$ ne correspond pas à la somme. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $120$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{13}{5}=\frac{13!}{5!\,8!}$.

**Étape 2 — Simplifier le quotient.**
En développant les cinq derniers facteurs du numérateur,
$$\binom{13}{5}=\frac{13\times 12\times 11\times 10\times 9}{5\times 4\times 3\times 2\times 1}.$$

**Étape 3 — Calculer.**
Le numérateur vaut $154440$ et le dénominateur vaut $120$, donc
$$\binom{13}{5}=\frac{154440}{120}=1287.$$
Par symétrie, $\binom{13}{5}=\binom{13}{8}=1287$.

> **Conclusion.** On a $\binom{13}{5}=\boxed{1287}$.`,
    r`**Étape 1 — Appliquer la relation de Pascal.**
La relation de Pascal s'écrit, pour $1\le k\le m$,
$$\binom{m+1}{k}=\binom{m}{k-1}+\binom{m}{k}.$$

**Étape 2 — Choisir $m=n-1$.**
En prenant $m=n-1$, on obtient, pour $1\le k\le n-1$,
$$\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}.$$

**Étape 3 — Conclure.**
C'est exactement l'égalité annoncée, qui traduit le fait que chaque coefficient est la somme des deux coefficients situés juste au-dessus de lui dans le triangle de Pascal. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour $1\le k\le n$, $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$. Ici $n=14$ et $k=7$.

**Étape 2 — Appliquer.**
On obtient
$$\binom{15}{7}=\binom{14}{6}+\binom{14}{7}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $\binom{14}{8}$ au lieu de $\binom{14}{7}$, la proposition C omet $\binom{14}{6}$ et la proposition D est une égalité triviale qui ne décompose rien. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{15}{7}=\binom{14}{6}+\binom{14}{7}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $1\le k\le n$, $\frac{n}{k}\binom{n-1}{k-1}=\frac{n}{k}\times\frac{(n-1)!}{(k-1)!(n-k)!}=\frac{n!}{k!(n-k)!}=\binom{n}{k}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la relation de Pascal écrite au rang $n+1$. Vraie.
C : c'est la relation de Pascal écrite au rang $n$, avec $n-1$ à la place de $n$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $n=5$ et $k=2$, $\binom{5}{2}=10$, tandis que $\binom{4}{1}+\binom{4}{3}=4+4=8$. L'égalité est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ », la proposition B : « $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$ » et la proposition C : « $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ ».`,
    r`**Étape 1 — Utiliser la forme télescopique de Pascal.**
La relation $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$ s'écrit aussi $\binom{n}{k}=\binom{n+1}{k+1}-\binom{n}{k+1}$ en décalant les indices.

**Étape 2 — Somme télescopique.**
En sommant pour $j=0$ à $4$ avec $n=5+j$ et $k=5$, les termes se compensent et il reste
$$\sum_{j=0}^{4}\binom{5+j}{5}=\binom{10}{6}.$$

**Étape 3 — Calculer.**
On obtient $\binom{10}{6}=\binom{10}{4}=210$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $210$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{16}{6}=\frac{16!}{6!\,10!}$.

**Étape 2 — Simplifier.**
En développant les six derniers facteurs du numérateur,
$$\binom{16}{6}=\frac{16\times 15\times 14\times 13\times 12\times 11}{6\times 5\times 4\times 3\times 2\times 1}.$$

**Étape 3 — Calculer et contrôler.**
Le numérateur vaut $5765760$ et le dénominateur vaut $720$, donc
$$\binom{16}{6}=8008.$$
Par symétrie, $\binom{16}{6}=\binom{16}{10}=8008$, ce qui confirme le calcul.

> **Conclusion.** On a $\binom{16}{6}=\boxed{8008}$.`,
    r`**Étape 1 — Isoler les termes extrêmes.**
Dans la somme $\sum_{k=0}^{n}\binom{n}{k}=2^n$, les termes extrêmes sont $\binom{n}{0}=1$ et $\binom{n}{n}=1$.

**Étape 2 — Retrancher les termes extrêmes.**
On obtient
$$\sum_{k=1}^{n-1}\binom{n}{k}=2^n-\binom{n}{0}-\binom{n}{n}=2^n-2.$$

**Étape 3 — Conclure.**
Pour $n\ge 1$, la somme des coefficients binomiaux privée des deux $1$ extrêmes vaut bien $2^n-2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer directement la somme.**
On a $\binom{k}{1}=k$, donc
$$\sum_{k=1}^{10}\binom{k}{1}=\sum_{k=1}^{10}k=1+2+\cdots+10.$$

**Étape 2 — Utiliser la formule de la somme des entiers.**
On sait que $1+2+\cdots+10=\frac{10\times 11}{2}=55$.

**Étape 3 — Vérifier avec le bâton de hockey.**
La formule $\sum_{k=1}^{10}\binom{k}{1}=\binom{11}{2}$ donne bien $\frac{11\times 10}{2}=55$, ce qui confirme le résultat.

> **Conclusion.** On a $\sum_{k=1}^{10}\binom{k}{1}=\boxed{55}$.`,
    r`**Étape 1 — Démontrer la formule par télescopage.**
La relation de Pascal donne $\binom{n+j}{n}=\binom{n+j+1}{n+1}-\binom{n+j}{n+1}$ pour $j\ge 0$.

**Étape 2 — Somme sur $j$.**
En sommant de $j=0$ à $j=k$, les termes s'annulent deux à deux et il reste
$$\sum_{j=0}^{k}\binom{n+j}{n}=\binom{n+k+1}{n+1}-\binom{n}{n+1}=\binom{n+k+1}{n+1},$$
car $\binom{n}{n+1}=0$.

**Étape 3 — Choisir la proposition.**
C'est la formule du bâton de hockey. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{n+k+1}{n+1}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est la formule du bâton de hockey, démontrée par télescopage à partir de la relation de Pascal. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la somme de tous les coefficients binomiaux, qui vaut $2^n$. Vraie.
C : dans le triangle de Pascal, chaque ligne commence et se termine par $1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la relation correcte est $\binom{n}{k}+\binom{n}{k+1}=\binom{n+1}{k+1}$ et non $\binom{n+1}{k}$. Avec $n=5$ et $k=1$, on obtient $5+10=15=\binom{6}{2}\ne\binom{6}{1}=6$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{j=0}^{k}\binom{n+j}{n}=\binom{n+k+1}{n+1}$ », la proposition B : « $\sum_{k=0}^{n}\binom{n}{k}=2^n$ » et la proposition C : « Chaque ligne du triangle de Pascal commence et se termine par $1$. ».`,
  ],
  "1re-variables-aleatoires-p10-s1": [
    r`**Étape 1 — Reconnaître la somme des coefficients binomiaux.**
Pour tout entier $n\ge 1$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$ : c'est le nombre de sous-ensembles d'un ensemble à $n$ éléments.

**Étape 2 — Appliquer avec $n=5$.**
On obtient
$$\sum_{k=0}^{5}\binom{5}{k}=2^5=32.$$

**Étape 3 — Vérifier sur la ligne du triangle.**
La ligne $n=5$ donne $1+5+10+10+5+1=32$, ce qui confirme le résultat.

> **Conclusion.** On a $\sum_{k=0}^{5}\binom{5}{k}=\boxed{32}$.`,
    r`**Étape 1 — Interpréter la somme.**
La somme $\sum_{k=0}^{n}\binom{n}{k}$ compte tous les sous-ensembles d'un ensemble à $n$ éléments : pour chaque taille $k$, il y a $\binom{n}{k}$ sous-ensembles.

**Étape 2 — Compter par un autre moyen.**
Pour former un sous-ensemble, chaque élément est choisi ou ne l'est pas : il y a donc $2$ choix par élément, soit $2^n$ sous-ensembles au total.

**Étape 3 — Conclure.**
On peut aussi obtenir le résultat avec la formule du binôme en prenant $a=b=1$. L'égalité $\sum_{k=0}^{n}\binom{n}{k}=2^n$ est vraie pour tout $n\ge 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la somme alternée.**
Pour $n\ge 1$, la formule du binôme avec $a=1$ et $b=-1$ donne
$$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0.$$

**Étape 2 — Appliquer avec $n=7$.**
On obtient immédiatement
$$\sum_{k=0}^{7}(-1)^k\binom{7}{k}=0.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $128$ est la somme sans signe alterne $2^7$, $64$ est $2^6$ et $-1$ n'est pas la somme. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Avec $n=6$ et $k=2$,
$$2\binom{6}{2}=6\binom{5}{1}.$$

**Étape 2 — Calculer.**
On obtient
$$2\binom{6}{2}=6\times 5=30.$$

**Étape 3 — Vérifier directement.**
On a $\binom{6}{2}=15$, donc $2\times 15=30$. Les deux méthodes donnent le même résultat, et l'on peut contrôler que $\binom{5}{1}=5$. Plus généralement, la somme $\sum_{k=1}^{n}k\binom{n}{k}$ vaut $n\,2^{n-1}$, soit pour $n=6$ la valeur $192$, dont $30$ n'est qu'un terme.

> **Conclusion.** On a $2\binom{6}{2}=\boxed{30}$.`,
    r`**Étape 1 — Écrire les coefficients avec des factorielles.**
Pour $1\le k\le n$, $k\binom{n}{k}=k\frac{n!}{k!(n-k)!}=\frac{n!}{(k-1)!(n-k)!}$.

**Étape 2 — Faire apparaître $\binom{n-1}{k-1}$.**
On a $\binom{n-1}{k-1}=\frac{(n-1)!}{(k-1)!(n-k)!}$. En multipliant par $n$,
$$n\binom{n-1}{k-1}=\frac{n!}{(k-1)!(n-k)!}=k\binom{n}{k}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A remplace $n-1$ par $n$, la proposition C garde $k$ au lieu de $n$ et la proposition D utilise $n-1$ au lieu de $n$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $n\binom{n-1}{k-1}$ ».`,
    r`**Étape 1 — Utiliser la formule de la somme des coefficients.**
Pour tout $n\ge 1$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$.

**Étape 2 — Appliquer avec $n=8$.**
On obtient
$$\sum_{k=0}^{8}\binom{8}{k}=2^8=256.$$

**Étape 3 — Contrôler par la ligne du triangle.**
La ligne $n=8$ est $1,\ 8,\ 28,\ 56,\ 70,\ 56,\ 28,\ 8,\ 1$, dont la somme vaut $256$. Le résultat est confirmé.

> **Conclusion.** On a $\sum_{k=0}^{8}\binom{8}{k}=\boxed{256}$.`,
    r`**Étape 1 — Utiliser la formule du binôme.**
Pour $n\ge 1$, en prenant $a=1$ et $b=-1$,
$$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0^n=0.$$

**Étape 2 — Interpréter.**
Les sous-ensembles de taille paire et ceux de taille impaire sont aussi nombreux : leurs nombres se compensent dans la somme alternée.

**Étape 3 — Conclure.**
L'égalité est valable pour tout entier $n\ge 1$ (pour $n=0$, la somme vaudrait $1$). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'identité avec $n=10$ et $k=4$.**
On a
$$4\binom{10}{4}=10\binom{9}{3}.$$

**Étape 2 — Calculer $\binom{9}{3}$.**
On obtient $\binom{9}{3}=\frac{9\times 8\times 7}{6}=84$, donc
$$4\binom{10}{4}=10\times 84=840.$$

**Étape 3 — Vérifier directement.**
On a $\binom{10}{4}=210$, et $4\times 210=840$. Les deux calculs concordent. On peut vérifier l'identité générale en écrivant $\binom{9}{3}=\frac{9!}{3!\,6!}$, ce qui donne bien $10\times 84=840$.

> **Conclusion.** On a $4\binom{10}{4}=\boxed{840}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\sum_{k=0}^{7}\binom{7}{k}=2^7=128$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $n=7\ge 1$, la somme alternée vaut $0$. Vraie.
C : c'est l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$, démontrée en écrivant les factorielles. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la somme vaut $2^n$ et non $2^{n-1}$ ; avec $n=3$, $1+3+3+1=8\ne 4$. Fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{7}\binom{7}{k}=128$ », la proposition B : « $\sum_{k=0}^{7}(-1)^k\binom{7}{k}=0$ » et la proposition C : « $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$ ».`,
    r`**Étape 1 — Utiliser l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Pour $n=5$ et $1\le k\le 5$,
$$k\binom{5}{k}=5\binom{4}{k-1}.$$

**Étape 2 — Sommer et reconnaître $2^{n-1}$.**
En sommant pour $k=1$ à $5$ et en posant $j=k-1$,
$$\sum_{k=1}^{5}k\binom{5}{k}=5\sum_{j=0}^{4}\binom{4}{j}=5\times 2^4=80.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $160$ est $5\times 2^5$, $32$ est $2^5$ et $40$ est $5\times 8$ avec une erreur de puissance. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $80$ ».`,
    r`**Étape 1 — Appliquer l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Pour $n=10$,
$$\sum_{k=1}^{10}k\binom{10}{k}=10\sum_{k=1}^{10}\binom{9}{k-1}.$$

**Étape 2 — Changer d'indice.**
En posant $j=k-1$, la somme devient
$$10\sum_{j=0}^{9}\binom{9}{j}=10\times 2^9=10\times 512=5120.$$

**Étape 3 — Vérifier la formule générale.**
On retombe sur $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$ avec $n=10$. Le résultat est un entier positif cohérent.

> **Conclusion.** On a $\sum_{k=1}^{10}k\binom{10}{k}=\boxed{5120}$.`,
    r`**Étape 1 — Utiliser l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Pour $n\ge 1$ et $1\le k\le n$,
$$\sum_{k=1}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}.$$

**Étape 2 — Changer d'indice.**
En posant $j=k-1$, on obtient
$$n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}.$$

**Étape 3 — Conclure.**
On peut aussi lire cette identité comme la dérivée de $(1+x)^n$ en $x=1$. L'égalité annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$.**
Avec $n=6$,
$$\sum_{k=1}^{6}k\binom{6}{k}=6\times 2^5.$$

**Étape 2 — Calculer.**
On obtient
$$6\times 32=192.$$

**Étape 3 — Vérifier directement.**
En calculant terme à terme : $1\times 6+2\times 15+3\times 20+4\times 15+5\times 6+6\times 1=6+30+60+60+30+6=192$. Le résultat est confirmé.

> **Conclusion.** On a $\sum_{k=1}^{6}k\binom{6}{k}=\boxed{192}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en utilisant $k\binom{n}{k}=n\binom{n-1}{k-1}$ puis le changement d'indice $j=k-1$, on obtient $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$. Vraie.

**Étape 2 — Vérifier les propositions C et D.**
C : $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Vraie.
D : $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$. Vraie.

**Étape 3 — Vérifier la proposition B.**
B : la puissance correcte est $n-1$ et non $n$ ; pour $n=2$, la somme vaut $1\times 2+2\times 1=4=2\times 2^1$, alors que $2\times 2^2=8$. Fausse. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$ », la proposition C : « $\sum_{k=0}^{n}\binom{n}{k}=2^n$ » et la proposition D : « $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$ ».`,
    r`**Étape 1 — Appliquer la formule $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$.**
Avec $n=4$,
$$\sum_{k=1}^{4}k\binom{4}{k}=4\times 2^3=4\times 8=32.$$

**Étape 2 — Vérifier terme à terme.**
On a $1\times 4+2\times 6+3\times 4+4\times 1=4+12+12+4=32$.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $16$ est $2^4$, $48$ ne correspond pas à la formule et $64$ est $4\times 16$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $32$ ».`,
    r`**Étape 1 — Séparer la somme.**
On écrit
$$\sum_{k=0}^{4}(2k+1)\binom{4}{k}=2\sum_{k=0}^{4}k\binom{4}{k}+\sum_{k=0}^{4}\binom{4}{k}.$$

**Étape 2 — Calculer chaque somme.**
La somme $\sum_{k=0}^{4}k\binom{4}{k}$ vaut $4\times 2^3=32$ et $\sum_{k=0}^{4}\binom{4}{k}=2^4=16$.

**Étape 3 — Conclure.**
On obtient
$$2\times 32+16=64+16=80.$$
Le résultat est cohérent avec un calcul terme à terme.

> **Conclusion.** On a $\sum_{k=0}^{4}(2k+1)\binom{4}{k}=\boxed{80}$.`,
    r`**Étape 1 — Démontrer la première égalité.**
En prenant $a=b=1$ dans la formule du binôme, on obtient $\sum_{k=0}^{n}\binom{n}{k}=(1+1)^n=2^n$.

**Étape 2 — Démontrer la seconde égalité.**
En prenant $a=1$ et $b=-1$, on obtient pour $n\ge 1$
$$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0.$$

**Étape 3 — Conclure.**
Les deux égalités sont valables pour tout entier $n\ge 1$. L'affirmation qui les combine est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Transformer $k^2\binom{n}{k}$.**
On écrit $k^2\binom{n}{k}=k\times k\binom{n}{k}=k\times n\binom{n-1}{k-1}$.

**Étape 2 — Sommer et changer d'indice.**
Avec $j=k-1$,
$$\sum_{k=1}^{n}k^2\binom{n}{k}=n\sum_{j=0}^{n-1}(j+1)\binom{n-1}{j}
=n\left(\sum_{j=0}^{n-1}j\binom{n-1}{j}+2^{n-1}\right).$$
Or $\sum_{j=0}^{n-1}j\binom{n-1}{j}=(n-1)2^{n-2}$, donc la somme vaut $n(n+1)2^{n-2}$.

**Étape 3 — Appliquer avec $n=5$.**
On obtient $5\times 6\times 2^3=240$. Terme à terme : $1\times 5+4\times 10+9\times 10+16\times 5+25\times 1=240$.

> **Conclusion.** On a $\sum_{k=1}^{5}k^2\binom{5}{k}=\boxed{240}$.`,
    r`**Étape 1 — Reconnaître la somme alternée.**
Pour $n=5\ge 1$, la formule du binôme avec $a=1$ et $b=-1$ donne
$$\sum_{k=0}^{5}(-1)^k\binom{5}{k}=(1-1)^5=0.$$

**Étape 2 — Vérifier directement.**
On a $1-5+10-10+5-1=0$, ce qui confirme le résultat.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $32$ est $2^5$, les valeurs $-1$ et $1$ ne correspondent pas à la somme alternée complète. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en prenant $a=b=1$ dans la formule du binôme, $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : avec $a=1$ et $b=-1$, la somme alternée vaut $(1-1)^n=0$ pour $n\ge 1$. Vraie.
C : $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$, par le calcul avec les factorielles. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la somme pondérée vaut $n\,2^{n-1}$ et non $n\,2^n$ ; pour $n=2$, $1\times 2+2\times 1=4\ne 2\times 4=8$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom{n}{k}=2^n$ », la proposition B : « $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ pour $n\ge 1$ » et la proposition C : « $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $1\le k\le n$ ».`,
  ],
  "1re-variables-aleatoires-p10-s2": [
    r`**Étape 1 — Écrire le terme général du développement.**
La formule du binôme donne $(x+1)^6=\sum_{k=0}^{6}\binom{6}{k}x^{6-k}$. Le terme en $x^k$ est donc $\binom{6}{k}x^k$.

**Étape 2 — Sélectionner l'exposant $3$.**
Pour obtenir $x^3$, on prend $k=3$. Le coefficient cherché est $\binom{6}{3}$.

**Étape 3 — Calculer.**
On obtient
$$\binom{6}{3}=\frac{6\times 5\times 4}{3\times 2\times 1}=\frac{120}{6}=20.$$

> **Conclusion.** Le coefficient de $x^3$ est $\boxed{20}$.`,
    r`**Étape 1 — Appliquer la formule du binôme avec $n=3$.**
Pour tous réels $a$ et $b$, $(a+b)^3=\sum_{k=0}^{3}\binom{3}{k}a^{3-k}b^k$.

**Étape 2 — Développer les quatre termes.**
On a $\binom{3}{0}=1$, $\binom{3}{1}=3$, $\binom{3}{2}=3$ et $\binom{3}{3}=1$. Donc
$$(a+b)^3=a^3+3a^2b+3ab^2+b^3.$$

**Étape 3 — Conclure.**
L'égalité annoncée correspond exactement au développement obtenu. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le terme en $x^2$.**
Dans $(x+2)^5$, la formule du binôme donne le terme de rang $k$ : $\binom{5}{k}x^{5-k}2^k$. Pour $x^2$, il faut $5-k=2$, soit $k=3$.

**Étape 2 — Calculer le coefficient.**
On obtient $\binom{5}{3}\times 2^3=10\times 8=80$.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $40$ omet un facteur $2$, $10$ est $\binom{5}{3}$ sans la puissance de $2$ et $32$ est $2^5$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $80$ ».`,
    r`**Étape 1 — Identifier le terme en $x$.**
Dans $(x+1)^7=\sum_{k=0}^{7}\binom{7}{k}x^k$, le terme en $x^1$ correspond à $k=1$.

**Étape 2 — Calculer son coefficient.**
On obtient $\binom{7}{1}=7$.

**Étape 3 — Vérifier.**
Le développement de $(x+1)^7$ commence par $x^7+7x^6+21x^5+\cdots+7x+1$ : le coefficient de $x$ est bien $7$, comme le confirme la symétrie $\binom{7}{1}=\binom{7}{6}$.

> **Conclusion.** Le coefficient de $x$ est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer la formule du binôme.**
Le développement de $(a+b)^5$ s'écrit $\sum_{k=0}^{5}\binom{5}{k}a^{5-k}b^k$.

**Étape 2 — Compter les termes.**
L'indice $k$ prend les $6$ valeurs de $0$ à $5$, et chaque valeur donne un terme distinct. Il y a donc $6$ termes.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $5$ est l'exposant et non le nombre de termes, $4$ est faux et $10$ est $\binom{5}{2}$. En général, $(a+b)^n$ comporte $n+1$ termes. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(x-2)^5$, le terme de rang $k$ est $\binom{5}{k}x^{5-k}(-2)^k$. Pour obtenir $x^3$, on résout $5-k=3$, donc $k=2$.

**Étape 2 — Calculer le coefficient.**
On obtient $\binom{5}{2}\times 4=10\times 4=40$.

**Étape 3 — Vérifier le signe.**
Comme $(-2)^2=4>0$, le coefficient est positif. Le terme correspondant est $40x^3$, ce qui confirme le résultat.

> **Conclusion.** Le coefficient de $x^3$ est $\boxed{40}$.`,
    r`**Étape 1 — Identifier le terme en $x^4$.**
Dans $(x+1)^7=\sum_{k=0}^{7}\binom{7}{k}x^k$, le terme en $x^4$ correspond à $k=4$.

**Étape 2 — Calculer le coefficient.**
Son coefficient est $\binom{7}{4}$. Or
$$\binom{7}{4}=\frac{7\times 6\times 5\times 4}{4\times 3\times 2\times 1}=\frac{840}{24}=35.$$

**Étape 3 — Conclure.**
Le coefficient vaut bien $\binom{7}{4}=35$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(3x+1)^4$, le terme de rang $k$ est $\binom{4}{k}(3x)^k\times 1^{4-k}=\binom{4}{k}3^k x^k$. Pour $x^2$, on prend $k=2$.

**Étape 2 — Calculer.**
On obtient
$$\binom{4}{2}\times 3^2=6\times 9=54.$$

**Étape 3 — Vérifier.**
En développant complètement : $(3x+1)^4=81x^4+108x^3+54x^2+12x+1$. Le coefficient de $x^2$ est bien $54$.

> **Conclusion.** Le coefficient de $x^2$ est $\boxed{54}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : avec $n=4$, $(x+1)^4=x^4+4x^3+6x^2+4x+1$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : dans $(a-b)^3$, on remplace $b$ par $-b$ : $a^3-3a^2b+3ab^2-b^3$. Vraie.
D : dans $(x+1)^5$, le coefficient de $x^2$ est $\binom{5}{2}=10$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : avec $a=b=1$, $(1+1)^3=8$, alors que $a^3+b^3=2$. L'égalité est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+1)^4=x^4+4x^3+6x^2+4x+1$ », la proposition B : « $(a-b)^3=a^3-3a^2b+3ab^2-b^3$ » et la proposition D : « Dans $(x+1)^5$, le coefficient de $x^2$ est $10$. ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(x-1)^6$, le terme de rang $k$ est $\binom{6}{k}x^{6-k}(-1)^k$. Pour $x^3$, il faut $6-k=3$, donc $k=3$.

**Étape 2 — Calculer le coefficient.**
On obtient $\binom{6}{3}\times(-1)^3=20\times(-1)=-20$.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $20$ oublie le signe, $-15$ et $15$ ne correspondent pas à $\binom{6}{3}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $-20$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(x^2-\frac{1}{x})^6$, le terme de rang $k$ est $\binom{6}{k}(x^2)^{6-k}\left(-\frac{1}{x}\right)^k=\binom{6}{k}(-1)^k x^{12-3k}$.

**Étape 2 — Chercher l'exposant nul.**
Le terme constant vérifie $12-3k=0$, soit $k=4$.

**Étape 3 — Calculer.**
On obtient $\binom{6}{4}\times(-1)^4=15\times 1=15$. Le signe est positif car $k=4$ est pair.

> **Conclusion.** Le terme constant vaut $\boxed{15}$.`,
    r`**Étape 1 — Développer par la formule du binôme.**
On a $(x+1)^n=\sum_{k=0}^{n}\binom{n}{k}x^k$, dont les coefficients sont les $\binom{n}{k}$.

**Étape 2 — Sommer les coefficients.**
La somme des coefficients s'obtient en évaluant le polynôme en $x=1$ : c'est $\sum_{k=0}^{n}\binom{n}{k}=(1+1)^n=2^n$.

**Étape 3 — Conclure.**
Pour $n=4$, on retrouve $1+4+6+4+1=16=2^4$ ; pour $n=5$, on obtient $1+5+10+10+5+1=32=2^5$. L'égalité est donc vraie pour tout $n\ge 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la formule du binôme.**
Pour tous réels $a$ et $b$, $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k$. On choisit $a=1$, $b=3$ et $n=5$.

**Étape 2 — Appliquer.**
On obtient
$$\sum_{k=0}^{5}\binom{5}{k}3^k=(1+3)^5=4^5.$$

**Étape 3 — Calculer.**
On a $4^5=1024$. La somme commence par $1+15+90+270+405+243=1024$, ce qui confirme le résultat.

> **Conclusion.** On a $\sum_{k=0}^{5}\binom{5}{k}3^k=\boxed{1024}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en prenant $a=b=1$ dans la formule du binôme, $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : le terme en $x^k$ de $(1+x)^n$ est $\binom{n}{k}x^k$, donc son coefficient est $\binom{n}{k}$. Vraie.
C : c'est la formule du binôme écrite avec $a^k$ et $b^{n-k}$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $a=b=1$ et $n=2$, $(1+1)^2=4$ alors que $a^2+b^2=2$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom{n}{k}=2^n$ », la proposition B : « Dans $(1+x)^n$, le coefficient de $x^k$ est $\binom{n}{k}$. » et la proposition C : « $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^kb^{n-k}$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(2x-3)^5$, le terme de rang $k$ est $\binom{5}{k}(2x)^{5-k}(-3)^k$. Pour $x^2$, il faut $5-k=2$, donc $k=3$.

**Étape 2 — Calculer le coefficient.**
On obtient $\binom{5}{3}\times 2^2\times(-3)^3=10\times 4\times(-27)=-1080$.

**Étape 3 — Éliminer les autres valeurs.**
La valeur $1080$ oublie le signe, $-270$ utilise $2$ au lieu de $2^2$ et $720$ ne correspond pas au calcul. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $-1080$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(x^2+\frac{2}{x})^5$, le terme de rang $k$ est $\binom{5}{k}(x^2)^{5-k}\left(\frac{2}{x}\right)^k=\binom{5}{k}2^k x^{10-3k}$.

**Étape 2 — Chercher l'exposant $1$.**
On résout $10-3k=1$, soit $k=3$. Les exposants obtenus pour $k=0,1,2,3,4,5$ sont $10,7,4,1,-2,-5$ : seul $k=3$ donne $x^1$.

**Étape 3 — Calculer.**
Le coefficient de $x$ est $\binom{5}{3}\times 2^3=10\times 8=80$. Le terme correspondant du développement est donc $80x$.

> **Conclusion.** Le coefficient de $x$ est $\boxed{80}$.`,
    r`**Étape 1 — Reconnaître la formule du binôme.**
Pour $a=1$ et $b=-2$, la formule donne $\sum_{k=0}^{n}\binom{n}{k}(-1)^k 2^k=\sum_{k=0}^{n}\binom{n}{k}1^{n-k}(-2)^k=(1-2)^n$.

**Étape 2 — Simplifier.**
On obtient $(1-2)^n=(-1)^n$.

**Étape 3 — Conclure.**
L'égalité est valable pour tout entier $n\ge 1$, le résultat dépendant de la parité de $n$. Pour $n=3$, on vérifie terme à terme : $1-3\times 2+3\times 4-8=1-6+12-8=-1=(-1)^3$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer chaque binôme.**
Dans $(1+x)^6$, le coefficient de $x^4$ est $\binom{6}{4}=15$. Dans $(1-x)^6$, le terme en $x^4$ est $\binom{6}{4}(-1)^4x^4=15x^4$.

**Étape 2 — Additionner.**
Le coefficient de $x^4$ dans la somme est donc $15+15=30$.

**Étape 3 — Vérifier la logique.**
Plus généralement, dans $(1+x)^n+(1-x)^n$, les termes de degré impair s'annulent et ceux de degré pair doublent : $2\binom{n}{4}$ pour $n=6$ donne bien $30$.

> **Conclusion.** Le coefficient de $x^4$ est $\boxed{30}$.`,
    r`**Étape 1 — Écrire le terme général.**
Dans $(x+\frac{1}{x})^8$, le terme de rang $k$ est $\binom{8}{k}x^{8-k}x^{-k}=\binom{8}{k}x^{8-2k}$.

**Étape 2 — Chercher l'exposant $2$.**
On résout $8-2k=2$, soit $k=3$.

**Étape 3 — Calculer.**
Le coefficient de $x^2$ est $\binom{8}{3}=56$.

**Étape 4 — Éliminer les autres valeurs.**
La valeur $70$ est $\binom{8}{4}$, qui donne le terme constant, $28$ est $\binom{8}{2}$ et $8$ est $\binom{8}{1}$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $56$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : avec $a=1$ et $b=3$, $\sum_{k=0}^{n}\binom{n}{k}3^k=(1+3)^n=4^n$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : avec $a=1$ et $b=2$, la somme vaut $(1+2)^n=3^n$. Vraie.
C : avec $a=1$ et $b=-1$, la somme vaut $(1-1)^n=0$ pour $n\ge 1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la somme vaut $3^n$ et non $2^{n+1}$ ; pour $n=2$, $1+4+4=9\ne 8$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom{n}{k}3^k=4^n$ », la proposition B : « $\sum_{k=0}^{n}\binom{n}{k}2^k=3^n$ » et la proposition C : « $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ ».`,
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
  "1re-variables-aleatoires-p10-s6": [
    r`**Étape 1 — Rappeler l'inégalité de Markov.**
Si $X$ prend des valeurs positives ou nulles et si $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Appliquer avec $E(X)=6$ et $a=10$.**
On obtient
$$P(X\ge 10)\le\frac{6}{10}=0,6.$$

**Étape 3 — Interpréter.**
La borne $0,6$ est bien comprise entre $0$ et $1$. Elle est valable pour toute loi de $X$ vérifiant les hypothèses, mais elle n'est pas nécessairement atteinte : la probabilité exacte peut être plus petite.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Énoncer les hypothèses.**
L'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ suppose que $X$ prend uniquement des valeurs positives ou nulles, et $a>0$.

**Étape 2 — Donner un contre-exemple.**
Soit $X$ qui prend les valeurs $1$ et $-100$ avec la probabilité $\frac12$ chacune. Alors $E(X)=\frac{1-100}{2}=-49,5$ et $P(X\ge 1)=\frac12$.

**Étape 3 — Vérifier que l'inégalité échoue.**
On aurait $\frac12\le -49,5$, ce qui est faux. L'affirmation est donc fausse : sans positivité, l'inégalité ne s'applique pas.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=20>0$, on a $P(X\ge 20)\le\frac{E(X)}{20}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{20}=\frac{12}{20}=0,6.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,4$ est $1-0,6$, $0,8$ ne correspond pas au quotient et $1$ est la borne triviale. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,6$ ».`,
    r`**Étape 1 — Écrire l'inégalité de Markov.**
Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Calculer avec $E(X)=5$ et $a=25$.**
On obtient
$$P(X\ge 25)\le\frac{5}{25}=0,2.$$

**Étape 3 — Interpréter.**
La borne $0,2$ est plus petite que $1$, donc elle est informative. Elle est cohérente avec la positivité : une variable positive d'espérance $5$ ne peut pas dépasser $25$ souvent.

> **Conclusion.** Le majorant vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.**
Pour toute variable $X$ à valeurs positives ou nulles et tout réel $a>0$, on a $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Identifier la quantité demandée.**
Le majorant de $P(X\ge a)$ est donc $\frac{E(X)}{a}$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne l'inverse $\frac{a}{E(X)}$, la proposition B donne le produit $E(X)\times a$ et la proposition D donne $1-\frac{E(X)}{a}$, qui est une autre quantité. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{E(X)}{a}$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=30>0$, on a $P(X\ge 30)\le\frac{E(X)}{30}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{30}=\frac{21}{30}=\frac{7}{10}=0,7.$$

**Étape 3 — Vérifier.**
La valeur $0,7$ est comprise entre $0$ et $1$, donc la borne est exploitable telle quelle. On peut aussi l'écrire $P(X\ge 30)\le 70\%$. La borne est d'autant plus petite que $a$ est grand : ici $\frac{21}{30}=0,7$ alors que pour $a=42$ on obtiendrait $0,5$.

> **Conclusion.** Le majorant vaut $\boxed{0.7}$.`,
    r`**Étape 1 — Appliquer Markov avec $E(X)=0$.**
Pour tout $a>0$, l'inégalité de Markov donne $P(X\ge a)\le\frac{E(X)}{a}=\frac{0}{a}=0$.

**Étape 2 — Conclure par positivité.**
Une probabilité étant positive ou nulle, on a $P(X\ge a)=0$.

**Étape 3 — Interpréter.**
Si $X\ge 0$ et $E(X)=0$, la masse de probabilité est concentrée en $0$ : la variable $X$ est nulle presque sûrement. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition sur le majorant.**
On veut $\frac{E(X)}{a}\le 0,25$, c'est-à-dire $\frac{15}{a}\le 0,25$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a>0$, on peut multiplier par $a$ : $15\le 0,25\,a$, soit $a\ge\frac{15}{0,25}=60$.

**Étape 3 — Conclure.**
La plus petite valeur possible est donc $a=60$. Pour $a=60$, le majorant vaut $\frac{15}{60}=0,25$, ce qui convient.

> **Conclusion.** La plus petite valeur est $a=\boxed{60}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'inégalité de Markov s'applique aux variables $X\ge 0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. Vraie.
C : avec $E(X)=10$ et $a=5$, le majorant vaut $\frac{10}{5}=2>1$, ce qui est plus faible que $P(X\ge a)\le 1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : sans positivité, l'inégalité est fausse, comme le montre une variable prenant $1$ et $-100$ avec la probabilité $\frac12$ chacune. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov s'applique aux variables qui prennent des valeurs positives ou nulles. », la proposition B : « Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. » et la proposition C : « Le majorant $\frac{E(X)}{a}$ peut dépasser $1$, auquel cas il n'apporte rien par rapport à l'inégalité triviale $P(X\ge a)\le 1$. ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=5>0$, on a $P(X\ge 5)\le\frac{E(X)}{5}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{5}=\frac{4}{5}=0,8.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,2$ est $1-0,8$, $0,5$ correspondrait à $E(X)=2,5$ et $1,25$ est l'inverse $\frac{a}{E(X)}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,8$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$X$ est le nombre de défauts, donc $X$ prend des valeurs positives ou nulles, et $E(X)=12$.

**Étape 2 — Appliquer l'inégalité de Markov.**
Pour $a=20>0$,
$$P(X\ge 20)\le\frac{E(X)}{20}=\frac{12}{20}=0,6.$$

**Étape 3 — Interpréter.**
La probabilité que l'usine produise au moins $20$ défauts en un jour est majorée par $0,6$, sans aucune information sur la loi de $X$.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Si $X$ suit la loi binomiale de paramètres $n$ et $p$, alors $X$ prend les valeurs $0,1,\ldots,n$, donc $X\ge 0$, et $E(X)=np$.

**Étape 2 — Appliquer Markov.**
Pour tout $a>0$, l'inégalité de Markov donne
$$P(X\ge a)\le\frac{E(X)}{a}=\frac{np}{a}.$$

**Étape 3 — Conclure.**
L'inégalité annoncée est donc vraie pour toute loi binomiale et tout $a>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition sur le majorant.**
On veut $\frac{E(X)}{a}\le 0,05$, c'est-à-dire $\frac{10}{a}\le 0,05$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a>0$, on obtient $10\le 0,05\,a$, soit $a\ge\frac{10}{0,05}=200$.

**Étape 3 — Conclure.**
La plus petite valeur est $a=200$. Pour $a=200$, le majorant vaut $\frac{10}{200}=0,05$, ce qui garantit $P(X\ge 200)\le 0,05$.

> **Conclusion.** La plus petite valeur est $a=\boxed{200}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est l'inégalité de Markov elle-même, pour $X\ge 0$ et $a>0$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $P(X\ge 200)\le\frac{50}{200}=0,25$. Vraie.
D : $P(X\ge 8)\le\frac{4}{8}=0,5$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la variable $X-E(X)$ n'est pas positive ou nulle, car elle prend des valeurs négatives. Prenons $X$ qui vaut $0$ et $10$ avec la probabilité $\frac12$ : $E(X)=5$ et $P(X-E(X)\ge 1)=\frac12$, alors que $\frac{E(X-E(X))}{1}=0$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$. », la proposition B : « Si $X\ge 0$ et $E(X)=50$, alors $P(X\ge 200)\le 0,25$. » et la proposition D : « Si $X\ge 0$ et $E(X)=4$, alors $P(X\ge 8)\le 0,5$. ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=50>0$, on a
$$P(X\ge 50)\le\frac{E(X)}{50}=\frac{30}{50}=0,6.$$

**Étape 2 — Analyser les autres propositions.**
La proposition B inverse le sens de l'inégalité, la proposition C donne $1-0,6=0,4$, qui n'est pas fourni par Markov, et la proposition D affirme une égalité que rien ne justifie.

**Étape 3 — Conclure.**
Seule l'inégalité $P(X\ge 50)\le 0,6$ est garantie. La proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $P(X\ge 50)\le 0,6$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=0\times 0,6+2\times 0,3+10\times 0,1=0+0,6+1=1,6.$$

**Étape 2 — Appliquer Markov.**
Comme $X\ge 0$ et $a=10$,
$$P(X\ge 10)\le\frac{E(X)}{10}=\frac{1,6}{10}=0,16.$$

**Étape 3 — Comparer à la valeur exacte.**
Ici $P(X\ge 10)=P(X=10)=0,1$. On a bien $0,1\le 0,16$ : l'inégalité de Markov est vérifiée, mais elle n'est pas une égalité.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.16}$.`,
    r`**Étape 1 — Rappeler la nature de l'inégalité de Markov.**
L'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ fournit seulement un majorant de $P(X\ge a)$, pas sa valeur exacte.

**Étape 2 — Donner un contre-exemple.**
Soit $X\sim\mathcal{B}(100\,;\,0,5)$. Alors $E(X)=50$ et Markov donne $P(X\ge 80)\le\frac{50}{80}=0,625$, alors que la valeur exacte de $P(X\ge 80)$ est de l'ordre de $10^{-9}$.

**Étape 3 — Conclure.**
La borne est donc très grossière et n'est pas égale à la probabilité : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition.**
On veut que l'inégalité de Markov garantisse $P(X\ge a)\le 0,05$, ce qui est acquis dès que $\frac{E(X)}{a}\le 0,05$.

**Étape 2 — Résoudre.**
Avec $E(X)=25$, on a $\frac{25}{a}\le 0,05$, donc, comme $a>0$, $a\ge\frac{25}{0,05}=500$.

**Étape 3 — Conclure.**
La plus petite valeur est $a=500$. Pour cette valeur, le majorant vaut exactement $\frac{25}{500}=0,05$.

> **Conclusion.** La plus petite valeur est $a=\boxed{500}$.`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
Le majorant de Markov de $P(X\ge a)$ est $\frac{E(X)}{a}=\frac{6}{a}$. On veut $\frac{6}{a}\le 0,3$.

**Étape 2 — Résoudre pour $a>0$.**
En multipliant par $a>0$ puis en divisant par $0,3$, on obtient $6\le 0,3\,a$, soit $a\ge\frac{6}{0,3}=20$.

**Étape 3 — Choisir la proposition.**
Les valeurs de $a$ qui conviennent sont donc les réels $a\ge 20$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $a\ge 20$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'inégalité de Markov exige $X\ge 0$, sinon elle est fausse. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. Vraie.
C : pour $X\sim\mathcal{B}(100\,;\,0,5)$, $E(X)=50$, donc $P(X\ge 80)\le\frac{50}{80}=0,625$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $E(X)=8$ et $a=2$, le majorant de Markov vaut $\frac{8}{2}=4$, et non $0,25$ ; l'inégalité $P(X\ge 2)\le 4$ n'apprend rien. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov exige que $X$ prenne des valeurs positives ou nulles. », la proposition B : « Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. » et la proposition C : « Si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors $P(X\ge 80)\le 0,625$. ».`,
  ],
  "1re-variables-aleatoires-p10-s7": [
    r`**Étape 1 — Rappeler l'inégalité de Bienaymé-Tchebychev.**
Pour tout réel $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Appliquer avec $V(X)=4$ et $\delta=4$.**
On obtient
$$P(|X-10|\ge 4)\le\frac{4}{4^2}=\frac{4}{16}=0,25.$$

**Étape 3 — Interpréter.**
La borne $0,25$ est bien comprise entre $0$ et $1$. Elle signifie que la probabilité que $X$ s'écarte de sa moyenne $10$ d'au moins $4$ est majorée par $0,25$.

> **Conclusion.** Le majorant vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour toute variable aléatoire $X$ d'espérance et de variance finies et tout réel $\delta>0$, on a $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Justifier l'absence de condition de signe.**
La démonstration applique l'inégalité de Markov à $Y=(X-E(X))^2$, qui est positive ou nulle. C'est $Y$ qui doit être positive, pas $X$ : la variable $X$ elle-même peut prendre des valeurs négatives.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : contrairement à Markov, Tchebychev ne demande aucune condition de signe sur $X$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité de Bienaymé-Tchebychev.**
Comme $E(X)=50$, $\delta=8>0$ et $V(X)=16$, on a
$$P(|X-50|\ge 8)\le\frac{16}{8^2}=\frac{16}{64}=0,25.$$

**Étape 2 — Éliminer les autres valeurs.**
La valeur $1$ est $16/16$ (on aurait divisé par $\delta$ au lieu de $\delta^2$), $0,5$ ne correspond pas au calcul et $0,0625$ est $16/256$, soit $\frac{V(X)}{\delta^3}$. Seule la proposition C correspond.

**Étape 3 — Conclure.**
Le majorant est $0,25$, comme annoncé par la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0,25$ ».`,
    r`**Étape 1 — Écrire le majorant.**
L'inégalité de Bienaymé-Tchebychev donne $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Calculer avec $V(X)=20$ et $\delta=5$.**
On obtient
$$P(|X|\ge 5)\le\frac{20}{5^2}=\frac{20}{25}=0,8.$$

**Étape 3 — Interpréter.**
La borne $0,8$ est inférieure à $1$, donc l'inégalité est informative : la probabilité que $X$ s'écarte de $0$ d'au moins $5$ est majorée par $0,8$, soit $80\%$.

> **Conclusion.** Le majorant vaut $\boxed{0.8}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Bienaymé-Tchebychev.**
Pour toute variable $X$ d'espérance et de variance finies et tout $\delta>0$,
$$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}.$$

**Étape 2 — Éliminer les autres propositions.**
La proposition A divise par $\delta$ au lieu de $\delta^2$, la proposition C inverse le sens de l'inégalité (elle donnerait une minoration de l'événement rare) et la proposition D porte sur l'événement contraire avec le mauvais sens.

**Étape 3 — Conclure.**
Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$ ».`,
    r`**Étape 1 — Utiliser la forme équivalente de Tchebychev.**
L'événement contraire de $|X-20|\ge 6$ est $|X-20|<6$, donc
$$P(|X-20|<6)\ge 1-\frac{V(X)}{\delta^2}.$$

**Étape 2 — Calculer avec $V(X)=36$ et $\delta=6$.**
On obtient
$$1-\frac{36}{6^2}=1-\frac{36}{36}=0.$$

**Étape 3 — Interpréter.**
La minoration vaut $0$, ce qui est trivial puisque toute probabilité est positive ou nulle. Avec $\delta=12$, on obtiendrait $1-\frac{36}{144}=0,75$, ce qui serait informatif.

> **Conclusion.** La minoration vaut $\boxed{0}$.`,
    r`**Étape 1 — Appliquer l'inégalité de Tchebychev.**
Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Passer à l'événement contraire.**
Les événements $|X-E(X)|\ge\delta$ et $|X-E(X)|<\delta$ sont contraires, donc la probabilité du second vaut $1$ moins celle du premier, d'où
$$P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout réel $\delta>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer Tchebychev.**
Avec $E(X)=10$, $V(X)=5$ et $\delta=5>0$,
$$P(|X-10|\ge 5)\le\frac{5}{5^2}=\frac{5}{25}=0,2.$$

**Étape 2 — Conclure.**
Le majorant vaut $0,2$, soit $20\%$. On peut en déduire aussi
$$P(|X-10|<5)\ge 1-0,2=0,8.$$

**Étape 3 — Vérifier.**
La valeur $0,2$ est bien dans l'intervalle $[0;1]$, et le majorant diminue quand $\delta$ augmente : c'est cohérent avec le fait que l'événement $|X-10|\ge\delta$ devient plus rare.

> **Conclusion.** Le majorant vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le théorème de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies, sans condition de signe. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. Vraie.
C : c'est la forme équivalente obtenue par passage à l'événement contraire. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : c'est Markov, et non Tchebychev, qui exige $X\ge 0$ ; Tchebychev applique Markov à $(X-E(X))^2$, qui est toujours positive. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition C : « Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$. ».`,
    r`**Étape 1 — Calculer l'espérance et la variance de $X$.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $E(X)=100\times 0,5=50$ et $V(X)=100\times 0,5\times 0,5=25$.

**Étape 2 — Appliquer Tchebychev avec $\delta=20$.**
On obtient
$$P(|X-50|\ge 20)\le\frac{25}{20^2}=\frac{25}{400}=0,0625.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $\frac{V(X)}{100}$, $0,5$ ne correspond pas au calcul et $0,125$ est $\frac{25}{200}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,0625$ ».`,
    r`**Étape 1 — Identifier l'événement.**
Comme $X$ est entier, $41\le X\le 59$ équivaut à $|X-50|<10$ (en effet $|X-50|\ge 10$ signifierait $X\le 40$ ou $X\ge 60$).

**Étape 2 — Appliquer la forme équivalente de Tchebychev.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $V(X)=25$ et $\delta=10$, donc
$$P(|X-50|<10)\ge 1-\frac{25}{10^2}=1-\frac{25}{100}=0,75.$$

**Étape 3 — Conclure.**
Ainsi $P(41\le X\le 59)\ge 0,75$. La valeur exacte est proche de $0,943$, donc la minoration est valide mais grossière.

> **Conclusion.** On a $P(41\le X\le 59)\ge\boxed{0.75}$.`,
    r`**Étape 1 — Poser $Y=(X-E(X))^2$.**
La variable $Y$ est positive ou nulle, et son espérance vaut $E(Y)=V(X)$ par la formule de König-Huygens.

**Étape 2 — Appliquer Markov à $Y$.**
Pour $a=\delta^2>0$,
$$P\bigl(Y\ge\delta^2\bigr)\le\frac{E(Y)}{\delta^2}=\frac{V(X)}{\delta^2}.$$

**Étape 3 — Reconnaître l'événement.**
On a $Y\ge\delta^2$ si et seulement si $|X-E(X)|\ge\delta$. On retrouve donc exactement l'inégalité de Bienaymé-Tchebychev. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $\delta$.**
L'événement $38<X<62$ s'écrit $|X-50|<12$, donc $\delta=12$.

**Étape 2 — Appliquer Tchebychev.**
Avec $V(X)=16$ et $\delta=12$,
$$P(38<X<62)=P(|X-50|<12)\ge 1-\frac{16}{12^2}=1-\frac{16}{144}=1-\frac19=\frac89\approx 0,8889.$$

**Étape 3 — Conclure.**
La minoration est $0,8889$ à $10^{-4}$ près. La probabilité d'être à plus de $12$ de la moyenne est majorée par $\frac19$.

> **Conclusion.** On a $P(38<X<62)\ge\boxed{0.8889}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en posant $Y=(X-E(X))^2\ge 0$ et $E(Y)=V(X)$, Markov donne $P(Y\ge\delta^2)\le\frac{V(X)}{\delta^2}$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : c'est l'inégalité de Bienaymé-Tchebychev. Vraie.
D : $\frac{V(X)}{\delta^2}=\frac{100}{10^2}=\frac{100}{100}=1$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la forme correcte est $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$, avec le $1$ et le signe $\ge$. Ici la majoration par $\frac{V(X)}{\delta^2}$ n'a pas de sens. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev s'obtient en appliquant l'inégalité de Markov à $Y=(X-E(X))^2$. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition D : « Si $V(X)=100$ et $\delta=10$, le majorant $\frac{V(X)}{\delta^2}$ vaut $1$. ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(400\,;\,0,5)$, on a $E(X)=200$ et $V(X)=400\times 0,5\times 0,5=100$.

**Étape 2 — Identifier $\delta$ et appliquer Tchebychev.**
L'événement $180<X<220$ s'écrit $|X-200|<20$, donc $\delta=20$ et
$$P(180<X<220)\ge 1-\frac{100}{20^2}=1-\frac{100}{400}=1-0,25=0,75.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est le majorant de l'événement contraire, $0,5$ ne correspond pas au calcul et $0,9375$ correspondrait à $\delta=40$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0,75$ ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(1000\,;\,0,3)$, on a $E(X)=1000\times 0,3=300$ et
$$V(X)=1000\times 0,3\times 0,7=210.$$

**Étape 2 — Appliquer Tchebychev avec $\delta=50$.**
On obtient
$$P(|X-300|<50)\ge 1-\frac{210}{50^2}=1-\frac{210}{2500}=1-0,084=0,916.$$

**Étape 3 — Conclure.**
La minoration vaut $0,916$, c'est-à-dire $91,6\%$ : la probabilité que $X$ soit à moins de $50$ de son espérance $300$ est au moins $0,916$.

> **Conclusion.** On a $P(|X-300|<50)\ge\boxed{0.916}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $E(X)=50$ et $V(X)=100\times 0,25=25$.

**Étape 2 — Identifier $\delta$.**
L'événement $40<X<60$ s'écrit $|X-50|<10$, donc $\delta=10$.

**Étape 3 — Appliquer Tchebychev.**
On obtient
$$P(40<X<60)=P(|X-50|<10)\ge 1-\frac{25}{10^2}=1-0,25=0,75.$$
L'inégalité annoncée est donc vraie ; la valeur exacte de cette probabilité est d'ailleurs très supérieure à $0,75$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer Tchebychev.**
On a $P(|X-10|\ge\delta)\le\frac{V(X)}{\delta^2}=\frac{9}{\delta^2}$. On veut $\frac{9}{\delta^2}\le 0,25$.

**Étape 2 — Résoudre l'inéquation.**
Comme $\delta>0$, on obtient $\delta^2\ge\frac{9}{0,25}=36$, donc $\delta\ge 6$.

**Étape 3 — Conclure.**
La plus petite valeur entière est $\delta=6$. Pour $\delta=6$, le majorant vaut $\frac{9}{36}=0,25$ ; pour $\delta=5$, il vaut $\frac{9}{25}=0,36>0,25$.

> **Conclusion.** La plus petite valeur est $\delta=\boxed{6}$.`,
    r`**Étape 1 — Appliquer Tchebychev.**
On a $P(|X-100|\ge\delta)\le\frac{V(X)}{\delta^2}=\frac{25}{\delta^2}$. On veut $\frac{25}{\delta^2}\le 0,01$.

**Étape 2 — Résoudre.**
Comme $\delta>0$, on obtient $\delta^2\ge\frac{25}{0,01}=2500$, donc $\delta\ge 50$.

**Étape 3 — Choisir la proposition.**
La plus petite valeur est $\delta=50$, déjà proposée en C. Les valeurs $5$ et $25$ donnent des majorants trop grands ($1$ et $0,04$) et $2500$ est la valeur de $\delta^2$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $50$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en posant $Y=(X-E(X))^2\ge 0$, l'inégalité de Markov donne $P(Y\ge\delta^2)\le\frac{V(X)}{\delta^2}$, ce qui est Tchebychev. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est l'inégalité de Bienaymé-Tchebychev. Vraie.
C : $\frac{V(X)}{\delta^2}=\frac{9}{9}=1$, donc Tchebychev donne $P(|X-E(X)|\ge 3)\le 1$, ce qui est déjà vrai pour toute probabilité. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : Tchebychev majore $P(|X-E(X)|\ge\delta)$ et minore $P(|X-E(X)|<\delta)$ ; l'affirmation inverse les rôles. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev est une conséquence de l'inégalité de Markov appliquée à $(X-E(X))^2$. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition C : « Si $V(X)=9$ et $\delta=3$, alors $P(|X-E(X)|\ge 3)\le 1$, ce qui n'apporte aucune information. ».`,
  ],
  "1re-variables-aleatoires-p10-s8": [
    r`**Étape 1 — Écrire $F_n$ et utiliser la linéarité.**
On a $F_n=\frac{X_n}{n}$ et $E(X_n)=np$. Par linéarité de l'espérance, $E(F_n)=\frac{1}{n}E(X_n)$.

**Étape 2 — Calculer.**
On obtient
$$E(F_n)=\frac{1}{n}\times np=p=0,4.$$

**Étape 3 — Interpréter.**
La fréquence $F_n$ est une proportion, et son espérance est la proportion théorique $p$. Le résultat est indépendant de $n$.

> **Conclusion.** On a $E(F_n)=\boxed{0.4}$.`,
    r`**Étape 1 — Calculer $E(F_n)$.**
On a $E(X_n)=np$. Par linéarité,
$$E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p.$$

**Étape 2 — Vérifier le raisonnement.**
Ce calcul est valable pour tout entier $n\ge 1$ et tout $p\in[0;1]$, et ne demande aucune indépendance supplémentaire puisque la linéarité de l'espérance est toujours vraie.

**Étape 3 — Conclure.**
L'égalité $E(F_n)=p$ est donc vraie. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $V(F_n)$.**
Pour $F_n=\frac{X_n}{n}$ et $X_n\sim\mathcal{B}(n\,;\,p)$, on a $V(X_n)=np(1-p)$ et $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Appliquer avec $p=0,5$ et $n=100$.**
On obtient
$$V(F_n)=\frac{0,5\times 0,5}{100}=\frac{0,25}{100}=0,0025.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $p(1-p)$, $0,025$ est $\frac{p(1-p)}{10}$ et $25$ est $V(X_n)$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,0025$ ».`,
    r`**Étape 1 — Rappeler la formule de la variance de $F_n$.**
Si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $V(F_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Calculer avec $p=0,3$ et $n=50$.**
On a $p(1-p)=0,3\times 0,7=0,21$, donc
$$V(F_n)=\frac{0,21}{50}=0,0042.$$

**Étape 3 — Contrôler.**
La variance de $F_n$ est positive et diminue quand $n$ augmente : $V(X_n)=np(1-p)=10,5$ et $V(F_n)=\frac{10,5}{50^2}=\frac{10,5}{2500}=0,0042$.

> **Conclusion.** On a $V(F_n)=\boxed{0.0042}$.`,
    r`**Étape 1 — Écrire la variance de $X_n$.**
Pour $X_n\sim\mathcal{B}(n\,;\,p)$, on a $V(X_n)=np(1-p)$.

**Étape 2 — Utiliser $V(aX)=a^2V(X)$ avec $a=\frac{1}{n}$.**
On obtient
$$V(F_n)=V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie un facteur $n$, la proposition B est $V(X_n)$ et la proposition D remplace $1-p$ par $p$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Écrire l'inégalité de Tchebychev pour $F_n$.**
Comme $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$, on a
$$P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Remplacer par les valeurs.**
Avec $p=0,5$, $n=200$ et $\varepsilon=0,1$,
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{200\times 0,01}=\frac{0,25}{2}=0,125.$$

**Étape 3 — Conclure.**
Le majorant vaut $0,125$, donc $P(|F_{200}-0,5|\ge 0,1)\le 0,125$.

> **Conclusion.** Le majorant vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Analyser l'expression.**
Pour $p\in[0;1]$ et $\varepsilon>0$ fixés, le numérateur $p(1-p)$ et le dénominateur $\varepsilon^2$ sont des constantes, et le seul terme qui dépend de $n$ est $\frac{1}{n}$.

**Étape 2 — Passer à la limite.**
Or $\lim_{n\to+\infty}\frac{1}{n}=0$, donc
$$\lim_{n\to+\infty}\frac{p(1-p)}{n\varepsilon^2}=\frac{p(1-p)}{\varepsilon^2}\times 0=0.$$

**Étape 3 — Conclure.**
La quantité tend bien vers $0$ quand $n$ tend vers $+\infty$ : c'est ce qui donne la loi faible des grands nombres. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le majorant.**
Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal{B}(n\,;\,p)$, l'inégalité de Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Calculer avec $p=0,2$, $n=500$ et $\varepsilon=0,05$.**
On a $p(1-p)=0,16$ et $\varepsilon^2=0,0025$, donc
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,16}{500\times 0,0025}=\frac{0,16}{1,25}=0,128.$$

**Étape 3 — Conclure.**
Le majorant vaut $0,128$. On peut aussi écrire $P(|F_{500}-0,2|\ge 0,05)\le 0,128$.

> **Conclusion.** Le majorant vaut $\boxed{0.128}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{np}{n}=p$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : par Tchebychev, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$, qui tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.
D : $V(F_n)=\frac{p(1-p)}{n}$ tend vers $0$ et non vers $p(1-p)$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$ pour tout $n\ge 1$. », la proposition B : « $V(F_n)=\frac{p(1-p)}{n}$ pour tout $n\ge 1$. » et la proposition C : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Écrire l'inégalité de Tchebychev.**
On a $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $p=0,5$, $n=400$ et $\varepsilon=0,1$,
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{400\times 0,01}=\frac{0,25}{4}=0,0625.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $p(1-p)$, $0,1$ est $\varepsilon$ et $0,025$ correspondrait à $n=1000$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,0625$ ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,05$. Avec $p=0,5$ et $\varepsilon=0,1$, cela donne
$$\frac{0,25}{n\times 0,01}\le 0,05, \quad \text{soit} \quad \frac{25}{n}\le 0,05.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $25\le 0,05\,n$, soit $n\ge\frac{25}{0,05}=500$.

**Étape 3 — Conclure.**
La plus petite valeur entière est $n=500$. Pour $n=500$, le majorant vaut exactement $\frac{0,25}{500\times 0,01}=0,05$.

> **Conclusion.** La plus petite valeur est $n=\boxed{500}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance de $F_n$.**
Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal{B}(n\,;\,p)$, on a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Appliquer Tchebychev.**
Pour tout $\varepsilon>0$,
$$P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 3 — Conclure.**
L'inégalité annoncée est donc vraie pour tout $\varepsilon>0$ et tout $n\ge 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,01$. Avec $p=0,4$ et $\varepsilon=0,05$, on a $p(1-p)=0,24$ et $\varepsilon^2=0,0025$, donc
$$\frac{0,24}{0,0025\,n}\le 0,01, \quad \text{soit} \quad \frac{96}{n}\le 0,01.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $96\le 0,01\,n$, soit $n\ge\frac{96}{0,01}=9600$.

**Étape 3 — Conclure.**
La plus petite valeur est $n=9600$. Pour cette valeur, le majorant vaut $\frac{0,24}{9600\times 0,0025}=\frac{0,24}{24}=0,01$.

> **Conclusion.** La plus petite valeur est $n=\boxed{9600}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est l'inégalité de Bienaymé-Tchebychev appliquée à $F_n$, d'espérance $p$ et de variance $\frac{p(1-p)}{n}$. Vraie.
C : $\frac{p(1-p)}{n}$ tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la loi faible des grands nombres est une convergence en probabilité : elle affirme que $P(|F_n-p|\ge\varepsilon)$ tend vers $0$, et non que $F_n$ est exactement égale à $p$ pour $n$ assez grand. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(F_n)=\frac{p(1-p)}{n}$ », la proposition B : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$. » et la proposition C : « $V(F_n)$ tend vers $0$ quand $n$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,05$. Avec $p=0,5$ et $\varepsilon=0,02$, on a $p(1-p)=0,25$ et $\varepsilon^2=0,0004$, donc
$$\frac{0,25}{0,0004\,n}\le 0,05, \quad \text{soit} \quad \frac{625}{n}\le 0,05.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $625\le 0,05\,n$, soit $n\ge\frac{625}{0,05}=12500$.

**Étape 3 — Choisir la proposition.**
La plus petite valeur est $n=12500$, proposée en A. Les valeurs $1250$ et $625$ sont trop petites et $25000$ donne un majorant plus petit que nécessaire. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $12500$ ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,01$. Avec $p=0,3$ et $\varepsilon=0,1$, on a $p(1-p)=0,21$ et $\varepsilon^2=0,01$, donc
$$\frac{0,21}{0,01\,n}\le 0,01, \quad \text{soit} \quad \frac{21}{n}\le 0,01.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $21\le 0,01\,n$, soit $n\ge\frac{21}{0,01}=2100$.

**Étape 3 — Conclure.**
La plus petite valeur est $n=2100$. Pour cette valeur, le majorant vaut $\frac{0,21}{2100\times 0,01}=\frac{0,21}{21}=0,01$.

> **Conclusion.** La plus petite valeur est $n=\boxed{2100}$.`,
    r`**Étape 1 — Rappeler l'inégalité de Tchebychev pour $F_n$.**
Pour $F_n=\frac{X_n}{n}$, on a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$, donc pour tout $\varepsilon>0$,
$$P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Passer à la limite.**
Pour $\varepsilon>0$ fixé, le membre de droite tend vers $0$ quand $n$ tend vers $+\infty$. La probabilité que la fréquence $F_n$ s'écarte de $p$ de plus de $\varepsilon$ devient donc arbitrairement petite.

**Étape 3 — Conclure.**
C'est exactement l'idée de stabilisation des fréquences autour de $p$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $V(F_n)$.**
Pour $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, on a
$$V(F_n)=\frac{p(1-p)}{n}.$$

**Étape 2 — Multiplier par $n$.**
On obtient $n\,V(F_n)=p(1-p)$, quantité indépendante de $n$.

**Étape 3 — Calculer la limite.**
Avec $p=0,4$, $p(1-p)=0,4\times 0,6=0,24$. La suite $n\,V(F_n)$ est donc constante égale à $0,24$, et sa limite vaut $0,24$.

> **Conclusion.** On a $\lim_{n\to+\infty}n\,V(F_n)=\boxed{0.24}$.`,
    r`**Étape 1 — Calculer le majorant.**
Pour $p=0,5$, $n=10000$ et $\varepsilon=0,02$, on a
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{10000\times 0,0004}=\frac{0,25}{4}=0,0625.$$

**Étape 2 — Écrire l'inégalité de Tchebychev.**
On obtient donc
$$P(|F_n-0,5|\ge 0,02)\le 0,0625.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A inverse le sens, la proposition B porte sur l'événement contraire avec le mauvais sens et la proposition D donne $1-0,0625=0,9375$, qui est la minoration de l'événement contraire. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $P(|F_n-0,5|\ge 0,02)\le 0,0625$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $\varepsilon>0$ fixé, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$, qui tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : c'est le raisonnement de la loi faible des grands nombres : Tchebychev appliqué à $F_n$ donne la majoration, puis la limite. Vraie.
D : $E(F_n)=\frac{E(X_n)}{n}=\frac{np}{n}=p$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : pour $p=0,5$, $\varepsilon=0,1$ et $n=2500$, le majorant vaut $\frac{0,25}{2500\times 0,01}=\frac{0,25}{25}=0,01$, et non $0,001$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$. », la proposition B : « Cette convergence s'obtient en appliquant l'inégalité de Bienaymé-Tchebychev à $F_n$. » et la proposition D : « $E(F_n)=p$ pour tout $n\ge 1$. ».`,
  ],
  "1re-variables-aleatoires-p11-s0": [
    r`**Étape 1 — Rappeler la condition de somme.** Dans la loi d'une variable aléatoire $X$, la somme des probabilités de toutes les valeurs prises par $X$ vaut $1$.

**Étape 2 — Isoler $p$.** Ici $X$ prend trois valeurs, donc $P(X=1)+P(X=3)+P(X=5)=1$, soit $0{,}2+0{,}5+p=1$. On obtient $p=1-0{,}7=0{,}3$. Cette valeur est bien comprise entre $0$ et $1$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100p=100\times 0{,}3=30$.

> **Conclusion.** La valeur cherchée est $\boxed{30}$.`,
    r`**Étape 1 — Rappeler la définition d'une loi.** Pour que les nombres $p_i$ forment la loi d'une variable aléatoire $X$ prenant les valeurs $x_1,\ldots,x_m$, il faut que chaque $p_i$ soit une probabilité et que la somme de toutes les probabilités vaille $1$.

**Étape 2 — Traduire ces conditions.** On doit avoir $0\le p_i\le 1$ pour tout $i$ et $\sum_{i=1}^m p_i=1$. C'est exactement la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A donne une somme nulle, la proposition B omet la condition $0\le p_i\le 1$ et autoriserait des probabilités négatives, et la proposition D n'est vraie que pour une loi uniforme.

> **Conclusion.** La bonne réponse est la proposition C : « $\sum_{i=1}^m p_i=1$ et $0\le p_i\le 1$ pour tout $i$ ».`,
    r`**Étape 1 — Interpréter les $p_i$.** Les nombres $p_i=P(X=x_i)$ sont les probabilités des événements élémentaires « $X$ prend la valeur $x_i$ ». Chacun est donc compris entre $0$ et $1$.

**Étape 2 — Utiliser la partition de l'univers.** Les événements $X=x_1,\ldots,X=x_m$ sont incompatibles et leur réunion est l'univers entier. La somme de leurs probabilités vaut donc $1$ : $\sum_{i=1}^m p_i=1$.

**Étape 3 — Conclure.** Les deux conditions annoncées sont vérifiées pour toute loi de variable aléatoire. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : les probabilités $p_i$ d'une loi vérifient $0\le p_i\le 1$ et $\sum_{i=1}^m p_i=1$.`,
    r`**Étape 1 — Valider A.** Donner la loi de $X$, c'est bien présenter un tableau avec, sur une ligne, les valeurs $x_i$ et, sur l'autre, les probabilités $p_i$ correspondantes. A est vraie.

**Étape 2 — Valider B et C.** Chaque $p_i$ est une probabilité, donc $0\le p_i\le 1$ : B est vraie. Les événements $X=x_i$ sont incompatibles et couvrent tous les cas possibles, donc la somme des $p_i$ vaut $1$ : C est vraie.

**Étape 3 — Réfuter D.** Une probabilité ne peut jamais dépasser $1$. La valeur $1{,}2$ est donc impossible : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Donner la loi de $X$, c'est donner le tableau des valeurs $x_i$ et des probabilités $p_i=P(X=x_i)$. », la proposition B : « Les probabilités $p_i$ vérifient $0\le p_i\le 1$. » et la proposition C : « La somme des probabilités $p_i$ vaut $1$. ».`,
    r`**Étape 1 — Écrire la somme des probabilités.** La loi de $X$ prend trois valeurs, donc $P(X=-1)+P(X=0)+P(X=2)=1$.

**Étape 2 — Remplacer et calculer $p$.** On obtient $0{,}15+0{,}45+p=1$, soit $0{,}6+p=1$, d'où $p=1-0{,}6=0{,}4$. Cette valeur est bien comprise entre $0$ et $1$.

**Étape 3 — Multiplier par 100.** On obtient $100p=100\times 0{,}4=40$. Autrement dit, $P(X=2)=40\%$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Identifier les issues favorables.** L'événement $X\ge 2$ est réalisé lorsque $X=2$ ou $X=3$. Ces deux issues sont incompatibles, donc on additionne leurs probabilités.

**Étape 2 — Additionner.** On lit dans la loi que $P(X=2)=0{,}4$ et $P(X=3)=0{,}1$. Ainsi $P(X\ge 2)=P(X=2)+P(X=3)=0{,}4+0{,}1=0{,}5$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P(X\ge 2)=100\times 0{,}5=50$. On peut vérifier que $P(X<2)=0{,}2+0{,}3=0{,}5$, et que $0{,}5+0{,}5=1$.

> **Conclusion.** La valeur cherchée est $\boxed{50}$.`,
    r`**Étape 1 — Rappeler la règle.** Pour une variable aléatoire $X$ prenant les valeurs $x_1,\ldots,x_m$, les événements $X=x_i$ sont deux à deux incompatibles et forment une partition de l'univers.

**Étape 2 — Additionner les probabilités.** La formule des probabilités totales appliquée à cette partition donne $P(X=x_1)+\cdots+P(X=x_m)=1$, c'est-à-dire $\sum_{i=1}^m p_i=1$.

**Étape 3 — Conclure.** La somme des probabilités d'une loi vaut toujours $1$, elle ne peut pas être différente de $1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : dans la loi d'une variable aléatoire $X$, on a toujours $\sum_{i=1}^m p_i=1$.`,
    r`**Étape 1 — Écrire la condition de somme.** La variable $X$ prend trois valeurs $1$, $2$ et $4$, donc $P(X=1)+P(X=2)+P(X=4)=1$.

**Étape 2 — Isoler $p$.** On remplace les données : $0{,}25+0{,}35+p=1$, soit $0{,}6+p=1$. On obtient $p=1-0{,}6=0{,}4$, qui correspond à la proposition A.

**Étape 3 — Vérifier.** On a bien $0\le 0{,}4\le 1$ et la somme $0{,}25+0{,}35+0{,}4$ vaut $1$. Les valeurs $0{,}6$ et $0{,}35$ proviennent d'erreurs de calcul ou d'une donnée recopiée.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4$ ».`,
    r`**Étape 1 — Valider A.** L'événement $X\ge 0$ correspond aux valeurs $0$, $3$ et $5$. Donc $P(X\ge 0)=0{,}3+0{,}4+0{,}2=0{,}9$ : A est vraie.

**Étape 2 — Valider B et C.** L'événement $X<3$ correspond aux valeurs $-2$ et $0$, donc $P(X<3)=0{,}1+0{,}3=0{,}4$ : B est vraie. L'événement $X=0$ ou $X=3$ a pour probabilité $0{,}3+0{,}4=0{,}7$ : C est vraie.

**Étape 3 — Réfuter D.** La plus grande valeur prise par $X$ est $5$, donc $X>5$ est impossible : $P(X>5)=0$. La valeur $0{,}2$ est en réalité $P(X=5)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(X\ge 0)=0{,}9$. », la proposition B : « $P(X<3)=0{,}4$. » et la proposition C : « $P(X=0\text{ ou }X=3)=0{,}7$. ».`,
    r`**Étape 1 — Écrire la somme des probabilités.** La loi de $X$ comporte quatre valeurs, donc $P(X=-3)+P(X=0)+P(X=2)+P(X=4)=1$.

**Étape 2 — Calculer la somme connue.** On additionne les trois probabilités données : $0{,}12+0{,}28+0{,}35=0{,}75$. Il manque donc $p=1-0{,}75=0{,}25$.

**Étape 3 — Multiplier par 100.** On obtient $100p=100\times 0{,}25=25$. On vérifie que $0{,}75+0{,}25=1$.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Écrire la condition de somme.** Les valeurs prises par $X$ sont $0$, $1$, $2$ et $3$, donc $P(X=0)+P(X=1)+P(X=2)+P(X=3)=1$.

**Étape 2 — Isoler $p$.** On remplace les données : $0{,}1+0{,}2+p+0{,}4=1$, soit $0{,}7+p=1$. On obtient $p=0{,}3$, ce qui correspond à la proposition D.

**Étape 3 — Vérifier.** La valeur $0{,}3$ est bien comprise entre $0$ et $1$ et la somme $0{,}1+0{,}2+0{,}3+0{,}4$ vaut $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}3$ ».`,
    r`**Étape 1 — Définir la loi d'une variable aléatoire.** La loi de $X$ est la description complète de toutes les valeurs que $X$ peut prendre, accompagnées de leurs probabilités.

**Étape 2 — Préciser la forme de cette description.** On présente généralement un tableau à deux lignes : la première contient les valeurs $x_i$, la seconde les probabilités $p_i=P(X=x_i)$. La somme de ces probabilités doit valoir $1$.

**Étape 3 — Conclure.** Donner la loi de $X$, c'est donc bien donner les valeurs $x_i$ et les probabilités $p_i$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : donner la loi de $X$, c'est donner le tableau des valeurs $x_i$ et des probabilités $p_i=P(X=x_i)$.`,
    r`**Étape 1 — Identifier les issues favorables.** L'événement $X\le 1$ est réalisé lorsque $X=-1$, $X=0$ ou $X=1$. Ces issues sont incompatibles.

**Étape 2 — Additionner leurs probabilités.** On obtient $P(X\le 1)=P(X=-1)+P(X=0)+P(X=1)=0{,}05+0{,}15+0{,}25=0{,}45$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P(X\le 1)=100\times 0{,}45=45$. On peut vérifier que $P(X>1)=P(X=2)=0{,}55$ et que $0{,}45+0{,}55=1$.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Valider A.** On additionne les quatre probabilités : $0{,}3+0{,}2+0{,}1+0{,}4=1$. A est vraie.

**Étape 2 — Valider B et C.** L'événement $X\ge 2$ correspond aux valeurs $2$ et $3$, donc $P(X\ge 2)=0{,}1+0{,}4=0{,}5$ : B est vraie. L'événement $X\le 2$ correspond aux valeurs $0$, $1$ et $2$, donc $P(X\le 2)=0{,}3+0{,}2+0{,}1=0{,}6$ : C est vraie.

**Étape 3 — Réfuter D.** L'événement $X=1$ ou $X=2$ a pour probabilité $0{,}2+0{,}1=0{,}3$, et non $0{,}4$. La valeur $0{,}4$ est $P(X=3)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{i} P(X=x_i)=1$. », la proposition B : « $P(X\ge 2)=0{,}5$. » et la proposition C : « $P(X\le 2)=0{,}6$. ».`,
    r`**Étape 1 — Écrire la condition de somme.** La variable $X$ prend les valeurs $1$, $2$ et $3$, donc $P(X=1)+P(X=2)+P(X=3)=1$.

**Étape 2 — Remplacer par les expressions en $p$.** On obtient $p+2p+p=1$, soit $4p=1$. Donc $p=\frac14=0{,}25$.

**Étape 3 — Vérifier et choisir.** Les probabilités sont alors $P(X=1)=0{,}25$, $P(X=2)=0{,}5$ et $P(X=3)=0{,}25$, dont la somme vaut $1$. La valeur $p=0{,}25$ correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}25$ ».`,
    r`**Étape 1 — Repérer les issues favorables.** L'événement $X\ge 1$ est réalisé pour les valeurs $1$ et $4$. Ces deux issues sont incompatibles, donc leurs probabilités s'additionnent.

**Étape 2 — Additionner.** On lit $P(X=1)=0{,}35$ et $P(X=4)=0{,}2$, donc $P(X\ge 1)=0{,}35+0{,}2=0{,}55$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P(X\ge 1)=100\times 0{,}55=55$. On peut vérifier par le contraire : $P(X<1)=P(X=-2)+P(X=0)=0{,}2+0{,}25=0{,}45$, et $1-0{,}45=0{,}55$.

> **Conclusion.** La valeur cherchée est $\boxed{55}$.`,
    r`**Étape 1 — Trouver $p$.** La somme des probabilités vaut $1$, donc $p=1-(0{,}2+0{,}35+0{,}15)=1-0{,}7=0{,}3$.

**Étape 2 — Calculer $P(X\ge 1)$.** L'événement $X\ge 1$ correspond aux valeurs $1$ et $2$, donc $P(X\ge 1)=P(X=1)+P(X=2)=p+0{,}15=0{,}3+0{,}15=0{,}45$.

**Étape 3 — Choisir la proposition.** On peut aussi écrire $P(X\ge 1)=1-P(X<1)=1-(0{,}2+0{,}35)=0{,}45$. Cette valeur correspond à la proposition C. La valeur $p=0{,}3$ n'est que la probabilité de $X=1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}45$ ».`,
    r`**Étape 1 — Rappeler la définition d'une probabilité.** Pour un événement quelconque, la probabilité est un nombre compris entre $0$ et $1$. En particulier, $0\le P(X=2)\le 1$.

**Étape 2 — Examiner la valeur proposée.** Le nombre $-0{,}1$ est négatif. Il ne peut donc pas être la probabilité d'un événement, quelle que soit la variable aléatoire $X$ considérée.

**Étape 3 — Conclure.** Dans la loi de $X$, toutes les probabilités $p_i=P(X=x_i)$ vérifient $0\le p_i\le 1$ : on ne peut jamais avoir $P(X=2)=-0{,}1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : une probabilité ne peut pas être négative, donc $P(X=2)=-0{,}1$ est impossible.`,
    r`**Étape 1 — Écrire la somme des probabilités.** La loi de $X$ comporte quatre valeurs, donc la somme des quatre probabilités vaut $1$.

**Étape 2 — Calculer la somme connue.** On additionne les trois valeurs données : $0{,}07+0{,}13+0{,}44=0{,}20+0{,}44=0{,}64$. Donc $p=1-0{,}64=0{,}36$.

**Étape 3 — Multiplier par 100.** On obtient $100p=100\times 0{,}36=36$. On vérifie que $p$ est compris entre $0$ et $1$ et que $0{,}64+0{,}36=1$.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
    r`**Étape 1 — Identifier les issues favorables.** L'événement $X<3$ est réalisé lorsque $X=-2$ ou $X=1$. Les valeurs $3$ et $5$ ne conviennent pas.

**Étape 2 — Additionner les probabilités.** On lit dans la loi $P(X=-2)=0{,}1$ et $P(X=1)=0{,}35$, donc $P(X<3)=0{,}1+0{,}35=0{,}45$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}45$ correspond à la proposition A. La valeur $0{,}55$ serait $P(X\ge 3)=0{,}3+0{,}25$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}45$ ».`,
  ],
  "1re-variables-aleatoires-p11-s1": [
    r`**Étape 1 — Écrire la définition de l'espérance.** Pour une variable aléatoire $X$ prenant les valeurs $x_i$ avec les probabilités $p_i$, on a $E(X)=\sum_{i} x_i p_i$.

**Étape 2 — Appliquer la formule.** Ici $E(X)=(-2)\times 0{,}2+0\times 0{,}3+3\times 0{,}5=-0{,}4+0+1{,}5=1{,}1$. L'espérance n'est pas forcément une valeur prise par $X$.

**Étape 3 — Multiplier par 10.** On obtient $10\times E(X)=10\times 1{,}1=11$. Les probabilités somment bien à $0{,}2+0{,}3+0{,}5=1$.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
    r`**Étape 1 — Identifier la loi de $X$.** La variable $X$ est constante égale à $c$ : elle prend la seule valeur $c$ avec la probabilité $1$.

**Étape 2 — Calculer l'espérance.** La définition donne $E(X)=c\times 1=c$. On retrouve la propriété $E(c)=c$ pour toute constante $c$.

**Étape 3 — Choisir la proposition.** La valeur de $E(X)$ est $c$, ce qui correspond à la proposition B. Les valeurs $0$, $1$ et $c^2$ ne sont pas l'espérance d'une constante quelconque.

> **Conclusion.** La bonne réponse est la proposition B : « $c$ ».`,
    r`**Étape 1 — Utiliser la linéarité.** Pour tous réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$. Ici $a=1$ et $b=3$.

**Étape 2 — Appliquer la propriété.** On obtient donc $E(X+3)=E(X)+3$. Ajouter la constante $3$ à la variable aléatoire revient à ajouter $3$ à son espérance.

**Étape 3 — Conclure.** Cette égalité est vraie pour toute variable aléatoire $X$ dont l'espérance existe. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toute variable aléatoire $X$, on a $E(X+3)=E(X)+3$.`,
    r`**Étape 1 — Valider A.** La linéarité de l'espérance donne $E(aX+b)=aE(X)+b$ pour tous réels $a$ et $b$ : A est vraie.

**Étape 2 — Valider B et C.** Prendre $a=1$ et $b=4$ dans A donne $E(X+4)=E(X)+4$ : B est vraie. Prendre $a=2$ et $b=0$ donne $E(2X)=2E(X)$ : C est vraie.

**Étape 3 — Réfuter D.** L'espérance d'un carré n'est pas le carré de l'espérance. Si $X$ vaut $-1$ et $1$ avec la probabilité $\frac12$ chacune, alors $E(X)=0$ donc $\bigl(E(X)\bigr)^2=0$, tandis que $E(X^2)=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(aX+b)=aE(X)+b$ », la proposition B : « $E(X+4)=E(X)+4$ » et la proposition C : « $E(2X)=2E(X)$ ».`,
    r`**Étape 1 — Écrire la définition.** L'espérance de $X$ est la somme des produits $x_i p_i$ : $E(X)=\sum_i x_i p_i$.

**Étape 2 — Calculer.** Ici $E(X)=2\times 0{,}5+5\times 0{,}5=1+2{,}5=3{,}5$. Les deux valeurs sont équiprobables, donc l'espérance est leur moyenne.

**Étape 3 — Multiplier par 100.** On obtient $100\times E(X)=100\times 3{,}5=350$. L'espérance est bien comprise entre les valeurs extrêmes $2$ et $5$.

> **Conclusion.** La valeur cherchée est $\boxed{350}$.`,
    r`**Étape 1 — Écrire la formule de l'espérance.** On a $E(X)=\sum_i x_i p_i$ pour les quatre valeurs de la loi.

**Étape 2 — Calculer chaque terme.** Les produits valent $(-1)\times 0{,}1=-0{,}1$, $0\times 0{,}2=0$, $2\times 0{,}4=0{,}8$ et $5\times 0{,}3=1{,}5$.

**Étape 3 — Additionner et multiplier par 10.** Donc $E(X)=-0{,}1+0+0{,}8+1{,}5=2{,}2$, puis $10\times E(X)=22$. L'espérance est bien comprise entre $-1$ et $5$.

> **Conclusion.** La valeur cherchée est $\boxed{22}$.`,
    r`**Étape 1 — Utiliser la linéarité.** Pour tous réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$. Ici $a=3$ et $b=-4$.

**Étape 2 — Remplacer $E(X)$.** On obtient $E(Y)=E(3X-4)=3E(X)-4=3\times 2-4$.

**Étape 3 — Calculer et choisir.** Le résultat est $E(Y)=6-4=2$, ce qui correspond à la proposition D. La valeur $6$ oublierait la constante $-4$, et $10$ correspondrait à $3E(X)+4$.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Écrire l'espérance de l'opposé.** La variable $-X$ prend les valeurs $-x_i$ avec les mêmes probabilités $p_i$ que $X$.

**Étape 2 — Appliquer la définition.** On a $E(-X)=\sum_i (-x_i)p_i=-\sum_i x_i p_i=-E(X)$. Par exemple, si $X$ vaut $2$ avec la probabilité $0{,}5$ et $6$ avec la probabilité $0{,}5$, alors $E(X)=4$ et $E(-X)=-4$.

**Étape 3 — Conclure.** La propriété $E(-X)=-E(X)$ est vraie pour toute variable aléatoire $X$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toute variable aléatoire $X$, on a $E(-X)=-E(X)$.`,
    r`**Étape 1 — Valider A et B.** La propriété $E(aX)=aE(X)$ donne $E(2X)=2E(X)=2\times 4=8$ : A est vraie. La propriété $E(X+b)=E(X)+b$ donne $E(X-5)=4-5=-1$ : B est vraie.

**Étape 2 — Réfuter C.** On a $E(-X)=-E(X)=-4$, et non $4$. C est fausse.

**Étape 3 — Valider D.** La linéarité donne $E(3X+1)=3E(X)+1=3\times 4+1=13$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(2X)=8$ », la proposition B : « $E(X-5)=-1$ » et la proposition D : « $E(3X+1)=13$ ».`,
    r`**Étape 1 — Écrire l'espérance du gain net.** Le gain net prend la valeur $8$ avec la probabilité $p$ et la valeur $-2$ avec la probabilité $1-p$. Donc $E(\text{gain net})=8p-2(1-p)$.

**Étape 2 — Traduire l'équité.** Le jeu est équitable lorsque l'espérance du gain net est nulle : $8p-2+2p=0$, soit $10p=2$.

**Étape 3 — Résoudre et multiplier par 100.** On obtient $p=\frac{2}{10}=0{,}2$, donc $100p=20$. On vérifie : $0{,}2\times 8+0{,}8\times(-2)=1{,}6-1{,}6=0$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.** Pour tous nombres réels $a$ et $b$, on a $E(aX+b)=aE(X)+b$. Ici $a=3$ et l'inconnue est la constante $b$.

**Étape 2 — Remplacer les données.** On sait que $E(X)=2$, donc $E(3X+b)=3\times 2+b=6+b$. L'énoncé impose que cette espérance vaille $10$, ce qui donne l'équation $6+b=10$.

**Étape 3 — Résoudre et vérifier.** On obtient $b=10-6=4$. La vérification est immédiate : $E(3X+4)=3E(X)+4=6+4=10$, ce qui correspond bien à l'énoncé.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la définition.** Le gain net est la différence entre le gain brut et la mise. Un jeu est équitable lorsque l'espérance du gain net est égale à $0$.

**Étape 2 — Interpréter l'énoncé.** L'énoncé suppose précisément $E(\text{gain net})=0$. Cette égalité signifie que, sur un grand nombre de parties, le joueur ne gagne ni ne perd en moyenne.

**Étape 3 — Conclure.** La condition $E(\text{gain net})=0$ caractérise bien un jeu équitable. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : un jeu est équitable lorsque l'espérance du gain net est égale à $0$.`,
    r`**Étape 1 — Valider A et B.** La propriété $E(X+b)=E(X)+b$ donne $E(X-4)=4-4=0$ : A est vraie. La propriété $E(-X)=-E(X)$ donne $E(-X)=-4$ : B est vraie.

**Étape 2 — Valider C.** La linéarité donne $E(2X+1)=2E(X)+1=2\times 4+1=9$ : C est vraie.

**Étape 3 — Réfuter D.** On a seulement $E(X^2)\ge \bigl(E(X)\bigr)^2$. Avec $X$ prenant les valeurs $-2$ et $6$ avec la probabilité $\frac12$ chacune, $E(X)=2$ et $E(X^2)=20\ne 4$. Ici rien ne garantit $E(X^2)=16$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X-4)=0$ », la proposition B : « $E(-X)=-4$ » et la proposition C : « $E(2X+1)=9$ ».`,
    r`**Étape 1 — Définir le gain net.** Le gain net d'un jeu est la somme que le joueur reçoit diminuée de sa mise. C'est cette quantité qui mesure le bénéfice moyen.

**Étape 2 — Énoncer la condition d'équité.** Un jeu est équitable lorsque le joueur n'a ni avantage ni désavantage : l'espérance du gain net vaut $0$.

**Étape 3 — Choisir la proposition.** Cette condition correspond à la proposition C : « $E(\text{gain net})=0$ ». La valeur $1$ ou la condition $E(\text{gain net})>0$ décriraient un autre cas, et le gain brut ne tient pas compte de la mise.

> **Conclusion.** La bonne réponse est la proposition C : « $E(\text{gain net})=0$ ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.** Le gain brut $G$ vaut $0$ ou $20$, donc $E(G)=0\times 0{,}8+20\times 0{,}2=4$.

**Étape 2 — Passer au gain net.** Le gain net est $G-5$. La linéarité de l'espérance donne $E(G-5)=E(G)-5=4-5=-1$.

**Étape 3 — Interpréter.** L'espérance du gain net est négative : en moyenne, le joueur perd $1$ euro par partie. Le jeu est donc défavorable.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Isoler $E(X)$ par la linéarité.** La linéarité de l'espérance donne $E(2X+3)=2E(X)+3$. L'énoncé donne $E(2X+3)=11$, donc $2E(X)+3=11$.

**Étape 2 — Résoudre l'équation.** On retranche $3$ aux deux membres : $2E(X)=8$. On divise ensuite par $2$ : $E(X)=4$. La vérification donne bien $2\times 4+3=11$.

**Étape 3 — Calculer $E(-X+5)$.** Une autre application de la linéarité donne $E(-X+5)=-E(X)+5$. En remplaçant $E(X)$ par $4$, on obtient $-4+5=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Tester la proposition A.** La linéarité donne $E(2X-1)=2E(X)-1=2\times 3-1=5$. La proposition A est vraie.

**Étape 2 — Écarter B et C.** La proposition B donne $6$, qui serait $2E(X)$ sans retrancher $1$. La proposition C affirme $E(X^2)=9$ : c'est faux en général, car $E(X^2)\ne \bigl(E(X)\bigr)^2$ (par exemple si $X$ prend les valeurs $1$ et $5$ avec la probabilité $\frac12$ chacune, $E(X)=3$ mais $E(X^2)=13$).

**Étape 3 — Écarter D.** L'espérance de l'inverse n'est pas l'inverse de l'espérance : avec le même exemple, $\frac{1}{X}$ vaut $1$ ou $0{,}2$, donc $E\left(\frac{1}{X}\right)=0{,}6\ne \frac13$. Seule A est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $E(2X-1)=5$ ».`,
    r`**Étape 1 — Construire un contre-exemple.** L'espérance est une moyenne pondérée : une moyenne nulle n'oblige pas la variable à être nulle partout.

**Étape 2 — Vérifier le contre-exemple.** Soit $X$ la variable qui vaut $-2$ avec la probabilité $0{,}5$ et $2$ avec la probabilité $0{,}5$. Alors $E(X)=(-2)\times 0{,}5+2\times 0{,}5=-1+1=0$.

**Étape 3 — Conclure.** Pourtant $X$ n'est jamais égale à $0$ : elle vaut $-2$ ou $2$. L'affirmation « $E(X)=0$ entraîne $X=0$ avec certitude » est donc fausse.

> **Conclusion.** La réponse est « faux » : une espérance nulle ne signifie pas que la variable aléatoire est nulle avec certitude.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.** On a $E(G)=0\times 0{,}5+5\times 0{,}3+10\times 0{,}2=0+1{,}5+2=3{,}5$.

**Étape 2 — Calculer l'espérance du gain net.** Le gain net est $G-4$, donc $E(G-4)=E(G)-4=3{,}5-4=-0{,}5$.

**Étape 3 — Interpréter et choisir.** L'espérance du gain net est strictement négative : le jeu est défavorable au joueur. Cela correspond à la proposition B. Le jeu ne serait équitable que si $E(G)$ valait $4$.

> **Conclusion.** La bonne réponse est la proposition B : « Le jeu est défavorable au joueur car $E(G-4)=-0{,}5$. ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.** On a $E(X)=(-1)\times 0{,}2+2\times 0{,}5+6\times 0{,}3=-0{,}2+1+1{,}8=2{,}6$.

**Étape 2 — Appliquer la linéarité.** Comme $Y=4X-3$, on obtient $E(Y)=4E(X)-3=4\times 2{,}6-3=10{,}4-3=7{,}4$.

**Étape 3 — Choisir la proposition.** La valeur $7{,}4$ correspond à la proposition D. La valeur $10{,}4$ serait $4E(X)$ sans le $-3$, et $2{,}6$ est $E(X)$.

> **Conclusion.** La bonne réponse est la proposition D : « $7{,}4$ ».`,
  ],
  "1re-variables-aleatoires-p11-s2": [
    r`**Étape 1 — Calculer l'espérance.** Les deux valeurs sont équiprobables, donc $E(X)=1\times 0{,}5+3\times 0{,}5=0{,}5+1{,}5=2$.

**Étape 2 — Appliquer la définition de la variance.** On a $V(X)=\bigl(1-2\bigr)^2\times 0{,}5+\bigl(3-2\bigr)^2\times 0{,}5=1\times 0{,}5+1\times 0{,}5$.

**Étape 3 — Calculer.** On obtient $V(X)=0{,}5+0{,}5=1$. On peut vérifier avec König-Huygens : $E(X^2)=1\times 0{,}5+9\times 0{,}5=5$, donc $V(X)=5-2^2=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.** La variance est la moyenne pondérée des carrés des écarts à l'espérance : $V(X)=\sum_i \bigl(x_i-E(X)\bigr)^2p_i$. C'est la proposition B.

**Étape 2 — Écarter A et C.** La proposition A utilise les écarts sans les élever au carré : la somme $\sum_i \bigl(x_i-E(X)\bigr)p_i$ vaut $0$ et non $V(X)$. La proposition C, $\bigl(E(X)\bigr)^2$, ne fait pas intervenir les valeurs prises par $X$.

**Étape 3 — Écarter D.** La somme $\sum_i x_i^2p_i$ est $E(X^2)$, pas $V(X)$ : il faut retrancher $\bigl(E(X)\bigr)^2$ pour obtenir la variance par la formule de König-Huygens.

> **Conclusion.** La bonne réponse est la proposition B : « $\sum_i \bigl(x_i-E(X)\bigr)^2p_i$ ».`,
    r`**Étape 1 — Examiner les termes de la définition.** Dans $V(X)=\sum_i \bigl(x_i-E(X)\bigr)^2p_i$, chaque carré $\bigl(x_i-E(X)\bigr)^2$ est positif ou nul.

**Étape 2 — Utiliser le signe des probabilités.** Chaque probabilité $p_i$ est positive ou nulle, donc chaque produit $\bigl(x_i-E(X)\bigr)^2p_i$ est positif ou nul.

**Étape 3 — Additionner.** Une somme de nombres positifs ou nuls est positive ou nulle : $V(X)\ge 0$. De plus $V(X)=0$ seulement si tous les produits sont nuls, c'est-à-dire si $X$ est constante. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la variance d'une variable aléatoire est toujours positive ou nulle.`,
    r`**Étape 1 — Valider A et B.** La variance est une somme de termes $\bigl(x_i-E(X)\bigr)^2p_i$ positifs ou nuls, donc $V(X)\ge 0$ : A est vraie. Par définition, l'écart type est la racine carrée de la variance : $\sigma(X)=\sqrt{V(X)}$ : B est vraie.

**Étape 2 — Valider C.** La formule de König-Huygens s'écrit $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$ : C est vraie.

**Étape 3 — Réfuter D.** La proposition D est l'opposé de la formule de König-Huygens. Avec $X$ prenant les valeurs $1$ et $3$ avec la probabilité $\frac12$ chacune, $E(X)=2$, $E(X^2)=5$ et $V(X)=1$, alors que $\bigl(E(X)\bigr)^2-E(X^2)=4-5=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(X)\ge 0$ », la proposition B : « $\sigma(X)=\sqrt{V(X)}$ » et la proposition C : « $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$ ».`,
    r`**Étape 1 — Calculer l'espérance.** La loi est symétrique autour de $0$, donc $E(X)=(-2)\times 0{,}25+0\times 0{,}5+2\times 0{,}25=-0{,}5+0+0{,}5=0$.

**Étape 2 — Appliquer la définition.** On a $V(X)=\bigl(-2-0\bigr)^2\times 0{,}25+\bigl(0-0\bigr)^2\times 0{,}5+\bigl(2-0\bigr)^2\times 0{,}25$.

**Étape 3 — Calculer.** Chaque valeur non nulle de $X$ est à une distance $2$ de la moyenne, donc $V(X)=4\times 0{,}25+0+4\times 0{,}25=1+1=2$. On vérifie avec $E(X^2)=4\times 0{,}25+4\times 0{,}25=2$ et $V(X)=2-0^2=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'espérance.** On a $E(X)=0\times 0{,}2+1\times 0{,}3+2\times 0{,}5=0+0{,}3+1=1{,}3$.

**Étape 2 — Calculer $E(X^2)$.** On obtient $E(X^2)=0^2\times 0{,}2+1^2\times 0{,}3+2^2\times 0{,}5=0+0{,}3+2=2{,}3$.

**Étape 3 — Appliquer König-Huygens.** La variance vaut $V(X)=E(X^2)-\bigl(E(X)\bigr)^2=2{,}3-1{,}3^2=2{,}3-1{,}69=0{,}61$. On en déduit $100\times V(X)=100\times 0{,}61=61$.

> **Conclusion.** La valeur cherchée est $\boxed{61}$.`,
    r`**Étape 1 — Écrire la formule de transformation.** Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. Ici $a=2$ et $b=3$.

**Étape 2 — Calculer.** On obtient $V(Y)=V(2X+3)=2^2\times V(X)=4\times 5=20$. La constante $3$ ne joue aucun rôle dans la variance.

**Étape 3 — Choisir la proposition.** La valeur $20$ correspond à la proposition C. La valeur $10$ oublierait le carré de $2$, et $13$ appliquerait la formule de l'espérance au lieu de celle de la variance.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Utiliser la transformation affine.** La variable $-X$ s'écrit $aX+b$ avec $a=-1$ et $b=0$. Or $V(aX+b)=a^2V(X)$.

**Étape 2 — Calculer.** On obtient $V(-X)=(-1)^2V(X)=1\times V(X)=V(X)$. Multiplier toutes les valeurs par $-1$ ne change pas les écarts à l'espérance au signe près, donc pas leurs carrés.

**Étape 3 — Conclure.** L'égalité $V(-X)=V(X)$ est vraie pour toute variable aléatoire $X$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toute variable aléatoire $X$, on a $V(-X)=V(X)$.`,
    r`**Étape 1 — Valider A.** La formule $V(aX)=a^2V(X)$ avec $a=2$ donne $V(2X)=4\times 9=36$ : A est vraie.

**Étape 2 — Valider B et D.** Par définition, $\sigma(X)=\sqrt{V(X)}=\sqrt{9}=3$ : B est vraie. Comme $V(-X)=V(X)=9$, on a $\sigma(-X)=\sqrt{9}=3$ : D est vraie.

**Étape 3 — Réfuter C.** Ajouter une constante ne modifie pas la variance : $V(X+5)=V(X)=9$, et non $14$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(2X)=36$ », la proposition B : « $\sigma(X)=3$ » et la proposition D : « $\sigma(-X)=3$ ».`,
    r`**Étape 1 — Calculer l'espérance.** On a $E(X)=1\times 0{,}1+2\times 0{,}4+5\times 0{,}5=0{,}1+0{,}8+2{,}5=3{,}4$.

**Étape 2 — Calculer $E(X^2)$.** On obtient $E(X^2)=1^2\times 0{,}1+2^2\times 0{,}4+5^2\times 0{,}5=0{,}1+1{,}6+12{,}5=14{,}2$.

**Étape 3 — Appliquer König-Huygens.** La variance vaut $V(X)=14{,}2-3{,}4^2=14{,}2-11{,}56=2{,}64$. On en déduit $100\times V(X)=100\times 2{,}64=264$.

> **Conclusion.** La valeur cherchée est $\boxed{264}$.`,
    r`**Étape 1 — Rappeler la caractérisation.** La variance mesure la dispersion autour de l'espérance : $V(X)=\sum_i \bigl(x_i-E(X)\bigr)^2p_i$.

**Étape 2 — Analyser le cas $V(X)=0$.** Une somme de termes positifs ou nuls est nulle si et seulement si chaque terme est nul. Comme les $p_i$ sont non nuls pour les valeurs effectivement prises, cela impose $x_i=E(X)$ pour tout $i$.

**Étape 3 — Conclure et choisir.** La variable $X$ prend donc une seule valeur, égale à $E(X)$ : elle est constante. Réciproquement, une variable constante a une variance nulle. Cela correspond à la proposition D. Les propositions A, B et C ne caractérisent pas $V(X)=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $X$ est constante ».`,
    r`**Étape 1 — Calculer l'espérance.** La variable $X$ vaut toujours $7$, donc $E(X)=7\times 1=7$.

**Étape 2 — Appliquer la définition.** Les écarts à l'espérance sont $x_i-E(X)=7-7=0$. Ainsi $V(X)=\bigl(7-7\bigr)^2\times 1=0$.

**Étape 3 — Conclure.** Une variable constante ne présente aucune dispersion : sa variance est nulle, et son écart type aussi. Réciproquement, $V(X)=0$ impose que $X$ soit constante. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ est la variable constante égale à $7$, alors $V(X)=0$.`,
    r`**Étape 1 — Utiliser l'effet d'une transformation affine.** Pour tous réels $a$ et $b$, on a $\sigma(aX+b)=|a|\,\sigma(X)$ et $V(aX+b)=a^2V(X)$.

**Étape 2 — Valider A et B.** Avec $a=3$ et $\sigma(X)=2$, on obtient $\sigma(3X+1)=|3|\times 2=6$ : A est vraie. Avec $a=-2$, on obtient $\sigma(-2X+5)=|-2|\times 2=4$ : B est vraie.

**Étape 3 — Valider C et réfuter D.** On a $V(3X+1)=3^2\times V(X)$. Or $V(X)=\sigma(X)^2=2^2=4$, donc $V(3X+1)=9\times 4=36$ : C est vraie. Enfin une variance est toujours positive ou nulle, donc $V(-2X+5)=(-2)^2\times 4=16\ne -8$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sigma(3X+1)=6$ », la proposition B : « $\sigma(-2X+5)=4$ » et la proposition C : « $V(3X+1)=36$ ».`,
    r`**Étape 1 — Calculer l'espérance.** On a $E(X)=(-3)\times 0{,}1+0\times 0{,}3+2\times 0{,}4+5\times 0{,}2=-0{,}3+0+0{,}8+1=1{,}5$.

**Étape 2 — Calculer $E(X^2)$.** On obtient $E(X^2)=9\times 0{,}1+0\times 0{,}3+4\times 0{,}4+25\times 0{,}2=0{,}9+0+1{,}6+5=7{,}5$.

**Étape 3 — Appliquer König-Huygens.** La variance vaut $V(X)=7{,}5-1{,}5^2=7{,}5-2{,}25=5{,}25$. On en déduit $100\times V(X)=100\times 5{,}25=525$.

> **Conclusion.** La valeur cherchée est $\boxed{525}$.`,
    r`**Étape 1 — Calculer la variance de $Y$.** Pour $Y=-3X+2$, la formule $V(aX+b)=a^2V(X)$ donne $V(Y)=(-3)^2\times V(X)=9\times 4=36$.

**Étape 2 — Passer à l'écart type.** L'écart type est la racine carrée de la variance : $\sigma(Y)=\sqrt{V(Y)}=\sqrt{36}=6$.

**Étape 3 — Vérifier.** On pouvait aussi appliquer directement $\sigma(aX+b)=|a|\,\sigma(X)$ : comme $\sigma(X)=\sqrt{4}=2$, on obtient $\sigma(Y)=|-3|\times 2=6$. Les deux méthodes concordent.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer l'espérance.** On a $E(X)=1\times 0{,}2+3\times 0{,}5+5\times 0{,}3=0{,}2+1{,}5+1{,}5=3{,}2$.

**Étape 2 — Calculer $E(X^2)$ puis la variance.** On obtient $E(X^2)=1^2\times 0{,}2+3^2\times 0{,}5+5^2\times 0{,}3=0{,}2+4{,}5+7{,}5=12{,}2$. Donc $V(X)=12{,}2-3{,}2^2=12{,}2-10{,}24=1{,}96$.

**Étape 3 — Prendre la racine carrée.** On a $\sigma(X)=\sqrt{1{,}96}=1{,}4$, puis $10\times\sigma(X)=14$. On vérifie que $1{,}4^2=1{,}96$.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Relier les deux quantités.** La formule de König-Huygens donne $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$, soit $E(X^2)-\bigl(E(X)\bigr)^2=V(X)$.

**Étape 2 — Utiliser le signe de la variance.** On sait que $V(X)\ge 0$ pour toute variable aléatoire $X$. Donc $E(X^2)-\bigl(E(X)\bigr)^2\ge 0$, ce qui équivaut à $E(X^2)\ge \bigl(E(X)\bigr)^2$.

**Étape 3 — Choisir et écarter.** Cette inégalité correspond à la proposition B. L'égalité A n'a lieu que si $V(X)=0$, c'est-à-dire si $X$ est constante. L'inégalité C est l'inverse, et la proposition D donne l'opposé de la variance.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X^2)\ge \bigl(E(X)\bigr)^2$ ».`,
    r`**Étape 1 — Rappeler le lien avec la variance.** La formule de König-Huygens donne $E(X^2)-\bigl(E(X)\bigr)^2=V(X)$, qui n'est pas nul en général.

**Étape 2 — Construire un contre-exemple.** Soit $X$ la variable qui vaut $1$ avec la probabilité $0{,}5$ et $3$ avec la probabilité $0{,}5$. Alors $E(X)=2$, donc $\bigl(E(X)\bigr)^2=4$.

**Étape 3 — Comparer.** Pour cette variable, $E(X^2)=1^2\times 0{,}5+3^2\times 0{,}5=0{,}5+4{,}5=5$. Ainsi $E(X^2)=5\ne 4=\bigl(E(X)\bigr)^2$. L'égalité n'est pas vraie pour toute variable : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : en général $E(X^2)\ne \bigl(E(X)\bigr)^2$, on a seulement $E(X^2)\ge \bigl(E(X)\bigr)^2$.`,
    r`**Étape 1 — Valider A.** Les deux valeurs $1$ et $5$ sont équiprobables, donc $E(X)=1\times 0{,}5+5\times 0{,}5=3$ : A est vraie.

**Étape 2 — Valider B et C.** On a $V(X)=\bigl(1-3\bigr)^2\times 0{,}5+\bigl(5-3\bigr)^2\times 0{,}5=4\times 0{,}5+4\times 0{,}5=4$ : B est vraie. Donc $\sigma(X)=\sqrt{V(X)}=\sqrt{4}=2$ : C est vraie.

**Étape 3 — Réfuter D.** Ajouter une constante ne change pas la variance : $V(X+2)=V(X)=4$, et non $6$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=3$ », la proposition B : « $V(X)=4$ » et la proposition C : « $\sigma(X)=2$ ».`,
    r`**Étape 1 — Calculer l'espérance.** On a $E(X)=(-2)\times 0{,}1+0\times 0{,}3+2\times 0{,}4+4\times 0{,}2=-0{,}2+0+0{,}8+0{,}8=1{,}4$.

**Étape 2 — Calculer la variance.** On obtient $E(X^2)=4\times 0{,}1+0\times 0{,}3+4\times 0{,}4+16\times 0{,}2=0{,}4+0+1{,}6+3{,}2=5{,}2$. Donc $V(X)=5{,}2-1{,}4^2=5{,}2-1{,}96=3{,}24$.

**Étape 3 — Prendre la racine carrée et choisir.** On a $\sigma(X)=\sqrt{3{,}24}=1{,}8$, ce qui correspond à la proposition A. La valeur $3{,}24$ est la variance, et $1{,}4$ est l'espérance.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}8$ ».`,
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
  "1re-variables-aleatoires-p11-s5": [
    r`**Étape 1 — Écrire la définition.** Pour $0\le k\le n$, on a $\binom{n}{k}=\frac{n!}{k!(n-k)!}$.

**Étape 2 — Remplacer.** Ici $n=6$ et $k=2$, donc $\binom{6}{2}=\frac{6!}{2!\,4!}=\frac{6\times 5\times 4!}{2\times 1\times 4!}$.

**Étape 3 — Calculer.** En simplifiant par $4!$, on obtient $\frac{6\times 5}{2}=15$. On peut aussi utiliser $\binom{6}{2}=\frac{6\times 5}{2}$, qui est bien un entier.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Utiliser la définition.** On a $\binom{n}{0}=\frac{n!}{0!\,(n-0)!}=\frac{n!}{1\times n!}$, car $0!=1$.

**Étape 2 — Simplifier.** En simplifiant par $n!$, on obtient $\binom{n}{0}=1$. Cela correspond au choix de $0$ élément parmi $n$ : il n'y a qu'une seule façon de ne rien choisir.

**Étape 3 — Choisir la proposition.** La valeur $1$ correspond à la proposition B. La valeur $n$ est $\binom{n}{1}$, et $n!$ est le nombre de permutations de $n$ éléments.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Écrire les deux coefficients.** Par définition, $\binom{n}{k}=\frac{n!}{k!(n-k)!}$ et $\binom{n}{n-k}=\frac{n!}{(n-k)!\,k!}$.

**Étape 2 — Comparer.** Les deux écritures ont le même numérateur $n!$ et le même dénominateur $k!(n-k)!$, puisque la multiplication est commutative. Donc $\binom{n}{k}=\binom{n}{n-k}$.

**Étape 3 — Interpréter et conclure.** Choisir $k$ objets parmi $n$ revient à choisir les $n-k$ objets laissés de côté. L'égalité est vraie pour tous $n$ et $k$ avec $0\le k\le n$.

> **Conclusion.** La réponse est « vrai » : $\binom{n}{k}=\binom{n}{n-k}$ pour tous entiers $n$ et $k$ tels que $0\le k\le n$.`,
    r`**Étape 1 — Valider A et B.** On a $\binom{n}{0}=\frac{n!}{0!\,n!}=1$ et $\binom{n}{n}=\frac{n!}{n!\,0!}=1$ : A et B sont vraies.

**Étape 2 — Valider C.** On a $\binom{n}{1}=\frac{n!}{1!\,(n-1)!}=n$ : C est vraie.

**Étape 3 — Réfuter D.** La formule $\binom{n}{2}=\frac{n(n-1)}{2}$ donne par exemple $\binom{4}{2}=6$, alors que $4^2=16$. La proposition D est donc fausse pour $n\ge 2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{n}{0}=1$ », la proposition B : « $\binom{n}{n}=1$ » et la proposition C : « $\binom{n}{1}=n$ ».`,
    r`**Étape 1 — Écrire la définition.** On a $\binom{10}{3}=\frac{10!}{3!\,(10-3)!}=\frac{10!}{3!\,7!}$.

**Étape 2 — Simplifier par $7!$.** On obtient $\binom{10}{3}=\frac{10\times 9\times 8}{3\times 2\times 1}$.

**Étape 3 — Calculer.** Le numérateur vaut $720$ et le dénominateur vaut $6$, donc $\binom{10}{3}=\frac{720}{6}=120$. On peut vérifier que $\binom{10}{7}=120$ par symétrie.

> **Conclusion.** La valeur cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Utiliser la formule de $\binom{n}{2}$.** Pour $n\ge 2$, on a $\binom{n}{2}=\frac{n(n-1)}{2}$.

**Étape 2 — Poser l'équation.** L'énoncé $\binom{n}{2}=28$ donne $\frac{n(n-1)}{2}=28$, soit $n(n-1)=56$ et $n^2-n-56=0$.

**Étape 3 — Résoudre.** Le discriminant vaut $1+224=225$, de racine carrée $15$. Les solutions sont $n=\frac{1+15}{2}=8$ et $n=\frac{1-15}{2}=-7$. Comme $n$ est un entier positif, on retient $n=8$. On vérifie : $\binom{8}{2}=\frac{8\times 7}{2}=28$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Reconnaître une somme de coefficients.** On cherche $S=\sum_{k=0}^{n}\binom{n}{k}$, la somme de tous les coefficients binomiaux de la ligne $n$.

**Étape 2 — Utiliser le binôme.** La formule du binôme donne $(1+1)^n=\sum_{k=0}^{n}\binom{n}{k}1^{n-k}1^k=\sum_{k=0}^{n}\binom{n}{k}$.

**Étape 3 — Calculer et choisir.** Donc $S=(1+1)^n=2^n$, ce qui correspond à la proposition C. La valeur $n^2$ ou $2n$ ne coïncide avec $2^n$ que pour quelques valeurs de $n$.

> **Conclusion.** La bonne réponse est la proposition C : « $2^n$ ».`,
    r`**Étape 1 — Appliquer la définition.** Pour $n\ge 1$, on a $\binom{n}{1}=\frac{n!}{1!\,(n-1)!}$.

**Étape 2 — Simplifier.** Comme $n!=n\times(n-1)!$ et $1!=1$, on obtient $\binom{n}{1}=\frac{n\times(n-1)!}{(n-1)!}=n$.

**Étape 3 — Interpréter et conclure.** Choisir $1$ objet parmi $n$, c'est choisir lequel des $n$ objets : il y a $n$ possibilités. L'égalité est vraie pour tout entier $n\ge 1$.

> **Conclusion.** La réponse est « vrai » : pour tout entier $n\ge 1$, on a $\binom{n}{1}=n$.`,
    r`**Étape 1 — Valider A.** Pour $X$ de loi $\mathcal{B}(n\,;\,p)$, on a $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$. Comme $X$ prend les valeurs $0,1,\ldots,n$, la somme de ces probabilités vaut $P(0\le X\le n)=1$. A est vraie.

**Étape 2 — Valider B et C.** L'événement $X\le n$ est certain, donc cette même somme vaut $P(X\le n)=1$ : B est vraie. En appliquant la formule du binôme à $a=1-p$ et $b=p$ dans $\bigl((1-p)+p\bigr)^n$, on obtient exactement cette somme égale à $1^n=1$ : C est vraie.

**Étape 3 — Réfuter D.** La somme vaut toujours $1$ et non $p^n$ : avec $n=2$ et $p=0{,}5$, elle vaut $0{,}25+0{,}5+0{,}25=1\ne 0{,}25$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=1$ », la proposition B : « Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors cette somme vaut $P(X\le n)$. » et la proposition C : « Cette égalité s'obtient avec la formule du binôme appliquée à $\bigl((1-p)+p\bigr)^n$. ».`,
    r`**Étape 1 — Reconnaître la relation de Pascal.** Pour tous entiers $n\ge 1$ et $1\le k\le n$, on a $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$.

**Étape 2 — Appliquer avec $n=7$ et $k=3$.** On obtient $\binom{8}{3}=\binom{7}{2}+\binom{7}{3}$. La somme demandée vaut donc $\binom{8}{3}$.

**Étape 3 — Calculer.** On a $\binom{8}{3}=\frac{8\times 7\times 6}{3\times 2\times 1}=\frac{336}{6}=56$. On peut vérifier séparément : $\binom{7}{2}=21$ et $\binom{7}{3}=35$, dont la somme vaut bien $56$.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Écrire les coefficients avec des factorielles.** On a $k\binom{n}{k}=k\times\frac{n!}{k!\,(n-k)!}$.

**Étape 2 — Simplifier.** Comme $k!=k\times(k-1)!$, on obtient $k\binom{n}{k}=\frac{n!}{(k-1)!\,(n-k)!}$. Or $n\times\binom{n-1}{k-1}=n\times\frac{(n-1)!}{(k-1)!\,(n-k)!}=\frac{n!}{(k-1)!\,(n-k)!}$.

**Étape 3 — Conclure et choisir.** Les deux expressions sont égales, donc $k\binom{n}{k}=n\binom{n-1}{k-1}$, ce qui correspond à la proposition D. Les autres propositions modifient l'un des facteurs.

> **Conclusion.** La bonne réponse est la proposition D : « $n\binom{n-1}{k-1}$ ».`,
    r`**Étape 1 — Utiliser le binôme avec $a=1$ et $b=-1$.** La formule du binôme donne $\bigl(1+(-1)\bigr)^n=\sum_{k=0}^{n}\binom{n}{k}1^{n-k}(-1)^k=\sum_{k=0}^{n}(-1)^k\binom{n}{k}$.

**Étape 2 — Calculer le membre de gauche.** Pour tout entier $n\ge 1$, on a $\bigl(1+(-1)\bigr)^n=0^n=0$.

**Étape 3 — Conclure.** On obtient donc $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ pour tout $n\ge 1$. Par exemple, pour $n=3$ : $1-3+3-1=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout entier $n\ge 1$, on a $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.`,
    r`**Étape 1 — Développer avec le binôme.** La formule du binôme donne $(a+b)^4=\sum_{k=0}^{4}\binom{4}{k}a^{4-k}b^k$. Les coefficients sont donc $1,4,6,4,1$.

**Étape 2 — Valider A, B et C.** Le terme en $a^3b$ correspond à $k=1$ et a pour coefficient $\binom{4}{1}=4$ : A est vraie. Le terme en $a^2b^2$ a pour coefficient $\binom{4}{2}=6$ : B est vraie. Le terme en $ab^3$ a pour coefficient $\binom{4}{3}=4$ : C est vraie.

**Étape 3 — Réfuter D.** Le terme en $b^4$ correspond à $k=4$ et a pour coefficient $\binom{4}{4}=1$, et non $4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient de $a^3b$ est $4$. », la proposition B : « Le coefficient de $a^2b^2$ est $6$. » et la proposition C : « Le coefficient de $ab^3$ est $4$. ».`,
    r`**Étape 1 — Identifier l'identité utile.** Pour $1\le k\le n$, on a $k\binom{n}{k}=n\binom{n-1}{k-1}$. Ici $n=7$ et $k=5$.

**Étape 2 — Appliquer l'identité.** On obtient $5\binom{7}{5}=7\binom{6}{4}$. Or $\binom{6}{4}=\binom{6}{2}=\frac{6\times 5}{2}=15$.

**Étape 3 — Calculer.** Donc $5\times\binom{7}{5}=7\times 15=105$. On peut vérifier directement : $\binom{7}{5}=\binom{7}{2}=21$ et $5\times 21=105$.

> **Conclusion.** La valeur cherchée est $\boxed{105}$.`,
    r`**Étape 1 — Écrire le terme général.** Dans le développement de $(x+2)^5$, le terme correspondant à $k$ vaut $\binom{5}{k}x^{5-k}2^k$.

**Étape 2 — Identifier le terme en $x^3$.** On veut $5-k=3$, donc $k=2$. Le terme est alors $\binom{5}{2}x^3\times 2^2$.

**Étape 3 — Calculer le coefficient.** On a $\binom{5}{2}=10$ et $2^2=4$, donc le coefficient vaut $10\times 4=40$. Il correspond à la proposition A. La valeur $10$ oublierait le facteur $2^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $40$ ».`,
    r`**Étape 1 — Utiliser la symétrie.** Pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. Ici $n=100$ et $k=98$, donc $\binom{100}{98}=\binom{100}{2}$.

**Étape 2 — Appliquer la formule de $\binom{n}{2}$.** On obtient $\binom{100}{2}=\frac{100\times 99}{2}$.

**Étape 3 — Calculer.** Le produit $100\times 99$ vaut $9900$, et la division par $2$ donne $4950$. On évite ainsi de calculer $98!$, ce qui serait beaucoup trop long.

> **Conclusion.** La valeur cherchée est $\boxed{4950}$.`,
    r`**Étape 1 — Écrire le terme général.** Dans le développement de $(2x-1)^5$, le terme correspondant à $k$ est $\binom{5}{k}(2x)^{5-k}(-1)^k$.

**Étape 2 — Identifier le terme en $x^4$.** On veut $5-k=4$, donc $k=1$. Le terme est $\binom{5}{1}(2x)^4(-1)^1$.

**Étape 3 — Calculer le coefficient.** On obtient $5\times 16\times(-1)=-80$, ce qui correspond à la proposition C. La valeur $80$ oublierait le signe moins, et $-10$ oublierait la puissance $2^4$.

> **Conclusion.** La bonne réponse est la proposition C : « $-80$ ».`,
    r`**Étape 1 — Écrire le développement.** La formule du binôme donne $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k$. La somme de tous les coefficients est donc $\sum_{k=0}^{n}\binom{n}{k}$.

**Étape 2 — Choisir des valeurs adaptées.** En prenant $a=1$ et $b=1$, on obtient $(1+1)^n=\sum_{k=0}^{n}\binom{n}{k}1^{n-k}1^k=\sum_{k=0}^{n}\binom{n}{k}$.

**Étape 3 — Calculer.** La somme vaut donc $(1+1)^n=2^n$. L'affirmation est vraie pour tout entier $n\ge 1$.

> **Conclusion.** La réponse est « vrai » : la somme de tous les coefficients du développement de $(a+b)^n$ vaut $2^n$.`,
    r`**Étape 1 — Valider A.** La relation de Pascal, appliquée au rang $n$, s'écrit $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ pour $1\le k\le n-1$ : A est vraie.

**Étape 2 — Valider B et C.** La symétrie $\binom{n}{k}=\binom{n}{n-k}$ est une propriété de la définition par les factorielles : B est vraie. L'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$ se démontre en écrivant $k\binom{n}{k}=\frac{n!}{(k-1)!(n-k)!}$ : C est vraie.

**Étape 3 — Réfuter D.** La somme alternée vaut $0$ pour $n\ge 1$, et non $2^n$. Avec $n=2$, elle vaut $1-2+1=0\ne 4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$. », la proposition B : « Pour $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$. » et la proposition C : « Pour $1\le k\le n$, on a $k\binom{n}{k}=n\binom{n-1}{k-1}$. ».`,
    r`**Étape 1 — Utiliser la formule du binôme.** Pour tous réels $a$ et $b$, on a $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k$.

**Étape 2 — Choisir $a=1-p$ et $b=p$.** Alors $a+b=(1-p)+p=1$, et le développement devient $\sum_{k=0}^{n}\binom{n}{k}(1-p)^{n-k}p^k$, qui est exactement la somme de l'énoncé.

**Étape 3 — Conclure et choisir.** Cette somme vaut donc $\bigl((1-p)+p\bigr)^n=1^n=1$. L'identité utilisée est la formule du binôme appliquée à $\bigl((1-p)+p\bigr)^n$, ce qui correspond à la proposition A. Les autres propositions ne donnent pas ce résultat.

> **Conclusion.** La bonne réponse est la proposition A : « La formule du binôme appliquée à $\bigl((1-p)+p\bigr)^n$. ».`,
  ],
  "1re-variables-aleatoires-p11-s6": [
    r`**Étape 1 — Rappeler la linéarité de l'espérance.** Pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$, sans hypothèse d'indépendance.

**Étape 2 — Remplacer les données.** L'énoncé donne $E(X)=3$ et $E(Y)=5$. On obtient donc $E(X+Y)=3+5$.

**Étape 3 — Calculer.** On trouve $E(X+Y)=8$. Aucune information sur la loi jointe de $X$ et $Y$ n'est nécessaire : la linéarité est toujours valable.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler les propriétés générales.** La linéarité de l'espérance $E(X+Y)=E(X)+E(Y)$ est toujours vraie. En revanche, $E(XY)=E(X)E(Y)$ et $V(X+Y)=V(X)+V(Y)$ exigent l'indépendance de $X$ et $Y$.

**Étape 2 — Choisir la bonne proposition.** Seule l'égalité $E(X+Y)=E(X)+E(Y)$ est vraie sans condition, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A est fausse pour des variables dépendantes, par exemple $Y=X$ avec $E(X)=0$ et $E(X^2)=1$. La proposition B est fausse de même, car $V(2X)=4V(X)\ne 2V(X)$ en général. La proposition D confond somme et produit.

> **Conclusion.** La bonne réponse est la proposition C : « $E(X+Y)=E(X)+E(Y)$ ».`,
    r`**Étape 1 — Énoncer la linéarité.** L'espérance est linéaire : pour toutes variables aléatoires $X$ et $Y$ dont les espérances existent, $E(X+Y)=E(X)+E(Y)$.

**Étape 2 — Vérifier l'absence de condition.** Cette propriété ne demande aucune hypothèse d'indépendance. Elle se démontre en regroupant les issues selon les valeurs prises par $X$ et par $Y$.

**Étape 3 — Conclure.** L'égalité est vraie pour toutes variables aléatoires $X$ et $Y$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$.`,
    r`**Étape 1 — Valider A et C.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=2\times 5=10$ : A est vraie. La linéarité donne aussi $E(X+Y)=E(X)+E(Y)=2+5=7$ : C est vraie.

**Étape 2 — Valider B.** Pour des variables indépendantes, les variances s'additionnent : $V(X+Y)=V(X)+V(Y)=3+4=7$ : B est vraie.

**Étape 3 — Réfuter D.** On a $E(XY)=10$, et non $7$. La valeur $7$ est $E(X+Y)$, ce qui confond produit et somme. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(XY)=10$ », la proposition B : « $V(X+Y)=7$ » et la proposition C : « $E(X+Y)=7$ ».`,
    r`**Étape 1 — Rappeler la propriété d'additivité.** Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Remplacer les données.** L'énoncé donne $V(X)=2$ et $V(Y)=6$. On obtient donc $V(X+Y)=2+6$.

**Étape 3 — Calculer et vérifier.** On trouve $V(X+Y)=8$. L'indépendance est indispensable : sans elle, il faudrait ajouter un terme de covariance, et la variance de la somme pourrait être différente de $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $E(XY)$.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=4\times 3=12$.

**Étape 2 — Calculer $E(X+Y)$.** La linéarité de l'espérance donne $E(X+Y)=E(X)+E(Y)=4+3=7$, sans condition d'indépendance.

**Étape 3 — Former la différence.** On obtient $E(XY)-E(X+Y)=12-7=5$. Il ne faut pas confondre $E(XY)$, qui vaut ici $12$ grâce à l'indépendance, avec $E(X)E(Y)$ pour une somme.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.** Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le \frac{E(X)}{a}$.

**Étape 2 — Remplacer les données.** Ici $E(X)=6$ et $a=10$, donc $P(X\ge 10)\le \frac{6}{10}$. Le majorant vaut $m=\frac{6}{10}=0{,}6$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}6$ correspond à la proposition C. La valeur $1{,}5$ serait $\frac{a}{E(X)}$, et $0{,}4$ est $1-0{,}6$. Le majorant est bien inférieur à $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}6$ ».`,
    r`**Étape 1 — Rappeler la formule.** Pour deux variables aléatoires indépendantes $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Expliquer le rôle de l'indépendance.** Sans indépendance, $V(X+Y)=V(X)+V(Y)+2\,\text{Cov}(X,Y)$, où la covariance mesure la dépendance entre $X$ et $Y$. L'hypothèse d'indépendance annule cette covariance.

**Étape 3 — Conclure.** La variance de la somme se réduit alors à la somme des variances. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité de Markov concerne les variables positives ou nulles : A est vraie. Pour $X\ge 0$ et $a>0$, elle s'écrit $P(X\ge a)\le \frac{E(X)}{a}$ : B est vraie.

**Étape 2 — Réfuter C.** L'inégalité donne un majorant et non un minorant. Avec $X$ prenant les valeurs $0$ et $10$ avec la probabilité $\frac12$ chacune, $E(X)=5$ et $P(X\ge 8)=\frac12$, tandis que $\frac{E(X)}{8}=0{,}625$ : on n'a pas $P(X\ge 8)\ge 0{,}625$. C est fausse.

**Étape 3 — Valider D.** Avec $X\ge 0$, $E(X)=10$ et $a=20$, Markov donne $P(X\ge 20)\le \frac{10}{20}=0{,}5$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov s'applique lorsque $X\ge 0$. », la proposition B : « Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$. » et la proposition D : « Si $X\ge 0$, $E(X)=10$ et $a=20$, alors $P(X\ge 20)\le 0{,}5$. ».`,
    r`**Étape 1 — Écrire l'inégalité de Bienaymé-Tchebychev.** Pour tout réel $\delta>0$, on a $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$.

**Étape 2 — Remplacer les données.** Ici $V(X)=4$ et $\delta=4$, donc $\frac{V(X)}{\delta^2}=\frac{4}{4^2}=\frac{4}{16}$.

**Étape 3 — Calculer.** On obtient $\frac{4}{16}=\frac14=0{,}25$. C'est bien le majorant annoncé par l'inégalité pour $P\bigl(\lvert X-10\rvert\ge 4\bigr)$.

> **Conclusion.** La valeur cherchée est $\boxed{0.25}$.`,
    r`**Étape 1 — Identifier la variable étudiée.** Par linéarité de l'espérance, $E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p$, où $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.

**Étape 2 — Calculer sa variance.** Comme $V(X_n)=np(1-p)$, on a $V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{p(1-p)}{n}$.

**Étape 3 — Appliquer Bienaymé-Tchebychev.** On obtient $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$. C'est la proposition A. Les autres propositions inversent numérateur et dénominateur ou oublient un facteur $n$.

> **Conclusion.** La bonne réponse est la proposition A : « $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$ ».`,
    r`**Étape 1 — Énoncer l'inégalité.** Pour toute variable aléatoire $X$ d'espérance et de variance finies et tout réel $\delta>0$, l'inégalité de Bienaymé-Tchebychev s'écrit $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$.

**Étape 2 — Interpréter.** L'écart $\lvert X-E(X)\rvert$ mesure la distance de $X$ à sa moyenne. L'inégalité contrôle la probabilité que cet écart dépasse $\delta$ à l'aide de la variance.

**Étape 3 — Conclure.** La formule est vraie pour toute variable aléatoire $X$ et tout $\delta>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toute variable aléatoire $X$ et tout réel $\delta>0$, on a $P\left(\lvert X-E(X)\rvert\ge \delta\right)\le \frac{V(X)}{\delta^2}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité de Bienaymé-Tchebychev donne $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$ : A est vraie. En passant à l'événement contraire, on obtient $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)=1-P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$ : B est vraie.

**Étape 2 — Valider C.** Avec $V(X)=1$ et $\delta=2$, on a $\frac{V(X)}{\delta^2}=\frac{1}{4}$, donc $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$ : C est vraie.

**Étape 3 — Réfuter D.** La proposition D majore une probabilité de l'événement contraire. Or $P\bigl(\lvert X-E(X)\rvert<2\bigr)\ge 1-\frac14=\frac34$, et non une majoration par $\frac14$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$ », la proposition B : « $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$ » et la proposition C : « Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$. ».`,
    r`**Étape 1 — Appliquer la loi faible des grands nombres.** Pour $X_n$ de loi binomiale $\mathcal{B}(n\,;\,p)$ et $\varepsilon>0$, on a $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Remplacer les données.** Ici $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$. Le majorant vaut $b=\frac{0{,}5\times 0{,}5}{100\times 0{,}2^2}$.

**Étape 3 — Calculer.** On a $0{,}5\times 0{,}5=0{,}25$ et $100\times 0{,}04=4$, donc $b=\frac{0{,}25}{4}=0{,}0625$. Ainsi $10000b=10000\times 0{,}0625=625$.

> **Conclusion.** La valeur cherchée est $\boxed{625}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.** Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le \frac{E(X)}{a}$.

**Étape 2 — Remplacer les données.** Ici $E(X)=12$ et $a=30$, donc $P(X\ge 30)\le \frac{12}{30}$. Le majorant vaut $m=\frac{12}{30}=0{,}4$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}4$ correspond à la proposition D. La valeur $2{,}5$ serait $\frac{a}{E(X)}$, et $0{,}6$ est $1-0{,}4$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}4$ ».`,
    r`**Étape 1 — Passer à l'événement contraire.** L'inégalité de Bienaymé-Tchebychev donne $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$. Pour l'événement contraire, $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$.

**Étape 2 — Remplacer les données.** Ici $V(X)=4$ et $\delta=4$, donc $\frac{V(X)}{\delta^2}=\frac{4}{16}=\frac14$. La borne inférieure vaut $1-\frac14=\frac34=0{,}75$.

**Étape 3 — Multiplier par 100.** On obtient $100\times\left(1-\frac{V(X)}{\delta^2}\right)=100\times 0{,}75=75$. La probabilité que $X$ reste à moins de $4$ de $5$ est donc au moins $75\%$.

> **Conclusion.** La valeur cherchée est $\boxed{75}$.`,
    r`**Étape 1 — Valider A.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=3\times 4=12$. La proposition A est vraie.

**Étape 2 — Écarter B et C.** La linéarité donne $E(X+Y)=E(X)+E(Y)=3+4=7$, et non $12$ : C est fausse. Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=2+5=7$, et non $3$ : B est fausse.

**Étape 3 — Écarter D.** Aucune règle générale ne donne $V(XY)=V(X)V(Y)$ : la proposition D, qui vaut $10=2\times 5$, est fausse. Les variances ne se multiplient pas de cette façon.

> **Conclusion.** La bonne réponse est la proposition A : « $E(XY)=12$ ».`,
    r`**Étape 1 — Rappeler la propriété.** Si $X$ et $Y$ sont deux variables aléatoires indépendantes, alors $E(XY)=E(X)E(Y)$.

**Étape 2 — Interpréter.** L'indépendance signifie que la valeur prise par l'une n'influence pas la loi de l'autre. L'espérance du produit se factorise alors en produit des espérances.

**Étape 3 — Conclure.** Cette factorisation n'est pas vraie pour des variables dépendantes en général, mais elle est toujours vraie sous l'hypothèse d'indépendance. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$.`,
    r`**Étape 1 — Valider A.** Par linéarité, $E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p$ : A est vraie.

**Étape 2 — Valider B et C.** La variance de $X_n$ vaut $np(1-p)$, donc $V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}np(1-p)=\frac{p(1-p)}{n}$ : B est vraie. En appliquant Bienaymé-Tchebychev à $\frac{X_n}{n}$, dont l'espérance est $p$ et la variance $\frac{p(1-p)}{n}$, on obtient l'inégalité de la proposition C : C est vraie.

**Étape 3 — Réfuter D.** La loi faible des grands nombres est une affirmation de probabilité : elle dit que $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)$ tend vers $0$, ou fournit la majoration de C. Elle n'affirme pas l'égalité certaine $\frac{X_n}{n}=p$ pour tout $n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E\left(\frac{X_n}{n}\right)=p$ », la proposition B : « $V\left(\frac{X_n}{n}\right)=\frac{p(1-p)}{n}$ » et la proposition C : « Pour tout $\varepsilon>0$, $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$. ».`,
    r`**Étape 1 — Appliquer Markov.** Pour $X\ge 0$ et tout $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$. Ici $E(X)=0$, donc $P(X\ge a)\le 0$.

**Étape 2 — Exploiter le majorant nul.** Une probabilité est toujours positive ou nulle. Ainsi $0\le P(X\ge a)\le 0$, ce qui impose $P(X\ge a)=0$ pour tout $a>0$.

**Étape 3 — Conclure et choisir.** L'événement $X>0$ est la réunion des événements $X\ge \frac1m$ pour $m\ge 1$, tous de probabilité nulle. Donc $P(X>0)=0$ et $P(X=0)=1$. Cela correspond à la proposition B. Les autres propositions contredisent l'inégalité de Markov.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $a>0$, $P(X\ge a)=0$, donc $X=0$ avec la probabilité $1$. ».`,
  ],
};
