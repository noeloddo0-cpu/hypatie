import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-variables-aleatoires (Variables aléatoires). Fichier généré : ne pas modifier à la main. */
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
  "1re-variables-aleatoires-linearite-s0": [
    { title: r`Espérance d'une roue numérotée`, prompt: r`Une roue de loterie comporte cinq secteurs de même aire, numérotés $2$, $4$, $4$, $6$ et $9$. On fait tourner la roue et l'on note $X$ le numéro désigné par l'aiguille. Calculer l'espérance $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Espérance d'une variable à deux valeurs`, prompt: r`Une variable aléatoire $X$ prend les valeurs $0$ et $10$ avec les probabilités respectives $0{,}3$ et $0{,}7$. Quelle est la valeur de $E(X)$ ?`, type: "qcm", options: [r`$3$`, r`$7$`, r`$5$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`L'espérance est-elle toujours une issue possible ?`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$, l'espérance $E(X)$ est toujours égale à l'une des valeurs prises par $X$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Propriétés de l'espérance : affirmations vraies`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'espérance de la variable aléatoire constante égale à $-4$ est $4$.`, r`Si $X \ge 0$, alors $E(X) \ge 0$.`, r`Si $m$ et $M$ sont la plus petite et la plus grande valeurs prises par $X$, alors $m \le E(X) \le M$.`, r`Si $X \le Y$ valeur par valeur, alors $E(X) \le E(Y)$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 1 },
    { title: r`Dé truqué : face 6 privilégiée`, prompt: r`Un dé cubique est truqué : la face $6$ sort avec la probabilité $\frac{1}{3}$ et les cinq autres faces sont équiprobables. On note $X$ le numéro obtenu. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Espérance d'un jeu avec mise`, prompt: r`Un jeu consiste à miser $2$ €, puis à tirer une boule dans une urne contenant une boule rouge et trois boules bleues. Si la boule est rouge, le joueur reçoit $8$ € ; sinon, il ne reçoit rien. On note $G$ le gain net du joueur (somme reçue moins mise). Calculer $E(G)$.`, type: "qcm", options: [r`$1{,}5$`, r`$2$`, r`$0$`, r`$0{,}5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Loterie : espérance du gain net`, prompt: r`Une loterie vend $1000$ tickets à $2$ € l'unité. Les lots sont les suivants : $1$ ticket gagnant $500$ €, $9$ tickets gagnant $50$ € et $40$ tickets gagnant $10$ €. Les autres tickets ne gagnent rien. On note $G$ le gain net d'un joueur qui achète un ticket (lot éventuel moins prix du ticket). Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: -0.65 }, difficulty: 2 },
    { title: r`Espérance exprimée en fonction d'un paramètre`, prompt: r`Soit $x$ un réel strictement positif. Une variable aléatoire $X$ prend les valeurs $0$ et $x$ avec les probabilités respectives $\frac{4}{5}$ et $\frac{1}{5}$. Exprimer $E(X)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x/5", variable: "x" }, difficulty: 2 },
    { title: r`Retrouver une valeur inconnue à partir de l'espérance`, prompt: r`Une variable aléatoire $X$ prend les valeurs $1$, $4$ et $x$ (où $x$ est un réel distinct de $1$ et de $4$) avec les probabilités respectives $\frac{1}{2}$, $\frac{1}{4}$ et $\frac{1}{4}$. On sait que $E(X)=5$. Déterminer $x$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Urne : gain moyen d'un tirage`, prompt: r`Une urne contient $3$ boules blanches et $5$ boules noires, indiscernables au toucher. On tire une boule au hasard. Si la boule est blanche, le joueur gagne $4$ € ; si elle est noire, il perd $1$ €. On note $G$ le gain algébrique du joueur. Calculer $E(G)$.`, type: "qcm", options: [r`$\dfrac{7}{8}$`, r`$\dfrac{3}{8}$`, r`$-\dfrac{5}{8}$`, r`$\dfrac{3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`La réciproque de la monotonie est-elle vraie ?`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires définies sur la même expérience. Peut-on affirmer que si $E(X) \le E(Y)$, alors $X \le Y$ valeur par valeur ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Ce que révèle une espérance égale à 4`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=4$. Parmi les affirmations suivantes, lesquelles sont nécessairement vraies ?`, type: "multi", options: [r`La plus grande valeur prise par $X$ est supérieure ou égale à $4$.`, r`La plus petite valeur prise par $X$ est inférieure ou égale à $4$.`, r`$X$ prend la valeur $4$ avec une probabilité non nulle.`, r`Toutes les valeurs prises par $X$ sont positives.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Dé truqué défini par une relation entre probabilités`, prompt: r`Un dé cubique est truqué de telle sorte que les faces $1$, $2$, $3$ aient la même probabilité $p$, les faces $4$, $5$, $6$ la même probabilité $q$, et que $q=3p$. On note $X$ le numéro obtenu. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 4.25 }, difficulty: 4 },
    { title: r`Cas d'égalité : espérance égale au maximum`, prompt: r`Soit $X$ une variable aléatoire dont toutes les valeurs sont comprises entre $-2$ et $6$, et telle que $E(X)=6$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$P(X = 6) = 0$`, r`$P(X = 6)$ est strictement comprise entre $0$ et $1$`, r`$X$ peut prendre la valeur $-2$ avec une probabilité non nulle`, r`$X$ prend nécessairement la valeur $6$, c'est-à-dire $P(X = 6) = 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Espérance d'un gain dépendant d'une mise variable`, prompt: r`On lance un dé cubique équilibré. Le joueur gagne $m$ euros si le dé montre $6$, et perd $3$ euros sinon, où $m$ désigne un nombre réel. Exprimer l'espérance du gain du joueur en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "m/6-5/2", variable: "m" }, difficulty: 4 },
    { title: r`Retrouver une probabilité connaissant l'espérance`, prompt: r`Un dé cubique est truqué : les faces $1$, $2$, $3$, $4$ ont la même probabilité $p$, les faces $5$ et $6$ la même probabilité $q$. On note $X$ le numéro obtenu et l'on sait que $E(X)=4{,}75$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 4 },
    { title: r`Deux tirages successifs : espérance du gain`, prompt: r`Une urne contient $2$ boules blanches et $3$ boules noires indiscernables. On tire une boule au hasard. Si elle est blanche, le joueur gagne $10$ € et le jeu s'arrête. Si elle est noire, la boule n'est pas remise et on effectue un second tirage : le joueur gagne $4$ € si la seconde boule est blanche, et $0$ € sinon. On note $G$ le gain du joueur. Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: 5.2 }, difficulty: 5 },
    { title: r`Urne et seuil : quand le jeu est-il favorable ?`, prompt: r`Une urne contient $4$ boules blanches et $n$ boules noires, où $n$ est un entier strictement positif. On tire une boule au hasard. Le joueur gagne $10$ € si la boule est blanche et perd $2$ € si elle est noire. On note $G$ le gain algébrique du joueur. Quel est le plus grand entier $n$ tel que le jeu soit favorable au joueur, c'est-à-dire tel que $E(G)>0$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 5 },
    { title: r`Bénéfice moyen d'une loterie`, prompt: r`Une association vend des tickets de loterie au prix de $5$ € l'unité. Pour chaque ticket acheté, le lot reçu est : $500$ € avec la probabilité $\frac{1}{400}$, $50$ € avec la probabilité $\frac{8}{400}$, $10$ € avec la probabilité $\frac{20}{400}$, et $0$ € avec la probabilité restante. On note $L$ le lot reçu par un joueur. Quel est le bénéfice moyen de l'association par ticket vendu (prix du ticket moins lot versé) ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 6 },
    { title: r`Dé truqué à probabilités proportionnelles au numéro`, prompt: r`Un dé cubique truqué est numéroté de $1$ à $6$. Pour tout entier $k$ compris entre $1$ et $6$, la probabilité d'obtenir la face $k$ est $P(X=k)=\dfrac{k}{21}$, où $X$ désigne le numéro obtenu. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La somme des probabilités des six faces vaut bien $1$.`, r`$E(X)=\dfrac{13}{3}$.`, r`$E(X)=3{,}5$.`, r`L'espérance de $X$ est strictement supérieure à celle d'un dé équilibré.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-linearite-s2": [
    { title: r`Espérance de $3X+5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$. Que vaut $E(3X+5)$ ?`, type: "qcm", options: [r`$6$`, r`$11$`, r`$7$`, r`$21$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de $2X-3Y$`, prompt: r`On sait que $E(X)=4$ et $E(Y)=-1$. Calculer $E(2X-3Y)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Indépendance et additivité des espérances`, prompt: r`Vrai ou faux : pour écrire $E(X+Y)=E(X)+E(Y)$, les variables aléatoires $X$ et $Y$ doivent être indépendantes. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Espérance d'une variable constante`, prompt: r`Soit $C$ la variable aléatoire constante égale à $-5$ sur tout l'univers. Que vaut $E(3C+2)$ ?`, type: "qcm", options: [r`$2$`, r`$-15$`, r`$-13$`, r`$-17$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Gain net après un droit d'entrée`, prompt: r`Un joueur lance un dé et reçoit un gain $X$ (en euros) : $X=-2$ avec la probabilité $0{,}3$, $X=0$ avec la probabilité $0{,}5$ et $X=5$ avec la probabilité $0{,}2$. L'organisateur prélève un droit d'entrée de $1$ €, de sorte que le gain net est $Y=X-1$. Calculer $E(Y)$.`, type: "numeric", answer: { type: "numeric", value: -0.6 }, difficulty: 2 },
    { title: r`Espérance de $2X-Y+3Z$`, prompt: r`Soient $X$, $Y$ et $Z$ trois variables aléatoires définies sur le même univers, avec $E(X)=3$, $E(Y)=-2$ et $E(Z)=5$. Que vaut $E(2X-Y+3Z)$ ?`, type: "qcm", options: [r`$19$`, r`$13$`, r`$9$`, r`$23$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Règles de calcul avec l'espérance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers ?`, type: "multi", options: [r`$E(X+Y)=E(X)+E(Y)$`, r`$E(XY)=E(X)E(Y)$`, r`$E(X^2)=(E(X))^2$`, r`$E(X-Y)=E(X)-E(Y)$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Espérance d'une expression affine d'un paramètre`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$. Pour un réel $x$, on pose $Z=xX+3x-1$. Exprimer $E(Z)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "5*x-1", variable: "x" }, difficulty: 2 },
    { title: r`Nombre moyen de tickets gagnants`, prompt: r`Un jeu « grattez et gagnez » comporte $200$ tickets ; chacun est gagnant avec la probabilité $0{,}05$. Soit $X$ le nombre de tickets gagnants parmi ces $200$ tickets. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Recette moyenne d'un livreur`, prompt: r`Un livreur reçoit $2{,}50$ € par colis livré le jour même et $0{,}80$ € par colis livré en retard. Lors d'une tournée de $30$ colis, on note $X$ le nombre de colis livrés le jour même. On sait que $E(X)=24$. Calculer l'espérance $E(R)$ de sa recette $R$ pour cette tournée, en euros.`, type: "numeric", answer: { type: "numeric", value: 64.8 }, difficulty: 3 },
    { title: r`Espérance et valeurs prises par $X$`, prompt: r`Soit $X$ la variable aléatoire qui prend les valeurs $-3$, $1$ et $7$ avec les probabilités respectives $0{,}5$, $0{,}3$ et $0{,}2$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$E(X)=-3$, car c'est la valeur la plus probable`, r`$E(X)=0{,}2$, et cette valeur fait partie des valeurs prises par $X$`, r`$E(X)=0{,}2$, qui n'est pas une valeur prise par $X$`, r`$E(X)=\dfrac{5}{3}$, moyenne des trois valeurs prises par $X$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Espérance de $2xX-(x+1)Y$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires définies sur un même univers avec $E(X)=3$ et $E(Y)=2$. Pour un réel $x$, on pose $T=2xX-(x+1)Y$. Exprimer $E(T)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x-2", variable: "x" }, difficulty: 3 },
    { title: r`Gain algébrique lors d'un tirage de boules`, prompt: r`Un sac contient $3$ boules rouges et $2$ boules blanches, indiscernables au toucher. On tire simultanément $2$ boules. Chaque boule rouge tirée rapporte $5$ €, chaque boule blanche tirée fait perdre $4$ €. On note $R$ le nombre de boules rouges tirées et $X$ le gain algébrique. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(R)=\dfrac{6}{5}$`, r`$E(X)=2{,}8$`, r`$E(R)=\dfrac{3}{5}$`, r`$E(X)=-2{,}6$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Position moyenne d'un pion sur un plateau`, prompt: r`Un pion part de la case $0$ d'un plateau. À chaque tour, il avance de $1$, $2$ ou $3$ cases avec les probabilités respectives $0{,}5$, $0{,}3$ et $0{,}2$. On note $D_i$ le nombre de cases avancées au $i$-ème tour. Après $20$ tours, le pion est sur la case $S=D_1+D_2+\dots+D_{20}$. Calculer $E(S)$, la position moyenne du pion.`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 4 },
    { title: r`Espérance de $(X-x)^2+xY$`, prompt: r`Soient $X$ et $Y$ deux variables aléatoires définies sur un même univers telles que $E(X)=4$, $E(Y)=1$ et $E(X^2)=20$. Pour un réel $x$, on pose $Q=(X-x)^2+xY$. Exprimer $E(Q)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-7*x+20", variable: "x" }, difficulty: 4 },
    { title: r`Dé truqué et espérance imposée`, prompt: r`Un dé à six faces est truqué de sorte que la face $6$ sorte avec la probabilité $p$, les cinq autres faces étant équiprobables. Soit $X$ le résultat du dé. Pour quelle valeur de $p$ a-t-on $E(X)=4$ ?`, type: "qcm", options: [r`$\dfrac{1}{3}$`, r`$\dfrac{1}{6}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Boules bien placées dans des boîtes`, prompt: r`On range au hasard $20$ boules numérotées de $1$ à $20$ dans $20$ boîtes numérotées de $1$ à $20$, une boule par boîte. Soit $X$ le nombre de boules placées dans la boîte portant leur propre numéro. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Gain total avec un dé truqué`, prompt: r`Un dé truqué est tel que la face $6$ sort avec la probabilité $\dfrac{1}{3}$, les cinq autres faces étant équiprobables. On lance ce dé $15$ fois de suite. À chaque lancer, on gagne $3$ € si la face $6$ sort, on perd $2$ € si la face $1$ sort, et on ne gagne ni ne perd rien sinon. Soit $G$ le gain total. Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Gain moyen en choisissant deux enveloppes`, prompt: r`Lors d'une animation, $10$ enveloppes identiques sont disposées sur une table : $3$ contiennent un chèque de $50$ €, $2$ un chèque de $20$ € et $5$ sont vides. Un participant choisit au hasard $2$ enveloppes simultanément. On note $G$ le montant total, en euros, des deux chèques éventuellement obtenus. Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 6 },
    { title: r`Tirage sans remise et linéarité`, prompt: r`Une urne contient $5$ boules rouges et $15$ boules bleues, indiscernables au toucher. On tire au hasard $5$ boules, l'une après l'autre et sans remise. Pour $i$ allant de $1$ à $5$, on note $X_i$ la variable égale à $1$ si la $i$-ème boule tirée est rouge et à $0$ sinon, et $X=X_1+\dots+X_5$ le nombre de boules rouges tirées. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(X)=1{,}25$`, r`Pour chaque $i$, $E(X_i)=\dfrac{1}{4}$`, r`Les variables $X_1,\dots,X_5$ sont indépendantes`, r`Comme les tirages ne sont pas indépendants, la linéarité ne permet pas de calculer $E(X)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-linearite-s3": [
    { title: r`Espérance d'une somme de trois indicateurs`, prompt: r`Trois événements $A_1$, $A_2$, $A_3$ ont pour probabilités $P(A_1)=0{,}2$, $P(A_2)=0{,}5$ et $P(A_3)=0{,}4$. On note $X_i$ l'indicateur de $A_i$ et $X=X_1+X_2+X_3$. Sans supposer les événements indépendants, calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Somme des faces de dix dés`, prompt: r`On lance $10$ dés équilibrés et on note $S$ la somme des nombres obtenus. En décomposant $S$ en somme d'indicateurs ou de variables élémentaires, donner la valeur exacte de $E(S)$.`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 1 },
    { title: r`Six obtenus en sept lancers`, prompt: r`On lance $7$ fois un dé équilibré et on note $X$ le nombre de six obtenus. Quelle est l'espérance $E(X)$ ?`, type: "qcm", options: [r`$\dfrac{1}{6}$`, r`$\dfrac{6}{7}$`, r`$\dfrac{7}{6}$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance de l'indicateur d'un événement`, prompt: r`Soit $A$ un événement de probabilité $0{,}35$ et $X$ l'indicateur de $A$, qui vaut $1$ si $A$ est réalisé et $0$ sinon. Quelle est la valeur de $E(X)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0$`, r`$0{,}65$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Linéarité et indicateurs sans indépendance`, prompt: r`Soient $A_1,\dots,A_n$ des événements et $X_i$ l'indicateur de $A_i$. On pose $X=X_1+\dots+X_n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(X)=P(A_1)+\dots+P(A_n)$`, r`$E(X)=P(A_1\cap\dots\cap A_n)$`, r`$E(X_i)=P(A_i)$ pour tout $i$`, r`Cette formule exige que les événements $A_i$ soient indépendants.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Boules rouges tirées avec remise`, prompt: r`Une urne contient $3$ boules rouges et $5$ boules bleues, indiscernables au toucher. On tire $4$ fois de suite une boule en la remettant dans l'urne, et on note $X$ le nombre de boules rouges obtenues. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Nombre de fenêtres allumées`, prompt: r`Un immeuble compte $60$ fenêtres, dont $45$ sont éclairées et $15$ éteintes. On choisit au hasard $3$ fenêtres distinctes. Soit $X$ le nombre de fenêtres éclairées choisies. En écrivant $X$ comme somme d'indicateurs, calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 2 },
    { title: r`Comparer deux écritures d'une espérance`, prompt: r`Un sac contient $20$ jetons numérotés : dix portent le numéro $1$, cinq le numéro $4$ et cinq le numéro $10$. On tire un jeton au hasard et on note $N$ son numéro. Un élève écrit $N=1X_1+4X_4+10X_{10}$, où $X_k$ est l'indicateur « le jeton porte le numéro $k$ ». Quelle valeur de $E(N)$ obtient-on par linéarité ?`, type: "qcm", options: [r`$5$`, r`$15$`, r`$80$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vestiaire de 25 personnes`, prompt: r`Dans un vestiaire, $25$ personnes déposent chacune leur chapeau puis en reprennent un au hasard, chacun des $25!$ ordres de redistribution étant équiprobable. Soit $X$ le nombre de personnes qui reprennent leur propre chapeau. Calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Espérance du nombre de six pour n lancers`, prompt: r`On lance $n$ fois un dé équilibré, où $n$ est un entier naturel non nul, et on note $X$ le nombre de six obtenus. Exprimer $E(X)$ en fonction de $n$ (donner l'expression développée en la variable $n$).`, type: "expression", answer: { type: "expression", expected: "n/6", variable: "n" }, difficulty: 3 },
    { title: r`Ce que la linéarité ne dit pas sur la dispersion`, prompt: r`On lance $20$ dés équilibrés et on note $S$ la somme des résultats obtenus. La linéarité de l'espérance donne $E(S)=70$. Que peut-on en déduire sur la dispersion de $S$ autour de son espérance ?`, type: "qcm", options: [r`Rien : la linéarité ne renseigne pas sur la dispersion de $S$ autour de son espérance.`, r`$S$ vaut toujours $70$.`, r`Toutes les valeurs possibles de $S$ sont dans l'intervalle $[69\,;\,71]$.`, r`$P(S \ge 70)=\dfrac{1}{2}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Boules rouges et bleues sans remise`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues. On tire simultanément $3$ boules au hasard. Soit $X$ le nombre de boules rouges tirées. En écrivant $X$ comme somme d'indicateurs, calculer $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 3 },
    { title: r`Loi complète puis linéarité pour trois tirages`, prompt: r`Une urne contient $2$ boules rouges et $4$ boules blanches. On tire $3$ fois de suite une boule en la remettant dans l'urne, et on note $X$ le nombre de boules rouges obtenues. On note $X_i$ l'indicateur « le $i$-ième tirage donne une boule rouge ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$X=X_1+X_2+X_3$`, r`$E(X)=\dfrac{2}{3}$`, r`$E(X)=E(X_1)\,E(X_2)\,E(X_3)$`, r`$E(X)=1$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Bonneteau à quatre gobelets et deux billes`, prompt: r`Un joueur place $2$ billes sous $2$ gobelets parmi $4$ gobelets alignés, puis mélange ceux-ci au hasard. Un spectateur désigne $2$ gobelets et gagne une bille par gobelet désigné qui en cache une. Soit $G$ le gain du spectateur. Calculer $E(G)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Dés à six et huit faces`, prompt: r`On lance un dé équilibré à $6$ faces (numérotées de $1$ à $6$), puis un dé équilibré à $8$ faces (numérotées de $1$ à $8$), et on additionne les deux résultats. Quelle est l'espérance de cette somme ?`, type: "qcm", options: [r`$7$`, r`$9$`, r`$14$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Deux boules rouges dans une urne`, prompt: r`Une urne contient une boule rouge et trois boules blanches. On y ajoute $2$ boules rouges, porte l'urne à $10$ boules au total en ajoutant des boules blanches, puis on tire une boule au hasard. Quelle est la probabilité d'obtenir une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Chapeaux et regroupements de deux`, prompt: r`On range au hasard $n$ chapeaux dans $n$ casiers numérotés, un par casier. On veut calculer $E(Y)$, où $Y$ compte les casiers contenant le chapeau du même numéro qu'eux. En regroupant les casiers par paires, on obtient $E(Y)$ sans calcul compliqué. Que vaut $E(Y)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$ si $n$ est pair et $0$ sinon`, r`$1$ pour tout $n\ge 1$`, r`$0$ pour tout $n\ge 1$`, r`$\dfrac{n}{2}$ pour tout $n\ge 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Ordre des grandeurs et décomposition en indicateurs`, prompt: r`On tire $5$ cartes au hasard, simultanément, dans un jeu de $32$ cartes contenant $4$ rois. Soit $X$ le nombre de rois tirés. En écrivant $X$ comme somme d'indicateurs, on peut calculer $E(X)$ sans la loi de $X$. Ranger par ordre croissant les nombres $E(X_1)$, $E(X)$ et $P(X=1)$, où $X_1$ est l'indicateur « la première carte tirée est un roi ».`, type: "qcm", options: [r`$E(X)=E(X_1)<P(X=1)$`, r`$E(X)=E(X_1)=P(X=1)$`, r`$E(X_1)<P(X=1)<E(X)$`, r`$P(X=1)<E(X)=E(X_1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Deux boules rouges sans remise : loi puis indicateurs`, prompt: r`Une urne contient initialement $1$ boule rouge et $3$ boules blanches. On y ajoute $2$ boules rouges, puis on complète l'urne avec des boules blanches pour qu'elle contienne $10$ boules en tout. On tire ensuite $2$ boules simultanément au hasard et on note $X$ le nombre de boules rouges obtenues. Donner l'espérance $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 6 },
    { title: r`Sommets actifs d'un hypercube et variance`, prompt: r`On choisit au hasard un sommet d'un cube de dimension $n$ ($2^n$ sommets équiprobables), codé par un $n$-uplet de $\{0,1\}^n$. On note $X$ le nombre de coordonnées égales à $1$. Déterminer $\mathrm{Var}(X)$ pour $n=16$ (on pourra calculer $E(X^2)$).`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-jeux-s0": [
    { title: r`Gain algébrique d'une loterie gagnante`, prompt: r`Un joueur paie une mise de $5$ € pour participer à une loterie. S'il gagne, il reçoit un lot d'une valeur de $12$ €. Quel est son gain algébrique, en euros, lorsqu'il gagne ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Espérance du gain sur un dé à six faces`, prompt: r`On lance un dé cubique équilibré. Un joueur mise $2$ € ; il reçoit $6$ € s'il obtient un $6$, et rien sinon. Quel est son gain algébrique moyen par partie, c'est-à-dire $E(G)$ ?`, type: "qcm", options: [r`$1$ €`, r`$-1$ €`, r`$\frac{2}{3}$ €`, r`$4$ €`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Gain moyen d'une roue à huit secteurs`, prompt: r`Une roue comporte $8$ secteurs équiprobables : $1$ secteur rapporte $24$ €, $2$ secteurs rapportent $8$ € et les $5$ autres ne rapportent rien. Un joueur paie une mise de $4$ €. Quelle est l'espérance $E(G)$ de son gain algébrique, en euros ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître un jeu équitable`, prompt: r`Un jeu de hasard a une espérance de gain algébrique égale à $0$ : $E(G) = 0$. Comment qualifie-t-on ce jeu ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["équitable"] }, difficulty: 1 },
    { title: r`Gain moyen d'une tombola à trois lots`, prompt: r`Une tombola vend $200$ billets au prix de $5$ € chacun. Les lots sont : $1$ billet gagnant un lot de $500$ €, $4$ billets gagnant chacun un lot de $100$ € et $10$ billets gagnant chacun un lot de $20$ €. Les autres billets ne rapportent rien. Quelle est l'espérance du gain algébrique, en euros, pour l'acheteur d'un billet ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Prévision de perte sur cinq cents parties`, prompt: r`Un jeu de hasard a une espérance de gain algébrique égale à $-0{,}4$ € par partie. Un joueur joue $500$ parties dans les mêmes conditions. Quelle prévision est la plus raisonnable ?`, type: "qcm", options: [r`une perte totale d'environ $200$ €`, r`un gain total d'environ $200$ €`, r`une perte totale d'environ $40$ €`, r`une perte totale d'environ $20$ €`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés du gain algébrique et de son espérance`, prompt: r`Dans un jeu de hasard, un joueur verse une mise $m$ puis reçoit un gain brut $B$ positif ou nul ; on note $G = B - m$ le gain algébrique. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le gain algébrique est donné par $G = B - m$.`, r`Un jeu est équitable lorsque $E(G) = m$.`, r`Si $E(G) < 0$, le jeu est favorable à l'organisateur.`, r`Si $E(G) > 0$, le jeu est défavorable au joueur.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Mise rendant un jeu équitable`, prompt: r`Une roue comporte $20$ secteurs équiprobables : $1$ secteur rapporte $100$ €, $4$ secteurs rapportent $20$ € et les $15$ autres ne rapportent rien. Quelle mise $m$, en euros, rend le jeu équitable ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Gain total espéré sur trois cents parties`, prompt: r`Une roue est partagée en $16$ secteurs équiprobables : $1$ secteur rapporte $80$ €, $5$ secteurs rapportent $16$ € et les $10$ autres ne rapportent rien. Un joueur paie une mise de $8$ € par partie. Quel gain total peut-il espérer sur $300$ parties ?`, type: "numeric", answer: { type: "numeric", value: 600 }, difficulty: 3 },
    { title: r`Nature d'un jeu avec un dé et deux lots`, prompt: r`Un joueur mise $4$ € puis lance un dé cubique équilibré. Il reçoit $10$ € s'il obtient un $6$, $4$ € s'il obtient un $4$ ou un $5$, et rien sinon. Quelle proposition décrit correctement le jeu ?`, type: "qcm", options: [r`$E(G) = 1$ : le jeu est favorable au joueur`, r`$E(G) = 0$ : le jeu est équitable`, r`$E(G) = -1$ : le jeu est défavorable au joueur`, r`$E(G) = -4$ : le jeu est défavorable au joueur`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Analyse d'un jeu avec un dé et deux gains`, prompt: r`Un joueur mise $5$ € puis lance un dé cubique équilibré. Il reçoit $20$ € s'il obtient un $6$, $5$ € s'il obtient un $5$, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'espérance du gain brut vaut $E(B) = \frac{25}{6}$ €.`, r`Le jeu est équitable.`, r`L'espérance du gain algébrique vaut $E(G) = -\frac{5}{6}$ €.`, r`Sur $600$ parties, le joueur peut espérer un gain total d'environ $500$ €.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Lot principal minimal pour un jeu favorable`, prompt: r`Une loterie vend $1000$ billets au prix de $5$ € chacun. Elle attribue un lot principal d'un montant $L$ (multiple de $100$ €), $10$ lots de $100$ € et $100$ lots de $10$ €. Aujourd'hui $L = 2000$ €. L'organisateur souhaite que le jeu devienne favorable au joueur. Quelle est la plus petite valeur possible de $L$, en euros ?`, type: "numeric", answer: { type: "numeric", value: 3100 }, difficulty: 3 },
    { title: r`Espérance du gain en fonction de la mise`, prompt: r`Un joueur mise $x$ € (avec $x \ge 0$) puis lance un dé cubique équilibré. Il reçoit $10$ € si le résultat est pair, $4$ € si le résultat est $1$ ou $3$, et rien s'il obtient $5$. Exprimer l'espérance du gain algébrique $E(G)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "19/3-x", variable: "x" }, difficulty: 4 },
    { title: r`Interpréter un jeu où l'on perd souvent`, prompt: r`Un joueur mise $10$ €. Il gagne $100$ € avec la probabilité $\frac{1}{10}$, $20$ € avec la probabilité $\frac{2}{10}$, et rien avec la probabilité $\frac{7}{10}$. Quelle proposition est exacte ?`, type: "qcm", options: [r`Le jeu est équitable, car il y a $7$ chances sur $10$ de ne rien gagner.`, r`Le jeu est défavorable au joueur, car il perd plus souvent qu'il ne gagne.`, r`Le jeu est favorable au joueur, avec $E(G) = 14$ €.`, r`Le jeu est favorable au joueur, avec $E(G) = 4$ €.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Gain moyen d'un jeu avec deux dés`, prompt: r`On lance deux dés cubiques équilibrés. Un joueur mise $4$ €. Il reçoit $18$ € si la somme des deux dés vaut $7$, $9$ € si elle vaut $11$, et rien sinon. Quel est son gain algébrique moyen par partie, en euros ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Nombre minimal de parties pour un bénéfice d'organisateur`, prompt: r`Un organisateur propose le jeu suivant : le joueur mise $5$ €, tire une carte au hasard dans un jeu de $32$ cartes et reçoit $20$ € pour un as, $8$ € pour un roi, $2$ € pour une dame, et rien pour les autres cartes. L'organisateur souhaite que son bénéfice moyen dépasse $1000$ €. Quel est le nombre minimal de parties qu'il doit organiser ?`, type: "numeric", answer: { type: "numeric", value: 801 }, difficulty: 4 },
    { title: r`Espérance du gain avec deux dés et mise variable`, prompt: r`Un joueur mise $x$ € (avec $x \ge 0$) puis lance deux dés cubiques équilibrés. Il reçoit $24$ € si les deux dés affichent le même nombre, $9$ € si la somme des deux dés vaut $7$, et rien dans les autres cas. Exprimer l'espérance du gain algébrique $E(G)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "11/2-x", variable: "x" }, difficulty: 5 },
    { title: r`Analyse complète d'une roue à douze secteurs`, prompt: r`Une roue est partagée en $12$ secteurs égaux. Un joueur paie une mise de $4$ € puis fait tourner la roue : $1$ secteur rapporte $36$ €, $2$ secteurs rapportent $12$ €, $3$ secteurs rapportent $4$ € et les $6$ autres ne rapportent rien. Quelle proposition est vraie ?`, type: "qcm", options: [r`Le jeu est équitable.`, r`Le jeu est favorable au joueur : sur $50$ parties, il peut espérer gagner environ $100$ €.`, r`Le jeu est défavorable au joueur : il ne gagne rien dans $6$ secteurs sur $12$.`, r`Le jeu est favorable au joueur, avec un gain moyen de $6$ € par partie.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Analyse d'un jeu avec deux dés et perte prévisible`, prompt: r`Un joueur mise $5$ € puis lance deux dés cubiques équilibrés. Il reçoit $20$ € si la somme vaut $2$ ou $12$, $10$ € si la somme vaut $3$ ou $11$, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le jeu est favorable au joueur.`, r`L'espérance du gain brut vaut $E(B) = \frac{20}{9}$ €.`, r`Sur $90$ parties, le joueur peut espérer une perte totale d'environ $250$ €.`, r`L'espérance du gain algébrique vaut $E(G) = -\frac{5}{9}$ €.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
    { title: r`Nature d'un jeu où l'on gagne dans plus d'un cas sur deux`, prompt: r`Une roue comporte $9$ secteurs équiprobables : $2$ secteurs rapportent $12$ €, $3$ secteurs rapportent $5$ € et les $4$ autres ne rapportent rien. Un joueur paie une mise de $5$ €. Ce jeu est-il favorable au joueur, défavorable au joueur ou équitable ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["défavorable"] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-jeux-s2": [
    { title: r`Comparer deux paris par l'espérance de gain`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $4$ €. La stratégie A lui rapporte $10$ € brut avec la probabilité $\frac{1}{2}$, et rien sinon. La stratégie B lui rapporte $25$ € brut avec la probabilité $\frac{1}{8}$, et rien sinon. Quelle stratégie a la plus grande espérance de gain, et quelle est la valeur de cette espérance ?`, type: "qcm", options: [r`La stratégie B, avec une espérance de gain de $3{,}125$ €.`, r`La stratégie A, avec une espérance de gain de $1$ €.`, r`La stratégie A, avec une espérance de gain de $5$ €.`, r`La stratégie B, avec une espérance de gain de $0{,}875$ €.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de gain d'une loterie à trois lots`, prompt: r`Un billet de loterie coûte $3$ €. Il donne droit à un gain brut de $20$ € avec la probabilité $\frac{1}{20}$, de $5$ € avec la probabilité $\frac{1}{4}$, et à aucun gain sinon. On note $G$ le gain algébrique du joueur. Calculer l'espérance $E(G)$.`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 1 },
    { title: r`Classer un jeu à partir de son espérance`, prompt: r`Un jeu de foire coûte $2$ € par partie. On note $B$ le gain brut et on admet que $E(B) = 2{,}40$ €. Pour le joueur, ce jeu est-il favorable, défavorable ou équitable ? Répondre par l'un de ces trois mots.`, type: "short", answer: { type: "short", accepted: ["favorable", "jeu favorable", "favorable au joueur"] }, difficulty: 1 },
    { title: r`Espérance et dispersion : reconnaître les bonnes affirmations`, prompt: r`Parmi les affirmations suivantes sur la comparaison de stratégies, lesquelles sont vraies ?`, type: "multi", options: [r`À mises comparables, la stratégie dont l'espérance de gain est la plus élevée est la plus intéressante à long terme.`, r`L'espérance de gain mesure la dispersion des gains autour de leur moyenne.`, r`Deux stratégies peuvent avoir la même espérance de gain et des risques très différents.`, r`La variance et l'écart type mesurent la dispersion des gains.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Écart type d'un gain algébrique`, prompt: r`Une stratégie consiste à miser $5$ €. Le joueur reçoit $11$ € brut avec la probabilité $\frac{1}{2}$, et rien sinon. On note $G$ son gain algébrique. Calculer l'écart type $\sigma(G)$.`, type: "numeric", answer: { type: "numeric", value: 5.5 }, difficulty: 2 },
    { title: r`Même espérance, choisir la stratégie la moins risquée`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $3$ €. La stratégie A rapporte $8$ € brut avec la probabilité $\frac{1}{2}$, et rien sinon. La stratégie B rapporte $32$ € brut avec la probabilité $\frac{1}{8}$, et rien sinon. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La stratégie B est moins risquée, car son gain maximal est plus élevé.`, r`Les deux stratégies ont le même risque, car leur espérance de gain est égale.`, r`La stratégie A est moins risquée que B, car son écart type est plus petit.`, r`La stratégie A est la plus rentable, car son espérance de gain est la plus grande.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Mise rendant un jeu équitable`, prompt: r`On lance un dé équilibré à six faces. Un joueur reçoit $12$ € brut s'il obtient un $6$, $3$ € brut s'il obtient $4$ ou $5$, et rien sinon. Quelle mise $m$ (en euros) faut-il payer pour que le jeu soit équitable ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Comparer l'étendue des gains de deux stratégies`, prompt: r`Deux stratégies ont la même mise et la même espérance de gain. Les gains algébriques possibles sont $+5$ € ou $-2$ € pour la stratégie A, et $+18$ € ou $-2$ € pour la stratégie B. Laquelle a l'étendue des gains la plus petite ? Répondre par A ou B.`, type: "short", answer: { type: "short", accepted: ["A", "stratégie A", "la stratégie A"] }, difficulty: 2 },
    { title: r`Variance d'un gain algébrique à trois issues`, prompt: r`Un joueur mise $4$ €. Il reçoit $16$ € brut avec la probabilité $\frac{1}{8}$, $6$ € brut avec la probabilité $\frac{1}{4}$, et rien sinon. On note $G$ son gain algébrique. Calculer la variance $V(G)$.`, type: "numeric", answer: { type: "numeric", value: 28.75 }, difficulty: 3 },
    { title: r`Deux stratégies de même espérance : analyser les propositions`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $3$ €. La stratégie A rapporte $8$ € brut avec la probabilité $\frac{1}{2}$, et rien sinon. La stratégie B rapporte $40$ € brut avec la probabilité $\frac{1}{10}$, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les deux stratégies ont la même espérance de gain, égale à $1$ €.`, r`La stratégie A est moins risquée que la stratégie B, car son écart type est plus petit.`, r`Pour un très grand nombre de parties, la stratégie B est nettement plus intéressante que la stratégie A, car son gain maximal est plus élevé.`, r`La probabilité de perdre la mise est plus grande avec la stratégie B qu'avec la stratégie A.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Variance d'un gain en fonction de la probabilité de succès`, prompt: r`Une stratégie consiste à miser $4$ €. Le joueur reçoit $10$ € brut avec la probabilité $p$ (où $0 < p < 1$), et rien sinon. On note $G$ son gain algébrique. Exprimer la variance $V(G)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "100*p*(1-p)", variable: "p" }, difficulty: 3 },
    { title: r`Effet d'une hausse de la mise sur l'espérance et l'écart type`, prompt: r`Un joueur mise $5$ € pour une stratégie dont le gain algébrique est $G$. Il décide d'augmenter sa mise de $1$ €, les gains bruts restant identiques ; son nouveau gain algébrique est donc $G' = G - 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`L'espérance de gain diminue de $1$ € et l'écart type reste inchangé.`, r`L'espérance de gain diminue de $1$ € et l'écart type diminue aussi.`, r`L'espérance de gain reste inchangée et la variance augmente de $1$.`, r`L'espérance de gain diminue de $1$ € et la variance diminue de $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Stratégie dominante : espérance et variance`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $5$ €. La stratégie A rapporte $9$ € brut avec la probabilité $\frac{1}{2}$, $4$ € brut avec la probabilité $\frac{1}{4}$, et rien sinon. La stratégie B rapporte $20$ € brut avec la probabilité $\frac{1}{4}$, et rien sinon. Calculer l'espérance de gain et la variance de chaque stratégie, puis donner la variance de la stratégie qui domine l'autre (celle qui a à la fois la plus grande espérance de gain et le plus petit risque).`, type: "numeric", answer: { type: "numeric", value: 14.25 }, difficulty: 4 },
    { title: r`Choisir une stratégie pour un grand nombre de parties`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $2$ €. La stratégie A rapporte $6$ € brut avec la probabilité $\frac{1}{2}$, et rien sinon. La stratégie B rapporte $35$ € brut avec la probabilité $\frac{1}{10}$, et rien sinon. Ce joueur souhaite répéter le jeu un très grand nombre de fois et choisit la stratégie d'espérance de gain la plus élevée. Quelle stratégie choisit-il, et quel est l'écart type de son gain algébrique ?`, type: "qcm", options: [r`La stratégie A, avec un écart type de $3$.`, r`La stratégie B, avec un écart type de $10{,}5$.`, r`La stratégie A, avec un écart type de $9$.`, r`La stratégie B, avec un écart type de $110{,}25$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deux stratégies sur un lancer de dé`, prompt: r`On lance un dé équilibré à six faces. Un joueur a le choix entre deux stratégies, chacune avec une mise de $3$ €. La stratégie A rapporte $9$ € brut si le dé montre un $6$, et rien sinon. La stratégie B rapporte $5$ € brut si le dé montre un nombre pair, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La stratégie B a une espérance de gain plus élevée que la stratégie A.`, r`La stratégie A est équitable, car son gain maximal est élevé.`, r`La stratégie B est moins risquée que la stratégie A, car son écart type est plus petit.`, r`Les deux stratégies sont défavorables au joueur.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Variance d'un gain en fonction du montant du gros lot`, prompt: r`Un joueur mise $2$ €. Il gagne avec la probabilité $\frac{1}{10}$ ; en cas de gain, il reçoit $10x$ € brut, où $x$ est un réel strictement positif, et sinon il ne reçoit rien. On note $G$ son gain algébrique. Exprimer la variance $V(G)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "9*x^2", variable: "x" }, difficulty: 4 },
    { title: r`Répartir sa mise sur deux parties indépendantes`, prompt: r`Un joueur dispose de $6$ € et hésite entre deux façons de les engager. Stratégie 1 : il mise les $6$ € sur un seul pari et gagne $15$ € brut avec la probabilité $\frac{1}{2}$, sinon rien. Stratégie 2 : il répartit ses $6$ € en deux mises de $3$ € sur deux parties indépendantes d'un même jeu ; à chaque partie, il gagne $8$ € brut avec la probabilité $\frac{1}{2}$, sinon rien. Quelle est la variance du gain algébrique de la stratégie la plus intéressante à long terme (celle dont l'espérance de gain est la plus élevée) ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 5 },
    { title: r`Variance maximale d'une stratégie paramétrée`, prompt: r`Une stratégie consiste à miser $3$ €. Le joueur reçoit $12$ € brut avec la probabilité $p$ (où $0 < p < 1$), et rien sinon. On note $G$ son gain algébrique. Exprimer $V(G)$ en fonction de $p$, puis déterminer la valeur maximale de la variance $V(G)$ lorsque $p$ décrit $]0\,;\,1[$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 5 },
    { title: r`Étude complète d'un jeu avec mise variable`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules blanches, indiscernables au toucher. Un joueur paie une mise $m$ € (où $m > 0$) puis tire une boule au hasard : si elle est rouge, il reçoit $12$ € brut ; si elle est blanche, il reçoit $3$ € brut. On note $B$ le gain brut et $G = B - m$ le gain algébrique. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le jeu est équitable pour $m = 6{,}6$ €.`, r`Pour $m = 5$ €, l'espérance de gain vaut $1{,}6$ €.`, r`Lorsque le jeu est équitable, la variance de $G$ est nulle.`, r`La variance de $G$ est indépendante de la mise $m$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse : lancer de deux dés et jeu équitable`, prompt: r`Un organisateur propose le jeu suivant. Le joueur paie une mise de $4$ €, puis lance deux dés équilibrés à six faces. S'il obtient un double (les deux dés affichent le même chiffre), il reçoit $20$ € brut ; sinon, il reçoit $2$ € brut. On note $G$ le gain algébrique. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Le jeu est équitable, car la probabilité d'un double vaut $\frac{1}{6}$.`, r`L'espérance de gain algébrique vaut $5$ € et l'écart type vaut $3\sqrt{5}$ €.`, r`Le jeu est défavorable au joueur, car la probabilité de gagner est inférieure à $\frac{1}{2}$.`, r`L'espérance de gain algébrique vaut $1$ € et la variance de $G$ vaut $45$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-jeux-s3": [
    { title: r`Espérance du gain algébrique d'un billet de loterie`, prompt: r`Un billet de loterie coûte $5$ €. Il rapporte un gain brut de $12$ € avec la probabilité $\dfrac{1}{4}$, et aucun gain sinon. Calculer l'espérance du gain algébrique de ce billet, en euros.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Analyser un jeu à forte probabilité de gain`, prompt: r`Un jeu consiste à verser une mise de $3$ € puis à recevoir $4$ € avec la probabilité $\dfrac{1}{2}$, et rien sinon. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le jeu est favorable au joueur, car il gagne une fois sur deux.`, r`Le jeu est équitable, car $E(G)=0$.`, r`Le jeu est défavorable au joueur, car $E(G)=-1$ €.`, r`Le jeu est favorable au joueur, car $E(G)=1$ €.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Un jeu équitable garantit-il de ne pas perdre ?`, prompt: r`Vrai ou faux : dans un jeu équitable, c'est-à-dire tel que $E(G) = 0$, un joueur qui ne dispute qu'une seule partie est certain de ne pas perdre d'argent. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Marge moyenne d'un organisateur de loterie`, prompt: r`Un organisateur vend $2\,000$ billets au prix de $5$ € chacun. Pour un billet, le gain brut moyen est de $4{,}20$ €. Quelle est la marge moyenne totale de l'organisateur sur la vente des $2\,000$ billets, en euros ?`, type: "numeric", answer: { type: "numeric", value: 1600 }, difficulty: 1 },
    { title: r`Marge moyenne d'un assureur par contrat`, prompt: r`Une compagnie d'assurance garantit des vélos d'une valeur de $800$ €. La probabilité qu'un vélo soit volé dans l'année est $0{,}05$. La prime annuelle est fixée à $60$ €. Quelle est la marge moyenne annuelle de l'assureur par contrat ?`, type: "qcm", options: [r`$-20$ €`, r`$40$ €`, r`$60$ €`, r`$20$ €`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Espérance de gain algébrique d'un assuré`, prompt: r`Un assureur propose une prime annuelle de $90$ € pour couvrir un appareil photo d'une valeur de $1\,500$ €. La probabilité que l'appareil soit volé dans l'année est $0{,}04$. Calculer l'espérance du gain algébrique de l'assuré, c'est-à-dire l'indemnité moyenne reçue diminuée de la prime payée, en euros.`, type: "numeric", answer: { type: "numeric", value: -30 }, difficulty: 2 },
    { title: r`Espérance et décision : répétition ou partie unique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Sur un grand nombre de parties identiques, un joueur a intérêt à choisir la stratégie d'espérance de gain maximale.`, r`Pour une partie unique, l'espérance de gain permet de prédire exactement le résultat de la partie.`, r`Deux joueurs raisonnables peuvent faire des choix différents devant le même jeu selon leur aversion au risque.`, r`Un jeu d'espérance de gain positive garantit de gagner de l'argent dès la première partie.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Espérance du gain algébrique en fonction de la mise`, prompt: r`Un joueur mise $m$ euros, où $m$ est un réel positif, pour participer à un jeu. Il reçoit un gain brut de $10$ € avec la probabilité $\dfrac{1}{5}$, de $4$ € avec la probabilité $\dfrac{1}{2}$, et rien sinon. Exprimer l'espérance du gain algébrique $E(G)$ en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "4-m", variable: "m" }, difficulty: 2 },
    { title: r`Mise minimale pour une marge imposée`, prompt: r`Un organisateur veut vendre des tickets de loterie. Chaque ticket rapporte un gain brut de $20$ € avec la probabilité $\dfrac{1}{20}$, de $5$ € avec la probabilité $\dfrac{1}{10}$, et rien sinon. Il souhaite que sa marge moyenne par ticket soit d'au moins $0{,}60$ €. Quelle est la mise minimale, en euros, à fixer pour chaque ticket ?`, type: "numeric", answer: { type: "numeric", value: 2.1 }, difficulty: 3 },
    { title: r`Repérer les raisonnements faux sur l'espérance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un jeu où l'on gagne avec une probabilité de $0{,}9$ est nécessairement favorable au joueur.`, r`Pour savoir si un jeu est favorable au joueur, il faut comparer l'espérance du gain brut à la mise.`, r`Si $E(G)=0$, le jeu est équitable : sur un grand nombre de parties, gains et pertes se compensent en moyenne.`, r`Une espérance de gain n'a de sens que si l'on précise la mise du jeu.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Marge totale d'un assureur sur 3000 contrats`, prompt: r`Une compagnie d'assurance couvre $3\,000$ contrats. Chaque contrat est vendu avec une prime annuelle de $120$ €. Les sinistres se répartissent ainsi : $2\,\%$ des contrats donnent lieu à un remboursement de $2\,500$ €, $6\,\%$ des contrats à un remboursement de $400$ €, et les autres contrats ne donnent lieu à aucun remboursement. Calculer la marge moyenne totale de l'assureur sur les $3\,000$ contrats, en euros.`, type: "numeric", answer: { type: "numeric", value: 138000 }, difficulty: 3 },
    { title: r`Analyser une loterie à 3 euros le ticket`, prompt: r`Un organisateur vend des tickets de loterie à $3$ €. Chaque ticket donne un gain brut de $15$ € avec la probabilité $\dfrac{1}{15}$, de $3$ € avec la probabilité $\dfrac{1}{5}$, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'espérance du gain algébrique du joueur est $-1{,}40$ €.`, r`Le jeu est équitable.`, r`Sur $2\,500$ tickets vendus, la marge moyenne de l'organisateur est de $3\,500$ €.`, r`La probabilité qu'un ticket soit gagnant est de $\dfrac{1}{5}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Comparer deux stratégies sur 300 parties`, prompt: r`Un joueur hésite entre deux stratégies, toutes deux avec une mise de $4$ € par partie. Avec la stratégie A, il reçoit un gain brut de $40$ € avec la probabilité $0{,}15$, de $8$ € avec la probabilité $0{,}25$, et rien sinon. Avec la stratégie B, il reçoit un gain brut de $14$ € avec la probabilité $0{,}5$, et rien sinon. Quel gain total moyen peut-il espérer sur $300$ parties en choisissant la stratégie d'espérance de gain maximale ?`, type: "numeric", answer: { type: "numeric", value: 1200 }, difficulty: 4 },
    { title: r`Assurance : espérance et aversion au risque`, prompt: r`Deux personnes disposent chacune d'une fortune de $1\,000$ €, dont un objet d'une valeur de $900$ € qu'elles hésitent à assurer pour une prime de $50$ € par an. La probabilité que l'objet soit volé dans l'année est $0{,}05$. La personne X est très attachée à la sécurité ; la personne Y est joueuse et peu averse au risque. Quelle analyse est correcte ?`, type: "qcm", options: [r`L'espérance de gain de l'assuré vaut $-5$ € ; X peut néanmoins accepter l'assurance pour éviter le risque rare et lourd de perdre $900$ €, tandis que Y peut refuser.`, r`L'assurance est un jeu équitable, car $900 \times 0{,}05 = 45$.`, r`Les deux personnes ont nécessairement tort de refuser l'assurance, car l'espérance de gain de l'assuré est négative.`, r`Les deux personnes ont nécessairement tort d'accepter l'assurance, car l'espérance de gain de l'assuré est négative.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Marge d'un assureur avec franchise`, prompt: r`Un assureur couvre un matériel d'une valeur de $2\,000$ €. La probabilité qu'un sinistre survienne dans l'année est $0{,}06$. Le contrat prévoit une franchise de $200$ € : en cas de sinistre, l'assureur ne rembourse que $1\,800$ €. La prime annuelle est de $150$ €. Calculer la marge moyenne annuelle de l'assureur par contrat, en euros.`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 4 },
    { title: r`Analyser la marge d'une tombola`, prompt: r`Un club organise une tombola : $500$ billets sont vendus $2$ € chacun. Les lots sont $2$ lots de $100$ €, $20$ lots de $15$ € et $30$ lots de $5$ €. Chaque billet gagne au plus un lot. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'espérance du gain brut d'un billet est $2{,}30$ €.`, r`Sur $500$ billets vendus, la marge moyenne du club est de $350$ €.`, r`Le jeu est équitable pour le joueur.`, r`L'espérance du gain algébrique d'un joueur est $+0{,}70$ €.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Loterie de cartes : marge proportionnelle à la mise`, prompt: r`Un organisateur prépare une loterie dont chaque ticket est associé à une carte tirée au hasard dans un jeu de $32$ cartes ($8$ cœurs, $8$ carreaux, $8$ trèfles, $8$ piques). Chaque as rapporte un gain brut de $10$ € et chaque carte de cœur rapporte un gain brut de $4$ € ; un as de cœur rapporte donc $14$ € au total. Les autres cartes ne rapportent rien. L'organisateur fixe la mise $m$ de façon que sa marge moyenne par ticket représente exactement $25\,\%$ de la mise. Quelle est cette mise $m$, en euros ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Dé relancé une fois : quelle stratégie choisir ?`, prompt: r`Un joueur lance un dé équilibré à six faces numérotées de $1$ à $6$. Après avoir vu le résultat, il peut soit le conserver, soit relancer le dé une seule fois et conserver alors le résultat du second lancer. Son gain brut, en euros, est égal au numéro de la face conservée. Pour maximiser son espérance de gain, quelle stratégie doit-il adopter et quel gain brut moyen maximal peut-il espérer par partie ? Donner ce gain moyen en euros.`, type: "numeric", answer: { type: "numeric", value: 4.25 }, difficulty: 5 },
    { title: r`Jeu télévisé : deux formules au choix`, prompt: r`Un jeu télévisé propose à un candidat de choisir entre deux formules, chacune avec une mise de $5$ €. Avec la formule A, le candidat gagne $20$ € (brut) avec la probabilité $\dfrac{1}{4}$, et rien sinon. Avec la formule B, il gagne $8$ € (brut) avec la probabilité $\dfrac{1}{2}$, et rien sinon. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La formule A est équitable, car son espérance de gain algébrique est nulle.`, r`La formule B a une espérance de gain algébrique de $-1$ €.`, r`La formule B est préférable à la formule A, car elle permet de gagner plus souvent.`, r`Sur $400$ parties, un joueur choisissant la formule A peut espérer un gain total nul, tandis qu'avec la formule B il perdrait en moyenne $400$ €.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Mutuelle : coût moyen, prime et marge sur 5000 contrats`, prompt: r`Une mutuelle assure des vélos électriques d'une valeur de $1\,800$ €. Pour chaque contrat, la probabilité de vol dans l'année est $0{,}05$ et la probabilité d'une dégradation sans vol est $0{,}10$. En cas de vol, la mutuelle rembourse $1\,800$ € ; en cas de dégradation sans vol, elle rembourse en moyenne $300$ €. Ces deux cas sont exclusifs. La mutuelle fixe finalement la prime annuelle à $150$ €. Calculer la marge moyenne totale de la mutuelle sur $5\,000$ contrats, en euros.`, type: "numeric", answer: { type: "numeric", value: 150000 }, difficulty: 6 },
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
  "1re-variables-aleatoires-linearite-s0": [
    r`**Étape 1 — Identifier la loi de $X$.**
Les cinq secteurs ont la même aire, donc la roue s'arrête sur chacun avec la probabilité $\frac{1}{5}$. La valeur $4$ est obtenue par deux secteurs distincts, d'où
$$P(X=2)=\frac{1}{5},\quad P(X=4)=\frac{2}{5},\quad P(X=6)=\frac{1}{5},\quad P(X=9)=\frac{1}{5}.$$
On vérifie que la somme de ces probabilités vaut $1$.

**Étape 2 — Appliquer la définition de l'espérance.**
$$E(X)=2\times\frac{1}{5}+4\times\frac{2}{5}+6\times\frac{1}{5}+9\times\frac{1}{5}=\frac{2+8+6+9}{5}=\frac{25}{5}=5.$$

**Étape 3 — Vérifier la cohérence.**
La plus petite valeur prise par $X$ est $2$ et la plus grande est $9$ ; on a bien $2 \le 5 \le 9$.

> **Conclusion.** L'espérance est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la définition.**
L'espérance est la moyenne pondérée des valeurs par leurs probabilités :
$$E(X)=0\times 0{,}3+10\times 0{,}7=0+7=7.$$

**Étape 2 — Éliminer les autres propositions.**
A ($3$) correspond à $10\times 0{,}3$ : on a multiplié par la mauvaise probabilité. C ($5$) est la moyenne non pondérée $\frac{0+10}{2}$, qui ignore les probabilités. D ($10$) est la plus grande valeur prise par $X$, et non son espérance.

**Étape 3 — Interpréter.**
Comme $X$ vaut $10$ dans $70\,\%$ des cas, la moyenne à long terme vaut $7$. Remarquons que $7$ n'est pas une valeur prise par $X$.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Se souvenir de la définition.**
L'espérance $E(X)=\sum_{i=1}^{n} x_i p_i$ est une moyenne pondérée. Rien n'oblige cette moyenne à figurer parmi les valeurs $x_i$ prises par $X$.

**Étape 2 — Chercher un contre-exemple.**
On lance un dé tétraédrique équilibré numéroté $1$, $2$, $3$, $4$ et l'on note $X$ le numéro obtenu. Chaque valeur a pour probabilité $\frac{1}{4}$, donc
$$E(X)=\frac{1+2+3+4}{4}=\frac{10}{4}=2{,}5.$$
Or aucune face ne porte le numéro $2{,}5$ : la valeur $2{,}5$ n'est pas prise par $X$.

**Étape 3 — Conclure.**
L'affirmation est donc fausse : l'espérance est une moyenne à long terme, elle ne correspond pas nécessairement à une issue possible de l'expérience.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier les propositions B, C et D.**
B est vraie : si toutes les valeurs $x_i$ sont positives et les probabilités $p_i$ aussi, alors chaque produit $x_i p_i$ est positif, donc la somme $E(X)$ l'est aussi.
C est vraie : pour tout $i$, $m \le x_i \le M$, donc en multipliant par $p_i \ge 0$ puis en sommant, $m\sum p_i \le E(X) \le M\sum p_i$, c'est-à-dire $m \le E(X) \le M$.
D est vraie : si $X \le Y$, chaque terme $(y_i-x_i)p_i$ de la différence $E(Y)-E(X)$ est positif ou nul, donc $E(X) \le E(Y)$.

**Étape 2 — Réfuter la proposition A.**
Si $X$ est constante égale à $-4$, alors $E(X)=-4\times 1=-4$ et non $4$ : la proposition A commet une erreur de signe.

**Étape 3 — Vérifier.**
Les trois propriétés B, C et D sont celles du cours sur les moyennes pondérées par des probabilités positives de somme $1$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $X \ge 0$, alors $E(X) \ge 0$. », la proposition C : « Si $m$ et $M$ sont la plus petite et la plus grande valeurs prises par $X$, alors $m \le E(X) \le M$. » et la proposition D : « Si $X \le Y$ valeur par valeur, alors $E(X) \le E(Y)$. ».`,
    r`**Étape 1 — Déterminer la loi de $X$.**
Les cinq faces $1,2,3,4,5$ sont équiprobables et la somme de leurs probabilités vaut $1-\frac{1}{3}=\frac{2}{3}$. Chacune a donc pour probabilité
$$\frac{\frac{2}{3}}{5}=\frac{2}{15}.$$
Ainsi $P(X=6)=\frac{1}{3}=\frac{5}{15}$ et $P(X=k)=\frac{2}{15}$ pour $k$ allant de $1$ à $5$. On vérifie : $5\times\frac{2}{15}+\frac{5}{15}=1$.

**Étape 2 — Calculer l'espérance.**
$$E(X)=\frac{2}{15}(1+2+3+4+5)+\frac{1}{3}\times 6=\frac{2}{15}\times 15+2=2+2=4.$$

**Étape 3 — Vérifier.**
$E(X)=4$ est bien compris entre la plus petite valeur $1$ et la plus grande valeur $6$. Le résultat est supérieur à $3{,}5$, ce qui est cohérent avec la face $6$ favorisée.

> **Conclusion.** L'espérance est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer les valeurs de $G$.**
L'urne contient $4$ boules, dont une rouge : la probabilité de tirer la boule rouge est $\frac{1}{4}$. Si elle sort, le joueur reçoit $8$ € après avoir misé $2$ €, donc $G=8-2=6$. Sinon, avec la probabilité $\frac{3}{4}$, il perd sa mise : $G=-2$.

**Étape 2 — Calculer l'espérance.**
$$E(G)=6\times\frac{1}{4}+(-2)\times\frac{3}{4}=\frac{6}{4}-\frac{6}{4}=0.$$

**Étape 3 — Éliminer les autres propositions.**
A ($1{,}5$) est le calcul $6\times\frac{1}{4}$ : on oublie le cas perdant. B ($2$) est l'espérance du gain brut $8\times\frac{1}{4}=2$, sans déduire la mise. D ($0{,}5$) vient de $8\times\frac{1}{4}-2\times\frac{3}{4}$ : on a oublié de retirer la mise du gain de $8$ €. Ici $E(G)=0$ : le jeu est équitable.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Déterminer les valeurs possibles du gain net.**
Un ticket coûte $2$ €. Les gains nets possibles sont donc $500-2=498$ €, $50-2=48$ €, $10-2=8$ € et $0-2=-2$ €. Sur les $1000$ tickets équiprobables, leurs probabilités sont respectivement $\frac{1}{1000}$, $\frac{9}{1000}$, $\frac{40}{1000}$ et $\frac{950}{1000}$.

**Étape 2 — Calculer l'espérance.**
$$E(G)=\frac{498\times 1+48\times 9+8\times 40-2\times 950}{1000}=\frac{498+432+320-1900}{1000}=\frac{-650}{1000}=-0{,}65.$$

**Étape 3 — Interpréter.**
En moyenne, un joueur perd $0{,}65$ € par ticket acheté : la loterie est défavorable aux joueurs. C'est cohérent avec le fait que la somme des lots ($1350$ €) est inférieure à la recette des $1000$ tickets ($2000$ €).

> **Conclusion.** L'espérance du gain net est $\boxed{-0.65}$.`,
    r`**Étape 1 — Vérifier qu'il s'agit bien d'une loi de probabilité.**
Les probabilités $\frac{4}{5}$ et $\frac{1}{5}$ sont positives et leur somme vaut $1$. La variable $X$ prend donc bien les valeurs $0$ et $x$ avec ces probabilités.

**Étape 2 — Appliquer la définition de l'espérance.**
$$E(X)=0\times\frac{4}{5}+x\times\frac{1}{5}=\frac{x}{5}.$$

**Étape 3 — Contrôler le résultat.**
Pour $x>0$, on a bien $0 \le E(X) \le x$, puisque $E(X)=\frac{x}{5}$ est compris entre les deux valeurs prises par $X$. Par exemple, si $x=20$, alors $E(X)=4$, ce qui est cohérent avec $P(X=20)=\frac{1}{5}$ : $20\times\frac{1}{5}=4$.

> **Conclusion.** L'espérance vaut $\boxed{x/5}$.`,
    r`**Étape 1 — Écrire l'espérance en fonction de $x$.**
Les probabilités sont positives et leur somme vaut $\frac{1}{2}+\frac{1}{4}+\frac{1}{4}=1$. Par définition,
$$E(X)=1\times\frac{1}{2}+4\times\frac{1}{4}+x\times\frac{1}{4}=\frac{1}{2}+1+\frac{x}{4}=\frac{6+x}{4}.$$

**Étape 2 — Résoudre l'équation $E(X)=5$.**
$$\frac{6+x}{4}=5 \iff 6+x=20 \iff x=14.$$

**Étape 3 — Vérifier.**
Avec $x=14$, on a $E(X)=\frac{1}{2}+1+\frac{14}{4}=\frac{1}{2}+1+3{,}5=5$. De plus $14$ est bien distinct de $1$ et de $4$, et $1 \le 5 \le 14$ : le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $x=\boxed{14}$.`,
    r`**Étape 1 — Déterminer la loi de $G$.**
L'urne contient $8$ boules, dont $3$ blanches et $5$ noires. Donc $P(G=4)=\frac{3}{8}$ et $P(G=-1)=\frac{5}{8}$. On vérifie que $\frac{3}{8}+\frac{5}{8}=1$.

**Étape 2 — Calculer l'espérance.**
$$E(G)=4\times\frac{3}{8}+(-1)\times\frac{5}{8}=\frac{12}{8}-\frac{5}{8}=\frac{7}{8}.$$

**Étape 3 — Éliminer les autres propositions.**
B ($\frac{3}{8}$) est la probabilité de gagner, pas une espérance. C ($-\frac{5}{8}$) vient de $(-1)\times\frac{5}{8}$ : on a oublié le gain. D ($\frac{3}{2}$) est le calcul $4\times\frac{3}{8}$ seul, qui oublie la perte de $1$ €. Enfin $\frac{7}{8}=0{,}875$ est bien compris entre $-1$ et $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{7}{8}$ ».`,
    r`**Étape 1 — Analyser l'implication.**
Le cours donne le sens direct : si $X \le Y$ valeur par valeur, alors $E(X) \le E(Y)$. La question porte sur la réciproque : comparer les espérances ne permet pas, en général, de comparer les variables issue par issue.

**Étape 2 — Construire un contre-exemple.**
Soit $X$ la variable qui vaut $0$ avec la probabilité $\frac{1}{2}$ et $10$ avec la probabilité $\frac{1}{2}$. Alors
$$E(X)=0\times\frac{1}{2}+10\times\frac{1}{2}=5.$$
Soit $Y$ la variable constante égale à $6$. Alors $E(Y)=6$, donc $E(X)=5 \le 6=E(Y)$. Pourtant, lorsque $X$ prend la valeur $10$, on a $X=10>6=Y$ : l'inégalité $X \le Y$ est fausse pour cette issue.

**Étape 3 — Conclure.**
L'implication réciproque n'est pas vraie : seule l'implication « $X \le Y \Rightarrow E(X) \le E(Y)$ » est garantie par le cours.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser l'encadrement $m \le E(X) \le M$.**
Notons $m$ la plus petite valeur prise par $X$ et $M$ la plus grande. Le cours donne $m \le E(X) \le M$, soit ici $m \le 4 \le M$. Donc $M \ge 4$ et $m \le 4$ : les affirmations A et B sont nécessairement vraies.

**Étape 2 — Réfuter C par un contre-exemple.**
Soit $X$ prenant les valeurs $3$ et $5$ avec la probabilité $\frac{1}{2}$ chacune. Alors $E(X)=3\times\frac{1}{2}+5\times\frac{1}{2}=4$, mais $P(X=4)=0$ : C est fausse.

**Étape 3 — Réfuter D par un contre-exemple.**
Soit $X$ prenant la valeur $-2$ avec la probabilité $\frac{1}{3}$ et la valeur $7$ avec la probabilité $\frac{2}{3}$. Alors $E(X)=-2\times\frac{1}{3}+7\times\frac{2}{3}=\frac{-2+14}{3}=4$, alors que $X$ prend une valeur négative : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La plus grande valeur prise par $X$ est supérieure ou égale à $4$. » et la proposition B : « La plus petite valeur prise par $X$ est inférieure ou égale à $4$. ».`,
    r`**Étape 1 — Déterminer $p$ et $q$ avec la condition $\sum p_i=1$.**
La somme des probabilités des six faces vaut $1$ :
$$3p+3q=1.$$
Comme $q=3p$, on obtient $3p+9p=1$, soit $12p=1$, donc
$$p=\frac{1}{12} \qquad\text{et}\qquad q=3p=\frac{1}{4}.$$

**Étape 2 — Calculer l'espérance.**
Les faces $1,2,3$ ont la probabilité $\frac{1}{12}$ et les faces $4,5,6$ la probabilité $\frac{1}{4}=\frac{3}{12}$ :
$$E(X)=\frac{1+2+3}{12}+\frac{4+5+6}{4}=\frac{6}{12}+\frac{15}{4}=\frac{1}{2}+\frac{15}{4}=\frac{17}{4}=4{,}25.$$

**Étape 3 — Vérifier.**
La somme des probabilités vaut $3\times\frac{1}{12}+3\times\frac{1}{4}=\frac{1}{4}+\frac{3}{4}=1$, et $E(X)=4{,}25$ est bien compris entre $1$ et $6$. Le dé truqué donne une espérance supérieure à $3{,}5$.

> **Conclusion.** L'espérance est $\boxed{4.25}$.`,
    r`**Étape 1 — Traduire l'égalité $E(X)=6$.**
Notons $x_1,\dots,x_n$ les valeurs prises par $X$, de probabilités $p_1,\dots,p_n$. Comme $E(X)=6$ et $\sum p_i=1$,
$$0=6-E(X)=\sum_{i=1}^{n}(6-x_i)\,p_i.$$
Or chaque $x_i \le 6$, donc chaque terme $(6-x_i)p_i$ est positif ou nul.

**Étape 2 — Exploiter une somme de termes positifs nulle.**
Une somme de nombres positifs ou nuls ne peut être nulle que si tous les termes sont nuls : pour tout $i$, $(6-x_i)p_i=0$. Comme $\sum p_i=1$, au moins une probabilité $p_i$ est strictement positive ; pour cet indice, $6-x_i=0$, donc $x_i=6$. Toute valeur $x_j<6$ a donc une probabilité nulle, d'où $P(X=6)=1$.

**Étape 3 — Éliminer les autres propositions.**
A et B contredisent $P(X=6)=1$. C est impossible : si $X$ prenait la valeur $-2$ avec une probabilité $q>0$, on aurait $E(X) \le 6(1-q)-2q=6-8q<6$, ce qui contredit $E(X)=6$.

> **Conclusion.** La bonne réponse est la proposition D : « $X$ prend nécessairement la valeur $6$, c'est-à-dire $P(X = 6) = 1$ ».`,
    r`**Étape 1 — Identifier les valeurs du gain et leurs probabilités.**
Notons $G$ le gain du joueur. Le dé est équilibré : la face $6$ sort avec la probabilité $\frac{1}{6}$, et les cinq autres faces avec la probabilité $\frac{5}{6}$. Ainsi $P(G=m)=\frac{1}{6}$ et $P(G=-3)=\frac{5}{6}$.

**Étape 2 — Appliquer la définition de l'espérance.**
$$E(G)=m\times\frac{1}{6}+(-3)\times\frac{5}{6}=\frac{m}{6}-\frac{15}{6}=\frac{m}{6}-\frac{5}{2}.$$

**Étape 3 — Vérifier sur un exemple.**
Si $m=15$, alors $E(G)=\frac{15}{6}-\frac{5}{2}=2{,}5-2{,}5=0$ : le jeu est équitable. Si $m=21$, alors $E(G)=3{,}5-2{,}5=1>0$ : le jeu est favorable au joueur, ce qui est cohérent puisque le gain en cas de $6$ augmente.

> **Conclusion.** L'espérance du gain est $\boxed{m/6-5/2}$.`,
    r`**Étape 1 — Écrire les deux relations vérifiées par $p$ et $q$.**
La somme des probabilités vaut $1$ :
$$4p+2q=1.$$
L'espérance vaut $4{,}75$ :
$$E(X)=p(1+2+3+4)+q(5+6)=10p+11q=4{,}75.$$

**Étape 2 — Résoudre le système.**
De la première relation, $q=\frac{1-4p}{2}=0{,}5-2p$. En remplaçant dans la seconde :
$$10p+11(0{,}5-2p)=4{,}75 \iff 10p+5{,}5-22p=4{,}75 \iff -12p=-0{,}75 \iff p=\frac{0{,}75}{12}=\frac{1}{16}=0{,}0625.$$
On en déduit $q=0{,}5-2\times 0{,}0625=0{,}375=\frac{3}{8}$.

**Étape 3 — Vérifier.**
$4p+2q=4\times 0{,}0625+2\times 0{,}375=0{,}25+0{,}75=1$ et $E(X)=10\times 0{,}0625+11\times 0{,}375=0{,}625+4{,}125=4{,}75$. Les deux conditions sont bien respectées.

> **Conclusion.** La probabilité cherchée est $p=\boxed{0.0625}$.`,
    r`**Étape 1 — Construire l'arbre des possibles.**
- Boule blanche au premier tirage : probabilité $\frac{2}{5}$, gain $G=10$.
- Boule noire puis boule blanche : probabilité $\frac{3}{5}\times\frac{2}{4}=\frac{3}{10}$, gain $G=4$.
- Boule noire puis boule noire : probabilité $\frac{3}{5}\times\frac{2}{4}=\frac{3}{10}$, gain $G=0$.

On vérifie que $\frac{2}{5}+\frac{3}{10}+\frac{3}{10}=\frac{4}{10}+\frac{3}{10}+\frac{3}{10}=1$.

**Étape 2 — Calculer l'espérance.**
$$E(G)=10\times\frac{2}{5}+4\times\frac{3}{10}+0\times\frac{3}{10}=4+\frac{12}{10}=4+1{,}2=5{,}2.$$

**Étape 3 — Contrôler le résultat.**
Toutes les valeurs de $G$ sont comprises entre $0$ et $10$, et $E(G)=5{,}2$ est bien dans cet intervalle. Le gain moyen est nettement supérieur à $4$, car le premier tirage blanc, qui rapporte $10$ €, est assez fréquent.

> **Conclusion.** L'espérance du gain est $\boxed{5.2}$.`,
    r`**Étape 1 — Déterminer la loi de $G$.**
L'urne contient $n+4$ boules. Donc
$$P(G=10)=\frac{4}{n+4} \qquad\text{et}\qquad P(G=-2)=\frac{n}{n+4}.$$

**Étape 2 — Exprimer l'espérance et résoudre l'inéquation.**
$$E(G)=10\times\frac{4}{n+4}-2\times\frac{n}{n+4}=\frac{40-2n}{n+4}.$$
Comme $n+4>0$, le signe de $E(G)$ est celui de $40-2n$. Ainsi
$$E(G)>0 \iff 40-2n>0 \iff 2n<40 \iff n<20.$$

**Étape 3 — Conclure sur les entiers.**
Les entiers strictement positifs tels que $n<20$ sont $1,2,\dots,19$. Le plus grand d'entre eux est $19$. Pour $n=19$, $E(G)=\frac{40-38}{23}=\frac{2}{23}>0$ ; pour $n=20$, $E(G)=0$ et le jeu devient équitable.

> **Conclusion.** Le plus grand entier $n$ tel que le jeu soit favorable au joueur est $\boxed{19}$.`,
    r`**Étape 1 — Calculer l'espérance du lot reçu.**
La somme des probabilités des trois lots non nuls vaut $\frac{1+8+20}{400}=\frac{29}{400}$, donc la probabilité de ne rien gagner est $\frac{371}{400}$. Ainsi
$$E(L)=500\times\frac{1}{400}+50\times\frac{8}{400}+10\times\frac{20}{400}+0\times\frac{371}{400}=\frac{500+400+200}{400}=\frac{1100}{400}=2{,}75.$$

**Étape 2 — En déduire le bénéfice moyen de l'association.**
Pour chaque ticket vendu, l'association encaisse $5$ € et verse en moyenne $2{,}75$ € de lot. Son bénéfice moyen par ticket est donc
$$5-2{,}75=2{,}25.$$

**Étape 3 — Interpréter et vérifier.**
Le gain net moyen du joueur vaut $2{,}75-5=-2{,}25$ : il perd en moyenne $2{,}25$ € par ticket, ce qui est exactement le bénéfice moyen de l'association. Sur $400$ tickets vendus, le bénéfice total serait de $400\times 2{,}25=900$ €, ce qui correspond à $400\times 5-1100=2000-1100=900$.

> **Conclusion.** Le bénéfice moyen de l'association par ticket vendu est $\boxed{2.25}$ €.`,
    r`**Étape 1 — Vérifier la loi de probabilité (proposition A).**
La somme des probabilités vaut
$$\sum_{k=1}^{6}\frac{k}{21}=\frac{1+2+3+4+5+6}{21}=\frac{21}{21}=1.$$
Les probabilités sont positives et de somme $1$ : la proposition A est vraie.

**Étape 2 — Calculer l'espérance (propositions B et C).**
$$E(X)=\sum_{k=1}^{6}k\times\frac{k}{21}=\frac{1^2+2^2+3^2+4^2+5^2+6^2}{21}=\frac{1+4+9+16+25+36}{21}=\frac{91}{21}=\frac{13}{3}\approx 4{,}33.$$
Donc B est vraie et C est fausse : $3{,}5$ est l'espérance d'un dé équilibré, pas celle de ce dé truqué.

**Étape 3 — Comparer au dé équilibré (proposition D).**
Pour un dé équilibré, $E(X)=\frac{1+2+3+4+5+6}{6}=3{,}5$. Or $\frac{13}{3}\approx 4{,}33>3{,}5$, donc D est vraie. Ce résultat est cohérent avec le fait que les grandes faces sont les plus probables.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des probabilités des six faces vaut bien $1$. », la proposition B : « $E(X)=\dfrac{13}{3}$. » et la proposition D : « L'espérance de $X$ est strictement supérieure à celle d'un dé équilibré. ».`,
  ],
  "1re-variables-aleatoires-linearite-s2": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
Pour tous réels $a$ et $b$, $E(aX+b)=a\,E(X)+b$. Ici $a=3$ et $b=5$, donc
$$E(3X+5)=3\,E(X)+5.$$

**Étape 2 — Calculer.**
On remplace $E(X)$ par $2$ :
$$E(3X+5)=3\times 2+5=6+5=11.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($6$) oublie d'ajouter $5$ ; la proposition C ($7$) oublie de multiplier par $3$ ; la proposition D ($21$) calcule $3\times(2+5)$, ce qui revient à multiplier aussi le $5$ par $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Décomposer avec la linéarité.**
Pour tous réels $a$ et $b$, $E(aX+bY)=a\,E(X)+b\,E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes. Ici $a=2$ et $b=-3$, donc
$$E(2X-3Y)=2\,E(X)-3\,E(Y).$$

**Étape 2 — Calculer chaque terme.**
On a $2\,E(X)=2\times 4=8$ et $-3\,E(Y)=-3\times(-1)=3$. Le double signe moins de $-3\times(-1)$ donne bien $+3$ : c'est l'erreur à éviter.

**Étape 3 — Additionner.**
$$E(2X-3Y)=8+3=11.$$

> **Conclusion.** On a $E(2X-3Y)=\boxed{11}$.`,
    r`**Étape 1 — Rappeler la propriété de linéarité.**
Pour toutes variables aléatoires $X$ et $Y$ définies sur le même univers,
$$E(X+Y)=E(X)+E(Y).$$
Cette égalité est une conséquence directe de la linéarité de l'espérance : elle ne fait intervenir aucune hypothèse d'indépendance.

**Étape 2 — Analyser l'affirmation.**
L'affirmation dit que l'indépendance est nécessaire pour écrire cette égalité. C'est faux : l'indépendance permet par exemple d'écrire $E(XY)=E(X)E(Y)$, mais elle n'intervient jamais dans l'additivité des espérances.

**Étape 3 — Conclure.**
L'égalité $E(X+Y)=E(X)+E(Y)$ reste vraie que $X$ et $Y$ soient indépendantes ou non. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Espérance d'une variable constante.**
La variable $C$ prend uniquement la valeur $-5$ avec la probabilité $1$. Son espérance est donc
$$E(C)=(-5)\times 1=-5.$$
Une variable constante $c$ a pour espérance $c$ elle-même, et non $0$.

**Étape 2 — Appliquer la linéarité.**
$$E(3C+2)=3\,E(C)+2=3\times(-5)+2=-15+2=-13.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($2$) vient de l'erreur $E(C)=0$ ; la proposition B ($-15$) oublie le $+2$ ; la proposition D ($-17$) se trompe de signe en écrivant $-15-2$ au lieu de $-15+2$.

> **Conclusion.** La bonne réponse est la proposition C : « $-13$ ».`,
    r`**Étape 1 — Calculer $E(X)$ à partir de la loi.**
$$E(X)=-2\times 0{,}3+0\times 0{,}5+5\times 0{,}2=-0{,}6+0+1=0{,}4.$$

**Étape 2 — Exprimer $E(Y)$ par linéarité.**
Comme $Y=X-1$, on a
$$E(Y)=E(X-1)=E(X)-1=0{,}4-1=-0{,}6.$$

**Étape 3 — Contrôler le résultat.**
La variable $Y$ prend les valeurs $-3$, $-1$ et $4$. Son espérance $-0{,}6$ est bien comprise entre $-3$ et $4$. Le joueur perd en moyenne $0{,}60$ € par partie.

> **Conclusion.** Le gain net moyen vaut $E(Y)=\boxed{-0.6}$.`,
    r`**Étape 1 — Appliquer la linéarité à trois variables.**
En appliquant la linéarité plusieurs fois,
$$E(2X-Y+3Z)=2\,E(X)-E(Y)+3\,E(Z).$$

**Étape 2 — Calculer chaque terme.**
On a $2\,E(X)=2\times 3=6$, puis $-E(Y)=-(-2)=2$, et $3\,E(Z)=3\times 5=15$. Donc
$$E(2X-Y+3Z)=6+2+15=23.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($19$) calcule $6-2+15$ en oubliant que $E(Y)=-2$ ; la proposition B ($13$) oublie le coefficient $3$ devant $E(Z)$ ; la proposition C ($9$) cumule les deux erreurs.

> **Conclusion.** La bonne réponse est la proposition D : « $23$ ».`,
    r`**Étape 1 — Vérifier l'additivité.**
La linéarité de l'espérance affirme que $E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$, sans condition d'indépendance. La proposition A est vraie.

**Étape 2 — Réfuter B et C.**
L'égalité $E(XY)=E(X)E(Y)$ est fausse en général : elle n'est vraie que sous hypothèse d'indépendance. De même, $E(X^2)=(E(X))^2$ est fausse en général ; on sait que $V(X)=E(X^2)-(E(X))^2\ge 0$, avec égalité seulement lorsque $X$ est constante. Les propositions B et C sont fausses.

**Étape 3 — Vérifier la différence.**
$E(X-Y)=E(X+(-1)Y)=E(X)-E(Y)$ par linéarité. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X+Y)=E(X)+E(Y)$ » et la proposition D : « $E(X-Y)=E(X)-E(Y)$ ».`,
    r`**Étape 1 — Traiter $x$ comme une constante.**
Pour un réel $x$ fixé, $Z=xX+3x-1$ est de la forme $aX+b$ avec $a=x$ et $b=3x-1$. La quantité $b=3x-1$ ne dépend pas du hasard : c'est une constante, d'espérance égale à elle-même.

**Étape 2 — Appliquer la linéarité.**
$$E(Z)=x\,E(X)+(3x-1)=x\times 2+3x-1.$$

**Étape 3 — Réduire l'expression.**
$$E(Z)=2x+3x-1=5x-1.$$
On peut contrôler avec $x=0$ : $Z=-1$ est constant donc $E(Z)=-1$, ce que donne bien $5\times 0-1=-1$.

> **Conclusion.** L'espérance de $Z$ est $\boxed{5x-1}$.`,
    r`**Étape 1 — Introduire des variables indicatrices.**
Pour chaque numéro $i$ compris entre $1$ et $200$, on note $X_i$ la variable qui vaut $1$ si le ticket numéro $i$ est gagnant et $0$ sinon. Alors $X=X_1+X_2+\dots+X_{200}$.

**Étape 2 — Calculer l'espérance de chaque indicatrice.**
Une indicatrice $X_i$ vérifie $E(X_i)=P(X_i=1)=0{,}05$.

**Étape 3 — Sommer par linéarité.**
Par linéarité, sans avoir besoin d'indépendance,
$$E(X)=\sum_{i=1}^{200}E(X_i)=200\times 0{,}05=10.$$
Le résultat est bien compris entre $0$ et $200$.

> **Conclusion.** Le nombre moyen de tickets gagnants est $E(X)=\boxed{10}$.`,
    r`**Étape 1 — Exprimer la recette en fonction de $X$.**
Le nombre de colis livrés en retard est $30-X$. Donc
$$R=2{,}50X+0{,}80(30-X).$$

**Étape 2 — Développer et réduire.**
$$R=2{,}50X+24-0{,}80X=1{,}70X+24.$$

**Étape 3 — Calculer l'espérance.**
Par linéarité,
$$E(R)=1{,}70\,E(X)+24=1{,}70\times 24+24=40{,}8+24=64{,}8.$$

**Étape 4 — Contrôler.**
La recette varie entre $30\times 0{,}80=24$ € (tous les colis en retard) et $30\times 2{,}50=75$ € (tous les colis livrés le jour même). La valeur $64{,}8$ est bien dans cet intervalle.

> **Conclusion.** La recette moyenne est $E(R)=\boxed{64.8}$ euros.`,
    r`**Étape 1 — Calculer l'espérance.**
$$E(X)=-3\times 0{,}5+1\times 0{,}3+7\times 0{,}2=-1{,}5+0{,}3+1{,}4=0{,}2.$$

**Étape 2 — Interpréter le résultat.**
La valeur $0{,}2$ n'est pas l'une des valeurs prises par $X$, qui sont $-3$, $1$ et $7$ : l'espérance n'est pas forcément une valeur de la variable. De plus, la valeur la plus probable est $-3$ (probabilité $0{,}5$), et non l'espérance : espérance et valeur la plus probable ne se confondent pas.

**Étape 3 — Éliminer les autres propositions.**
La proposition A remplace l'espérance par la valeur la plus probable ; la proposition B affirme à tort que $0{,}2$ est pris par $X$ ; la proposition D calcule la moyenne non pondérée $\dfrac{-3+1+7}{3}=\dfrac{5}{3}$, en oubliant les probabilités. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $E(X)=0{,}2$, qui n'est pas une valeur prise par $X$ ».`,
    r`**Étape 1 — Appliquer la linéarité à $x$ fixé.**
Pour un réel $x$ fixé, les coefficients $2x$ et $-(x+1)$ sont des constantes. Donc
$$E(T)=2x\,E(X)-(x+1)E(Y).$$

**Étape 2 — Remplacer $E(X)$ et $E(Y)$.**
$$E(T)=2x\times 3-(x+1)\times 2=6x-2x-2.$$

**Étape 3 — Réduire et vérifier.**
$$E(T)=4x-2.$$
Contrôle avec $x=0$ : $T=-Y$ donc $E(T)=-2$, ce que donne la formule $4\times 0-2=-2$. Avec $x=1$ : $T=2X-2Y$ et $E(T)=6-4=2=4\times 1-2$.

> **Conclusion.** L'espérance de $T$ est $\boxed{4x-2}$.`,
    r`**Étape 1 — Calculer $E(R)$ par indicatrices.**
Numérotons les deux boules tirées. Pour chacune, la boule obtenue est uniformément répartie parmi les $5$ boules du sac, donc la probabilité qu'elle soit rouge vaut $\dfrac{3}{5}$. Chaque indicatrice a pour espérance $\dfrac{3}{5}$, donc par linéarité
$$E(R)=2\times\dfrac{3}{5}=\dfrac{6}{5}=1{,}2.$$
La proposition A est vraie et la proposition C est fausse.

**Étape 2 — Exprimer le gain $X$.**
Le nombre de boules blanches tirées est $2-R$, donc
$$X=5R-4(2-R)=5R-8+4R=9R-8.$$

**Étape 3 — Calculer $E(X)$.**
$$E(X)=9\,E(R)-8=9\times\dfrac{6}{5}-8=\dfrac{54}{5}-\dfrac{40}{5}=\dfrac{14}{5}=2{,}8.$$
La proposition B est vraie. La proposition D ($-2{,}6$) correspond à l'erreur $E(R)=\dfrac{3}{5}$ : $9\times\dfrac{3}{5}-8=-2{,}6$.

**Étape 4 — Contrôler.**
Le gain varie entre $-8$ € (deux boules blanches) et $10$ € (deux boules rouges) ; $2{,}8$ est bien dans cet intervalle.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(R)=\dfrac{6}{5}$ » et la proposition B : « $E(X)=2{,}8$ ».`,
    r`**Étape 1 — Calculer l'espérance d'un tour.**
La variable $D_1$ prend les valeurs $1$, $2$ et $3$ avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$ :
$$E(D_1)=1\times 0{,}5+2\times 0{,}3+3\times 0{,}2=0{,}5+0{,}6+0{,}6=1{,}7.$$
Les vingt variables $D_1,\dots,D_{20}$ ont la même espérance $1{,}7$.

**Étape 2 — Sommer par linéarité.**
$$E(S)=E(D_1)+E(D_2)+\dots+E(D_{20})=20\times 1{,}7=34.$$

**Étape 3 — Contrôler.**
Après $20$ tours, le pion est entre les cases $20$ et $60$ ; la valeur $34$ est cohérente. On n'a pas eu besoin de l'indépendance des déplacements.

> **Conclusion.** La position moyenne du pion est $E(S)=\boxed{34}$.`,
    r`**Étape 1 — Développer $(X-x)^2$.**
Pour un réel $x$ fixé,
$$(X-x)^2=X^2-2xX+x^2,$$
donc
$$Q=X^2-2xX+x^2+xY.$$

**Étape 2 — Appliquer la linéarité.**
La constante $x^2$ a pour espérance elle-même, et $E(X^2)=20$ est donnée (elle est différente de $(E(X))^2=16$). Ainsi
$$E(Q)=E(X^2)-2x\,E(X)+x^2+x\,E(Y)=20-2x\times 4+x^2+x\times 1.$$

**Étape 3 — Réduire.**
$$E(Q)=x^2-8x+x+20=x^2-7x+20.$$
Contrôle avec $x=0$ : $Q=X^2$ et $E(Q)=20$, ce que donne bien $0^2-7\times 0+20=20$.

> **Conclusion.** L'espérance de $Q$ est $\boxed{x^2-7x+20}$.`,
    r`**Étape 1 — Déterminer la loi de $X$.**
La face $6$ a la probabilité $p$. Les cinq autres faces se partagent la probabilité restante $1-p$, donc chacune a la probabilité $\dfrac{1-p}{5}$.

**Étape 2 — Exprimer $E(X)$ en fonction de $p$.**
La somme des faces $1$, $2$, $3$, $4$, $5$ vaut $15$, donc
$$E(X)=6p+\dfrac{1-p}{5}\times 15=6p+3(1-p)=3+3p.$$

**Étape 3 — Résoudre $E(X)=4$.**
$$3+3p=4 \iff 3p=1 \iff p=\dfrac{1}{3}.$$
La proposition A est donc correcte. Pour $p=\dfrac{1}{6}$, on obtient $E(X)=3{,}5$ (dé équilibré) ; pour $p=\dfrac{1}{2}$, $E(X)=4{,}5$ ; pour $p=\dfrac{2}{3}$, $E(X)=5$. Seul $p=\dfrac{1}{3}$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Écrire $X$ comme somme d'indicatrices.**
Pour $i$ allant de $1$ à $20$, soit $X_i$ la variable égale à $1$ si la boule $i$ est dans la boîte $i$, et $0$ sinon. Alors
$$X=X_1+X_2+\dots+X_{20}.$$

**Étape 2 — Calculer $E(X_i)$.**
La boule $i$ a autant de chances d'occuper chacune des $20$ boîtes, donc $P(X_i=1)=\dfrac{1}{20}$. Ainsi $E(X_i)=\dfrac{1}{20}$.

**Étape 3 — Sommer et conclure.**
Par linéarité, sans aucune hypothèse d'indépendance (les événements « la boule $i$ est bien placée » ne sont pas indépendants),
$$E(X)=20\times\dfrac{1}{20}=1.$$
Plus généralement, avec $n$ boules et $n$ boîtes, on obtient $E(X)=n\times\dfrac{1}{n}=1$.

> **Conclusion.** Le nombre moyen de boules bien placées est $E(X)=\boxed{1}$.`,
    r`**Étape 1 — Loi d'un lancer.**
La face $6$ a la probabilité $\dfrac{1}{3}$. Les cinq autres faces se partagent $\dfrac{2}{3}$, donc chacune a la probabilité $\dfrac{2}{15}$, en particulier $P(1)=\dfrac{2}{15}$.

**Étape 2 — Espérance du gain d'un lancer.**
Soit $Y$ le gain d'un lancer : $Y=3$ avec la probabilité $\dfrac{1}{3}$, $Y=-2$ avec la probabilité $\dfrac{2}{15}$, et $Y=0$ sinon. Donc
$$E(Y)=3\times\dfrac{1}{3}-2\times\dfrac{2}{15}=1-\dfrac{4}{15}=\dfrac{11}{15}.$$

**Étape 3 — Gain total sur $15$ lancers.**
On a $G=Y_1+Y_2+\dots+Y_{15}$, où chaque $Y_k$ a la même espérance $\dfrac{11}{15}$. Par linéarité,
$$E(G)=15\times\dfrac{11}{15}=11.$$
Le gain total varie entre $-30$ et $45$ ; $11$ est bien dans cet intervalle.

> **Conclusion.** Le gain total moyen est $E(G)=\boxed{11}$.`,
    r`**Étape 1 — Modéliser les deux enveloppes.**
Numérotons $1$ et $2$ les deux enveloppes choisies. Notons $G_1$ et $G_2$ les montants qu'elles contiennent, de sorte que $G=G_1+G_2$. Le choix simultané équivaut à tirer les deux enveloppes l'une après l'autre sans remise.

**Étape 2 — Espérance du contenu d'une enveloppe.**
Par symétrie, la première enveloppe tirée est uniformément répartie parmi les $10$ enveloppes (et il en va de même pour la seconde) :
$$E(G_1)=\dfrac{3\times 50+2\times 20+5\times 0}{10}=\dfrac{190}{10}=19.$$

**Étape 3 — Appliquer la linéarité.**
$$E(G)=E(G_1)+E(G_2)=19+19=38.$$
Aucune hypothèse d'indépendance n'est nécessaire, ce qui est heureux puisque les deux tirages ne sont pas indépendants.

**Étape 4 — Contrôler.**
Le gain est compris entre $0$ et $100$ ; $38$ est cohérent. On peut aussi écrire $G=50R+20V$ où $R$ et $V$ sont les nombres de chèques tirés : $E(R)=2\times\dfrac{3}{10}=0{,}6$ et $E(V)=2\times\dfrac{2}{10}=0{,}4$, d'où $E(G)=50\times 0{,}6+20\times 0{,}4=38$.

> **Conclusion.** Le gain moyen est $E(G)=\boxed{38}$ euros.`,
    r`**Étape 1 — Reconnaître des indicatrices.**
Chaque $X_i$ vaut $1$ avec la probabilité que la $i$-ème boule tirée soit rouge. Par symétrie, cette boule est uniformément répartie parmi les $20$ boules de l'urne, donc
$$P(X_i=1)=\dfrac{5}{20}=\dfrac{1}{4}, \qquad E(X_i)=\dfrac{1}{4}.$$
La proposition B est vraie.

**Étape 2 — Calculer $E(X)$.**
Par linéarité,
$$E(X)=\sum_{i=1}^{5}E(X_i)=5\times\dfrac{1}{4}=\dfrac{5}{4}=1{,}25.$$
La proposition A est vraie et la proposition D est fausse : la linéarité s'applique sans aucune hypothèse d'indépendance.

**Étape 3 — Étudier l'indépendance.**
On a $P(X_1=1)=P(X_2=1)=\dfrac{1}{4}$, mais
$$P(X_1=1 \text{ et } X_2=1)=\dfrac{5}{20}\times\dfrac{4}{19}=\dfrac{1}{19}\neq\dfrac{1}{16}=P(X_1=1)P(X_2=1).$$
Les variables ne sont pas indépendantes : la proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=1{,}25$ » et la proposition B : « Pour chaque $i$, $E(X_i)=\dfrac{1}{4}$ ».`,
  ],
  "1re-variables-aleatoires-linearite-s3": [
    r`**Étape 1 — Reconnaître des indicateurs.**
Chaque $X_i$ vaut $1$ avec la probabilité $P(A_i)$ et $0$ avec la probabilité $1-P(A_i)$. Son espérance vaut donc
$$E(X_i)=0\times(1-P(A_i))+1\times P(A_i)=P(A_i).$$
Ainsi $E(X_1)=0{,}2$, $E(X_2)=0{,}5$ et $E(X_3)=0{,}4$.

**Étape 2 — Appliquer la linéarité de l'espérance.**
L'espérance d'une somme est toujours la somme des espérances, sans aucune condition d'indépendance :
$$E(X)=E(X_1)+E(X_2)+E(X_3)=0{,}2+0{,}5+0{,}4=1{,}1.$$

**Étape 3 — Vérifier la vraisemblance.**
Une espérance n'est pas une probabilité : elle peut dépasser $1$. Ici $X$ compte en moyenne un peu plus d'un événement réalisé sur les trois, ce qui est cohérent puisque la somme des probabilités vaut $1{,}1$.

> **Conclusion.** L'espérance de $X$ est $\boxed{1.1}$.`,
    r`**Étape 1 — Décomposer la somme.**
Pour $i$ allant de $1$ à $10$, notons $X_i$ le résultat du $i$-ième dé. Alors
$$S=X_1+X_2+\dots+X_{10}.$$

**Étape 2 — Calculer l'espérance d'un dé.**
Le dé est équilibré, donc chaque face a pour probabilité $\frac{1}{6}$ :
$$E(X_i)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=\frac{7}{2}=3{,}5.$$

**Étape 3 — Utiliser la linéarité.**
Par linéarité de l'espérance,
$$E(S)=\sum_{i=1}^{10}E(X_i)=10\times\frac{7}{2}=35.$$
On retrouve la formule du cours $E(S)=\frac{7n}{2}$ avec $n=10$.

> **Conclusion.** L'espérance de la somme des dix dés est $\boxed{35}$.`,
    r`**Étape 1 — Écrire $X$ comme somme d'indicateurs.**
Pour $i$ allant de $1$ à $7$, soit $X_i$ l'indicateur de l'événement « le $i$-ième lancer donne un six ». Alors $X=X_1+\dots+X_7$. Chaque lancer donne un six avec la probabilité $\frac{1}{6}$, donc $E(X_i)=\frac{1}{6}$.

**Étape 2 — Appliquer la linéarité.**
$$E(X)=\sum_{i=1}^{7}E(X_i)=7\times\frac{1}{6}=\frac{7}{6}.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'espérance d'un seul indicateur $X_i$ (un seul lancer). B inverse numérateur et dénominateur. D est le nombre de lancers, qui n'est pas une espérance : $E(X)=\frac{7}{6}\approx 1{,}17$ signifie qu'en moyenne on obtient un peu plus d'un six sur sept lancers. La bonne réponse est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{7}{6}$ ».`,
    r`**Étape 1 — Donner la loi de $X$.**
L'indicateur $X$ ne prend que les valeurs $0$ et $1$. On a $P(X=1)=P(A)=0{,}35$ et $P(X=0)=1-0{,}35=0{,}65$.

**Étape 2 — Calculer l'espérance.**
$$E(X)=0\times P(X=0)+1\times P(X=1)=0\times0{,}65+1\times0{,}35=0{,}35.$$
L'espérance d'un indicateur est donc égale à la probabilité de l'événement qu'il indique : la proposition A est la bonne.

**Étape 3 — Éliminer les autres propositions.**
B ($0$) est la valeur prise par $X$ lorsque $A$ n'est pas réalisé, pas son espérance. C ($0{,}65$) est $P(X=0)=1-P(A)$. D ($1$) est la plus grande valeur prise par $X$, pas sa moyenne.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}35$ ».`,
    r`**Étape 1 — Espérance d'un indicateur.**
Pour chaque $i$, $X_i$ vaut $1$ avec la probabilité $P(A_i)$ et $0$ sinon, donc $E(X_i)=P(A_i)$. La proposition C est vraie.

**Étape 2 — Appliquer la linéarité.**
$X=X_1+\dots+X_n$, donc
$$E(X)=E(X_1)+\dots+E(X_n)=P(A_1)+\dots+P(A_n).$$
La proposition A est vraie. La linéarité de l'espérance ne demande aucune hypothèse d'indépendance : la proposition D est fausse.

**Étape 3 — Éliminer la proposition B.**
$P(A_1\cap\dots\cap A_n)$ est la probabilité que tous les événements soient réalisés en même temps, ce n'est pas une somme d'espérances. Par exemple, avec $n=2$ et $A_1=A_2$ de probabilité $0{,}5$, on obtient $E(X)=1$ alors que $P(A_1\cap A_2)=0{,}5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=P(A_1)+\dots+P(A_n)$ » et la proposition C : « $E(X_i)=P(A_i)$ pour tout $i$ ».`,
    r`**Étape 1 — Introduire les indicateurs.**
Pour $i$ allant de $1$ à $4$, soit $X_i$ l'indicateur de l'événement « le $i$-ième tirage donne une boule rouge ». Alors $X=X_1+X_2+X_3+X_4$.

**Étape 2 — Calculer l'espérance de chaque indicateur.**
L'urne contient $3$ boules rouges sur $8$ boules. Comme on remet la boule après chaque tirage, chaque tirage donne une boule rouge avec la probabilité $\frac{3}{8}$. Ainsi $E(X_i)=P(X_i=1)=\frac{3}{8}$ pour tout $i$.

**Étape 3 — Conclure par linéarité.**
$$E(X)=4\times\frac{3}{8}=\frac{12}{8}=\frac{3}{2}=1{,}5.$$
En moyenne, sur quatre tirages avec remise, on obtient $1{,}5$ boule rouge.

> **Conclusion.** L'espérance du nombre de boules rouges est $\boxed{1.5}$.`,
    r`**Étape 1 — Écrire $X$ comme somme d'indicateurs.**
On peut imaginer que les trois fenêtres sont choisies l'une après l'autre sans remise. Pour $i$ allant de $1$ à $3$, soit $X_i$ l'indicateur « la $i$-ième fenêtre choisie est éclairée ». Alors $X=X_1+X_2+X_3$.

**Étape 2 — Calculer la probabilité pour une fenêtre.**
Il y a $60$ fenêtres dont $45$ éclairées. Par symétrie, la $i$-ième fenêtre choisie a la probabilité $\frac{45}{60}=\frac{3}{4}$ d'être éclairée. Donc $E(X_i)=\frac{3}{4}$ pour $i=1,2,3$.

**Étape 3 — Utiliser la linéarité.**
$$E(X)=3\times\frac{3}{4}=\frac{9}{4}=2{,}25.$$
Les tirages ne sont pas indépendants, mais la linéarité de l'espérance reste valable.

> **Conclusion.** L'espérance du nombre de fenêtres éclairées choisies est $\boxed{2.25}$.`,
    r`**Étape 1 — Calculer les espérances des indicateurs.**
Il y a $20$ jetons : $P(X_1=1)=\frac{10}{20}=\frac{1}{2}$, $P(X_4=1)=\frac{5}{20}=\frac{1}{4}$ et $P(X_{10}=1)=\frac{5}{20}=\frac{1}{4}$. Donc $E(X_1)=0{,}5$, $E(X_4)=0{,}25$ et $E(X_{10})=0{,}25$.

**Étape 2 — Appliquer la linéarité.**
$$E(N)=1\times0{,}5+4\times0{,}25+10\times0{,}25=0{,}5+1+2{,}5=4.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $\frac{1+4+10}{3}=5$, la moyenne simple des numéros, sans tenir compte des effectifs. B vaut $1+4+10=15$, somme des numéros. C vaut $1\times10+4\times5+10\times5=80$, somme des produits numéro fois effectif : l'effectif total $20$ n'a pas été divisé. Seule D donne $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Décomposer $X$ en indicateurs.**
Pour chaque personne $i$ allant de $1$ à $25$, soit $X_i$ l'indicateur « la personne $i$ reprend son propre chapeau ». Alors $X=X_1+\dots+X_{25}$.

**Étape 2 — Calculer la probabilité $P(X_i=1)$.**
Les $25!$ façons de redistribuer les chapeaux sont équiprobables. Pour que la personne $i$ retrouve son chapeau, les $24$ autres chapeaux peuvent être répartis de $24!$ façons. Donc
$$P(X_i=1)=\frac{24!}{25!}=\frac{1}{25}.$$

**Étape 3 — Conclure.**
$E(X_i)=\frac{1}{25}$ pour chaque $i$, donc
$$E(X)=25\times\frac{1}{25}=1.$$
Quel que soit le nombre de personnes, il y a en moyenne une personne qui retrouve son chapeau, sans avoir besoin de la loi de $X$.

> **Conclusion.** L'espérance du nombre de personnes qui retrouvent leur chapeau est $\boxed{1}$.`,
    r`**Étape 1 — Écrire $X$ comme somme d'indicateurs.**
Pour $i$ allant de $1$ à $n$, soit $X_i$ l'indicateur « le $i$-ième lancer donne un six ». Le nombre de six obtenus est alors
$$X=X_1+X_2+\dots+X_n.$$

**Étape 2 — Espérance de chaque indicateur.**
Le dé est équilibré, donc $P(X_i=1)=\frac{1}{6}$ et $E(X_i)=\frac{1}{6}$.

**Étape 3 — Appliquer la linéarité.**
$$E(X)=\sum_{i=1}^{n}E(X_i)=n\times\frac{1}{6}=\frac{n}{6}.$$

**Étape 4 — Vérifier sur deux valeurs.**
Pour $n=12$, $E(X)=2$ ; pour $n=7$, $E(X)=\frac{7}{6}$. La formule est cohérente.

> **Conclusion.** L'espérance du nombre de six obtenus est $\boxed{n/6}$.`,
    r`**Étape 1 — Rappeler ce que donne la linéarité.**
Pour chaque dé $i$, $E(R_i)=\frac{1+2+\dots+6}{6}=\frac{7}{2}$. Donc
$$E(S)=E(R_1)+\dots+E(R_{20})=20\times\frac{7}{2}=70.$$
Ce calcul ne donne que l'espérance de $S$, c'est-à-dire son ordre de grandeur moyen.

**Étape 2 — Analyser la proposition A.**
La linéarité ne dit rien sur la façon dont $S$ se disperse autour de $70$ : c'est le rôle de la variance, étudiée séparément. La proposition A est vraie.

**Étape 3 — Éliminer B, C et D.**
B est fausse : $S$ peut valoir $20$ (vingt fois $1$) ou $120$ (vingt fois $6$), elle ne vaut pas toujours $70$. C est fausse : ces valeurs extrêmes sont très loin de $70$. D est fausse : la valeur de l'espérance ne détermine pas la loi de $S$, donc ne permet pas de calculer $P(S\ge 70)$.

> **Conclusion.** La bonne réponse est la proposition A : « Rien : la linéarité ne renseigne pas sur la dispersion de $S$ autour de son espérance. »`,
    r`**Étape 1 — Numéroter les boules tirées.**
Un tirage simultané de $3$ boules équivaut à un tirage ordonné sans remise de $3$ boules. Pour $i=1,2,3$, soit $X_i$ l'indicateur « la $i$-ième boule tirée est rouge ». Alors $X=X_1+X_2+X_3$.

**Étape 2 — Probabilité pour une boule.**
L'urne contient $4$ boules rouges sur $10$. Par symétrie, chaque boule tirée a la probabilité $\frac{4}{10}=\frac{2}{5}$ d'être rouge. Donc $E(X_i)=\frac{2}{5}$ pour $i=1,2,3$.

**Étape 3 — Linéarité.**
$$E(X)=3\times\frac{2}{5}=\frac{6}{5}=1{,}2.$$
Les tirages sont sans remise donc dépendants, mais la linéarité s'applique quand même.

> **Conclusion.** L'espérance du nombre de boules rouges tirées est $\boxed{1.2}$.`,
    r`**Étape 1 — Décomposition de $X$.**
$X$ compte les tirages qui donnent une boule rouge parmi les trois. Comme $X_i$ vaut $1$ exactement dans ce cas, $X=X_1+X_2+X_3$ : la proposition A est vraie.

**Étape 2 — Espérance d'un indicateur.**
L'urne contient $2$ boules rouges sur $6$, donc $P(X_i=1)=\frac{2}{6}=\frac{1}{3}$ et $E(X_i)=\frac{1}{3}$.

**Étape 3 — Linéarité.**
$$E(X)=E(X_1)+E(X_2)+E(X_3)=3\times\frac{1}{3}=1.$$
La proposition D est vraie et la proposition B est fausse.

**Étape 4 — Éliminer C.**
$E(X_1)E(X_2)E(X_3)=\left(\frac{1}{3}\right)^3=\frac{1}{27}\neq 1$ : la linéarité additionne les espérances, elle ne les multiplie pas. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X=X_1+X_2+X_3$ » et la proposition D : « $E(X)=1$ ».`,
    r`**Étape 1 — Deux indicateurs.**
Notons $G_1$ et $G_2$ les indicateurs des événements « le premier gobelet désigné cache une bille » et « le second gobelet désigné cache une bille ». Le gain vérifie $G=G_1+G_2$.

**Étape 2 — Probabilité pour chaque gobelet désigné.**
Les deux billes sont réparties au hasard sous $4$ gobelets, et le spectateur désigne $2$ gobelets. Par symétrie, chacun des gobelets désignés a la probabilité $\frac{2}{4}=\frac{1}{2}$ de cacher une bille. Donc $E(G_1)=E(G_2)=\frac{1}{2}$.

**Étape 3 — Linéarité.**
$$E(G)=E(G_1)+E(G_2)=\frac{1}{2}+\frac{1}{2}=1.$$

**Étape 4 — Vérification par la loi de $G$.**
Il y a $\binom{4}{2}=6$ placements équiprobables des billes. $G=2$ pour $1$ placement, $G=0$ pour $1$ placement, $G=1$ pour $4$ placements, d'où $E(G)=0\times\frac{1}{6}+1\times\frac{4}{6}+2\times\frac{1}{6}=1$.

> **Conclusion.** L'espérance du gain du spectateur est $\boxed{1}$.`,
    r`**Étape 1 — Espérance du premier dé.**
Le dé à $6$ faces est équilibré, donc
$$E(D_1)=\frac{1+2+3+4+5+6}{6}=\frac{21}{6}=\frac{7}{2}=3{,}5.$$

**Étape 2 — Espérance du second dé.**
De même, pour le dé à $8$ faces,
$$E(D_2)=\frac{1+2+\dots+8}{8}=\frac{36}{8}=\frac{9}{2}=4{,}5.$$

**Étape 3 — Appliquer la linéarité.**
La somme $S=D_1+D_2$ a pour espérance
$$E(S)=E(D_1)+E(D_2)=3{,}5+4{,}5=8.$$
Les deux dés n'ont pas besoin d'être identiques : seule la somme des espérances compte. La proposition D est donc la bonne.

**Étape 4 — Éliminer les autres propositions.**
A ($7$) est $2\times3{,}5$, l'espérance de la somme de deux dés à $6$ faces, ou encore la moyenne des nombres de faces $\frac{6+8}{2}$. B ($9$) est $2\times4{,}5$. C ($14$) est $6+8$, la somme des plus grandes faces possibles. Seule D donne $8$.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Faire le point sur le contenu de l'urne.**
Au départ, l'urne contient $1$ boule rouge et $3$ boules blanches, soit $4$ boules. On ajoute $2$ boules rouges : il y a alors $3$ boules rouges et $3$ boules blanches, soit $6$ boules.

**Étape 2 — Compléter jusqu'à $10$ boules.**
Pour passer de $6$ à $10$ boules, on ajoute $4$ boules blanches. L'urne contient donc $3$ boules rouges et $7$ boules blanches, soit $10$ boules en tout.

**Étape 3 — Calculer la probabilité.**
Soit $X$ l'indicateur de l'événement « la boule tirée est rouge ». Alors
$$E(X)=P(X=1)=\frac{3}{10}=0{,}3.$$
On vérifie que $3+7=10$ et que $7=3+4$.

> **Conclusion.** La probabilité d'obtenir une boule rouge est $\boxed{0.3}$.`,
    r`**Étape 1 — Indicateurs par casier.**
Pour $i=1,\dots,n$, notons $Y_i$ l'indicateur « le casier $i$ contient le chapeau numéro $i$ ». Alors $Y=Y_1+\dots+Y_n$.

**Étape 2 — Étudier une paire de casiers.**
Fixons deux casiers $i$ et $j$ distincts et posons $Z=Y_i+Y_j$. On a $P(Y_i=1)=\frac{1}{n}$ et $P(Y_i=1\text{ et }Y_j=1)=\frac{(n-2)!}{n!}=\frac{1}{n(n-1)}$. Donc
$$P(Z=1)=2\left(\frac{1}{n}-\frac{1}{n(n-1)}\right)=\frac{2(n-2)}{n(n-1)},\qquad P(Z=2)=\frac{1}{n(n-1)}.$$
Ainsi
$$E(Z)=1\times\frac{2(n-2)}{n(n-1)}+2\times\frac{1}{n(n-1)}=\frac{2(n-1)}{n(n-1)}=\frac{2}{n}.$$

**Étape 3 — Regrouper tous les casiers.**
Si $n=2m$, on forme $m$ paires : $E(Y)=m\times\frac{2}{n}=1$. Si $n=2m+1$, on forme $m$ paires plus un casier isolé d'espérance $\frac{1}{n}$ : $E(Y)=m\times\frac{2}{n}+\frac{1}{n}=\frac{n-1}{n}+\frac{1}{n}=1$. Donc $E(Y)=1$ pour tout $n\ge 1$ : B est vraie, A, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ pour tout $n\ge 1$ ».`,
    r`**Étape 1 — Décomposer $X$ en indicateurs.**
On peut imaginer que les $5$ cartes sont tirées l'une après l'autre. Pour $i=1,\dots,5$, soit $X_i$ l'indicateur « la $i$-ième carte tirée est un roi ». Alors $X=X_1+\dots+X_5$.

**Étape 2 — Calculer $E(X_1)$ et $E(X)$.**
Chaque carte tirée a la probabilité $\frac{4}{32}=\frac{1}{8}$ d'être un roi, donc $E(X_i)=\frac{1}{8}$ pour tout $i$. Par linéarité,
$$E(X)=5\times\frac{1}{8}=\frac{5}{8}=0{,}625.$$
Ainsi $E(X_1)=\frac{1}{8}=0{,}125\neq E(X)$ : les propositions A, B et D qui affirment $E(X)=E(X_1)$ sont fausses.

**Étape 3 — Comparer avec $P(X=1)$.**
Le nombre de mains de $5$ cartes est $\binom{32}{5}=201376$. Celles qui contiennent exactement un roi sont au nombre de $4\times\binom{28}{4}=4\times20475=81900$, donc
$$P(X=1)=\frac{81900}{201376}\approx 0{,}407.$$
On a bien $0{,}125<0{,}407<0{,}625$, soit $E(X_1)<P(X=1)<E(X)$.

> **Conclusion.** La bonne réponse est la proposition C : « $E(X_1)<P(X=1)<E(X)$ ».`,
    r`**Étape 1 — Déterminer le contenu de l'urne.**
On ajoute $2$ boules rouges : il y a donc $1+2=3$ boules rouges. L'urne contient $10$ boules en tout, donc $10-3=7$ boules blanches.

**Étape 2 — Calculer $E(X)$ avec des indicateurs.**
Numérotons les deux boules tirées. Pour $i=1,2$, soit $X_i$ l'indicateur « la $i$-ième boule tirée est rouge ». Chaque boule a la probabilité $\frac{3}{10}$ d'être rouge, donc $E(X_i)=\frac{3}{10}$ et
$$E(X)=E(X_1)+E(X_2)=2\times\frac{3}{10}=\frac{3}{5}=0{,}6.$$

**Étape 3 — Vérifier par la loi de $X$.**
$P(X=0)=\frac{7}{10}\times\frac{6}{9}=\frac{7}{15}$, $P(X=1)=2\times\frac{3}{10}\times\frac{7}{9}=\frac{7}{15}$ et $P(X=2)=\frac{3}{10}\times\frac{2}{9}=\frac{1}{15}$. Alors $E(X)=\frac{7}{15}+2\times\frac{1}{15}=\frac{9}{15}=\frac{3}{5}$ : le calcul par indicateurs est bien plus rapide.

> **Conclusion.** L'espérance du nombre de boules rouges tirées est $\boxed{0.6}$.`,
    r`**Étape 1 — Écrire $X$ comme somme d'indicateurs.**
Pour $i=1,\dots,n$, soit $Y_i$ l'indicateur « la $i$-ième coordonnée vaut $1$ ». Alors $X=Y_1+\dots+Y_n$. Chaque coordonnée vaut $1$ avec la probabilité $\frac{1}{2}$, donc $E(Y_i)=\frac{1}{2}$ et
$$E(X)=\frac{n}{2}.$$

**Étape 2 — Calculer $E(X^2)$.**
En développant le carré,
$$X^2=\sum_{i=1}^{n}Y_i^2+2\sum_{1\le i<j\le n}Y_iY_j.$$
Or $Y_i^2=Y_i$ donc $E(Y_i^2)=\frac{1}{2}$. Pour $i\neq j$, le produit $Y_iY_j$ vaut $1$ si et seulement si les deux coordonnées valent $1$, ce qui arrive avec la probabilité $\frac{1}{4}$. Il y a $\binom{n}{2}=\frac{n(n-1)}{2}$ paires, d'où
$$E(X^2)=\frac{n}{2}+2\times\frac{n(n-1)}{2}\times\frac{1}{4}=\frac{n}{2}+\frac{n(n-1)}{4}=\frac{n^2+n}{4}.$$

**Étape 3 — Calculer la variance.**
$$\mathrm{Var}(X)=E(X^2)-E(X)^2=\frac{n^2+n}{4}-\frac{n^2}{4}=\frac{n}{4}.$$
Pour $n=16$, on obtient $\mathrm{Var}(X)=\frac{16}{4}=4$.

> **Conclusion.** Pour $n=16$, la variance de $X$ vaut $\boxed{4}$.`,
  ],
  "1re-variables-aleatoires-jeux-s0": [
    r`**Étape 1 — Identifier le gain brut et la mise.**
Le gain brut est la valeur du lot reçu, soit $B = 12$ €. La mise versée avant l'épreuve est $m = 5$ €.

**Étape 2 — Calculer le gain algébrique.**
Le gain algébrique est le bilan financier de la partie :
$$G = B - m = 12 - 5 = 7.$$
Le joueur récupère plus qu'il n'a misé : il réalise un bénéfice de $7$ €.

**Étape 3 — Interpréter le signe.**
Comme $G > 0$, la partie est gagnante pour le joueur. Attention à ne pas confondre le gain brut $12$ € avec le gain net $7$ € : la mise doit toujours être retranchée.

> **Conclusion.** Le gain algébrique du joueur lorsqu'il gagne est $\boxed{7}$ €.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le gain brut $B$ vaut $6$ avec la probabilité $\frac{1}{6}$ et $0$ avec la probabilité $\frac{5}{6}$. Donc
$$E(B) = 6 \times \frac{1}{6} + 0 \times \frac{5}{6} = 1.$$

**Étape 2 — Retrancher la mise.**
Par linéarité de l'espérance, $E(G) = E(B) - m = 1 - 2 = -1$. Le joueur perd en moyenne $1$ € par partie : le jeu lui est défavorable.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($1$ €) est l'espérance du gain brut, sans déduction de la mise. La proposition D ($4$ €) correspond à tort au calcul $6 - 2$. La proposition C ($\frac{2}{3}$ €) vient de l'erreur qui consiste à ne retrancher la mise que dans le cas gagnant : $4 \times \frac{1}{6} = \frac{2}{3}$. Seule B donne le bon bilan.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ € ».`,
    r`**Étape 1 — Utiliser la loi du gain brut.**
Notons $B$ le gain brut. La roue compte $8$ secteurs équiprobables : $B = 24$ pour $1$ secteur, $B = 8$ pour $2$ secteurs et $B = 0$ pour $5$ secteurs. Donc
$$E(B) = 24 \times \frac{1}{8} + 8 \times \frac{2}{8} + 0 \times \frac{5}{8} = 3 + 2 = 5.$$

**Étape 2 — Soustraire la mise.**
Le gain algébrique vérifie $G = B - 4$, donc par linéarité de l'espérance :
$$E(G) = E(B) - 4 = 5 - 4 = 1.$$

**Étape 3 — Interpréter.**
En moyenne, le joueur gagne $1$ € par partie sur un grand nombre de lancers : le jeu lui est favorable.

> **Conclusion.** L'espérance du gain algébrique est $\boxed{1}$ €.`,
    r`**Étape 1 — Rappeler la définition.**
Pour un jeu de mise $m$ et de gain brut $B$, le gain algébrique est $G = B - m$ et son espérance est $E(G) = E(B) - m$.

**Étape 2 — Interpréter $E(G) = 0$.**
Ici $E(G) = 0$ signifie $E(B) = m$ : en moyenne, le joueur récupère exactement sa mise. Sur un grand nombre de parties, son bilan moyen est nul : ni bénéfice, ni perte.

**Étape 3 — Conclure sur le vocabulaire.**
Un jeu dont l'espérance du gain algébrique est nulle est dit équitable. Si $E(G) > 0$, il est favorable au joueur ; si $E(G) < 0$, il lui est défavorable, donc favorable à l'organisateur.

> **Conclusion.** Un jeu tel que $E(G) = 0$ est un jeu « équitable ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Notons $B$ le gain brut d'un billet acheté au hasard. Les $200$ billets sont équiprobables :
$$E(B) = 500 \times \frac{1}{200} + 100 \times \frac{4}{200} + 20 \times \frac{10}{200}.$$
On obtient
$$E(B) = 2{,}5 + 2 + 1 = 5{,}5.$$

**Étape 2 — Retrancher le prix du billet.**
Le gain algébrique est $G = B - 5$, d'où
$$E(G) = E(B) - 5 = 5{,}5 - 5 = 0{,}5.$$

**Étape 3 — Interpréter.**
Pour l'acheteur, l'espérance est positive : le jeu lui est légèrement favorable, avec un gain moyen de $0{,}50$ € par billet.

> **Conclusion.** L'espérance du gain algébrique est $\boxed{0.5}$ €.`,
    r`**Étape 1 — Interpréter l'espérance.**
L'espérance $E(G) = -0{,}4$ € est le gain moyen par partie lorsque l'on joue un grand nombre de fois. Le signe négatif indique une perte moyenne de $0{,}4$ € par partie : le jeu est défavorable au joueur.

**Étape 2 — Calculer la prévision sur $500$ parties.**
La perte totale attendue vaut
$$500 \times 0{,}4 = 200.$$
Le joueur peut donc s'attendre à une perte totale d'environ $200$ €.

**Étape 3 — Éliminer les autres propositions.**
B annonce un gain, alors que l'espérance est négative. C et D correspondent à des erreurs de calcul : $500 \times 0{,}4 = 200$ et non $40$ ni $20$. Attention à ne pas multiplier $-0{,}4$ par $100$ seulement.

> **Conclusion.** La bonne réponse est la proposition A : « une perte totale d'environ $200$ € ».`,
    r`**Étape 1 — Vérifier la formule du gain algébrique.**
Le gain algébrique est le bilan financier de la partie : le joueur encaisse $B$ et a versé $m$, donc $G = B - m$. La proposition A est vraie.

**Étape 2 — Étudier l'équité.**
Par linéarité, $E(G) = E(B) - m$. Le jeu est équitable lorsque $E(G) = 0$, c'est-à-dire $E(B) = m$, et non lorsque $E(G) = m$. La proposition B est fausse.

**Étape 3 — Interpréter le signe de $E(G)$.**
Si $E(G) < 0$, le joueur perd en moyenne : le jeu est défavorable au joueur, donc favorable à l'organisateur : C est vraie. Si $E(G) > 0$, le jeu est favorable au joueur : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le gain algébrique est donné par $G = B - m$. » et la proposition C : « Si $E(G) < 0$, le jeu est favorable à l'organisateur. ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Notons $B$ le gain brut. La roue compte $20$ secteurs équiprobables :
$$E(B) = 100 \times \frac{1}{20} + 20 \times \frac{4}{20} + 0 \times \frac{15}{20} = 5 + 4 = 9.$$

**Étape 2 — Écrire la condition d'équité.**
Le gain algébrique est $G = B - m$, donc $E(G) = E(B) - m = 9 - m$. Le jeu est équitable si et seulement si $E(G) = 0$, c'est-à-dire
$$9 - m = 0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $m = 9$ €. Avec une mise de $9$ €, $E(G) = 9 - 9 = 0$ : le joueur récupère en moyenne exactement sa mise.

> **Conclusion.** La mise qui rend le jeu équitable est $\boxed{9}$ €.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Sur les $16$ secteurs équiprobables,
$$E(B) = 80 \times \frac{1}{16} + 16 \times \frac{5}{16} + 0 \times \frac{10}{16} = 5 + 5 = 10.$$

**Étape 2 — En déduire l'espérance du gain algébrique.**
Avec une mise de $8$ €, $G = B - 8$, donc
$$E(G) = E(B) - 8 = 10 - 8 = 2.$$
Le jeu est favorable au joueur : il gagne en moyenne $2$ € par partie.

**Étape 3 — Multiplier par le nombre de parties.**
Sur $300$ parties jouées dans les mêmes conditions, le gain total espéré vaut
$$300 \times 2 = 600.$$
Il s'agit d'une valeur moyenne, pas d'un gain garanti.

> **Conclusion.** Le gain total que le joueur peut espérer sur $300$ parties est $\boxed{600}$ €.`,
    r`**Étape 1 — Déterminer la loi du gain brut.**
Le dé a $6$ faces équiprobables. Le joueur reçoit $10$ € pour la face $6$ (probabilité $\frac{1}{6}$), $4$ € pour les faces $4$ et $5$ (probabilité $\frac{2}{6}$) et $0$ € pour les faces $1$, $2$, $3$ (probabilité $\frac{3}{6}$).

**Étape 2 — Calculer $E(B)$ puis $E(G)$.**
$$E(B) = 10 \times \frac{1}{6} + 4 \times \frac{2}{6} + 0 \times \frac{3}{6} = \frac{10 + 8}{6} = \frac{18}{6} = 3.$$
La mise est $m = 4$, donc
$$E(G) = E(B) - 4 = 3 - 4 = -1.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
Comme $E(G) < 0$, le jeu est défavorable au joueur : la proposition C est correcte. A et B sont fausses (espérance ou signe erroné). D est fausse : on obtiendrait $-4$ en oubliant totalement le gain brut, c'est-à-dire en calculant $0 - 4$.

> **Conclusion.** La bonne réponse est la proposition C : « $E(G) = -1$ : le jeu est défavorable au joueur ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le dé a $6$ faces équiprobables : le gain brut vaut $20$ avec la probabilité $\frac{1}{6}$, $5$ avec la probabilité $\frac{1}{6}$ et $0$ avec la probabilité $\frac{4}{6}$. Ainsi
$$E(B) = 20 \times \frac{1}{6} + 5 \times \frac{1}{6} + 0 \times \frac{4}{6} = \frac{25}{6}.$$
La proposition A est vraie.

**Étape 2 — Calculer $E(G)$ et en déduire la nature du jeu.**
$$E(G) = E(B) - 5 = \frac{25}{6} - \frac{30}{6} = -\frac{5}{6}.$$
La proposition C est vraie. Comme $E(G) \neq 0$, le jeu n'est pas équitable : B est fausse.

**Étape 3 — Vérifier la proposition D.**
Sur $600$ parties, le gain total espéré vaut $600 \times \left(-\frac{5}{6}\right) = -500$ €, soit une perte d'environ $500$ € et non un gain. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'espérance du gain brut vaut $E(B) = \frac{25}{6}$ €. » et la proposition C : « L'espérance du gain algébrique vaut $E(G) = -\frac{5}{6}$ €. ».`,
    r`**Étape 1 — Calculer $E(B)$ en fonction de $L$.**
Les $1000$ billets sont équiprobables. Le gain brut vaut $L$ pour $1$ billet, $100$ pour $10$ billets et $10$ pour $100$ billets :
$$E(B) = L \times \frac{1}{1000} + 100 \times \frac{10}{1000} + 10 \times \frac{100}{1000} = \frac{L}{1000} + 1 + 1 = \frac{L}{1000} + 2.$$

**Étape 2 — Écrire la condition « favorable au joueur ».**
Avec une mise de $5$ €,
$$E(G) = E(B) - 5 = \frac{L}{1000} + 2 - 5 = \frac{L}{1000} - 3.$$
Le jeu est favorable au joueur si et seulement si $E(G) > 0$, soit $\frac{L}{1000} > 3$, c'est-à-dire $L > 3000$.

**Étape 3 — Tenir compte de la contrainte.**
Pour $L = 3000$ €, $E(G) = 0$ : le jeu est seulement équitable. Comme $L$ est un multiple de $100$ € strictement supérieur à $3000$, la plus petite valeur est $L = 3100$ €. Vérification : $E(G) = 3{,}1 - 3 = 0{,}1 > 0$.

> **Conclusion.** La plus petite valeur possible du lot principal est $\boxed{3100}$ €.`,
    r`**Étape 1 — Déterminer la loi du gain brut.**
Le dé a $6$ faces équiprobables. Les résultats pairs $2$, $4$, $6$ (soit $3$ faces) rapportent $10$ € ; les résultats $1$ et $3$ (soit $2$ faces) rapportent $4$ € ; le résultat $5$ (soit $1$ face) rapporte $0$ €.

**Étape 2 — Calculer l'espérance du gain brut.**
$$E(B) = 10 \times \frac{3}{6} + 4 \times \frac{2}{6} + 0 \times \frac{1}{6} = 5 + \frac{4}{3} = \frac{15}{3} + \frac{4}{3} = \frac{19}{3}.$$

**Étape 3 — Retrancher la mise $x$.**
Le gain algébrique est $G = B - x$. Par linéarité de l'espérance,
$$E(G) = E(B) - x = \frac{19}{3} - x.$$
Le jeu est favorable au joueur lorsque $x < \frac{19}{3}$, équitable lorsque $x = \frac{19}{3}$ et défavorable lorsque $x > \frac{19}{3}$.

> **Conclusion.** L'espérance du gain algébrique est $\boxed{19/3 - x}$.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
$$E(B) = 100 \times \frac{1}{10} + 20 \times \frac{2}{10} + 0 \times \frac{7}{10} = 10 + 4 = 14.$$

**Étape 2 — Calculer l'espérance du gain algébrique.**
La mise est $m = 10$, donc
$$E(G) = E(B) - 10 = 14 - 10 = 4.$$
Comme $E(G) > 0$, le jeu est favorable au joueur : la proposition D est exacte.

**Étape 3 — Éliminer les autres propositions.**
C confond $E(G)$ avec $E(B) = 14$ €. A et B reposent sur la fréquence des parties perdantes : perdre souvent ne signifie pas perdre en moyenne, car les gains élevés compensent les pertes. Ici, $E(G) = 4 \neq 0$, donc le jeu n'est pas équitable.

> **Conclusion.** La bonne réponse est la proposition D : « Le jeu est favorable au joueur, avec $E(G) = 4$ €. ».`,
    r`**Étape 1 — Compter les issues favorables.**
Les deux dés équilibrés donnent $36$ issues équiprobables. La somme vaut $7$ pour les couples $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$, soit $6$ issues. Elle vaut $11$ pour $(5,6)$ et $(6,5)$, soit $2$ issues.

**Étape 2 — Calculer l'espérance du gain brut.**
$$E(B) = 18 \times \frac{6}{36} + 9 \times \frac{2}{36} + 0 \times \frac{28}{36} = 3 + 0{,}5 = 3{,}5.$$

**Étape 3 — Retrancher la mise.**
$$E(G) = E(B) - 4 = 3{,}5 - 4 = -0{,}5.$$
Le jeu est défavorable au joueur : il perd en moyenne $0{,}50$ € par partie.

> **Conclusion.** Le gain algébrique moyen par partie est $\boxed{-0.5}$ €.`,
    r`**Étape 1 — Calculer l'espérance du gain brut du joueur.**
Le jeu de $32$ cartes contient $4$ as, $4$ rois et $4$ dames, tous équiprobables :
$$E(B) = 20 \times \frac{4}{32} + 8 \times \frac{4}{32} + 2 \times \frac{4}{32} = 2{,}5 + 1 + 0{,}25 = 3{,}75.$$

**Étape 2 — Calculer l'espérance du gain algébrique du joueur.**
Avec une mise de $5$ €,
$$E(G) = E(B) - 5 = 3{,}75 - 5 = -1{,}25.$$
Le joueur perd en moyenne $1{,}25$ € par partie : le bénéfice moyen de l'organisateur est donc de $1{,}25$ € par partie.

**Étape 3 — Résoudre l'inéquation.**
Pour $n$ parties, le bénéfice moyen de l'organisateur vaut $1{,}25\,n$. On veut
$$1{,}25\,n > 1000 \iff n > \frac{1000}{1{,}25} = 800.$$
Le bénéfice doit dépasser strictement $1000$ € : $n = 800$ donne exactement $1000$ €, donc le plus petit entier convenable est $n = 801$.

> **Conclusion.** Le nombre minimal de parties à organiser est $\boxed{801}$.`,
    r`**Étape 1 — Calculer la probabilité d'obtenir un double.**
Les deux dés donnent $36$ issues équiprobables. Les doubles sont $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$, $(5,5)$ et $(6,6)$, soit $6$ issues : la probabilité est $\frac{6}{36} = \frac{1}{6}$.

**Étape 2 — Calculer la probabilité d'obtenir une somme égale à $7$.**
Les issues favorables sont $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$ et $(6,1)$, soit $6$ issues : la probabilité est aussi $\frac{6}{36} = \frac{1}{6}$. Les deux événements sont disjoints, car un double a une somme paire, jamais égale à $7$.

**Étape 3 — Calculer $E(B)$ puis $E(G)$.**
$$E(B) = 24 \times \frac{1}{6} + 9 \times \frac{1}{6} + 0 \times \frac{2}{3} = 4 + 1{,}5 = 5{,}5 = \frac{11}{2}.$$
Comme $G = B - x$,
$$E(G) = E(B) - x = \frac{11}{2} - x.$$

> **Conclusion.** L'espérance du gain algébrique est $\boxed{11/2 - x}$.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Les $12$ secteurs sont équiprobables :
$$E(B) = 36 \times \frac{1}{12} + 12 \times \frac{2}{12} + 4 \times \frac{3}{12} + 0 \times \frac{6}{12} = 3 + 2 + 1 = 6.$$

**Étape 2 — Calculer l'espérance du gain algébrique.**
La mise est $m = 4$, donc
$$E(G) = E(B) - 4 = 6 - 4 = 2.$$
Comme $E(G) > 0$, le jeu est favorable au joueur, avec un gain moyen de $2$ € par partie.

**Étape 3 — Vérifier les propositions.**
Sur $50$ parties, le gain total espéré vaut $50 \times 2 = 100$ € : la proposition B est vraie. A est fausse car $E(G) \neq 0$. C est fausse : perdre dans la moitié des cas ne rend pas le jeu défavorable. D est fausse : $6$ € est $E(B)$, et non $E(G)$.

> **Conclusion.** La bonne réponse est la proposition B : « Le jeu est favorable au joueur : sur $50$ parties, il peut espérer gagner environ $100$ €. ».`,
    r`**Étape 1 — Dénombrer les issues favorables.**
Les deux dés donnent $36$ issues équiprobables. La somme vaut $2$ ou $12$ pour $(1,1)$ et $(6,6)$, soit $2$ issues. Elle vaut $3$ ou $11$ pour $(1,2)$, $(2,1)$, $(5,6)$, $(6,5)$, soit $4$ issues.

**Étape 2 — Calculer $E(B)$ et $E(G)$.**
$$E(B) = 20 \times \frac{2}{36} + 10 \times \frac{4}{36} = \frac{40 + 40}{36} = \frac{80}{36} = \frac{20}{9}.$$
Avec la mise de $5$ €,
$$E(G) = \frac{20}{9} - 5 = \frac{20}{9} - \frac{45}{9} = -\frac{25}{9}.$$
Donc A est fausse (le jeu est défavorable) et D est fausse ($-\frac{5}{9} \neq -\frac{25}{9}$).

**Étape 3 — Prévision sur $90$ parties.**
La perte moyenne par partie est $\frac{25}{9}$ €, donc sur $90$ parties :
$$90 \times \frac{25}{9} = 10 \times 25 = 250.$$
Le joueur peut espérer une perte totale d'environ $250$ € : B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'espérance du gain brut vaut $E(B) = \frac{20}{9}$ €. » et la proposition C : « Sur $90$ parties, le joueur peut espérer une perte totale d'environ $250$ €. ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
La roue compte $9$ secteurs équiprobables :
$$E(B) = 12 \times \frac{2}{9} + 5 \times \frac{3}{9} + 0 \times \frac{4}{9} = \frac{24 + 15}{9} = \frac{39}{9} = \frac{13}{3}.$$

**Étape 2 — Calculer l'espérance du gain algébrique.**
La mise est $m = 5$, donc
$$E(G) = E(B) - 5 = \frac{13}{3} - \frac{15}{3} = -\frac{2}{3}.$$

**Étape 3 — Interpréter le signe.**
On a $E(G) < 0$ : sur un grand nombre de parties, le joueur perd en moyenne $\frac{2}{3}$ € par partie. Le jeu lui est donc défavorable. Remarquons que le joueur gagne quelque chose dans $5$ secteurs sur $9$, soit plus d'une fois sur deux, ce qui ne suffit pas à rendre le jeu favorable.

> **Conclusion.** Le jeu est « défavorable » au joueur.`,
  ],
  "1re-variables-aleatoires-jeux-s2": [
    r`**Étape 1 — Espérance de gain de la stratégie A.**
Le gain brut $B_A$ vaut $10$ avec la probabilité $\frac{1}{2}$ et $0$ sinon, donc $E(B_A) = 10 \times \frac{1}{2} = 5$. La mise est de $4$ €, d'où
$$E(G_A) = E(B_A) - 4 = 5 - 4 = 1.$$

**Étape 2 — Espérance de gain de la stratégie B.**
De même, $E(B_B) = 25 \times \frac{1}{8} = 3{,}125$, donc $E(G_B) = 3{,}125 - 4 = -0{,}875$.

**Étape 3 — Comparer et éliminer les autres propositions.**
Comme $1 > -0{,}875$, la stratégie A a la plus grande espérance de gain, égale à $1$ € : la proposition B est la bonne. A et D citent à tort la stratégie B, d'espérance négative. C oublie de retrancher la mise et donne l'espérance du gain brut $E(B_A) = 5$ au lieu de celle du gain algébrique.

> **Conclusion.** La bonne réponse est la proposition B : « La stratégie A, avec une espérance de gain de $1$ €. »`,
    r`**Étape 1 — Loi du gain brut.**
Notons $B$ le gain brut. Les probabilités de gagner sont $\frac{1}{20}$ et $\frac{1}{4} = \frac{5}{20}$, donc la probabilité de ne rien gagner est $1 - \frac{1}{20} - \frac{5}{20} = \frac{14}{20} = \frac{7}{10}$.

**Étape 2 — Espérance du gain brut.**
$$E(B) = 20 \times \frac{1}{20} + 5 \times \frac{1}{4} + 0 \times \frac{7}{10} = 1 + 1{,}25 = 2{,}25.$$

**Étape 3 — Retrancher la mise.**
Le billet coûte $3$ €, donc $G = B - 3$ et
$$E(G) = E(B) - 3 = 2{,}25 - 3 = -0{,}75.$$
En moyenne, le joueur perd $0{,}75$ € par billet : la loterie lui est défavorable.

> **Conclusion.** L'espérance de gain algébrique vaut $\boxed{-0.75}$ €.`,
    r`**Étape 1 — Passer du gain brut au gain algébrique.**
La mise est $m = 2$ €. Le gain algébrique vaut $G = B - 2$, donc son espérance est
$$E(G) = E(B) - m = 2{,}40 - 2 = 0{,}40.$$

**Étape 2 — Interpréter le signe de l'espérance.**
Comme $E(G) = 0{,}40 > 0$, le joueur gagne en moyenne $0{,}40$ € par partie : le jeu lui est favorable. Il serait équitable si $E(G) = 0$ (soit $E(B) = 2$) et défavorable si $E(G) < 0$.

> **Conclusion.** Le jeu est favorable au joueur : la réponse est « favorable ».`,
    r`**Étape 1 — Rôle de l'espérance.**
L'espérance de gain $E(G)$ est la moyenne des gains algébriques pondérée par leurs probabilités : elle mesure le centre de la distribution. À mises comparables, la stratégie d'espérance la plus élevée est la plus intéressante à long terme. A est vraie.

**Étape 2 — Centre ou dispersion.**
L'espérance ne renseigne pas sur la dispersion : ce sont la variance $V(G)$ et l'écart type $\sigma(G)$ qui la mesurent. B est fausse et D est vraie.

**Étape 3 — Deux stratégies de même espérance.**
Deux stratégies peuvent avoir exactement la même espérance de gain et des risques très différents (gain modeste fréquent contre gros gain rare). C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À mises comparables, la stratégie dont l'espérance de gain est la plus élevée est la plus intéressante à long terme. », la proposition C : « Deux stratégies peuvent avoir la même espérance de gain et des risques très différents. » et la proposition D : « La variance et l'écart type mesurent la dispersion des gains. ».`,
    r`**Étape 1 — Loi du gain algébrique.**
Avec une mise de $5$ €, $G$ vaut $11 - 5 = 6$ avec la probabilité $\frac{1}{2}$, et $0 - 5 = -5$ avec la probabilité $\frac{1}{2}$.

**Étape 2 — Espérance.**
$$E(G) = 6 \times \frac{1}{2} + (-5) \times \frac{1}{2} = 3 - 2{,}5 = 0{,}5.$$

**Étape 3 — Variance et écart type.**
$$E(G^2) = 6^2 \times \frac{1}{2} + (-5)^2 \times \frac{1}{2} = 18 + 12{,}5 = 30{,}5,$$
donc $V(G) = 30{,}5 - 0{,}5^2 = 30{,}25$ et $\sigma(G) = \sqrt{30{,}25} = 5{,}5$.

**Étape 4 — Vérification.**
Comme $G = B - 5$, on a $V(G) = V(B)$ et $E(B) = 5{,}5$, donc $V(B) = 11^2 \times \frac{1}{2} - 5{,}5^2 = 60{,}5 - 30{,}25 = 30{,}25$. Le résultat est confirmé.

> **Conclusion.** L'écart type du gain algébrique vaut $\boxed{5.5}$ €.`,
    r`**Étape 1 — Espérances de gain.**
Pour A : $E(G_A) = 8 \times \frac{1}{2} - 3 = 1$. Pour B : $E(G_B) = 32 \times \frac{1}{8} - 3 = 4 - 3 = 1$. Les deux espérances sont égales : D est fausse.

**Étape 2 — Écarts types.**
Pour A, $G_A$ vaut $5$ ou $-3$ avec la probabilité $\frac{1}{2}$, donc $V(G_A) = \frac{25 + 9}{2} - 1^2 = 16$ et $\sigma(G_A) = 4$. Pour B, $G_B$ vaut $29$ avec la probabilité $\frac{1}{8}$ et $-3$ avec la probabilité $\frac{7}{8}$ : $E(G_B^2) = \frac{841}{8} + \frac{63}{8} = 113$, donc $V(G_B) = 113 - 1 = 112$ et $\sigma(G_B) = \sqrt{112} \approx 10{,}58$.

**Étape 3 — Conclure sur le risque.**
Comme $\sigma(G_A) < \sigma(G_B)$, la stratégie A est moins risquée que B : C est vraie. B est fausse, car une même espérance n'implique pas le même risque. A est fausse, car un gain maximal élevé ne signifie pas un risque faible.

> **Conclusion.** La bonne réponse est la proposition C : « La stratégie A est moins risquée que B, car son écart type est plus petit. »`,
    r`**Étape 1 — Loi du gain brut.**
Le dé donne un $6$ avec la probabilité $\frac{1}{6}$, un $4$ ou un $5$ avec la probabilité $\frac{2}{6} = \frac{1}{3}$, et aucun gain avec la probabilité $1 - \frac{1}{6} - \frac{1}{3} = \frac{1}{2}$.

**Étape 2 — Espérance du gain brut.**
$$E(B) = 12 \times \frac{1}{6} + 3 \times \frac{1}{3} + 0 \times \frac{1}{2} = 2 + 1 = 3.$$

**Étape 3 — Condition d'équité.**
Le jeu est équitable lorsque $E(G) = 0$, soit $E(B) - m = 0$, c'est-à-dire $m = E(B) = 3$ €. Vérification : avec $m = 3$, $E(G) = 3 - 3 = 0$.

> **Conclusion.** La mise qui rend le jeu équitable est $\boxed{3}$ €.`,
    r`**Étape 1 — Définir l'étendue.**
L'étendue d'une variable aléatoire est la différence entre sa plus grande et sa plus petite valeur possible.

**Étape 2 — Calculer l'étendue de chaque stratégie.**
Pour la stratégie A : $5 - (-2) = 7$, soit une étendue de $7$ €. Pour la stratégie B : $18 - (-2) = 20$, soit une étendue de $20$ €.

**Étape 3 — Comparer.**
Comme $7 < 20$, la stratégie A a l'étendue la plus petite : ses gains sont les moins dispersés. Les deux stratégies ont pourtant la même espérance de gain et la même perte maximale ($-2$ €), ce qui montre que l'espérance ne suffit pas à comparer les risques.

> **Conclusion.** La stratégie dont l'étendue des gains est la plus petite est la stratégie A : la réponse est « A ».`,
    r`**Étape 1 — Loi du gain algébrique.**
Les gains algébriques possibles sont $16 - 4 = 12$, $6 - 4 = 2$ et $0 - 4 = -4$. La troisième probabilité vaut $1 - \frac{1}{8} - \frac{1}{4} = \frac{5}{8}$.

**Étape 2 — Espérance.**
$$E(G) = 12 \times \frac{1}{8} + 2 \times \frac{1}{4} + (-4) \times \frac{5}{8} = 1{,}5 + 0{,}5 - 2{,}5 = -0{,}5.$$

**Étape 3 — Moment d'ordre 2 puis variance.**
$$E(G^2) = 144 \times \frac{1}{8} + 4 \times \frac{1}{4} + 16 \times \frac{5}{8} = 18 + 1 + 10 = 29.$$
Donc $V(G) = E(G^2) - E(G)^2 = 29 - (-0{,}5)^2 = 29 - 0{,}25 = 28{,}75$.

**Étape 4 — Vérification par le gain brut.**
$E(B) = 16 \times \frac{1}{8} + 6 \times \frac{1}{4} = 3{,}5$ et $E(B^2) = 256 \times \frac{1}{8} + 36 \times \frac{1}{4} = 41$, d'où $V(B) = 41 - 3{,}5^2 = 28{,}75$. On retrouve bien $V(G) = V(B)$.

> **Conclusion.** La variance du gain algébrique vaut $\boxed{28.75}$.`,
    r`**Étape 1 — Calculer les espérances.**
$E(G_A) = 8 \times \frac{1}{2} - 3 = 1$ et $E(G_B) = 40 \times \frac{1}{10} - 3 = 1$. Les deux espérances sont égales à $1$ € : A est vraie.

**Étape 2 — Comparer les écarts types.**
Pour A, $G_A$ vaut $5$ ou $-3$ avec la probabilité $\frac{1}{2}$ : $V(G_A) = \frac{25 + 9}{2} - 1 = 16$, donc $\sigma(G_A) = 4$. Pour B, $G_B$ vaut $37$ avec la probabilité $\frac{1}{10}$ et $-3$ avec la probabilité $\frac{9}{10}$ : $E(G_B^2) = \frac{1369}{10} + \frac{81}{10} = 145$, donc $V(G_B) = 145 - 1 = 144$ et $\sigma(G_B) = 12$. Comme $4 < 12$, A est moins risquée : B est vraie.

**Étape 3 — Interpréter à long terme et comparer les probabilités de perte.**
Sur un grand nombre de parties, les deux stratégies rapportent le même gain moyen ($1$ € par partie) : le gain maximal plus élevé de B ne le rend pas plus intéressant, et son risque est plus grand. C est fausse. Enfin, la probabilité de perdre la mise vaut $\frac{1}{2}$ pour A et $\frac{9}{10}$ pour B : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les deux stratégies ont la même espérance de gain, égale à $1$ €. », la proposition B : « La stratégie A est moins risquée que la stratégie B, car son écart type est plus petit. » et la proposition D : « La probabilité de perdre la mise est plus grande avec la stratégie B qu'avec la stratégie A. ».`,
    r`**Étape 1 — Loi du gain algébrique.**
Avec une mise de $4$ €, $G$ vaut $10 - 4 = 6$ avec la probabilité $p$, et $0 - 4 = -4$ avec la probabilité $1 - p$.

**Étape 2 — Espérance.**
$$E(G) = 6p - 4(1 - p) = 6p - 4 + 4p = 10p - 4.$$

**Étape 3 — Moment d'ordre 2.**
$$E(G^2) = 6^2 p + (-4)^2(1 - p) = 36p + 16(1 - p) = 16 + 20p.$$

**Étape 4 — Variance et vérification.**
$$V(G) = E(G^2) - E(G)^2 = 16 + 20p - (10p - 4)^2 = 16 + 20p - (100p^2 - 80p + 16) = 100p - 100p^2.$$
Ainsi $V(G) = 100p(1 - p)$. On retrouve ce résultat avec le gain brut $B$ : $E(B) = 10p$, $E(B^2) = 100p$ et $V(G) = V(B) = 100p - 100p^2$.

> **Conclusion.** La variance du gain algébrique est $\boxed{100p(1-p)}$.`,
    r`**Étape 1 — Effet sur l'espérance.**
Par linéarité de l'espérance, $E(G') = E(G - 1) = E(G) - 1$ : l'espérance de gain diminue de $1$ €.

**Étape 2 — Effet sur la variance et l'écart type.**
On a $G' - E(G') = (G - 1) - (E(G) - 1) = G - E(G)$, donc
$$V(G') = E\left(\left(G' - E(G')\right)^2\right) = E\left(\left(G - E(G)\right)^2\right) = V(G).$$
Ainsi $V(G') = V(G)$ et $\sigma(G') = \sigma(G)$ : l'écart type ne change pas.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car l'écart type ne diminue pas ; C est fausse car l'espérance change ; D est fausse car la variance ne diminue pas (elle reste égale à $V(G)$). Seule A est vraie : augmenter la mise dégrade le gain moyen sans modifier la dispersion.

> **Conclusion.** La bonne réponse est la proposition A : « L'espérance de gain diminue de $1$ € et l'écart type reste inchangé. »`,
    r`**Étape 1 — Étudier la stratégie A.**
Les gains algébriques de A sont $4$ (probabilité $\frac{1}{2}$), $-1$ (probabilité $\frac{1}{4}$) et $-5$ (probabilité $\frac{1}{4}$). Donc
$$E(G_A) = 4 \times \frac{1}{2} - 1 \times \frac{1}{4} - 5 \times \frac{1}{4} = 2 - 0{,}25 - 1{,}25 = 0{,}5.$$
$$E(G_A^2) = 16 \times \frac{1}{2} + 1 \times \frac{1}{4} + 25 \times \frac{1}{4} = 8 + 0{,}25 + 6{,}25 = 14{,}5,$$
d'où $V(G_A) = 14{,}5 - 0{,}5^2 = 14{,}25$ et $\sigma(G_A) = \sqrt{14{,}25} \approx 3{,}77$.

**Étape 2 — Étudier la stratégie B.**
Les gains algébriques de B sont $15$ (probabilité $\frac{1}{4}$) et $-5$ (probabilité $\frac{3}{4}$). Donc
$$E(G_B) = 15 \times \frac{1}{4} - 5 \times \frac{3}{4} = 3{,}75 - 3{,}75 = 0.$$
$$E(G_B^2) = 225 \times \frac{1}{4} + 25 \times \frac{3}{4} = 56{,}25 + 18{,}75 = 75,$$
d'où $V(G_B) = 75 - 0^2 = 75$ et $\sigma(G_B) = \sqrt{75} \approx 8{,}66$.

**Étape 3 — Comparer et conclure.**
$E(G_A) = 0{,}5 > 0 = E(G_B)$ et $V(G_A) = 14{,}25 < 75 = V(G_B)$ : la stratégie A a à la fois la plus grande espérance de gain et le plus petit risque, elle domine donc B. Sa variance vaut $14{,}25$.

> **Conclusion.** La stratégie dominante est la stratégie A, dont la variance vaut $\boxed{14.25}$.`,
    r`**Étape 1 — Comparer les espérances de gain.**
Pour A : $E(G_A) = 6 \times \frac{1}{2} - 2 = 1$. Pour B : $E(G_B) = 35 \times \frac{1}{10} - 2 = 3{,}5 - 2 = 1{,}5$. Comme $1{,}5 > 1$, la stratégie B est la plus intéressante à long terme : le joueur choisit B.

**Étape 2 — Calculer l'écart type de la stratégie B.**
Les gains algébriques de B sont $35 - 2 = 33$ (probabilité $\frac{1}{10}$) et $-2$ (probabilité $\frac{9}{10}$). Ainsi
$$E(G_B^2) = 33^2 \times \frac{1}{10} + (-2)^2 \times \frac{9}{10} = 108{,}9 + 3{,}6 = 112{,}5,$$
donc $V(G_B) = 112{,}5 - 1{,}5^2 = 112{,}5 - 2{,}25 = 110{,}25$ et $\sigma(G_B) = \sqrt{110{,}25} = 10{,}5$.

**Étape 3 — Éliminer les autres propositions.**
A et C choisissent la stratégie A, dont l'espérance est plus faible ; de plus $\sigma(G_A) = 3$ (sa variance vaut $9$), donc C confond variance et écart type. D donne la variance de $G_B$ ($110{,}25$) et non son écart type. La stratégie B est plus risquée que A ($\sigma$ plus grand, probabilité de perdre la mise $\frac{9}{10}$ contre $\frac{1}{2}$), mais c'est elle qui maximise le gain moyen sur un grand nombre de parties.

> **Conclusion.** La bonne réponse est la proposition B : « La stratégie B, avec un écart type de $10{,}5$. »`,
    r`**Étape 1 — Calculer les espérances de gain.**
Pour A, la probabilité de gagner est $\frac{1}{6}$ : $E(G_A) = 9 \times \frac{1}{6} - 3 = 1{,}5 - 3 = -1{,}5$. Pour B, un nombre pair sort avec la probabilité $\frac{3}{6} = \frac{1}{2}$ : $E(G_B) = 5 \times \frac{1}{2} - 3 = 2{,}5 - 3 = -0{,}5$. Ainsi $E(G_B) > E(G_A)$ : A est vraie. Les deux espérances sont négatives, donc les deux stratégies sont défavorables : D est vraie. La stratégie A n'est pas équitable ($E(G_A) \neq 0$) : B est fausse.

**Étape 2 — Calculer les écarts types.**
Pour A, $G_A$ vaut $6$ avec la probabilité $\frac{1}{6}$ et $-3$ avec la probabilité $\frac{5}{6}$ :
$$E(G_A^2) = 36 \times \frac{1}{6} + 9 \times \frac{5}{6} = 6 + 7{,}5 = 13{,}5,$$
donc $V(G_A) = 13{,}5 - 2{,}25 = 11{,}25$ et $\sigma(G_A) = \sqrt{11{,}25} \approx 3{,}35$.

Pour B, $G_B$ vaut $2$ ou $-3$ avec la probabilité $\frac{1}{2}$ :
$$V(G_B) = \frac{4 + 9}{2} - (-0{,}5)^2 = 6{,}5 - 0{,}25 = 6{,}25,$$
donc $\sigma(G_B) = 2{,}5$. Comme $2{,}5 < 3{,}35$, la stratégie B est moins risquée : C est vraie.

**Étape 3 — Bilan.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La stratégie B a une espérance de gain plus élevée que la stratégie A. », la proposition C : « La stratégie B est moins risquée que la stratégie A, car son écart type est plus petit. » et la proposition D : « Les deux stratégies sont défavorables au joueur. ».`,
    r`**Étape 1 — Loi du gain algébrique.**
Avec une mise de $2$ €, $G$ vaut $10x - 2$ avec la probabilité $\frac{1}{10}$, et $-2$ avec la probabilité $\frac{9}{10}$.

**Étape 2 — Espérance et moment d'ordre 2.**
$$E(G) = \frac{1}{10}(10x - 2) + \frac{9}{10} \times (-2) = x - 0{,}2 - 1{,}8 = x - 2.$$
$$E(G^2) = \frac{1}{10}(10x - 2)^2 + \frac{9}{10} \times (-2)^2 = \frac{100x^2 - 40x + 4}{10} + 3{,}6 = 10x^2 - 4x + 4.$$

**Étape 3 — Calculer la variance.**
$$V(G) = E(G^2) - E(G)^2 = 10x^2 - 4x + 4 - (x - 2)^2 = 10x^2 - 4x + 4 - (x^2 - 4x + 4) = 9x^2.$$

**Étape 4 — Vérification par le gain brut.**
Le gain brut $B$ vaut $10x$ avec la probabilité $\frac{1}{10}$ et $0$ sinon, donc $E(B) = x$ et $E(B^2) = \frac{100x^2}{10} = 10x^2$. Ainsi $V(G) = V(B) = 10x^2 - x^2 = 9x^2$, ce qui confirme le résultat.

> **Conclusion.** La variance du gain algébrique est $\boxed{9x^2}$.`,
    r`**Étape 1 — Étudier la stratégie 1.**
Le gain algébrique vaut $15 - 6 = 9$ avec la probabilité $\frac{1}{2}$, et $-6$ avec la probabilité $\frac{1}{2}$. Donc
$$E(G_1) = 9 \times \frac{1}{2} - 6 \times \frac{1}{2} = 1{,}5, \qquad E(G_1^2) = 81 \times \frac{1}{2} + 36 \times \frac{1}{2} = 58{,}5,$$
d'où $V(G_1) = 58{,}5 - 1{,}5^2 = 56{,}25$ et $\sigma(G_1) = 7{,}5$.

**Étape 2 — Loi du gain de la stratégie 2.**
Les deux parties étant indépendantes, chacune des quatre combinaisons de résultats a la probabilité $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$. Deux succès donnent le gain $8 + 8 - 6 = 10$ (probabilité $\frac{1}{4}$) ; un seul succès donne $8 - 6 = 2$ (deux combinaisons sur quatre, probabilité $\frac{1}{2}$) ; aucun succès donne $-6$ (probabilité $\frac{1}{4}$).

**Étape 3 — Espérance et variance de la stratégie 2.**
$$E(G_2) = 10 \times \frac{1}{4} + 2 \times \frac{1}{2} - 6 \times \frac{1}{4} = 2{,}5 + 1 - 1{,}5 = 2.$$
$$E(G_2^2) = 100 \times \frac{1}{4} + 4 \times \frac{1}{2} + 36 \times \frac{1}{4} = 25 + 2 + 9 = 36,$$
d'où $V(G_2) = 36 - 2^2 = 32$ et $\sigma(G_2) = \sqrt{32} \approx 5{,}66$.

**Étape 4 — Comparer et conclure.**
Comme $E(G_2) = 2 > 1{,}5 = E(G_1)$ et $\sigma(G_2) \approx 5{,}66 < 7{,}5 = \sigma(G_1)$, la stratégie 2 est à la fois plus rentable en moyenne et moins risquée : c'est elle la plus intéressante à long terme. Sa variance vaut $32$.

> **Conclusion.** La stratégie la plus intéressante à long terme est la stratégie 2, dont la variance vaut $\boxed{32}$.`,
    r`**Étape 1 — Exprimer l'espérance et le moment d'ordre 2.**
Avec une mise de $3$ €, $G$ vaut $12 - 3 = 9$ avec la probabilité $p$ et $-3$ avec la probabilité $1 - p$. Donc
$$E(G) = 9p - 3(1 - p) = 12p - 3, \qquad E(G^2) = 81p + 9(1 - p) = 9 + 72p.$$

**Étape 2 — Calculer la variance.**
$$V(G) = E(G^2) - E(G)^2 = 9 + 72p - (12p - 3)^2 = 9 + 72p - (144p^2 - 72p + 9) = 144p(1 - p).$$

**Étape 3 — Maximiser cette expression.**
La fonction $p \mapsto 144p(1 - p)$ est un trinôme du second degré de racines $0$ et $1$ ; son maximum est atteint au milieu des racines, soit pour $p = \frac{1}{2}$. La variance maximale vaut alors
$$144 \times \frac{1}{2} \times \frac{1}{2} = 36.$$

**Étape 4 — Vérifier.**
Pour $p = \frac{1}{2}$, $G$ vaut $9$ ou $-3$ équiprobablement : $E(G) = 3$, $E(G^2) = \frac{81 + 9}{2} = 45$ et $V(G) = 45 - 9 = 36$. On peut aussi écrire $144p(1 - p) = 36 - 144\left(p - \frac{1}{2}\right)^2 \le 36$.

> **Conclusion.** La variance maximale du gain algébrique est $\boxed{36}$ (atteinte pour $p = \frac{1}{2}$).`,
    r`**Étape 1 — Loi du gain brut.**
Il y a $10$ boules dont $4$ rouges, donc $P(B = 12) = \frac{4}{10} = 0{,}4$ et $P(B = 3) = \frac{6}{10} = 0{,}6$. Ainsi
$$E(B) = 12 \times 0{,}4 + 3 \times 0{,}6 = 4{,}8 + 1{,}8 = 6{,}6.$$

**Étape 2 — Équité et espérance pour $m = 5$.**
Le jeu est équitable lorsque $E(G) = E(B) - m = 0$, c'est-à-dire $m = 6{,}6$ : A est vraie. Pour $m = 5$, $E(G) = 6{,}6 - 5 = 1{,}6$ : B est vraie.

**Étape 3 — Variance et lien avec la mise.**
Comme $G = B - m$, retrancher la constante $m$ ne change pas la variance : $V(G) = V(B)$, indépendante de $m$. D est vraie. Calculons-la :
$$E(B^2) = 12^2 \times 0{,}4 + 3^2 \times 0{,}6 = 57{,}6 + 5{,}4 = 63, \qquad V(G) = 63 - 6{,}6^2 = 63 - 43{,}56 = 19{,}44.$$
Quand le jeu est équitable ($m = 6{,}6$), on a $E(G) = 0$ mais $V(G) = 19{,}44 \neq 0$, donc $\sigma(G) \approx 4{,}41 \neq 0$ : C est fausse, car une espérance nulle ne signifie pas que le gain est toujours nul.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le jeu est équitable pour $m = 6{,}6$ €. », la proposition B : « Pour $m = 5$ €, l'espérance de gain vaut $1{,}6$ €. » et la proposition D : « La variance de $G$ est indépendante de la mise $m$. ».`,
    r`**Étape 1 — Loi du gain brut.**
Il y a $6 \times 6 = 36$ issues équiprobables, dont $6$ doubles, donc $P(B = 20) = \frac{6}{36} = \frac{1}{6}$ et $P(B = 2) = \frac{5}{6}$.
$$E(B) = 20 \times \frac{1}{6} + 2 \times \frac{5}{6} = \frac{30}{6} = 5.$$

**Étape 2 — Espérance et variance du gain algébrique.**
Avec la mise de $4$ €, $E(G) = E(B) - 4 = 5 - 4 = 1 \neq 0$ : le jeu n'est pas équitable (A est fausse) et il est favorable au joueur, pas défavorable (C est fausse). Les gains algébriques sont $16$ (probabilité $\frac{1}{6}$) et $-2$ (probabilité $\frac{5}{6}$) :
$$E(G^2) = 256 \times \frac{1}{6} + 4 \times \frac{5}{6} = \frac{276}{6} = 46, \qquad V(G) = 46 - 1^2 = 45.$$
Ainsi $\sigma(G) = \sqrt{45} = 3\sqrt{5} \approx 6{,}71$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car elle donne l'espérance du gain brut ($5$ €) et non celle du gain algébrique. C est fausse : une probabilité de gagner inférieure à $\frac{1}{2}$ n'empêche pas un jeu d'être favorable, et ici $E(G) = 1 > 0$. D est vraie : $E(G) = 1$ et $V(G) = 45$.

> **Conclusion.** La bonne réponse est la proposition D : « L'espérance de gain algébrique vaut $1$ € et la variance de $G$ vaut $45$. ».`,
  ],
  "1re-variables-aleatoires-jeux-s3": [
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le gain brut $B$ prend la valeur $12$ avec la probabilité $\dfrac{1}{4}$ et la valeur $0$ avec la probabilité $\dfrac{3}{4}$. Donc
$$E(B) = 12 \times \frac{1}{4} + 0 \times \frac{3}{4} = 3.$$

**Étape 2 — Retirer la mise pour obtenir le gain algébrique.**
Le gain algébrique vaut $G = B - 5$, donc par linéarité de l'espérance :
$$E(G) = E(B) - 5 = 3 - 5 = -2.$$
Le joueur perd en moyenne $2$ € par billet : le jeu lui est défavorable.

**Étape 3 — Vérifier.**
Sur $1\,000$ billets, le joueur encaisse en moyenne $3\,000$ € de gains bruts pour $5\,000$ € de mises, soit une perte moyenne de $2\,000$ €, c'est-à-dire $2$ € par billet.

> **Conclusion.** L'espérance du gain algébrique est $\boxed{-2}$ €.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le gain brut $B$ vaut $4$ avec la probabilité $\dfrac{1}{2}$ et $0$ sinon, donc
$$E(B) = 4 \times \frac{1}{2} + 0 \times \frac{1}{2} = 2.$$

**Étape 2 — Calculer l'espérance du gain algébrique.**
Le gain algébrique est $G = B - 3$, d'où
$$E(G) = E(B) - 3 = 2 - 3 = -1.$$
Comme $E(G) < 0$, le jeu est défavorable au joueur.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : gagner une fois sur deux ne suffit pas, car la mise de $3$ € dépasse le gain brut moyen de $2$ €. B est fausse : $E(G) = -1 \neq 0$. D est fausse : avec $E(G)=1$ le jeu serait favorable, ce qui contredit le calcul. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « Le jeu est défavorable au joueur, car $E(G)=-1$ €. »`,
    r`**Étape 1 — Rappeler ce qu'est un jeu équitable.**
Un jeu est équitable lorsque l'espérance du gain algébrique est nulle : $E(G) = 0$. Cela signifie que, sur un très grand nombre de parties, les gains et les pertes se compensent en moyenne.

**Étape 2 — Distinguer moyenne et résultat d'une partie.**
Prenons par exemple une mise de $2$ € avec un gain brut de $4$ € avec la probabilité $\dfrac{1}{2}$ et $0$ sinon : $E(G) = 4 \times \dfrac{1}{2} - 2 = 0$, le jeu est équitable. Pourtant, dans une partie unique, le joueur perd $2$ € une fois sur deux.

**Étape 3 — Conclure.**
L'équité est une propriété de moyenne à long terme : elle n'empêche pas de perdre sur une partie isolée. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la marge moyenne par billet.**
Chaque billet est vendu $5$ € et rapporte en moyenne $4{,}20$ € au joueur. La marge moyenne de l'organisateur par billet vaut donc
$$5 - 4{,}20 = 0{,}80.$$

**Étape 2 — Multiplier par le nombre de billets.**
Sur $2\,000$ billets, la marge moyenne totale est
$$2\,000 \times 0{,}80 = 1\,600.$$
L'organisateur peut espérer conserver $1\,600$ € en moyenne.

**Étape 3 — Vérifier par le bilan global.**
La recette totale vaut $2\,000 \times 5 = 10\,000$ € et les gains bruts distribués en moyenne valent $2\,000 \times 4{,}20 = 8\,400$ €. La différence est $10\,000 - 8\,400 = 1\,600$ €, ce qui confirme le résultat.

> **Conclusion.** La marge moyenne totale de l'organisateur est $\boxed{1600}$ €.`,
    r`**Étape 1 — Calculer le coût moyen du sinistre.**
En cas de vol, l'assureur rembourse $800$ €. Le coût moyen annuel par contrat est donc
$$800 \times 0{,}05 = 40.$$

**Étape 2 — Calculer la marge de l'assureur.**
L'assureur encaisse la prime de $60$ € et dépense en moyenne $40$ €, donc sa marge moyenne par contrat vaut
$$60 - 40 = 20.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'opposé de la marge : c'est l'espérance de gain algébrique de l'assuré, $-20$ €. B correspond au coût moyen du sinistre et non à la marge. C est la prime encaissée, sans déduction du remboursement moyen. La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $20$ € ».`,
    r`**Étape 1 — Calculer l'indemnité moyenne reçue par l'assuré.**
L'assuré reçoit $1\,500$ € en cas de vol, avec la probabilité $0{,}04$, et rien sinon. L'espérance du gain brut, c'est-à-dire de l'indemnité, vaut donc
$$E(B) = 1\,500 \times 0{,}04 = 60.$$

**Étape 2 — Retirer la prime payée.**
Le gain algébrique de l'assuré est $G = B - 90$, donc
$$E(G) = E(B) - 90 = 60 - 90 = -30.$$

**Étape 3 — Interpréter.**
L'assuré perd en moyenne $30$ € par an dans cette opération ; symétriquement, l'assureur réalise une marge moyenne de $30$ € par contrat. L'assuré accepte cette perte moyenne pour éviter le risque rare mais lourd de perdre $1\,500$ €.

> **Conclusion.** L'espérance du gain algébrique de l'assuré est $\boxed{-30}$ €.`,
    r`**Étape 1 — Analyser la répétition des parties.**
L'espérance est le critère naturel lorsque la situation est répétée un grand nombre de fois : la stratégie d'espérance maximale, celle qui maximise $E(G)$, est celle qui rapporte le plus en moyenne. A est donc vraie.

**Étape 2 — Analyser le cas d'une décision unique.**
Pour une décision unique, l'espérance ne prédit pas ce qui va se produire : elle résume seulement ce qui se passerait en moyenne sur une multitude de situations identiques. Un jeu d'espérance positive, par exemple $E(G) = 2$ €, peut très bien se solder par une perte à la première partie. B et D sont donc fausses.

**Étape 3 — Analyser les choix selon le risque.**
Deux personnes raisonnables peuvent choisir différemment devant le même jeu selon leur aversion au risque, leur besoin de sécurité ou l'importance de leur fortune. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sur un grand nombre de parties identiques, un joueur a intérêt à choisir la stratégie d'espérance de gain maximale. » et la proposition C : « Deux joueurs raisonnables peuvent faire des choix différents devant le même jeu selon leur aversion au risque. ».`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le gain brut $B$ prend les valeurs $10$, $4$ et $0$ avec les probabilités respectives $\dfrac{1}{5}$, $\dfrac{1}{2}$ et $\dfrac{3}{10}$. Ainsi
$$E(B) = 10 \times \frac{1}{5} + 4 \times \frac{1}{2} + 0 \times \frac{3}{10} = 2 + 2 = 4.$$

**Étape 2 — Retirer la mise $m$.**
Le gain algébrique vaut $G = B - m$. Par linéarité de l'espérance,
$$E(G) = E(B) - m = 4 - m.$$

**Étape 3 — Vérifier.**
Si $m = 4$, alors $E(G) = 0$ : le jeu est équitable. Si $m = 2$, alors $E(G) = 2 > 0$ : le jeu est favorable au joueur. La formule est cohérente avec la règle $E(G) = E(B) - m$.

> **Conclusion.** L'espérance du gain algébrique s'écrit $\boxed{4-m}$.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Le gain brut $B$ prend les valeurs $20$, $5$ et $0$, donc
$$E(B) = 20 \times \frac{1}{20} + 5 \times \frac{1}{10} + 0 \times \frac{17}{20} = 1 + 0{,}5 = 1{,}5.$$

**Étape 2 — Écrire la condition sur la marge.**
Si la mise est $m$, l'espérance du gain algébrique du joueur est $E(G) = 1{,}5 - m$. La marge moyenne de l'organisateur par ticket vaut donc $m - 1{,}5$. On impose
$$m - 1{,}5 \ge 0{,}60.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $m \ge 1{,}5 + 0{,}60 = 2{,}1$. La mise minimale est donc $2{,}10$ €. Pour $m = 2{,}10$ €, la marge vaut bien $2{,}10 - 1{,}50 = 0{,}60$ €.

> **Conclusion.** La mise minimale à fixer est $\boxed{2.1}$ €.`,
    r`**Étape 1 — Étudier la proposition A.**
Une forte probabilité de gagner ne suffit pas. Par exemple, si l'on gagne $1$ € avec la probabilité $0{,}9$ et rien sinon, avec une mise de $2$ €, alors $E(G) = 0{,}9 \times 1 - 2 = -1{,}1$ € : le jeu est très défavorable. A est fausse.

**Étape 2 — Étudier les propositions B et C.**
La règle $E(G) = E(B) - m$ montre que le jeu est favorable au joueur si et seulement si $E(B) > m$, équitable si $E(B) = m$ et défavorable sinon : B est vraie. Lorsque $E(G) = 0$, les gains et les pertes se compensent en moyenne sur un grand nombre de parties, ce qui définit un jeu équitable : C est vraie.

**Étape 3 — Étudier la proposition D.**
Une espérance de gain dépend de la mise : $E(G) = E(B) - m$. Donner $E(G)$ sans préciser la mise n'a aucun sens. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour savoir si un jeu est favorable au joueur, il faut comparer l'espérance du gain brut à la mise. », la proposition C : « Si $E(G)=0$, le jeu est équitable : sur un grand nombre de parties, gains et pertes se compensent en moyenne. » et la proposition D : « Une espérance de gain n'a de sens que si l'on précise la mise du jeu. ».`,
    r`**Étape 1 — Calculer le coût moyen d'un contrat.**
Le remboursement moyen par contrat vaut
$$2\,500 \times 0{,}02 + 400 \times 0{,}06 + 0 \times 0{,}92 = 50 + 24 = 74.$$

**Étape 2 — Calculer la marge moyenne par contrat.**
L'assureur encaisse $120$ € de prime et rembourse en moyenne $74$ €, donc sa marge moyenne par contrat est
$$120 - 74 = 46 \text{ euros}.$$

**Étape 3 — Calculer la marge totale sur $3\,000$ contrats.**
Sur $3\,000$ contrats, la marge moyenne totale vaut
$$46 \times 3\,000 = 138\,000.$$
On peut vérifier globalement : primes encaissées $360\,000$ €, remboursements moyens $74 \times 3\,000 = 222\,000$ €, différence $138\,000$ €.

> **Conclusion.** La marge moyenne totale de l'assureur est $\boxed{138000}$ €.`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
$$E(B) = 15 \times \frac{1}{15} + 3 \times \frac{1}{5} + 0 \times \frac{11}{15} = 1 + 0{,}6 = 1{,}6.$$
Le gain algébrique a donc pour espérance $E(G) = 1{,}6 - 3 = -1{,}4$ €. A est vraie et B est fausse.

**Étape 2 — Vérifier la marge de l'organisateur.**
La marge moyenne par ticket vaut $3 - 1{,}6 = 1{,}4$ €. Sur $2\,500$ tickets, elle atteint en moyenne $1{,}4 \times 2\,500 = 3\,500$ €. C est vraie.

**Étape 3 — Calculer la probabilité de gagner.**
Un ticket est gagnant s'il rapporte $15$ € ou $3$ €. La probabilité vaut $\dfrac{1}{15} + \dfrac{1}{5} = \dfrac{1}{15} + \dfrac{3}{15} = \dfrac{4}{15}$, et non $\dfrac{1}{5}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'espérance du gain algébrique du joueur est $-1{,}40$ €. » et la proposition C : « Sur $2\,500$ tickets vendus, la marge moyenne de l'organisateur est de $3\,500$ €. ».`,
    r`**Étape 1 — Calculer l'espérance de gain de la stratégie A.**
$$E(B_A) = 40 \times 0{,}15 + 8 \times 0{,}25 + 0 \times 0{,}60 = 6 + 2 = 8.$$
Donc $E(G_A) = E(B_A) - 4 = 8 - 4 = 4$ € par partie.

**Étape 2 — Calculer l'espérance de gain de la stratégie B.**
$$E(B_B) = 14 \times 0{,}5 + 0 \times 0{,}5 = 7,$$
donc $E(G_B) = 7 - 4 = 3$ € par partie.

**Étape 3 — Choisir la meilleure stratégie et conclure sur $300$ parties.**
Comme $4 > 3$, la stratégie A a l'espérance la plus élevée : un joueur qui répète l'expérience un grand nombre de fois a intérêt à la choisir. Sur $300$ parties, le gain total moyen espéré vaut
$$300 \times 4 = 1\,200.$$
Avec la stratégie B, il n'obtiendrait en moyenne que $300 \times 3 = 900$ €.

> **Conclusion.** Le gain total moyen espéré sur $300$ parties est $\boxed{1200}$ €.`,
    r`**Étape 1 — Calculer le coût moyen du sinistre.**
Le coût moyen annuel du vol est
$$900 \times 0{,}05 = 45.$$
La prime demandée est de $50$ €, supérieure à $45$ € : l'assurance n'est donc pas équitable. B est fausse.

**Étape 2 — Calculer l'espérance de gain algébrique de l'assuré.**
L'assuré reçoit $900$ € en cas de vol, soit $45$ € en moyenne, et paie $50$ € de prime. Ainsi
$$E(G) = 45 - 50 = -5.$$
C et D sont donc fausses : l'espérance seule ne permet pas de déclarer un choix absurde.

**Étape 3 — Interpréter la décision.**
Pour une décision unique, l'espérance ne prédit pas ce qui va se produire. X, très attachée à la sécurité, peut accepter de perdre $5$ € en moyenne pour éviter le risque rare et lourd de perdre $900$ € ; Y, peu averse au risque, peut refuser. Les deux choix sont raisonnables. A est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « L'espérance de gain de l'assuré vaut $-5$ € ; X peut néanmoins accepter l'assurance pour éviter le risque rare et lourd de perdre $900$ €, tandis que Y peut refuser. »`,
    r`**Étape 1 — Déterminer le remboursement en cas de sinistre.**
La valeur du matériel est $2\,000$ € et la franchise retenue sur l'indemnisation vaut $200$ €. L'assureur rembourse donc
$$2\,000 - 200 = 1\,800$$
lorsque le sinistre survient, ce qui arrive avec la probabilité $0{,}06$.

**Étape 2 — Calculer le coût moyen annuel par contrat.**
Le remboursement moyen vaut
$$1\,800 \times 0{,}06 = 108.$$
Utiliser $2\,000$ € au lieu de $1\,800$ € aurait donné $120$ €, ce qui oublie la franchise.

**Étape 3 — Calculer la marge moyenne.**
L'assureur encaisse $150$ € de prime et rembourse en moyenne $108$ €, donc sa marge moyenne par contrat est
$$150 - 108 = 42.$$

> **Conclusion.** La marge moyenne annuelle de l'assureur par contrat est $\boxed{42}$ €.`,
    r`**Étape 1 — Calculer la valeur totale des lots.**
La valeur des lots est
$$2 \times 100 + 20 \times 15 + 30 \times 5 = 200 + 300 + 150 = 650.$$
Comme il y a $500$ billets, l'espérance du gain brut d'un billet vaut
$$E(B) = \frac{650}{500} = 1{,}30.$$
A est donc fausse.

**Étape 2 — Calculer l'espérance du gain algébrique.**
Chaque billet coûte $2$ €, donc
$$E(G) = 1{,}30 - 2 = -0{,}70.$$
Le jeu est défavorable au joueur : C et D sont fausses.

**Étape 3 — Calculer la marge du club.**
La recette est de $500 \times 2 = 1\,000$ € et les lots distribués valent $650$ € en moyenne. La marge moyenne du club vaut donc
$$1\,000 - 650 = 350.$$
B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « Sur $500$ billets vendus, la marge moyenne du club est de $350$ €. »`,
    r`**Étape 1 — Calculer l'espérance du gain brut.**
Il y a $4$ as parmi les $32$ cartes, donc la probabilité de tirer un as vaut $\dfrac{4}{32} = \dfrac{1}{8}$. Il y a $8$ cœurs, donc la probabilité de tirer un cœur vaut $\dfrac{8}{32} = \dfrac{1}{4}$. Comme un as de cœur cumule les deux gains, on peut additionner les espérances :
$$E(B) = 10 \times \frac{1}{8} + 4 \times \frac{1}{4} = 1{,}25 + 1 = 2{,}25.$$
On vérifie autrement :
$$E(B) = 14 \times \frac{1}{32} + 10 \times \frac{3}{32} + 4 \times \frac{7}{32} + 0 \times \frac{21}{32} = \frac{72}{32} = 2{,}25.$$

**Étape 2 — Traduire la condition sur la marge.**
Pour une mise $m$, la marge moyenne de l'organisateur par ticket vaut $m - 2{,}25$. Elle doit représenter $25\,\%$ de la mise, soit $0{,}25\,m$ :
$$m - 2{,}25 = 0{,}25\,m.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $0{,}75\,m = 2{,}25$, donc $m = \dfrac{2{,}25}{0{,}75} = 3$. Vérification : pour $m = 3$ €, la marge vaut $3 - 2{,}25 = 0{,}75$ € et $\dfrac{0{,}75}{3} = 0{,}25 = 25\,\%$. La mise est donc de $3$ €.

> **Conclusion.** La mise à fixer est $\boxed{3}$ €.`,
    r`**Étape 1 — Comparer les deux choix après un premier lancer.**
Si le joueur relance le dé, le gain moyen du second lancer est
$$\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5.$$
Après un premier résultat $r$, il a donc intérêt à conserver $r$ si $r \ge 4$ (car $4 > 3{,}5$), et à relancer si $r \le 3$ (car $r < 3{,}5$). La stratégie optimale est donc de conserver $4$, $5$ ou $6$, et de relancer après $1$, $2$ ou $3$.

**Étape 2 — Calculer le gain moyen de cette stratégie.**
Avec la probabilité $\dfrac{1}{2}$, le premier lancer donne $4$, $5$ ou $6$ et le gain moyen conditionnel est $\dfrac{4+5+6}{3} = 5$. Avec la probabilité $\dfrac{1}{2}$, il donne $1$, $2$ ou $3$ et le joueur relance, ce qui lui rapporte en moyenne $3{,}5$. Ainsi
$$E = \frac{1}{2} \times 5 + \frac{1}{2} \times 3{,}5 = 2{,}5 + 1{,}75 = 4{,}25.$$

**Étape 3 — Vérifier qu'aucune autre règle ne fait mieux.**
Si le joueur relance après un $4$, il remplace un gain de $4$ par une moyenne de $3{,}5$ : il perd $0{,}5$ en moyenne. S'il conserve un $3$, il remplace $3{,}5$ par $3$ : il perd aussi $0{,}5$. La règle trouvée est donc optimale. Le jeu serait équitable pour une mise de $4{,}25$ €.

> **Conclusion.** Le gain brut moyen maximal par partie est $\boxed{4.25}$ €.`,
    r`**Étape 1 — Étudier la formule A.**
On a $E(B_A) = 20 \times \dfrac{1}{4} + 0 \times \dfrac{3}{4} = 5$, donc
$$E(G_A) = 5 - 5 = 0.$$
La formule A est équitable : A est vraie. Sur $400$ parties, le gain total moyen vaut $400 \times 0 = 0$ €.

**Étape 2 — Étudier la formule B.**
On a $E(B_B) = 8 \times \dfrac{1}{2} = 4$, donc
$$E(G_B) = 4 - 5 = -1.$$
B est vraie. Sur $400$ parties, la perte moyenne serait de $400 \times 1 = 400$ €. Ainsi D est vraie.

**Étape 3 — Étudier la proposition C.**
La formule B fait gagner avec la probabilité $\dfrac{1}{2}$, contre $\dfrac{1}{4}$ pour A, mais son espérance de gain est plus faible ($-1 < 0$). Sur un grand nombre de parties, A est préférable à B : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La formule A est équitable, car son espérance de gain algébrique est nulle. », la proposition B : « La formule B a une espérance de gain algébrique de $-1$ €. » et la proposition D : « Sur $400$ parties, un joueur choisissant la formule A peut espérer un gain total nul, tandis qu'avec la formule B il perdrait en moyenne $400$ €. ».`,
    r`**Étape 1 — Calculer le coût moyen annuel par contrat.**
Le remboursement moyen par contrat vaut
$$1\,800 \times 0{,}05 + 300 \times 0{,}10 + 0 \times 0{,}85 = 90 + 30 = 120.$$
Les deux cas étant exclusifs, on additionne sans risque de double comptage ; $1 - 0{,}05 - 0{,}10 = 0{,}85$ des contrats ne donnent lieu à aucun remboursement.

**Étape 2 — Calculer la marge moyenne par contrat.**
La prime annuelle est de $150$ € et le coût moyen de $120$ €, donc la marge moyenne par contrat vaut
$$150 - 120 = 30.$$

**Étape 3 — Calculer la marge totale sur $5\,000$ contrats.**
La marge moyenne totale est
$$30 \times 5\,000 = 150\,000.$$
Vérification globale : primes encaissées $150 \times 5\,000 = 750\,000$ €, remboursements moyens $120 \times 5\,000 = 600\,000$ €, différence $150\,000$ €.

> **Conclusion.** La marge moyenne totale de la mutuelle sur $5\,000$ contrats est $\boxed{150000}$ €.`,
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
};
