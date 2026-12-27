import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-probabilites-conditionnelles (Probabilités conditionnelles). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-probabilites-conditionnelles-p0-s0": [
    { title: r`Conditionner sur une couleur de carte`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Sachant que la carte tirée est un cœur, quelle est la probabilité que ce soit un roi ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac1{32}$`, r`$\frac14$`, r`$\frac1{13}$, car il y aurait un roi parmi treize valeurs possibles sans tenir compte de la couleur imposée`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Conditionner sur un résultat supérieur à 4`, prompt: r`On lance un dé équilibré à $6$ faces. Sachant que le résultat est strictement supérieur à $4$, quelle est la probabilité d'obtenir $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Indépendance et conditionnement`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants avec $P(A)>0$, alors $P_A(B)=P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Conditionner sur une boule rouge`, prompt: r`Une urne contient $5$ boules rouges et $3$ boules bleues. Deux des boules rouges portent le numéro $2$. On tire une boule au hasard ; sachant que la boule est rouge, quelle est la probabilité qu'elle porte le numéro $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Notation $P_A(B)$`, prompt: r`Soit $A$ et $B$ deux événements avec $P(A)>0$. La notation $P_A(B)$ désigne :`, type: "qcm", options: [r`$P(A\cap B)$`, r`$P_B(A)$`, r`$P_A(B)$`, r`la probabilité que $A$ se réalise sachant que $B$ est réalisé, car l'événement écrit à droite est l'information reçue`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conditionner sur le fait d'être une fille`, prompt: r`Dans un lycée, $60\%$ des élèves sont des filles et $30\%$ des filles font du latin. On choisit un élève au hasard. Sachant que c'est une fille, quelle est la probabilité qu'elle fasse du latin ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Calcul direct d'une probabilité conditionnelle`, prompt: r`On donne $P(A)=0{,}4$ et $P(A\cap B)=0{,}1$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}25$`, r`$0{,}1$`, r`$0{,}04$, car on multiplierait les probabilités au lieu de diviser l'intersection par la probabilité de l'information`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Symétrie de la conditionnelle`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$ de probabilités non nulles, on a toujours $P_A(B)=P_B(A)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme de deux dés`, prompt: r`On lance deux dés équilibrés. Sachant que la somme des résultats vaut $8$, quelle est la probabilité que l'un des deux dés ait donné $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Définitions de base du conditionnement`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $P(A)>0$, alors $P_A(B)=\frac{P(A\cap B)}{P(A)}$.`, r`Si $A$ et $B$ sont incompatibles et $P(A)>0$, alors $P_A(B)=0$.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$.`, r`Deux événements incompatibles sont toujours indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Conditionner sur une figure`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. On note $A$ l'événement « la carte est une figure » et $B$ l'événement « la carte est un cœur ». Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Probabilité conditionnelle par le crible`, prompt: r`On sait que $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cup B)=0{,}8$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}6$`, r`$0{,}8$, car la réunion donnerait directement la probabilité conditionnelle cherchée`, r`$0{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Indépendance et information`, prompt: r`Vrai ou faux : si $P(A)>0$ et $P(A\cap B)=P(A)P(B)$, alors $P_A(B)=P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Conditionner sur la possession d'un vélo`, prompt: r`Dans une classe, $40\%$ des élèves possèdent un vélo et $25\%$ possèdent un vélo et un casque. On choisit un élève au hasard. Sachant qu'il possède un vélo, quelle est la probabilité qu'il possède un casque ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 3 },
    { title: r`Comparer deux conditionnements`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P_A(B)=0{,}4$`, r`$P_B(A)=0{,}5$`, r`$A$ et $B$ sont indépendants.`, r`$A$ et $B$ sont incompatibles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Boules de couleurs différentes`, prompt: r`Une urne contient $4$ boules rouges numérotées $1$, $2$, $3$, $4$ et $2$ boules bleues numérotées $1$, $2$. On tire deux boules simultanément. Sachant que les deux boules sont de couleurs différentes, quelle est la probabilité que leurs numéros soient égaux ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Test de dépistage`, prompt: r`Dans une population, $10\%$ des personnes sont malades. Un test est positif chez $90\%$ des malades et chez $10\%$ des non-malades. On choisit une personne au hasard. Sachant que son test est positif, quelle est la probabilité qu'elle soit malade ?`, type: "qcm", options: [r`$0{,}5$`, r`$0{,}9$`, r`$0{,}1$`, r`$0{,}09$, car on oublierait de tenir compte des faux positifs parmi les personnes non malades`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Incompatibilité et indépendance`, prompt: r`Vrai ou faux : si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors $A$ et $B$ sont indépendants. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme égale à 6`, prompt: r`On lance deux dés équilibrés. Sachant que la somme des deux résultats vaut $6$, quelle est la probabilité que le premier dé ait donné un résultat strictement supérieur à celui du second ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Propriétés fines du conditionnement`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $P(A)>0$ et tout événement $B$, $P_A(B)+P_A(\overline{B})=1$.`, r`Si $P_A(B)>P(B)$, alors $P_B(A)>P(A)$.`, r`Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.`, r`Si $A$ et $B$ sont incompatibles avec $P(A)>0$, alors $P_A(B)=P_A(\overline{B})$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p1-s0": [
    { title: r`Intersection de deux événements`, prompt: r`On lance un dé équilibré et on note $A=\{1\,;\,2\,;\,3\}$ et $B=\{3\,;\,4\}$. Que vaut $A\cap B$ ?`, type: "qcm", options: [r`$\{1\,;\,2\}$`, r`$\{3\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cardinal d'une intersection`, prompt: r`On lance un dé équilibré et on note $A=\{2\,;\,4\,;\,6\}$ et $B=\{5\,;\,6\}$. Combien d'issues réalisent à la fois $A$ et $B$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Incompatibilité et intersection vide`, prompt: r`Vrai ou faux : si deux événements $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Cardinal d'une réunion`, prompt: r`On lance un dé équilibré et on note $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{2\,;\,4\,;\,6\}$. Combien d'issues appartiennent à $A\cup B$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Événement contraire`, prompt: r`On lance un dé équilibré. Quel est l'événement contraire de « obtenir au moins $5$ » ?`, type: "qcm", options: [r`$\{5\,;\,6\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$`, r`$\{6\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Réunion de deux événements sur un jeu de cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. On note $A$ l'événement « la carte est un cœur » et $B$ l'événement « la carte est une figure ». Combien d'issues réalisent $A\cup B$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Contraire d'une réunion`, prompt: r`Pour deux événements $A$ et $B$, l'événement $\overline{A\cup B}$ est égal à :`, type: "qcm", options: [r`$\overline{A}\cup\overline{B}$`, r`$A\cap B$`, r`$\overline{A}\cap\overline{B}$`, r`$A\cup B$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Événements contraires et incompatibles`, prompt: r`Vrai ou faux : si deux événements $A$ et $B$ sont contraires, alors ils sont incompatibles. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Intersection avec le contraire`, prompt: r`On lance un dé équilibré et on note $A=\{2\,;\,4\,;\,6\}$ et $B=\{1\,;\,2\,;\,3\}$. Combien d'issues appartiennent à $\overline{A}\cap B$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Lecture d'une partition`, prompt: r`On lance un dé équilibré, $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, et on note $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{3\,;\,4\,;\,5\,;\,6\}$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$A\cap B=\{3\,;\,4\}$`, r`$A\cup B=\Omega$`, r`$A$ et $B$ sont incompatibles.`, r`$\overline{A}=\{5\,;\,6\}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Élèves pratiquant au moins un sport`, prompt: r`Dans une classe de $30$ élèves, $18$ pratiquent les mathématiques en option, $14$ la physique, et $8$ les deux. Combien d'élèves ne pratiquent ni l'une ni l'autre ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Réunion puis intersection`, prompt: r`On lance un dé équilibré et on note $A=\{1\,;\,2\,;\,3\}$, $B=\{2\,;\,3\,;\,4\}$ et $C=\{3\,;\,4\,;\,5\}$. Que vaut $(A\cup B)\cap C$ ?`, type: "qcm", options: [r`$\{3\}$`, r`$\{3\,;\,4\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\}$`, r`$\{4\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Lois de De Morgan`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$, on a $\overline{A\cup B}=\overline{A}\cup\overline{B}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Réunion de trois événements`, prompt: r`On tire un nombre au hasard dans $\Omega=\{1\,;\,2\,;\,\dots\,;\,10\}$. On note $A=\{1\,;\,2\,;\,3\,;\,4\}$, $B=\{3\,;\,4\,;\,5\,;\,6\}$ et $C=\{5\,;\,6\,;\,7\}$. Combien d'issues appartiennent à $A\cup B\cup C$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Événements incompatibles`, prompt: r`Dans un univers $\Omega$ de $20$ issues, deux événements $A$ et $B$ sont incompatibles et vérifient $\operatorname{card}(A)=7$ et $\operatorname{card}(B)=5$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\operatorname{card}(A\cup B)=12$`, r`$\operatorname{card}(\overline{A})=13$`, r`$\operatorname{card}(A\cap B)=0$`, r`$A$ et $B$ sont contraires.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Crible pour trois options`, prompt: r`Dans une classe de $36$ élèves, $20$ étudient les mathématiques, $15$ la physique, $12$ la chimie. De plus, $8$ étudient mathématiques et physique, $6$ mathématiques et chimie, $5$ physique et chimie, et $3$ étudient les trois. Combien d'élèves n'étudient aucune de ces trois matières ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Complémentaire d'une réunion`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. On note $A$ l'événement « la carte est un cœur » et $B$ l'événement « la carte est un roi ». Combien d'issues réalisent $\overline{A}\cup B$ ?`, type: "qcm", options: [r`$25$`, r`$24$`, r`$7$`, r`$26$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Contraires de deux événements incompatibles`, prompt: r`Vrai ou faux : si $A$ et $B$ sont incompatibles, alors $\overline{A}$ et $\overline{B}$ sont incompatibles. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Crible avec cardinal inconnu`, prompt: r`Dans un univers de $100$ issues, on sait que $\operatorname{card}(A\cup B)=65$, $\operatorname{card}(A)=40$ et $\operatorname{card}(A\cap B)=12$. Que vaut $\operatorname{card}(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 4 },
    { title: r`Identités ensemblistes`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous événements $A$, $B$ et $C$ d'un univers $\Omega$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\overline{A}\cup A=\Omega$`, r`$\overline{A\cap B}=\overline{A}\cap\overline{B}$`, r`$A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$`, r`$\overline{A\cup B}=\overline{A}\cap\overline{B}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p1-s1": [
    { title: r`Probabilité de l'événement contraire`, prompt: r`Soit $A$ un événement tel que $P(A)=0{,}35$. Que vaut $P(\overline{A})$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}65$`, r`$1{,}35$`, r`$0{,}75$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de l'événement impossible`, prompt: r`Dans un univers $\Omega$ muni d'une loi de probabilité $P$, que vaut $P(\varnothing)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Encadrement d'une probabilité`, prompt: r`Vrai ou faux : pour tout événement $A$ d'un univers $\Omega$, on a $P(A)\le1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dé truqué et issues paires`, prompt: r`Un dé truqué vérifie $P(1)=P(2)=P(3)=0{,}1$, $P(4)=P(5)=0{,}2$ et $P(6)=0{,}3$. Quelle est la probabilité d'obtenir un nombre pair ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Réunion d'événements incompatibles`, prompt: r`Deux événements $A$ et $B$ sont incompatibles, avec $P(A)=0{,}4$ et $P(B)=0{,}3$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}12$`, r`$0{,}58$`, r`$0{,}7$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formule du crible`, prompt: r`On donne $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}3$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Formule de la réunion`, prompt: r`Pour deux événements $A$ et $B$, $P(A\cup B)$ est égal à :`, type: "qcm", options: [r`$P(A)+P(B)-P(A\cap B)$`, r`$P(A)+P(B)$`, r`$P(A)+P(B)+P(A\cap B)$`, r`$1-P(A)-P(B)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Croissance de la probabilité`, prompt: r`Vrai ou faux : si $A\subset B$, alors $P(A)\le P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Retrouver l'intersection`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}7$ et $P(A\cup B)=0{,}9$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Loi de probabilité sur quatre issues`, prompt: r`Sur $\Omega=\{a\,;\,b\,;\,c\,;\,d\}$, une loi de probabilité vérifie $P(a)=0{,}2$, $P(b)=0{,}3$, $P(c)=0{,}4$ et $P(d)=0{,}1$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(\{a\,;\,c\})=0{,}6$`, r`$P(\{b\,;\,c\,;\,d\})=0{,}8$`, r`$P(\{a\,;\,b\})=0{,}6$`, r`$P(\{a\,;\,b\,;\,c\,;\,d\})=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Crible avec une intersection inconnue`, prompt: r`On sait que $P(A)=0{,}7$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}9$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Différence incluse dans un événement`, prompt: r`Soit $A$ et $B$ deux événements tels que $A\subset B$, $P(A)=0{,}25$ et $P(B)=0{,}6$. Que vaut $P(\overline{A}\cap B)$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}85$`, r`$0{,}15$`, r`$0{,}35$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Additivité sans hypothèse`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Probabilité manquante d'un dé truqué`, prompt: r`Un dé truqué à six faces vérifie $P(1)=0{,}1$, $P(2)=0{,}15$, $P(3)=0{,}2$, $P(4)=0{,}1$ et $P(5)=0{,}25$. Que vaut $P(6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Règles de calcul d'une probabilité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous événements $A$ et $B$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(\varnothing)=0$`, r`Si $A\cap B=\varnothing$, alors $P(A\cup B)=P(A)+P(B)$.`, r`$P(A\cap B)\le P(A)$`, r`$P(A\cup B)=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Borne inférieure d'une réunion`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}6$ et $P(B)=0{,}7$. Quelle est la plus petite valeur possible de $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 4 },
    { title: r`Probabilités d'intersections données`, prompt: r`Trois événements $E_1$, $E_2$, $E_3$ d'un univers fini vérifient $P(E_1\cup E_2)=0{,}3$, $P(E_2\cup E_3)=0{,}4$ et $P(E_1\cup E_3)=0{,}5$, où chaque événement $E_i$ désigne un ensemble d'issues disjoint des autres. Que vaut $P(E_2)$ ?`, type: "qcm", options: [r`$0{,}1$`, r`$0{,}2$`, r`$0{,}3$`, r`$0{,}05$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalité de probabilités et égalité d'événements`, prompt: r`Vrai ou faux : si deux événements $A$ et $B$ vérifient $P(A)=P(B)$, alors $A=B$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Borne inférieure d'une intersection`, prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}85$ et $P(B)=0{,}75$. Quelle est la plus petite valeur possible de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Propriétés fines de la probabilité`, prompt: r`Soit $A$ et $B$ deux événements. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(A\setminus B)=P(A)-P(A\cap B)$`, r`$P(A\cup B)+P(\overline{A}\cap\overline{B})=1$`, r`Si $P(A)=0{,}6$ et $P(B)=0{,}5$, alors $P(A\cap B)\ge0{,}1$.`, r`$P(A\cap B)>P(A)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p1-s2": [
    { title: r`Issues paires d'un dé`, prompt: r`On lance un dé équilibré à six faces. Quelle est la probabilité d'obtenir un nombre pair ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac13$`, r`$\frac16$`, r`$\frac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Boules rouges dans une urne`, prompt: r`Une urne contient $5$ boules rouges et $3$ boules bleues, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 1 },
    { title: r`Événement impossible sur un dé`, prompt: r`Vrai ou faux : sur un dé équilibré à six faces, la probabilité d'obtenir le résultat $7$ est nulle. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Tirage d'un cœur`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité d'obtenir un cœur ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Modèle équiprobable dans une urne`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues. On tire une boule au hasard. Quelle est la probabilité qu'elle soit rouge ?`, type: "qcm", options: [r`$\frac25$`, r`$\frac12$`, r`$\frac35$`, r`$\frac1{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme paire de deux dés`, prompt: r`On lance deux dés équilibrés à six faces, de résultats $a$ et $b$ dans $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Quelle est la probabilité que la somme $a+b$ soit paire ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Probabilité d'un roi`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité d'obtenir un roi ?`, type: "qcm", options: [r`$\frac1{32}$`, r`$\frac18$`, r`$\frac14$`, r`$\frac1{13}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équiprobabilité et même cardinal`, prompt: r`Vrai ou faux : dans un modèle équiprobable, si deux événements $A$ et $B$ vérifient $\operatorname{card}(A)=\operatorname{card}(B)$, alors $P(A)=P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Multiples de cinq`, prompt: r`On tire un nombre au hasard dans $\Omega=\{1\,;\,2\,;\,\dots\,;\,20\}$. Quelle est la probabilité d'obtenir un multiple de $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Calculs sur un dé équilibré`, prompt: r`On lance un dé équilibré, $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, et on note $A=\{2\,;\,4\,;\,6\}$ et $B=\{5\,;\,6\}$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(A\cup B)=\frac56$`, r`$P(A)=\frac12$`, r`$P(B)=\frac13$`, r`$P(A\cap B)=\frac16$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Ni cœur ni roi`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité que la carte ne soit ni un cœur ni un roi ?`, type: "numeric", answer: { type: "numeric", value: 0.65625 }, difficulty: 3 },
    { title: r`Tirage simultané de deux boules`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues indiscernables. On tire simultanément deux boules. Quelle est la probabilité que les deux boules soient rouges ?`, type: "qcm", options: [r`$\frac35$`, r`$\frac{9}{25}$`, r`$\frac1{10}$`, r`$\frac3{10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Symétrie des sommes extrêmes`, prompt: r`Vrai ou faux : avec deux dés équilibrés à six faces, la somme $2$ et la somme $12$ ont la même probabilité. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Proportion de filles dans une classe`, prompt: r`Dans une classe de $25$ élèves, il y a $15$ filles. On choisit un élève au hasard. Quelle est la probabilité que ce soit une fille ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Urne tricolore`, prompt: r`Une urne contient $2$ boules rouges, $3$ boules blanches et $5$ boules noires, toutes indiscernables. On tire une boule au hasard. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La probabilité d'obtenir une boule rouge vaut $\frac15$.`, r`La probabilité d'obtenir une boule blanche vaut $\frac3{10}$.`, r`La probabilité d'obtenir une boule noire vaut $\frac12$.`, r`La probabilité d'obtenir une boule rouge ou noire vaut $\frac35$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de trois dés`, prompt: r`On lance trois dés équilibrés à six faces. Quelle est la probabilité que la somme des trois résultats soit égale à $10$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`As ou cœur`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Quelle est la probabilité que la carte soit un as ou un cœur ?`, type: "qcm", options: [r`$\frac38$`, r`$\frac{11}{32}$`, r`$\frac5{16}$`, r`$\frac{13}{32}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Cœurs et figures`, prompt: r`Vrai ou faux : dans un jeu de $32$ cartes, tirer un cœur et tirer une figure sont deux événements de même probabilité. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Exactement une figure en deux tirages`, prompt: r`On tire une carte dans un jeu de $32$ cartes, on la remet, puis on tire une seconde carte. Quelle est la probabilité d'obtenir exactement une figure à l'issue des deux tirages ?`, type: "numeric", answer: { type: "numeric", value: 0.46875 }, difficulty: 4 },
    { title: r`Probabilités dans un jeu de 32 cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La probabilité d'obtenir un roi vaut $\frac18$.`, r`La probabilité d'obtenir un roi ou un cœur vaut $\frac12$.`, r`La probabilité d'obtenir un cœur vaut $\frac14$.`, r`La probabilité d'obtenir le roi de cœur vaut $\frac1{32}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p2-s0": [
    { title: r`Probabilité d'obtenir 6 sachant que le résultat est pair`, prompt: r`On lance un dé équilibré à six faces et on apprend que le résultat est pair. Quelle est la probabilité d'obtenir $6$ sachant que le résultat est pair ?`, type: "qcm", options: [r`$\frac13$`, r`$\frac16$`, r`$\frac12$`, r`$\frac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Définition de la probabilité conditionnelle`, prompt: r`Soient $A$ et $B$ deux événements avec $P(A)=0.5$ et $P(A\cap B)=0.2$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Condition pour définir P_A(B)`, prompt: r`La probabilité conditionnelle $P_A(B)$ est définie lorsque :`, type: "qcm", options: [r`$P(A)=0$`, r`$P(A)>0$`, r`$P(B)=0$`, r`$P(A\cap B)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition et vocabulaire de la probabilité conditionnelle`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$.`, r`$P_A(B)$ se lit probabilité de $B$ sachant $A$.`, r`Si $P(A)=0$, alors $P_A(B)$ n'est pas définie.`, r`$P_A(B)$ peut être supérieure à $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité d'obtenir 6 sachant un résultat supérieur à 4`, prompt: r`On lance un dé équilibré et on apprend que le résultat est strictement supérieur à $4$. Quelle est la probabilité d'obtenir $6$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/2", "0.5"] }, difficulty: 1 },
    { title: r`Calcul de P_A(B) avec des pourcentages`, prompt: r`Dans une population, $P(A)=0.6$, $P(B)=0.5$ et $P(A\cap B)=0.3$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Restriction de l'univers`, prompt: r`On lance un dé équilibré et on apprend que le résultat est pair. Quel est l'univers des issues possibles après cette information ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$`, r`$\{2\,;\,4\}$`, r`$\{2\,;\,4\,;\,6\}$`, r`$\{1\,;\,3\,;\,5\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de base de P_A(B)`, prompt: r`Soient $A$ et $B$ deux événements avec $P(A)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$0\le P_A(B)\le 1$.`, r`$P_A(A)=1$.`, r`$P_A(\varnothing)=0$.`, r`$P_A(B)=\frac{P(B)}{P(A)}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité conditionnelle dans un jeu de cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Sachant que la carte tirée est un as, quelle est la probabilité que ce soit un cœur ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Probabilité conditionnelle avec un dé et un seuil`, prompt: r`On lance un dé équilibré et on apprend que le résultat est supérieur ou égal à $4$. Quelle est la probabilité d'obtenir un nombre impair sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/3"] }, difficulty: 2 },
    { title: r`Calcul de P_A(B) à partir de P(A) et P(A inter B)`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0.8$ et $P(A\cap B)=0.36$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.45 }, difficulty: 3 },
    { title: r`Piège du dénominateur`, prompt: r`Un élève écrit $P_A(B)=\frac{P(A\cap B)}{P(B)}$. Quelle est l'erreur commise ?`, type: "qcm", options: [r`Aucune, la formule est correcte.`, r`Il faut multiplier par $P(B)$ au lieu de diviser, car $P_A(B)=P(A\cap B)\times P(B)$.`, r`Il faut écrire $P_A(B)=\frac{P(A)}{P(A\cap B)}$.`, r`Il faut diviser par $P(A)$, probabilité de l'événement sachant lequel on conditionne.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Interprétation du conditionnement`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Conditionner par $A$ revient à restreindre l'univers à $A$.`, r`Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$.`, r`Après conditionnement par $A$, la somme des probabilités des issues de $A$ vaut $1$.`, r`Conditionner par $A$ remplace $P(A)$ par $1$ sans changer les autres probabilités.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité conditionnelle dans une classe`, prompt: r`Dans une classe de $40$ élèves, $20$ font de l'anglais, $12$ font de l'espagnol et $8$ font les deux. On choisit un élève au hasard. Sachant qu'il fait de l'anglais, quelle est la probabilité qu'il fasse de l'espagnol ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Probabilité conditionnelle avec un dé et un seuil`, prompt: r`On lance un dé équilibré et on apprend que le résultat est pair. Quelle est la probabilité que le résultat soit strictement supérieur à $3$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["2/3"] }, difficulty: 3 },
    { title: r`Comparaison de P_A(B) et P_B(A)`, prompt: r`On lance un dé équilibré. Soit $A=\{2\,;\,4\,;\,6\}$ et $B=\{5\,;\,6\}$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac13$`, r`$\frac16$`, r`$\frac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Pièges classiques sur les probabilités conditionnelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$.`, r`$P_A(B)$ et $P_B(A)$ ne sont pas nécessairement égaux.`, r`$P_A(B)\in[0\,;\,1]$.`, r`$P_A(B)=\frac{P(A\cap B)}{P(B)}$ pour tous événements $A$ et $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité conditionnelle dans un sondage`, prompt: r`Dans un sondage, $60\%$ des personnes interrogées utilisent un vélo et $24\%$ utilisent un vélo et un casque. On choisit une personne au hasard. Sachant qu'elle utilise un vélo, quelle est la probabilité qu'elle utilise un casque ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Probabilité conditionnelle avec deux dés`, prompt: r`On lance deux dés équilibrés à six faces et on apprend que la somme des deux dés vaut $8$. Quelle est la probabilité qu'un des dés au moins montre un $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Conditionnement et univers réduit`, prompt: r`On lance un dé équilibré et on apprend que le résultat est impair. Quelle est la probabilité d'obtenir $5$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/3"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p2-s1": [
    { title: r`Formule dans le cas équiprobable`, prompt: r`Lorsque les issues sont équiprobables et $P(A)>0$, la probabilité conditionnelle $P_A(B)$ vaut :`, type: "qcm", options: [r`$\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$`, r`$\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(B)}$`, r`$\frac{\operatorname{card}(A)}{\operatorname{card}(A\cap B)}$`, r`$\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(\Omega)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Compter les issues de B parmi celles de A`, prompt: r`On lance un dé équilibré et on apprend que le résultat est strictement supérieur à $2$. Quelle est la probabilité que le résultat soit pair sachant cette information ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Renormalisation des probabilités`, prompt: r`Après conditionnement par un événement $A$ de probabilité non nulle, la somme des probabilités des issues de $A$ vaut :`, type: "qcm", options: [r`$P(A)$`, r`$1$`, r`$0$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Interprétation du conditionnement en équiprobabilité`, prompt: r`Dans le cas équiprobable, quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$.`, r`Conditionner par $A$ revient à restreindre l'univers à $A$.`, r`On compte les issues de $B$ parmi celles de $A$ seulement.`, r`$P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(\Omega)}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité d'obtenir un 4 sachant que le résultat est pair`, prompt: r`On lance un dé équilibré et on apprend que le résultat est pair. Quelle est la probabilité d'obtenir $4$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/3"] }, difficulty: 1 },
    { title: r`Tirage d'une boule dans une urne`, prompt: r`Une urne contient $3$ boules rouges, $2$ boules blanches et $3$ boules noires, indiscernables au toucher. On tire une boule au hasard. Sachant que la boule tirée n'est pas noire, quelle est la probabilité qu'elle soit rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Cartes : probabilité conditionnelle`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Sachant que la carte tirée est rouge, quelle est la probabilité que ce soit une dame ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac{1}{16}$`, r`$\frac18$`, r`$\frac{1}{32}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter dans un univers restreint`, prompt: r`On lance un dé équilibré et on apprend que le résultat est pair. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'univers restreint est $\{2\,;\,4\,;\,6\}$.`, r`$P_{\text{pair}}(\text{obtenir } 6)=\frac13$.`, r`$P_{\text{pair}}(\text{obtenir un multiple de } 3)=\frac13$.`, r`$P_{\text{pair}}(\text{obtenir } 2)=\frac16$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité conditionnelle dans une classe`, prompt: r`Dans une classe de $30$ élèves, $20$ sont des filles et $10$ élèves portent des lunettes, dont $8$ filles. On choisit un élève au hasard. Sachant que l'élève choisi est une fille, quelle est la probabilité qu'elle porte des lunettes ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Probabilité d'obtenir un nombre premier sachant un seuil`, prompt: r`On lance un dé équilibré et on apprend que le résultat est supérieur ou égal à $3$. Quelle est la probabilité que le résultat soit un nombre premier sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/2", "0.5"] }, difficulty: 2 },
    { title: r`Tirage de deux cartes`, prompt: r`On tire simultanément deux cartes dans un jeu de $32$ cartes. Sachant que les deux cartes sont de la même couleur, quelle est la probabilité qu'elles soient toutes les deux rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Erreur de dénombrement`, prompt: r`Dans une classe de $30$ élèves, $18$ font de l'anglais et $6$ font de l'anglais et de l'espagnol. On choisit un élève au hasard. Sachant qu'il fait de l'anglais, quelle est la probabilité qu'il fasse de l'espagnol ?`, type: "qcm", options: [r`$\frac{6}{30}$`, r`$\frac{18}{30}$`, r`$\frac{6}{12}$`, r`$\frac13$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Restriction de l'univers et renormalisation`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Conditionner par $A$ revient à restreindre l'univers à $A$.`, r`Dans le cas équiprobable, $P_A(B)$ est le quotient du nombre d'issues de $A\cap B$ par le nombre d'issues de $A$.`, r`Après conditionnement par $A$, les probabilités des issues de $A$ sont renormalisées pour que leur somme vaille $1$.`, r`Dans le cas équiprobable, $P_A(B)$ est le quotient du nombre d'issues de $A\cap B$ par le nombre d'issues de $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité conditionnelle avec un dé et un seuil`, prompt: r`On lance un dé équilibré et on apprend que le résultat est strictement supérieur à $2$. Quelle est la probabilité que le résultat soit un multiple de $3$ sachant cette information ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Probabilité d'obtenir un diviseur de 6 sachant un seuil`, prompt: r`On lance un dé équilibré et on apprend que le résultat est strictement supérieur à $1$. Quelle est la probabilité que le résultat soit un diviseur de $6$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["3/5", "0.6"] }, difficulty: 3 },
    { title: r`Tirage sans remise : probabilité conditionnelle`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules bleues. On tire une boule, on ne la remet pas, puis on en tire une seconde. Sachant que la première boule tirée est rouge, quelle est la probabilité que la seconde soit bleue ?`, type: "qcm", options: [r`$\frac25$`, r`$\frac13$`, r`$\frac12$`, r`$\frac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur l'interprétation`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$.`, r`Conditionner par $A$ restreint l'univers à $A$.`, r`$P_A(A)=1$ et $P_A(\varnothing)=0$.`, r`$P_A(B)$ se calcule en divisant par $\operatorname{card}(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Probabilité conditionnelle dans un jeu de cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Sachant que la carte tirée est rouge, quelle est la probabilité que ce soit une figure ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Probabilité conditionnelle avec deux dés`, prompt: r`On lance deux dés équilibrés à six faces et on apprend que la somme des deux dés vaut $6$. Quelle est la probabilité que l'un des dés au moins montre un $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Probabilité d'obtenir 6 sachant que le résultat divise 12`, prompt: r`On lance un dé équilibré et on apprend que le résultat est un diviseur de $12$. Quelle est la probabilité d'obtenir $6$ sachant cette information ?`, type: "short", answer: { type: "short", accepted: ["1/5", "0.2"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p2-s2": [
    { title: r`Formule de multiplication`, prompt: r`Si $P(A)>0$, alors $P(A\cap B)$ est égal à :`, type: "qcm", options: [r`$P(A)\,P_A(B)$`, r`$P(A)\,P_B(A)$`, r`$P_A(B)+P(A)$`, r`$\frac{P_A(B)}{P(A)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de P(A inter B) avec P(A) et P_A(B)`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0.5$ et $P_A(B)=0.4$. Quelle est la valeur de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Formule de multiplication par symétrie`, prompt: r`Si $P(B)>0$, alors $P(A\cap B)$ est égal à :`, type: "qcm", options: [r`$P(A)\,P_A(B)$ uniquement`, r`$P(B)\,P_B(A)$`, r`$P(B)\,P_A(B)$`, r`$P(A)\,P_B(A)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule de multiplication et symétrie`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$.`, r`Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$.`, r`Si $P(A)>0$ et $P(B)>0$, alors $P(A)\,P_A(B)=P(B)\,P_B(A)$.`, r`Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_B(A)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calcul de P(A inter B)`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.4$ et $P_A(B)=0.5$. Que vaut $P(A\cap B)$ ?`, type: "short", answer: { type: "short", accepted: ["0.2", "1/5"] }, difficulty: 1 },
    { title: r`Calcul de P(A) connaissant P(A inter B) et P_A(B)`, prompt: r`Soient $A$ et $B$ tels que $P(A\cap B)=0.15$ et $P_A(B)=0.3$. Quelle est la valeur de $P(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Calcul de P_A(B) à partir de P(A inter B)`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.8$ et $P(A\cap B)=0.2$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0.16$`, r`$0.6$`, r`$0.25$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deux façons de calculer une intersection`, prompt: r`Soient $A$ et $B$ deux événements de probabilités non nulles. Quelles égalités sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=P(A)\,P_A(B)$.`, r`$P(A\cap B)=P(B)\,P_B(A)$.`, r`$P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$.`, r`$P(A\cap B)=P(A)\,P(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calcul de P(A inter B) avec P(B) et P_B(A)`, prompt: r`Soient $A$ et $B$ tels que $P(B)=0.7$ et $P_B(A)=0.2$. Quelle est la valeur de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.14 }, difficulty: 2 },
    { title: r`Calcul de P_B(A)`, prompt: r`Soient $A$ et $B$ tels que $P(B)=0.5$ et $P(A\cap B)=0.3$. Que vaut $P_B(A)$ ?`, type: "short", answer: { type: "short", accepted: ["0.6", "3/5"] }, difficulty: 2 },
    { title: r`Calcul de P_A(B) par la formule de multiplication`, prompt: r`Soient $A$ et $B$ tels que $P(B)=0.6$, $P_B(A)=0.25$ et $P(A)=0.5$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Comparaison des deux formules`, prompt: r`On sait que $P(A)=0.4$, $P(B)=0.5$ et $P(A\cap B)=0.2$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0.2$`, r`$0.4$`, r`$0.8$`, r`$0.5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de la formule de multiplication`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$.`, r`La formule $P(A\cap B)=P(A)\,P_A(B)$ permet de calculer une intersection connaissant $P(A)$ et $P_A(B)$.`, r`Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$.`, r`La formule $P(A\cap B)=P(A)\,P_A(B)$ exige seulement $P(B)>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de P(A inter B) dans un sondage`, prompt: r`Dans une population, $40\%$ des personnes possèdent un chien et, parmi elles, $30\%$ possèdent aussi un chat. Quelle est la probabilité qu'une personne choisie au hasard possède à la fois un chien et un chat ?`, type: "numeric", answer: { type: "numeric", value: 0.12 }, difficulty: 3 },
    { title: r`Calcul de P(A)`, prompt: r`Soient $A$ et $B$ tels que $P(A\cap B)=0.12$ et $P_A(B)=0.4$. Que vaut $P(A)$ ?`, type: "short", answer: { type: "short", accepted: ["0.3", "3/10"] }, difficulty: 3 },
    { title: r`Calcul de P_A(B) avec deux formules`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.6$, $P(B)=0.5$ et $P_B(A)=0.3$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0.25$`, r`$0.3$`, r`$0.5$`, r`$0.18$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la formule de multiplication`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$.`, r`Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$.`, r`Si $P(A)>0$ et $P(B)>0$, alors $P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$.`, r`$P(A\cap B)=P(A)\,P_A(B)$ est vraie même lorsque $P(A)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calcul de P(A inter B) avec des pourcentages`, prompt: r`Dans un lycée, $25\%$ des élèves sont en première et, parmi eux, $60\%$ sont des filles. Quelle est la probabilité qu'un élève choisi au hasard soit une fille de première ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
    { title: r`Calcul de P_A(B) dans une classe`, prompt: r`Dans une classe, $60\%$ des élèves font de l'anglais et $30\%$ des élèves font de l'anglais et de l'espagnol. Quelle est la probabilité qu'un élève fasse de l'espagnol sachant qu'il fait de l'anglais ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Calcul de P_B(A) dans une population`, prompt: r`Dans une population, $P(A)=0.5$, $P(B)=0.8$ et $P(A\cap B)=0.4$. Que vaut $P_B(A)$ ?`, type: "short", answer: { type: "short", accepted: ["0.5", "1/2"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p2-s3": [
    { title: r`Valeur de P_A(A)`, prompt: r`Soit $A$ un événement tel que $P(A)>0$. Que vaut $P_A(A)$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$P(A)$`, r`$1-P(A)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de P_A(B barre)`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0.5$ et $P_A(B)=0.3$. Quelle est la valeur de $P_A(\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Probabilité conditionnelle d'une réunion incompatible`, prompt: r`Si $B$ et $C$ sont incompatibles et $P(A)>0$, alors $P_A(B\cup C)$ vaut :`, type: "qcm", options: [r`$P_A(B)\times P_A(C)$`, r`$P_A(B)+P_A(C)$`, r`$P_A(B)-P_A(C)$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de base de la condition sachant A`, prompt: r`Soit $A$ un événement tel que $P(A)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(A)=1$.`, r`$P_A(\varnothing)=0$.`, r`$P_A(\overline{B})=1-P_A(B)$.`, r`$P_A(B\cup C)=P_A(B)+P_A(C)$ pour tous $B$ et $C$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calcul de P_A(B barre) avec P_A(B)`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.4$ et $P_A(B)=0.25$. Que vaut $P_A(\overline{B})$ ?`, type: "short", answer: { type: "short", accepted: ["0.75", "3/4"] }, difficulty: 1 },
    { title: r`Calcul de P_A(B barre) avec des pourcentages`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.6$ et $P_A(B)=0.35$. Quelle est la valeur de $P_A(\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 2 },
    { title: r`Formule générale de P_A(B union C)`, prompt: r`Pour $P(A)>0$, $P_A(B\cup C)$ est égal à :`, type: "qcm", options: [r`$P_A(B)+P_A(C)$`, r`$P_A(B)+P_A(C)+P_A(B\cap C)$`, r`$P_A(B)+P_A(C)-P_A(B\cap C)$`, r`$P_A(B)\times P_A(C)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule générale et événement contraire`, prompt: r`Soit $A$ un événement tel que $P(A)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.`, r`$P_A(\overline{B})=1-P_A(B)$.`, r`$P_A(A)=1$.`, r`$P_A(B\cup C)=P_A(B)+P_A(C)$ pour tous $B$ et $C$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité conditionnelle d'un complément dans un dé`, prompt: r`On lance un dé équilibré et on apprend que le résultat est inférieur ou égal à $5$. Quelle est la probabilité que le résultat ne soit pas dans $\{1\,;\,2\,;\,3\}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Calcul de P_A(B barre)`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.8$ et $P_A(B)=0.6$. Que vaut $P_A(\overline{B})$ ?`, type: "short", answer: { type: "short", accepted: ["0.4", "2/5"] }, difficulty: 2 },
    { title: r`Calcul de P_A(B union C) par la formule générale`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.5$, $P_A(B)=0.3$, $P_A(C)=0.4$ et $P_A(B\cap C)=0.1$. Quelle est la valeur de $P_A(B\cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Probabilité conditionnelle avec un dé et un intervalle`, prompt: r`On lance un dé équilibré. Soit $A=\{2\,;\,4\,;\,6\}$ et $B=\{1\,;\,2\,;\,3\,;\,4\}$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$\frac16$`, r`$\frac13$`, r`$\frac12$`, r`$\frac23$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Conditionner favorise ou défavorise`, prompt: r`Soient $A$ et $B$ deux événements avec $P(A)>0$ et $P(B)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P_A(B)>P(B)$, alors $A$ favorise $B$.`, r`Si $P_A(B)<P(B)$, alors $A$ défavorise $B$.`, r`Si $P_A(B)=P(B)$, l'information $A$ ne modifie pas la probabilité de $B$.`, r`On a toujours $P_A(B)+P_{\overline{A}}(B)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité conditionnelle dans un jeu de cartes`, prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes. Sachant que la carte tirée est un cœur, quelle est la probabilité que ce ne soit pas une figure ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 3 },
    { title: r`Calcul de P_A(B union C)`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.5$, $P_A(B)=0.4$, $P_A(C)=0.5$ et $P_A(B\cap C)=0.1$. Que vaut $P_A(B\cup C)$ ?`, type: "short", answer: { type: "short", accepted: ["0.8", "4/5"] }, difficulty: 3 },
    { title: r`Expression de P_A(B barre)`, prompt: r`Pour $P(A)>0$, $P_A(\overline{B})$ est égal à :`, type: "qcm", options: [r`$1-P_A(B)$`, r`$P_A(B)-1$`, r`$1+P_A(B)$`, r`$-P_A(B)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la condition sachant A`, prompt: r`Soit $A$ un événement tel que $P(A)>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.`, r`$P_A(\overline{B})=1-P_A(B)$.`, r`$P_A(A)=1$.`, r`$P_A(B)+P_{\overline{A}}(B)=1$ pour tous $A$ et $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calcul de P(A inter (B union C))`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.4$, $P_A(B)=0.5$, $P_A(C)=0.6$ et $P_A(B\cap C)=0.2$. Quelle est la valeur de $P(A\cap(B\cup C))$ ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 4 },
    { title: r`Calcul de P(A inter (B union C)) avec des pourcentages`, prompt: r`Dans un lycée, $P(A)=0.8$, $P_A(B)=0.25$, $P_A(C)=0.5$ et $P_A(B\cap C)=0.1$. Quelle est la probabilité de $A\cap(B\cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.52 }, difficulty: 4 },
    { title: r`Probabilité conditionnelle d'une réunion dans un dé`, prompt: r`On lance un dé équilibré et on apprend que le résultat est strictement supérieur à $2$. Quelle est la probabilité que le résultat soit pair ou égal à $5$ ?`, type: "short", answer: { type: "short", accepted: ["3/4", "0.75"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p3-s0": [
    { title: r`Somme des poids issus de la racine`, prompt: r`Dans un arbre pondéré, la somme des poids des branches issues de la racine vaut :`, type: "qcm", options: [r`$1$`, r`$0$`, r`$2$`, r`$\frac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Poids manquant à la racine`, prompt: r`Un arbre pondéré comporte deux branches issues de la racine, de poids $0.35$ et $x$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 1 },
    { title: r`Probabilité d'un chemin`, prompt: r`Dans un arbre pondéré, la probabilité d'un chemin est :`, type: "qcm", options: [r`la somme des poids de ses branches`, r`le produit des poids de ses branches`, r`la différence des poids de ses branches`, r`le quotient des poids de ses branches`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Règles de construction et de lecture`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les branches issues de la racine portent les probabilités des événements de la première étape.`, r`La somme des poids des branches issues de la racine vaut $1$.`, r`La probabilité d'un chemin est le produit des poids de ses branches.`, r`La probabilité d'un événement représenté par plusieurs chemins est le produit des probabilités de ces chemins.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Poids manquant à un nœud`, prompt: r`Un arbre a deux branches issues de la racine de poids $0.4$ et $0.6$. La première branche mène à un nœud d'où partent deux branches de poids $0.25$ et $x$. Que vaut $x$ ?`, type: "short", answer: { type: "short", accepted: ["0.75", "3/4"] }, difficulty: 1 },
    { title: r`Probabilité d'un chemin à trois branches`, prompt: r`Un chemin comporte trois branches de poids $0.5$, $0.4$ et $0.3$. Quelle est la probabilité de ce chemin ?`, type: "numeric", answer: { type: "numeric", value: 0.06 }, difficulty: 2 },
    { title: r`Poids des branches après un chemin`, prompt: r`Dans un arbre pondéré, les branches issues d'un nœud atteint par le chemin $A\cap B$ portent :`, type: "qcm", options: [r`$P(C)$`, r`$P_A(C)$`, r`$P_{A\cap B}(C)$`, r`$P_{A\cap B}(C)+P_A(C)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés d'un arbre pondéré`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des poids sortant de chaque nœud vaut $1$.`, r`La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins.`, r`La probabilité d'un chemin est le produit des poids de ses branches.`, r`Les poids des branches du deuxième niveau sont les probabilités non conditionnelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Tirage sans remise : deux boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité d'obtenir deux boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Poids manquant sur un chemin`, prompt: r`Un chemin a pour probabilité $0.12$. Deux de ses branches ont pour poids $0.4$ et $0.5$. Quel est le poids de la troisième branche ?`, type: "short", answer: { type: "short", accepted: ["0.6", "3/5"] }, difficulty: 2 },
    { title: r`Tirage sans remise : deuxième boule rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité que la deuxième boule soit rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Tirage sans remise : rouge puis bleue`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité d'obtenir une boule rouge puis une boule bleue ?`, type: "qcm", options: [r`$\frac{3}{25}$`, r`$\frac{2}{5}$`, r`$\frac{1}{2}$`, r`$\frac{3}{10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Lecture complète d'un arbre pondéré`, prompt: r`Dans un arbre pondéré, quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des probabilités de tous les chemins complets vaut $1$.`, r`Pour un nœud atteint par le chemin $A\cap B$, la somme des poids des branches qui en partent vaut $1$.`, r`La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins.`, r`Les poids d'un arbre ne dépendent pas du chemin déjà parcouru.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Contrôle qualité et arbre pondéré`, prompt: r`Une machine produit une pièce. La probabilité qu'elle soit conforme est $0.9$. Si elle est conforme, la probabilité qu'elle soit acceptée est $0.95$ ; si elle n'est pas conforme, la probabilité qu'elle soit acceptée est $0.1$. Quelle est la probabilité qu'une pièce soit acceptée ?`, type: "numeric", answer: { type: "numeric", value: 0.865 }, difficulty: 3 },
    { title: r`Tirage sans remise : couleurs différentes`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité d'obtenir deux boules de couleurs différentes ?`, type: "short", answer: { type: "short", accepted: ["0.6", "3/5"] }, difficulty: 3 },
    { title: r`Poids manquant avec trois branches`, prompt: r`Un arbre pondéré a trois branches issues de la racine, de poids $0.2$, $0.5$ et $x$. Que vaut $x$ ?`, type: "qcm", options: [r`$0.2$`, r`$0.3$`, r`$0.5$`, r`$0.7$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les arbres pondérés`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des poids sortant de chaque nœud vaut $1$.`, r`La probabilité d'un chemin est le produit des poids de ses branches.`, r`La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins.`, r`La probabilité d'un chemin est la somme des poids de ses branches.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tirage sans remise : deuxième boule rouge`, prompt: r`Une urne contient $5$ boules rouges et $3$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité que la deuxième boule soit rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 4 },
    { title: r`Deux machines et pièces défectueuses`, prompt: r`Dans une usine, la machine A produit $60\%$ des pièces et la machine B $40\%$. La machine A produit $2\%$ de pièces défectueuses et la machine B $5\%$. Quelle est la probabilité qu'une pièce choisie au hasard soit défectueuse ?`, type: "numeric", answer: { type: "numeric", value: 0.032 }, difficulty: 4 },
    { title: r`Poids manquant sur un chemin`, prompt: r`Un arbre pondéré comporte un chemin de probabilité $0.06$ dont deux branches ont pour poids $0.5$ et $0.3$. Quel est le poids de la troisième branche ?`, type: "short", answer: { type: "short", accepted: ["0.4", "2/5"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p3-s1": [
    { title: r`Formule des probabilités composées pour trois événements`, prompt: r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)$ est égal à :`, type: "qcm", options: [r`$P(A)\,P_A(B)\,P_{A\cap B}(C)$`, r`$P(A)\,P_A(B)\,P_A(C)$`, r`$P(A)+P_A(B)+P_{A\cap B}(C)$`, r`$P(A)\,P_A(B)\,P_{A\cap B}(C)+P(A\cap B)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de P(A inter B inter C)`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.5$, $P_A(B)=0.4$ et $P_{A\cap B}(C)=0.3$. Quelle est la valeur de $P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.06 }, difficulty: 1 },
    { title: r`Troisième facteur de la formule`, prompt: r`Dans la formule $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$, le troisième facteur est :`, type: "qcm", options: [r`$P_A(C)$`, r`$P_{A\cap B}(C)$`, r`$P_C(A\cap B)$`, r`$P(A\cap B\cap C)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de la formule des probabilités composées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.`, r`La formule des probabilités composées s'obtient en appliquant deux fois la formule de multiplication.`, r`Pour trois événements, le premier facteur est $P(A)$.`, r`La formule $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_A(C)$ est toujours vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calcul de P(A inter B inter C)`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.8$, $P_A(B)=0.5$ et $P_{A\cap B}(C)=0.25$. Que vaut $P(A\cap B\cap C)$ ?`, type: "short", answer: { type: "short", accepted: ["0.1", "1/10"] }, difficulty: 1 },
    { title: r`Tirage sans remise : trois boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir trois boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Tirage sans remise : rouge, bleue, rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir une boule rouge, puis une boule bleue, puis une boule rouge ?`, type: "qcm", options: [r`$\frac{1}{10}$`, r`$\frac{3}{25}$`, r`$\frac15$`, r`$\frac25$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule des probabilités composées et quatre événements`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.`, r`Pour quatre événements, $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$.`, r`La formule des probabilités composées généralise la formule de multiplication à plusieurs événements.`, r`La formule des probabilités composées exige que $P(A\cap B)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calcul de P(A inter B inter C)`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.6$, $P_A(B)=0.5$ et $P_{A\cap B}(C)=0.4$. Quelle est la valeur de $P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.12 }, difficulty: 2 },
    { title: r`Tirage sans remise : deux boules rouges`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité d'obtenir deux boules rouges ?`, type: "short", answer: { type: "short", accepted: ["0.4", "2/5"] }, difficulty: 2 },
    { title: r`Tirage sans remise : exactement deux boules rouges`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir exactement deux boules rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Tirage sans remise : trois boules de même couleur`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir trois boules de la même couleur ?`, type: "qcm", options: [r`$\frac{1}{5}$`, r`$\frac{3}{10}$`, r`$\frac{2}{5}$`, r`$\frac{1}{10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Synthèse sur la formule des probabilités composées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.`, r`Dans un tirage sans remise, les poids du deuxième niveau sont des probabilités conditionnelles.`, r`La formule des probabilités composées permet de calculer la probabilité d'une intersection de plusieurs événements.`, r`Dans $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$, on peut remplacer $P_{A\cap B}(C)$ par $P_A(C)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tirage sans remise : rouge puis deux bleues`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir une boule rouge, puis deux boules bleues ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Calcul de P(A inter B inter C)`, prompt: r`Soient $A$, $B$ et $C$ tels que $P(A)=0.5$, $P_A(B)=0.6$ et $P_{A\cap B}(C)=0.5$. Que vaut $P(A\cap B\cap C)$ ?`, type: "short", answer: { type: "short", accepted: ["0.15", "3/20"] }, difficulty: 3 },
    { title: r`Calcul de P_{A inter B}(C)`, prompt: r`Soient $A$ et $B$ tels que $P(A)=0.4$, $P_A(B)=0.5$ et $P(A\cap B\cap C)=0.06$. Que vaut $P_{A\cap B}(C)$ ?`, type: "qcm", options: [r`$0.3$`, r`$0.15$`, r`$0.5$`, r`$0.75$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Formule des probabilités composées : cas général`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.`, r`Pour quatre événements, $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$.`, r`La formule des probabilités composées s'obtient en appliquant la formule de multiplication de proche en proche.`, r`La formule des probabilités composées s'applique même si $P(A)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tirage sans remise : exactement une boule bleue`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir exactement une boule bleue ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Trois machines et pièces défectueuses`, prompt: r`Trois machines A, B et C fabriquent respectivement $50\%$, $30\%$ et $20\%$ des pièces. Les taux de défaut sont respectivement $2\%$, $3\%$ et $5\%$. Quelle est la probabilité qu'une pièce choisie au hasard soit défectueuse ?`, type: "numeric", answer: { type: "numeric", value: 0.029 }, difficulty: 4 },
    { title: r`Tirage sans remise : trois boules bleues`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir trois boules bleues ?`, type: "short", answer: { type: "short", accepted: ["0.1", "1/10"] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p4-s0": [
    { title: r`Condition pour former une partition à deux événements`, prompt: r`Dans une expérience aléatoire, $A$ et $B$ sont deux événements de probabilités non nulles de l'univers $\Omega$. À quelle condition $A$ et $B$ forment-ils une partition de $\Omega$ ?`, type: "qcm", options: [r`$A\cap B=\varnothing$`, r`$A\cap B=\varnothing$ et $A\cup B=\Omega$`, r`$A\cup B=\Omega$`, r`$A$ et $B$ sont indépendants`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité du second événement d'une partition`, prompt: r`Dans un univers $\Omega$, deux événements $A$ et $B$ forment une partition de $\Omega$. On sait que $P(A)=0{,}35$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 1 },
    { title: r`Un événement et son complémentaire`, prompt: r`Vrai ou faux : si $A$ est un événement tel que $0<P(A)<1$, alors $A$ et $\overline{A}$ forment une partition de l'univers $\Omega$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Suite de probabilités d'une partition à trois événements`, prompt: r`Dans un univers $\Omega$, trois événements $A_1$, $A_2$ et $A_3$ forment une partition de $\Omega$. On sait que $P(A_1)=0{,}2$ et $P(A_2)=0{,}45$. Que vaut $P(A_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Reconnaître des partitions`, prompt: r`Dans un univers $\Omega$, parmi les familles d'événements suivantes, lesquelles forment une partition de $\Omega$ ?`, type: "multi", options: [r`$\{A,\overline{A}\}$ avec $P(A)=0{,}3$`, r`$\{A,B\}$ avec $A\cap B=\varnothing$, $P(A)=0{,}4$ et $P(B)=0{,}5$`, r`$\{A,B,C\}$ avec $A\cup B\cup C=\Omega$, les événements deux à deux incompatibles, $P(A)=0{,}5$, $P(B)=0{,}3$ et $P(C)=0{,}2$`, r`$\{A,B\}$ avec $A\cup B=\Omega$, $P(A)=0{,}6$ et $P(B)=0{,}6$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Gain, perte et match nul`, prompt: r`Dans un jeu, un joueur peut gagner, perdre ou faire match nul. On note $G$, $P$ et $N$ les événements correspondants. On sait que $P(G)=0{,}25$, $P(P)=0{,}45$ et $P(N)=0{,}30$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Les événements $G$, $P$ et $N$ ne forment pas une partition car ils ne sont pas deux à deux incompatibles.`, r`$P(G\cup P)=0{,}30$`, r`Il manque une issue pour former une partition de l'univers.`, r`Les événements $G$, $P$ et $N$ forment une partition de l'univers et $P(G\cup P)=0{,}70$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quatrième probabilité d'une partition`, prompt: r`Dans un univers $\Omega$, quatre événements $A_1$, $A_2$, $A_3$ et $A_4$ forment une partition de $\Omega$. On sait que $P(A_1)=0{,}15$, $P(A_2)=0{,}25$ et $P(A_3)=0{,}35$. Que vaut $P(A_4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Incompatibilité et recouvrement`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux événements tels que $A\cap B=\varnothing$, alors $A$ et $B$ forment une partition de l'univers $\Omega$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Deux probabilités égales dans une partition`, prompt: r`Dans un univers $\Omega$, trois événements $A$, $B$ et $C$ forment une partition de $\Omega$. On sait que $P(A)=P(B)$ et que $P(C)=0{,}4$. Que vaut $P(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Propriétés d'une partition à deux événements`, prompt: r`Soit $A$ et $B$ deux événements de probabilités non nulles d'un univers $\Omega$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ forment une partition de $\Omega$, alors $P(A)+P(B)=1$.`, r`Si $A\cap B=\varnothing$, alors $A$ et $B$ forment une partition de $\Omega$.`, r`Si $A$ et $B$ forment une partition de $\Omega$, alors $B=\overline{A}$.`, r`Les événements $A$ et $\overline{A}$ forment une partition de $\Omega$ si et seulement si $0<P(A)<1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Paramètre pour une partition à deux événements`, prompt: r`Soit $p$ un réel. On considère deux événements $A$ et $B$ incompatibles tels que $A\cup B=\Omega$, avec $P(A)=2p$ et $P(B)=p+0{,}4$. Pour quelle valeur de $p$ les événements $A$ et $B$ forment-ils une partition de $\Omega$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}3$`, r`$0{,}4$`, r`$0{,}6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Paramètre dans une partition à trois événements`, prompt: r`Dans un univers $\Omega$, trois événements $A$, $B$ et $C$ forment une partition de $\Omega$. On sait que $P(A)=x$, $P(B)=2x$ et $P(C)=x+0{,}4$. Que vaut $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 3 },
    { title: r`Proportions de boules de trois couleurs`, prompt: r`Dans une urne, on tire une boule au hasard. Les événements $R$, $B$ et $V$ « la boule est rouge », « la boule est bleue », « la boule est verte » forment une partition de l'univers. On sait que $P(R)=2P(B)$ et que $P(V)=P(R)+0{,}1$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 3 },
    { title: r`Paramètre et positivité des probabilités`, prompt: r`Soit $x$ un réel. On considère deux événements $A$ et $B$ incompatibles tels que $P(A)=2x+0{,}1$, $P(B)=0{,}6-x$ et $A\cup B=\Omega$. Pour quelle valeur de $x$ les événements $A$ et $B$ forment-ils une partition de l'univers ?`, type: "qcm", options: [r`$0{,}1$`, r`$0{,}2$`, r`$0{,}3$`, r`$0{,}4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reconnaître une partition dans plusieurs situations`, prompt: r`Dans un univers $\Omega$, parmi les situations suivantes, lesquelles décrivent une partition de $\Omega$ ?`, type: "multi", options: [r`avec un dé équilibré, $A=\{1;2\}$, $B=\{3;4\}$ et $C=\{5;6\}$`, r`avec un dé équilibré, $A=\{1;2;3\}$ et $B=\{3;4;5;6\}$`, r`dans une urne ne contenant que des boules rouges, bleues ou vertes, chaque couleur étant représentée, les événements $R$, $B$, $V$ « tirer une boule de la couleur indiquée »`, r`avec un dé équilibré, $A=\{1;2;3\}$ et $B=\{4;5\}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Encadrement d'un paramètre pour une partition`, prompt: r`Soit $x$ un réel. On considère trois événements $A$, $B$ et $C$ deux à deux incompatibles, de réunion $\Omega$, tels que $P(A)=x$, $P(B)=2x$ et $P(C)=1-3x$. Pour quelles valeurs de $x$ forment-ils une partition de $\Omega$ ?`, type: "qcm", options: [r`$x>0$`, r`$x<\dfrac{1}{3}$`, r`$0\le x\le\dfrac{1}{3}$`, r`$0<x<\dfrac{1}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résoudre une équation issue d'une partition`, prompt: r`Soit $x$ un réel. On considère deux événements $A$ et $B$ incompatibles tels que $P(A)=\dfrac{x}{5}$, $P(B)=\dfrac{7-x}{10}$ et $A\cup B=\Omega$. Pour quelle valeur de $x$ les événements $A$ et $B$ forment-ils une partition de $\Omega$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Trouver le nombre d'événements d'une partition`, prompt: r`Soit $n$ un entier tel que $n\ge2$. On considère $n$ événements $A_1,A_2,\ldots,A_n$ formant une partition de l'univers $\Omega$ et tels que $P(A_k)=\dfrac{2k}{n(n+1)}$ pour tout $k\in\{1,\ldots,n\}$. On suppose que $P(A_n)=0{,}4$. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Plus petit nombre d'événements avec probabilités majorées`, prompt: r`Soit $n$ un entier tel que $n\ge2$. On considère $n$ événements $A_1,\ldots,A_n$ formant une partition de $\Omega$ et tels que $P(A_k)=\dfrac{2k}{n(n+1)}$ pour tout $k\in\{1,\ldots,n\}$. Quel est le plus petit entier $n$ pour lequel toutes les probabilités $P(A_k)$ sont strictement inférieures à $\dfrac{1}{2}$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur la notion de partition`, prompt: r`Soit $A$ et $B$ deux événements d'un univers $\Omega$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ forment une partition de $\Omega$, alors $A\cap B=\varnothing$ et $A\cup B=\Omega$.`, r`Si $A$ et $B$ forment une partition de $\Omega$, alors $P(A)+P(B)=1$.`, r`Si $A\cap B=\varnothing$ et $A\cup B=\Omega$, alors $A$ et $B$ forment une partition de $\Omega$.`, r`Si $A$ et $B$ forment une partition de $\Omega$, alors $0<P(A)<1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p4-s1": [
    { title: r`Sport selon le sexe dans une population`, prompt: r`Dans une population, on note $F$ l'événement « l'individu est une femme » et $S$ l'événement « l'individu pratique un sport ». On sait que $P(F)=0{,}6$, $P_F(S)=0{,}2$ et $P_{\overline{F}}(S)=0{,}3$. Que vaut $P(S)$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}24$`, r`$0{,}50$`, r`$0{,}12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Boules rouges et bleues marquées`, prompt: r`Une urne contient $60\,\%$ de boules rouges et $40\,\%$ de boules bleues. Un quart des boules rouges et la moitié des boules bleues sont marquées. On note $R$ l'événement « la boule est rouge » et $M$ l'événement « la boule est marquée ». Que vaut $P(M)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Vérifier une probabilité totale`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux événements tels que $P(A)=0{,}4$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}5$, alors $P(B)=0{,}5$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Proportion d'élèves étudiant l'allemand`, prompt: r`Dans un lycée, $55\,\%$ des élèves sont des filles. On note $F$ l'événement « l'élève est une fille » et $A$ l'événement « l'élève étudie l'allemand ». On sait que $P_F(A)=0{,}4$ et $P_{\overline{F}}(A)=0{,}3$. Que vaut $P(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.355 }, difficulty: 1 },
    { title: r`Reconnaître les formules des probabilités totales`, prompt: r`Soit $A_1,A_2,\ldots,A_n$ une partition de l'univers $\Omega$ et $B$ un événement. Parmi les formules suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$P(B)=P(B\cap A_1)+P(B\cap A_2)+\cdots+P(B\cap A_n)$`, r`$P(B)=P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+\cdots+P(A_n)P_{A_n}(B)$`, r`$P(B)=P_{A_1}(B)+P_{A_2}(B)+\cdots+P_{A_n}(B)$`, r`$P(B)=P(B\cap A_1)\times P(B\cap A_2)\times\cdots\times P(B\cap A_n)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Colis endommagés selon trois fournisseurs`, prompt: r`Un magasin reçoit $40\,\%$ de ses colis d'un fournisseur $A$, $35\,\%$ d'un fournisseur $B$ et $25\,\%$ d'un fournisseur $C$. Les proportions de colis endommagés sont respectivement $5\,\%$, $4\,\%$ et $2\,\%$. On note $D$ l'événement « le colis est endommagé ». Que vaut $P(D)$ ?`, type: "qcm", options: [r`$0{,}039$`, r`$0{,}110$`, r`$0{,}036$`, r`$0{,}040$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Pièces défectueuses produites par deux machines`, prompt: r`Dans une usine, deux machines $M_1$ et $M_2$ produisent respectivement $65\,\%$ et $35\,\%$ des pièces. La machine $M_1$ produit $2\,\%$ de pièces défectueuses et la machine $M_2$ en produit $4\,\%$. On note $D$ l'événement « la pièce est défectueuse ». Que vaut $P(D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.027 }, difficulty: 2 },
    { title: r`Calculer une probabilité totale avec des données`, prompt: r`Vrai ou faux : si $P(A)=0{,}7$, $P_A(B)=0{,}2$ et $P_{\overline{A}}(B)=0{,}6$, alors $P(B)=0{,}28$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Proportion de cadres dans une entreprise`, prompt: r`Dans une entreprise, $70\,\%$ des salariés ont plus de $40$ ans. Parmi eux, $15\,\%$ sont des cadres ; parmi les salariés de $40$ ans ou moins, $25\,\%$ sont des cadres. On note $C$ l'événement « le salarié est cadre ». Que vaut $P(C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 2 },
    { title: r`Réussite à un examen selon la révision`, prompt: r`Un candidat a $60\,\%$ de chances d'avoir révisé le cours (événement $R$). S'il a révisé, il réussit l'examen avec la probabilité $0{,}9$ ; sinon, il réussit avec la probabilité $0{,}4$. On note $S$ l'événement « le candidat réussit ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(R\cap S)=0{,}54$`, r`$P(\overline{R}\cap S)=0{,}16$`, r`$P(S)=0{,}70$`, r`$P(S)=0{,}65$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Animaux malades dans un élevage`, prompt: r`Dans un élevage, $50\,\%$ des animaux sont des poules, $30\,\%$ des canards et $20\,\%$ des lapins. Les proportions d'animaux malades sont respectivement $4\,\%$, $5\,\%$ et $10\,\%$. On note $M$ l'événement « l'animal est malade ». Que vaut $P(\overline{M})$ ?`, type: "qcm", options: [r`$0{,}055$`, r`$0{,}095$`, r`$0{,}945$`, r`$0{,}950$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Test de dépistage positif`, prompt: r`Dans une population, $1\,\%$ des personnes sont atteintes d'une maladie. On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». On sait que $P_M(T)=0{,}98$ et $P_{\overline{M}}(T)=0{,}05$. Que vaut $P(T)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0593 }, difficulty: 3 },
    { title: r`Pièces défectueuses dans trois ateliers`, prompt: r`Trois ateliers $A$, $B$ et $C$ fabriquent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces d'une usine. Les taux de pièces défectueuses sont respectivement $1\,\%$, $2\,\%$ et $3\,\%$. On note $D$ l'événement « la pièce est défectueuse ». Que vaut $P(D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.017 }, difficulty: 3 },
    { title: r`Élèves portant des lunettes`, prompt: r`Dans une classe, $60\,\%$ des élèves sont des filles. On note $F$ l'événement « l'élève est une fille » et $L$ l'événement « l'élève porte des lunettes ». On sait que $P_F(L)=0{,}3$ et $P_{\overline{F}}(L)=0{,}2$. Que vaut $P(\overline{L})$ ?`, type: "qcm", options: [r`$0{,}26$`, r`$0{,}25$`, r`$0{,}50$`, r`$0{,}74$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux urnes et tirage d'une boule rouge`, prompt: r`On dispose de deux urnes. L'urne $U_1$ contient $3$ boules rouges et $1$ boule bleue ; l'urne $U_2$ contient $1$ boule rouge et $3$ boules bleues. On choisit une urne au hasard, puis une boule au hasard dans cette urne. On note $R$ l'événement « la boule est rouge » et $B$ l'événement « la boule est bleue ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(R\cap U_1)=\dfrac{3}{8}$`, r`$P(R)=\dfrac{1}{2}$`, r`$P(B)=\dfrac{1}{8}$`, r`$P(R)=P(U_1)P_{U_1}(R)+P(U_2)P_{U_2}(R)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Deux boules tirées sans remise`, prompt: r`Une urne contient $4$ boules blanches et $2$ boules noires. On tire successivement deux boules sans remise. Quelle est la probabilité que la deuxième boule tirée soit blanche ?`, type: "qcm", options: [r`$\dfrac{1}{3}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{4}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deuxième boule verte sans remise`, prompt: r`Une urne contient $2$ boules rouges, $2$ boules vertes et $1$ boule bleue. On tire successivement deux boules sans remise. Quelle est la probabilité que la deuxième boule tirée soit verte ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Analyses correctes dans trois laboratoires`, prompt: r`Trois laboratoires $A$, $B$ et $C$ réalisent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des analyses d'un centre. Les taux d'erreur sont respectivement $2\,\%$, $3\,\%$ et $4\,\%$. On note $E$ l'événement « l'analyse comporte une erreur ». Que vaut la probabilité qu'une analyse choisie au hasard soit correcte ?`, type: "numeric", answer: { type: "numeric", value: 0.973 }, difficulty: 4 },
    { title: r`Proportion de cadres sur trois sites`, prompt: r`Une entreprise possède trois sites $A$, $B$ et $C$ qui emploient respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des salariés. La proportion de cadres est de $40\,\%$ sur le site $A$, de $30\,\%$ sur le site $B$ et de $50\,\%$ sur le site $C$. On choisit un salarié au hasard. Quelle est la probabilité que ce salarié soit un cadre ?`, type: "qcm", options: [r`$0{,}39$`, r`$0{,}40$`, r`$0{,}12$`, r`$0{,}30$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la formule des probabilités totales`, prompt: r`Dans une population, on considère deux événements $A$ et $B$ tels que $P(A)=0{,}4$, $P_A(B)=0{,}8$ et $P_{\overline{A}}(B)=0{,}3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(B)=0{,}50$`, r`$P(A\cap B)=0{,}32$`, r`$P(\overline{B})=0{,}70$`, r`$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p4-s2": [
    { title: r`Poids d'un chemin à deux étapes`, prompt: r`Sur un arbre pondéré, le poids de la branche de la racine vers $A$ est $0{,}3$ et le poids de la branche de $A$ vers $B$ est $0{,}4$. Quelle est la probabilité du chemin allant de la racine à $B$ en passant par $A$ ?`, type: "qcm", options: [r`$0{,}7$`, r`$0{,}12$`, r`$0{,}4$`, r`$0{,}34$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Poids de la branche complémentaire`, prompt: r`Sur un arbre pondéré, la branche issue de la racine vers $A$ a pour poids $0{,}65$. Quel est le poids de la branche issue de la racine vers $\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Somme des poids issues d'un nœud`, prompt: r`Vrai ou faux : dans un arbre pondéré, la somme des poids des branches issues d'un même nœud vaut $1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Probabilité d'une intersection lue sur un arbre`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}5$ et $P_A(B)=0{,}8$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Vérifier des lectures d'arbre`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}6$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}25$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(\overline{A})=0{,}4$`, r`$P(A\cap B)=0{,}3$`, r`$P(\overline{A}\cap B)=0{,}1$`, r`$P(B)=0{,}25$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer la probabilité d'un événement terminal`, prompt: r`Un arbre pondéré a pour première étape $A$ et $\overline{A}$ avec $P(A)=0{,}7$. La branche de $A$ vers $B$ a pour poids $0{,}2$ et celle de $\overline{A}$ vers $B$ a pour poids $0{,}6$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}32$`, r`$0{,}40$`, r`$0{,}80$`, r`$0{,}14$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Poids d'un chemin passant par le complémentaire`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}45$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P(\overline{A}\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.11 }, difficulty: 2 },
    { title: r`Probabilité d'un chemin composé`, prompt: r`Vrai ou faux : sur un arbre pondéré, la probabilité $P(A\cap B)$ d'un chemin est la somme des poids des branches qui le composent. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Trouver un poids manquant à la racine`, prompt: r`Un arbre pondéré a trois branches issues de la racine, de poids $0{,}5$, $0{,}3$ et $x$. Que vaut $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Exploiter un arbre à deux étapes`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}4$, $P_A(B)=0{,}7$ et $P_{\overline{A}}(B)=0{,}2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}28$`, r`$P(\overline{A}\cap B)=0{,}12$`, r`$P(B)=0{,}40$`, r`$P(A\cap\overline{B})=0{,}30$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité de l'événement contraire terminal`, prompt: r`Un arbre pondéré donne $P(A)=0{,}35$, $P_A(B)=0{,}8$ et $P_{\overline{A}}(B)=0{,}4$. On note $C$ l'événement « $B$ ne se réalise pas ». Que vaut $P(C)$ ?`, type: "qcm", options: [r`$0{,}54$`, r`$0{,}26$`, r`$0{,}46$`, r`$0{,}74$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Lire un arbre pour calculer un complémentaire`, prompt: r`Un arbre comporte deux branches initiales $A$ et $\overline{A}$ de poids $0{,}6$ et $0{,}4$. De $A$ partent $B$ et $\overline{B}$ avec $P_A(B)=0{,}75$ ; de $\overline{A}$ partent $B$ et $\overline{B}$ avec $P_{\overline{A}}(B)=0{,}25$. Que vaut $P(\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.45 }, difficulty: 3 },
    { title: r`Retrouver un poids puis une probabilité totale`, prompt: r`Sur un arbre pondéré, on lit $P(A\cap B)=0{,}18$, $P(A)=0{,}45$ et $P_{\overline{A}}(B)=0{,}3$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.345 }, difficulty: 3 },
    { title: r`Calculer la probabilité d'un événement complémentaire`, prompt: r`Un arbre pondéré représente une expérience à deux étapes. La branche vers $A$ a pour poids $0{,}8$ et celle vers $\overline{A}$ a pour poids $0{,}2$. De $A$, on va vers $B$ avec un poids $0{,}6$ ; de $\overline{A}$, on va vers $B$ avec un poids $0{,}9$. Que vaut $P(\overline{B})$ ?`, type: "qcm", options: [r`$0{,}66$`, r`$0{,}18$`, r`$0{,}30$`, r`$0{,}34$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérifier toutes les feuilles d'un arbre`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}25$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}8$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}15$`, r`$P(\overline{A}\cap B)=0{,}60$`, r`$P(B)=0{,}70$`, r`$P(\overline{A}\cap\overline{B})=0{,}15$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Arbre à trois branches et événement complémentaire`, prompt: r`Un arbre pondéré a trois branches issues de la racine, vers $A$, $B$ et $C$, de poids $0{,}5$, $0{,}3$ et $0{,}2$. De $A$ part une branche vers $D$ de poids $0{,}4$ ; de $B$, une branche vers $D$ de poids $0{,}6$ ; de $C$, une branche vers $D$ de poids $0{,}8$. Que vaut $P(\overline{D})$ ?`, type: "qcm", options: [r`$0{,}54$`, r`$0{,}46$`, r`$0{,}44$`, r`$0{,}36$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Utiliser un complémentaire conditionnel`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}4$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(\overline{B})=0{,}7$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.38 }, difficulty: 4 },
    { title: r`Retrouver un poids conditionnel inconnu`, prompt: r`Un arbre pondéré comporte les branches de la racine vers $A$ et vers $\overline{A}$, de poids respectifs $0{,}75$ et $0{,}25$. On sait que $P_A(B)=0{,}4$ et que $P(\overline{B})=0{,}55$. Que vaut $P_{\overline{A}}(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Calculer un poids conditionnel à partir de la racine`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}6$, $P_A(B)=0{,}7$ et $P(\overline{B})=0{,}45$. Quelle est la valeur de $P_{\overline{A}}(B)$ ?`, type: "qcm", options: [r`$0{,}325$`, r`$0{,}35$`, r`$0{,}13$`, r`$0{,}55$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur les quatre chemins d'un arbre`, prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}35$, $P_A(B)=0{,}8$ et $P_{\overline{A}}(\overline{B})=0{,}6$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}28$`, r`$P(\overline{A}\cap B)=0{,}26$`, r`$P(B)=0{,}46$`, r`$P(\overline{A}\cap\overline{B})=0{,}39$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p4-s3": [
    { title: r`Choisir la bonne expression pondérée`, prompt: r`Dans une population, $70\,\%$ des individus sont des femmes. On note $F$ l'événement « l'individu est une femme » et $S$ l'événement « l'individu pratique un sport ». On sait que $P_F(S)=0{,}2$ et $P_{\overline{F}}(S)=0{,}3$. Quelle expression permet de calculer $P(S)$ ?`, type: "qcm", options: [r`$0{,}2+0{,}3$`, r`$0{,}7\times0{,}2+0{,}3\times0{,}3$`, r`$\dfrac{0{,}2+0{,}3}{2}$`, r`$0{,}7\times0{,}3+0{,}3\times0{,}2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Corriger une addition de pourcentages`, prompt: r`Dans un village, $80\,\%$ des habitants ont plus de $30$ ans. On note $A$ l'événement « l'habitant a plus de $30$ ans » et $M$ l'événement « l'habitant est membre d'une association ». On sait que $P_A(M)=0{,}1$ et $P_{\overline{A}}(M)=0{,}25$. Un élève calcule $0{,}1+0{,}25=0{,}35$. Que vaut la vraie probabilité $P(M)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.13 }, difficulty: 1 },
    { title: r`Somme de probabilités conditionnelles`, prompt: r`Vrai ou faux : si $A$ et $\overline{A}$ forment une partition de l'univers et si $B$ est un événement, alors $P(B)=P_A(B)+P_{\overline{A}}(B)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Moyenne non pondérée contre probabilité totale`, prompt: r`Dans une entreprise, $60\,\%$ des clients sont des particuliers et $40\,\%$ des professionnels. On note $E$ l'événement « le client choisit l'option électronique ». On sait que $P_{\text{particulier}}(E)=0{,}3$ et $P_{\text{professionnel}}(E)=0{,}5$. Un stagiaire calcule la moyenne $\dfrac{0{,}3+0{,}5}{2}=0{,}4$. Que vaut la vraie probabilité $P(E)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.38 }, difficulty: 1 },
    { title: r`Reconnaître les erreurs de pondération`, prompt: r`Soit $A$ et $\overline{A}$ une partition de l'univers, et $B$ un événement. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$`, r`On peut toujours calculer $P(B)$ en faisant la moyenne de $P_A(B)$ et de $P_{\overline{A}}(B)$.`, r`Si $P(A)=P(\overline{A})=\dfrac{1}{2}$, la moyenne de $P_A(B)$ et de $P_{\overline{A}}(B)$ est égale à $P(B)$.`, r`$P_A(B)+P_{\overline{A}}(B)=P(B)$ pour toute partition $A$ et $\overline{A}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Télétravail dans trois sites`, prompt: r`Une entreprise possède trois sites $A$, $B$ et $C$ qui regroupent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des salariés. Les proportions de salariés en télétravail sont respectivement $20\,\%$, $40\,\%$ et $60\,\%$. Un stagiaire calcule $0{,}2+0{,}4+0{,}6=1{,}2$. Quelle est la bonne probabilité qu'un salarié soit en télétravail ?`, type: "qcm", options: [r`$1{,}2$`, r`$0{,}40$`, r`$0{,}34$`, r`$0{,}20$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Pièces défectueuses et poids des machines`, prompt: r`Dans une usine, $40\,\%$ des pièces viennent de la machine $M_1$ et $60\,\%$ de la machine $M_2$. On sait que $5\,\%$ des pièces de $M_1$ et $2\,\%$ des pièces de $M_2$ sont défectueuses. Un élève calcule $0{,}05+0{,}02=0{,}07$. Que vaut la vraie probabilité qu'une pièce soit défectueuse ?`, type: "numeric", answer: { type: "numeric", value: 0.032 }, difficulty: 2 },
    { title: r`Vérifier un calcul pondéré`, prompt: r`Vrai ou faux : si $P(A)=0{,}7$, $P_A(B)=0{,}2$ et $P_{\overline{A}}(B)=0{,}4$, alors $P(B)=0{,}7\times0{,}2+0{,}3\times0{,}4=0{,}26$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Guérison selon la forme d'une maladie`, prompt: r`Un traitement guérit $90\,\%$ des malades d'une forme $A$, qui représente $20\,\%$ des cas, et $60\,\%$ des malades d'une forme $B$, qui représente $80\,\%$ des cas. Un élève calcule $0{,}9+0{,}6=1{,}5$. On note $G$ l'événement « le malade guérit ». Que vaut $P(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.66 }, difficulty: 2 },
    { title: r`Espagnol selon le sexe dans un lycée`, prompt: r`Dans un lycée, $60\,\%$ des élèves sont des filles. On note $F$ l'événement « l'élève est une fille » et $E$ l'événement « l'élève étudie l'espagnol ». On sait que $P_F(E)=0{,}4$ et $P_{\overline{F}}(E)=0{,}25$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(E)=0{,}34$`, r`$P(E)=0{,}4+0{,}25=0{,}65$`, r`$P(E)=0{,}6\times0{,}4+0{,}4\times0{,}25$`, r`$P(E)=\dfrac{0{,}4+0{,}25}{2}=0{,}325$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Test de dépistage et poids de la maladie`, prompt: r`Un test est positif chez $90\,\%$ des malades et chez $10\,\%$ des non-malades. La maladie touche $2\,\%$ de la population. On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». Un élève cherche $P(T)$. Quelle expression et quelle valeur sont correctes ?`, type: "qcm", options: [r`$0{,}02\times0{,}90+0{,}98\times0{,}10=0{,}116$`, r`$0{,}90+0{,}10=1$`, r`$0{,}02\times0{,}10+0{,}98\times0{,}90=0{,}884$`, r`$\dfrac{0{,}90+0{,}10}{2}=0{,}50$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Proportion de femmes dans une entreprise`, prompt: r`Dans une entreprise, $60\,\%$ des salariés sont des techniciens et $40\,\%$ sont des ingénieurs. On sait que $30\,\%$ des techniciens et $60\,\%$ des ingénieurs sont des femmes. Un élève calcule $30+60=90\,\%$ pour la proportion de femmes. On note $W$ l'événement « le salarié est une femme ». Que vaut $P(W)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 3 },
    { title: r`Intention de vote et classes d'âge`, prompt: r`Lors d'un vote, $55\,\%$ des votants ont moins de $40$ ans. On sait que $40\,\%$ des votants de moins de $40$ ans et $25\,\%$ des votants de $40$ ans ou plus votent pour la liste $A$. Un journaliste annonce $40+25=65\,\%$ des voix pour la liste $A$. On note $V$ l'événement « le votant choisit la liste $A$ ». Que vaut $P(V)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3325 }, difficulty: 3 },
    { title: r`Retrouver une probabilité conditionnelle`, prompt: r`Une maladie touche $5\,\%$ de la population. On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». On sait que $P_M(T)=0{,}8$ et que $P(T)=0{,}12$. Un élève calcule $P_{\overline{M}}(T)$ en écrivant $0{,}8-0{,}05=0{,}75$. Quelle est la valeur correcte de $P_{\overline{M}}(T)$ ?`, type: "qcm", options: [r`$\dfrac{0{,}12}{0{,}95}$`, r`$0{,}75$`, r`$0{,}08$`, r`$\dfrac{8}{95}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Colis endommagés et erreurs d'addition`, prompt: r`Un magasin reçoit $30\,\%$ de ses colis d'un fournisseur $A$ et $70\,\%$ d'un fournisseur $B$. On sait que $10\,\%$ des colis de $A$ et $5\,\%$ des colis de $B$ sont endommagés. On note $D$ l'événement « le colis est endommagé ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(D)=0{,}065$`, r`$P(D)=0{,}10+0{,}05=0{,}15$`, r`$P(D)=0{,}30\times0{,}10+0{,}70\times0{,}05$`, r`$P(A\cap D)=0{,}03$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Écart entre moyenne naïve et probabilité réelle`, prompt: r`Un sondage indique que $40\,\%$ des personnes interrogées ont moins de $30$ ans. On note $J$ l'événement « la personne a moins de $30$ ans » et $U$ l'événement « la personne utilise une application ». On sait que $P_J(U)=0{,}55$ et $P_{\overline{J}}(U)=0{,}35$. Une personne affirme que, comme les taux sont $55\,\%$ et $35\,\%$, la probabilité globale est leur moyenne $0{,}45$. Quelle proposition donne la vraie valeur de $P(U)$ et l'écart avec $0{,}45$ ?`, type: "qcm", options: [r`$P(U)=0{,}45$ et l'écart est nul`, r`$P(U)=0{,}38$ et l'écart est $0{,}07$`, r`$P(U)=0{,}43$ et l'écart est $0{,}02$`, r`$P(U)=0{,}90$ et l'écart est $0{,}45$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Surestimation d'une somme de taux de défaut`, prompt: r`Trois ateliers $A$, $B$ et $C$ fabriquent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces. Leurs taux de pièces défectueuses sont respectivement $4\,\%$, $2\,\%$ et $6\,\%$. Un contrôleur calcule $0{,}04+0{,}02+0{,}06=0{,}12$. On note $D$ l'événement « la pièce est défectueuse ». De combien la valeur $0{,}12$ surestime-t-elle la probabilité réelle, c'est-à-dire que vaut $0{,}12-P(D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.082 }, difficulty: 4 },
    { title: r`Poids inversés dans une pondération`, prompt: r`Dans une entreprise, $70\,\%$ des salariés travaillent dans le bâtiment et $30\,\%$ dans les services. On sait que $15\,\%$ des salariés du bâtiment et $35\,\%$ des salariés des services sont ingénieurs. Un stagiaire calcule la proportion d'ingénieurs par $0{,}70\times0{,}35+0{,}30\times0{,}15$, en inversant les poids. On note $I$ l'événement « le salarié est ingénieur ». Que vaut la vraie probabilité $P(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 4 },
    { title: r`Calculer une conditionnelle sans se tromper de poids`, prompt: r`Dans une expérience aléatoire, on sait que $P(A)=0{,}6$, $P_A(B)=0{,}8$ et $P(B)=0{,}62$. Un élève affirme que $P_{\overline{A}}(B)=0{,}8\times0{,}2=0{,}16$. Quelle est la valeur correcte de $P_{\overline{A}}(B)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$0{,}35$`, r`$0{,}14$`, r`$0{,}20$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les erreurs de pondération`, prompt: r`Soit $A_1,A_2,\ldots,A_n$ une partition de l'univers $\Omega$ et $B$ un événement. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(B)=P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+\cdots+P(A_n)P_{A_n}(B)$`, r`La moyenne non pondérée des probabilités conditionnelles $P_{A_i}(B)$ donne toujours $P(B)$.`, r`La moyenne non pondérée des probabilités conditionnelles $P_{A_i}(B)$ donne $P(B)$ lorsque tous les événements $A_i$ ont la même probabilité.`, r`On a toujours $P(B)=P_A(B)+P_{\overline{A}}(B)$ lorsque $A$ et $\overline{A}$ forment une partition.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p5-s0": [
    { title: r`Produit $P(A)\times P(B)$ pour $P(A)=0,3$ et $P(B)=0,5$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,3$ et $P(B)=0,5$. Que vaut le produit $P(A)\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 1 },
    { title: r`Définition de l'indépendance de deux événements`, prompt: r`Vrai ou faux : deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)\times P(B)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Reconnaître des événements indépendants`, prompt: r`On donne $P(A)=0,4$, $P(B)=0,5$ et $P(A\cap B)=0,2$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants.`, r`$A$ et $B$ sont incompatibles.`, r`$P(A\cap B)=P(A)+P(B)$.`, r`$A$ et $B$ ne sont pas indépendants.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité de l'intersection d'événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,2$ et $P(B)=0,7$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.14 }, difficulty: 1 },
    { title: r`Égalité caractéristique de l'indépendance`, prompt: r`Quelle égalité caractérise l'indépendance de deux événements $A$ et $B$ ?`, type: "qcm", options: [r`$P(A\cap B)=P(A)+P(B)$`, r`$P(A\cup B)=P(A)\times P(B)$`, r`$P(A\cap B)=P(A)\times P(B)$`, r`$P_A(B)=P(A\cap B)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Comparer $P(A)\times P(B)$ et $P(A\cap B)$`, prompt: r`On donne $P(A)=0,6$, $P(B)=0,5$ et $P(A\cap B)=0,25$. Que vaut le produit $P(A)\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Tester l'indépendance avec trois probabilités`, prompt: r`Vrai ou faux : si $P(A)=0,5$, $P(B)=0,4$ et $P(A\cap B)=0,2$, alors $A$ et $B$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Retrouver $P(B)$ à partir de $P(A)$ et $P(A\cap B)$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,3$ et $P(A\cap B)=0,12$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Paires d'événements indépendants`, prompt: r`Parmi les situations suivantes, lesquelles décrivent deux événements indépendants ?`, type: "multi", options: [r`$P(A)=0,5$, $P(B)=0,4$, $P(A\cap B)=0,2$`, r`$P(A)=0,3$, $P(B)=0,6$, $P(A\cap B)=0,18$`, r`$P(A)=0,8$, $P(B)=0,25$, $P(A\cap B)=0,2$`, r`$P(A)=0,4$, $P(B)=0,4$, $P(A\cap B)=0,24$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Indépendance pour $P(A)=0,25$ et $P(B)=0,8$`, prompt: r`On considère deux événements $A$ et $B$ tels que $P(A)=0,25$, $P(B)=0,8$ et $P(A\cap B)=0,2$. Que peut-on dire ?`, type: "qcm", options: [r`$A$ et $B$ sont incompatibles.`, r`$A$ et $B$ ne sont pas indépendants car $P(A\cap B)\ne P(A)P(B)$.`, r`$A$ et $B$ sont indépendants car $P(A)+P(B)=1,05$.`, r`$A$ et $B$ sont indépendants car $P(A\cap B)=P(A)P(B)=0,2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $P(A\cup B)$ pour des événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,35$ et $P(B)=0,2$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 3 },
    { title: r`Événement de probabilité nulle et indépendance`, prompt: r`Vrai ou faux : si $P(A)=0$, alors $A$ est indépendant de tout événement $B$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Union d'événements indépendants de probabilités $0,4$ et $0,3$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,4$ et $P(B)=0,3$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.58 }, difficulty: 3 },
    { title: r`Propriétés de la définition de l'indépendance`, prompt: r`Parmi les affirmations suivantes sur l'indépendance de deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`La définition est symétrique en $A$ et $B$.`, r`La définition s'applique même si $P(A)=0$ ou $P(B)=0$.`, r`$A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tester l'indépendance pour $P(A)=0,2$ et $P(B)=0,7$`, prompt: r`On donne $P(A)=0,2$, $P(B)=0,7$ et $P(A\cap B)=0,16$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants car $P(A\cap B)=P(A)P(B)$.`, r`$A$ et $B$ sont incompatibles.`, r`$A$ et $B$ ne sont pas indépendants car $P(A\cap B)\ne P(A)P(B)$.`, r`$A$ et $B$ sont indépendants car $P(A\cap B)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver $P(B)$ avec $P(A\cup B)$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,4$ et $P(A\cup B)=0,7$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Vérifier $P(A\cup B)$ pour $P(A)=0,5$ et $P(B)=0,6$`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants avec $P(A)=0,5$ et $P(B)=0,6$, alors $P(A\cup B)=0,7$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Probabilité de $A\cap\overline{B}$ pour des événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,6$ et $P(B)=0,4$. Que vaut $P(A\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 4 },
    { title: r`Formule de $P(A\cup B)$ pour des événements indépendants`, prompt: r`Si $A$ et $B$ sont deux événements indépendants, quelle formule donne $P(A\cup B)$ ?`, type: "qcm", options: [r`$P(A)+P(B)$`, r`$P(A)+P(B)+P(A)P(B)$`, r`$P(A)P(B)$`, r`$P(A)+P(B)-P(A)P(B)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Synthèse sur l'indépendance de deux événements`, prompt: r`Parmi les affirmations suivantes sur deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)=1$, alors $A$ est indépendant de tout événement $B$.`, r`$A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$.`, r`La définition de l'indépendance est symétrique en $A$ et $B$.`, r`Si $P(A\cap B)=0$, alors $A$ et $B$ sont indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p5-s1": [
    { title: r`Calculer $P_A(B)$ pour $P(A)=0,5$ et $P(A\cap B)=0,2$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,5$ et $P(A\cap B)=0,2$. Que vaut la probabilité conditionnelle $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Caractérisation de l'indépendance par $P_A(B)$`, prompt: r`Vrai ou faux : si $P(A)>0$, alors $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Reconnaître l'indépendance avec $P_A(B)=P(B)$`, prompt: r`On donne $P(A)=0,4$, $P(B)=0,3$ et $P_A(B)=0,3$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants car $P_A(B)=P(B)$.`, r`$A$ et $B$ ne sont pas indépendants car $P_A(B)\ne P(A)$.`, r`$A$ et $B$ sont incompatibles.`, r`$P(A\cap B)=0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $P_A(B)$ pour $P(A)=0,25$ et $P(A\cap B)=0,1$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,25$ et $P(A\cap B)=0,1$. Que vaut $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Formule de la probabilité conditionnelle $P_A(B)$`, prompt: r`Lorsque $P(A)>0$, quelle formule donne la probabilité conditionnelle $P_A(B)$ ?`, type: "qcm", options: [r`$P_A(B)=\frac{P(A\cap B)}{P(B)}$`, r`$P_A(B)=\frac{P(A\cap B)}{P(A)}$`, r`$P_A(B)=\frac{P(A)}{P(A\cap B)}$`, r`$P_A(B)=\frac{P(B)}{P(A)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Retrouver $P(A\cap B)$ avec $P_A(B)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,8$, $P(B)=0,25$ et $P_A(B)=0,25$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Tester l'indépendance avec $P_A(B)=0,7$`, prompt: r`Vrai ou faux : si $P(A)=0,5$, $P(B)=0,6$ et $P_A(B)=0,7$, alors $A$ et $B$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Calculer $P_B(A)$ pour $P(A)=0,4$, $P(B)=0,5$ et $P(A\cap B)=0,1$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,4$, $P(B)=0,5$ et $P(A\cap B)=0,1$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Situations d'indépendance vues par les probabilités conditionnelles`, prompt: r`Parmi les situations suivantes, lesquelles traduisent l'indépendance de $A$ et $B$ ?`, type: "multi", options: [r`$P(A)=0,5$, $P(B)=0,4$ et $P_A(B)=0,4$`, r`$P(B)=0,25$, $P(A)=0,6$ et $P_B(A)=0,6$`, r`$P(A)=0,8$, $P(B)=0,3$ et $P_A(B)=0,24$`, r`$P(A)=0,2$, $P(B)=0,7$ et $P_B(A)=0,2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Indépendance et égalité $P_B(A)=P(A)$`, prompt: r`On donne $P(B)=0,5$, $P(A)=0,3$ et $P_B(A)=0,3$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ ne sont pas indépendants car $P_B(A)\ne P(A)$.`, r`$P(A\cap B)=0,15$ et $P(A)P(B)=0,15$, donc $A$ et $B$ ne sont pas indépendants.`, r`$A$ et $B$ sont indépendants car $P_B(A)=P(A)=0,3$.`, r`$P_B(A)=0$ donc $A$ et $B$ sont indépendants.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $P(A\cap B)$ à partir de $P_A(B)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,6$ et $P_A(B)=0,25$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 3 },
    { title: r`Interprétation de $P_A(B)=P(B)$`, prompt: r`Vrai ou faux : si $P(A)>0$ et $P_A(B)=P(B)$, alors la réalisation de $A$ modifie la probabilité de $B$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Comparer $P_A(B)$ et $P(B)$`, prompt: r`On donne $P(A)=0,4$, $P(B)=0,7$ et $P(A\cap B)=0,28$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$P_A(B)=0,4$ et $A$, $B$ sont indépendants.`, r`$P_A(B)=0,28$ et $A$, $B$ sont indépendants.`, r`$P_A(B)=0,7$ et $A$, $B$ ne sont pas indépendants.`, r`$P_A(B)=0,7$ et $A$, $B$ sont indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de la caractérisation par les probabilités conditionnelles`, prompt: r`Parmi les affirmations suivantes sur la caractérisation de l'indépendance, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.`, r`Si $P(B)>0$, $A$ et $B$ sont indépendants si et seulement si $P_B(A)=P(A)$.`, r`Si $P(A)>0$ et $P_A(B)=P(B)$, savoir que $A$ est réalisé ne change pas la probabilité de $B$.`, r`Si $P(A)=0$, la probabilité conditionnelle $P_A(B)$ est toujours définie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $P(A\cap B)$ avec $P_B(A)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(B)=0,4$ et $P_B(A)=0,5$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Retrouver $P(A)$ avec l'égalité $P_B(A)=P(A)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(B)=0,6$, $P(A\cap B)=0,18$ et $P_B(A)=P(A)$. Que vaut $P(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Passer de l'égalité $P(A\cap B)=P(A)P(B)$ à $P_A(B)$`, prompt: r`Vrai ou faux : si $P(A)>0$ et $P(A\cap B)=P(A)P(B)$, alors $P_A(B)=P(B)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Calculer $P(A\cup B)$ à partir de $P_A(B)$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,4$, $P(B)=0,25$ et $P_A(B)=0,3$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.53 }, difficulty: 4 },
    { title: r`Traduction de « savoir que $A$ est réalisé ne change pas $P(B)$ »`, prompt: r`Lorsque $P(A)>0$, quelle égalité exprime que savoir que $A$ est réalisé ne change pas la probabilité de $B$ ?`, type: "qcm", options: [r`$P_A(B)=P(A)$`, r`$P_A(B)=0$`, r`$P_A(B)=1$`, r`$P_A(B)=P(B)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Synthèse sur la caractérisation de l'indépendance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.`, r`Si $P(A)>0$, $P_A(B)=\frac{P(A\cap B)}{P(A)}$.`, r`Si $P(B)>0$, $A$ et $B$ sont indépendants si et seulement si $P_B(A)=P(A)$.`, r`La probabilité conditionnelle $P_A(B)$ est définie même lorsque $P(A)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p5-s2": [
    { title: r`Calculer $P(A\cap\overline{B})$ pour $P(A)=0,6$ et $P(B)=0,3$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,6$ et $P(B)=0,3$. Que vaut $P(A\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 1 },
    { title: r`Indépendance de $A$ et $\overline{B}$`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Calculer $P(\overline{A}\cap\overline{B})$ pour $P(A)=0,5$ et $P(B)=0,4$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,5$ et $P(B)=0,4$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "qcm", options: [r`$0,2$`, r`$0,3$`, r`$0,5$`, r`$0,8$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $P(\overline{A}\cap B)$ pour $P(A)=0,8$ et $P(B)=0,25$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,8$ et $P(B)=0,25$. Que vaut $P(\overline{A}\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 1 },
    { title: r`Paire d'événements non nécessairement indépendante`, prompt: r`Si $A$ et $B$ sont deux événements indépendants, laquelle des paires suivantes n'est pas nécessairement formée d'événements indépendants ?`, type: "qcm", options: [r`$A$ et $\overline{B}$`, r`$\overline{A}$ et $B$`, r`$\overline{A}$ et $\overline{B}$`, r`$A$ et $A\cap B$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Calculer $P(\overline{A}\cap\overline{B})$ pour $P(A)=0,7$ et $P(B)=0,2$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,7$ et $P(B)=0,2$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 2 },
    { title: r`Indépendance de $\overline{A}$ et $\overline{B}$`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Calculer $P(A\cup\overline{B})$ pour $P(A)=0,4$ et $P(B)=0,5$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,4$ et $P(B)=0,5$. Que vaut $P(A\cup\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Propriétés des complémentaires pour $P(A)=0,6$ et $P(B)=0,2$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,6$ et $P(B)=0,2$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(\overline{A})=0,4$`, r`$P(\overline{B})=0,8$`, r`$P(A\cap\overline{B})=0,48$`, r`$P(\overline{A}\cap B)=0,32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer $P(\overline{A}\cap\overline{B})$ pour $P(A)=0,3$ et $P(B)=0,6$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,3$ et $P(B)=0,6$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "qcm", options: [r`$0,18$`, r`$0,42$`, r`$0,28$`, r`$0,12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $P(\overline{A}\cap\overline{B})$ pour $P(A)=0,9$ et $P(B)=0,8$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,9$ et $P(B)=0,8$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.02 }, difficulty: 3 },
    { title: r`Formule de $P(\overline{A}\cap B)$ pour des événements indépendants`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants, alors $P(\overline{A}\cap B)=P(B)-P(A)P(B)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Calculer $P(\overline{A}\cup\overline{B})$ pour $P(A)=0,2$ et $P(B)=0,5$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,2$ et $P(B)=0,5$. Que vaut $P(\overline{A}\cup\overline{B})$ ?`, type: "qcm", options: [r`$0,9$`, r`$0,1$`, r`$0,4$`, r`$0,6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalités vraies pour des événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap\overline{B})=P(A)P(\overline{B})$`, r`$P(\overline{A}\cap B)=P(\overline{A})P(B)$`, r`$P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})$`, r`$P(\overline{A}\cap\overline{B})=P(A)P(B)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $P(\overline{A}\cap\overline{B})$ pour $P(A)=0,4$ et $P(B)=0,3$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,4$ et $P(B)=0,3$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 3 },
    { title: r`Calculer $P(\overline{A}\cap B)$ pour $P(A)=0,65$ et $P(B)=0,4$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,65$ et $P(B)=0,4$. Que vaut $P(\overline{A}\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.14 }, difficulty: 4 },
    { title: r`Non-indépendance et passage aux complémentaires`, prompt: r`Vrai ou faux : si $A$ et $B$ ne sont pas indépendants, alors $\overline{A}$ et $\overline{B}$ ne sont pas indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Calculer $P(\overline{A}\cup\overline{B})$ pour $P(A)=0,3$ et $P(B)=0,8$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,3$ et $P(B)=0,8$. Que vaut $P(\overline{A}\cup\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.76 }, difficulty: 4 },
    { title: r`Indépendance des complémentaires`, prompt: r`Soient $A$ et $B$ deux événements indépendants. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$\overline{A}$ et $\overline{B}$ sont indépendants.`, r`$A$ et $\overline{B}$ ne sont pas indépendants.`, r`$\overline{A}$ et $B$ ne sont pas indépendants.`, r`$\overline{A}$ et $\overline{B}$ ne sont pas indépendants.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la stabilité par complémentaire`, prompt: r`Parmi les affirmations suivantes sur deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.`, r`On démontre $P(A\cap\overline{B})=P(A)P(\overline{B})$ en écrivant $P(A\cap\overline{B})=P(A)-P(A\cap B)$.`, r`Si $\overline{A}$ et $\overline{B}$ sont indépendants, alors $A$ et $B$ ne sont pas indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p5-s3": [
    { title: r`Produit $P(C)\times P(R)$ pour un cœur et une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». On a $P(C)=\frac14$ et $P(R)=\frac12$. Que vaut $P(C)\times P(R)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Indépendance d'un cœur et d'une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Vrai ou faux : $C$ et $R$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Calculer $P(C\cap R)$ pour un cœur et une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, $C$ est l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Que vaut $P(C\cap R)$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac18$`, r`$\frac12$`, r`$\frac{1}{26}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité d'être un cœur ET rouge`, prompt: r`Dans un jeu de $52$ cartes, on tire une carte au hasard. On note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Que vaut $P(C\cap R)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Interpréter $P(C\cap R)\ne P(C)P(R)$`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». On constate que $P(C\cap R)\ne P(C)P(R)$. Qu'est-ce que cela signifie ?`, type: "qcm", options: [r`$C$ et $R$ sont indépendants.`, r`$C$ et $R$ sont incompatibles.`, r`$C$ et $R$ ne sont pas indépendants.`, r`$P(C\cap R)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $P_R(C)$ pour un cœur et une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Sachant que la carte est rouge, quelle est la probabilité qu'elle soit un cœur, c'est-à-dire $P_R(C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Vérifier l'égalité d'indépendance pour $C$ et $R$`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Vrai ou faux : $P(C\cap R)=P(C)P(R)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Calculer $P(C\cup R)$ pour un cœur et une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Que vaut $P(C\cup R)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Paires d'événements dépendants dans un jeu de cartes`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ « la carte est un cœur », $R$ « la carte est rouge », $N$ « la carte est noire », $D$ « la carte est un carreau » et $F$ « la carte est une figure » (il y a $12$ figures). Parmi les paires suivantes, lesquelles sont dépendantes ?`, type: "multi", options: [r`$C$ et $R$`, r`$C$ et $N$`, r`Un événement $H$ « la carte est un cœur » et $F$`, r`$R$ et $D$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Effet d'une carte rouge sur la probabilité d'un cœur`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». On sait que $P_R(C)=\frac12$ et $P(C)=\frac14$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$P_R(C)=P(C)$, donc $C$ et $R$ sont indépendants.`, r`$P_R(C)=2P(C)$, donc savoir que la carte est rouge double la probabilité qu'elle soit un cœur.`, r`$P_R(C)=\frac12P(C)$, donc la carte rouge diminue la probabilité d'être un cœur.`, r`$P_R(C)=0$, donc $C$ et $R$ sont incompatibles.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'être rouge sans être un cœur`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Que vaut $P(R\cap\overline{C})$, probabilité que la carte soit rouge et ne soit pas un cœur ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Comparer $P_R(C)$ et $P(C)$ pour un cœur rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Vrai ou faux : $P_R(C)=2P(C)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Calculer $P_C(R)$ pour un cœur et une carte rouge`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Sachant que la carte est un cœur, quelle est la probabilité qu'elle soit rouge, c'est-à-dire $P_C(R)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Propriétés du contre-exemple des cartes rouges`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $R$ l'événement « la carte est rouge ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(C\cap R)=P(C)=\frac14$`, r`$P(C)P(R)=\frac18$`, r`$P(C\cap R)\ne P(C)P(R)$`, r`$C$ et $R$ sont indépendants`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paire indépendante dans un jeu de cartes`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ « la carte est un cœur », $R$ « la carte est rouge », $N$ « la carte est noire », $D$ « la carte est un carreau » et $K$ « la carte est un roi ». Laquelle des paires suivantes est indépendante ?`, type: "qcm", options: [r`$C$ et $R$ sont indépendants.`, r`$C$ et $N$ sont indépendants.`, r`$R$ et $D$ sont indépendants.`, r`$R$ et $K$ sont indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de rois rouges dans un jeu de $52$ cartes`, prompt: r`Dans un jeu de $52$ cartes, on note $R$ l'événement « la carte est rouge » et $K$ l'événement « la carte est un roi ». Combien de cartes réalisent à la fois $R$ et $K$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Indépendance de la couleur et de la valeur roi`, prompt: r`Dans un jeu de $52$ cartes, on note $R$ l'événement « la carte est rouge » et $K$ l'événement « la carte est un roi ». Vrai ou faux : $R$ et $K$ sont indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Nombre de figures qui sont des cœurs`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ l'événement « la carte est un cœur » et $F$ l'événement « la carte est une figure ». Combien de cartes réalisent à la fois $C$ et $F$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Indépendance de la couleur rouge et de la valeur roi`, prompt: r`Dans un jeu de $52$ cartes, on note $R$ l'événement « la carte est rouge » et $K$ l'événement « la carte est un roi ». Quelle affirmation est correcte ?`, type: "qcm", options: [r`$R$ et $K$ sont dépendants car $P(R\cap K)=\frac{1}{26}$.`, r`$R$ et $K$ sont indépendants car $P(R\cap K)=P(R)P(K)=\frac{1}{26}$.`, r`$R$ et $K$ sont incompatibles.`, r`$P(R\cap K)=\frac12$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les événements dépendants et indépendants`, prompt: r`Dans un jeu de $52$ cartes, on note $C$ « la carte est un cœur », $R$ « la carte est rouge » et $K$ « la carte est un roi ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$C$ et $R$ ne sont pas indépendants car $P(C\cap R)\ne P(C)P(R)$.`, r`$P_R(C)=\frac12=2P(C)$ : savoir que la carte est rouge double la probabilité qu'elle soit un cœur.`, r`$R$ et $K$ sont indépendants car $P(R\cap K)=P(R)P(K)$.`, r`Si $C$ et $R$ sont dépendants, alors $C\cap R=\varnothing$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p5-s4": [
    { title: r`Probabilité de l'intersection pour $A=\{1\}$ et $B=\{2\}$`, prompt: r`On lance un dé équilibré à six faces. On note $A=\{1\}$ l'événement « obtenir $1$ » et $B=\{2\}$ l'événement « obtenir $2$ ». Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Incompatibilité et indépendance avec des probabilités non nulles`, prompt: r`Vrai ou faux : deux événements $A$ et $B$ incompatibles tels que $P(A)>0$ et $P(B)>0$ ne sont jamais indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Nature des événements $A=\{1\}$ et $B=\{2\}$ au dé`, prompt: r`On lance un dé équilibré. On note $A=\{1\}$ et $B=\{2\}$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ sont incompatibles et indépendants.`, r`$A$ et $B$ sont incompatibles et ne sont pas indépendants.`, r`$A$ et $B$ sont compatibles et indépendants.`, r`$A$ et $B$ sont compatibles et ne sont pas indépendants.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Issues réalisant $E\cap F$ avec $E=\{2;4;6\}$ et $F=\{3;6\}$`, prompt: r`On lance un dé équilibré. On note $E=\{2;4;6\}$ l'événement « obtenir un nombre pair » et $F=\{3;6\}$ l'événement « obtenir un multiple de $3$ ». Combien d'issues réalisent l'événement $E\cap F$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Caractérisation de deux événements incompatibles`, prompt: r`Deux événements $A$ et $B$ sont incompatibles lorsqu'ils ne peuvent pas se réaliser en même temps. Laquelle des égalités suivantes caractérise l'incompatibilité de $A$ et $B$ ?`, type: "qcm", options: [r`$P(A\cap B)=P(A)P(B)$`, r`$P(A\cup B)=0$`, r`$P(A\cap B)=0$`, r`$P(A)+P(B)=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit $P(E)\times P(F)$ pour le pair et le multiple de $3$`, prompt: r`On lance un dé équilibré. On note $E=\{2;4;6\}$ l'événement « obtenir un nombre pair » et $F=\{3;6\}$ l'événement « obtenir un multiple de $3$ ». Que vaut $P(E)\times P(F)$ ? Donner l'arrondi à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 0.1667 }, difficulty: 2 },
    { title: r`Compatibilité et indépendance du pair et du multiple de $3$`, prompt: r`On lance un dé équilibré. On note $E=\{2;4;6\}$ et $F=\{3;6\}$. Vrai ou faux : $E$ et $F$ sont compatibles et indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Calculer $P(A\cup B)$ pour des événements incompatibles`, prompt: r`Soient $A$ et $B$ deux événements incompatibles tels que $P(A)=0,3$ et $P(B)=0,5$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Reconnaître des événements incompatibles au dé`, prompt: r`On lance un dé équilibré. Parmi les paires d'événements suivantes, lesquelles sont incompatibles ?`, type: "multi", options: [r`$A=\{1\}$ et $B=\{2\}$`, r`$E=\{2;4;6\}$ et $F=\{3;6\}$`, r`$A=\{1;2\}$ et $B=\{3;4\}$`, r`$E=\{2;4;6\}$ et $G=\{1;3;5\}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calculer $P(A\cup B)$ avec $P(A)=0,4$ et $P(B)=0,6$`, prompt: r`Soient $A$ et $B$ deux événements incompatibles tels que $P(A)=0,4$ et $P(B)=0,6$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$1$`, r`$0,24$`, r`$0,76$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité de l'intersection quand $P(A)=0$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0$ et $P(B)=0,7$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Événement impossible et indépendance`, prompt: r`Vrai ou faux : si $P(A)=0$, alors $A$ est indépendant de tout événement $B$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Probabilité de l'intersection quand $P(A)=1$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=1$ et $P(B)=0,4$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Propriétés liant incompatibilité et indépendance`, prompt: r`Parmi les affirmations suivantes sur l'incompatibilité et l'indépendance de deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors ils ne sont pas indépendants.`, r`Si $A$ et $B$ sont indépendants avec $P(A)>0$ et $P(B)>0$, alors ils sont compatibles.`, r`Si $P(A)=0$, alors $A$ est indépendant de tout événement $B$.`, r`Tous les événements incompatibles sont dépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tester compatibilité et indépendance pour $P(A)=0,5$ et $P(B)=0,2$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,5$, $P(B)=0,2$ et $P(A\cap B)=0,1$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$A$ et $B$ sont incompatibles car $P(A\cap B)\ne 0$.`, r`$A$ et $B$ sont dépendants car $P(A\cap B)=P(A)P(B)$.`, r`$A$ et $B$ sont incompatibles car $P(A\cap B)=0,1$.`, r`$A$ et $B$ sont compatibles et indépendants car $P(A\cap B)=P(A)P(B)=0,1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver $P(A\cap B)$ avec $P(A\cup B)=0,7$`, prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0,3$, $P(B)=0,4$ et $P(A\cup B)=0,7$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Incompatibilité et non-indépendance avec $P(A)=0,4$ et $P(B)=0,3$`, prompt: r`Vrai ou faux : si $A$ et $B$ sont incompatibles avec $P(A)=0,4$ et $P(B)=0,3$, alors $P(A\cap B)=0$ et $A$ et $B$ ne sont pas indépendants.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Intersection d'événements indépendants de probabilités $0,5$ et $0,6$`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0,5$ et $P(B)=0,6$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Événement certain et indépendance`, prompt: r`Soit $A$ un événement tel que $P(A)=1$. Laquelle des affirmations suivantes est vraie pour tout événement $B$ ?`, type: "qcm", options: [r`$P(A\cap B)=0$ pour tout $B$.`, r`$A$ est indépendant de tout événement $B$ et $P(A\cap B)=P(B)$.`, r`$A$ n'est jamais indépendant de $B$ car $P(A)=1$.`, r`$P(A\cap B)=1$ pour tout $B$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur l'incompatibilité et l'indépendance`, prompt: r`Parmi les affirmations suivantes sur deux événements $A$ et $B$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)=0$, alors $A$ est indépendant de tout événement $B$.`, r`Si $P(A)=1$, alors $A$ est indépendant de tout événement $B$.`, r`Si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors ils ne sont pas indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p6-s0": [
    { title: r`Calculer $P_B(A)$`, prompt: r`On donne $P(A)=0{,}5$, $P(\overline{A})=0{,}5$, $P_A(B)=0{,}4$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{3}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Bayes avec des décimaux`, prompt: r`On donne $P(A)=0{,}6$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}25$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Rôle de la formule de Bayes`, prompt: r`La formule de Bayes permet-elle de calculer $P_B(A)$ à partir de $P_A(B)$, $P_{\overline{A}}(B)$, $P(A)$ et $P(\overline{A})$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Utiliser $P(A\cap B)$ et $P(B)$`, prompt: r`On donne $P(A\cap B)=0{,}12$ et $P(B)=0{,}3$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}12$`, r`$0{,}3$`, r`$0{,}4$`, r`$0{,}25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Probabilité totale de $B$`, prompt: r`On donne $P(A)=0{,}5$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Bayes avec trois valeurs`, prompt: r`On donne $P(A)=0{,}4$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}15$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\dfrac{20}{29}$`, r`$\dfrac{15}{29}$`, r`$\dfrac{4}{7}$`, r`$\dfrac{5}{7}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Bayes et pourcentage`, prompt: r`On donne $P(A)=0{,}4$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}1$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Calcul direct d'une conditionnelle inverse`, prompt: r`Si $P(A\cap B)=0{,}12$ et $P(B)=0{,}3$, a-t-on $P_B(A)=0{,}4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Ingrédients de la formule de Bayes`, prompt: r`Pour $P(A)>0$, $P(\overline{A})>0$ et $P(B)>0$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_B(A)=\dfrac{P(A\cap B)}{P(B)}$`, r`$P(A\cap B)=P(A)P_A(B)$`, r`$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$`, r`$P_B(A)=P_A(B)$ pour tous événements $A$ et $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Un calcul de Bayes de plus`, prompt: r`On donne $P(A)=0{,}25$, $P_A(B)=0{,}8$ et $P_{\overline{A}}(B)=0{,}4$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Bayes avec $P(A)=0{,}6$`, prompt: r`On donne $P(A)=0{,}6$, $P_A(B)=0{,}3$ et $P_{\overline{A}}(B)=0{,}7$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\dfrac{9}{20}$`, r`$\dfrac{10}{23}$`, r`$\dfrac{7}{23}$`, r`$\dfrac{9}{23}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer une probabilité inverse`, prompt: r`On donne $P(A)=0{,}4$, $P_A(B)=0{,}35$ et $P_{\overline{A}}(B)=0{,}1$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 3 },
    { title: r`Reconnaître le numérateur`, prompt: r`Dans la formule de Bayes, le numérateur $P(A)P_A(B)$ est-il égal à $P(A\cap B)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Hypothèses de la formule de Bayes`, prompt: r`Pour appliquer $P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}$, quelles conditions faut-il avoir ?`, type: "multi", options: [r`$P(A)>0$`, r`$P(\overline{A})>0$`, r`$P(B)>0$`, r`$P(A)=P(\overline{A})$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Bayes avec des probabilités égales`, prompt: r`On donne $P(A)=0{,}25$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Bayes avec $P(A)=0{,}1$`, prompt: r`On donne $P(A)=0{,}1$, $P_A(B)=0{,}9$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\dfrac{1}{9}$`, r`$\dfrac{2}{9}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{2}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Bayes avec $P(A)=0{,}25$`, prompt: r`On donne $P(A)=0{,}25$, $P_A(B)=0{,}9$ et $P_{\overline{A}}(B)=0{,}1$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Comparer $P_B(A)$ et $P_A(B)$`, prompt: r`La formule de Bayes donne-t-elle toujours $P_B(A)<P_A(B)$ lorsque $P(A)>0$ et $P(B)>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Interprétation d'un test`, prompt: r`On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_M(T)$ est la probabilité que le test soit positif sachant que la personne est malade.`, r`$P_T(M)$ est la probabilité que la personne soit malade sachant que le test est positif.`, r`$P_T(M)=P_M(T)$ pour tous $M$ et $T$.`, r`$P_T(M)$ dépend de la prévalence $P(M)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Test positif et maladie`, prompt: r`On donne $P(M)=0{,}3$, $P_M(T)=0{,}6$ et $P_{\overline{M}}(T)=0{,}1$. Que vaut $P_T(M)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.72 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p6-s1": [
    { title: r`Trois machines et pièce défectueuse`, prompt: r`Trois machines $M_1$, $M_2$ et $M_3$ produisent respectivement $40\,\%$, $35\,\%$ et $25\,\%$ des pièces. Leurs taux de défaut sont $0{,}01$, $0{,}02$ et $0{,}04$. Une pièce est défectueuse. Que vaut $P_D(M_1)$ ?`, type: "qcm", options: [r`$\dfrac{1}{3}$`, r`$\dfrac{4}{21}$`, r`$\dfrac{10}{21}$`, r`$\dfrac{5}{21}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité totale d'un défaut`, prompt: r`Trois machines $M_1$, $M_2$, $M_3$ ont pour probabilités $0{,}5$, $0{,}3$, $0{,}2$ et pour taux de défaut respectifs $0{,}02$, $0{,}03$, $0{,}05$. Que vaut $P(D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.029 }, difficulty: 1 },
    { title: r`Formule de Bayes pour une partition`, prompt: r`Si $A_1,\ldots,A_n$ est une partition avec $P(A_i)>0$ et $P(B)>0$, a-t-on $P_B(A_k)=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cause la plus probable`, prompt: r`On a $P(A_1)=0{,}5$, $P(A_2)=0{,}3$, $P(A_3)=0{,}2$ et $P_{A_1}(B)=0{,}2$, $P_{A_2}(B)=0{,}1$, $P_{A_3}(B)=0{,}1$. Que vaut $P_B(A_1)$ ?`, type: "qcm", options: [r`$\dfrac{1}{3}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{3}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme de trois contributions`, prompt: r`On a $P(A_1)=0{,}2$, $P(A_2)=0{,}3$, $P(A_3)=0{,}5$ et $P_{A_1}(B)=0{,}1$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}4$. Que vaut $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.28 }, difficulty: 1 },
    { title: r`Bayes avec trois boîtes`, prompt: r`Trois boîtes $B_1$, $B_2$, $B_3$ sont choisies avec les probabilités $0{,}5$, $0{,}3$, $0{,}2$. On tire une boule rouge avec les probabilités conditionnelles $0{,}4$, $0{,}2$, $0{,}1$. Que vaut $P_R(B_1)$ ?`, type: "qcm", options: [r`$\dfrac{2}{7}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{3}{4}$`, r`$\dfrac{5}{7}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Postérieure avec trois causes`, prompt: r`On a $P(A_1)=0{,}25$, $P(A_2)=0{,}5$, $P(A_3)=0{,}25$ et $P_{A_1}(B)=0{,}8$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}4$. Que vaut $P_B(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Numérateur et dénominateur`, prompt: r`Dans $P_B(A_k)=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}$, le numérateur est-il le terme d'indice $k$ du dénominateur ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des postérieures`, prompt: r`Soit $A_1,A_2,A_3$ une partition avec $P(A_i)>0$ et $P(B)>0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_B(A_1)+P_B(A_2)+P_B(A_3)=1$`, r`Le dénominateur de $P_B(A_k)$ vaut $P(B)$.`, r`Pour tout $k$, $0\le P_B(A_k)\le 1$.`, r`$P_B(A_k)=P_{A_k}(B)$ pour tout $k$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Quatre fournisseurs`, prompt: r`Quatre fournisseurs $S_1$, $S_2$, $S_3$, $S_4$ ont des parts $0{,}1$, $0{,}2$, $0{,}3$, $0{,}4$ et des taux de défaut $0{,}05$, $0{,}04$, $0{,}02$, $0{,}01$. Que vaut la probabilité d'un défaut $P(D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.023 }, difficulty: 2 },
    { title: r`Bayes pour la cause $A_2$`, prompt: r`On a $P(A_1)=0{,}2$, $P(A_2)=0{,}5$, $P(A_3)=0{,}3$ et $P_{A_1}(B)=0{,}3$, $P_{A_2}(B)=0{,}4$, $P_{A_3}(B)=0{,}2$. Que vaut $P_B(A_2)$ ?`, type: "qcm", options: [r`$\dfrac{5}{8}$`, r`$\dfrac{3}{8}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{5}{16}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calculer $P_B(A_1)$`, prompt: r`On a $P(A_1)=0{,}5$, $P(A_2)=0{,}25$, $P(A_3)=0{,}25$ et $P_{A_1}(B)=0{,}2$, $P_{A_2}(B)=0{,}4$, $P_{A_3}(B)=0{,}8$. Que vaut $P_B(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Dénominateur et probabilité totale`, prompt: r`Pour une partition $A_1,\ldots,A_n$ et $P(B)>0$, le dénominateur de la formule de Bayes est-il égal à $P(B)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Conditions d'application`, prompt: r`Pour appliquer la formule de Bayes à une partition $A_1,\ldots,A_n$, quelles conditions faut-il respecter ?`, type: "multi", options: [r`Les événements $A_1,\ldots,A_n$ forment une partition de l'univers.`, r`$P(A_i)>0$ pour tout $i$.`, r`$P(B)>0$.`, r`$P(A_1)=\cdots=P(A_n)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Bayes avec quatre causes`, prompt: r`On a $P(A_1)=0{,}2$, $P(A_2)=0{,}3$, $P(A_3)=0{,}3$, $P(A_4)=0{,}2$ et $P_{A_1}(B)=0{,}5$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}1$, $P_{A_4}(B)=0{,}05$. Que vaut $P_B(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Bayes dans une boîte à quatre compartiments`, prompt: r`Quatre compartiments $B_1$, $B_2$, $B_3$, $B_4$ ont des probabilités $0{,}1$, $0{,}2$, $0{,}3$, $0{,}4$ et donnent un succès avec les probabilités $0{,}9$, $0{,}6$, $0{,}3$, $0{,}1$. Que vaut $P_S(B_2)$ ?`, type: "qcm", options: [r`$\dfrac{3}{17}$`, r`$\dfrac{6}{17}$`, r`$\dfrac{12}{17}$`, r`$\dfrac{8}{17}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Postérieure élevée`, prompt: r`On a $P(A_1)=0{,}5$, $P(A_2)=0{,}25$, $P(A_3)=0{,}25$ et $P_{A_1}(B)=0{,}6$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}2$. Que vaut $P_B(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Signification de $P_B(A_k)$`, prompt: r`Dans la formule de Bayes pour une partition, $P_B(A_k)$ est-elle la probabilité de la cause $A_k$ sachant que l'événement $B$ est réalisé ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Interprétation des termes`, prompt: r`Pour une partition $A_1,\ldots,A_n$ et un événement $B$ de probabilité non nulle, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_B(A_k)$ est la probabilité de la cause $A_k$ sachant $B$.`, r`Le dénominateur de la formule de Bayes est $P(B)$.`, r`Le numérateur $P(A_k)P_{A_k}(B)$ est égal à $P(A_k\cap B)$.`, r`La formule de Bayes exige que les événements $A_i$ soient indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cause majoritaire après observation`, prompt: r`On a $P(A_1)=0{,}4$, $P(A_2)=0{,}2$, $P(A_3)=0{,}4$ et $P_{A_1}(B)=0{,}1$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}8$. Que vaut $P_B(A_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p6-s2": [
    { title: r`Lire une probabilité sur l'arbre renversé`, prompt: r`Dans un arbre renversé, la branche allant de $D$ vers $M_1$ porte $\dfrac{10}{29}$. Que vaut $P_D(M_1)$ ?`, type: "qcm", options: [r`$0{,}02$`, r`$\dfrac{10}{29}$`, r`$\dfrac{29}{10}$`, r`$0{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux branches issues de $D$`, prompt: r`Un arbre renversé donne $P(D)=0{,}5$, puis les branches de $D$ vers $M_1$ et $M_2$ portent $0{,}3$ et $0{,}7$. Que vaut $P_D(M_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Probabilités portées par les branches`, prompt: r`Sur un arbre renversé, les branches partant de $D$ portent-elles les probabilités $P_D(M_k)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Produit le long d'une branche`, prompt: r`Sur un arbre renversé, on lit $P(D)=0{,}08$ et $P_D(A)=0{,}25$. Que vaut $P(A\cap D)$ ?`, type: "qcm", options: [r`$0{,}04$`, r`$0{,}5$`, r`$0{,}02$`, r`$0{,}48$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire la branche complémentaire`, prompt: r`Un arbre renversé donne $P(D)=0{,}3$, $P_D(A)=0{,}2$ et $P_D(\overline{A})=0{,}8$. Que vaut $P_D(\overline{A})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Somme de deux branches postérieures`, prompt: r`Avec $P(D)=0{,}029$ et les branches $P_D(M_1)=\dfrac{10}{29}$, $P_D(M_2)=\dfrac{9}{29}$, $P_D(M_3)=\dfrac{10}{29}$, que vaut $P_D(M_1)+P_D(M_2)$ ?`, type: "qcm", options: [r`$\dfrac{9}{29}$`, r`$\dfrac{10}{29}$`, r`$1$`, r`$\dfrac{19}{29}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer une intersection`, prompt: r`Sur un arbre renversé, on lit $P(B)=0{,}04$, $P_B(A)=0{,}35$ et $P_B(\overline{A})=0{,}65$. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.014 }, difficulty: 2 },
    { title: r`Lecture directe de $P_D(M_1)$`, prompt: r`Dans un arbre renversé, peut-on lire $P_D(M_1)$ directement sur la branche allant de $D$ vers $M_1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Structure de l'arbre renversé`, prompt: r`À propos d'un arbre renversé construit à partir d'une partition $A_1,\ldots,A_n$ et d'un événement $B$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le premier niveau comporte les branches $B$ et $\overline{B}$.`, r`Les branches allant de $B$ vers $A_k$ portent $P_B(A_k)$.`, r`Le produit $P(B)P_B(A_k)$ vaut $P(A_k\cap B)$.`, r`La branche reliant $B$ à $A_k$ porte $P_{A_k}(B)$ comme dans l'arbre initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intersection sur un arbre renversé`, prompt: r`Un arbre renversé donne $P(D)=0{,}06$, $P_D(M_1)=0{,}4$ et $P_D(M_2)=0{,}6$. Que vaut $P(M_1\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.024 }, difficulty: 2 },
    { title: r`Calculer $P(M_1\cap D)$`, prompt: r`Sur un arbre renversé, on lit $P(D)=0{,}025$, $P_D(M_1)=0{,}2$ et $P_D(M_2)=0{,}8$. Que vaut $P(M_1\cap D)$ ?`, type: "qcm", options: [r`$0{,}005$`, r`$0{,}025$`, r`$0{,}2$`, r`$0{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Produit des probabilités`, prompt: r`Un arbre renversé donne $P(B)=0{,}12$, $P_B(A_1)=0{,}25$ et $P_B(A_2)=0{,}75$. Que vaut $P(A_1\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.03 }, difficulty: 3 },
    { title: r`Ne pas confondre les deux sens`, prompt: r`Dans l'arbre initial, la branche de $M_1$ vers $D$ porte $P_{M_1}(D)$ ; dans l'arbre renversé, la branche de $D$ vers $M_1$ porte $P_D(M_1)$. Ces deux nombres sont-ils toujours égaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Construire l'arbre renversé`, prompt: r`Pour construire un arbre renversé à partir d'un arbre initial, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le premier niveau du nouvel arbre utilise $P(D)$ et $P(\overline{D})$.`, r`Les probabilités $P_D(M_k)$ se calculent par la formule de Bayes.`, r`On utilise les probabilités initiales $P(M_k)$ et $P_{M_k}(D)$.`, r`Il suffit d'échanger les étiquettes des branches en gardant les mêmes probabilités.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Trois branches postérieures`, prompt: r`Un arbre renversé donne $P(D)=0{,}08$, $P_D(M_1)=0{,}15$, $P_D(M_2)=0{,}35$ et $P_D(M_3)=0{,}5$. Que vaut $P(M_1\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.012 }, difficulty: 3 },
    { title: r`Reconnaître la postérieure de $M_3$`, prompt: r`Avec $P(M_1)=0{,}5$, $P(M_2)=0{,}3$, $P(M_3)=0{,}2$ et $P_{M_1}(D)=0{,}02$, $P_{M_2}(D)=0{,}03$, $P_{M_3}(D)=0{,}05$, la branche de $D$ vers $M_3$ sur l'arbre renversé porte :`, type: "qcm", options: [r`$P_{M_3}(D)=0{,}05$`, r`$P(M_3)=0{,}2$`, r`$P_D(M_3)=\dfrac{10}{29}$`, r`$P(D)=0{,}029$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intersection avec trois causes`, prompt: r`Un arbre renversé donne $P(D)=0{,}15$, $P_D(A_1)=0{,}2$, $P_D(A_2)=0{,}5$ et $P_D(A_3)=0{,}3$. Que vaut $P(A_2\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.075 }, difficulty: 4 },
    { title: r`Lire sans recalculer`, prompt: r`Si les probabilités portées par les branches d'un arbre renversé sont déjà connues, peut-on lire $P_D(M_1)$ directement sans appliquer à nouveau la formule de Bayes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Erreurs à éviter`, prompt: r`À propos de l'arbre renversé, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_D(M_1)$ et $P_{M_1}(D)$ sont en général différents.`, r`La somme des probabilités des branches issues de $D$ vaut $1$.`, r`$P(D)P_D(M_1)=P(M_1\cap D)$.`, r`Les branches issues de $\overline{D}$ portent $P_{M_i}(D)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Petite intersection`, prompt: r`Un arbre renversé donne $P(D)=0{,}04$, $P_D(M_1)=0{,}1$, $P_D(M_2)=0{,}25$ et $P_D(M_3)=0{,}65$. Que vaut $P(M_2\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.01 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p7-s0": [
    { title: r`Trois six de suite`, prompt: r`On lance $3$ fois un dé équilibré. Quelle est la probabilité d'obtenir un $6$ à chacun des trois lancers ?`, type: "qcm", options: [r`$\dfrac{1}{18}$`, r`$\dfrac{1}{216}$`, r`$\dfrac{1}{6}$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Pile puis Face`, prompt: r`On lance $2$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir Pile au premier lancer puis Face au second ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Indépendance de deux lancers`, prompt: r`Lors de lancers successifs d'un dé équilibré, la probabilité d'obtenir un $6$ au deuxième lancer dépend-elle du résultat du premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Tirage avec remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux fois avec remise. Quelle est la probabilité d'obtenir deux boules rouges ?`, type: "qcm", options: [r`$\dfrac{3}{10}$`, r`$\dfrac{9}{10}$`, r`$\dfrac{9}{25}$`, r`$\dfrac{3}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Deux nombres pairs`, prompt: r`On lance $2$ fois un dé équilibré. Quelle est la probabilité d'obtenir un nombre pair aux deux lancers ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Blanc puis noir avec remise`, prompt: r`Une urne contient $4$ boules blanches et $6$ boules noires. On tire deux fois avec remise. Quelle est la probabilité de tirer blanc puis noir ?`, type: "qcm", options: [r`$\dfrac{6}{25}$`, r`$\dfrac{3}{25}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{6}{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Trois lancers d'une pièce truquée`, prompt: r`Une pièce donne Pile avec la probabilité $p=0{,}7$. On la lance $3$ fois. Quelle est la probabilité d'obtenir Pile, Pile puis Face dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.147 }, difficulty: 2 },
    { title: r`Tirages sans remise`, prompt: r`Dans une urne contenant $5$ boules, la probabilité de tirer une boule rouge au deuxième tirage sans remise reste-t-elle toujours égale à celle du premier tirage ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître une répétition indépendante`, prompt: r`Lesquelles de ces situations correspondent à la répétition d'une même expérience de façon identique et indépendante ?`, type: "multi", options: [r`Lancer $4$ fois un dé équilibré.`, r`Tirer $3$ boules avec remise dans une urne.`, r`Tirer $3$ boules sans remise dans une urne.`, r`Prélever $3$ pièces dans une production très importante, assimilable à un tirage avec remise.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Produit de probabilités`, prompt: r`On donne $P(A)=0{,}4$, $P(B)=0{,}5$ et les événements $A$ et $B$ sont indépendants. Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Indépendance et intersection`, prompt: r`On donne $P(A)=0{,}3$, $P(B)=0{,}6$ et $A$ et $B$ sont indépendants. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}09$`, r`$0{,}5$`, r`$0{,}9$`, r`$0{,}18$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Trois expériences identiques`, prompt: r`On répète $3$ fois de façon indépendante une expérience dont un événement $A$ a pour probabilité $0{,}2$. Quelle est la probabilité que $A$ se produise aux trois expériences ?`, type: "numeric", answer: { type: "numeric", value: 0.008 }, difficulty: 3 },
    { title: r`Critère d'indépendance`, prompt: r`Si $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$, les événements $A$ et $B$ sont-ils indépendants ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Caractérisations de l'indépendance`, prompt: r`Pour $P(A)>0$ et $P(B)>0$, lesquelles de ces égalités caractérisent l'indépendance de $A$ et $B$ ?`, type: "multi", options: [r`$P(A\cap B)=P(A)P(B)$`, r`$P_B(A)=P(A)$`, r`$P_A(B)=P(B)$`, r`$P(A\cap B)=P(A)+P(B)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Issue précise de quatre lancers`, prompt: r`On lance $4$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir la suite Pile, Pile, Face, Pile ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Produit de deux probabilités`, prompt: r`On donne $P(A)=0{,}2$, $P(B)=0{,}8$ et $A$ et $B$ sont indépendants. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$1$`, r`$0{,}8$`, r`$0{,}4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Rouge puis deux bleues avec remise`, prompt: r`Une urne contient $2$ boules rouges et $8$ boules bleues. On tire $3$ fois avec remise. Quelle est la probabilité d'obtenir Rouge, Bleu puis Bleu dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.128 }, difficulty: 4 },
    { title: r`Indépendance et probabilité conditionnelle`, prompt: r`Si $A$ et $B$ sont indépendants avec $P(A)>0$ et $P(B)>0$, a-t-on $P_B(A)=P(A)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de l'indépendance`, prompt: r`Soit $A$ et $B$ deux événements d'un univers probabilisé. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$.`, r`Si $P(A)=0$ ou $P(B)=0$, alors $A$ et $B$ sont indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$.`, r`Si $A$ et $B$ sont indépendants, alors $A$ et $B$ sont incompatibles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Suite succès, échec, succès`, prompt: r`On répète $3$ fois une expérience indépendante dont le succès a pour probabilité $0{,}3$. Quelle est la probabilité d'obtenir succès, échec puis succès dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.063 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p7-s1": [
    { title: r`Issue précise avec deux succès`, prompt: r`On répète $4$ fois une expérience indépendante dont le succès $A$ a pour probabilité $p=\dfrac{1}{3}$. Quelle est la probabilité de l'issue précise $A,A,\overline{A},\overline{A}$ ?`, type: "qcm", options: [r`$\dfrac{8}{81}$`, r`$\dfrac{4}{81}$`, r`$\dfrac{1}{9}$`, r`$\dfrac{4}{9}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Un succès puis deux échecs`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}6$. Quelle est la probabilité de l'issue précise $A,\overline{A},\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.096 }, difficulty: 1 },
    { title: r`Formule d'une issue précise`, prompt: r`Pour une issue précise comportant $k$ succès et $n-k$ échecs, la probabilité est-elle $p^k(1-p)^{n-k}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Trois lancers équilibrés`, prompt: r`On lance $3$ fois une pièce équilibrée. Quelle est la probabilité de l'issue précise Pile, Pile, Face ?`, type: "qcm", options: [r`$\dfrac{1}{8}$`, r`$\dfrac{3}{8}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deux succès consécutifs`, prompt: r`On répète $2$ fois une expérience indépendante avec $p=\dfrac{1}{4}$. Quelle est la probabilité de l'issue précise $A,A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 1 },
    { title: r`Ordre alterné`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=\dfrac{2}{3}$. Quelle est la probabilité de l'issue précise $A,\overline{A},A,\overline{A}$ ?`, type: "qcm", options: [r`$\dfrac{8}{81}$`, r`$\dfrac{4}{27}$`, r`$\dfrac{4}{81}$`, r`$\dfrac{16}{81}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deux succès et deux échecs`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}3$. Quelle est la probabilité de l'issue précise $A,A,\overline{A},\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0441 }, difficulty: 2 },
    { title: r`Deux ordres différents`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}4$. Les issues précises $A,A,\overline{A}$ et $\overline{A},A,A$ ont-elles la même probabilité ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une issue précise`, prompt: r`Pour une issue précise comportant $k$ succès et $n-k$ échecs, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Sa probabilité vaut $p^k(1-p)^{n-k}$.`, r`Sa probabilité dépend de l'ordre des succès et des échecs.`, r`Sa probabilité est le produit de $k$ facteurs égaux à $p$ et de $n-k$ facteurs égaux à $1-p$.`, r`Si $p=0{,}5$ et $n=4$, toute issue précise comportant $2$ succès a pour probabilité $\dfrac{1}{16}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Issue précise $A,A,\overline{A}$`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}2$. Quelle est la probabilité de l'issue précise $A,A,\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.032 }, difficulty: 2 },
    { title: r`Deux succès sur trois avec $p=\dfrac{1}{5}$`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=\dfrac{1}{5}$. Quelle est la probabilité de l'issue précise $A,A,\overline{A}$ ?`, type: "qcm", options: [r`$\dfrac{12}{125}$`, r`$\dfrac{1}{25}$`, r`$\dfrac{4}{5}$`, r`$\dfrac{4}{125}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite $A,\overline{A},A$`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}8$. Quelle est la probabilité de l'issue précise $A,\overline{A},A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.128 }, difficulty: 3 },
    { title: r`Issue précise avec $p=0{,}5$`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=0{,}5$. La probabilité d'une issue précise comportant $2$ succès vaut-elle $\dfrac{1}{32}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Comprendre $p^k(1-p)^{n-k}$`, prompt: r`À propos de la probabilité d'une issue précise $p^k(1-p)^{n-k}$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $0<p<1$, cette probabilité est strictement positive.`, r`Cette probabilité dépend de $k$ mais pas de l'ordre des succès et des échecs.`, r`Si $p=\dfrac{1}{2}$, toute issue précise de longueur $n$ a pour probabilité $\left(\dfrac{1}{2}\right)^n$.`, r`Il faut multiplier par $\binom{n}{k}$ pour obtenir la probabilité d'une issue précise.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Échec, succès, échec`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}7$. Quelle est la probabilité de l'issue précise $\overline{A},A,\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.063 }, difficulty: 3 },
    { title: r`Suite $A,\overline{A},A$ avec $p=\dfrac{2}{5}$`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=\dfrac{2}{5}$. Quelle est la probabilité de l'issue précise $A,\overline{A},A$ ?`, type: "qcm", options: [r`$\dfrac{18}{125}$`, r`$\dfrac{12}{125}$`, r`$\dfrac{36}{125}$`, r`$\dfrac{6}{125}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Trois succès et un échec`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}9$. Quelle est la probabilité de l'issue précise $A,A,\overline{A},A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0729 }, difficulty: 4 },
    { title: r`Vérifier une probabilité`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}2$. La probabilité de l'issue précise $A,\overline{A},\overline{A}$ est-elle égale à $0{,}032$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Comparer issue précise et exactement $k$ succès`, prompt: r`On répète $n$ fois une expérience indépendante avec $p$ pour probabilité de succès. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Une issue précise comportant $k$ succès a pour probabilité $p^k(1-p)^{n-k}$.`, r`L'issue précise comportant $0$ succès a pour probabilité $(1-p)^n$.`, r`L'issue précise comportant $n$ succès a pour probabilité $p^n$.`, r`La probabilité d'une issue précise comportant $k$ succès est $\binom{n}{k}p^k(1-p)^{n-k}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cinq répétitions, trois succès`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=0{,}4$. Quelle est la probabilité de l'issue précise $A,A,A,\overline{A},\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.02304 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p7-s2": [
    { title: r`Exactement deux Piles sur quatre`, prompt: r`On lance $4$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement $2$ Piles ?`, type: "qcm", options: [r`$\dfrac{1}{16}$`, r`$\dfrac{3}{8}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux succès sur trois`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}5$. Quelle est la probabilité d'obtenir exactement $2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Formule de la loi binomiale`, prompt: r`La probabilité d'obtenir exactement $k$ fois $A$ en $n$ répétitions indépendantes de probabilité $p$ est-elle $\binom nk p^k(1-p)^{n-k}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Un succès sur trois tirages`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}2$. Quelle est la probabilité d'obtenir exactement $1$ succès ?`, type: "qcm", options: [r`$0{,}128$`, r`$0{,}032$`, r`$0{,}096$`, r`$0{,}384$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Un succès sur deux`, prompt: r`On répète $2$ fois une expérience indépendante avec $p=0{,}3$. Quelle est la probabilité d'obtenir exactement $1$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.42 }, difficulty: 1 },
    { title: r`Deux Piles sur cinq`, prompt: r`On lance $5$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement $2$ Piles ?`, type: "qcm", options: [r`$\dfrac{1}{32}$`, r`$\dfrac{5}{32}$`, r`$\dfrac{5}{16}$`, r`$\dfrac{3}{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Trois succès sur quatre`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}5$. Quelle est la probabilité d'obtenir exactement $3$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Coefficient binomial`, prompt: r`Si $n=4$ et $k=2$, a-t-on $\binom42=6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs de coefficients binomiaux`, prompt: r`Lesquelles de ces égalités sont correctes ?`, type: "multi", options: [r`$\binom42=6$`, r`$\binom52=10$`, r`$\binom33=1$`, r`$\binom43=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Un succès sur trois avec $p=0{,}4$`, prompt: r`On répète $3$ fois une expérience indépendante avec $p=0{,}4$. Quelle est la probabilité d'obtenir exactement $1$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.432 }, difficulty: 2 },
    { title: r`Deux succès sur cinq avec $p=\dfrac{1}{3}$`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=\dfrac{1}{3}$. Quelle est la probabilité d'obtenir exactement $2$ succès ?`, type: "qcm", options: [r`$\dfrac{40}{243}$`, r`$\dfrac{80}{81}$`, r`$\dfrac{10}{243}$`, r`$\dfrac{80}{243}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux succès sur quatre avec $p=0{,}3$`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}3$. Quelle est la probabilité d'obtenir exactement $2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.2646 }, difficulty: 3 },
    { title: r`Calcul de $\binom52$`, prompt: r`Pour $n=5$ et $k=2$, le coefficient binomial $\binom52$ vaut-il $10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Décomposition de la formule`, prompt: r`Pour une expérience répétée $n$ fois de façon indépendante avec $p$ pour probabilité de succès, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Les événements « $k$ succès aux positions choisies » sont incompatibles deux à deux.`, r`Il y a $\binom nk$ positions possibles pour les $k$ succès.`, r`La probabilité d'une issue précise avec $k$ succès est $p^k(1-p)^{n-k}$.`, r`La formule $\binom nk p^k(1-p)^{n-k}$ donne la probabilité d'une seule issue précise.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Deux succès sur quatre avec $p=0{,}8$`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}8$. Quelle est la probabilité d'obtenir exactement $2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.1536 }, difficulty: 3 },
    { title: r`Deux Piles sur six`, prompt: r`On lance $6$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement $2$ Piles ?`, type: "qcm", options: [r`$\dfrac{15}{64}$`, r`$\dfrac{15}{32}$`, r`$\dfrac{5}{16}$`, r`$\dfrac{3}{32}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trois succès sur cinq avec $p=0{,}2$`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=0{,}2$. Quelle est la probabilité d'obtenir exactement $3$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.0512 }, difficulty: 4 },
    { title: r`Trois succès sur cinq avec $p=0{,}5$`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=0{,}5$. La probabilité d'obtenir exactement $3$ succès vaut-elle $\dfrac{5}{16}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Loi binomiale avec $n=5$ et $p=0{,}5$`, prompt: r`On répète $5$ fois une expérience indépendante avec $p=0{,}5$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`La probabilité d'obtenir exactement $0$ succès vaut $\dfrac{1}{32}$.`, r`La probabilité d'obtenir exactement $5$ succès vaut $\dfrac{1}{32}$.`, r`La probabilité d'obtenir exactement $2$ succès vaut $\dfrac{5}{16}$.`, r`La probabilité d'obtenir exactement $1$ succès vaut $\dfrac{1}{8}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Un succès sur quatre avec $p=0{,}1$`, prompt: r`On répète $4$ fois une expérience indépendante avec $p=0{,}1$. Quelle est la probabilité d'obtenir exactement $1$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.2916 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p7-s3": [
    { title: r`Deux boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Que vaut $P(R_1\cap R_2)$ ?`, type: "qcm", options: [r`$\dfrac{9}{25}$`, r`$\dfrac{3}{10}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{1}{10}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux rouges sur cinq boules`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire deux boules sans remise. Que vaut $P(R_1\cap R_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Indépendance sans remise`, prompt: r`Dans une urne contenant $3$ boules rouges et $2$ boules bleues, a-t-on $P(R_1\cap R_2)=P(R_1)P(R_2)$ lors de deux tirages sans remise ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Probabilité du second tirage`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues. On tire deux boules sans remise. Que vaut $P_{R_1}(R_2)$ ?`, type: "qcm", options: [r`$\dfrac{1}{3}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{3}{10}$`, r`$\dfrac{4}{9}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Conditionnelle après un tirage rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Que vaut $P_{R_1}(R_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Reconnaître la dépendance`, prompt: r`Dans une urne contenant $3$ boules rouges et $2$ boules bleues, on tire deux boules sans remise. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$P(R_1\cap R_2)=\dfrac{9}{25}$`, r`$P_{R_1}(R_2)=\dfrac{3}{5}$`, r`$P(R_1\cap R_2)=\dfrac{3}{10}$ et $P(R_1)=P(R_2)=\dfrac{3}{5}$`, r`Les événements $R_1$ et $R_2$ sont indépendants.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deux bleues sans remise`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire deux boules sans remise. Que vaut $P(B_1\cap B_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Composition modifiée`, prompt: r`Après un premier tirage sans remise d'une boule rouge dans une urne, la probabilité d'obtenir une boule rouge au deuxième tirage reste-t-elle égale à $P(R_1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de deux tirages sans remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P(R_1)=\dfrac{3}{5}$`, r`$P(R_2)=\dfrac{3}{5}$`, r`$P(R_1\cap R_2)=\dfrac{3}{10}$`, r`$R_1$ et $R_2$ sont indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Conditionnelle après une bleue`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Que vaut $P_{B_1}(R_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Trois rouges de suite sans remise`, prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues. On tire trois boules sans remise. Que vaut $P(R_1\cap R_2\cap R_3)$ ?`, type: "qcm", options: [r`$\dfrac{1}{125}$`, r`$\dfrac{1}{10}$`, r`$\dfrac{2}{15}$`, r`$\dfrac{1}{30}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rouge, bleue, rouge sans remise`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire trois boules sans remise. Que vaut $P(R_1\cap B_2\cap R_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Formule binomiale sans remise`, prompt: r`La formule $\binom nk p^k(1-p)^{n-k}$ s'applique-t-elle à des tirages sans remise ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Pourquoi la formule binomiale échoue`, prompt: r`Pour des tirages sans remise, pourquoi la formule $\binom nk p^k(1-p)^{n-k}$ ne s'applique-t-elle pas ? Lesquelles de ces raisons sont valables ?`, type: "multi", options: [r`La probabilité de tirer une boule rouge change après chaque tirage.`, r`Les tirages ne sont pas indépendants.`, r`La probabilité $p$ n'est pas constante d'un tirage à l'autre.`, r`Les tirages restent identiques et indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Bleue puis rouge`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Que vaut $P(B_1\cap R_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Rouge puis bleue dans une urne équilibrée`, prompt: r`Une urne contient $5$ boules rouges et $5$ boules bleues. On tire deux boules sans remise. Que vaut $P(R_1\cap B_2)$ ?`, type: "qcm", options: [r`$\dfrac{5}{18}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{5}{9}$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trois rouges parmi quatre`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules bleues. On tire trois boules sans remise. Que vaut $P(R_1\cap R_2\cap R_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Test d'indépendance`, prompt: r`Dans une urne contenant $3$ boules rouges et $2$ boules bleues, on tire deux boules sans remise. On a $P(R_1)=P(R_2)=\dfrac{3}{5}$ et $P(R_1\cap R_2)=\dfrac{3}{10}$. Les événements $R_1$ et $R_2$ sont-ils indépendants ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Conditionnelles et intersection`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$P_{R_1}(R_2)=\dfrac{1}{2}$`, r`$P_{B_1}(R_2)=\dfrac{3}{4}$`, r`$P(R_1\cap R_2)=\dfrac{3}{10}$`, r`$P(R_1)P(R_2)=\dfrac{3}{10}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rouge, rouge, bleue sans remise`, prompt: r`Une urne contient $3$ boules rouges et $3$ boules bleues. On tire trois boules sans remise. Que vaut $P(R_1\cap R_2\cap B_3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p8-s0": [
    { title: r`Lecture d'une probabilité conditionnelle`, prompt: r`Dans un tableau à double entrée d'effectif total $N$, comment lit-on la probabilité conditionnelle $P_A(B)$ ?`, type: "qcm", options: [r`Le quotient de l'effectif de la case $A\cap B$ par l'effectif total $N$.`, r`Le quotient de l'effectif de la case $A\cap B$ par le total de la ligne ou de la colonne $A$.`, r`Le quotient de l'effectif total $N$ par le total marginal de $A$.`, r`Le quotient du total marginal de $A$ par le total marginal de $B$, car la condition se lit toujours dans la colonne de droite du tableau.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Latinistes parmi les filles`, prompt: r`Dans un lycée de $200$ élèves, $120$ sont des filles et $60$ filles font du latin. Quelle est la probabilité qu'un élève fasse du latin sachant que c'est une fille ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Somme des effectifs des cases`, prompt: r`Dans un tableau à double entrée d'effectif total $N$, la somme des effectifs de toutes les cases est-elle égale à $N$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formules du tableau à double entrée`, prompt: r`Parmi les formules suivantes liées à un tableau à double entrée d'effectif total $N$, lesquelles sont correctes ?`, type: "multi", options: [r`$P(A)=\frac{n_A}{N}$`, r`$P(A\cap B)=\frac{n_{A\cap B}}{N}$`, r`$P_A(B)=\frac{n_{A\cap B}}{n_A}$`, r`$P_A(B)=\frac{n_{A\cap B}}{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Latinistes parmi les garçons`, prompt: r`Dans un lycée de $200$ élèves, $80$ sont des garçons et $30$ garçons font du latin. Quelle est la probabilité qu'un élève fasse du latin sachant que c'est un garçon ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Conditionner par la pratique du tennis`, prompt: r`Dans un club de $50$ membres, $30$ pratiquent le tennis, $20$ la natation et $12$ les deux. Quelle est la probabilité qu'un membre pratique la natation sachant qu'il pratique le tennis ?`, type: "qcm", options: [r`$0{,}24$, car on divise $12$ par $50$.`, r`$0{,}6$, car on divise $12$ par $20$.`, r`$0{,}4$`, r`$0{,}12$, car il faut diviser l'effectif de l'intersection par le total des deux activités réunies dans le club.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cyclistes parmi les hommes`, prompt: r`Dans un groupe de $120$ personnes, $45$ font du vélo et $70$ sont des femmes ; parmi elles, $30$ font du vélo. Quelle est la probabilité qu'une personne fasse du vélo sachant que c'est un homme ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Retrouver une intersection`, prompt: r`Deux événements $A$ et $B$ vérifient $P_A(B)=0{,}4$ et $P(A)=0{,}5$. A-t-on $P(A\cap B)=0{,}2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'un tableau à double entrée`, prompt: r`Parmi les propositions suivantes sur les tableaux à double entrée, lesquelles sont vraies ?`, type: "multi", options: [r`Le total d'une ligne est la somme des effectifs de cette ligne.`, r`La somme des totaux de lignes est égale à la somme des totaux de colonnes.`, r`$P_A(B)$ se calcule avec le total de la ligne ou de la colonne qui porte la condition $A$.`, r`$P_A(B)$ et $P_B(A)$ sont toujours égaux.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Danseurs parmi les danseurs`, prompt: r`Sur $250$ adhérents d'un club, $150$ sont des femmes ; $90$ femmes et $60$ hommes pratiquent la danse. Quelle est la probabilité qu'un adhérent soit un homme sachant qu'il pratique la danse ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Télétravail et sexe`, prompt: r`Dans une entreprise de $400$ salariés, $45\%$ sont des hommes ; parmi les femmes, $30\%$ sont en télétravail et $200$ salariés au total sont en télétravail. Quelle est la probabilité qu'un salarié soit un homme sachant qu'il est en télétravail ?`, type: "numeric", answer: { type: "numeric", value: 0.67 }, difficulty: 3 },
    { title: r`Probabilité conditionnelle de l'événement contraire`, prompt: r`Dans un tableau à double entrée, on lit $P_A(B)=\frac{n_{A\cap B}}{n_A}$. Que vaut $P_A(\overline{B})$ ?`, type: "qcm", options: [r`$P_A(B)-1$`, r`$1-P_A(B)$`, r`$\frac{n_{A\cap B}-n_B}{n_A}$`, r`$1-P(A\cap B)$, car les événements $B$ et son contraire se partagent l'effectif total du tableau.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Probabilité conditionnelle à partir de probabilités`, prompt: r`On donne $P(A)=0{,}4$ et $P(A\cap B)=0{,}1$. La probabilité conditionnelle $P_A(B)$ vaut-elle $0{,}25$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Reconnaître une probabilité conditionnelle`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P_A(B)$ se lit avec le total de la ligne ou de la colonne de $A$.`, r`$P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$.`, r`L'énoncé « parmi les latinistes, $60$ sont des filles » conduit à $P_L(F)$.`, r`$P_A(B)=P_B(A)$ pour tous événements $A$ et $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Malades parmi les tests positifs`, prompt: r`Sur $1000$ personnes testées, $100$ sont malades ; parmi elles, $90$ ont un test positif, et parmi les personnes non malades, $90$ ont aussi un test positif. Quelle est la probabilité qu'une personne soit malade sachant que son test est positif ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Cadres selon le sexe`, prompt: r`Un tableau croise $300$ personnes : $180$ femmes et $120$ hommes ; $72$ femmes et $36$ hommes sont cadres. Que peut-on conclure ?`, type: "qcm", options: [r`$P_F(C)=0{,}24$ et $P(C)=0{,}36$, donc les événements sont indépendants car il suffit de comparer deux nombres différents.`, r`$P_F(C)=0{,}6$ et $P(C)=0{,}36$ : le statut de cadre dépend du sexe.`, r`$P_F(C)=0{,}4$ et $P(C)=0{,}4$ : les événements sont indépendants.`, r`$P_F(C)=0{,}4$ et $P(C)=0{,}36$ : les événements ne sont pas indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Femmes parmi les porteurs de lunettes`, prompt: r`Dans un groupe de $200$ personnes, $120$ sont des femmes et $50$ portent des lunettes, dont $30$ femmes. Quelle est la probabilité qu'une personne soit une femme sachant qu'elle porte des lunettes ?`, type: "qcm", options: [r`$0{,}6$`, r`$0{,}15$, car on divise $30$ par $200$.`, r`$0{,}25$, car on divise $30$ par $120$.`, r`$0{,}4$, car parmi les personnes qui portent des lunettes, on compte $20$ hommes et il faut prendre la proportion d'hommes plutôt que celle des femmes.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Tester l'indépendance à partir de trois probabilités`, prompt: r`Si $P(A)=0{,}3$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}15$, les événements $A$ et $B$ sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les tableaux à double entrée`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La somme des effectifs de toutes les cases d'un tableau vaut l'effectif total $N$.`, r`$P_A(B)=\frac{P(A\cap B)}{P(A)}$ pour $P(A)>0$.`, r`Pour un tableau de $200$ élèves, $P_F(L)=\frac{60}{120}$ quand $60$ filles sur $120$ font du latin.`, r`$P_A(B)+P_{\overline{A}}(B)=1$ pour tout événement $B$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cadres parmi les salariés anciens`, prompt: r`Dans une entreprise de $250$ salariés, $60\%$ sont des cadres ; parmi les cadres, $40\%$ ont plus de $10$ ans d'ancienneté, et parmi les non-cadres, $20\%$ ont plus de $10$ ans d'ancienneté. Quelle est la probabilité qu'un salarié soit cadre sachant qu'il a plus de $10$ ans d'ancienneté ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p8-s1": [
    { title: r`Définition de l'indépendance`, prompt: r`Deux événements $A$ et $B$ de probabilités non nulles sont indépendants lorsque :`, type: "qcm", options: [r`$P(A\cap B)=0$`, r`$P(A\cap B)=P(A)\times P(B)$`, r`$P(A\cup B)=P(A)+P(B)$`, r`$P_A(B)=P(A)$, car la condition ne change pas la probabilité de $B$ dans le cas indépendant.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit des probabilités`, prompt: r`On donne $P(F)=0{,}6$ et $P(L)=0{,}45$. Quelle est la valeur du produit $P(F)\times P(L)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.27 }, difficulty: 1 },
    { title: r`Tester l'indépendance directement`, prompt: r`Si $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$, les événements $A$ et $B$ sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Caractérisations de l'indépendance`, prompt: r`Parmi les conditions suivantes, lesquelles caractérisent l'indépendance de $A$ et $B$ lorsque $P(A)>0$ et $P(B)>0$ ?`, type: "multi", options: [r`$P(A\cap B)=P(A)P(B)$`, r`$P_A(B)=P(B)$`, r`$P_B(A)=P(A)$`, r`$P_A(B)=P_A(\overline{B})$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intersection d'événements indépendants`, prompt: r`On donne $P(A)=0{,}3$, $P(B)=0{,}6$ et les événements $A$ et $B$ sont indépendants. Quelle est la valeur de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 1 },
    { title: r`Comparer probabilité conditionnelle et probabilité`, prompt: r`On sait que $P(A)=0{,}4$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}24$. Que peut-on dire ?`, type: "qcm", options: [r`$P_A(B)=0{,}6\ne P(B)$ : les événements ne sont pas indépendants.`, r`$P_A(B)=0{,}48\ne P(B)$ : les événements ne sont pas indépendants.`, r`Les événements sont indépendants, car $P(A\cap B)$ est proche de $P(A)\times P(B)$.`, r`Les événements sont indépendants, car il suffit que $P(A\cap B)$ soit comprise entre $0$ et $P(A)$ pour que l'égalité $P(A\cap B)=P(A)P(B)$ soit vérifiée.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité du latin dans un tableau`, prompt: r`Dans un lycée de $250$ élèves, $150$ sont des filles et $100$ sont des garçons ; $60$ filles et $30$ garçons font du latin. Quelle est la probabilité $P(L)$ qu'un élève fasse du latin ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 2 },
    { title: r`Comparer conditionnelle et marginale`, prompt: r`Si $P_F(L)=0{,}5$ et $P(L)=0{,}45$, les événements $F$ et $L$ sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équivalences de l'indépendance`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P_A(B)=P(B)$ avec $P(A)>0$, alors $A$ et $B$ sont indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$.`, r`Comparer $P_A(B)$ et $P(B)$ permet de tester l'indépendance.`, r`Deux événements incompatibles de probabilités non nulles sont indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer une probabilité conditionnelle`, prompt: r`On donne $P(A)=0{,}6$, $P(B)=0{,}25$ et $P(A\cap B)=0{,}15$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Probabilité d'être cadre`, prompt: r`Un tableau croise $400$ personnes : $240$ femmes et $160$ hommes ; $84$ femmes et $36$ hommes sont cadres. Quelle est la probabilité $P(C)$ qu'une personne soit cadre ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Indépendance entre sexe et statut de cadre`, prompt: r`Avec $240$ femmes et $160$ hommes sur $400$ personnes, dont $84$ femmes cadres et $36$ hommes cadres, que valent $P_F(C)$ et $P(C)$, et que peut-on conclure ?`, type: "qcm", options: [r`$P_F(C)=0{,}21$ et $P(C)=0{,}3$ : indépendants.`, r`$P_F(C)=0{,}35$ et $P(C)=0{,}35$ : indépendants.`, r`$P_F(C)=0{,}35$ et $P(C)=0{,}3$ : non indépendants.`, r`$P_F(C)=0{,}35$ et $P(C)=0{,}3$ : les événements sont indépendants car les deux probabilités sont très proches l'une de l'autre.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Tester avec un produit de probabilités`, prompt: r`Si $P(A)=0{,}25$, $P(B)=0{,}8$ et $P(A\cap B)=0{,}2$, les événements $A$ et $B$ sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Propriétés de l'indépendance`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P_A(B)=P(B)$ et $P(A)>0$, alors $P(A\cap B)=P(A)P(B)$.`, r`Si $P(A)=0$, alors $P(A\cap B)=P(A)P(B)$ pour tout événement $B$.`, r`Dans un tableau d'effectifs, on peut tester l'indépendance en comparant $P_A(B)$ à $P(B)$.`, r`Si $P(A\cap B)\ne P(A)P(B)$, alors $P_A(B)=P(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Hommes sportifs et indépendance`, prompt: r`Dans un club, $30\%$ des adhérents sont des hommes et $40\%$ pratiquent un sport. Le sexe et la pratique sportive sont indépendants. Quelle est la probabilité qu'un adhérent soit un homme et pratique un sport ?`, type: "numeric", answer: { type: "numeric", value: 0.12 }, difficulty: 3 },
    { title: r`Fumeurs et sexe dans un tableau`, prompt: r`Un tableau croise $200$ personnes : $120$ femmes et $80$ hommes ; $30$ femmes et $20$ hommes sont fumeurs. Les événements $F$ (femme) et $U$ (fumeur) sont-ils indépendants ?`, type: "qcm", options: [r`Non, car il faudrait que $P_F(U)$ soit différent de $P(U)$ pour que les événements soient indépendants, ce qui n'est pas le cas ici.`, r`Non, car il y a plus de femmes que d'hommes dans le tableau.`, r`Oui, car $P(F\cap U)=0{,}15$ est différent de $P(F)\times P(U)$.`, r`Oui, car $P(F)\times P(U)=0{,}6\times0{,}25=0{,}15=P(F\cap U)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Conclusion à partir de $P_A(B)$`, prompt: r`On donne $P(A)=0{,}2$, $P_A(B)=0{,}3$ et $P(B)=0{,}5$. Que peut-on dire ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants car $P_A(B)=0{,}3$ est différent de $P(B)=0{,}5$.`, r`$A$ et $B$ ne sont pas indépendants car $P(A\cap B)=0{,}06\ne P(A)P(B)=0{,}1$.`, r`$A$ et $B$ sont indépendants car $P(A\cap B)=0{,}06$ est inférieur à $0{,}1$.`, r`$A$ et $B$ sont indépendants car il suffit de connaître $P_A(B)$ pour que la condition sur $B$ ne dépende pas de $A$, même si $P_A(B)$ diffère de $P(B)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Tester l'indépendance par le produit`, prompt: r`Si $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}25$, les événements $A$ et $B$ sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur l'indépendance`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P_A(B)=P(B)$ avec $P(A)>0$, les événements $A$ et $B$ sont indépendants.`, r`Si $P(A\cap B)=P(A)P(B)$, alors $A$ et $B$ sont indépendants.`, r`Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`, r`Si $P(A\cap B)\ne P(A)P(B)$, alors $P_A(B)=P(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Latinistes d'un lycée`, prompt: r`Dans un lycée de $600$ élèves, $60\%$ sont des filles. Parmi les filles, $45\%$ font du latin ; parmi les garçons, $30\%$ font du latin. Quelle est la probabilité qu'un élève fasse du latin ?`, type: "numeric", answer: { type: "numeric", value: 0.39 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p9-s0": [
    { title: r`Définition de la probabilité conditionnelle`, prompt: r`Pour $P(A)>0$, que vaut la probabilité conditionnelle $P_A(B)$ ?`, type: "qcm", options: [r`$\frac{P(A\cap B)}{P(A)}$`, r`$\frac{P(A\cap B)}{P(B)}$`, r`$\frac{P(A)}{P(A\cap B)}$`, r`$\frac{P(A\cap B)}{P(A\cup B)}$, car le dénominateur doit toujours être la probabilité de l'événement qui suit « sachant que ».`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul direct d'une probabilité conditionnelle`, prompt: r`On donne $P(A)=0{,}4$ et $P(A\cap B)=0{,}1$. Quelle est la valeur de $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Conditionnement par un événement impossible`, prompt: r`Peut-on définir la probabilité conditionnelle $P_A(B)$ lorsque $P(A)=0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Erreurs à éviter avec les conditionnelles`, prompt: r`Parmi les erreurs suivantes sur les probabilités conditionnelles, lesquelles faut-il éviter ?`, type: "multi", options: [r`Écrire $P_A(B)=\frac{P(A\cap B)}{P(B)}$.`, r`Confondre $P_A(B)$ et $P_B(A)$.`, r`Utiliser $P_A(B)$ lorsque $P(A)=0$.`, r`Écrire la définition de $P_A(B)$ avant de calculer.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité d'une intersection`, prompt: r`On donne $P(A)=0{,}5$ et $P_A(B)=0{,}3$. Quelle est la valeur de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 1 },
    { title: r`Comparer conditionnelle et probabilité`, prompt: r`On donne $P_A(B)=0{,}3$ et $P(B)=0{,}3$, avec $P(A)>0$. Que peut-on dire ?`, type: "qcm", options: [r`$A$ et $B$ sont incompatibles, car $P_A(B)=P(B)$.`, r`$A$ et $B$ sont indépendants.`, r`$P(A\cap B)=0$`, r`$A$ et $B$ sont dépendants, car il faut comparer $P_A(B)$ à $P(A)$ et non à $P(B)$ pour tester l'indépendance.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer la conditionnelle inverse`, prompt: r`On donne $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}12$. Quelle est la valeur de $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Incompatibles et indépendants`, prompt: r`Si $A$ et $B$ sont incompatibles avec $P(A)=0{,}3$ et $P(B)=0{,}4$, sont-ils indépendants ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Pièges sur les probabilités conditionnelles`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P_A(B)+P_{\overline{A}}(B)$ n'est pas forcément égale à $1$.`, r`La formule des probabilités totales s'écrit $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$.`, r`Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`, r`Si $A$ et $B$ sont incompatibles, alors $P(A\cap B)=P(A)P(B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité totale`, prompt: r`On donne $P(A)=0{,}6$, $P_A(B)=0{,}2$ et $P_{\overline{A}}(B)=0{,}5$. Quelle est la valeur de $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 2 },
    { title: r`Probabilité totale lue sur un arbre`, prompt: r`Un arbre donne $P(A)=0{,}4$, $P_A(B)=0{,}7$ et $P_{\overline{A}}(B)=0{,}2$. Quelle est la valeur de $P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Calculer une intersection`, prompt: r`Que vaut $P(A\cap B)$ lorsque l'on connaît $P(A)$ et $P_A(B)$ ?`, type: "qcm", options: [r`$P(A)+P_A(B)$`, r`$\frac{P_A(B)}{P(A)}$`, r`$P(A)\times P_A(B)$`, r`$P(A)\times P(A\cap B)$, car il faut multiplier la probabilité de la cause par la probabilité de l'intersection.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Arbre et nœud de probabilité nulle`, prompt: r`Dans un arbre pondéré, peut-on utiliser une branche issue d'un nœud de probabilité nulle, c'est-à-dire vérifiant $P(A)=0$, pour calculer la probabilité conditionnelle $P_A(B)$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Formule de Bayes et arbres`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La formule de Bayes donne $P_B(A)=\frac{P(A)P_A(B)}{P(B)}$ pour $P(B)>0$.`, r`Il faut additionner tous les chemins de l'arbre qui aboutissent à l'événement étudié.`, r`Dans un arbre, la somme des probabilités des branches issues d'un même nœud vaut $1$.`, r`Sans remise, on peut appliquer la formule du binôme $\binom{n}{k}p^k(1-p)^{n-k}$ avec le même $p$ à chaque tirage.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tirage sans remise dans une urne`, prompt: r`Une urne contient $6$ boules rouges et $5$ boules blanches. On tire deux boules sans remise. Quelle est la probabilité que la deuxième boule soit rouge sachant que la première était rouge ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Conditionnelle et indépendance`, prompt: r`On sait que $P(A)=0{,}4$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}25$. Que vaut $P_A(B)$ et que peut-on dire de l'indépendance ?`, type: "qcm", options: [r`$P_A(B)=0{,}5$ ; les événements sont indépendants.`, r`$P_A(B)=0{,}2$ ; les événements ne sont pas indépendants.`, r`$P_A(B)=0{,}625$ ; les événements sont indépendants car il suffit que $P_A(B)$ soit supérieur à $P(B)$ pour que la condition soit vérifiée.`, r`$P_A(B)=0{,}625$ ; les événements ne sont pas indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Affirmation vraie sur l'indépendance`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Si $A$ et $B$ sont incompatibles et $P(A)>0$, $P(B)>0$, alors $P(A\cap B)=0\ne P(A)P(B)$.`, r`Deux événements incompatibles de probabilités non nulles sont indépendants, car ils ne se produisent pas ensemble.`, r`Si $A$ et $B$ sont indépendants, il faut nécessairement $P(A\cap B)=0$.`, r`La formule des probabilités totales est $P(B)=P(B)P_A(B)+P(B)P_{\overline{A}}(B)$ dans tous les cas.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vérifier l'indépendance à partir de $P_A(B)$`, prompt: r`On donne $P(A)=0{,}3$, $P_A(B)=0{,}4$ et $P(B)=0{,}15$. Les événements $A$ et $B$ sont-ils indépendants au vu de ces valeurs ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les probabilités conditionnelles`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour conditionner par $A$, il faut vérifier $P(A)>0$.`, r`La formule de Bayes permet de calculer $P_B(A)$ à partir de $P(A)$, $P_A(B)$ et $P(B)$.`, r`Dans un arbre, la probabilité d'un chemin est le produit des probabilités portées sur ses branches.`, r`La somme des probabilités des branches issues d'un nœud peut être différente de $1$ sans que cela gêne le calcul.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Pièce provenant de la machine A sachant qu'elle est défectueuse`, prompt: r`Une usine produit des pièces sur deux machines : la machine A fournit $60\%$ de la production et fabrique $2\%$ de pièces défectueuses ; la machine B fournit le reste et fabrique $5\%$ de pièces défectueuses. Quelle est la probabilité qu'une pièce défectueuse provienne de la machine A ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s0": [
    { title: r`Appliquer la formule à deux événements`, prompt: r`Soit deux événements $A$ et $B$ tels que $P(A) = 0{,}6$ et $P_A(B) = 0{,}5$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$1{,}1$`, r`$0{,}8$`, r`$0{,}2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Chaîne de trois probabilités`, prompt: r`Trois événements $A$, $B$, $C$ vérifient $P(A) = 0{,}8$, $P_A(B) = 0{,}25$ et $P_{A\cap B}(C) = 0{,}5$. Que vaut $P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Deux boules rouges sans remise`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité que les deux boules soient rouges ?`, type: "qcm", options: [r`$\frac{9}{25}$`, r`$\frac{3}{10}$`, r`$\frac{2}{5}$`, r`$\frac{3}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux boules rouges dans une urne de cinq`, prompt: r`Une urne contient $2$ boules rouges et $3$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité que les deux boules soient rouges ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Conditions de validité de la formule`, prompt: r`Parmi les affirmations suivantes sur la formule des probabilités composées, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)P_A(B)P_{A\cap B}(C)$.`, r`Si $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)$.`, r`La formule des probabilités composées exige que les événements soient indépendants.`, r`Si $P(A\cap B)=0$, le nombre $P_{A\cap B}(C)$ est toujours défini.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Retrouver $P(A)$ par la formule composée`, prompt: r`Soit deux événements $A$ et $B$ tels que $P(A\cap B) = 0{,}24$ et $P_A(B) = 0{,}6$. Que vaut $P(A)$ ?`, type: "qcm", options: [r`$0{,}144$`, r`$0{,}6$`, r`$0{,}4$`, r`$0{,}84$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Trois étapes successives`, prompt: r`Trois événements $A$, $B$, $C$ vérifient $P(A) = 0{,}8$, $P_A(B) = 0{,}75$ et $P_{A\cap B}(C) = 0{,}5$. Que vaut $P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Tirage rouge puis bleu sans remise`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules bleues. On tire successivement deux boules sans remise. Quelle est la probabilité d'obtenir une boule rouge puis une boule bleue ?`, type: "qcm", options: [r`$\frac{2}{9}$`, r`$\frac{4}{15}$`, r`$\frac{1}{3}$`, r`$\frac{8}{15}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Deux jetons de types différents`, prompt: r`Un sac contient $3$ jetons de type $A$ et $2$ jetons de type $B$. On tire successivement deux jetons sans remise. Quelle est la probabilité d'obtenir d'abord un jeton $A$ puis un jeton $B$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Réordonner les facteurs conditionnels`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes lorsque tous les conditionnements écrits ont un sens ?`, type: "multi", options: [r`$P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$`, r`$P(A\cap B\cap C)=P(C)\,P_C(B)\,P_{C\cap B}(A)$`, r`$P(A\cap B\cap C)=P(A)\,P_A(B)\,P_B(C)$`, r`$P(A\cap B)=P(B)\,P_A(B)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Trois couleurs dans l'ordre`, prompt: r`Une urne contient $5$ boules rouges, $3$ boules bleues et $2$ boules vertes. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir dans cet ordre une boule rouge, puis une bleue, puis une verte ?`, type: "qcm", options: [r`$\frac{1}{120}$`, r`$\frac{1}{8}$`, r`$\frac{3}{100}$`, r`$\frac{1}{24}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit de quatre probabilités conditionnelles`, prompt: r`Quatre événements $A$, $B$, $C$, $D$ vérifient $P(A) = \frac12$, $P_A(B) = \frac23$ et $P_{A\cap B}(C) = \frac34$. De plus $P_{A\cap B\cap C}(D) = \frac14$. Que vaut $P(A\cap B\cap C\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Latin puis grec`, prompt: r`Dans un lycée, $40\,\%$ des élèves font du latin. Parmi les élèves qui font du latin, $25\,\%$ font aussi du grec. Quelle est la probabilité qu'un élève choisi au hasard fasse du latin et du grec ?`, type: "qcm", options: [r`$0{,}65$`, r`$0{,}25$`, r`$0{,}15$`, r`$0{,}1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Quatre conditions successives`, prompt: r`Quatre événements $A$, $B$, $C$, $D$ vérifient $P(A) = 0{,}5$, $P_A(B) = 0{,}4$, $P_{A\cap B}(C) = 0{,}5$ et $P_{A\cap B\cap C}(D) = 0{,}25$. Que vaut $P(A\cap B\cap C\cap D)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Trois boules rouges sans remise`, prompt: r`Une urne contient $7$ boules rouges et $3$ boules bleues. On tire successivement trois boules sans remise. Quelle est la probabilité que les trois boules soient rouges ?`, type: "qcm", options: [r`$\frac{343}{1000}$`, r`$\frac{1}{6}$`, r`$\frac{7}{24}$`, r`$\frac{21}{100}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Premier arrêt au troisième tirage`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement sans remise jusqu'à obtenir une boule bleue, avec au maximum trois tirages. Quelle est la probabilité que l'on s'arrête exactement au troisième tirage ?`, type: "qcm", options: [r`$\frac15$`, r`$\frac{3}{10}$`, r`$\frac25$`, r`$\frac{1}{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Exactement deux rouges parmi trois`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules blanches. On tire successivement trois boules sans remise. Quelle est la probabilité d'obtenir exactement deux boules rouges et une boule blanche, dans n'importe quel ordre ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Calculs sur une urne sans remise`, prompt: r`Une urne contient $4$ boules rouges et $3$ boules bleues. On tire successivement trois boules sans remise. On note $R_i$ l'événement « la $i$-ème boule tirée est rouge » et $B_i$ l'événement « la $i$-ème boule tirée est bleue ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(R_1\cap R_2\cap R_3)=\frac47\times\frac36\times\frac25$`, r`$P(R_1\cap B_2)=\frac47\times\frac37$`, r`$P(R_1\cap B_2\cap R_3)=\frac47\times\frac36\times\frac25$`, r`$P(B_1\cap B_2)=\frac37\times\frac26$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Formule composée générale`, prompt: r`Parmi les affirmations suivantes sur la formule des probabilités composées pour $n$ événements, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A_1\cap\cdots\cap A_{n-1})>0$, alors $P(A_1\cap\cdots\cap A_n)=P(A_1\cap\cdots\cap A_{n-1})\,P_{A_1\cap\cdots\cap A_{n-1}}(A_n)$.`, r`La formule des probabilités composées pour $n$ événements se démontre par récurrence sur $n$.`, r`Dans la formule des probabilités composées à $n$ événements, il y a $n-1$ facteurs conditionnels en plus de $P(A_1)$.`, r`Si l'un des conditionnements porte sur un événement de probabilité nulle, la formule reste vraie sans précaution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Urne modifiée après le premier tirage`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On effectue un premier tirage. Si la boule tirée est rouge, on la remet et on retire une boule bleue de l'urne ; si elle est bleue, on la remet et on retire une boule rouge. On effectue ensuite un second tirage dans l'urne ainsi modifiée. Quelle est la probabilité d'obtenir deux boules de couleurs différentes ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s1": [
    { title: r`Une première probabilité inverse`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}4$, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}25$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\frac{3}{7}$`, r`$\frac{4}{7}$`, r`$\frac{1}{2}$`, r`$\frac{4}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appliquer Bayes sans calculer la cause contraire`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}5$, $P_A(B)=0{,}2$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Un dénominateur qui ne dépend pas de la cause`, prompt: r`Soit $A$, $B$ une partition de l'univers et $M$ un événement de probabilité strictement positive. On donne $P(A)=0{,}3$, $P_A(M)=0{,}4$ et $P_B(M)=0{,}7$. Que vaut $P_M(A)$ ?`, type: "qcm", options: [r`$\frac{2}{5}$`, r`$\frac{12}{49}$`, r`$\frac{3}{10}$`, r`$\frac{12}{61}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Deux causes avec des probabilités a priori inégales`, prompt: r`Soit $A_1$, $A_2$ une partition de l'univers, avec $P(A_1)=\frac13$ et $P(A_2)=\frac23$. On donne $P_{A_1}(E)=0{,}3$ et $P_{A_2}(E)=0{,}6$. Que vaut $P_E(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Propriétés de la formule de Bayes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies lorsque $A_1,\ldots,A_n$ forment une partition de l'univers et $P(B)>0$ ?`, type: "multi", options: [r`Dans la formule de Bayes, le dénominateur est $P(B)$ et ne dépend pas de la cause considérée.`, r`La somme des probabilités $P_B(A_k)$ vaut $1$.`, r`Pour calculer $P_B(A_1)$ et $P_B(A_2)$, il faut recalculer deux dénominateurs différents.`, r`On a $P(B)=P(A_1)P_{A_1}(B)+\cdots+P(A_n)P_{A_n}(B)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Qui a révisé sachant que le candidat est admis`, prompt: r`Dans un centre d'examen, $70\,\%$ des candidats ont révisé. La probabilité de réussir vaut $0{,}6$ pour un candidat ayant révisé et $0{,}2$ pour un candidat n'ayant pas révisé. Un candidat choisi au hasard est reçu. Quelle est la probabilité qu'il ait révisé ?`, type: "qcm", options: [r`$\frac{7}{8}$`, r`$\frac{3}{8}$`, r`$\frac{7}{10}$`, r`$\frac{7}{20}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux ateliers et une pièce défectueuse`, prompt: r`Deux ateliers $A$ et $B$ fabriquent respectivement $70\,\%$ et $30\,\%$ des pièces d'une usine. Leurs taux de pièces défectueuses valent $2\,\%$ et $6\,\%$. Une pièce prélevée au hasard est défectueuse. Quelle est la probabilité qu'elle provienne de l'atelier $A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 2 },
    { title: r`Utiliser directement la probabilité de l'événement conditionnant`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}6$, $P(B)=0{,}5$ et $P_A(B)=0{,}4$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}24$`, r`$0{,}4$`, r`$0{,}48$`, r`$0{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Passer d'une probabilité inverse à l'autre`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}25$, $P(B)=0{,}4$ et $P_B(A)=0{,}5$. Que vaut $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Reconnaître la formule de Bayes`, prompt: r`Soit $A_1$, $A_2$, $A_3$ une partition de l'univers et $B$ un événement de probabilité strictement positive. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P_B(A_1)=\frac{P(A_1)P_{A_1}(B)}{P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+P(A_3)P_{A_3}(B)}$`, r`$P_B(A_1)+P_B(A_2)+P_B(A_3)=1$`, r`$P_B(A_1)+P_B(A_2)+P_B(A_3)=P(B)$`, r`Pour appliquer la formule de Bayes, il faut que $P_{A_k}(B)>0$ pour tout $k$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Une boule rouge venue d'une des deux urnes`, prompt: r`On choisit au hasard, avec la même probabilité, l'une de deux urnes $U_1$ et $U_2$. L'urne $U_1$ contient $2$ boules rouges et $3$ boules bleues ; l'urne $U_2$ contient $3$ boules rouges et $2$ boules bleues. On tire une boule et elle est rouge. Quelle est la probabilité qu'elle provienne de $U_1$ ?`, type: "qcm", options: [r`$\frac{3}{5}$`, r`$\frac{2}{5}$`, r`$\frac{1}{2}$`, r`$\frac{1}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Test positif et prévalence égale à un cinquième`, prompt: r`Dans une population, $20\,\%$ des personnes sont atteintes d'une maladie. Un test est positif chez $80\,\%$ des malades et chez $20\,\%$ des bien-portants. Quelle est la probabilité qu'une personne testée positive soit réellement malade ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Excès de vitesse et contrôle`, prompt: r`Lors d'un contrôle routier, un automobiliste roule à vitesse excessive dans $1/6$ des cas. Il est contrôlé avec la probabilité $2/5$ s'il roule trop vite et avec la probabilité $4/5$ sinon. Sachant qu'il a été contrôlé, quelle est la probabilité qu'il roulait à vitesse excessive ?`, type: "qcm", options: [r`$\frac{1}{11}$`, r`$\frac{2}{5}$`, r`$\frac{1}{6}$`, r`$\frac{2}{11}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Trois fournisseurs et un taux de défaut global`, prompt: r`Trois fournisseurs $A$, $B$ et $C$ approvisionnent une entreprise à hauteur de $50\,\%$, $30\,\%$ et $20\,\%$. Leurs taux de pièces défectueuses sont respectivement $2\,\%$, $1\,\%$ et $6\,\%$. Une pièce prélevée au hasard est défectueuse. Quelle est la probabilité qu'elle provienne de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 3 },
    { title: r`Lunettes et répartition des sexes`, prompt: r`Dans un club, $60\,\%$ des membres sont des femmes. Parmi les femmes, $20\,\%$ portent des lunettes ; parmi les hommes, $30\,\%$ en portent. On choisit un membre portant des lunettes. Quelle est la probabilité que ce soit une femme ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}3$`, r`$0{,}6$`, r`$0{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Prévalence minimale pour un dépistage utile`, prompt: r`Un test de dépistage a une sensibilité de $90\,\%$ et une spécificité de $90\,\%$. On note $p$ la proportion de personnes malades dans la population. Quelle est la valeur minimale de $p$ pour que la probabilité d'être malade sachant que le test est positif soit au moins égale à $\frac12$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 4 },
    { title: r`Trois urnes choisies avec des probabilités différentes`, prompt: r`On choisit une urne parmi trois : l'urne $A$ avec la probabilité $\frac12$, l'urne $B$ avec la probabilité $\frac13$ et l'urne $C$ avec la probabilité $\frac16$. Les urnes $A$, $B$, $C$ contiennent respectivement $2$, $3$ et $4$ boules rouges sur $5$ boules au total. On tire une boule et elle est rouge. Quelle est la probabilité qu'elle provienne de l'urne $C$ ?`, type: "qcm", options: [r`$\frac16$`, r`$\frac14$`, r`$\frac{2}{15}$`, r`$\frac13$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Lecture synthétique de la formule de Bayes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A_1,\ldots,A_n$ forment une partition et $P(B)>0$, alors $\sum_{k=1}^{n}P_B(A_k)=1$.`, r`La formule de Bayes s'obtient en écrivant $P_B(A_k)=\frac{P(A_k\cap B)}{P(B)}$ puis en remplaçant $P(B)$ par la formule des probabilités totales.`, r`La probabilité $P_B(A_k)$ est appelée probabilité a posteriori de la cause $A_k$.`, r`La probabilité $P_B(A_k)$ est toujours égale à la probabilité a priori $P(A_k)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Deux tests successifs chez un même patient`, prompt: r`Dans une population, $5\,\%$ des personnes sont malades. Un premier test $A$ est positif chez $95\,\%$ des malades et $10\,\%$ des bien-portants. Chez les personnes dont le test $A$ est positif, on réalise un second test $B$, positif chez $90\,\%$ des malades et $5\,\%$ des bien-portants. On admet que, chez un malade comme chez un bien-portant, les résultats des deux tests sont indépendants. Quelle est la probabilité qu'une personne positive aux deux tests soit malade ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 4 },
    { title: r`Sport, filles et garçons dans un lycée`, prompt: r`Dans un lycée, $60\,\%$ des élèves sont des filles. Parmi les filles, $40\,\%$ pratiquent un sport ; parmi les garçons, $30\,\%$ en pratiquent un. On choisit un élève au hasard. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(\text{fille et sport})=0{,}24$`, r`$P(\text{sport})=0{,}36$`, r`$P_{\text{sport}}(\text{fille})=\frac35$`, r`$P(\text{garçon et sport})=0{,}12$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s2": [
    { title: r`Première intersection de deux événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}5$ et $P(B)=0{,}4$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}9$`, r`$0{,}2$`, r`$0{,}1$`, r`$0{,}7$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Triple intersection indépendante`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}2$, $P(B)=0{,}5$ et $P(C)=0{,}8$. Que vaut $P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.08 }, difficulty: 1 },
    { title: r`Réunion de trois événements indépendants`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants et vérifient $P(A)=P(B)=P(C)=\frac12$. Que vaut $P(A\cup B\cup C)$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac12$`, r`$\frac34$`, r`$\frac78$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Union de deux événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}6$ et $P(B)=0{,}5$. Que vaut $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Définition de l'indépendance mutuelle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour trois événements $A,B,C$, l'indépendance mutuelle exige les quatre égalités $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$ et $P(A\cap B\cap C)=P(A)P(B)P(C)$.`, r`Si $A,B,C$ sont mutuellement indépendants, alors ils sont deux à deux indépendants.`, r`Si $A,B,C$ sont deux à deux indépendants, alors ils sont mutuellement indépendants.`, r`L'indépendance mutuelle de $n$ événements exige $2^n-n-1$ égalités.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Retrouver la probabilité de la troisième cause`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants. On sait que $P(A)=\frac12$, $P(B)=\frac13$ et $P(A\cap B\cap C)=\frac{1}{12}$. Que vaut $P(C)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac13$`, r`$\frac14$`, r`$\frac16$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Au moins un succès parmi quatre`, prompt: r`Quatre événements $A_1$, $A_2$, $A_3$, $A_4$ sont mutuellement indépendants et chacun a pour probabilité $\frac12$. Quelle est la probabilité qu'au moins l'un d'entre eux se produise ?`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 2 },
    { title: r`Indépendance et événement contraire`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}3$ et $P(B)=0{,}5$. Que vaut $P(A\cap\overline{B})$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}2$`, r`$0{,}15$`, r`$0{,}3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Exactement un des trois événements`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(C)=0{,}25$. Quelle est la probabilité qu'exactement un des trois se produise ?`, type: "numeric", answer: { type: "numeric", value: 0.45 }, difficulty: 2 },
    { title: r`Calculs sur trois événements indépendants`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants et ont pour probabilités respectives $\frac12$, $\frac13$ et $\frac14$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=\frac16$`, r`$P(A\cap B\cap C)=\frac{1}{24}$`, r`$P(A\cup B)=\frac23$`, r`$P(A\cup B\cup C)=\frac{23}{24}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Le contre-exemple des deux pièces`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « les deux pièces donnent des résultats différents ». Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A$, $B$ et $C$ sont mutuellement indépendants.`, r`$A$, $B$ et $C$ sont deux à deux indépendants mais pas mutuellement indépendants.`, r`$A$ et $B$ ne sont pas indépendants.`, r`$P(A\cap B\cap C)=\frac18$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Probabilité d'exactement deux succès`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(C)=0{,}4$. Quelle est la probabilité qu'exactement deux des trois se produisent ?`, type: "numeric", answer: { type: "numeric", value: 0.38 }, difficulty: 3 },
    { title: r`Trouver la probabilité commune`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants et ont la même probabilité $p$. La probabilité qu'aucun ne se produise vaut $\frac18$. Que vaut $p$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac14$`, r`$\frac34$`, r`$\frac18$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Fiabilité d'un système à trois composants`, prompt: r`Un système fonctionne si au moins deux des trois composants $A$, $B$, $C$ fonctionnent. Les pannes des trois composants sont mutuellement indépendantes et chacune a pour probabilité $0{,}1$. Quelle est la probabilité que le système fonctionne ?`, type: "numeric", answer: { type: "numeric", value: 0.972 }, difficulty: 3 },
    { title: r`Exactement deux six avec trois dés`, prompt: r`On lance trois dés équilibrés indépendants. On note $A$, $B$, $C$ les événements « le premier dé donne 6 », « le deuxième dé donne 6 » et « le troisième dé donne 6 ». Quelle est la probabilité qu'exactement deux des trois dés donnent 6 ?`, type: "qcm", options: [r`$\frac{1}{216}$`, r`$\frac{5}{36}$`, r`$\frac{1}{72}$`, r`$\frac{5}{72}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre minimal de pièces pour un seuil`, prompt: r`On lance $n$ pièces équilibrées indépendantes. Quelle est la plus petite valeur de $n$ pour que la probabilité d'obtenir au moins une fois Pile dépasse $0{,}99$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Exactement un événement parmi trois`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=\frac12$, $P(B)=\frac13$ et $P(C)=\frac14$. Quelle est la probabilité qu'exactement l'un des trois se produise ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac18$`, r`$\frac{11}{24}$`, r`$\frac{1}{12}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Quatre événements indépendants et événements contraires`, prompt: r`Quatre événements $A$, $B$, $C$, $D$ sont mutuellement indépendants et ont pour probabilités respectives $\frac12$, $\frac13$, $\frac14$ et $\frac15$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B\cap C\cap D)=\frac{1}{120}$`, r`$P(A\cap B\cap C)=\frac{1}{24}$`, r`$P(\overline{A}\cap\overline{B})=\frac14$`, r`$P(A\cup B\cup C\cup D)=\frac45$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Au moins deux lancers francs réussis`, prompt: r`Un basketteur effectue trois lancers francs indépendants. Il réussit chacun avec la probabilité $0{,}8$. Quelle est la probabilité qu'il en réussisse au moins deux sur les trois ?`, type: "numeric", answer: { type: "numeric", value: 0.896 }, difficulty: 4 },
    { title: r`Stabilité de l'indépendance mutuelle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $A$ et $B\cup C$ sont indépendants.`, r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $B$, $C$ sont mutuellement indépendants.`, r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $A\cap B$ et $C$ sont indépendants.`, r`L'indépendance mutuelle de trois événements se réduit à trois égalités.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s3": [
    { title: r`Aucun des deux événements ne se produit`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}8$ et $P(B)=0{,}7$. Que vaut $P(\overline{A}\cap\overline{B})$ ?`, type: "qcm", options: [r`$0{,}06$`, r`$0{,}56$`, r`$0{,}44$`, r`$0{,}14$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Aucun de trois événements indépendants`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}2$, $P(B)=0{,}3$ et $P(C)=0{,}5$. Que vaut $P(\overline{A}\cap\overline{B}\cap\overline{C})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.28 }, difficulty: 1 },
    { title: r`Contraire du premier, second réalisé`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}4$ et $P(B)=0{,}6$. Que vaut $P(\overline{A}\cap B)$ ?`, type: "qcm", options: [r`$0{,}24$`, r`$0{,}16$`, r`$0{,}36$`, r`$0{,}4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Au moins un événement parmi trois`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants et chacun a pour probabilité $0{,}1$. Quelle est la probabilité qu'au moins l'un des trois se produise ?`, type: "numeric", answer: { type: "numeric", value: 0.271 }, difficulty: 1 },
    { title: r`Propriétés des événements contraires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants.`, r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $\overline{B}$, $\overline{C}$ sont mutuellement indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $P(\overline{A}\cap\overline{B})=P(A)P(B)$.`, r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C))$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Quatre événements de probabilité un tiers`, prompt: r`Quatre événements sont mutuellement indépendants et chacun a pour probabilité $\frac13$. Quelle est la probabilité qu'aucun d'entre eux ne se produise ?`, type: "qcm", options: [r`$\frac{1}{81}$`, r`$\frac{16}{81}$`, r`$\frac{65}{81}$`, r`$\frac{8}{81}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Au moins un événement parmi quatre`, prompt: r`Quatre événements sont mutuellement indépendants et chacun a pour probabilité $0{,}2$. Quelle est la probabilité qu'au moins l'un des quatre se produise ?`, type: "numeric", answer: { type: "numeric", value: 0.5904 }, difficulty: 2 },
    { title: r`Union des événements contraires`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}9$ et $P(B)=0{,}5$. Que vaut $P(\overline{A}\cup\overline{B})$ ?`, type: "qcm", options: [r`$0{,}45$`, r`$0{,}05$`, r`$0{,}5$`, r`$0{,}55$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quatre composants en série`, prompt: r`Un système est formé de quatre composants montés en série : il fonctionne si et seulement si les quatre fonctionnent. Chaque composant fonctionne avec la probabilité $0{,}9$, et les pannes sont mutuellement indépendantes. Quelle est la probabilité que le système fonctionne ?`, type: "numeric", answer: { type: "numeric", value: 0.6561 }, difficulty: 2 },
    { title: r`Calculs avec les contraires de trois événements`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}4$, $P(B)=0{,}5$ et $P(C)=0{,}2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(\overline{A}\cap\overline{B}\cap\overline{C})=0{,}24$`, r`$P(A\cup B\cup C)=0{,}76$`, r`$P(\overline{A}\cap B)=0{,}2$`, r`$P(A\cap\overline{B}\cap C)=0{,}04$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Au moins un témoin dit la vérité`, prompt: r`Trois témoins indépendants disent la vérité avec la probabilité $0{,}8$ chacun. Quelle est la probabilité qu'au moins l'un des trois dise la vérité ?`, type: "qcm", options: [r`$0{,}992$`, r`$0{,}488$`, r`$0{,}512$`, r`$0{,}008$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Au moins une alarme se déclenche`, prompt: r`Quatre alarmes indépendantes se déclenchent chacune avec la probabilité $0{,}9$ en cas d'incendie. Quelle est la probabilité qu'au moins une alarme se déclenche ?`, type: "numeric", answer: { type: "numeric", value: 0.9999 }, difficulty: 3 },
    { title: r`Au moins un six avec trois dés`, prompt: r`On lance trois dés équilibrés indépendants. Quelle est la probabilité qu'au moins un dé donne 6 ?`, type: "qcm", options: [r`$\frac{125}{216}$`, r`$\frac{91}{216}$`, r`$\frac12$`, r`$\frac{215}{216}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Au moins une livraison échoue`, prompt: r`Un livreur effectue trois livraisons indépendantes. Il réussit chacune avec des probabilités respectives $0{,}9$, $0{,}8$ et $0{,}7$. Quelle est la probabilité qu'au moins une livraison échoue ?`, type: "numeric", answer: { type: "numeric", value: 0.496 }, difficulty: 3 },
    { title: r`Deux événements réalisés, le troisième non`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=\frac12$, $P(B)=\frac13$ et $P(C)=\frac14$. Quelle est la probabilité que $A$ et $B$ se produisent et que $C$ ne se produise pas ?`, type: "qcm", options: [r`$\frac{1}{24}$`, r`$\frac14$`, r`$\frac18$`, r`$\frac{1}{12}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre minimal de lancers pour un six`, prompt: r`On lance $n$ fois un dé équilibré. Quelle est la plus petite valeur de $n$ pour que la probabilité d'obtenir au moins un 6 dépasse $0{,}99$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Exactement deux événements sur trois`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}9$, $P(B)=0{,}8$ et $P(C)=0{,}7$. Quelle est la probabilité qu'exactement deux des trois se produisent ?`, type: "qcm", options: [r`$0{,}504$`, r`$0{,}216$`, r`$0{,}126$`, r`$0{,}398$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vérifications dans un système à trois composants indépendants`, prompt: r`Trois événements $A$, $B$, $C$ sont mutuellement indépendants avec $P(A)=0{,}2$, $P(B)=0{,}5$ et $P(C)=0{,}8$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(\overline{A}\cap\overline{B}\cap\overline{C})=0{,}08$`, r`$P(A\cup B\cup C)=0{,}92$`, r`$P(\overline{A}\cap B)=0{,}2$`, r`$P(A\cap B\cap\overline{C})=0{,}02$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Système fonctionnant avec au moins deux composants`, prompt: r`Quatre composants indépendants fonctionnent avec les probabilités respectives $0{,}9$, $0{,}8$, $0{,}7$ et $0{,}6$. Un système fonctionne si au moins deux des quatre composants fonctionnent. Quelle est la probabilité que le système fonctionne ?`, type: "numeric", answer: { type: "numeric", value: 0.9572 }, difficulty: 4 },
    { title: r`Formules des événements contraires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour des événements mutuellement indépendants ?`, type: "multi", options: [r`$P(\overline{A_1}\cap\cdots\cap\overline{A_n})=\prod_{i=1}^{n}(1-P(A_i))$`, r`$P(A_1\cup\cdots\cup A_n)=1-\prod_{i=1}^{n}P(A_i)$`, r`Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.`, r`Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $B$, $\overline{C}$ sont mutuellement indépendants.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s4": [
    { title: r`Deux pièces conditionnées par l'égalité des résultats`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « les deux pièces donnent le même résultat ». Que vaut $P_C(A\cap B)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac14$`, r`$\frac12$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conditionner par la réunion de deux événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}5$ et $P(B)=0{,}25$. On pose $C=A\cup B$. Que vaut $P_C(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Un dé conditionné par l'exclusion du 6`, prompt: r`On lance un dé équilibré. On note $A$ « le résultat est pair », $B$ « le résultat est un multiple de 3 » et $C$ « le résultat est strictement inférieur à 6 ». Que vaut $P_C(A\cap B)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac16$`, r`$\frac{2}{25}$`, r`$\frac15$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Conditionner par « exactement un des deux »`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}2$ et $P(B)=0{,}5$. On pose $C$ l'événement « exactement l'un des deux événements $A$ et $B$ se produit ». Que vaut $P_C(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Stabilité de l'indépendance par conditionnement`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors ils restent indépendants conditionnellement à tout événement $C$ de probabilité non nulle.`, r`Si $A$ et $B$ sont indépendants et $P(C)>0$, il est possible que $P_C(A\cap B)$ diffère de $P_C(A)P_C(B)$.`, r`Si $A$ et $B$ sont indépendants et si $C$ est un événement de probabilité $1$, alors $A$ et $B$ restent indépendants conditionnellement à $C$.`, r`Si $A$ et $B$ sont indépendants, alors $P_C(A\cap B)=P_C(A)P_C(B)$ pour tout événement $C$ tel que $P(C)>0$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 1 },
    { title: r`Conditionner par « au moins une Pile »`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « au moins une pièce donne Pile ». Que vaut $P_C(A)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac14$`, r`$\frac13$`, r`$\frac23$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Réunion conditionnante et intersection`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}5$ et $P(B)=0{,}6$. On pose $C=A\cup B$. Que vaut $P_C(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Conditionner par un événement déjà indépendant`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}4$ et $P(B)=0{,}5$. Sachant que $A$ est réalisé, que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}5$`, r`$0{,}4$`, r`$0{,}8$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart à l'indépendance conditionnelle`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « les deux pièces donnent le même résultat ». Que vaut $P_C(A\cap B)-P_C(A)P_C(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Indépendance conditionnelle possible ou non`, prompt: r`Soient $A$ et $B$ deux événements indépendants et $C$ un événement de probabilité non nulle. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On a toujours $P_C(A\cap B)=P_C(A)P_C(B)$.`, r`Il est possible que $P_C(A\cap B)=P_C(A)P_C(B)$.`, r`Il est possible que $P_C(A\cap B)\neq P_C(A)P_C(B)$.`, r`Conditionner par l'événement certain $\Omega$ conserve l'indépendance de $A$ et $B$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Conditionner par « exactement une Pile »`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « exactement une des deux pièces donne Pile ». Que vaut $P_C(A\cap B)$ ?`, type: "qcm", options: [r`$\frac14$`, r`$0$`, r`$\frac12$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Conditionner par le complément d'une intersection`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}4$ et $P(B)=0{,}5$. On pose $C=\overline{A}\cup\overline{B}$. Que vaut $P_C(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Parité de la somme de deux dés`, prompt: r`On lance deux dés équilibrés indépendants. On note $A$ « le premier dé donne un nombre pair », $B$ « le second dé donne un nombre pair » et $C$ « la somme des deux dés est impaire ». Que vaut $P_C(A\cap B)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac14$`, r`$\frac12$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Conditionner un dé par un seuil`, prompt: r`On lance un dé équilibré. On note $A$ « le résultat est pair », $B$ « le résultat est un multiple de 3 » et $C$ « le résultat est strictement supérieur à 2 ». Que vaut $P_C(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Indépendance conditionnelle avec résultats différents`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « les deux pièces donnent des résultats différents ». Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants sachant $C$.`, r`$P_C(A\cap B)=\frac12$.`, r`$P_C(A)=\frac12$ et $P_C(B)=\frac12$.`, r`$P_C(A\cap B)=P_C(A)P_C(B)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Écart à l'indépendance avec trois pièces`, prompt: r`On lance trois pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la deuxième pièce donne Pile » et $C$ « au moins deux pièces donnent Pile ». Que vaut $P_C(A\cap B)-P_C(A)P_C(B)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.0625 }, difficulty: 4 },
    { title: r`Somme imposée et produit de probabilités conditionnelles`, prompt: r`On lance deux dés équilibrés indépendants. On note $A$ « le premier dé donne 6 », $B$ « le second dé donne 6 » et $C$ « la somme des deux dés vaut 8 ». Sachant que $C$ est réalisé, que vaut le produit $P_C(A)P_C(B)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{25}$`, r`$\frac15$`, r`$\frac16$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Calculs conditionnels avec deux événements indépendants`, prompt: r`Soient $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}4$ et $P(B)=0{,}5$. On pose $C=A\cup B$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(C)=0{,}7$`, r`$P_C(A\cap B)=\frac27$`, r`$P_C(A)=\frac47$`, r`$P_C(B)=\frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Deux pièces biaisées et « au plus une Pile »`, prompt: r`On lance deux pièces indépendantes : la première donne Pile avec la probabilité $0{,}5$ et la seconde avec la probabilité $\frac13$. On note $A$ « la première pièce donne Pile » et $C$ « au plus une des deux pièces donne Pile ». Que vaut $P_C(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Critères d'indépendance conditionnelle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $P(C)>0$, l'égalité $P_C(A\cap B)=P_C(A)P_C(B)$ équivaut à $P(A\cap B\cap C)P(C)=P(A\cap C)P(B\cap C)$.`, r`Si $A$ et $B$ sont indépendants et $P(A)>0$, alors $A$ et $B$ sont indépendants sachant $A$.`, r`Si $A$ et $B$ sont indépendants et $P(A\cup B)>0$, alors $A$ et $B$ ne sont jamais indépendants sachant $A\cup B$.`, r`Si $A$ et $B$ sont indépendants et $P(C)>0$, l'égalité $P_C(A)=P(A)$ entraîne toujours $P_C(B)=P(B)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s5": [
    { title: r`Deux pièces et un contre-exemple de transitivité`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « la première pièce donne Face ». Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants.`, r`$A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, et $A$ et $C$ sont indépendants.`, r`$A$ et $B$ ne sont pas indépendants.`, r`$A$ et $C$ sont indépendants.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intersection de deux lancers indépendants`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile » et $B$ « la seconde pièce donne Pile ». Que vaut $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Transitivité de l'indépendance`, prompt: r`Soient $A$, $B$, $C$ trois événements tels que $A$ et $B$ soient indépendants et que $B$ et $C$ soient indépendants. Peut-on en déduire que $A$ et $C$ sont indépendants ?`, type: "qcm", options: [r`Oui, l'indépendance est transitive.`, r`Non, jamais.`, r`Non, pas nécessairement.`, r`Oui, mais seulement si $B$ est de probabilité non nulle.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Probabilité conditionnelle dans un lien indépendant`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile » et $B$ « la seconde pièce donne Pile ». Que vaut $P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Symétrie et stabilité de l'indépendance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $B$ et $A$ sont indépendants.`, r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.`, r`La relation d'indépendance entre deux événements est symétrique.`, r`Si $A$ et $B$ sont indépendants et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont indépendants.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Insuffisance de deux indépendances successives`, prompt: r`Soient $A$, $B$, $C$ trois événements tels que $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(C)=0{,}3$. On sait que $A$ et $B$ sont indépendants et que $B$ et $C$ sont indépendants. Que peut-on dire de $A$ et $C$ ?`, type: "qcm", options: [r`Ils sont nécessairement indépendants.`, r`Ils sont nécessairement dépendants.`, r`On ne peut pas conclure sans information supplémentaire sur $P(A\cap C)$.`, r`Ils sont nécessairement incompatibles.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Pièces biaisées et second lien indépendant`, prompt: r`On lance deux pièces indépendantes : la première donne Pile avec la probabilité $0{,}6$ et la seconde avec la probabilité $0{,}5$. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « la première pièce donne Face ». Que vaut $P(B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Un dé et deux indépendances`, prompt: r`On lance un dé équilibré. On note $A$ « le résultat est pair », $B$ « le résultat est un multiple de 3 » et $C$ « le résultat appartient à $\{1,2,3\}$ ». Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A$ et $B$ ne sont pas indépendants.`, r`$B$ et $C$ ne sont pas indépendants.`, r`$A$ et $C$ sont indépendants.`, r`$A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Écart au produit dans un cas non transitif`, prompt: r`Soient $A$, $B$, $C$ trois événements avec $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(C)=0{,}25$. On sait que $A$ et $B$ sont indépendants, que $B$ et $C$ sont indépendants et que $P(A\cap C)=0{,}1$. Que vaut $P(A)P(C)-P(A\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 2 },
    { title: r`Vrai ou faux sur la transitivité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont indépendants.`, r`Il existe des événements $A,B,C$ tels que $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants.`, r`L'indépendance mutuelle de $A,B,C$ implique l'indépendance de $A$ et $C$.`, r`Si $A$ et $C$ sont indépendants, alors $A$ et $B$ sont indépendants.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Trois pièces et conditionnement par le premier lancer`, prompt: r`On lance trois pièces équilibrées indépendantes. On note $A$ « les deux premières pièces donnent Pile », $B$ « la troisième pièce donne Pile » et $C$ « la première pièce donne Face ». Que vaut $P_C(A)$ ?`, type: "qcm", options: [r`$\frac14$`, r`$0$`, r`$\frac12$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Deuxième lancer et premier contraire`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « la première pièce donne Face ». Que vaut $P_B(C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Un dé à six faces et trois ensembles`, prompt: r`On lance un dé équilibré et on pose $A=\{1,2,3\}$, $B=\{2,4\}$ et $C=\{1,2,5\}$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$A$ et $B$ ne sont pas indépendants.`, r`$B$ et $C$ ne sont pas indépendants.`, r`$A$ et $B$, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne le sont pas.`, r`$A$, $B$, $C$ sont mutuellement indépendants.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Tirage uniforme de 1 à 10`, prompt: r`On tire au hasard un entier de $1$ à $10$. On note $A=\{1,2,3,4,5\}$, $B=\{2,6\}$ et $C=\{1,2,3,4,7\}$. Que vaut $P(A\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Somme de deux dés et parité du premier`, prompt: r`On lance deux dés équilibrés indépendants. On note $A$ « la somme des deux dés vaut 7 », $B$ « le premier dé donne un nombre pair » et $C$ « la somme des deux dés est paire ». Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$\frac{1}{12}$`, r`$\frac12$`, r`$\frac16$`, r`$\frac13$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Trois attributs dans une population`, prompt: r`Dans une population, $50\,\%$ des personnes possèdent l'attribut $A$, $40\,\%$ possèdent $B$ et $30\,\%$ possèdent $C$. On sait que $A$ et $B$ sont indépendants, que $B$ et $C$ sont indépendants, que $20\,\%$ possèdent $A$ et $C$ et que $8\,\%$ possèdent les trois attributs. Quelle est la probabilité qu'une personne choisie au hasard possède exactement deux des trois attributs ?`, type: "numeric", answer: { type: "numeric", value: 0.28 }, difficulty: 4 },
    { title: r`Inclusion et indépendance`, prompt: r`Soient $A$, $B$, $C$ trois événements tels que $A\subset C$, $P(A)>0$ et $P(C)<1$. On suppose que $A$ et $B$ sont indépendants et que $B$ et $C$ sont indépendants. Que peut-on conclure sur $A$ et $C$ ?`, type: "qcm", options: [r`Ils sont nécessairement indépendants.`, r`Ils ne sont pas indépendants.`, r`Ils sont incompatibles.`, r`On ne peut pas conclure.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Mutuelle, deux à deux et transitivité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont nécessairement indépendants.`, r`L'indépendance mutuelle de $A,B,C$ entraîne l'indépendance de $A$ et $C$.`, r`Si $P(B)=1$, alors $B$ est indépendant de tout événement $A$.`, r`Si $A,B,C$ sont deux à deux indépendants, alors ils sont mutuellement indépendants.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Tirage de 1 à 20 et union`, prompt: r`On tire au hasard un entier de $1$ à $20$. On note $A=\{1,2,\ldots,10\}$, $B=\{1,2,11,12\}$ et $C=\{1,3,4,11,13,14,15,16,17,18\}$. Que vaut $P(A\cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.85 }, difficulty: 4 },
    { title: r`Bilan sur le contre-exemple des deux pièces`, prompt: r`On lance deux pièces équilibrées indépendantes. On note $A$ « la première pièce donne Pile », $B$ « la seconde pièce donne Pile » et $C$ « la première pièce donne Face ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=\frac14$`, r`$P(B\cap C)=\frac14$`, r`$P(A\cap C)=P(A)P(C)$`, r`$A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p10-s6": [
    { title: r`Vrais positifs dans une population dépistée`, prompt: r`Une maladie touche $1\,\%$ de la population. Un test de dépistage a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. On choisit une personne au hasard. Quelle est la probabilité qu'elle soit malade et que son test soit positif ?`, type: "qcm", options: [r`$0{,}0099$`, r`$0{,}01$`, r`$0{,}05$`, r`$0{,}0594$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité qu'un test soit positif`, prompt: r`Une maladie touche $1\,\%$ de la population. Un test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. On choisit une personne au hasard. Quelle est la probabilité que son test soit positif ?`, type: "numeric", answer: { type: "numeric", value: 0.0594 }, difficulty: 1 },
    { title: r`Valeur prédictive positive d'un test`, prompt: r`Une maladie touche $1\,\%$ de la population. Un test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Une personne choisie au hasard a un test positif. Quelle est la probabilité qu'elle soit malade ?`, type: "qcm", options: [r`$\frac{99}{100}$`, r`$\frac16$`, r`$\frac{1}{20}$`, r`$\frac{1}{10}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Faux positifs attendus sur 10 000 personnes`, prompt: r`Une maladie touche $1\,\%$ d'une population de $10\,000$ personnes. Un test de sensibilité $99\,\%$ et de spécificité $95\,\%$ y est appliqué. Combien de sujets sains obtiennent un test positif, en moyenne ?`, type: "numeric", answer: { type: "numeric", value: 495 }, difficulty: 1 },
    { title: r`Sensibilité, spécificité et faux positifs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un test de sensibilité $99\,\%$ signifie que $99\,\%$ des malades sont testés positifs.`, r`La spécificité $95\,\%$ est la probabilité qu'un sujet sain ait un test négatif.`, r`Parmi $10\,000$ personnes avec une prévalence de $1\,\%$, on attend $9\,900$ malades.`, r`Un faux positif est un test positif chez un sujet sain.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Probabilité de positivité pour une prévalence de 2 %`, prompt: r`Une maladie touche $2\,\%$ de la population. Un test a une sensibilité de $90\,\%$ et une spécificité de $95\,\%$. Quelle est la probabilité qu'une personne choisie au hasard ait un test positif ?`, type: "qcm", options: [r`$0{,}018$`, r`$0{,}049$`, r`$0{,}067$`, r`$0{,}09$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur prédictive positive pour une prévalence de 10 %`, prompt: r`Une maladie touche $10\,\%$ de la population. Un test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Sachant que le test est positif, quelle est la probabilité que la personne soit malade ?`, type: "numeric", answer: { type: "numeric", value: 0.6875 }, difficulty: 2 },
    { title: r`Probabilité d'un test positif à prévalence 10 %`, prompt: r`Une maladie touche $10\,\%$ de la population. Un test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Quelle est la probabilité qu'une personne choisie au hasard ait un test positif ?`, type: "qcm", options: [r`$0{,}099$`, r`$0{,}045$`, r`$0{,}6875$`, r`$0{,}144$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Prévalence 5 %, sensibilité 98 %, spécificité 96 %`, prompt: r`Une maladie touche $5\,\%$ de la population. Un test a une sensibilité de $98\,\%$ et une spécificité de $96\,\%$. Quelle est la probabilité qu'une personne choisie au hasard ait un test positif ?`, type: "numeric", answer: { type: "numeric", value: 0.087 }, difficulty: 2 },
    { title: r`Effet de la prévalence sur la valeur prédictive`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La valeur prédictive positive se calcule sans connaître la prévalence.`, r`Si la prévalence augmente, la sensibilité et la spécificité restent inchangées.`, r`Si la prévalence augmente, la valeur prédictive positive augmente, à sensibilité et spécificité fixées.`, r`À prévalence très faible, la plupart des tests positifs peuvent être des faux positifs même avec un bon test.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Valeur prédictive positive avec sensibilité 95 % et spécificité 90 %`, prompt: r`Une maladie touche $1\,\%$ de la population. Un test a une sensibilité de $95\,\%$ et une spécificité de $90\,\%$. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ?`, type: "qcm", options: [r`$\frac{19}{217}$`, r`$\frac{95}{99}$`, r`$\frac{1}{11}$`, r`$\frac{19}{200}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tests positifs attendus sur 100 000 personnes`, prompt: r`Une maladie touche $1\,\%$ d'une population de $100\,000$ personnes. Un test a une sensibilité de $95\,\%$ et une spécificité de $90\,\%$. Combien de tests positifs attend-on en moyenne ?`, type: "numeric", answer: { type: "numeric", value: 10850 }, difficulty: 3 },
    { title: r`Dépistage rare : prévalence 0,5 %, sensibilité 98 %, spécificité 97 %`, prompt: r`Une maladie touche $0{,}5\,\%$ de la population. Un test a une sensibilité de $98\,\%$ et une spécificité de $97\,\%$. Sachant que le test est positif, quelle est la probabilité que la personne soit malade ?`, type: "qcm", options: [r`$\frac{49}{500}$`, r`$\frac{98}{695}$`, r`$\frac{98}{995}$`, r`$\frac{597}{695}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mélange de deux groupes à risques différents`, prompt: r`Dans une population, un tiers des personnes appartient à un groupe où la prévalence d'une maladie est de $20\,\%$, et les deux tiers restants à un groupe où la prévalence est de $2\,\%$. Un test de sensibilité $90\,\%$ et de spécificité $90\,\%$ est appliqué à toute la population. Quelle est la probabilité qu'une personne choisie au hasard ait un test positif ?`, type: "numeric", answer: { type: "numeric", value: 0.164 }, difficulty: 3 },
    { title: r`Deux tests successifs indépendants`, prompt: r`Une maladie touche $1\,\%$ de la population. Un premier test a une sensibilité de $99\,\%$ et une spécificité de $98\,\%$. En cas de résultat positif, on réalise un second test indépendant, de même sensibilité et de même spécificité. Quelle est la probabilité qu'une personne soit malade sachant que les deux tests sont positifs ?`, type: "qcm", options: [r`$\frac{99}{100}$`, r`$\frac16$`, r`$\frac{99}{103}$`, r`$\frac{19}{103}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Taille attendue de la population testée positive`, prompt: r`Une population de $10\,000$ personnes est composée de $20\,\%$ de personnes à risque, chez qui la prévalence d'une maladie est de $5\,\%$, et de $80\,\%$ de personnes à faible risque, chez qui la prévalence est de $0{,}5\,\%$. Un test de sensibilité $96\,\%$ et de spécificité $94\,\%$ est appliqué à tous. Combien de tests positifs attend-on en moyenne ?`, type: "numeric", answer: { type: "numeric", value: 726 }, difficulty: 4 },
    { title: r`Deuxième test après un premier résultat positif`, prompt: r`Une maladie touche $1\,\%$ de la population. Un premier test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Si le premier test est positif, on effectue un second test indépendant de sensibilité $90\,\%$ et de spécificité $90\,\%$. Une personne a obtenu deux tests positifs. Quelle est la probabilité qu'elle soit malade ?`, type: "qcm", options: [r`$\frac{99}{100}$`, r`$\frac{9}{20}$`, r`$\frac{11}{14}$`, r`$\frac{9}{14}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Interprétation chiffrée d'un dépistage à faible prévalence`, prompt: r`Une maladie touche $1\,\%$ de la population. Un test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La probabilité qu'une personne choisie au hasard ait un test positif vaut $0{,}0594$.`, r`Sachant que le test est positif, la probabilité que la personne soit malade vaut $99\,\%$.`, r`Parmi $10\,000$ personnes, on attend $495$ faux positifs et $99$ vrais positifs.`, r`Sachant que le test est positif, la probabilité que la personne soit malade vaut $\frac16$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Nombre attendu de doubles positifs sur 100 000 personnes`, prompt: r`Une maladie touche $1\,\%$ de la population. Un premier test a une sensibilité de $99\,\%$ et une spécificité de $95\,\%$. Quand il est positif, on réalise un second test indépendant de sensibilité $90\,\%$ et de spécificité $90\,\%$. Sur $100\,000$ personnes, combien de personnes obtiennent deux tests positifs en moyenne ?`, type: "numeric", answer: { type: "numeric", value: 1386 }, difficulty: 4 },
    { title: r`Rôle de la prévalence et limite de la valeur prédictive`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Avec une prévalence de $1\,\%$, un test de sensibilité $99\,\%$ et de spécificité $95\,\%$ a une valeur prédictive positive supérieure à $50\,\%$.`, r`À sensibilité et spécificité fixées, la valeur prédictive positive augmente avec la prévalence.`, r`La valeur prédictive positive d'un test ne peut pas être calculée sans connaître la prévalence ou une probabilité a priori.`, r`Quand la prévalence tend vers $0$, la valeur prédictive positive d'un test de sensibilité et de spécificité strictement inférieures à $1$ tend vers $0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s0": [
    { title: r`Calculer une probabilité conditionnelle`, prompt: r`On sait que $P(A)=0{,}5$ et $P(A\cap B)=0{,}3$. Que vaut $100\,P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`Définition du conditionnement`, prompt: r`Pour un événement $A$ tel que $P(A)>0$, que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$\frac{P(A\cap B)}{P(B)}$`, r`$\frac{P(A\cap B)}{P(A)}$`, r`$\frac{P(A)}{P(A\cap B)}$`, r`$P(A)P(B)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Événement contraire conditionné`, prompt: r`Vrai ou faux : si $P(A)>0$, alors $P_A(\overline{B})=1-P_A(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés du conditionnement`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(A)>0$, alors $P_A(B)=\frac{P(A\cap B)}{P(A)}$.`, r`Si $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)$.`, r`$P_A(B)$ existe toujours, même lorsque $P(A)=0$.`, r`Si $P(A)>0$, alors $P_A(\overline{B})=1-P_A(B)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Retrouver une intersection`, prompt: r`On sait que $P(A)=0{,}4$ et $P_A(B)=0{,}25$. Que vaut $100\,P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Intersection et pourcentage`, prompt: r`On sait que $P(A)=0{,}8$ et $P_A(B)=0{,}35$. Que vaut $100\,P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Conditionnement impossible`, prompt: r`Vrai ou faux : si $P(A)=0$, alors $P_A(B)$ n'est pas défini. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Retrouver une probabilité conditionnelle`, prompt: r`On sait que $P(A)=0{,}6$ et $P(A\cap B)=0{,}24$. Que vaut $P_A(B)$ ?`, type: "qcm", options: [r`$0{,}14$`, r`$0{,}24$`, r`$0{,}36$`, r`$0{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Conditionnement et réunion`, prompt: r`On sait que $P(A)=0{,}5$, $P_A(B)=0{,}3$, $P_A(C)=0{,}4$ et $P_A(B\cap C)=0{,}1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}15$.`, r`$P_A(B\cup C)=0{,}6$.`, r`$P(A\cap B\cap C)=0{,}05$.`, r`$P_A(\overline{B})=0{,}3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit de probabilités`, prompt: r`On sait que $P(A)=0{,}25$ et $P_A(B)=0{,}8$. Que vaut $P(A\cap B)$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}05$`, r`$0{,}32$`, r`$1{,}05$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Conditionner par le contraire`, prompt: r`On sait que $P(A)=0{,}7$ et $P(A\cap B)=0{,}42$. Que vaut $P_A(\overline{B})$ ?`, type: "qcm", options: [r`$0{,}42$`, r`$0{,}58$`, r`$0{,}4$`, r`$0{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intersection sous forme de fraction`, prompt: r`On sait que $P(A)=\frac14$ et $P_A(B)=\frac25$. Donner $P(A\cap B)$ sous forme de fraction irréductible.`, type: "short", answer: { type: "short", accepted: ["1/10"] }, difficulty: 3 },
    { title: r`Conditionnelle à partir de l'intersection`, prompt: r`On sait que $P(A\cap B)=0{,}18$ et $P(A)=0{,}3$. Que vaut $100\,P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 3 },
    { title: r`Conditionnement et événements incompatibles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies lorsque $P(A)>0$ ?`, type: "multi", options: [r`Si $A$ et $B$ sont incompatibles, alors $P_A(B)=0$.`, r`$P_A(\overline{B})=1-P_A(B)$.`, r`$P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.`, r`$P_A(B)$ peut être défini même si $P(A)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Réunion conditionnée`, prompt: r`On sait que $P(A)=0{,}5$, $P(A\cap B)=0{,}2$, $P(A\cap C)=0{,}15$ et $P(A\cap B\cap C)=0{,}05$. Que vaut $100\,P_A(B\cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 3 },
    { title: r`Réunion de deux événements conditionnés`, prompt: r`On sait que $P(A)=0{,}6$, $P_A(B)=0{,}5$, $P_A(C)=0{,}4$ et $P_A(B\cap C)=0{,}2$. Que vaut $P_A(B\cup C)$ ?`, type: "qcm", options: [r`$0{,}9$`, r`$0{,}7$`, r`$0{,}5$`, r`$0{,}3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Formule de la réunion`, prompt: r`Vrai ou faux : pour tous événements $B$ et $C$, on a $P_A(B\cup C)=P_A(B)+P_A(C)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Intersection et réunion conditionnées`, prompt: r`On sait que $P(A)=0{,}25$, $P_A(B)=0{,}6$, $P_A(C)=0{,}5$ et $P_A(B\cap C)=0{,}3$. Que vaut $100\,P(A\cap(B\cup C))$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Retrouver la probabilité de l'événement conditionnant`, prompt: r`On sait que $P(A\cap B)=0{,}12$ et $P_A(B)=0{,}3$. Que vaut $P(A)$ ?`, type: "qcm", options: [r`$0{,}036$`, r`$0{,}3$`, r`$0{,}12$`, r`$0{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Triple intersection conditionnée`, prompt: r`On sait que $P(A)=0{,}9$, $P_A(B)=0{,}7$, $P_A(C)=0{,}6$ et $P_A(B\cap C)=0{,}4$. Que vaut $100\,P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s1": [
    { title: r`Poids d'un chemin`, prompt: r`Dans un arbre pondéré, on a $P(A)=0{,}7$ et $P_A(B)=0{,}4$. Que vaut $100\times P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 1 },
    { title: r`Somme des branches issues d'un nœud`, prompt: r`Dans un arbre pondéré, que vaut la somme des probabilités portées par les branches issues d'un même nœud ?`, type: "qcm", options: [r`$0$`, r`$\frac12$`, r`$1$`, r`Cela dépend du nœud.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire la probabilité d'un événement`, prompt: r`Vrai ou faux : dans un arbre pondéré, la probabilité d'un événement $E$ est la somme des poids des chemins qui le réalisent. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Règles de lecture d'un arbre pondéré`, prompt: r`Parmi les affirmations suivantes sur un arbre pondéré, lesquelles sont vraies ?`, type: "multi", options: [r`Le poids d'un chemin est le produit des probabilités portées par ses branches.`, r`La somme des probabilités portées par les branches issues d'un même nœud vaut $1$.`, r`La probabilité d'un événement est la somme des poids des chemins qui le réalisent.`, r`La probabilité d'un événement est le produit des poids des chemins qui le réalisent.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Chemin passant par le contraire`, prompt: r`Dans un arbre pondéré, on a $P(\overline{A})=0{,}35$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $100\times P(\overline{A}\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Probabilité d'une intersection`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}8$ et $P_A(B)=0{,}25$. Que vaut $100\times P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Poids du chemin menant à une intersection`, prompt: r`Vrai ou faux : dans un arbre pondéré, la probabilité de $A\cap B$ s'obtient en multipliant les probabilités portées par les branches du chemin menant à $A$, puis à $B$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Somme des chemins réalisant un événement`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}3$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}5$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}53$`, r`$0{,}18$`, r`$0{,}71$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Deux chemins issus du même nœud`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}5$, $P_A(B)=0{,}2$ et $P_A(\overline{B})=0{,}8$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}1$.`, r`$P(A\cap\overline{B})=0{,}4$.`, r`$P(A\cap B)+P(A\cap\overline{B})=0{,}5$.`, r`$P_A(B)+P_A(\overline{B})=0{,}8$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Compléter une branche`, prompt: r`Dans un arbre pondéré, une branche issue du nœud $A$ porte la probabilité $P_A(B)=0{,}65$. Que vaut $100\times P_A(\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Branche manquante sur un nœud`, prompt: r`Sur un arbre pondéré, deux branches issues du nœud $\overline{A}$ portent les probabilités $P_{\overline{A}}(B)$ et $P_{\overline{A}}(\overline{B})$. On lit $P_{\overline{A}}(B)=0{,}42$. Que vaut $P_{\overline{A}}(\overline{B})$ ?`, type: "qcm", options: [r`$0{,}42$`, r`$0{,}48$`, r`$1{,}42$`, r`$0{,}58$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit ou somme des chemins`, prompt: r`Vrai ou faux : dans un arbre pondéré, la probabilité d'un événement $E$ est le produit des poids des chemins qui le réalisent. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Probabilités composées pour trois événements`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}6$, $P_A(B)=0{,}5$ et $P_{A\cap B}(C)=0{,}4$. Que vaut $100\times P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Reconnaître la formule des probabilités composées`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies lorsque les conditionnements indiqués sont définis ?`, type: "multi", options: [r`$P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.`, r`$P(A\cap B)=P(A)\,P_A(B)$.`, r`$P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ pour tous événements $A$, $B$ et $C$.`, r`$P(A\cap B\cap C)=P(A\cap B)\,P_{A\cap B}(C)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Chemin à trois étages`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}9$, $P_A(B)=0{,}6$ et $P_{A\cap B}(C)=\frac13$. Que vaut $100\times P(A\cap B\cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 3 },
    { title: r`Poids d'un chemin avec événement contraire`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}4$, $P_A(B)=0{,}7$ et $P_{A\cap B}(C)=0{,}5$. Que vaut $100\times P(A\cap B\cap\overline{C})$ ?`, type: "qcm", options: [r`$14$`, r`$28$`, r`$7$`, r`$50$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des branches hors racine`, prompt: r`Vrai ou faux : dans un arbre pondéré, la somme des probabilités portées par les branches issues d'un nœud peut être différente de $1$ lorsque ce nœud n'est pas la racine. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Additionner deux chemins`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}4$, $P_A(B)=0{,}8$ et $P_{\overline{A}}(B)=0{,}3$. Que vaut $100\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 4 },
    { title: r`Somme de deux chemins à trois étages`, prompt: r`Dans un arbre pondéré, on lit $P(A)=0{,}2$, $P_A(B)=0{,}5$, $P_{A\cap B}(C)=0{,}3$ et $P_{A\cap\overline{B}}(C)=0{,}9$. Que vaut $100\times P(A\cap C)$ ?`, type: "qcm", options: [r`$3$`, r`$9$`, r`$24$`, r`$12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule des probabilités composées`, prompt: r`Quelle égalité traduit la formule des probabilités composées pour trois événements, lorsque les conditionnements sont définis ?`, type: "qcm", options: [r`$P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$`, r`$P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$`, r`$P(A\cap B\cap C)=P(A)+P_A(B)+P_{A\cap B}(C)$`, r`$P(A\cap B\cap C)=P(A\cap B)\,P_A(C)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s2": [
    { title: r`Appliquer la formule des probabilités totales`, prompt: r`On a $P(A)=0{,}6$, $P_A(B)=0{,}4$, $P(\overline{A})=0{,}4$ et $P_{\overline{A}}(B)=0{,}5$. Que vaut $100\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 44 }, difficulty: 1 },
    { title: r`Formule des probabilités totales pour deux événements`, prompt: r`Soit $A$ un événement tel que $0<P(A)<1$. Quelle égalité exprime la formule des probabilités totales pour $P(B)$ ?`, type: "qcm", options: [r`$P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$`, r`$P(B)=P(A)\,P_B(A)+P(\overline{A})\,P_{\overline{B}}(A)$`, r`$P(B)=P(A)+P_A(B)$`, r`$P(B)=P(A)\,P_A(B)\times P(\overline{A})\,P_{\overline{A}}(B)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reconnaître la formule des probabilités totales`, prompt: r`Vrai ou faux : si $A$ est un événement tel que $0<P(A)<1$, alors $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formule du crible et événement contraire`, prompt: r`Pour tous événements $A$ et $B$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, r`$P(\overline{A})=1-P(A)$.`, r`$P(A\cup B)=P(A)+P(B)$ pour tous événements $A$ et $B$.`, r`Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calculer une probabilité de réunion`, prompt: r`On sait que $P(A)=0{,}3$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}1$. Que vaut $100\times P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 1 },
    { title: r`Totaliser deux branches`, prompt: r`On a $P(A)=0{,}7$, $P_A(B)=0{,}2$, $P(\overline{A})=0{,}3$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $100\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 2 },
    { title: r`Formule du crible en défaut`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Somme de deux termes conditionnels`, prompt: r`On a $P(A)=0{,}65$, $P_A(B)=0{,}8$, $P(\overline{A})=0{,}35$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}35$`, r`$0{,}52$`, r`$0{,}59$`, r`$0{,}72$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule des probabilités totales avec trois événements`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}5$, $P(A_2)=0{,}3$, $P(A_3)=0{,}2$, et $P_{A_1}(B)=0{,}2$, $P_{A_2}(B)=0{,}4$, $P_{A_3}(B)=0{,}5$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(A_1\cap B)=0{,}1$.`, r`$P(B)=P(A_1)\,P_{A_1}(B)+P(A_2)\,P_{A_2}(B)+P(A_3)\,P_{A_3}(B)$.`, r`$P(B)=0{,}32$.`, r`$P(B)=0{,}2+0{,}4+0{,}5=1{,}1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Événement contraire`, prompt: r`On sait que $P(A)=0{,}18$. Que vaut $100\times P(\overline{A})$ ?`, type: "numeric", answer: { type: "numeric", value: 82 }, difficulty: 2 },
    { title: r`Réunion avec intersection non vide`, prompt: r`On sait que $P(A)=0{,}4$, $P(B)=0{,}7$ et $P(A\cap B)=0{,}25$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}95$`, r`$0{,}85$`, r`$0{,}15$`, r`$1{,}1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formule des probabilités totales générale`, prompt: r`Vrai ou faux : si $A_1,\ldots,A_n$ est une partition de l'univers avec $P(A_i)>0$ pour tout $i$, alors $P(B)=\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Totaliser trois branches`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}2$, $P(A_2)=0{,}5$, $P(A_3)=0{,}3$, et $P_{A_1}(B)=0{,}6$, $P_{A_2}(B)=0{,}1$, $P_{A_3}(B)=0{,}8$. Que vaut $100\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 3 },
    { title: r`Crible et contraire`, prompt: r`On sait que $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cup B)=0{,}8$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(A\cap B)=0{,}3$.`, r`$P(\overline{A})=0{,}4$.`, r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, r`$P(A\cap B)=P(A)+P(B)+P(A\cup B)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Totaliser deux branches pondérées`, prompt: r`On a $P(A)=0{,}25$, $P_A(B)=0{,}4$, $P(\overline{A})=0{,}75$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}1$`, r`$0{,}45$`, r`$0{,}65$`, r`$0{,}55$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Partition en quatre événements`, prompt: r`$A_1$, $A_2$, $A_3$ et $A_4$ forment une partition de l'univers, avec $P(A_1)=0{,}1$, $P(A_2)=0{,}2$, $P(A_3)=0{,}3$, $P(A_4)=0{,}4$, et $P_{A_1}(B)=0{,}5$, $P_{A_2}(B)=0{,}4$, $P_{A_3}(B)=0{,}2$, $P_{A_4}(B)=0{,}1$. Que vaut $100\times P(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 4 },
    { title: r`Réunion et recouvrement partiel`, prompt: r`On sait que $P(A)=0{,}55$, $P(B)=0{,}6$ et $P(A\cap B)=0{,}35$. Que vaut $P(A\cup B)$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}8$`, r`$0{,}9$`, r`$1{,}15$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme ou produit dans les probabilités totales`, prompt: r`Vrai ou faux : dans la formule des probabilités totales, on peut remplacer la somme $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$ par le produit des termes $P(A_i)\,P_{A_i}(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Retrouver une intersection par le crible`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}9$. Que vaut $100\times P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Totaliser trois branches inégales`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}5$, $P(A_2)=0{,}3$, $P(A_3)=0{,}2$, et $P_{A_1}(B)=0{,}6$, $P_{A_2}(B)=0{,}4$, $P_{A_3}(B)=0{,}1$. Que vaut $P(B)$ ?`, type: "qcm", options: [r`$0{,}44$`, r`$0{,}11$`, r`$0{,}3$`, r`$0{,}68$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s3": [
    { title: r`Intersection de deux événements indépendants`, prompt: r`On sait que $P(A)=0{,}4$, $P(B)=0{,}5$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Définition de l'indépendance`, prompt: r`Deux événements $A$ et $B$ sont indépendants si et seulement si :`, type: "qcm", options: [r`$P(A\cap B)=P(A)+P(B)$`, r`$P(A\cap B)=P(A)\,P(B)$`, r`$P(A\cup B)=P(A)\,P(B)$`, r`$P_A(B)=P(A)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Indépendance et probabilité conditionnelle`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants et $P(A)>0$, alors $P_A(B)=P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés de l'indépendance`, prompt: r`Pour tous événements $A$ et $B$ tels que $P(A)>0$ et $P(B)>0$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)\,P(B)$.`, r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.`, r`Si $A$ et $B$ sont incompatibles, alors $A$ et $B$ sont indépendants.`, r`Si $P_A(B)=P(B)$, alors $A$ et $B$ sont indépendants.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Produit des probabilités`, prompt: r`On sait que $P(A)=0{,}3$, $P(B)=0{,}6$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 1 },
    { title: r`Réunion d'événements indépendants`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}4$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 2 },
    { title: r`Incompatibles et indépendants`, prompt: r`Vrai ou faux : si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors $A$ et $B$ sont indépendants. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Tester l'indépendance`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}2$ et $P(A\cap B)=0{,}1$. Que peut-on affirmer ?`, type: "qcm", options: [r`$A$ et $B$ ne sont pas indépendants.`, r`$A$ et $B$ sont incompatibles.`, r`$A$ et $B$ sont indépendants.`, r`$P(A\cup B)=0{,}8$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Exploiter l'indépendance de deux événements`, prompt: r`On sait que $P(A)=0{,}6$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}3$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$A$ et $B$ sont indépendants.`, r`$A$ et $\overline{B}$ sont indépendants.`, r`$P(\overline{A}\cap\overline{B})=0{,}2$.`, r`$P_A(B)=0{,}6$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Indépendance et événements contraires`, prompt: r`On sait que $P(A)=0{,}2$, $P(B)=0{,}5$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(\overline{A}\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Événements incompatibles`, prompt: r`On sait que $P(A)=0{,}4$, $P(B)=0{,}5$ et que $A$ et $B$ sont incompatibles. Que peut-on affirmer ?`, type: "qcm", options: [r`$P(A\cap B)=0{,}2$ et $A$, $B$ sont indépendants.`, r`$P(A\cap B)=0$ et $A$, $B$ sont indépendants.`, r`$P(A\cap B)=0{,}2$ et $A$, $B$ ne sont pas indépendants.`, r`$P(A\cap B)=0$ et $A$, $B$ ne sont pas indépendants.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Contraires d'événements indépendants`, prompt: r`Vrai ou faux : si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Double contraire`, prompt: r`On sait que $P(A)=0{,}8$, $P(B)=0{,}3$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(\overline{A}\cap\overline{B})$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Indépendance mutuelle de trois événements`, prompt: r`$A$, $B$ et $C$ sont des événements de probabilités non nulles. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$A$, $B$ et $C$ sont mutuellement indépendants si et seulement si $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$ et $P(A\cap B\cap C)=P(A)P(B)P(C)$.`, r`Si $A$, $B$ et $C$ sont mutuellement indépendants, alors $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$.`, r`Si $P(A\cap B)=P(A)P(B)$ et $P(A\cap C)=P(A)P(C)$, alors $A$, $B$ et $C$ sont mutuellement indépendants.`, r`Si $A$, $B$ et $C$ sont mutuellement indépendants, alors $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C))$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reconnaître l'indépendance par le conditionnement`, prompt: r`On sait que $P(A)=0{,}7$, $P(B)=0{,}3$ et $P_A(B)=0{,}3$. Que peut-on affirmer ?`, type: "qcm", options: [r`$A$ et $B$ sont indépendants.`, r`$A$ et $B$ ne sont pas indépendants.`, r`$A$ et $B$ sont incompatibles.`, r`$P(A\cup B)=0{,}1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Indépendance et contraire de l'un seulement`, prompt: r`On sait que $P(A)=0{,}6$, $P(B)=0{,}2$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(\overline{A}\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Double contraire de deux événements indépendants`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}6$ et que $A$ et $B$ sont indépendants. Que vaut $100\times P(\overline{A}\cap\overline{B})$ ?`, type: "qcm", options: [r`$20$`, r`$40$`, r`$30$`, r`$80$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Indépendance deux à deux et indépendance mutuelle`, prompt: r`Vrai ou faux : si $A$, $B$ et $C$ sont trois événements tels que $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$ et $P(B\cap C)=P(B)P(C)$, alors $A$, $B$ et $C$ sont mutuellement indépendants. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Comparer probabilité conditionnelle et probabilité`, prompt: r`On sait que $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}3$. Que vaut $100\times P_A(B)$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 4 },
    { title: r`Caractériser l'indépendance mutuelle`, prompt: r`Trois événements $A$, $B$ et $C$ de probabilités non nulles sont mutuellement indépendants si et seulement si :`, type: "qcm", options: [r`$P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ seulement.`, r`Les trois égalités deux à deux suffisent.`, r`Les trois égalités deux à deux et $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ sont vérifiées.`, r`$P(A\cap B)=P(A)\,P(B)$ et $P(A\cap C)=P(A)\,P(C)$ seulement.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s4": [
    { title: r`Appliquer la formule de Bayes`, prompt: r`On sait que $P(A)=0{,}6$, $P_A(B)=0{,}5$, $P(\overline{A})=0{,}4$ et $P_{\overline{A}}(B)=0{,}25$. Que vaut $100\times P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 1 },
    { title: r`Énoncé de la formule de Bayes`, prompt: r`Pour des événements $A$ et $B$ tels que $P(B)>0$, quelle égalité exprime la formule de Bayes pour $P_B(A)$ ?`, type: "qcm", options: [r`$P_B(A)=\frac{P(A)\,P_A(B)}{P(A)+P_A(B)}$`, r`$P_B(A)=P(A)\,P_A(B)$`, r`$P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$`, r`$P_B(A)=\frac{P(\overline{A})\,P_{\overline{A}}(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dénominateur de la formule de Bayes`, prompt: r`Vrai ou faux : si $P(B)>0$, le dénominateur de la formule $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$ est égal à $P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés de la formule de Bayes`, prompt: r`Pour des événements $A$ et $B$ tels que $P(B)>0$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P_B(A)=\frac{P(A\cap B)}{P(B)}$.`, r`$P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.`, r`La formule de Bayes permet de calculer $P_B(A)$ à partir de $P_A(B)$ et de $P_{\overline{A}}(B)$.`, r`$P_B(A)=P_A(B)$ pour tous événements $A$ et $B$ de probabilité non nulle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Inverser le conditionnement`, prompt: r`On sait que $P(A)=0{,}4$, $P_A(B)=0{,}5$, $P(\overline{A})=0{,}6$ et $P_{\overline{A}}(B)=0{,}5$. Que vaut $100\times P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 1 },
    { title: r`Bayes avec des probabilités conditionnelles différentes`, prompt: r`On sait que $P(A)=0{,}6$, $P_A(B)=0{,}3$, $P(\overline{A})=0{,}4$ et $P_{\overline{A}}(B)=0{,}8$. Que vaut $100\times P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 2 },
    { title: r`Condition d'application de la formule de Bayes`, prompt: r`Vrai ou faux : la formule de Bayes permet de calculer $P_B(A)$ même lorsque $P(B)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Calculer une probabilité a posteriori`, prompt: r`On sait que $P(A)=0{,}5$, $P_A(B)=0{,}4$, $P(\overline{A})=0{,}5$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}2$`, r`$0{,}6$`, r`$0{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Bayes avec une partition de trois événements`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}5$, $P(A_2)=0{,}3$, $P(A_3)=0{,}2$, et $P_{A_1}(B)=0{,}4$, $P_{A_2}(B)=0{,}6$, $P_{A_3}(B)=0{,}2$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(B)=0{,}42$.`, r`$P_B(A_1)=\frac{10}{21}$.`, r`Le dénominateur de la formule de Bayes est $\sum_{i=1}^3 P(A_i)\,P_{A_i}(B)$.`, r`$P_B(A_1)+P_B(A_2)+P_B(A_3)=0{,}42$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer $P_B(A)$ par le numérateur`, prompt: r`On sait que $P(B)=0{,}65$ et $P(A\cap B)=0{,}26$. Que vaut $100\times P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Bayes avec des pourcentages`, prompt: r`On sait que $P(A)=0{,}7$, $P_A(B)=0{,}2$, $P(\overline{A})=0{,}3$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}14$`, r`$0{,}32$`, r`$0{,}6$`, r`$0{,}4375$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dénominateur et probabilités totales`, prompt: r`Vrai ou faux : dans la formule de Bayes pour une partition, le dénominateur est la somme $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$, qui est égale à $P(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Bayes pour la première branche d'une partition`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}5$, $P(A_2)=0{,}3$, $P(A_3)=0{,}2$, et $P_{A_1}(B)=0{,}6$, $P_{A_2}(B)=0{,}2$, $P_{A_3}(B)=0{,}2$. Que vaut $100\times P_B(A_1)$ ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 3 },
    { title: r`Formules de Bayes pour une partition`, prompt: r`Pour une partition $A_1,\ldots,A_n$ de l'univers et un événement $B$ tel que $P(B)>0$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P_B(A_k)=\frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}$.`, r`Le dénominateur $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$ est égal à $P(B)$.`, r`$P_B(A_k)=P(A_k)\,P_{A_k}(B)$.`, r`$\sum_{k=1}^n P_B(A_k)=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Comparer numérateur et dénominateur`, prompt: r`On sait que $P(A)=0{,}5$, $P_A(B)=0{,}3$, $P(\overline{A})=0{,}5$ et $P_{\overline{A}}(B)=0{,}7$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}7$`, r`$0{,}3$`, r`$0{,}15$`, r`$0{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Bayes pour la deuxième branche`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}4$, $P(A_2)=0{,}4$, $P(A_3)=0{,}2$, et $P_{A_1}(B)=0{,}5$, $P_{A_2}(B)=0{,}25$, $P_{A_3}(B)=0{,}5$. Que vaut $100\times P_B(A_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Bayes avec des poids égaux`, prompt: r`On sait que $P(A)=0{,}5$, $P_A(B)=0{,}6$, $P(\overline{A})=0{,}5$ et $P_{\overline{A}}(B)=0{,}2$. Que vaut $P_B(A)$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}4$`, r`$0{,}75$`, r`$0{,}6$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Symétrie des conditionnements`, prompt: r`Vrai ou faux : pour tous événements $A$ et $B$ tels que $P(A)>0$ et $P(B)>0$, on a $P_B(A)=P_A(B)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Bayes avec un numérateur minoritaire`, prompt: r`On sait que $P(A)=0{,}8$, $P_A(B)=0{,}1$, $P(\overline{A})=0{,}2$ et $P_{\overline{A}}(B)=0{,}6$. Que vaut $100\times P_B(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 4 },
    { title: r`Bayes pour la première branche`, prompt: r`$A_1$, $A_2$ et $A_3$ forment une partition de l'univers, avec $P(A_1)=0{,}4$, $P(A_2)=0{,}2$, $P(A_3)=0{,}4$, et $P_{A_1}(B)=0{,}5$, $P_{A_2}(B)=0{,}5$, $P_{A_3}(B)=0{,}25$. Que vaut $P_B(A_1)$ ?`, type: "qcm", options: [r`$0{,}5$`, r`$0{,}2$`, r`$0{,}4$`, r`$0{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "1re-probabilites-conditionnelles-p11-s5": [
    { title: r`Issue dans un ordre fixé`, prompt: r`On répète $3$ fois une même expérience, de façon indépendante, avec $P(A)=0{,}4$ à chaque fois. Que vaut $1000$ fois la probabilité d'une issue comportant exactement deux fois $A$ dans un ordre fixé ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 1 },
    { title: r`Probabilité d'une issue dans un ordre fixé`, prompt: r`Dans un schéma de $n$ épreuves identiques et indépendantes avec $P(A)=p$, une issue comportant $k$ fois $A$ dans un ordre fixé a pour probabilité :`, type: "qcm", options: [r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$p^k$`, r`$p^k(1-p)^{n-k}$`, r`$p^k(1-p)^k$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formule de l'issue ordonnée`, prompt: r`Vrai ou faux : si $A$ est réalisé $k$ fois dans un ordre fixé au cours de $n$ épreuves identiques et indépendantes de probabilité de succès $p$, alors la probabilité de cette issue est $p^k(1-p)^{n-k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules de la répétition d'expériences`, prompt: r`On répète $n$ fois une même expérience, de façon indépendante, avec $P(A)=p$ à chaque épreuve. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La probabilité d'une issue comportant $k$ fois $A$ dans un ordre fixé est $p^k(1-p)^{n-k}$.`, r`La probabilité d'avoir exactement $k$ fois $A$ est $\binom{n}{k}p^k(1-p)^{n-k}$.`, r`La probabilité d'avoir au moins une fois $A$ est $1-(1-p)^n$.`, r`La probabilité d'avoir exactement $k$ fois $A$ est $p^k(1-p)^{n-k}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Au moins une fois sur quatre épreuves`, prompt: r`On répète $4$ fois une expérience de façon indépendante, avec $P(A)=0{,}1$ à chaque fois. Que vaut $10000$ fois la probabilité que $A$ se réalise au moins une fois ?`, type: "numeric", answer: { type: "numeric", value: 3439 }, difficulty: 1 },
    { title: r`Exactement deux fois sur trois épreuves`, prompt: r`On répète $3$ fois une expérience de façon indépendante, avec $P(A)=0{,}5$. Que vaut $1000$ fois la probabilité que $A$ se réalise exactement deux fois ?`, type: "numeric", answer: { type: "numeric", value: 375 }, difficulty: 2 },
    { title: r`Oublier le coefficient binomial`, prompt: r`Vrai ou faux : pour $n$ épreuves identiques et indépendantes avec $P(A)=p$, la probabilité que $A$ se réalise exactement $k$ fois est $p^k(1-p)^{n-k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Exactement deux fois avec $p=0{,}4$`, prompt: r`On répète $3$ fois une expérience de façon indépendante, avec $P(A)=0{,}4$. Que vaut la probabilité que $A$ se réalise exactement deux fois ?`, type: "qcm", options: [r`$0{,}096$`, r`$0{,}288$`, r`$0{,}384$`, r`$0{,}144$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Pile ou face répété`, prompt: r`On répète $4$ fois une expérience de façon indépendante, avec $P(A)=0{,}5$ à chaque épreuve. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La probabilité d'obtenir exactement deux fois $A$ est $\frac{6}{16}$.`, r`La probabilité d'obtenir au moins une fois $A$ est $\frac{15}{16}$.`, r`La probabilité d'une issue comportant deux fois $A$ dans un ordre fixé est $\frac{1}{16}$.`, r`La probabilité d'obtenir exactement deux fois $A$ est $\frac{1}{16}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Au moins une fois sur trois épreuves`, prompt: r`On répète $3$ fois une expérience de façon indépendante, avec $P(A)=0{,}2$ à chaque fois. Que vaut $1000$ fois la probabilité que $A$ se réalise au moins une fois ?`, type: "numeric", answer: { type: "numeric", value: 488 }, difficulty: 2 },
    { title: r`Coefficient binomial`, prompt: r`Pour un entier $n\ge 1$ et un entier $k$ tel que $0\le k\le n$, le coefficient $\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$\frac{n!}{k!}$`, r`$\frac{k!}{n!(n-k)!}$`, r`$\frac{n!}{(n-k)!}$`, r`$\frac{n!}{k!(n-k)!}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Formule du « au moins une fois »`, prompt: r`Vrai ou faux : la probabilité que $A$ se réalise au moins une fois en $n$ épreuves identiques et indépendantes de probabilité $p$ est $1-(1-p)^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Au moins une fois sur quatre épreuves avec $p=0{,}3$`, prompt: r`On répète $4$ fois une expérience de façon indépendante, avec $P(A)=0{,}3$ à chaque fois. Que vaut $10000$ fois la probabilité que $A$ se réalise au moins une fois ?`, type: "numeric", answer: { type: "numeric", value: 7599 }, difficulty: 3 },
    { title: r`Tirages avec ou sans remise`, prompt: r`Dans le cas d'un schéma de $n$ épreuves identiques et indépendantes ou de tirages dans une urne, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Effectuer des tirages sans remise dans une urne ne revient pas à répéter des expériences identiques et indépendantes.`, r`La formule $\binom{n}{k}p^k(1-p)^{n-k}$ ne s'applique pas à des tirages sans remise.`, r`Deux tirages successifs sans remise dans une urne sont indépendants.`, r`Dans un schéma de $n$ épreuves identiques et indépendantes, la probabilité d'obtenir au moins une fois $A$ est $1-(1-p)^n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Exactement deux fois sur cinq épreuves`, prompt: r`On répète $5$ fois une expérience de façon indépendante, avec $P(A)=0{,}2$. Que vaut la probabilité que $A$ se réalise exactement deux fois ?`, type: "qcm", options: [r`$0{,}2048$`, r`$0{,}0512$`, r`$0{,}02048$`, r`$0{,}4096$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Exactement trois fois sur cinq épreuves`, prompt: r`On répète $5$ fois une expérience de façon indépendante, avec $P(A)=0{,}2$. Que vaut $10000$ fois la probabilité que $A$ se réalise exactement trois fois ?`, type: "numeric", answer: { type: "numeric", value: 512 }, difficulty: 4 },
    { title: r`Au moins une fois sur quatre lancers`, prompt: r`On répète $4$ fois une expérience de façon indépendante, avec $P(A)=0{,}5$ à chaque épreuve. Que vaut la probabilité que $A$ se réalise au moins une fois ?`, type: "qcm", options: [r`$\frac{1}{16}$`, r`$\frac{4}{16}$`, r`$\frac{15}{16}$`, r`$\frac{16}{15}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Tirages sans remise et indépendance`, prompt: r`Vrai ou faux : deux tirages successifs sans remise dans une urne sont des expériences identiques et indépendantes, de sorte que l'on peut appliquer la formule $\binom{n}{k}p^k(1-p)^{n-k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Au moins une fois sur trois épreuves avec $p=0{,}3$`, prompt: r`On répète $3$ fois une expérience de façon indépendante, avec $P(A)=0{,}3$ à chaque fois. Que vaut $1000$ fois la probabilité que $A$ se réalise au moins une fois ?`, type: "numeric", answer: { type: "numeric", value: 657 }, difficulty: 4 },
    { title: r`Exactement deux fois sur quatre épreuves`, prompt: r`On répète $4$ fois une expérience de façon indépendante, avec $P(A)=0{,}4$. Que vaut la probabilité que $A$ se réalise exactement deux fois ?`, type: "qcm", options: [r`$0{,}0576$`, r`$0{,}3456$`, r`$0{,}1536$`, r`$0{,}2304$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-probabilites-conditionnelles-p0-s0": [
    r`**Étape 1 — Réduire l'univers à l'information reçue.**
Un jeu de $32$ cartes contient $8$ cœurs. Sachant que la carte est un cœur, les issues possibles sont donc ces $8$ cœurs, et elles restent équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi les $8$ cœurs, il y a exactement un roi : le roi de cœur. La probabilité conditionnelle vaut donc
$$P_{\text{cœur}}(\text{roi})=\frac18.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie l'information « la carte est un cœur », la proposition C compte les rois toutes couleurs confondues, et la proposition D utilise un univers de $13$ cartes par couleur au lieu de $8$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac18$ ».`,
    r`**Étape 1 — Identifier les issues possibles.**
Un dé équilibré donne les issues $1,2,3,4,5,6$. L'information « le résultat est strictement supérieur à $4$ » restreint l'univers à $\{5\,;\,6\}$, avec deux issues équiprobables.

**Étape 2 — Compter l'issue favorable.**
Parmi ces deux issues, une seule vaut $6$. La probabilité conditionnelle est donc
$$\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La probabilité cherchée vaut $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Traduire l'indépendance.**
Deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)P(B)$. Comme $P(A)>0$, on peut diviser par $P(A)$ :
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{P(A)P(B)}{P(A)}=P(B).$$

**Étape 2 — Interpréter.**
Apprendre que $A$ est réalisé ne modifie donc pas la probabilité de $B$ : c'est exactement le sens de l'indépendance. L'information reçue est « muette » vis-à-vis de $B$.

**Étape 3 — Conclure.**
L'égalité $P_A(B)=P(B)$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Restreindre l'univers aux boules rouges.**
L'information « la boule est rouge » limite les issues possibles aux $5$ boules rouges, qui sont équiprobables.

**Étape 2 — Compter les boules favorables.**
Parmi ces $5$ boules rouges, $2$ portent le numéro $2$. La probabilité conditionnelle vaut donc
$$P_{\text{rouge}}(\text{numéro }2)=\frac25=0{,}4.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}4$.

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Lire l'ordre des symboles.**
La notation $P_A(B)$ se lit « probabilité de $B$ sachant $A$ ». L'événement écrit en indice, ici $A$, est l'information reçue ; celui qui est entre parenthèses, ici $B$, est l'événement dont on cherche la probabilité.

**Étape 2 — Donner la formule.**
Pour $P(A)>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est la probabilité de l'intersection, la proposition B renverse l'information et la condition, et la proposition D commet la même erreur en inversant les rôles. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $P_A(B)$ ».`,
    r`**Étape 1 — Identifier l'information et l'événement étudié.**
On sait déjà que l'élève choisi est une fille. La question demande la probabilité qu'elle fasse du latin parmi les filles. L'énoncé donne directement cette proportion : $30\%$ des filles font du latin.

**Étape 2 — Traduire en probabilité conditionnelle.**
Si $F$ est l'événement « l'élève est une fille » et $L$ l'événement « l'élève fait du latin », alors
$$P_F(L)=0{,}3.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}3$. Le $60\%$ de filles dans le lycée n'intervient pas, car on conditionne déjà par le fait d'être une fille.

> **Conclusion.** On obtient $\boxed{0{,}3}$.`,
    r`**Étape 1 — Citer la formule du conditionnement.**
Pour $P(A)>0$, on a
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$

**Étape 2 — Remplacer par les valeurs.**
On obtient
$$P_A(B)=\frac{0{,}1}{0{,}4}=\frac14=0{,}25.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A recopie $P(A)$, la proposition C recopie $P(A\cap B)$ et la proposition D multiplie les deux probabilités au lieu de diviser. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}25$ ».`,
    r`**Étape 1 — Écrire les deux probabilités conditionnelles.**
Pour $P(A)>0$ et $P(B)>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)},\qquad P_B(A)=\frac{P(A\cap B)}{P(B)}.$$

**Étape 2 — Comparer.**
Les deux quotients ont le même numérateur mais des dénominateurs différents. Ils ne sont égaux que si $P(A)=P(B)$. Par exemple, avec $P(A)=0{,}5$, $P(B)=0{,}25$ et $P(A\cap B)=0{,}1$, on obtient $P_A(B)=0{,}2$ et $P_B(A)=0{,}4$.

**Étape 3 — Conclure.**
L'égalité n'est pas vraie en général : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lister les issues favorables à la somme $8$.**
Avec deux dés équilibrés, les couples ordonnés donnant $8$ sont
$$(2,6),\,(3,5),\,(4,4),\,(5,3),\,(6,2).$$
Il y a donc $5$ issues possibles, équiprobables.

**Étape 2 — Compter celles qui contiennent un $6$.**
Parmi ces $5$ issues, deux contiennent un $6$ : $(2,6)$ et $(6,2)$. La probabilité conditionnelle vaut donc
$$\frac25=0{,}4.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}4$.

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Vérifier la formule de définition.**
Pour $P(A)>0$, $P_A(B)=\frac{P(A\cap B)}{P(A)}$ : la proposition A est vraie.

**Étape 2 — Vérifier les deux cas particuliers.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$, donc $P(A\cap B)=0$ et $P_A(B)=0$ : la proposition B est vraie. Si $A$ et $B$ sont indépendants, la définition même donne $P(A\cap B)=P(A)P(B)$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $A$ et $B$ sont incompatibles et de probabilités non nulles, alors $P(A\cap B)=0$ tandis que $P(A)P(B)>0$. Ils ne sont donc pas indépendants ; au contraire, savoir que $A$ est réalisé interdit $B$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)>0$, alors $P_A(B)=\frac{P(A\cap B)}{P(A)}$. », la proposition B : « Si $A$ et $B$ sont incompatibles et $P(A)>0$, alors $P_A(B)=0$. » et la proposition C : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. ».`,
    r`**Étape 1 — Compter les figures et les figures de cœur.**
Dans un jeu de $32$ cartes, il y a $4$ couleurs et $8$cartes par couleur. Les figures sont le roi, la dame et le valet : il y a donc $4\times3=12$ figures. Parmi elles, $3$ sont des cœurs (roi, dame et valet de cœur).

**Étape 2 — Appliquer la formule.**
On a donc
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac{3}{12}=\frac14=0{,}25.$$

**Étape 3 — Conclure.**
La probabilité conditionnelle cherchée est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer $P(A\cap B)$ par la formule du crible.**
On sait que
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$
Donc $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}6+0{,}5-0{,}8=0{,}3$.

**Étape 2 — Calculer la probabilité conditionnelle.**
Comme $P(A)=0{,}6>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}3}{0{,}6}=\frac12=0{,}5.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $P(A\cap B)$ et non le quotient, la proposition B recopie $P(A)$, et la proposition C recopie la réunion. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}5$ ».`,
    r`**Étape 1 — Utiliser la définition de l'indépendance.**
L'énoncé donne $P(A\cap B)=P(A)P(B)$ avec $P(A)>0$. En divisant par $P(A)$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{P(A)P(B)}{P(A)}=P(B).$$

**Étape 2 — Interpréter.**
Conditionner par $A$ ne modifie pas la probabilité de $B$. C'est précisément ce que signifie l'indépendance : l'information apportée par $A$ est sans effet sur $B$.

**Étape 3 — Conclure.**
L'égalité $P_A(B)=P(B)$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire les données.**
Notons $V$ l'événement « l'élève possède un vélo » et $C$ l'événement « l'élève possède un casque ». On a $P(V)=0{,}40$ et $P(V\cap C)=0{,}25$.

**Étape 2 — Appliquer la formule du conditionnement.**
On cherche $P_V(C)$ :
$$P_V(C)=\frac{P(V\cap C)}{P(V)}=\frac{0{,}25}{0{,}40}=\frac{25}{40}=\frac58=0{,}625.$$

**Étape 3 — Conclure.**
Sachant que l'élève possède un vélo, la probabilité qu'il possède un casque vaut $0{,}625$.

> **Conclusion.** On obtient $\boxed{0{,}625}$.`,
    r`**Étape 1 — Calculer $P_A(B)$.**
On a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}2}{0{,}5}=\frac25=0{,}4$. La proposition A est vraie.

**Étape 2 — Calculer $P_B(A)$ et tester l'indépendance.**
On a $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}2}{0{,}4}=\frac12=0{,}5$. La proposition B est vraie. De plus $P(A)P(B)=0{,}5\times0{,}4=0{,}2=P(A\cap B)$, donc $A$ et $B$ sont indépendants : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Les événements $A$ et $B$ seraient incompatibles si $A\cap B=\varnothing$, ce qui donnerait $P(A\cap B)=0$. Or $P(A\cap B)=0{,}2\ne0$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_A(B)=0{,}4$ », la proposition B : « $P_B(A)=0{,}5$ » et la proposition C : « $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Décrire les issues conditionnées.**
Les boules sont distinctes. Les tirages de deux boules de couleurs différentes sont les couples formés d'une boule rouge et d'une boule bleue : il y en a $4\times2=8$. Conditionnellement à l'information « couleurs différentes », ces $8$ paires sont équiprobables.

**Étape 2 — Compter les paires de même numéro.**
Les numéros égaux possibles sont $1$ et $2$, ce qui donne les paires (rouge $1$, bleue $1$) et (rouge $2$, bleue $2$), soit $2$ paires favorables.

**Étape 3 — Calculer la probabilité.**
La probabilité conditionnelle vaut donc
$$\frac{2}{8}=\frac14=0{,}25.$$

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer la probabilité que le test soit positif.**
Notons $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». On a $P(M)=0{,}1$, $P_M(T)=0{,}9$ et $P_{\overline{M}}(T)=0{,}1$. La formule des probabilités totales donne
$$P(T)=P(M\cap T)+P(\overline{M}\cap T)=0{,}1\times0{,}9+0{,}9\times0{,}1=0{,}09+0{,}09=0{,}18.$$

**Étape 2 — Calculer la probabilité conditionnelle.**
On cherche $P_T(M)$ :
$$P_T(M)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}09}{0{,}18}=\frac12=0{,}5.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
$0{,}9$ est la sensibilité du test, $0{,}1$ la proportion de malades, et $0{,}09$ la probabilité d'être malade et positive. Aucune ne correspond à $P_T(M)$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}5$ ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
Si $A$ et $B$ sont incompatibles, alors $P(A\cap B)=0$. S'ils sont de probabilités non nulles, $P(A)>0$ et $P(B)>0$, donc $P(A)P(B)>0$.

**Étape 2 — Comparer.**
On a donc $P(A\cap B)=0\ne P(A)P(B)$. La condition d'indépendance n'est pas remplie. Bien plus, savoir que $A$ est réalisé rend $B$ impossible : $P_A(B)=0$, ce qui est très différent de $P(B)>0$.

**Étape 3 — Conclure.**
Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lister les issues de somme $6$.**
Les couples ordonnés donnant $6$ sont
$$(1,5),\,(2,4),\,(3,3),\,(4,2),\,(5,1).$$
Il y a $5$ issues possibles, équiprobables sous la condition « somme égale à $6$ ».

**Étape 2 — Compter celles où le premier dé dépasse le second.**
Parmi ces issues, le premier résultat est strictement supérieur au second pour $(4,2)$ et $(5,1)$, soit $2$ issues favorables.

**Étape 3 — Calculer.**
La probabilité conditionnelle vaut donc
$$\frac25=0{,}4.$$

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Conditionnellement à $A$ avec $P(A)>0$, $B$ et $\overline{B}$ sont des événements contraires. Donc $P_A(\overline{B})=1-P_A(B)$, soit $P_A(B)+P_A(\overline{B})=1$. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Si $P_A(B)>P(B)$, alors $\frac{P(A\cap B)}{P(A)}>P(B)$, donc $P(A\cap B)>P(A)P(B)$. Comme $P(B)>0$ (sinon $P_A(B)=0$ ne pourrait pas être strictement supérieur à $P(B)$), on divise par $P(B)$ : $P_B(A)=\frac{P(A\cap B)}{P(B)}>P(A)$. B est vraie.

**Étape 3 — Vérifier C et écarter D.**
Si $A$ et $B$ sont indépendants, alors $P(\overline{A}\cap\overline{B})=1-P(A\cup B)=1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))=P(\overline{A})P(\overline{B})$ : C est vraie. Enfin, si $A$ et $B$ sont incompatibles, $P_A(B)=0$ et $P_A(\overline{B})=1-P_A(B)=1$, donc elles ne sont pas égales : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $P(A)>0$ et tout événement $B$, $P_A(B)+P_A(\overline{B})=1$. », la proposition B : « Si $P_A(B)>P(B)$, alors $P_B(A)>P(A)$. » et la proposition C : « Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. ».`,
  ],
  "1re-probabilites-conditionnelles-p1-s0": [
    r`**Étape 1 — Relire la définition de l'intersection.**
L'événement $A\cap B$ est réalisé lorsque $A$ et $B$ sont réalisés simultanément. Il faut donc chercher les issues présentes à la fois dans $A=\{1\,;\,2\,;\,3\}$ et dans $B=\{3\,;\,4\}$.

**Étape 2 — Déterminer les issues communes.**
La seule issue commune aux deux ensembles est $3$. Ainsi
$$A\cap B=\{3\}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $A\setminus B$, la proposition C donne la réunion $A\cup B=\{1\,;\,2\,;\,3\,;\,4\}$, et la proposition D correspondrait à des événements incompatibles, ce qui n'est pas le cas ici.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\}$ ».`,
    r`**Étape 1 — Identifier les deux événements.**
Les issues de $A$ sont $2$, $4$ et $6$ ; celles de $B$ sont $5$ et $6$. Une issue réalise $A\cap B$ si elle appartient aux deux ensembles à la fois.

**Étape 2 — Compter les issues communes.**
La seule issue commune est $6$ : en effet $2$ et $4$ ne sont pas dans $B$, et $5$ n'est pas dans $A$. Donc
$$A\cap B=\{6\},\qquad \operatorname{card}(A\cap B)=1.$$

**Étape 3 — Conclure.**
Une seule issue, le $6$, réalise simultanément $A$ et $B$. La réponse est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.**
Deux événements $A$ et $B$ sont incompatibles lorsque aucun résultat de l'expérience ne peut les réaliser en même temps, c'est-à-dire lorsque leur intersection est vide.

**Étape 2 — Traduire en ensembles.**
L'ensemble des issues réalisant simultanément $A$ et $B$ est précisément $A\cap B$. L'incompatibilité signifie donc exactement
$$A\cap B=\varnothing.$$

**Étape 3 — Conclure.**
L'affirmation est vraie. Attention toutefois : deux événements incompatibles ne sont pas nécessairement contraires, car leur réunion n'est pas forcément tout l'univers.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Lister les issues de chaque événement.**
On a $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{2\,;\,4\,;\,6\}$. La réunion $A\cup B$ réunit les issues qui appartiennent à $A$ ou à $B$, sans répéter les issues communes.

**Étape 2 — Écrire la réunion.**
On obtient
$$A\cup B=\{1\,;\,2\,;\,3\,;\,4\,;\,6\}.$$
Cette réunion contient $5$ issues. On peut aussi calculer $\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)=4+3-2=5$.

**Étape 3 — Conclure.**
Cinq issues appartiennent à $A\cup B$. La réponse est $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Caractériser l'événement contraire.**
On lance un dé équilibré, donc $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. L'événement « obtenir au moins $5$ » est $E=\{5\,;\,6\}$. Son contraire est le complémentaire de $E$ dans $\Omega$.

**Étape 2 — Écrire le complémentaire.**
On retire $5$ et $6$ de l'univers :
$$\overline{E}=\{1\,;\,2\,;\,3\,;\,4\}.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A est l'événement de départ, la proposition B oublie le $6$, et la proposition C ne garde que $6$, qui est un cas particulier et non le contraire. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\{1\,;\,2\,;\,3\,;\,4\}$ ».`,
    r`**Étape 1 — Compter séparément les cœurs et les figures.**
Un jeu de $32$ cartes contient $8$ cœurs. Il contient $4$ couleurs et $3$ figures par couleur, soit $12$ figures.

**Étape 2 — Retrancher les issues comptées deux fois.**
Les cartes qui sont à la fois un cœur et une figure sont le roi, la dame et le valet de cœur, soit $3$ cartes. La formule du crible donne
$$\operatorname{card}(A\cup B)=8+12-3=17.$$

**Étape 3 — Conclure.**
Dix-sept issues réalisent $A\cup B$ : $8$ cœurs dont $3$ figures et $9$ figures non cœur. La réponse est $17$.

> **Conclusion.** On obtient $\boxed{17}$.`,
    r`**Étape 1 — Relier la proposition A à la réunion.**
Les événements $A$ et $B$ sont réalisés simultanément ou l'un au moins, et l'événement contraire de « l'un au moins est réalisé » est « aucun des deux n'est réalisé ».

**Étape 2 — Traduire avec les complémentaires.**
« Aucun des deux n'est réalisé » signifie que $A$ n'est pas réalisé et que $B$ n'est pas réalisé, c'est-à-dire $\overline{A}\cap\overline{B}$. On a donc
$$\overline{A\cup B}=\overline{A}\cap\overline{B}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : le complémentaire d'une réunion est une intersection. La proposition B ne correspond à rien de général, et la proposition D recopie la réunion elle-même. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{A}\cap\overline{B}$ ».`,
    r`**Étape 1 — Rappeler la définition d'événements contraires.**
Deux événements $A$ et $B$ sont contraires lorsque $B=\overline{A}$, c'est-à-dire lorsque $A\cup B=\Omega$ et $A\cap B=\varnothing$.

**Étape 2 — Vérifier l'incompatibilité.**
La seconde condition $A\cap B=\varnothing$ signifie précisément que $A$ et $B$ sont incompatibles : aucune issue ne peut réaliser $A$ et $B$ en même temps.

**Étape 3 — Conclure.**
Deux événements contraires sont donc toujours incompatibles. La réciproque est fausse : deux événements incompatibles ne recouvrent pas nécessairement tout l'univers. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer le contraire de $A$.**
Dans $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, l'événement $A=\{2\,;\,4\,;\,6\}$ est l'événement « obtenir un nombre pair ». Son contraire est donc l'événement « obtenir un nombre impair » :
$$\overline{A}=\{1\,;\,3\,;\,5\}.$$

**Étape 2 — Intercaler avec $B$.**
On a $B=\{1\,;\,2\,;\,3\}$. Les issues communes à $\overline{A}$ et à $B$ sont $1$ et $3$, donc
$$\overline{A}\cap B=\{1\,;\,3\}.$$

**Étape 3 — Conclure.**
Deux issues appartiennent à cet événement. La réponse est $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les issues communes à $A=\{1\,;\,2\,;\,3\,;\,4\}$ et à $B=\{3\,;\,4\,;\,5\,;\,6\}$ sont $3$ et $4$, donc $A\cap B=\{3\,;\,4\}$ : A est vraie. Leur réunion contient tous les entiers de $1$ à $6$, donc $A\cup B=\Omega$ : B est vraie.

**Étape 2 — Écarter la proposition C.**
Les événements $A$ et $B$ ne sont pas incompatibles puisque $A\cap B=\{3\,;\,4\}\ne\varnothing$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Le complémentaire de $A$ dans $\Omega$ est formé des issues qui ne sont pas dans $A$, c'est-à-dire $5$ et $6$. Donc $\overline{A}=\{5\,;\,6\}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A\cap B=\{3\,;\,4\}$ », la proposition B : « $A\cup B=\Omega$ » et la proposition D : « $\overline{A}=\{5\,;\,6\}$ ».`,
    r`**Étape 1 — Nommer les événements.**
Soit $M$ l'événement « l'élève pratique les mathématiques » et $P$ l'événement « l'élève pratique la physique ». On a $\operatorname{card}(M)=18$, $\operatorname{card}(P)=14$ et $\operatorname{card}(M\cap P)=8$.

**Étape 2 — Compter les élèves pratiquant au moins l'une des deux.**
La formule du crible donne
$$\operatorname{card}(M\cup P)=18+14-8=24.$$
Sur les $30$ élèves de la classe, il reste donc $30-24=6$ élèves qui ne pratiquent ni l'une ni l'autre.

**Étape 3 — Conclure.**
Les élèves concernés sont ceux de $\overline{M\cup P}$, et ils sont $6$. La réponse est $6$.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Calculer la réunion $A\cup B$.**
On a $A=\{1\,;\,2\,;\,3\}$ et $B=\{2\,;\,3\,;\,4\}$. Leur réunion réunit toutes les issues présentes dans l'un au moins des deux ensembles :
$$A\cup B=\{1\,;\,2\,;\,3\,;\,4\}.$$

**Étape 2 — Intercaler avec $C$.**
On a $C=\{3\,;\,4\,;\,5\}$. Les issues à la fois dans $A\cup B$ et dans $C$ sont $3$ et $4$, donc
$$(A\cup B)\cap C=\{3\,;\,4\}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie l'issue $4$, la proposition C donne $A\cup B$ sans tenir compte de $C$, et la proposition D oublie l'issue $3$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\,;\,4\}$ ».`,
    r`**Étape 1 — Écrire la vraie loi de De Morgan.**
Le complémentaire d'une réunion est l'intersection des complémentaires : pour tous événements $A$ et $B$,
$$\overline{A\cup B}=\overline{A}\cap\overline{B}.$$

**Étape 2 — Donner un contre-exemple.**
Prenons un dé équilibré, $A=\{1\,;\,2\}$ et $B=\{3\,;\,4\}$. Alors $A\cup B=\{1\,;\,2\,;\,3\,;\,4\}$ et son complémentaire est $\{5\,;\,6\}$. En revanche $\overline{A}=\{3\,;\,4\,;\,5\,;\,6\}$ et $\overline{B}=\{1\,;\,2\,;\,5\,;\,6\}$, donc $\overline{A}\cup\overline{B}=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, qui n'est pas $\{5\,;\,6\}$.

**Étape 3 — Conclure.**
L'égalité annoncée remplace l'intersection par une réunion : elle est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lister les issues de chaque événement.**
On a $A=\{1\,;\,2\,;\,3\,;\,4\}$, $B=\{3\,;\,4\,;\,5\,;\,6\}$ et $C=\{5\,;\,6\,;\,7\}$. La réunion $A\cup B\cup C$ est formée des issues qui appartiennent à l'un au moins des trois ensembles.

**Étape 2 — Réunir progressivement.**
On a d'abord $A\cup B=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, puis
$$(A\cup B)\cup C=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}.$$
Aucune issue parmi $8$, $9$ et $10$ n'appartient à cette réunion.

**Étape 3 — Conclure.**
La réunion contient les sept entiers de $1$ à $7$. La réponse est $7$.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Comme $A$ et $B$ sont incompatibles, $A\cap B=\varnothing$, donc $\operatorname{card}(A\cap B)=0$ : C est vraie. La réunion est alors disjointe et $\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)=7+5=12$ : A est vraie.

**Étape 2 — Vérifier la proposition B.**
Le complémentaire de $A$ dans $\Omega$ contient les issues qui ne sont pas dans $A$, soit $\operatorname{card}(\overline{A})=20-7=13$ : B est vraie.

**Étape 3 — Écarter la proposition D.**
Deux événements contraires vérifieraient $A\cup B=\Omega$, donc $\operatorname{card}(A\cup B)=20$. Or ici $\operatorname{card}(A\cup B)=12\ne20$ : $A$ et $B$ ne sont pas contraires. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{card}(A\cup B)=12$ », la proposition B : « $\operatorname{card}(\overline{A})=13$ » et la proposition C : « $\operatorname{card}(A\cap B)=0$ ».`,
    r`**Étape 1 — Appliquer la formule du crible à trois événements.**
Notons $M$, $P$ et $C$ les événements « étudier les mathématiques », « la physique » et « la chimie ». Le nombre d'élèves qui étudient au moins l'une des trois matières est
$$\operatorname{card}(M\cup P\cup C)=20+15+12-8-6-5+3.$$

**Étape 2 — Calculer.**
On obtient $47-19+3=31$. En effet $20+15+12=47$, puis $47-8-6-5=28$, et $28+3=31$.

**Étape 3 — Prendre le complémentaire.**
Sur les $36$ élèves de la classe, ceux qui n'étudient aucune des trois matières sont
$$36-31=5.$$

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Passer au complémentaire.**
On a $\overline{A\cup B}=\overline{A}\cap\overline{B}$. L'événement $\overline{A}\cup B$ est donc le complémentaire de $\overline{A}\cap\overline{B}$, c'est-à-dire de l'événement « la carte n'est pas un cœur et n'est pas un roi ».

**Étape 2 — Compter les cartes qui sont un cœur non roi.**
Les cartes qui ne réalisent ni $\overline{A}$ ni $\overline{B}$ sont celles qui sont à la fois un cœur et pas un roi : il y en a $8-1=7$ (tous les cœurs sauf le roi de cœur). Ainsi $\operatorname{card}(\overline{A}\cup B)=32-7=25$.

**Étape 3 — Écarter les autres propositions.**
La valeur $7$ est le cardinal du complémentaire, pas celui demandé. Les valeurs $24$ et $26$ ne correspondent à aucun comptage cohérent. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $25$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $\Omega=\{1\,;\,2\,;\,3\}$, $A=\{1\}$ et $B=\{2\}$. Alors $A\cap B=\varnothing$, donc $A$ et $B$ sont bien incompatibles.

**Étape 2 — Calculer les complémentaires.**
On a $\overline{A}=\{2\,;\,3\}$ et $\overline{B}=\{1\,;\,3\}$. Leur intersection est
$$\overline{A}\cap\overline{B}=\{3\}\ne\varnothing.$$
Donc $\overline{A}$ et $\overline{B}$ ne sont pas incompatibles.

**Étape 3 — Conclure.**
D'ailleurs $\overline{A}\cap\overline{B}=\overline{A\cup B}$, et $\overline{A\cup B}$ est vide seulement si $A\cup B=\Omega$, ce qui n'est pas imposé par l'incompatibilité. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la formule du crible en cardinaux.**
Pour deux événements $A$ et $B$ d'un univers fini,
$$\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B).$$

**Étape 2 — Isoler l'inconnue.**
On connaît $\operatorname{card}(A\cup B)=65$, $\operatorname{card}(A)=40$ et $\operatorname{card}(A\cap B)=12$. Donc
$$65=40+\operatorname{card}(B)-12,$$
soit $\operatorname{card}(B)=65-40+12=37$.

**Étape 3 — Vérifier la cohérence.**
On a bien $40+37-12=65$. De plus $\operatorname{card}(B)=37\le100$ et $\operatorname{card}(A\cap B)=12\le37$, donc les données sont compatibles. La réponse est $37$.

> **Conclusion.** On obtient $\boxed{37}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout événement $A$, $\overline{A}$ et $A$ sont contraires, donc leur réunion est l'univers entier : $\overline{A}\cup A=\Omega$. A est vraie.

**Étape 2 — Écarter la proposition B.**
La loi de De Morgan correcte est $\overline{A\cap B}=\overline{A}\cup\overline{B}$, avec une réunion et non une intersection. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
La distributivité de l'intersection sur la réunion donne $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ : C est vraie. Enfin la seconde loi de De Morgan affirme $\overline{A\cup B}=\overline{A}\cap\overline{B}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{A}\cup A=\Omega$ », la proposition C : « $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ » et la proposition D : « $\overline{A\cup B}=\overline{A}\cap\overline{B}$ ».`,
  ],
  "1re-probabilites-conditionnelles-p1-s1": [
    r`**Étape 1 — Utiliser la formule du complémentaire.**
Pour tout événement $A$, l'événement contraire $\overline{A}$ vérifie $P(\overline{A})=1-P(A)$.

**Étape 2 — Calculer.**
On obtient
$$P(\overline{A})=1-0{,}35=0{,}65.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A recopie $P(A)$, la proposition C dépasse $1$ ce qui est impossible pour une probabilité, et la proposition D retire $0{,}25$ au lieu de $0{,}35$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}65$ ».`,
    r`**Étape 1 — Se souvenir de l'axiome sur l'univers.**
Une loi de probabilité vérifie $P(\Omega)=1$. L'événement impossible $\varnothing$ est le complémentaire de $\Omega$ dans $\Omega$.

**Étape 2 — Appliquer la formule du complémentaire.**
On a donc
$$P(\varnothing)=1-P(\Omega)=1-1=0.$$
On retrouve aussi ce résultat par additivité : $P(\Omega\cup\varnothing)=P(\Omega)+P(\varnothing)$ avec $\Omega\cup\varnothing=\Omega$.

**Étape 3 — Conclure.**
La probabilité de l'événement impossible est nulle.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la positivité et la règle du complémentaire.**
Une probabilité est toujours positive ou nulle : $P(A)\ge0$. De plus $P(A)+P(\overline{A})=1$.

**Étape 2 — En déduire la majoration.**
Comme $P(\overline{A})\ge0$, on a $P(A)=1-P(\overline{A})\le1$. Ainsi, pour tout événement $A$,
$$0\le P(A)\le1.$$

**Étape 3 — Conclure.**
L'inégalité $P(A)\le1$ est vraie pour tout événement. L'égalité $P(A)=1$ se produit lorsque $A=\Omega$ ou plus généralement lorsque $P(\overline{A})=0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer l'événement « nombre pair ».**
Les issues paires sont $2$, $4$ et $6$. Les événements $\{2\}$, $\{4\}$ et $\{6\}$ sont incompatibles deux à deux, donc
$$P(\text{pair})=P(2)+P(4)+P(6).$$

**Étape 2 — Remplacer par les données.**
L'énoncé donne $P(2)=0{,}1$, $P(4)=0{,}2$ et $P(6)=0{,}3$. Ainsi
$$P(\text{pair})=0{,}1+0{,}2+0{,}3=0{,}6.$$

**Étape 3 — Vérifier la cohérence.**
La somme de toutes les probabilités vaut $0{,}1+0{,}1+0{,}1+0{,}2+0{,}2+0{,}3=1$, donc la loi est bien définie. La probabilité cherchée est $0{,}6$.

> **Conclusion.** On obtient $\boxed{0{,}6}$.`,
    r`**Étape 1 — Utiliser l'additivité.**
Les événements $A$ et $B$ sont incompatibles, donc $A\cap B=\varnothing$ et l'additivité donne
$$P(A\cup B)=P(A)+P(B).$$

**Étape 2 — Calculer.**
On obtient
$$P(A\cup B)=0{,}4+0{,}3=0{,}7.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A multiplie les probabilités comme si les événements étaient indépendants, la proposition B ajoute un terme d'intersection inexistant, et la proposition D est fausse car $A\cup B$ n'est pas l'univers ici. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}7$ ».`,
    r`**Étape 1 — Citer la formule du crible.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Remplacer.**
On obtient
$$P(A\cup B)=0{,}6+0{,}5-0{,}3=0{,}8.$$

**Étape 3 — Conclure.**
La probabilité de la réunion vaut $0{,}8$. On peut vérifier que $P(A\cap B)=0{,}3\le P(A)=0{,}6$ et $P(A\cup B)=0{,}8\le1$. On peut aussi retrouver ce résultat en décomposant la réunion en trois événements incompatibles : $A\cap\overline{B}$, $\overline{A}\cap B$ et $A\cap B$, de probabilités respectives $0{,}3$, $0{,}2$ et $0{,}3$.

> **Conclusion.** On obtient $\boxed{0{,}8}$.`,
    r`**Étape 1 — Distinguer réunion et addition.**
La formule $P(A)+P(B)$ ne donnerait la probabilité de la réunion que si $A$ et $B$ étaient incompatibles, ce qui n'est pas supposé. En général, l'intersection est comptée deux fois.

**Étape 2 — Écrire la formule correcte.**
Il faut donc retrancher une fois $P(A\cap B)$ :
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B oublie l'intersection, la proposition C l'ajoute au lieu de la retrancher, et la proposition D n'a pas de sens général, les probabilités de $A$ et $B$ ne se retranchant pas de $1$ ainsi. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A)+P(B)-P(A\cap B)$ ».`,
    r`**Étape 1 — Écrire $B$ comme réunion disjointe.**
Si $A\subset B$, alors $B$ est la réunion disjointe de $A$ et de $B\setminus A$ :
$$B=A\cup(B\setminus A),\qquad A\cap(B\setminus A)=\varnothing.$$

**Étape 2 — Appliquer l'additivité.**
On obtient $P(B)=P(A)+P(B\setminus A)$. Comme $P(B\setminus A)\ge0$, on en déduit
$$P(B)\ge P(A).$$

**Étape 3 — Conclure.**
La probabilité est croissante pour l'inclusion : $A\subset B$ entraîne $P(A)\le P(B)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Isoler l'intersection.**
La formule du crible donne $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, donc
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 2 — Remplacer.**
On obtient
$$P(A\cap B)=0{,}5+0{,}7-0{,}9=0{,}3.$$

**Étape 3 — Conclure.**
La probabilité de l'intersection vaut $0{,}3$. On vérifie que $0{,}3\le P(A)=0{,}5$ et $0{,}3\le P(B)=0{,}7$, ce qui est cohérent.

> **Conclusion.** On obtient $\boxed{0{,}3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Les événements $\{a\}$ et $\{c\}$ sont incompatibles, donc $P(\{a\,;\,c\})=P(a)+P(c)=0{,}2+0{,}4=0{,}6$. A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
De même $P(\{b\,;\,c\,;\,d\})=0{,}3+0{,}4+0{,}1=0{,}8$ : B est vraie. La somme de toutes les issues vaut $0{,}2+0{,}3+0{,}4+0{,}1=1$, donc $P(\Omega)=1$ : D est vraie.

**Étape 3 — Écarter la proposition C.**
On a $P(\{a\,;\,b\})=P(a)+P(b)=0{,}2+0{,}3=0{,}5$, et non $0{,}6$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\{a\,;\,c\})=0{,}6$ », la proposition B : « $P(\{b\,;\,c\,;\,d\})=0{,}8$ » et la proposition D : « $P(\{a\,;\,b\,;\,c\,;\,d\})=1$ ».`,
    r`**Étape 1 — Citer la formule du crible.**
On a
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Isoler l'inconnue.**
En réordonnant,
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$
On remplace : $P(A\cap B)=0{,}7+0{,}6-0{,}9=0{,}4$.

**Étape 3 — Conclure.**
La probabilité de l'intersection vaut $0{,}4$. On vérifie que $P(A\cap B)=0{,}4\le P(A)=0{,}7$ et $P(A\cap B)\le P(B)=0{,}6$.

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Décomposer $B$ avec $A$.**
Comme $A\subset B$, l'événement $B$ est la réunion disjointe de $A$ et de $\overline{A}\cap B$ :
$$B=A\cup(\overline{A}\cap B).$$

**Étape 2 — Appliquer l'additivité.**
On obtient $P(B)=P(A)+P(\overline{A}\cap B)$, donc
$$P(\overline{A}\cap B)=P(B)-P(A)=0{,}6-0{,}25=0{,}35.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A recopie $P(A)$, la proposition B additionne au lieu de soustraire, et la proposition C donne $P(A\cap\overline{B})$, qui vaut $0$ ici. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}35$ ».`,
    r`**Étape 1 — Rappeler la condition d'additivité.**
L'égalité $P(A\cup B)=P(A)+P(B)$ n'est vraie que lorsque $A$ et $B$ sont incompatibles. En général, il faut retrancher $P(A\cap B)$.

**Étape 2 — Donner un contre-exemple.**
Sur un dé équilibré, prenons $A=\{1\,;\,2\}$ et $B=\{2\,;\,3\}$. Alors $P(A)=P(B)=\frac13$ et $P(A\cup B)=\frac12$, tandis que $P(A)+P(B)=\frac23$. Les deux nombres sont différents.

**Étape 3 — Conclure.**
L'égalité proposée n'est pas vraie pour tous les événements : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser la somme des probabilités.**
Les six issues forment une partition de $\Omega$, donc la somme de leurs probabilités vaut $1$ :
$$P(1)+P(2)+P(3)+P(4)+P(5)+P(6)=1.$$

**Étape 2 — Isoler $P(6)$.**
La somme des cinq premières probabilités vaut $0{,}1+0{,}15+0{,}2+0{,}1+0{,}25=0{,}8$. Donc
$$P(6)=1-0{,}8=0{,}2.$$

**Étape 3 — Conclure.**
La probabilité manquante est $0{,}2$. On vérifie que toutes les probabilités sont positives ou nulles et que la somme totale vaut bien $1$.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'événement impossible a pour probabilité $0$ : c'est une conséquence de $P(\Omega)=1$ et de la règle du complémentaire. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Si $A\cap B=\varnothing$, l'axiome d'additivité donne $P(A\cup B)=P(A)+P(B)$ : B est vraie. Comme $A\cap B\subset A$, la croissance donne $P(A\cap B)\le P(A)$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La réunion de deux événements n'est pas toujours l'univers : par exemple, avec un dé équilibré et $A=\{1\}$, $B=\{2\}$, on a $P(A\cup B)=\frac13\ne1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\varnothing)=0$ », la proposition B : « Si $A\cap B=\varnothing$, alors $P(A\cup B)=P(A)+P(B)$. » et la proposition C : « $P(A\cap B)\le P(A)$ ».`,
    r`**Étape 1 — Exprimer $P(A\cup B)$ par le crible.**
On a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Pour rendre $P(A\cup B)$ le plus petit possible, il faut rendre $P(A\cap B)$ le plus grand possible.

**Étape 2 — Majorer l'intersection.**
L'intersection $A\cap B$ est incluse dans $A$, donc $P(A\cap B)\le P(A)=0{,}6$. Elle est aussi incluse dans $B$, donc $P(A\cap B)\le0{,}7$. Ainsi $P(A\cap B)\le0{,}6$, et la valeur $0{,}6$ est atteignable lorsque $A\subset B$.

**Étape 3 — En déduire le minimum.**
On obtient
$$P(A\cup B)\ge0{,}6+0{,}7-0{,}6=0{,}7.$$
Le minimum est $0{,}7$, atteint lorsque $A\subset B$.

> **Conclusion.** On obtient $\boxed{0{,}7}$.`,
    r`**Étape 1 — Nommer les probabilités élémentaires.**
Les événements $E_1$, $E_2$, $E_3$ étant deux à deux disjoints, posons $a=P(E_1)$, $b=P(E_2)$ et $c=P(E_3)$. Les données deviennent
$$a+b=0{,}3,\qquad b+c=0{,}4,\qquad a+c=0{,}5.$$

**Étape 2 — Additionner les trois égalités.**
On obtient $2(a+b+c)=0{,}3+0{,}4+0{,}5=1{,}2$, donc $a+b+c=0{,}6$.

**Étape 3 — Isoler $b$.**
On retranche $a+c=0{,}5$ : $b=0{,}6-0{,}5=0{,}1$. On vérifie que $a=0{,}2$, $c=0{,}3$, toutes positives. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}1$ ».`,
    r`**Étape 1 — Chercher un contre-exemple simple.**
Sur un dé équilibré, prenons $A=\{1\}$ et $B=\{2\}$. Alors
$$P(A)=P(B)=\frac16,$$
donc $P(A)=P(B)$.

**Étape 2 — Comparer les événements.**
Pourtant $A=\{1\}$ et $B=\{2\}$ sont deux événements différents : $A\ne B$. L'égalité des probabilités ne dit rien sur l'égalité des ensembles, seulement sur leur « poids ».

**Étape 3 — Conclure.**
L'implication annoncée est fausse. Deux événements différents peuvent avoir la même probabilité, et deux événements de même probabilité ne sont pas nécessairement égaux.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'inégalité de la réunion.**
On sait que $P(A\cup B)\le1$. La formule du crible donne
$$P(A\cap B)=P(A)+P(B)-P(A\cup B).$$

**Étape 2 — En déduire une minoration.**
Comme $P(A\cup B)\le1$,
$$P(A\cap B)\ge P(A)+P(B)-1=0{,}85+0{,}75-1=0{,}6.$$

**Étape 3 — Vérifier que la borne est atteinte.**
La valeur $0{,}6$ est atteinte lorsque $P(A\cup B)=1$. Elle est compatible avec $P(A)=0{,}85$ et $P(B)=0{,}75$, car $P(A\cap B)=0{,}6\le P(A)$ et $P(A\cap B)\le P(B)$. Le minimum est donc $0{,}6$.

> **Conclusion.** On obtient $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'événement $A$ est la réunion disjointe de $A\cap B$ et de $A\setminus B$. L'additivité donne $P(A)=P(A\cap B)+P(A\setminus B)$, donc $P(A\setminus B)=P(A)-P(A\cap B)$. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Les événements $A\cup B$ et $\overline{A}\cap\overline{B}=\overline{A\cup B}$ sont contraires, donc la somme de leurs probabilités vaut $1$. B est vraie.

**Étape 3 — Vérifier C et écarter D.**
Comme $P(A\cup B)\le1$, on a $P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge0{,}6+0{,}5-1=0{,}1$ : C est vraie. Enfin $A\cap B\subset A$ entraîne $P(A\cap B)\le P(A)$, donc l'inégalité stricte $P(A\cap B)>P(A)$ est impossible : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\setminus B)=P(A)-P(A\cap B)$ », la proposition B : « $P(A\cup B)+P(\overline{A}\cap\overline{B})=1$ » et la proposition C : « Si $P(A)=0{,}6$ et $P(B)=0{,}5$, alors $P(A\cap B)\ge0{,}1$. ».`,
  ],
  "1re-probabilites-conditionnelles-p1-s2": [
    r`**Étape 1 — reconnaître le modèle équiprobable.**
Le dé est équilibré : les six issues de $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ sont équiprobables, chacune de probabilité $\frac16$. L'événement $A=\{2\,;\,4\,;\,6\}$ contient $3$ issues.

**Étape 2 — Appliquer la formule.**
On a
$$P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}=\frac36=\frac12.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B correspondrait à deux issues favorables, la proposition C à une seule issue, et la proposition D à quatre issues. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Compter les issues de l'univers.**
L'urne contient $5+3=8$ boules indiscernables au toucher : les huit issues sont équiprobables. L'événement « obtenir une boule rouge » contient $5$ issues.

**Étape 2 — Appliquer la formule du modèle équiprobable.**
On obtient
$$P(\text{rouge})=\frac5{8}=0{,}625.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}625$. On peut vérifier que $P(\text{bleue})=\frac38=0{,}375$ et que la somme vaut bien $1$.

> **Conclusion.** On obtient $\boxed{0{,}625}$.`,
    r`**Étape 1 — Identifier l'univers.**
Sur un dé équilibré à six faces, $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. L'issue $7$ n'appartient pas à $\Omega$.

**Étape 2 — Reconnaître un événement impossible.**
L'événement « obtenir $7$ » est donc l'événement impossible $\varnothing$. Sa probabilité vaut
$$P(\varnothing)=\frac{\operatorname{card}(\varnothing)}{\operatorname{card}(\Omega)}=\frac06=0.$$

**Étape 3 — Conclure.**
La probabilité annoncée est bien nulle : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Compter les issues favorables.**
Un jeu de $32$ cartes comporte $4$ couleurs de $8$ cartes. Il y a donc $8$ cœurs. L'univers contient $32$ issues équiprobables.

**Étape 2 — Calculer la probabilité.**
On obtient
$$P(\text{cœur})=\frac8{32}=\frac14=0{,}25.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}25$. Les quatre couleurs étant également représentées, chacune a bien une chance sur quatre de sortir.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Compter les issues.**
L'urne contient $4+6=10$ boules, qui sont autant d'issues équiprobables. L'événement « boule rouge » compte $4$ issues favorables.

**Étape 2 — Appliquer la formule.**
On obtient
$$P(\text{rouge})=\frac4{10}=\frac25.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B correspondrait à $5$ rouges sur $10$, la proposition C à $6$ rouges sur $10$, et la proposition D à une seule boule favorable. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac25$ ».`,
    r`**Étape 1 — Décrire les issues équiprobables.**
Les deux dés sont équilibrés, donc les $36$ couples ordonnés $(i\,;\,j)$ sont équiprobables. La somme est paire lorsque les deux dés sont de même parité.

**Étape 2 — Compter les couples favorables.**
Les deux dés sont tous deux pairs : $3\times3=9$ couples, ou tous deux impairs : $3\times3=9$ couples. Cela fait $18$ couples favorables sur $36$.

**Étape 3 — Calculer.**
On obtient
$$P(\text{somme paire})=\frac{18}{36}=\frac12=0{,}5.$$

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Compter les rois.**
Un jeu de $32$ cartes contient quatre rois, un par couleur. L'univers contient $32$ issues équiprobables.

**Étape 2 — Calculer.**
La probabilité d'obtenir un roi vaut
$$P(\text{roi})=\frac4{32}=\frac18.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A correspondrait à un seul roi dans le jeu, la proposition C à huit rois, et la proposition D à un jeu de $13$ cartes par couleur. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac18$ ».`,
    r`**Étape 1 — Écrire la formule du modèle équiprobable.**
Si toutes les issues de $\Omega$ sont équiprobables, alors pour tout événement $A$,
$$P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}.$$

**Étape 2 — Comparer deux événements.**
Si $A$ et $B$ vérifient $\operatorname{card}(A)=\operatorname{card}(B)$, alors leurs probabilités sont égales puisque le dénominateur $\operatorname{card}(\Omega)$ est le même :
$$P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}=\frac{\operatorname{card}(B)}{\operatorname{card}(\Omega)}=P(B).$$

**Étape 3 — Conclure.**
L'affirmation est vraie dans un modèle équiprobable. Elle serait fausse dans un modèle non équiprobable, par exemple avec un dé truqué.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les multiples de $5$.**
Dans $\Omega=\{1\,;\,2\,;\,\dots\,;\,20\}$, les multiples de $5$ sont $5$, $10$, $15$ et $20$, soit $4$ issues favorables. L'univers comporte $20$ issues équiprobables.

**Étape 2 — Calculer la probabilité.**
On obtient
$$P(\text{multiple de }5)=\frac4{20}=\frac15=0{,}2.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}2$. On vérifie que $20$ est bien compté, car $20=4\times5$.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Vérifier les propositions B et C.**
Le dé est équilibré, donc $P(A)=\frac{\operatorname{card}(A)}6=\frac36=\frac12$ : B est vraie. De même $P(B)=\frac26=\frac13$ : C est vraie.

**Étape 2 — Vérifier la proposition D.**
L'intersection est $A\cap B=\{6\}$, donc $P(A\cap B)=\frac16$ : D est vraie.

**Étape 3 — Écarter la proposition A.**
On a $A\cup B=\{2\,;\,4\,;\,5\,;\,6\}$, soit $4$ issues, donc $P(A\cup B)=\frac46=\frac23$ et non $\frac56$. On peut aussi appliquer le crible : $\frac12+\frac13-\frac16=\frac46=\frac23$. A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(A)=\frac12$ », la proposition C : « $P(B)=\frac13$ » et la proposition D : « $P(A\cap B)=\frac16$ ».`,
    r`**Étape 1 — Compter les cartes qui sont un cœur ou un roi.**
Il y a $8$ cœurs et $4$ rois, dont le roi de cœur compté deux fois. Le nombre de cartes qui sont un cœur ou un roi vaut donc
$$8+4-1=11.$$

**Étape 2 — Passer au complémentaire.**
Les cartes qui ne sont ni un cœur ni un roi sont au nombre de $32-11=21$. La probabilité cherchée est donc
$$P=\frac{21}{32}=0{,}65625.$$

**Étape 3 — Conclure.**
La probabilité cherchée vaut $0{,}65625$.

> **Conclusion.** On obtient $\boxed{0{,}65625}$.`,
    r`**Étape 1 — Compter les paires possibles.**
L'urne contient $5$ boules et on en tire $2$ simultanément. Le nombre de paires est
$$\binom52=\frac{5\times4}{2}=10.$$
Ces dix paires sont équiprobables.

**Étape 2 — Compter les paires favorables.**
Pour que les deux boules soient rouges, il faut choisir $2$ boules parmi les $3$ rouges, soit
$$\binom32=3.$$

**Étape 3 — Calculer et conclure.**
La probabilité vaut $\frac3{10}$, qui est la proposition D. La proposition B correspondrait à un tirage avec remise, où la probabilité serait $\left(\frac35\right)^2=\frac9{25}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac3{10}$ ».`,
    r`**Étape 1 — Compter les issues favorables.**
Avec deux dés équilibrés, il y a $36$ couples ordonnés équiprobables. La somme vaut $2$ uniquement pour le couple $(1\,;\,1)$, soit une issue favorable.

**Étape 2 — Comparer avec la somme $12$.**
La somme vaut $12$ uniquement pour le couple $(6\,;\,6)$, soit également une issue favorable. Ainsi
$$P(\text{somme }2)=\frac1{36}=P(\text{somme }12).$$

**Étape 3 — Conclure.**
Les deux événements ont la même probabilité, par symétrie du problème. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le modèle.**
On choisit un élève au hasard parmi $25$, donc les $25$ issues sont équiprobables. L'événement « l'élève est une fille » contient $15$ issues favorables.

**Étape 2 — Calculer.**
La probabilité vaut
$$P(\text{fille})=\frac{15}{25}=\frac35=0{,}6.$$

**Étape 3 — Conclure.**
La probabilité cherchée est $0{,}6$. On peut vérifier que la probabilité d'obtenir un garçon vaut $\frac{10}{25}=0{,}4$ et que $0{,}6+0{,}4=1$.

> **Conclusion.** On obtient $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
L'urne contient $10$ boules équiprobables. On a $P(\text{rouge})=\frac2{10}=\frac15$ : A est vraie. Puis $P(\text{blanche})=\frac3{10}$ : B est vraie. Enfin $P(\text{noire})=\frac5{10}=\frac12$ : C est vraie.

**Étape 2 — Écarter la proposition D.**
L'événement « boule rouge ou noire » contient $2+5=7$ boules, donc sa probabilité vaut $\frac7{10}$, et non $\frac35=\frac6{10}$. D est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'obtenir une boule rouge vaut $\frac15$. », la proposition B : « La probabilité d'obtenir une boule blanche vaut $\frac3{10}$. » et la proposition C : « La probabilité d'obtenir une boule noire vaut $\frac12$. ».`,
    r`**Étape 1 — Dénombrer les issues totales.**
Chaque dé donne $6$ résultats, donc les trois dés produisent $6^3=216$ triplets ordonnés équiprobables. Il faut compter les triplets de somme $10$.

**Étape 2 — Classer les triplets par type.**
Les types non ordonnés sont $(1,3,6)$ et $(1,4,5)$ et $(2,3,5)$, qui donnent chacun $6$ permutations, ainsi que $(2,2,6)$, $(2,4,4)$ et $(3,3,4)$, qui donnent chacun $3$ permutations. Le total vaut
$$3\times6+3\times3=27.$$

**Étape 3 — Calculer la probabilité.**
On obtient
$$P=\frac{27}{216}=\frac18=0{,}125.$$

> **Conclusion.** On obtient $\boxed{0{,}125}$.`,
    r`**Étape 1 — Compter les as et les cœurs.**
Un jeu de $32$ cartes contient $4$ as et $8$ cœurs. L'as de cœur est compté dans les deux catégories : il y a donc $4+8-1=11$ cartes qui sont un as ou un cœur.

**Étape 2 — Calculer la probabilité.**
Comme les $32$ cartes sont équiprobables,
$$P(\text{as ou cœur})=\frac{11}{32}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La valeur $\frac38=\frac{12}{32}$ oublie de retrancher l'as de cœur compté deux fois, la valeur $\frac5{16}=\frac{10}{32}$ est trop petite, et $\frac{13}{32}$ est trop grande. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{11}{32}$ ».`,
    r`**Étape 1 — Calculer la probabilité d'un cœur.**
Dans un jeu de $32$ cartes, il y a $8$ cœurs, donc $P(\text{cœur})=\frac8{32}=\frac14$.

**Étape 2 — Calculer la probabilité d'une figure.**
Il y a $3$ figures par couleur et $4$ couleurs, soit $12$ figures, donc $P(\text{figure})=\frac{12}{32}=\frac38$.

**Étape 3 — Comparer et conclure.**
On a $\frac14\ne\frac38$ : les deux événements n'ont pas la même probabilité. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier les issues d'un tirage.**
Un jeu de $32$ cartes contient $12$ figures et $20$ cartes qui ne sont pas des figures. Les deux tirages se font avec remise et sont indépendants : il y a $32\times32=1024$ couples ordonnés équiprobables.

**Étape 2 — Compter les couples avec exactement une figure.**
On peut obtenir une figure au premier tirage et pas au second, ou l'inverse. Le nombre de couples favorables est
$$12\times20+20\times12=480.$$

**Étape 3 — Calculer la probabilité.**
On obtient
$$P=\frac{480}{1024}=\frac{15}{32}=0{,}46875.$$

> **Conclusion.** On obtient $\boxed{0{,}46875}$.`,
    r`**Étape 1 — Vérifier les propositions A, C et D.**
Le jeu contient $4$ rois sur $32$ cartes, donc $P(\text{roi})=\frac4{32}=\frac18$ : A est vraie. Il contient $8$ cœurs, donc $P(\text{cœur})=\frac8{32}=\frac14$ : C est vraie. Le roi de cœur est une carte unique, donc $P(\text{roi de cœur})=\frac1{32}$ : D est vraie.

**Étape 2 — Écarter la proposition B.**
On a $P(\text{roi ou cœur})=\frac{4+8-1}{32}=\frac{11}{32}$, et non $\frac12=\frac{16}{32}$. B est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'obtenir un roi vaut $\frac18$. », la proposition C : « La probabilité d'obtenir un cœur vaut $\frac14$. » et la proposition D : « La probabilité d'obtenir le roi de cœur vaut $\frac1{32}$. ».`,
  ],
  "1re-probabilites-conditionnelles-p2-s0": [
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. Apprendre que le résultat est pair élimine les issues $1$, $3$ et $5$. L'univers des issues possibles devient $A=\{2\,;\,4\,;\,6\}$.

**Étape 2 — Compter les issues favorables.**
Parmi ces trois issues, une seule correspond à l'événement « obtenir $6$ ». Les trois issues restantes étant symétriques, la probabilité cherchée vaut $\frac13$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $\frac16$, est la probabilité d'obtenir $6$ sans aucune information : elle oublie le conditionnement. La proposition C, $\frac12$, correspondrait à deux issues favorables sur quatre. La proposition D, $\frac23$, correspondrait à deux issues favorables sur trois. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac13$ ».`,
    r`**Étape 1 — Écrire la définition.**
Pour $P(A)>0$, la probabilité conditionnelle de $B$ sachant $A$ est $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Remplacer par les valeurs.**
On a $P(A)=0.5$ et $P(A\cap B)=0.2$, donc $P_A(B)=\frac{0.2}{0.5}$.

**Étape 3 — Calculer et vérifier.**
On obtient $P_A(B)=\frac{0.2}{0.5}=\frac{2}{5}=0.4$. Le résultat est bien compris entre $0$ et $1$, ce qui est cohérent avec une probabilité.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Rappeler la définition.**
La probabilité conditionnelle de $B$ sachant $A$ est $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Cette écriture n'a de sens que si le dénominateur $P(A)$ est non nul.

**Étape 2 — Conclure.**
La condition nécessaire et suffisante pour que $P_A(B)$ soit définie est donc $P(A)>0$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P(A)=0$, est précisément le cas interdit : on ne divise jamais par $0$. La proposition C, $P(B)=0$, n'empêche pas la définition : si $P(B)=0$, alors $A\cap B\subset B$ donne $P(A\cap B)=0$ et $P_A(B)=0$. La proposition D, $P(A\cap B)=0$, donne simplement $P_A(B)=0$ lorsque $P(A)>0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A)>0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition de $P_A(B)$ est $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$ : A est vraie. La notation $P_A(B)$ se lit probabilité de $B$ sachant $A$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $P(A)=0$, le quotient $\frac{P(A\cap B)}{P(A)}$ ferait intervenir une division par $0$. La quantité $P_A(B)$ n'est donc pas définie : C est vraie.

**Étape 3 — Éliminer D.**
Comme $A\cap B\subset A$, on a $P(A\cap B)\le P(A)$, donc $P_A(B)=\frac{P(A\cap B)}{P(A)}\le1$ lorsque $P(A)>0$. Une probabilité conditionnelle ne peut jamais dépasser $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$. », B : « $P_A(B)$ se lit probabilité de $B$ sachant $A$. » et C : « Si $P(A)=0$, alors $P_A(B)$ n'est pas définie. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est strictement supérieur à $4$ » restreint l'univers aux issues $A=\{5\,;\,6\}$.

**Étape 2 — Compter.**
Parmi ces deux issues, une seule est favorable à l'événement « obtenir $6$ ». Les deux issues étant symétriques, la probabilité conditionnelle vaut $\frac12$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac{2}{6}=\frac13$ et $P(A\cap B)=\frac16$, on obtient $P_A(B)=\frac{1/6}{1/3}=\frac12$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/2 » (soit $0.5$).`,
    r`**Étape 1 — Écrire la définition.**
Comme $P(A)=0.6>0$, on peut écrire $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Remplacer.**
On obtient $P_A(B)=\frac{0.3}{0.6}$.

**Étape 3 — Calculer et vérifier.**
On a $P_A(B)=\frac{0.3}{0.6}=\frac12=0.5$. Le résultat est compris entre $0$ et $1$. De plus, $P(A)\,P_A(B)=0.6\times0.5=0.3=P(A\cap B)$, ce qui confirme le calcul. Enfin, le résultat $0.5$ est cohérent avec le fait que $B$ occupe la moitié de l'événement $A$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Comprendre le conditionnement.**
Apprendre que le résultat est pair signifie que les issues $1$, $3$ et $5$ sont exclues. L'univers des issues possibles est donc réduit aux résultats pairs.

**Étape 2 — Conclure.**
L'univers restreint est $A=\{2\,;\,4\,;\,6\}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est l'univers complet avant toute information. La proposition B, $\{2\,;\,4\}$, oublie l'issue $6$, qui est pourtant paire. La proposition D, $\{1\,;\,3\,;\,5\}$, est l'ensemble des issues impaires, c'est-à-dire le complémentaire de $A$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{2\,;\,4\,;\,6\}$ ».`,
    r`**Étape 1 — Vérifier A.**
Comme $A\cap B\subset A$, on a $0\le P(A\cap B)\le P(A)$. En divisant par $P(A)>0$, on obtient $0\le P_A(B)\le1$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$P_A(A)=\frac{P(A\cap A)}{P(A)}=\frac{P(A)}{P(A)}=1$ : B est vraie. $P_A(\varnothing)=\frac{P(A\cap\varnothing)}{P(A)}=\frac{0}{P(A)}=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la définition divise par $P(A)$, et non par $P(B)$. Par exemple, avec $P(A)=0.5$, $P(B)=0.25$ et $P(A\cap B)=0.2$, on a $P_A(B)=\frac{0.2}{0.5}=0.4$, alors que $\frac{P(B)}{P(A)}=0.5$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $0\le P_A(B)\le 1$. », B : « $P_A(A)=1$. » et C : « $P_A(\varnothing)=0$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Un jeu de $32$ cartes contient $4$ as, dont un seul as de cœur. Sachant que la carte est un as, l'univers se restreint aux $4$ as.

**Étape 2 — Compter les issues favorables.**
Parmi ces $4$ as, un seul est un cœur. La probabilité conditionnelle vaut donc $\frac14=0.25$.

**Étape 3 — Vérifier par la formule.**
Avec $A$ « la carte est un as » et $B$ « la carte est un cœur », $P(A)=\frac{4}{32}$ et $P(A\cap B)=\frac{1}{32}$, donc $P_A(B)=\frac{1/32}{4/32}=\frac14$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.25}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est supérieur ou égal à $4$ » restreint l'univers aux issues $A=\{4\,;\,5\,;\,6\}$.

**Étape 2 — Compter.**
Parmi ces trois issues, une seule est impaire : $5$. La probabilité conditionnelle vaut donc $\frac13$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac{3}{6}=\frac12$ et $P(A\cap B)=\frac16$ pour $B=\{1\,;\,3\,;\,5\}$, on obtient $P_A(B)=\frac{1/6}{1/2}=\frac13$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/3 ».`,
    r`**Étape 1 — Écrire la définition.**
Comme $P(A)=0.8>0$, on peut écrire $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Remplacer.**
On obtient $P_A(B)=\frac{0.36}{0.8}$.

**Étape 3 — Calculer et vérifier.**
On a $P_A(B)=\frac{0.36}{0.8}=\frac{36}{80}=\frac{9}{20}=0.45$. Le résultat est compris entre $0$ et $1$. De plus, $0.8\times0.45=0.36=P(A\cap B)$, ce qui confirme le calcul.

> **Conclusion.** La valeur est $\boxed{0.45}$.`,
    r`**Étape 1 — Rappeler la définition correcte.**
La probabilité de $B$ sachant $A$ est $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$. Le dénominateur est la probabilité de l'événement sachant lequel on conditionne, c'est-à-dire $A$.

**Étape 2 — Identifier l'erreur.**
L'élève divise par $P(B)$ au lieu de $P(A)$. C'est faux en général : avec $P(A)=0.5$, $P(B)=0.25$ et $P(A\cap B)=0.2$, on a $P_A(B)=\frac{0.2}{0.5}=0.4$, alors que $\frac{P(A\cap B)}{P(B)}=\frac{0.2}{0.25}=0.8$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse puisque la formule écrite par l'élève est incorrecte. La proposition B propose une multiplication par $P(B)$, ce qui ne correspond à aucune définition. La proposition C inverse numérateur et dénominateur et donnerait $\frac{P(A)}{P(A\cap B)}$, qui peut dépasser $1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Il faut diviser par $P(A)$, probabilité de l'événement sachant lequel on conditionne. ».`,
    r`**Étape 1 — Vérifier A et B.**
Conditionner par $A$ revient à ne garder que les issues de $A$ : A est vraie. Dans le cas équiprobable, $P(A\cap B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(\Omega)}$ et $P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}$, donc le quotient donne $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$ : B est vraie.

**Étape 2 — Vérifier C.**
Après conditionnement par $A$, la somme des probabilités des issues de $A$ vaut $P_A(A)=1$ : les probabilités sont renormalisées. C est vraie.

**Étape 3 — Éliminer D.**
Conditionner ne remplace pas $P(A)$ par $1$ sans changer les autres probabilités : toutes les probabilités sont divisées par $P(A)$. Par exemple, si $P(A)=0.5$ et $P(A\cap B)=0.2$, alors $P_A(B)=0.4$, différent de $P(A\cap B)=0.2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Conditionner par $A$ revient à restreindre l'univers à $A$. », B : « Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$. » et C : « Après conditionnement par $A$, la somme des probabilités des issues de $A$ vaut $1$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
On choisit un élève au hasard parmi $40$. L'information « l'élève fait de l'anglais » restreint l'univers aux $20$ élèves qui font de l'anglais.

**Étape 2 — Compter les issues favorables.**
Parmi ces $20$ élèves, $8$ font aussi de l'espagnol. La probabilité conditionnelle vaut donc $\frac{8}{20}=0.4$.

**Étape 3 — Vérifier par la formule.**
Avec $A$ « l'élève fait de l'anglais » et $B$ « l'élève fait de l'espagnol », $P(A)=\frac{20}{40}=0.5$ et $P(A\cap B)=\frac{8}{40}=0.2$, donc $P_A(B)=\frac{0.2}{0.5}=0.4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est pair » restreint l'univers aux issues $A=\{2\,;\,4\,;\,6\}$.

**Étape 2 — Compter.**
Parmi ces trois issues, deux sont strictement supérieures à $3$ : $4$ et $6$. La probabilité conditionnelle vaut donc $\frac23$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac{3}{6}=\frac12$ et $P(A\cap B)=\frac{2}{6}=\frac13$ pour $B=\{4\,;\,5\,;\,6\}$, on obtient $P_A(B)=\frac{1/3}{1/2}=\frac23$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 2/3 ».`,
    r`**Étape 1 — Calculer les probabilités utiles.**
Le dé est équilibré, donc chaque issue a pour probabilité $\frac16$. On a $P(B)=\frac{2}{6}=\frac13$ car $B=\{5\,;\,6\}$, et $A\cap B=\{6\}$, donc $P(A\cap B)=\frac16$.

**Étape 2 — Appliquer la définition.**
On obtient $P_B(A)=\frac{P(B\cap A)}{P(B)}=\frac{1/6}{1/3}=\frac16\times3=\frac12$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $\frac13$, est $P_A(B)$ et non $P_B(A)$ : les deux conditionnelles sont différentes. La proposition C, $\frac16$, est $P(A\cap B)$. La proposition D, $\frac23$, ne correspond à aucun quotient correct. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Vérifier A.**
La définition donne $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$P_A(B)$ et $P_B(A)$ ont des dénominateurs différents, $P(A)$ et $P(B)$, donc ils ne sont pas nécessairement égaux. Par exemple, avec le dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $P_A(B)=\frac13$ et $P_B(A)=\frac12$ : B est vraie. Comme $0\le P(A\cap B)\le P(A)$, on a $P_A(B)\in[0\,;\,1]$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D divise par $P(B)$ au lieu de $P(A)$ : c'est le piège classique. Avec l'exemple précédent, $\frac{P(A\cap B)}{P(B)}=\frac{1/6}{1/3}=\frac12$, qui n'est pas $P_A(B)=\frac13$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$. », B : « $P_A(B)$ et $P_B(A)$ ne sont pas nécessairement égaux. » et C : « $P_A(B)\in[0\,;\,1]$. ».`,
    r`**Étape 1 — Traduire les données.**
Soit $A$ l'événement « la personne utilise un vélo » et $B$ l'événement « la personne utilise un casque ». On a $P(A)=0.6$ et $P(A\cap B)=0.24$.

**Étape 2 — Appliquer la définition.**
On obtient $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.24}{0.6}$.

**Étape 3 — Calculer et vérifier.**
On a $P_A(B)=\frac{0.24}{0.6}=0.4$. Le résultat est compris entre $0$ et $1$, et $0.6\times0.4=0.24=P(A\cap B)$, ce qui confirme le calcul.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Les couples de résultats donnant une somme égale à $8$ sont $(2\,;\,6)$, $(3\,;\,5)$, $(4\,;\,4)$, $(5\,;\,3)$ et $(6\,;\,2)$ : il y en a $5$, équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $5$ couples, ceux qui comportent au moins un $6$ sont $(2\,;\,6)$ et $(6\,;\,2)$ : il y en a $2$.

**Étape 3 — Conclure.**
La probabilité conditionnelle cherchée vaut donc $\frac25=0.4$. On peut aussi écrire $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{2/36}{5/36}=\frac25$, ce qui confirme le résultat.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est impair » restreint l'univers aux issues $A=\{1\,;\,3\,;\,5\}$.

**Étape 2 — Compter.**
Parmi ces trois issues, une seule vaut $5$. La probabilité conditionnelle vaut donc $\frac13$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac{3}{6}=\frac12$ et $P(A\cap B)=\frac16$ pour $B=\{5\}$, on obtient $P_A(B)=\frac{1/6}{1/2}=\frac13$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/3 ».`,
  ],
  "1re-probabilites-conditionnelles-p2-s1": [
    r`**Étape 1 — Rappeler la formule en équiprobabilité.**
Lorsque les issues sont équiprobables, $P(A\cap B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(\Omega)}$ et $P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}$. En divisant, on obtient $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$. C'est la proposition A.

**Étape 2 — Interpréter.**
On compte les issues de $B$ qui appartiennent aussi à $A$, c'est-à-dire les issues de $A\cap B$, parmi les issues de $A$ seulement. Le dénominateur est le nombre d'issues de l'univers restreint $A$.

**Étape 3 — Éliminer les autres propositions.**
La proposition B divise par $\operatorname{card}(B)$ : elle donnerait $P_B(A)$ et non $P_A(B)$. La proposition C inverse numérateur et dénominateur et peut dépasser $1$. La proposition D divise par $\operatorname{card}(\Omega)$ : elle donne $P(A\cap B)$ et non une probabilité conditionnelle. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$ ».`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est strictement supérieur à $2$ » restreint l'univers aux issues $A=\{3\,;\,4\,;\,5\,;\,6\}$, soit $4$ issues équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $4$ issues, celles qui sont paires sont $4$ et $6$, soit $2$ issues. Donc $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac24$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac24=\frac12=0.5$. Par la formule générale, $P(A)=\frac46=\frac23$ et $P(A\cap B)=\frac26=\frac13$, donc $P_A(B)=\frac{1/3}{2/3}=\frac12$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Interpréter le conditionnement.**
Conditionner par $A$ revient à restreindre l'univers à $A$ et à renormaliser les probabilités : chaque probabilité est divisée par $P(A)$.

**Étape 2 — Calculer la somme.**
La somme des probabilités des issues de $A$ après conditionnement vaut $P_A(A)=\frac{P(A\cap A)}{P(A)}=\frac{P(A)}{P(A)}=1$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P(A)$, est la somme avant conditionnement, qui vaut en général moins de $1$. La proposition C, $0$, correspondrait à un événement impossible. La proposition D, $2$, dépasse $1$ et ne peut être une probabilité. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En équiprobabilité, $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{\operatorname{card}(A\cap B)/\operatorname{card}(\Omega)}{\operatorname{card}(A)/\operatorname{card}(\Omega)}=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$ : A est vraie. Conditionner par $A$ revient à restreindre l'univers à $A$ : B est vraie.

**Étape 2 — Vérifier C.**
La formule précédente montre que l'on compte les issues de $A\cap B$, c'est-à-dire les issues de $B$ qui sont dans $A$, parmi les issues de $A$ seulement : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D divise par $\operatorname{card}(\Omega)$ : elle donne $P(A\cap B)$ et non $P_A(B)$. Par exemple, avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(\Omega)}=\frac16$, alors que $P_A(B)=\frac13$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$. », B : « Conditionner par $A$ revient à restreindre l'univers à $A$. » et C : « On compte les issues de $B$ parmi celles de $A$ seulement. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est pair » restreint l'univers aux issues $A=\{2\,;\,4\,;\,6\}$, soit $3$ issues équiprobables.

**Étape 2 — Compter.**
Parmi ces $3$ issues, une seule vaut $4$. Donc $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac13$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac36=\frac12$ et $P(A\cap B)=\frac16$, on obtient $P_A(B)=\frac{1/6}{1/2}=\frac13$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/3 ».`,
    r`**Étape 1 — Restreindre l'univers.**
L'urne contient $3+2+3=8$ boules. L'information « la boule n'est pas noire » restreint l'univers aux boules rouges et blanches, soit $3+2=5$ boules équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $5$ boules, $3$ sont rouges. Donc $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac35$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac35=0.6$. Par la formule générale, $P(A)=\frac58$ et $P(A\cap B)=\frac38$, donc $P_A(B)=\frac{3/8}{5/8}=\frac35$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.6}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Un jeu de $32$ cartes contient $16$ cartes rouges et $16$ cartes noires. L'information « la carte est rouge » restreint l'univers aux $16$ cartes rouges.

**Étape 2 — Compter les issues favorables.**
Parmi ces $16$ cartes rouges, il y a $2$ dames : la dame de cœur et la dame de carreau. Donc $P_A(B)=\frac{2}{16}=\frac18$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac14$, correspondrait à $4$ dames rouges sur $16$, ce qui est faux. La proposition B, $\frac{1}{16}$, oublie qu'il y a $2$ dames rouges. La proposition D, $\frac{1}{32}$, est la probabilité d'obtenir une carte précise, par exemple la dame de cœur, sans conditionnement. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac18$ ».`,
    r`**Étape 1 — Vérifier A.**
Apprendre que le résultat est pair restreint l'univers aux issues $2$, $4$ et $6$ : l'univers restreint est $\{2\,;\,4\,;\,6\}$. A est vraie.

**Étape 2 — Vérifier B et C.**
Parmi ces $3$ issues, une seule vaut $6$, donc $P_{\text{pair}}(\text{obtenir } 6)=\frac13$ : B est vraie. Les multiples de $3$ parmi $\{2\,;\,4\,;\,6\}$ se réduisent à $6$, donc la probabilité vaut aussi $\frac13$ : C est vraie.

**Étape 3 — Éliminer D.**
Parmi les $3$ issues de l'univers restreint, une seule vaut $2$, donc $P_{\text{pair}}(\text{obtenir } 2)=\frac13$ et non $\frac16$. La proposition D oublie de restreindre le dénominateur à $\operatorname{card}(A)=3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'univers restreint est $\{2\,;\,4\,;\,6\}$. », B : « $P_{\text{pair}}(\text{obtenir } 6)=\frac13$. » et C : « $P_{\text{pair}}(\text{obtenir un multiple de } 3)=\frac13$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
On choisit un élève au hasard parmi $30$. L'information « l'élève choisi est une fille » restreint l'univers aux $20$ filles de la classe.

**Étape 2 — Compter les issues favorables.**
Parmi ces $20$ filles, $8$ portent des lunettes. Donc $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac{8}{20}$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac{8}{20}=0.4$. Par la formule générale, $P(A)=\frac{20}{30}$ et $P(A\cap B)=\frac{8}{30}$, donc $P_A(B)=\frac{8/30}{20/30}=\frac{8}{20}=0.4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est supérieur ou égal à $3$ » restreint l'univers aux issues $A=\{3\,;\,4\,;\,5\,;\,6\}$, soit $4$ issues équiprobables.

**Étape 2 — Compter.**
Parmi ces $4$ issues, les nombres premiers sont $3$ et $5$, soit $2$ issues. Donc $P_A(B)=\frac24=\frac12$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac46=\frac23$ et $P(A\cap B)=\frac26=\frac13$, on obtient $P_A(B)=\frac{1/3}{2/3}=\frac12$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/2 » (soit $0.5$).`,
    r`**Étape 1 — Compter les issues de l'univers restreint.**
Un jeu de $32$ cartes contient $16$ cartes rouges et $16$ cartes noires. Le nombre de paires de même couleur est $\binom{16}{2}+\binom{16}{2}=120+120=240$.

**Étape 2 — Compter les issues favorables.**
Les paires formées de deux cartes rouges sont au nombre de $\binom{16}{2}=120$.

**Étape 3 — Calculer.**
En équiprobabilité, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}=\frac{120}{240}=\frac12=0.5$. Par symétrie entre les deux couleurs, ce résultat était prévisible.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Restreindre l'univers.**
On choisit un élève au hasard parmi $30$. L'information « il fait de l'anglais » restreint l'univers aux $18$ élèves qui font de l'anglais.

**Étape 2 — Compter les issues favorables.**
Parmi ces $18$ élèves, $6$ font aussi de l'espagnol. Donc $P_A(B)=\frac{6}{18}=\frac13$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac{6}{30}$, est $P(A\cap B)$ et non une probabilité conditionnelle. La proposition B, $\frac{18}{30}$, est $P(A)$. La proposition C, $\frac{6}{12}$, divise par le nombre d'élèves qui ne font pas d'anglais, ce qui n'a pas de sens ici. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac13$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Conditionner par $A$ revient à restreindre l'univers à $A$ : A est vraie. Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$ : B est vraie.

**Étape 2 — Vérifier C.**
Après conditionnement par $A$, les probabilités des issues de $A$ sont divisées par $P(A)$, donc leur somme vaut $P_A(A)=1$ : elles sont renormalisées. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D divise par le nombre d'issues de $B$ au lieu de celui de $A$. Par exemple, avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(B)}=\frac12$, alors que $P_A(B)=\frac13$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Conditionner par $A$ revient à restreindre l'univers à $A$. », B : « Dans le cas équiprobable, $P_A(B)$ est le quotient du nombre d'issues de $A\cap B$ par le nombre d'issues de $A$. » et C : « Après conditionnement par $A$, les probabilités des issues de $A$ sont renormalisées pour que leur somme vaille $1$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est strictement supérieur à $2$ » restreint l'univers aux issues $A=\{3\,;\,4\,;\,5\,;\,6\}$, soit $4$ issues équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $4$ issues, les multiples de $3$ sont $3$ et $6$, soit $2$ issues. Donc $P_A(B)=\frac24=\frac12$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac24=0.5$. Par la formule générale, $P(A)=\frac46=\frac23$ et $P(A\cap B)=\frac26=\frac13$, donc $P_A(B)=\frac{1/3}{2/3}=\frac12$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est strictement supérieur à $1$ » restreint l'univers aux issues $A=\{2\,;\,3\,;\,4\,;\,5\,;\,6\}$, soit $5$ issues équiprobables.

**Étape 2 — Compter.**
Parmi ces $5$ issues, les diviseurs de $6$ sont $2$, $3$ et $6$, soit $3$ issues. Donc $P_A(B)=\frac35$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac56$ et $P(A\cap B)=\frac36=\frac12$, on obtient $P_A(B)=\frac{1/2}{5/6}=\frac12\times\frac65=\frac35$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 3/5 » (soit $0.6$).`,
    r`**Étape 1 — Restreindre l'univers.**
L'urne contient $4$ boules rouges et $2$ boules bleues, soit $6$ boules. La première boule tirée est rouge et n'est pas remise : il reste donc $3$ boules rouges et $2$ boules bleues, soit $5$ boules équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $5$ boules restantes, $2$ sont bleues. Donc la probabilité cherchée vaut $\frac25$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $\frac13$, correspondrait à $2$ boules bleues sur $6$, ce qui oublie que la première boule n'est pas remise. La proposition C, $\frac12$, correspondrait à $2$ bleues sur $4$ ou à $3$ rouges sur $6$. La proposition D, $\frac23$, est la probabilité que la seconde boule soit rouge, et non bleue. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac25$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$ : A est vraie. Conditionner par $A$ restreint l'univers à $A$ : B est vraie.

**Étape 2 — Vérifier C.**
$P_A(A)=\frac{P(A\cap A)}{P(A)}=\frac{P(A)}{P(A)}=1$ et $P_A(\varnothing)=\frac{P(A\cap\varnothing)}{P(A)}=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D divise par $\operatorname{card}(B)$ au lieu de $\operatorname{card}(A)$. Avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on obtient $\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(B)}=\frac12$, alors que $P_A(B)=\frac13$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans le cas équiprobable, $P_A(B)=\frac{\operatorname{card}(A\cap B)}{\operatorname{card}(A)}$. », B : « Conditionner par $A$ restreint l'univers à $A$. » et C : « $P_A(A)=1$ et $P_A(\varnothing)=0$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Un jeu de $32$ cartes contient $16$ cartes rouges. L'information « la carte tirée est rouge » restreint l'univers à ces $16$ cartes.

**Étape 2 — Compter les issues favorables.**
Parmi ces $16$ cartes rouges, il y a $6$ figures : $2$ rois, $2$ dames et $2$ valets rouges. Donc $P_A(B)=\frac{6}{16}$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac{6}{16}=\frac38=0.375$. Par la formule générale, $P(A)=\frac{16}{32}=\frac12$ et $P(A\cap B)=\frac{6}{32}=\frac{3}{16}$, donc $P_A(B)=\frac{3/16}{1/2}=\frac38$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.375}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Les couples de résultats donnant une somme égale à $6$ sont $(1\,;\,5)$, $(2\,;\,4)$, $(3\,;\,3)$, $(4\,;\,2)$ et $(5\,;\,1)$ : il y en a $5$, équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $5$ couples, ceux qui comportent au moins un $2$ sont $(2\,;\,4)$ et $(4\,;\,2)$ : il y en a $2$.

**Étape 3 — Calculer.**
La probabilité conditionnelle cherchée vaut donc $\frac25=0.4$. On peut aussi écrire $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{2/36}{5/36}=\frac25$, ce qui confirme le résultat.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est un diviseur de $12$ » restreint l'univers aux issues $A=\{1\,;\,2\,;\,3\,;\,4\,;\,6\}$, soit $5$ issues équiprobables.

**Étape 2 — Compter.**
Parmi ces $5$ issues, une seule vaut $6$. Donc $P_A(B)=\frac15$.

**Étape 3 — Vérifier par la formule.**
Avec $P(A)=\frac56$ et $P(A\cap B)=\frac16$, on obtient $P_A(B)=\frac{1/6}{5/6}=\frac15$. Le résultat est cohérent.

> **Conclusion.** La probabilité est « 1/5 » (soit $0.2$).`,
  ],
  "1re-probabilites-conditionnelles-p2-s2": [
    r`**Étape 1 — Rappeler la formule de multiplication.**
Si $P(A)>0$, la définition $P_A(B)=\frac{P(A\cap B)}{P(A)}$ donne, en multipliant par $P(A)$, l'égalité $P(A\cap B)=P(A)\,P_A(B)$. C'est la proposition A.

**Étape 2 — Vérifier la cohérence.**
Le membre de droite est le produit de la probabilité de $A$ par la probabilité conditionnelle de $B$ sachant $A$. On retrouve bien $P(A\cap B)\le P(A)$ puisque $P_A(B)\le1$.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $P(A)\,P_B(A)$, mélange $P(A)$ et une conditionnelle sachant $B$ : le produit correct correspondant serait $P(B)\,P_B(A)$. La proposition C additionne au lieu de multiplier. La proposition D divise par $P(A)$ au lieu de multiplier. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A)\,P_A(B)$ ».`,
    r`**Étape 1 — Écrire la formule de multiplication.**
Comme $P(A)=0.5>0$, on peut utiliser $P(A\cap B)=P(A)\,P_A(B)$.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B)=0.5\times0.4$.

**Étape 3 — Calculer et vérifier.**
On trouve $P(A\cap B)=0.2$. On vérifie que $P(A\cap B)\le P(A)$, c'est-à-dire $0.2\le0.5$, et que $P_A(B)=\frac{0.2}{0.5}=0.4$. Le résultat $0.2$ est bien compris entre $0$ et $1$, et il est cohérent avec la formule de multiplication.

> **Conclusion.** La valeur est $\boxed{0.2}$.`,
    r`**Étape 1 — Appliquer la formule de multiplication à B et A.**
Si $P(B)>0$, la définition de $P_B(A)$ donne $P_B(A)=\frac{P(B\cap A)}{P(B)}$. Comme $B\cap A=A\cap B$, en multipliant par $P(B)$ on obtient $P(A\cap B)=P(B)\,P_B(A)$. C'est la proposition B.

**Étape 2 — Vérifier.**
Cette formule est la version symétrique de $P(A\cap B)=P(A)\,P_A(B)$ : on choisit celle dont on connaît les deux facteurs.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est incomplète : $P(A)\,P_A(B)$ n'est valable que si $P(A)>0$, et l'énoncé ne donne que $P(B)>0$. La proposition C, $P(B)\,P_A(B)$, associe $P(B)$ à une conditionnelle sachant $A$. La proposition D, $P(A)\,P_B(A)$, associe $P(A)$ à une conditionnelle sachant $B$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P(B)\,P_B(A)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $P(A)>0$, la définition donne $P(A\cap B)=P(A)\,P_A(B)$ : A est vraie. Si $P(B)>0$, en appliquant la même formule à $B$ et $A$ avec $B\cap A=A\cap B$, on obtient $P(A\cap B)=P(B)\,P_B(A)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $P(A)>0$ et $P(B)>0$, les deux formules donnent la même quantité $P(A\cap B)$, donc $P(A)\,P_A(B)=P(B)\,P_B(A)$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D, $P(A\cap B)=P(A)\,P_B(A)$, mélange $P(A)$ et la conditionnelle sachant $B$. La formule correcte utilisant $P_B(A)$ est $P(A\cap B)=P(B)\,P_B(A)$. Par exemple, avec $P(A)=0.4$, $P(B)=0.5$ et $P(A\cap B)=0.2$, on a $P_B(A)=0.4$ et $P(A)\,P_B(A)=0.16\neq0.2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$. », B : « Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$. » et C : « Si $P(A)>0$ et $P(B)>0$, alors $P(A)\,P_A(B)=P(B)\,P_B(A)$. ».`,
    r`**Étape 1 — Utiliser la formule de multiplication.**
Comme $P(A)=0.4>0$, on a $P(A\cap B)=P(A)\,P_A(B)$.

**Étape 2 — Calculer.**
On obtient $P(A\cap B)=0.4\times0.5=0.2$.

**Étape 3 — Vérifier.**
On a bien $P(A\cap B)\le P(A)$, car $0.2\le0.4$. De plus, $\frac{P(A\cap B)}{P(A)}=\frac{0.2}{0.4}=0.5=P_A(B)$, ce qui confirme le résultat. Enfin, $0.2$ est compris entre $0$ et $1$, comme toute probabilité.

> **Conclusion.** La valeur est « 0.2 » (soit $\frac15$).`,
    r`**Étape 1 — Écrire la formule de multiplication.**
Comme $P(A\cap B)=0.15>0$, on a $P(A)>0$ et la formule $P(A\cap B)=P(A)\,P_A(B)$ s'applique.

**Étape 2 — Isoler P(A).**
On obtient $P(A)=\frac{P(A\cap B)}{P_A(B)}=\frac{0.15}{0.3}$.

**Étape 3 — Calculer et vérifier.**
On trouve $P(A)=\frac{0.15}{0.3}=0.5$. Vérification : $P(A)\,P_A(B)=0.5\times0.3=0.15=P(A\cap B)$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer la définition.**
Comme $P(A)=0.8>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.2}{0.8}$.

**Étape 2 — Calculer.**
On obtient $P_A(B)=\frac{0.2}{0.8}=\frac14=0.25$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $0.16$, est le produit $P(A)\times P(A\cap B)$ et non un quotient. La proposition B, $0.6$, est la différence $P(A)-P(A\cap B)$. La proposition D, $4$, est l'inverse du bon résultat et dépasse $1$, ce qui est impossible pour une probabilité. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0.25$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $P(A)>0$, $P(A\cap B)=P(A)\,P_A(B)$ : A est vraie. Si $P(B)>0$, $P(A\cap B)=P(B)\,P_B(A)$ : B est vraie.

**Étape 2 — Vérifier C.**
En remplaçant $P(A\cap B)$ par $P(B)\,P_B(A)$ dans $P_A(B)=\frac{P(A\cap B)}{P(A)}$, on obtient $P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $P(A\cap B)=P(A)\,P(B)$, ce qui n'est vrai que dans le cas particulier où $A$ et $B$ sont indépendants. En général c'est faux : avec $P(A)=0.5$, $P(B)=0.4$ et $P_A(B)=0.5$, on a $P(A\cap B)=0.25$, alors que $P(A)\,P(B)=0.2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(A\cap B)=P(A)\,P_A(B)$. », B : « $P(A\cap B)=P(B)\,P_B(A)$. » et C : « $P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$. ».`,
    r`**Étape 1 — Écrire la formule de multiplication.**
Comme $P(B)=0.7>0$, on utilise la version symétrique $P(A\cap B)=P(B)\,P_B(A)$.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B)=0.7\times0.2$.

**Étape 3 — Calculer et vérifier.**
On trouve $P(A\cap B)=0.14$. On vérifie que $P(A\cap B)\le P(B)$, car $0.14\le0.7$, et que $\frac{0.14}{0.7}=0.2=P_B(A)$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.14}$.`,
    r`**Étape 1 — Appliquer la définition.**
Comme $P(B)=0.5>0$, on a $P_B(A)=\frac{P(B\cap A)}{P(B)}=\frac{P(A\cap B)}{P(B)}$.

**Étape 2 — Calculer.**
On obtient $P_B(A)=\frac{0.3}{0.5}=0.6$.

**Étape 3 — Vérifier par la formule de multiplication.**
On a $P(B)\,P_B(A)=0.5\times0.6=0.3=P(A\cap B)$. Le résultat est cohérent et compris entre $0$ et $1$. On pouvait aussi écrire directement $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0.3}{0.5}=0.6$.

> **Conclusion.** La valeur est « 0.6 » (soit $\frac35$).`,
    r`**Étape 1 — Calculer P(A inter B).**
Comme $P(B)=0.6>0$, la formule de multiplication donne $P(A\cap B)=P(B)\,P_B(A)=0.6\times0.25=0.15$.

**Étape 2 — Calculer P_A(B).**
Comme $P(A)=0.5>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.15}{0.5}$.

**Étape 3 — Conclure et vérifier.**
On obtient $P_A(B)=0.3$. Vérification par l'autre formule : $P(A)\,P_A(B)=0.5\times0.3=0.15=P(B)\,P_B(A)$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.3}$.`,
    r`**Étape 1 — Appliquer la définition.**
Comme $P(A)=0.4>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.2}{0.4}$.

**Étape 2 — Calculer.**
On obtient $P_A(B)=\frac{0.2}{0.4}=0.5$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $0.2$, est $P(A\cap B)$. La proposition B, $0.4$, est $P(A)$, qui vaut aussi $P_B(A)$ ici mais n'est pas $P_A(B)$. La proposition C, $0.8$, est le quotient inversé $\frac{P(A)}{P(B)}=\frac{0.4}{0.5}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0.5$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $P(A)>0$, la formule de multiplication est $P(A\cap B)=P(A)\,P_A(B)$ : A est vraie. Connaissant $P(A)$ et $P_A(B)$, ce produit donne directement $P(A\cap B)$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $P(B)>0$, la version symétrique donne $P(A\cap B)=P(B)\,P_B(A)$ : C est vraie.

**Étape 3 — Éliminer D.**
La formule $P(A\cap B)=P(A)\,P_A(B)$ exige $P(A)>0$, car $P_A(B)$ est définie par une division par $P(A)$. La condition $P(B)>0$ ne suffit pas à définir $P_A(B)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$. », B : « La formule $P(A\cap B)=P(A)\,P_A(B)$ permet de calculer une intersection connaissant $P(A)$ et $P_A(B)$. » et C : « Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$. ».`,
    r`**Étape 1 — Traduire les données.**
Soit $A$ l'événement « la personne possède un chien » et $B$ l'événement « la personne possède un chat ». On a $P(A)=0.4$ et $P_A(B)=0.3$.

**Étape 2 — Appliquer la formule de multiplication.**
On cherche $P(A\cap B)=P(A)\,P_A(B)=0.4\times0.3$.

**Étape 3 — Calculer et vérifier.**
On obtient $P(A\cap B)=0.12$. Le résultat est inférieur à $P(A)=0.4$, ce qui est cohérent avec une intersection.

> **Conclusion.** La valeur est $\boxed{0.12}$.`,
    r`**Étape 1 — Utiliser la formule de multiplication.**
Comme $P(A\cap B)=0.12>0$, on a $P(A)>0$ et $P(A\cap B)=P(A)\,P_A(B)$.

**Étape 2 — Isoler P(A).**
On obtient $P(A)=\frac{P(A\cap B)}{P_A(B)}=\frac{0.12}{0.4}$.

**Étape 3 — Calculer et vérifier.**
On trouve $P(A)=\frac{0.12}{0.4}=0.3$. Vérification : $P(A)\,P_A(B)=0.3\times0.4=0.12=P(A\cap B)$. Le résultat est cohérent.

> **Conclusion.** La valeur est « 0.3 » (soit $\frac{3}{10}$).`,
    r`**Étape 1 — Calculer P(A inter B).**
Comme $P(B)=0.5>0$, la formule de multiplication donne $P(A\cap B)=P(B)\,P_B(A)=0.5\times0.3=0.15$.

**Étape 2 — Calculer P_A(B).**
Comme $P(A)=0.6>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.15}{0.6}=0.25$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $0.3$, est $P_B(A)$ et non $P_A(B)$. La proposition C, $0.5$, est $P(B)$. La proposition D, $0.18$, est le produit $P(A)\times P_B(A)=0.6\times0.3$, qui mélange les deux formules. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0.25$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $P(A)>0$, $P(A\cap B)=P(A)\,P_A(B)$ : A est vraie. Si $P(B)>0$, $P(A\cap B)=P(B)\,P_B(A)$ : B est vraie.

**Étape 2 — Vérifier C.**
En remplaçant $P(A\cap B)$ par $P(B)\,P_B(A)$ dans $P_A(B)=\frac{P(A\cap B)}{P(A)}$, on obtient $P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$ : C est vraie.

**Étape 3 — Éliminer D.**
Lorsque $P(A)=0$, la quantité $P_A(B)$ n'est pas définie : la formule $P(A\cap B)=P(A)\,P_A(B)$ n'a donc aucun sens dans ce cas. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$, alors $P(A\cap B)=P(A)\,P_A(B)$. », B : « Si $P(B)>0$, alors $P(A\cap B)=P(B)\,P_B(A)$. » et C : « Si $P(A)>0$ et $P(B)>0$, alors $P_A(B)=\frac{P(B)\,P_B(A)}{P(A)}$. ».`,
    r`**Étape 1 — Traduire les données.**
Soit $A$ l'événement « l'élève est en première » et $B$ l'événement « l'élève est une fille ». On a $P(A)=0.25$ et $P_A(B)=0.6$.

**Étape 2 — Appliquer la formule de multiplication.**
On cherche $P(A\cap B)=P(A)\,P_A(B)=0.25\times0.6$.

**Étape 3 — Calculer et vérifier.**
On obtient $P(A\cap B)=0.15$. Le résultat est inférieur à $P(A)=0.25$, ce qui est cohérent avec une intersection.

> **Conclusion.** La valeur est $\boxed{0.15}$.`,
    r`**Étape 1 — Traduire les données.**
Soit $A$ l'événement « l'élève fait de l'anglais » et $B$ l'événement « l'élève fait de l'espagnol ». On a $P(A)=0.6$ et $P(A\cap B)=0.3$.

**Étape 2 — Appliquer la définition.**
Comme $P(A)=0.6>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0.3}{0.6}$.

**Étape 3 — Calculer et vérifier.**
On obtient $P_A(B)=0.5$. Vérification par la formule de multiplication : $P(A)\,P_A(B)=0.6\times0.5=0.3=P(A\cap B)$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer la définition.**
Comme $P(B)=0.8>0$, on a $P_B(A)=\frac{P(B\cap A)}{P(B)}=\frac{P(A\cap B)}{P(B)}$.

**Étape 2 — Calculer.**
On obtient $P_B(A)=\frac{0.4}{0.8}=0.5$.

**Étape 3 — Vérifier par la formule de multiplication.**
On a $P(B)\,P_B(A)=0.8\times0.5=0.4=P(A\cap B)$. Le résultat est cohérent et compris entre $0$ et $1$. On pouvait aussi écrire directement $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0.4}{0.8}=0.5$.

> **Conclusion.** La valeur est « 0.5 » (soit $\frac12$).`,
  ],
  "1re-probabilites-conditionnelles-p2-s3": [
    r`**Étape 1 — Appliquer la définition.**
Pour $P(A)>0$, on a $P_A(A)=\frac{P(A\cap A)}{P(A)}=\frac{P(A)}{P(A)}=1$. C'est la proposition A.

**Étape 2 — Interpréter.**
Sachant que $A$ est réalisé, l'événement $A$ est certain : sa probabilité conditionnelle vaut $1$. C'est cohérent avec le fait que $A$ devient l'univers restreint.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $0$, correspondrait à un événement impossible. La proposition C, $P(A)$, est la probabilité de $A$ avant conditionnement, qui est en général strictement inférieure à $1$. La proposition D, $1-P(A)$, est la probabilité de $\overline{A}$ et non de $A$ sachant $A$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Utiliser la propriété de l'événement contraire.**
Pour $P(A)>0$ et tout événement $B$, on a $P_A(\overline{B})=1-P_A(B)$.

**Étape 2 — Remplacer.**
On obtient $P_A(\overline{B})=1-0.3$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(\overline{B})=0.7$. Le résultat est compris entre $0$ et $1$. De plus, $P_A(B)+P_A(\overline{B})=0.3+0.7=1$, ce qui confirme la propriété.

> **Conclusion.** La valeur est $\boxed{0.7}$.`,
    r`**Étape 1 — Se ramener à la définition.**
Si $B$ et $C$ sont incompatibles, alors $A\cap B$ et $A\cap C$ le sont aussi, et $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$.

**Étape 2 — Additionner.**
On a donc $P(A\cap(B\cup C))=P(A\cap B)+P(A\cap C)$. En divisant par $P(A)>0$, on obtient $P_A(B\cup C)=P_A(B)+P_A(C)$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P_A(B)\times P_A(C)$, est un produit et ne correspond pas à une réunion. La proposition C, $P_A(B)-P_A(C)$, est une différence. La proposition D, $1$, n'est vraie que si $B\cup C$ contient $A$ tout entier. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P_A(B)+P_A(C)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$P_A(A)=\frac{P(A\cap A)}{P(A)}=\frac{P(A)}{P(A)}=1$ : A est vraie. $P_A(\varnothing)=\frac{P(A\cap\varnothing)}{P(A)}=\frac{0}{P(A)}=0$ : B est vraie.

**Étape 2 — Vérifier C.**
$A\cap B$ et $A\cap\overline{B}$ sont incompatibles et leur réunion vaut $A$, donc $P(A)=P(A\cap B)+P(A\cap\overline{B})$. En divisant par $P(A)$, on obtient $1=P_A(B)+P_A(\overline{B})$, soit $P_A(\overline{B})=1-P_A(B)$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $P_A(B\cup C)=P_A(B)+P_A(C)$ pour tous $B$ et $C$, sans hypothèse d'incompatibilité. C'est faux en général : avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{2\,;\,4\}$ et $C=\{4\,;\,6\}$, on a $P_A(B\cup C)=1$ alors que $P_A(B)+P_A(C)=\frac23+\frac23=\frac43$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(A)=1$. », B : « $P_A(\varnothing)=0$. » et C : « $P_A(\overline{B})=1-P_A(B)$. ».`,
    r`**Étape 1 — Utiliser la propriété de l'événement contraire.**
Pour $P(A)>0$, on a $P_A(\overline{B})=1-P_A(B)$.

**Étape 2 — Remplacer.**
On obtient $P_A(\overline{B})=1-0.25$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(\overline{B})=0.75$. Le résultat est compris entre $0$ et $1$, et $P_A(B)+P_A(\overline{B})=0.25+0.75=1$. On peut aussi vérifier que $P(A\cap B)=0.4\times0.25=0.1$ et $P(A\cap\overline{B})=0.4\times0.75=0.3$, dont la somme vaut $0.4=P(A)$.

> **Conclusion.** La valeur est « 0.75 » (soit $\frac34$).`,
    r`**Étape 1 — Utiliser la propriété de l'événement contraire.**
Pour $P(A)>0$, on a $P_A(\overline{B})=1-P_A(B)$.

**Étape 2 — Remplacer.**
On obtient $P_A(\overline{B})=1-0.35$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(\overline{B})=0.65$. Le résultat est compris entre $0$ et $1$. De plus, $P_A(B)+P_A(\overline{B})=0.35+0.65=1$, ce qui confirme la propriété. On peut aussi calculer $P(A\cap\overline{B})=P(A)\,P_A(\overline{B})=0.6\times0.65=0.39$.

> **Conclusion.** La valeur est $\boxed{0.65}$.`,
    r`**Étape 1 — Distribuer l'intersection par A.**
On a $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$. En appliquant la formule du crible à $A\cap B$ et $A\cap C$, on obtient $P(A\cap(B\cup C))=P(A\cap B)+P(A\cap C)-P(A\cap B\cap C)$.

**Étape 2 — Diviser par P(A).**
Comme $P(A)>0$, en divisant chaque terme par $P(A)$, on obtient $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie de retrancher l'intersection : elle ne vaut que si $B$ et $C$ sont incompatibles. La proposition B ajoute l'intersection au lieu de la retrancher. La proposition D est un produit et ne correspond pas à une réunion. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $P_A(B)+P_A(C)-P_A(B\cap C)$ ».`,
    r`**Étape 1 — Vérifier A.**
En distribuant l'intersection par $A$ et en appliquant la formule du crible, on obtient $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$P_A(\overline{B})=1-P_A(B)$ : B est vraie. $P_A(A)=\frac{P(A\cap A)}{P(A)}=1$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $P_A(B\cup C)=P_A(B)+P_A(C)$ pour tous $B$ et $C$, ce qui oublie de retrancher $P_A(B\cap C)$. Avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{2\,;\,4\}$ et $C=\{4\,;\,6\}$, on a $P_A(B\cup C)=1$ alors que $P_A(B)+P_A(C)=\frac23+\frac23=\frac43$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$. », B : « $P_A(\overline{B})=1-P_A(B)$. » et C : « $P_A(A)=1$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est inférieur ou égal à $5$ » restreint l'univers aux issues $A=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, soit $5$ issues équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $5$ issues, celles qui ne sont pas dans $\{1\,;\,2\,;\,3\}$ sont $4$ et $5$, soit $2$ issues. Donc $P_A(\overline{B})=\frac25$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac25=0.4$. Par la propriété de l'événement contraire, $P_A(B)=1-0.4=0.6=\frac35$, ce qui correspond bien aux $3$ issues $1$, $2$ et $3$ sur $5$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.4}$.`,
    r`**Étape 1 — Utiliser la propriété de l'événement contraire.**
Pour $P(A)>0$, on a $P_A(\overline{B})=1-P_A(B)$.

**Étape 2 — Remplacer.**
On obtient $P_A(\overline{B})=1-0.6$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(\overline{B})=0.4$. Le résultat est compris entre $0$ et $1$, et $P_A(B)+P_A(\overline{B})=0.6+0.4=1$. On peut aussi vérifier que $P(A\cap B)=0.8\times0.6=0.48$ et $P(A\cap\overline{B})=0.8\times0.4=0.32$, dont la somme vaut $0.8=P(A)$.

> **Conclusion.** La valeur est « 0.4 » (soit $\frac25$).`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $P(A)>0$, on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.

**Étape 2 — Remplacer.**
On obtient $P_A(B\cup C)=0.3+0.4-0.1$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(B\cup C)=0.6$. Le résultat est compris entre $0$ et $1$ et il est supérieur à $P_A(B)=0.3$ et à $P_A(C)=0.4$, comme attendu pour une réunion. De plus, $P_A(B\cup C)\ge\max(P_A(B)\,;\,P_A(C))$.

> **Conclusion.** La valeur est $\boxed{0.6}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est pair » restreint l'univers aux issues $A=\{2\,;\,4\,;\,6\}$, soit $3$ issues équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $3$ issues, celles qui appartiennent à $B=\{1\,;\,2\,;\,3\,;\,4\}$ sont $2$ et $4$, soit $2$ issues. Donc $P_A(B)=\frac23$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac16$, est $P(A\cap B)$ et non une probabilité conditionnelle. La proposition B, $\frac13$, correspondrait à une seule issue favorable sur trois. La proposition C, $\frac12$, correspondrait à une issue sur deux. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac23$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $P_A(B)>P(B)$, l'information $A$ augmente la probabilité de $B$ : on dit que $A$ favorise $B$. A est vraie. Si $P_A(B)<P(B)$, l'information $A$ diminue la probabilité de $B$ : $A$ défavorise $B$. B est vraie.

**Étape 2 — Vérifier C.**
Si $P_A(B)=P(B)$, l'information $A$ ne modifie pas la probabilité de $B$ : c'est la définition de l'indépendance. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $P_A(B)$ et $P_{\overline{A}}(B)$ sont pondérés par des probabilités différentes. Par exemple, avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $P_A(B)=\frac13$ et $P_{\overline{A}}(B)=\frac13$, dont la somme vaut $\frac23\neq1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P_A(B)>P(B)$, alors $A$ favorise $B$. », B : « Si $P_A(B)<P(B)$, alors $A$ défavorise $B$. » et C : « Si $P_A(B)=P(B)$, l'information $A$ ne modifie pas la probabilité de $B$. ».`,
    r`**Étape 1 — Restreindre l'univers.**
Un jeu de $32$ cartes contient $8$ cœurs. L'information « la carte est un cœur » restreint l'univers à ces $8$ cartes équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $8$ cœurs, $3$ sont des figures : le roi, la dame et le valet de cœur. Les cartes qui ne sont pas des figures sont donc au nombre de $8-3=5$. Ainsi $P_A(\overline{B})=\frac58$.

**Étape 3 — Calculer et vérifier.**
On obtient $\frac58=0.625$. Par la propriété de l'événement contraire, $P_A(B)=1-0.625=0.375=\frac38$, ce qui correspond aux $3$ figures sur $8$ cœurs. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.625}$.`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $P(A)>0$, on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.

**Étape 2 — Remplacer.**
On obtient $P_A(B\cup C)=0.4+0.5-0.1$.

**Étape 3 — Calculer et vérifier.**
On trouve $P_A(B\cup C)=0.8$. Le résultat est compris entre $0$ et $1$ et il est supérieur à $P_A(B)=0.4$ et à $P_A(C)=0.5$, comme attendu pour une réunion. De plus, $P_A(B\cap C)=0.1\le\min(0.4\,;\,0.5)$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.8 » (soit $\frac45$).`,
    r`**Étape 1 — Démontrer la propriété.**
$A\cap B$ et $A\cap\overline{B}$ sont incompatibles et leur réunion vaut $A$. Donc $P(A)=P(A\cap B)+P(A\cap\overline{B})$. En divisant par $P(A)>0$, on obtient $1=P_A(B)+P_A(\overline{B})$, soit $P_A(\overline{B})=1-P_A(B)$. C'est la proposition A.

**Étape 2 — Vérifier sur un exemple.**
Avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $P_A(B)=\frac13$ et $P_A(\overline{B})=\frac23=1-\frac13$. La formule est cohérente.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $P_A(B)-1$, est négative puisque $P_A(B)\le1$. La proposition C, $1+P_A(B)$, dépasse $1$ dès que $P_A(B)>0$. La proposition D, $-P_A(B)$, est négative. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1-P_A(B)$ ».`,
    r`**Étape 1 — Vérifier A.**
En distribuant l'intersection par $A$ et en appliquant la formule du crible, on obtient $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
$P_A(\overline{B})=1-P_A(B)$ : B est vraie. $P_A(A)=\frac{P(A\cap A)}{P(A)}=1$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $P_A(B)$ et $P_{\overline{A}}(B)$ ne sont pas complémentaires. Avec un dé et $A=\{2\,;\,4\,;\,6\}$, $B=\{5\,;\,6\}$, on a $P_A(B)=\frac13$ et $P_{\overline{A}}(B)=\frac13$, dont la somme vaut $\frac23\neq1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$. », B : « $P_A(\overline{B})=1-P_A(B)$. » et C : « $P_A(A)=1$. ».`,
    r`**Étape 1 — Calculer P_A(B union C).**
Pour $P(A)>0$, on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)=0.5+0.6-0.2=0.9$.

**Étape 2 — Utiliser la formule de multiplication.**
On cherche $P(A\cap(B\cup C))$. Comme $P(A)=0.4>0$, on a $P(A\cap(B\cup C))=P(A)\,P_A(B\cup C)$.

**Étape 3 — Calculer et vérifier.**
On obtient $0.4\times0.9=0.36$. Le résultat est inférieur à $P(A)=0.4$, ce qui est cohérent avec une intersection. De plus, $P_A(B\cup C)=0.9$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.36}$.`,
    r`**Étape 1 — Calculer P_A(B union C).**
Pour $P(A)>0$, on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)=0.25+0.5-0.1=0.65$.

**Étape 2 — Utiliser la formule de multiplication.**
On cherche $P(A\cap(B\cup C))$. Comme $P(A)=0.8>0$, on a $P(A\cap(B\cup C))=P(A)\,P_A(B\cup C)$.

**Étape 3 — Calculer et vérifier.**
On obtient $0.8\times0.65=0.52$. Le résultat est inférieur à $P(A)=0.8$, ce qui est cohérent avec une intersection. De plus, $P_A(B\cup C)=0.65$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.52}$.`,
    r`**Étape 1 — Restreindre l'univers.**
Le dé est équilibré. L'information « le résultat est strictement supérieur à $2$ » restreint l'univers aux issues $A=\{3\,;\,4\,;\,5\,;\,6\}$, soit $4$ issues équiprobables.

**Étape 2 — Compter les issues favorables.**
Parmi ces $4$ issues, celles qui sont paires sont $4$ et $6$, et celle qui vaut $5$ est $5$. Les événements « pair » et « égal à $5$ » sont incompatibles ici, donc les issues favorables sont $4$, $5$ et $6$, soit $3$ issues. Ainsi $P_A(B\cup C)=\frac34$.

**Étape 3 — Vérifier par la formule.**
On a $P_A(B)=\frac24=\frac12$ et $P_A(C)=\frac14$, avec $B\cap C=\varnothing$ donc $P_A(B\cap C)=0$. La formule $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$ donne $\frac12+\frac14-0=\frac34$. Le résultat est cohérent.

> **Conclusion.** La valeur est « 3/4 » (soit $0.75$).`,
  ],
  "1re-probabilites-conditionnelles-p3-s0": [
    r`**Étape 1 — Rappeler la règle de la racine.**
Dans un arbre pondéré, les branches issues de la racine portent les probabilités des événements de la première étape. Ces événements sont incompatibles et leur réunion est l'univers tout entier.

**Étape 2 — Conclure.**
La somme de leurs probabilités vaut donc $1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $0$, correspondrait à une somme nulle, impossible. La proposition C, $2$, dépasse $1$. La proposition D, $\frac12$, ne correspond qu'à un cas particulier où deux branches auraient le même poids. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Rappeler la règle.**
La somme des poids des branches issues de la racine vaut $1$.

**Étape 2 — Écrire l'équation.**
On a donc $0.35+x=1$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=1-0.35=0.65$. Le poids est bien compris entre $0$ et $1$, et $0.35+0.65=1$. Le résultat est cohérent : les deux branches issues de la racine se partagent toute la probabilité, et le poids manquant est le complément à $1$ de $0.35$.

> **Conclusion.** La valeur est $\boxed{0.65}$.`,
    r`**Étape 1 — Rappeler la règle du chemin.**
La probabilité d'un chemin est le produit des poids des branches qui le composent : si les branches ont pour poids $p_1$, $p_2$, ..., $p_k$, alors $P(\text{chemin})=p_1\times p_2\times\cdots\times p_k$. C'est la règle de multiplication appliquée le long du chemin.

**Étape 2 — Conclure.**
C'est la proposition B : « le produit des poids de ses branches ».

**Étape 3 — Éliminer les autres propositions.**
La somme des poids d'un chemin ne représente rien : ce sont les probabilités de plusieurs chemins incompatibles que l'on additionne. La différence et le quotient ne correspondent à aucune règle de lecture d'un arbre. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « le produit des poids de ses branches ».`,
    r`**Étape 1 — Vérifier A et B.**
Les branches issues de la racine portent les probabilités des événements de la première étape : A est vraie. Ces événements sont incompatibles et exhaustifs, donc la somme de leurs probabilités vaut $1$ : B est vraie.

**Étape 2 — Vérifier C.**
La probabilité d'un chemin est le produit des poids de ses branches, d'après la règle de multiplication : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins, et non leur produit. Par exemple, avec deux chemins de probabilités $\frac{3}{10}$ et $\frac{3}{10}$, on obtient $\frac{3}{10}+\frac{3}{10}=\frac35$ et non $\frac{9}{100}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les branches issues de la racine portent les probabilités des événements de la première étape. », B : « La somme des poids des branches issues de la racine vaut $1$. » et C : « La probabilité d'un chemin est le produit des poids de ses branches. ».`,
    r`**Étape 1 — Rappeler la règle du nœud.**
La somme des poids des branches issues d'un même nœud vaut $1$.

**Étape 2 — Écrire l'équation.**
Au nœud considéré, on a donc $0.25+x=1$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=1-0.25=0.75$. Le poids est compris entre $0$ et $1$, et $0.25+0.75=1$. On peut aussi vérifier que la probabilité du chemin complet passant par cette branche vaut $0.4\times0.75=0.3$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.75 » (soit $\frac34$).`,
    r`**Étape 1 — Rappeler la règle du chemin.**
La probabilité d'un chemin est le produit des poids de ses branches.

**Étape 2 — Remplacer.**
On obtient $0.5\times0.4\times0.3$.

**Étape 3 — Calculer et vérifier.**
On a $0.5\times0.4=0.2$, puis $0.2\times0.3=0.06$. Le résultat est compris entre $0$ et $1$, et il est inférieur à chacun des poids, comme attendu pour un produit de nombres de $[0\,;\,1]$.

> **Conclusion.** La valeur est $\boxed{0.06}$.`,
    r`**Étape 1 — Rappeler la règle du nœud.**
Pour un nœud atteint par le chemin $A\cap B$, les branches qui en partent portent les probabilités conditionnelles $P_{A\cap B}(C)$ des événements de l'étape suivante.

**Étape 2 — Conclure.**
C'est la proposition C : $P_{A\cap B}(C)$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P(C)$, est la probabilité non conditionnelle : elle ne tient pas compte du chemin déjà parcouru. La proposition B, $P_A(C)$, conditionne seulement par $A$ et oublie $B$. La proposition D additionne deux conditionnelles et ne correspond à aucun poids. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $P_{A\cap B}(C)$ ».`,
    r`**Étape 1 — Vérifier A.**
La condition sachant un événement de probabilité non nulle est une probabilité : la somme des poids des branches issues de chaque nœud vaut donc $1$. A est vraie.

**Étape 2 — Vérifier B et C.**
Un événement représenté par plusieurs chemins incompatibles a pour probabilité la somme des probabilités de ces chemins : B est vraie. La probabilité d'un chemin est le produit des poids de ses branches : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : les poids des branches du deuxième niveau sont des probabilités conditionnelles, qui dépendent du chemin déjà parcouru. Par exemple, dans un tirage sans remise de $3$ boules rouges et $2$ boules bleues, $P(R_2)=\frac35$ mais $P_{R_1}(R_2)=\frac12$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La somme des poids sortant de chaque nœud vaut $1$. », B : « La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins. » et C : « La probabilité d'un chemin est le produit des poids de ses branches. ».`,
    r`**Étape 1 — Construire le premier niveau.**
L'urne contient $3$ boules rouges et $2$ boules bleues, soit $5$ boules. Donc $P(R_1)=\frac35$ et $P(B_1)=\frac25$.

**Étape 2 — Construire le deuxième niveau.**
Sachant que la première boule est rouge et n'est pas remise, il reste $2$ boules rouges et $2$ boules bleues sur $4$ boules. Donc $P_{R_1}(R_2)=\frac24=\frac12$.

**Étape 3 — Multiplier le long du chemin.**
La probabilité d'obtenir deux boules rouges est $P(R_1\cap R_2)=P(R_1)\,P_{R_1}(R_2)=\frac35\times\frac12=\frac{3}{10}=0.3$.

> **Conclusion.** La valeur est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler la règle du chemin.**
La probabilité d'un chemin est le produit des poids de ses branches.

**Étape 2 — Écrire l'équation.**
Si $x$ désigne le poids de la troisième branche, on a $0.4\times0.5\times x=0.12$, soit $0.2x=0.12$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=\frac{0.12}{0.2}=0.6$. Le poids est compris entre $0$ et $1$, et $0.4\times0.5\times0.6=0.12$. Le résultat est cohérent.

> **Conclusion.** La valeur est « 0.6 » (soit $\frac35$).`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $3$ boules rouges et $2$ boules bleues. Donc $P(R_1)=\frac35$, $P(B_1)=\frac25$, $P_{R_1}(R_2)=\frac24=\frac12$ et $P_{B_1}(R_2)=\frac34$.

**Étape 2 — Repérer les chemins favorables.**
La deuxième boule est rouge dans deux cas incompatibles : $R_1\cap R_2$ ou $B_1\cap R_2$.

**Étape 3 — Additionner les chemins.**
On a $P(R_1\cap R_2)=\frac35\times\frac12=\frac{3}{10}$ et $P(B_1\cap R_2)=\frac25\times\frac34=\frac{3}{10}$. Donc $P(R_2)=\frac{3}{10}+\frac{3}{10}=\frac35=0.6$.

> **Conclusion.** La valeur est $\boxed{0.6}$.`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $3$ boules rouges et $2$ boules bleues, soit $5$ boules. Donc $P(R_1)=\frac35$. Sachant que la première boule est rouge et n'est pas remise, il reste $2$ rouges et $2$ bleues sur $4$ boules, donc $P_{R_1}(B_2)=\frac24=\frac12$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(R_1\cap B_2)=\frac35\times\frac12=\frac{3}{10}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac{3}{25}$, est le produit $\frac35\times\frac35$, qui oublie l'absence de remise. La proposition B, $\frac25$, est $P(B_1)$. La proposition C, $\frac12$, est $P_{R_1}(B_2)$ et non la probabilité du chemin complet. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{3}{10}$ ».`,
    r`**Étape 1 — Vérifier A.**
Les chemins complets sont incompatibles et leur réunion est l'univers : la somme de leurs probabilités vaut $1$. A est vraie.

**Étape 2 — Vérifier B et C.**
Pour un nœud atteint par $A\cap B$, les branches qui en partent portent des probabilités conditionnelles sachant $A\cap B$, dont la somme vaut $1$ : B est vraie. Un événement représenté par plusieurs chemins incompatibles a pour probabilité la somme des probabilités de ces chemins : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : les poids d'un arbre décrivent ce qui reste possible après le chemin déjà parcouru. Dans un tirage sans remise de $3$ boules rouges et $2$ boules bleues, $P(R_2)=\frac35$ mais $P_{R_1}(R_2)=\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La somme des probabilités de tous les chemins complets vaut $1$. », B : « Pour un nœud atteint par le chemin $A\cap B$, la somme des poids des branches qui en partent vaut $1$. » et C : « La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins. ».`,
    r`**Étape 1 — Construire le premier niveau.**
Soit $C$ l'événement « la pièce est conforme ». On a $P(C)=0.9$ et $P(\overline{C})=0.1$.

**Étape 2 — Construire le deuxième niveau.**
Soit $A$ l'événement « la pièce est acceptée ». On a $P_C(A)=0.95$ et $P_{\overline{C}}(A)=0.1$.

**Étape 3 — Additionner les chemins.**
La pièce est acceptée par deux chemins incompatibles : $C\cap A$ ou $\overline{C}\cap A$. Donc $P(A)=0.9\times0.95+0.1\times0.1=0.855+0.01=0.865$.

> **Conclusion.** La valeur est $\boxed{0.865}$.`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $3$ boules rouges et $2$ boules bleues. Donc $P(R_1)=\frac35$, $P(B_1)=\frac25$, $P_{R_1}(B_2)=\frac24=\frac12$ et $P_{B_1}(R_2)=\frac34$.

**Étape 2 — Repérer les chemins favorables.**
Obtenir deux boules de couleurs différentes correspond à deux chemins incompatibles : $R_1\cap B_2$ ou $B_1\cap R_2$.

**Étape 3 — Additionner les chemins.**
On a $P(R_1\cap B_2)=\frac35\times\frac12=\frac{3}{10}$ et $P(B_1\cap R_2)=\frac25\times\frac34=\frac{3}{10}$. Donc la probabilité cherchée vaut $\frac{3}{10}+\frac{3}{10}=\frac35=0.6$.

> **Conclusion.** La valeur est « 0.6 » (soit $\frac35$).`,
    r`**Étape 1 — Rappeler la règle de la racine.**
La somme des poids des branches issues de la racine vaut $1$.

**Étape 2 — Écrire l'équation.**
On a donc $0.2+0.5+x=1$, soit $0.7+x=1$.

**Étape 3 — Résoudre et éliminer.**
On obtient $x=1-0.7=0.3$. C'est la proposition B. La proposition A, $0.2$, est le premier poids ; la proposition C, $0.5$, est le deuxième poids ; la proposition D, $0.7$, est la somme des deux premiers poids. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0.3$ ».`,
    r`**Étape 1 — Vérifier A.**
La condition sachant un événement de probabilité non nulle est une probabilité : la somme des poids sortant de chaque nœud vaut $1$. A est vraie.

**Étape 2 — Vérifier B et C.**
La probabilité d'un chemin est le produit des poids de ses branches : B est vraie. Un événement représenté par plusieurs chemins incompatibles a pour probabilité la somme des probabilités de ces chemins : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la probabilité d'un chemin est un produit et non une somme. Par exemple, un chemin de poids $\frac35$ puis $\frac12$ a pour probabilité $\frac35\times\frac12=\frac{3}{10}$, et non $\frac35+\frac12=\frac{11}{10}$, qui dépasse $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La somme des poids sortant de chaque nœud vaut $1$. », B : « La probabilité d'un chemin est le produit des poids de ses branches. » et C : « La probabilité d'un événement représenté par plusieurs chemins incompatibles est la somme des probabilités de ces chemins. ».`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $5$ boules rouges et $3$ boules bleues, soit $8$ boules. Donc $P(R_1)=\frac58$ et $P(B_1)=\frac38$. Sans remise, $P_{R_1}(R_2)=\frac47$ et $P_{B_1}(R_2)=\frac57$.

**Étape 2 — Repérer les chemins favorables.**
La deuxième boule est rouge dans deux cas incompatibles : $R_1\cap R_2$ ou $B_1\cap R_2$.

**Étape 3 — Additionner les chemins.**
On a $P(R_1\cap R_2)=\frac58\times\frac47=\frac{20}{56}$ et $P(B_1\cap R_2)=\frac38\times\frac57=\frac{15}{56}$. Donc $P(R_2)=\frac{35}{56}=\frac58=0.625$.

> **Conclusion.** La valeur est $\boxed{0.625}$.`,
    r`**Étape 1 — Construire le premier niveau.**
Soit $A$ l'événement « la pièce provient de la machine A » et $B$ l'événement « la pièce provient de la machine B ». On a $P(A)=0.6$ et $P(B)=0.4$.

**Étape 2 — Construire le deuxième niveau.**
Soit $D$ l'événement « la pièce est défectueuse ». On a $P_A(D)=0.02$ et $P_B(D)=0.05$.

**Étape 3 — Additionner les chemins.**
La pièce est défectueuse par deux chemins incompatibles : $A\cap D$ ou $B\cap D$. Donc $P(D)=0.6\times0.02+0.4\times0.05=0.012+0.02=0.032$.

> **Conclusion.** La valeur est $\boxed{0.032}$.`,
    r`**Étape 1 — Rappeler la règle du chemin.**
La probabilité d'un chemin est le produit des poids de ses branches.

**Étape 2 — Écrire l'équation.**
Si $x$ désigne le poids de la troisième branche, on a $0.5\times0.3\times x=0.06$, soit $0.15x=0.06$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=\frac{0.06}{0.15}=0.4$. Le poids est compris entre $0$ et $1$, et $0.5\times0.3\times0.4=0.06$. Le résultat est cohérent.

> **Conclusion.** La valeur est « 0.4 » (soit $\frac25$).`,
  ],
  "1re-probabilites-conditionnelles-p3-s1": [
    r`**Étape 1 — Appliquer la formule de multiplication deux fois.**
Si $P(A\cap B)>0$, on a $P(A\cap B\cap C)=P(A\cap B)\,P_{A\cap B}(C)$. Or $P(A\cap B)=P(A)\,P_A(B)$ car $P(A)>0$.

**Étape 2 — Substituer.**
En remplaçant, on obtient $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $P(A)\,P_A(B)\,P_A(C)$, utilise deux fois la condition sachant $A$ et oublie $B$ dans la dernière conditionnelle. La proposition C additionne les facteurs au lieu de les multiplier. La proposition D ajoute $P(A\cap B)$ à un produit. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A)\,P_A(B)\,P_{A\cap B}(C)$ ».`,
    r`**Étape 1 — Écrire la formule des probabilités composées.**
Comme $P(A)=0.5>0$ et $P(A\cap B)=P(A)\,P_A(B)=0.5\times0.4=0.2>0$, on peut écrire $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B\cap C)=0.5\times0.4\times0.3$.

**Étape 3 — Calculer et vérifier.**
On a $0.5\times0.4=0.2$, puis $0.2\times0.3=0.06$. Le résultat est compris entre $0$ et $1$ et inférieur à $P(A\cap B)=0.2$, comme attendu pour une intersection.

> **Conclusion.** La valeur est $\boxed{0.06}$.`,
    r`**Étape 1 — Lire la formule.**
La formule des probabilités composées s'écrit $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.

**Étape 2 — Identifier le troisième facteur.**
Le premier facteur est $P(A)$, le deuxième $P_A(B)$ et le troisième $P_{A\cap B}(C)$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P_A(C)$, conditionne seulement par $A$ et oublie $B$. La proposition C, $P_C(A\cap B)$, est une autre conditionnelle qui n'intervient pas dans la formule. La proposition D, $P(A\cap B\cap C)$, est le membre de gauche et non un facteur. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P_{A\cap B}(C)$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $P(A)>0$ et $P(A\cap B)>0$, la formule des probabilités composées donne $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
La formule s'obtient en appliquant la formule de multiplication à $A\cap B$ et $C$, puis à $A$ et $B$ : B est vraie. Le premier facteur est bien $P(A)$, probabilité du premier événement : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le troisième facteur est $P_{A\cap B}(C)$ et non $P_A(C)$. Par exemple, avec $P(A)=0.5$, $P_A(B)=0.4$, $P_A(C)=0.5$ et $P_{A\cap B}(C)=0.3$, on obtient $P(A\cap B\cap C)=0.06$, alors que $P(A)\,P_A(B)\,P_A(C)=0.1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. », B : « La formule des probabilités composées s'obtient en appliquant deux fois la formule de multiplication. » et C : « Pour trois événements, le premier facteur est $P(A)$. ».`,
    r`**Étape 1 — Écrire la formule.**
Comme $P(A)=0.8>0$ et $P(A\cap B)=0.8\times0.5=0.4>0$, on a $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B\cap C)=0.8\times0.5\times0.25$.

**Étape 3 — Calculer et vérifier.**
On a $0.8\times0.5=0.4$, puis $0.4\times0.25=0.1$. Le résultat est inférieur à $P(A\cap B)=0.4$, ce qui est cohérent pour une intersection.

> **Conclusion.** La valeur est « 0.1 » (soit $\frac{1}{10}$).`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $3$ boules rouges et $2$ boules bleues, soit $5$ boules. Donc $P(R_1)=\frac35$. Sans remise, $P_{R_1}(R_2)=\frac24=\frac12$ puis, sachant $R_1\cap R_2$, il reste $1$ rouge sur $3$ boules : $P_{R_1\cap R_2}(R_3)=\frac13$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(R_1\cap R_2\cap R_3)=\frac35\times\frac12\times\frac13$.

**Étape 3 — Calculer.**
On a $\frac35\times\frac12=\frac{3}{10}$, puis $\frac{3}{10}\times\frac13=\frac{1}{10}=0.1$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.1}$.`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $3$ boules rouges et $2$ boules bleues. Donc $P(R_1)=\frac35$. Sans remise, $P_{R_1}(B_2)=\frac24=\frac12$, puis sachant $R_1\cap B_2$, il reste $2$ rouges sur $3$ boules : $P_{R_1\cap B_2}(R_3)=\frac23$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(R_1\cap B_2\cap R_3)=\frac35\times\frac12\times\frac23=\frac{6}{30}=\frac15$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac{1}{10}$, correspondrait à trois boules rouges. La proposition B, $\frac{3}{25}$, est le produit $\frac35\times\frac35$, qui oublie l'absence de remise. La proposition D, $\frac25$, est $P(B_1)$ et non la probabilité du chemin. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac15$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $P(A)>0$ et $P(A\cap B)>0$, la formule des probabilités composées donne $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
En appliquant la formule à $A\cap B\cap C$ et $D$, puis aux trois premiers événements, on obtient $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$ : B est vraie. La formule généralise bien la formule de multiplication à plusieurs événements : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la formule exige au contraire $P(A\cap B)>0$ pour que $P_{A\cap B}(C)$ soit définie. Si $P(A\cap B)=0$, cette conditionnelle n'a pas de sens. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. », B : « Pour quatre événements, $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$. » et C : « La formule des probabilités composées généralise la formule de multiplication à plusieurs événements. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
On a $P(A)=0.6>0$ et $P(A\cap B)=P(A)\,P_A(B)=0.6\times0.5=0.3>0$. La formule des probabilités composées s'applique.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)=0.6\times0.5\times0.4$.

**Étape 3 — Calculer et vérifier.**
On a $0.6\times0.5=0.3$, puis $0.3\times0.4=0.12$. Le résultat est inférieur à $P(A\cap B)=0.3$, ce qui est cohérent pour une intersection.

> **Conclusion.** La valeur est $\boxed{0.12}$.`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $4$ boules rouges et $2$ boules bleues, soit $6$ boules. Donc $P(R_1)=\frac46=\frac23$. Sachant que la première boule est rouge et n'est pas remise, il reste $3$ rouges et $2$ bleues sur $5$ boules : $P_{R_1}(R_2)=\frac35$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(R_1\cap R_2)=\frac23\times\frac35$.

**Étape 3 — Calculer et vérifier.**
On trouve $\frac23\times\frac35=\frac{6}{15}=\frac25=0.4$. Le résultat est inférieur à $P(R_1)=\frac23$, ce qui est cohérent.

> **Conclusion.** La valeur est « 0.4 » (soit $\frac25$).`,
    r`**Étape 1 — Repérer les chemins favorables.**
Obtenir exactement deux boules rouges en trois tirages correspond à trois chemins incompatibles : $R_1\cap R_2\cap B_3$, $R_1\cap B_2\cap R_3$ et $B_1\cap R_2\cap R_3$.

**Étape 2 — Calculer chaque chemin.**
L'urne contient $3$ rouges et $2$ bleues. On a $P(R_1\cap R_2\cap B_3)=\frac35\times\frac24\times\frac23=\frac{12}{60}$, $P(R_1\cap B_2\cap R_3)=\frac35\times\frac24\times\frac23=\frac{12}{60}$ et $P(B_1\cap R_2\cap R_3)=\frac25\times\frac34\times\frac23=\frac{12}{60}$.

**Étape 3 — Additionner.**
La probabilité cherchée vaut $\frac{12}{60}+\frac{12}{60}+\frac{12}{60}=\frac{36}{60}=\frac35=0.6$.

> **Conclusion.** La valeur est $\boxed{0.6}$.`,
    r`**Étape 1 — Repérer les chemins favorables.**
L'urne contient $3$ boules rouges et $2$ boules bleues. Obtenir trois boules de la même couleur impose de tirer les trois boules rouges, car il n'y a que deux boules bleues. Un seul chemin est favorable : $R_1\cap R_2\cap R_3$.

**Étape 2 — Multiplier le long du chemin.**
On a $P(R_1\cap R_2\cap R_3)=\frac35\times\frac24\times\frac13=\frac{6}{60}=\frac{1}{10}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $\frac15$, correspondrait à deux chemins favorables. La proposition B, $\frac{3}{10}$, ne correspond à aucun des chemins possibles. La proposition C, $\frac25$, est $P(B_1)$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{10}$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $P(A)>0$ et $P(A\cap B)>0$, la formule des probabilités composées donne $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Dans un tirage sans remise, les poids du deuxième niveau sont des probabilités conditionnelles qui tiennent compte du premier tirage : B est vraie. La formule permet de calculer la probabilité d'une intersection de plusieurs événements en multipliant des probabilités conditionnelles successives : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le troisième facteur est $P_{A\cap B}(C)$ et non $P_A(C)$. Avec $P(A)=0.5$, $P_A(B)=0.4$, $P_A(C)=0.5$ et $P_{A\cap B}(C)=0.3$, on obtient $P(A\cap B\cap C)=0.06$, alors que $P(A)\,P_A(B)\,P_A(C)=0.1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. », B : « Dans un tirage sans remise, les poids du deuxième niveau sont des probabilités conditionnelles. » et C : « La formule des probabilités composées permet de calculer la probabilité d'une intersection de plusieurs événements. ».`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $2$ boules rouges et $3$ boules bleues, soit $5$ boules. Donc $P(R_1)=\frac25$. Sans remise, $P_{R_1}(B_2)=\frac34$, puis sachant $R_1\cap B_2$, il reste $2$ bleues sur $3$ boules : $P_{R_1\cap B_2}(B_3)=\frac23$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(R_1\cap B_2\cap B_3)=\frac25\times\frac34\times\frac23$.

**Étape 3 — Calculer et vérifier.**
On a $\frac25\times\frac34=\frac{6}{20}=\frac{3}{10}$, puis $\frac{3}{10}\times\frac23=\frac{2}{10}=\frac15=0.2$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{0.2}$.`,
    r`**Étape 1 — Écrire la formule.**
Comme $P(A)=0.5>0$ et $P(A\cap B)=0.5\times0.6=0.3>0$, on a $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$.

**Étape 2 — Remplacer.**
On obtient $P(A\cap B\cap C)=0.5\times0.6\times0.5$.

**Étape 3 — Calculer et vérifier.**
On a $0.5\times0.6=0.3$, puis $0.3\times0.5=0.15$. Le résultat est inférieur à $P(A\cap B)=0.3$, ce qui est cohérent pour une intersection.

> **Conclusion.** La valeur est « 0.15 » (soit $\frac{3}{20}$).`,
    r`**Étape 1 — Calculer P(A inter B).**
Comme $P(A)=0.4>0$, la formule de multiplication donne $P(A\cap B)=P(A)\,P_A(B)=0.4\times0.5=0.2$.

**Étape 2 — Utiliser la formule des probabilités composées.**
On a $P(A\cap B\cap C)=P(A\cap B)\,P_{A\cap B}(C)$, donc $P_{A\cap B}(C)=\frac{P(A\cap B\cap C)}{P(A\cap B)}=\frac{0.06}{0.2}$.

**Étape 3 — Calculer et éliminer.**
On obtient $P_{A\cap B}(C)=0.3$. C'est la proposition A. La proposition B, $0.15$, est le produit $0.3\times0.5$ et non le quotient cherché. La proposition C, $0.5$, est $P_A(B)$. La proposition D, $0.75$, ne correspond à aucun calcul issu des données. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0.3$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $P(A)>0$ et $P(A\cap B)>0$, la formule des probabilités composées donne $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ : A est vraie.

**Étape 2 — Vérifier B et C.**
En appliquant la formule à $A\cap B\cap C$ et $D$, puis aux trois premiers événements, on obtient $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$ : B est vraie. La formule s'obtient bien en appliquant la formule de multiplication de proche en proche : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $P(A)=0$, la quantité $P_A(B)$ n'est pas définie, donc la formule n'a aucun sens. Il faut au contraire $P(A)>0$ et $P(A\cap B)>0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. », B : « Pour quatre événements, $P(A\cap B\cap C\cap D)=P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D)$. » et C : « La formule des probabilités composées s'obtient en appliquant la formule de multiplication de proche en proche. ».`,
    r`**Étape 1 — Repérer les chemins favorables.**
L'urne contient $2$ boules rouges et $3$ boules bleues. Obtenir exactement une boule bleue en trois tirages correspond à trois chemins incompatibles : $B_1\cap R_2\cap R_3$, $R_1\cap B_2\cap R_3$ et $R_1\cap R_2\cap B_3$.

**Étape 2 — Calculer chaque chemin.**
On a $P(B_1\cap R_2\cap R_3)=\frac35\times\frac24\times\frac13=\frac{6}{60}$, $P(R_1\cap B_2\cap R_3)=\frac25\times\frac34\times\frac13=\frac{6}{60}$ et $P(R_1\cap R_2\cap B_3)=\frac25\times\frac14\times\frac33=\frac{6}{60}$.

**Étape 3 — Additionner.**
La probabilité cherchée vaut $\frac{6}{60}+\frac{6}{60}+\frac{6}{60}=\frac{18}{60}=\frac{3}{10}=0.3$.

> **Conclusion.** La valeur est $\boxed{0.3}$.`,
    r`**Étape 1 — Construire le premier niveau.**
Soient $A$, $B$ et $C$ les événements « la pièce provient de la machine A, B, C ». On a $P(A)=0.5$, $P(B)=0.3$ et $P(C)=0.2$.

**Étape 2 — Construire le deuxième niveau.**
Soit $D$ l'événement « la pièce est défectueuse ». On a $P_A(D)=0.02$, $P_B(D)=0.03$ et $P_C(D)=0.05$.

**Étape 3 — Additionner les chemins.**
La pièce est défectueuse par trois chemins incompatibles. Donc $P(D)=0.5\times0.02+0.3\times0.03+0.2\times0.05=0.01+0.009+0.01=0.029$.

> **Conclusion.** La valeur est $\boxed{0.029}$.`,
    r`**Étape 1 — Construire l'arbre.**
L'urne contient $2$ boules rouges et $3$ boules bleues, soit $5$ boules. Donc $P(B_1)=\frac35$. Sans remise, $P_{B_1}(B_2)=\frac24=\frac12$, puis sachant $B_1\cap B_2$, il reste $1$ bleue sur $3$ boules : $P_{B_1\cap B_2}(B_3)=\frac13$.

**Étape 2 — Multiplier le long du chemin.**
On obtient $P(B_1\cap B_2\cap B_3)=\frac35\times\frac12\times\frac13$.

**Étape 3 — Calculer et vérifier.**
On a $\frac35\times\frac12=\frac{3}{10}$, puis $\frac{3}{10}\times\frac13=\frac{1}{10}=0.1$. Le résultat est cohérent.

> **Conclusion.** La valeur est « 0.1 » (soit $\frac{1}{10}$).`,
  ],
  "1re-probabilites-conditionnelles-p4-s0": [
    r`**Étape 1 — Rappeler les deux conditions ensemblistes.**
Deux événements $A$ et $B$ de probabilités non nulles forment une partition de $\Omega$ lorsque $A$ et $B$ sont incompatibles, c'est-à-dire $A\cap B=\varnothing$, et lorsque leur réunion est l'univers entier, c'est-à-dire $A\cup B=\Omega$.
**Étape 2 — Éliminer les conditions incomplètes.**
La seule condition $A\cap B=\varnothing$ (proposition A) assure l'incompatibilité mais pas le recouvrement de $\Omega$. La seule condition $A\cup B=\Omega$ (proposition C) assure le recouvrement mais pas l'incompatibilité. L'indépendance (proposition D) est une notion de probabilités qui n'a aucun rapport avec la partition.
**Étape 3 — Conclure.**
Il faut donc réunir les deux conditions $A\cap B=\varnothing$ et $A\cup B=\Omega$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $A\cap B=\varnothing$ et $A\cup B=\Omega$ ».`,
    r`**Étape 1 — Utiliser l'incompatibilité des événements.**
Comme $A$ et $B$ forment une partition de $\Omega$, ils sont incompatibles : $A\cap B=\varnothing$. Par additivité de la probabilité,
$$P(A\cup B)=P(A)+P(B).$$
**Étape 2 — Utiliser le recouvrement de l'univers.**
De plus, $A\cup B=\Omega$, donc $P(A\cup B)=P(\Omega)=1$. On obtient donc $P(A)+P(B)=1$.
**Étape 3 — Calculer $P(B)$.**
En remplaçant $P(A)$ par $0{,}35$ :
$$0{,}35+P(B)=1\iff P(B)=1-0{,}35=0{,}65.$$
On vérifie que $P(B)=0{,}65>0$, ce qui est cohérent avec la définition d'une partition.

> **Conclusion.** On a $P(B)=\boxed{0{,}65}$.`,
    r`**Étape 1 — Vérifier l'incompatibilité et le recouvrement.**
Pour tout événement $A$, les événements $A$ et $\overline{A}$ sont complémentaires : ils sont incompatibles, $A\cap\overline{A}=\varnothing$, et leur réunion est l'univers entier, $A\cup\overline{A}=\Omega$.
**Étape 2 — Vérifier la positivité des probabilités.**
On sait que $P(A)>0$ par hypothèse. De plus, $P(\overline{A})=1-P(A)$. Comme $P(A)<1$, on a $1-P(A)>0$, donc $P(\overline{A})>0$.
**Étape 3 — Conclure.**
Les trois conditions de la définition sont réunies : incompatibilité, recouvrement et probabilités strictement positives. L'affirmation proposée est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la somme des probabilités d'une partition.**
Les événements $A_1$, $A_2$ et $A_3$ forment une partition de $\Omega$ : ils sont deux à deux incompatibles et leur réunion est $\Omega$. Donc
$$P(A_1)+P(A_2)+P(A_3)=1.$$
**Étape 2 — Remplacer les valeurs connues.**
On a
$$0{,}2+0{,}45+P(A_3)=1,$$
soit
$$0{,}65+P(A_3)=1.$$
**Étape 3 — Isoler l'inconnue et vérifier.**
On obtient $P(A_3)=1-0{,}65=0{,}35$. On vérifie que $P(A_3)>0$ et que la somme $0{,}2+0{,}45+0{,}35$ vaut bien $1$.

> **Conclusion.** On a $P(A_3)=\boxed{0{,}35}$.`,
    r`**Étape 1 — Examiner la proposition A.**
Les événements $A$ et $\overline{A}$ sont incompatibles et leur réunion vaut $\Omega$. De plus, $P(A)=0{,}3>0$ et $P(\overline{A})=1-0{,}3=0{,}7>0$. La famille $\{A,\overline{A}\}$ est donc une partition de $\Omega$. A est vraie.
**Étape 2 — Examiner les propositions B et C.**
Pour B, $A$ et $B$ sont incompatibles avec $P(A)=0{,}4$ et $P(B)=0{,}5$, donc $P(A\cup B)=0{,}4+0{,}5=0{,}9\ne1$. Les événements ne recouvrent pas $\Omega$ : B est fausse. Pour C, les événements sont deux à deux incompatibles, leur réunion est $\Omega$ et leurs probabilités $0{,}5$, $0{,}3$, $0{,}2$ sont strictement positives : C est vraie.
**Étape 3 — Réfuter la proposition D.**
Si $A\cup B=\Omega$, alors $P(A\cup B)=1$. Or
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}6+0{,}6-P(A\cap B)=1{,}2-P(A\cap B).$$
Donc $P(A\cap B)=0{,}2>0$, ce qui signifie que $A$ et $B$ ne sont pas incompatibles : D est fausse. Les familles qui conviennent sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\{A,\overline{A}\}$ avec $P(A)=0{,}3$ » et la proposition C : « $\{A,B,C\}$ avec $A\cup B\cup C=\Omega$, les événements deux à deux incompatibles, $P(A)=0{,}5$, $P(B)=0{,}3$ et $P(C)=0{,}2$ ».`,
    r`**Étape 1 — Vérifier les conditions d'une partition.**
Les issues « gagner », « perdre » et « faire match nul » sont exclusives : un joueur ne peut pas obtenir deux de ces résultats à la fois, donc $G$, $P$ et $N$ sont deux à deux incompatibles. Elles sont exhaustives : tout joueur gagne, perd ou fait match nul, donc $G\cup P\cup N=\Omega$. Enfin, chaque probabilité est strictement positive. Les événements forment donc une partition de l'univers.
**Étape 2 — Vérifier la somme des probabilités.**
On contrôle que
$$P(G)+P(P)+P(N)=0{,}25+0{,}45+0{,}30=1{,}00=1.$$
Cela confirme la cohérence des données.
**Étape 3 — Calculer $P(G\cup P)$ et choisir.**
Comme $G$ et $P$ sont incompatibles,
$$P(G\cup P)=P(G)+P(P)=0{,}25+0{,}45=0{,}70.$$
La proposition D est donc correcte ; les valeurs $0{,}30$ et l'idée qu'il manque une issue sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « Les événements $G$, $P$ et $N$ forment une partition de l'univers et $P(G\cup P)=0{,}70$. ».`,
    r`**Étape 1 — Écrire la somme des probabilités.**
Les événements $A_1$, $A_2$, $A_3$ et $A_4$ forment une partition de $\Omega$, donc
$$P(A_1)+P(A_2)+P(A_3)+P(A_4)=1.$$
**Étape 2 — Calculer la somme des trois probabilités connues.**
On a
$$P(A_1)+P(A_2)+P(A_3)=0{,}15+0{,}25+0{,}35=0{,}75.$$
**Étape 3 — Trouver $P(A_4)$ et vérifier.**
Ainsi $0{,}75+P(A_4)=1$, d'où $P(A_4)=1-0{,}75=0{,}25$. On vérifie que $P(A_4)>0$ et que la somme totale vaut bien $1$. La valeur est cohérente.

> **Conclusion.** On a $P(A_4)=\boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler les trois conditions d'une partition.**
Deux événements $A$ et $B$ forment une partition de $\Omega$ s'ils sont incompatibles, si leur réunion est $\Omega$ et si chacun a une probabilité strictement positive.
**Étape 2 — Montrer que l'hypothèse est insuffisante.**
L'hypothèse $A\cap B=\varnothing$ donne seulement l'incompatibilité : elle ne dit rien sur le recouvrement de l'univers. Par exemple, pour un dé équilibré, prenons $A=\{1\}$ et $B=\{2\}$. Ces événements sont incompatibles, mais leur réunion est $\{1;2\}$, qui est différent de $\Omega=\{1;2;3;4;5;6\}$.
**Étape 3 — Conclure.**
Dans cet exemple, $A$ et $B$ ne forment pas une partition de $\Omega$. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire la relation liée à la partition.**
Les événements $A$, $B$ et $C$ forment une partition de $\Omega$, donc leurs probabilités sont deux à deux additives et
$$P(A)+P(B)+P(C)=1.$$
**Étape 2 — Remplacer $P(A)$ et $P(B)$ par $P(A)$.**
On sait que $P(B)=P(A)$ et $P(C)=0{,}4$. Ainsi
$$P(A)+P(A)+0{,}4=1,$$
soit
$$2P(A)=0{,}6.$$
**Étape 3 — Isoler $P(A)$ et vérifier.**
On obtient $P(A)=0{,}3$. Alors $P(B)=0{,}3$ et $P(C)=0{,}4$ : ces trois nombres sont strictement positifs et leur somme vaut $1$. La valeur est cohérente.

> **Conclusion.** On a $P(A)=\boxed{0{,}3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A$ et $B$ forment une partition de $\Omega$, ils sont incompatibles, donc $P(A\cup B)=P(A)+P(B)$. Comme leur réunion est $\Omega$, on a $P(A\cup B)=1$, d'où $P(A)+P(B)=1$. A est vraie.
**Étape 2 — Réfuter B et vérifier C.**
L'incompatibilité seule ne suffit pas : pour un dé, $A=\{1\}$ et $B=\{2\}$ sont incompatibles mais ne recouvrent pas $\Omega$. B est fausse. Si $A$ et $B$ forment une partition, alors $A\cap B=\varnothing$ et $A\cup B=\Omega$ : tout élément de $\Omega$ est dans $A$ ou dans $B$, mais pas dans les deux. C'est exactement la définition de $B=\overline{A}$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
Les événements $A$ et $\overline{A}$ sont toujours incompatibles et de réunion $\Omega$. Ils forment une partition si et seulement si $P(A)>0$ et $P(\overline{A})=1-P(A)>0$, c'est-à-dire $0<P(A)<1$. D est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ forment une partition de $\Omega$, alors $P(A)+P(B)=1$. », la proposition C : « Si $A$ et $B$ forment une partition de $\Omega$, alors $B=\overline{A}$. » et la proposition D : « Les événements $A$ et $\overline{A}$ forment une partition de $\Omega$ si et seulement si $0<P(A)<1$. ».`,
    r`**Étape 1 — Traduire la partition en équation.**
Les événements $A$ et $B$ sont incompatibles et leur réunion est $\Omega$. Pour qu'ils forment une partition, il faut et il suffit que leurs probabilités soient strictement positives et que
$$P(A)+P(B)=1.$$
**Étape 2 — Résoudre l'équation.**
En remplaçant $P(A)$ et $P(B)$ par leurs expressions :
$$2p+(p+0{,}4)=1,$$
soit
$$3p+0{,}4=1,\qquad 3p=0{,}6,\qquad p=0{,}2.$$
**Étape 3 — Vérifier la positivité.**
Pour $p=0{,}2$, on obtient $P(A)=2\times0{,}2=0{,}4>0$ et $P(B)=0{,}2+0{,}4=0{,}6>0$. De plus, $0{,}4+0{,}6=1$. La valeur $p=0{,}2$ convient, la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}2$ ».`,
    r`**Étape 1 — Écrire la somme des probabilités.**
Les événements $A$, $B$ et $C$ forment une partition de $\Omega$, donc
$$P(A)+P(B)+P(C)=1.$$
**Étape 2 — Remplacer par les expressions en $x$.**
On a
$$x+2x+(x+0{,}4)=1,$$
soit
$$4x+0{,}4=1,\qquad 4x=0{,}6.$$
**Étape 3 — Calculer $x$ et vérifier.**
On obtient
$$x=\frac{0{,}6}{4}=0{,}15.$$
Alors $P(A)=0{,}15$, $P(B)=0{,}30$ et $P(C)=0{,}55$. Ces trois probabilités sont strictement positives et leur somme vaut $0{,}15+0{,}30+0{,}55=1$. La valeur est cohérente.

> **Conclusion.** On a $x=\boxed{0{,}15}$.`,
    r`**Étape 1 — Écrire la relation de partition.**
Les événements $R$, $B$ et $V$ forment une partition de l'univers, donc
$$P(R)+P(B)+P(V)=1.$$
**Étape 2 — Exprimer toutes les probabilités en fonction de $P(B)$.**
Posons $x=P(B)$. Alors $P(R)=2P(B)=2x$ et
$$P(V)=P(R)+0{,}1=2x+0{,}1.$$
**Étape 3 — Résoudre et vérifier.**
La somme donne
$$2x+x+(2x+0{,}1)=1,\qquad 5x+0{,}1=1,\qquad 5x=0{,}9,\qquad x=0{,}18.$$
Ainsi $P(B)=0{,}18$, $P(R)=0{,}36$ et $P(V)=0{,}46$. On contrôle que $0{,}18+0{,}36+0{,}46=1$ et que chaque probabilité est strictement positive.

> **Conclusion.** On a $P(B)=\boxed{0{,}18}$.`,
    r`**Étape 1 — Traduire la partition en équation.**
Les événements $A$ et $B$ sont incompatibles, de réunion $\Omega$, et leurs probabilités doivent être strictement positives. La condition de partition s'écrit donc
$$P(A)+P(B)=1.$$
**Étape 2 — Remplacer et résoudre.**
On a
$$(2x+0{,}1)+(0{,}6-x)=1,$$
soit
$$x+0{,}7=1,\qquad x=0{,}3.$$
**Étape 3 — Vérifier la positivité.**
Pour $x=0{,}3$, on obtient
$$P(A)=2\times0{,}3+0{,}1=0{,}7>0,\qquad P(B)=0{,}6-0{,}3=0{,}3>0.$$
La somme vaut $0{,}7+0{,}3=1$. Les événements forment bien une partition pour $x=0{,}3$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}3$ ».`,
    r`**Étape 1 — Examiner la proposition A.**
Avec un dé équilibré, $A=\{1;2\}$, $B=\{3;4\}$ et $C=\{5;6\}$ sont deux à deux disjoints et leur réunion est $\{1;2;3;4;5;6\}=\Omega$. Chacun a pour probabilité $\dfrac{2}{6}=\dfrac{1}{3}>0$. C'est une partition : A est vraie.
**Étape 2 — Examiner les propositions B et D.**
Pour B, $A=\{1;2;3\}$ et $B=\{3;4;5;6\}$ ont l'issue $3$ en commun : $A\cap B=\{3\}\ne\varnothing$. Ils ne sont pas incompatibles, ce n'est donc pas une partition : B est fausse. Pour D, la réunion $\{1;2;3;4;5\}$ oublie l'issue $6$ : elle n'est pas égale à $\Omega$, donc D est fausse.
**Étape 3 — Examiner la proposition C.**
Dans l'urne, tirer une boule donne exactement une couleur parmi rouge, bleue ou verte : les événements $R$, $B$ et $V$ sont deux à deux incompatibles et leur réunion est $\Omega$. Chaque couleur étant représentée, chaque probabilité est strictement positive. C est vraie. Les situations qui décrivent une partition sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « avec un dé équilibré, $A=\{1;2\}$, $B=\{3;4\}$ et $C=\{5;6\}$ » et la proposition C : « dans une urne ne contenant que des boules rouges, bleues ou vertes, chaque couleur étant représentée, les événements $R$, $B$, $V$ « tirer une boule de la couleur indiquée » ».`,
    r`**Étape 1 — Utiliser l'incompatibilité et le recouvrement.**
Les événements $A$, $B$ et $C$ sont deux à deux incompatibles et de réunion $\Omega$. Pour qu'ils forment une partition, la seule condition supplémentaire est que chacune des trois probabilités soit strictement positive.
**Étape 2 — Écrire les trois inégalités.**
Il faut donc
$$P(A)=x>0,\qquad P(B)=2x>0,\qquad P(C)=1-3x>0.$$
La première inégalité donne $x>0$ ; la deuxième donne aussi $x>0$. La troisième donne
$$1-3x>0\iff 1>3x\iff x<\frac{1}{3}.$$
**Étape 3 — Conclure sur l'encadrement.**
En réunissant les conditions, on obtient $0<x<\dfrac{1}{3}$. Les bornes sont exclues car une probabilité nulle ne convient pas dans la définition d'une partition. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0<x<\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Traduire la partition en équation.**
Les événements $A$ et $B$ sont incompatibles et leur réunion est $\Omega$. Ils forment une partition si et seulement si $P(A)>0$, $P(B)>0$ et
$$P(A)+P(B)=1.$$
**Étape 2 — Résoudre l'équation.**
En remplaçant :
$$\frac{x}{5}+\frac{7-x}{10}=1.$$
En multipliant par $10$ :
$$2x+(7-x)=10,\qquad x+7=10,\qquad x=3.$$
**Étape 3 — Vérifier les deux probabilités.**
Pour $x=3$,
$$P(A)=\frac{3}{5}=0{,}6>0,\qquad P(B)=\frac{7-3}{10}=\frac{4}{10}=0{,}4>0,$$
et $0{,}6+0{,}4=1$. Les événements forment bien une partition pour $x=3$.

> **Conclusion.** On a $x=\boxed{3}$.`,
    r`**Étape 1 — Simplifier l'expression de $P(A_n)$.**
On a, pour tout $k\in\{1,\ldots,n\}$,
$$P(A_k)=\frac{2k}{n(n+1)}.$$
En particulier, pour $k=n$ :
$$P(A_n)=\frac{2n}{n(n+1)}=\frac{2}{n+1},$$
car $n\ne0$.
**Étape 2 — Utiliser la donnée $P(A_n)=0{,}4$.**
On obtient l'équation
$$\frac{2}{n+1}=0{,}4=\frac{2}{5}.$$
Les numérateurs étant égaux, les dénominateurs le sont aussi (tous deux strictement positifs) : $n+1=5$.
**Étape 3 — Résoudre et vérifier la partition.**
Ainsi $n=4$. Vérifions : pour $n=4$, $P(A_k)=\dfrac{2k}{20}=\dfrac{k}{10}$, donc les probabilités sont $0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$. Elles sont strictement positives et leur somme vaut $1$ : les événements forment bien une partition de $\Omega$.

> **Conclusion.** On a $n=\boxed{4}$.`,
    r`**Étape 1 — Identifier la plus grande probabilité.**
Pour tout $k\in\{1,\ldots,n\}$,
$$P(A_k)=\frac{2k}{n(n+1)}.$$
Cette expression augmente lorsque $k$ augmente, donc la plus grande probabilité est atteinte pour $k=n$ :
$$P(A_n)=\frac{2n}{n(n+1)}=\frac{2}{n+1}.$$
**Étape 2 — Traduire la condition « toutes strictement inférieures à $\dfrac{1}{2}$ ».**
Il suffit que la plus grande le soit :
$$\frac{2}{n+1}<\frac{1}{2}.$$
Comme $n+1>0$, on peut multiplier par $2(n+1)$ : $4<n+1$, soit $n>3$.
**Étape 3 — Chercher le plus petit entier et vérifier.**
Les entiers $n\ge2$ vérifiant $n>3$ sont $4,5,6,\ldots$ : le plus petit est $n=4$. Pour $n=4$, les probabilités sont $\dfrac{2}{20}=0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$, toutes strictement inférieures à $0{,}5$. Pour $n=3$, $P(A_3)=\dfrac{2}{4}=0{,}5$, ce qui ne convient pas car l'inégalité est stricte. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $A$ et $B$ forment une partition de $\Omega$, alors par définition ils sont incompatibles et leur réunion est $\Omega$ : A est vraie. De plus, $P(A\cup B)=P(A)+P(B)$ car ils sont incompatibles, et $P(A\cup B)=P(\Omega)=1$, donc $P(A)+P(B)=1$ : B est vraie.
**Étape 2 — Réfuter la proposition C.**
Les conditions $A\cap B=\varnothing$ et $A\cup B=\Omega$ ne suffisent pas : il faut encore que $P(A)>0$ et $P(B)>0$. Par exemple, avec $A=\Omega$ et $B=\varnothing$, on a bien $A\cap B=\varnothing$ et $A\cup B=\Omega$, mais $P(B)=0$. La famille n'est donc pas une partition au sens de la définition. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Si $A$ et $B$ forment une partition, alors $P(A)>0$ et $P(B)>0$. Comme $P(A)+P(B)=1$, on a $P(A)=1-P(B)<1$. Ainsi $0<P(A)<1$ : D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ forment une partition de $\Omega$, alors $A\cap B=\varnothing$ et $A\cup B=\Omega$. », la proposition B : « Si $A$ et $B$ forment une partition de $\Omega$, alors $P(A)+P(B)=1$. » et la proposition D : « Si $A$ et $B$ forment une partition de $\Omega$, alors $0<P(A)<1$. ».`,
  ],
  "1re-probabilites-conditionnelles-p4-s1": [
    r`**Étape 1 — Identifier une partition de l'univers.**
Les événements $F$ et $\overline{F}$ sont complémentaires : ils forment une partition de l'univers. De plus, $P(F)=0{,}6$, donc $P(\overline{F})=1-0{,}6=0{,}4$.
**Étape 2 — Appliquer la formule des probabilités totales.**
On a
$$P(S)=P(F)\,P_F(S)+P(\overline{F})\,P_{\overline{F}}(S).$$
En remplaçant par les données :
$$P(S)=0{,}6\times0{,}2+0{,}4\times0{,}3=0{,}12+0{,}12=0{,}24.$$
**Étape 3 — Vérifier et choisir.**
La valeur $0{,}24$ est comprise entre $0{,}2$ et $0{,}3$ : elle est cohérente avec les deux taux conditionnels. La moyenne non pondérée $\dfrac{0{,}2+0{,}3}{2}=0{,}25$ serait incorrecte, car les deux groupes n'ont pas le même poids. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}24$ ».`,
    r`**Étape 1 — Définir la partition naturelle.**
Les boules sont soit rouges, soit bleues : les événements $R$ et $\overline{R}$ forment une partition de l'univers. On a $P(R)=0{,}6$ et $P(\overline{R})=0{,}4$. Les données donnent $P_R(M)=\dfrac{1}{4}=0{,}25$ et $P_{\overline{R}}(M)=\dfrac{1}{2}=0{,}5$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(M)=P(R)\,P_R(M)+P(\overline{R})\,P_{\overline{R}}(M).$$
Donc
$$P(M)=0{,}6\times0{,}25+0{,}4\times0{,}5=0{,}15+0{,}20=0{,}35.$$
**Étape 3 — Vérifier le résultat.**
La probabilité trouvée est comprise entre $0{,}25$ et $0{,}50$, les deux taux conditionnels, et vaut $0{,}35$, donc c'est cohérent.

> **Conclusion.** On a $P(M)=\boxed{0{,}35}$.`,
    r`**Étape 1 — Identifier la partition et les données.**
Les événements $A$ et $\overline{A}$ forment une partition de l'univers. On a $P(A)=0{,}4$, donc $P(\overline{A})=1-0{,}4=0{,}6$. De plus, $P_A(B)=0{,}5$ et $P_{\overline{A}}(B)=0{,}5$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B).$$
En remplaçant :
$$P(B)=0{,}4\times0{,}5+0{,}6\times0{,}5=0{,}2+0{,}3=0{,}5.$$
**Étape 3 — Interpréter.**
Ici, la probabilité conditionnelle de $B$ est la même dans les deux cas ($0{,}5$) : elle est donc égale à la probabilité totale, ce que confirme le calcul. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier la partition.**
Les élèves sont soit des filles, soit des garçons : $F$ et $\overline{F}$ forment une partition. On a $P(F)=0{,}55$ et $P(\overline{F})=1-0{,}55=0{,}45$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(A)=P(F)\,P_F(A)+P(\overline{F})\,P_{\overline{F}}(A).$$
En remplaçant par les données :
$$P(A)=0{,}55\times0{,}4+0{,}45\times0{,}3=0{,}22+0{,}135=0{,}355.$$
**Étape 3 — Vérifier.**
La probabilité obtenue, $0{,}355$, est comprise entre $0{,}3$ et $0{,}4$, les deux taux conditionnels. C'est cohérent avec le fait que les filles sont majoritaires et que leur taux est plus élevé.

> **Conclusion.** On a $P(A)=\boxed{0{,}355}$.`,
    r`**Étape 1 — Vérifier la première formule.**
Les événements $B\cap A_i$ sont deux à deux incompatibles et leur réunion est $B$, car $A_1,\ldots,A_n$ forment une partition de $\Omega$. Donc, par additivité,
$$P(B)=P(B\cap A_1)+P(B\cap A_2)+\cdots+P(B\cap A_n).$$
La proposition A est vraie.
**Étape 2 — Vérifier la deuxième formule.**
Pour chaque $i$, comme $P(A_i)>0$, la formule de multiplication donne $P(B\cap A_i)=P(A_i)P_{A_i}(B)$. En reportant dans l'égalité précédente, on obtient
$$P(B)=P(A_1)P_{A_1}(B)+\cdots+P(A_n)P_{A_n}(B).$$
La proposition B est vraie.
**Étape 3 — Réfuter les deux autres formules.**
La proposition C additionne les probabilités conditionnelles sans les pondérer par les poids $P(A_i)$ : elle est fausse en général. La proposition D multiplie les probabilités $P(B\cap A_i)$ alors que les événements sont incompatibles et doivent s'additionner. Les propositions correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(B)=P(B\cap A_1)+P(B\cap A_2)+\cdots+P(B\cap A_n)$ » et la proposition B : « $P(B)=P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+\cdots+P(A_n)P_{A_n}(B)$ ».`,
    r`**Étape 1 — Identifier la partition des colis.**
Les événements « le colis vient de $A$ », « de $B$ » et « de $C$ » forment une partition de l'univers. Leurs probabilités sont $0{,}4$, $0{,}35$ et $0{,}25$. Les probabilités conditionnelles d'être endommagé sont respectivement $0{,}05$, $0{,}04$ et $0{,}02$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(D)=0{,}4\times0{,}05+0{,}35\times0{,}04+0{,}25\times0{,}02.$$
On calcule terme à terme :
$$P(D)=0{,}020+0{,}014+0{,}005=0{,}039.$$
**Étape 3 — Vérifier et choisir.**
La somme des taux non pondérés $\dfrac{5+4+2}{3}\,\%$ ne convient pas, et la somme brute $0{,}05+0{,}04+0{,}02=0{,}11$ ne convient pas non plus. Le résultat $0{,}039$ est compris entre $0{,}02$ et $0{,}05$, donc cohérent. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}039$ ».`,
    r`**Étape 1 — Identifier la partition.**
Les pièces proviennent soit de $M_1$, soit de $M_2$ : ces événements forment une partition de l'univers. On a $P(M_1)=0{,}65$, $P(M_2)=0{,}35$, $P_{M_1}(D)=0{,}02$ et $P_{M_2}(D)=0{,}04$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(D)=P(M_1)\,P_{M_1}(D)+P(M_2)\,P_{M_2}(D).$$
Donc
$$P(D)=0{,}65\times0{,}02+0{,}35\times0{,}04=0{,}013+0{,}014=0{,}027.$$
**Étape 3 — Vérifier.**
La valeur $0{,}027$ est comprise entre $0{,}02$ et $0{,}04$, les deux taux conditionnels. Elle est plus proche de $0{,}02$, ce qui est logique puisque la machine $M_1$ produit la majorité des pièces.

> **Conclusion.** On a $P(D)=\boxed{0{,}027}$.`,
    r`**Étape 1 — Calculer la probabilité de $\overline{A}$.**
On a $P(A)=0{,}7$, donc $P(\overline{A})=1-0{,}7=0{,}3$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B).$$
En remplaçant :
$$P(B)=0{,}7\times0{,}2+0{,}3\times0{,}6=0{,}14+0{,}18=0{,}32.$$
**Étape 3 — Conclure.**
On obtient $P(B)=0{,}32$, et non $0{,}28$. L'affirmation proposée est donc fausse. On vérifie que $0{,}32$ est compris entre $0{,}2$ et $0{,}6$, ce qui est cohérent.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier la partition des salariés.**
Notons $A$ l'événement « le salarié a plus de $40$ ans ». Alors $A$ et $\overline{A}$ forment une partition, avec $P(A)=0{,}7$ et $P(\overline{A})=0{,}3$. Les données sont $P_A(C)=0{,}15$ et $P_{\overline{A}}(C)=0{,}25$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(C)=P(A)\,P_A(C)+P(\overline{A})\,P_{\overline{A}}(C).$$
Ainsi
$$P(C)=0{,}7\times0{,}15+0{,}3\times0{,}25=0{,}105+0{,}075=0{,}180.$$
**Étape 3 — Vérifier.**
La probabilité $0{,}18$ est comprise entre $0{,}15$ et $0{,}25$. Elle est plus proche de $0{,}15$ car les salariés de plus de $40$ ans sont majoritaires.

> **Conclusion.** On a $P(C)=\boxed{0{,}18}$.`,
    r`**Étape 1 — Calculer les deux termes de la partition.**
On a $P(R)=0{,}6$ et $P(\overline{R})=0{,}4$. Les probabilités conditionnelles sont $P_R(S)=0{,}9$ et $P_{\overline{R}}(S)=0{,}4$. Donc
$$P(R\cap S)=P(R)\,P_R(S)=0{,}6\times0{,}9=0{,}54,$$
et
$$P(\overline{R}\cap S)=P(\overline{R})\,P_{\overline{R}}(S)=0{,}4\times0{,}4=0{,}16.$$
Les propositions A et B sont vraies.
**Étape 2 — Calculer $P(S)$ par la formule des probabilités totales.**
$$P(S)=P(R\cap S)+P(\overline{R}\cap S)=0{,}54+0{,}16=0{,}70.$$
La proposition C est vraie.
**Étape 3 — Réfuter la dernière proposition.**
La valeur $0{,}65$ ne correspond pas au calcul : $P(S)=0{,}70$, et non $0{,}65$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(R\cap S)=0{,}54$ », la proposition B : « $P(\overline{R}\cap S)=0{,}16$ » et la proposition C : « $P(S)=0{,}70$ ».`,
    r`**Étape 1 — Calculer la probabilité d'être malade.**
Les trois catégories d'animaux forment une partition de l'univers. Par la formule des probabilités totales :
$$P(M)=0{,}5\times0{,}04+0{,}3\times0{,}05+0{,}2\times0{,}10.$$
On calcule :
$$P(M)=0{,}020+0{,}015+0{,}020=0{,}055.$$
**Étape 2 — Passer à l'événement contraire.**
L'événement $\overline{M}$ est l'événement contraire de $M$, donc
$$P(\overline{M})=1-P(M)=1-0{,}055=0{,}945.$$
**Étape 3 — Vérifier et choisir.**
La valeur $0{,}055$ est la probabilité d'être malade, pas celle de ne pas l'être : la proposition A est un piège. Le résultat $0{,}945$ est cohérent, car il est proche de $1$ puisque la maladie reste rare. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}945$ ».`,
    r`**Étape 1 — Identifier la partition.**
La personne est soit malade, soit non malade : $M$ et $\overline{M}$ forment une partition. On a $P(M)=0{,}01$ et $P(\overline{M})=1-0{,}01=0{,}99$. Les données sont $P_M(T)=0{,}98$ et $P_{\overline{M}}(T)=0{,}05$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(T)=P(M)\,P_M(T)+P(\overline{M})\,P_{\overline{M}}(T).$$
Donc
$$P(T)=0{,}01\times0{,}98+0{,}99\times0{,}05=0{,}0098+0{,}0495=0{,}0593.$$
**Étape 3 — Vérifier.**
La probabilité $0{,}0593$ est comprise entre $0{,}05$ et $0{,}98$, et proche de $0{,}05$ car les personnes malades sont très minoritaires ($1\,\%$). C'est cohérent.

> **Conclusion.** On a $P(T)=\boxed{0{,}0593}$.`,
    r`**Étape 1 — Identifier la partition des pièces.**
Les ateliers $A$, $B$ et $C$ forment une partition de la production, avec $P(A)=0{,}5$, $P(B)=0{,}3$ et $P(C)=0{,}2$. Les taux de défaut conditionnels sont $P_A(D)=0{,}01$, $P_B(D)=0{,}02$ et $P_C(D)=0{,}03$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(D)=P(A)P_A(D)+P(B)P_B(D)+P(C)P_C(D).$$
En remplaçant :
$$P(D)=0{,}5\times0{,}01+0{,}3\times0{,}02+0{,}2\times0{,}03.$$
On calcule chaque terme :
$$0{,}5\times0{,}01=0{,}005,\quad 0{,}3\times0{,}02=0{,}006,\quad 0{,}2\times0{,}03=0{,}006.$$
**Étape 3 — Additionner et vérifier.**
On obtient $P(D)=0{,}005+0{,}006+0{,}006=0{,}017$. Cette valeur est comprise entre $0{,}01$ et $0{,}03$, donc cohérente.

> **Conclusion.** On a $P(D)=\boxed{0{,}017}$.`,
    r`**Étape 1 — Calculer la probabilité de porter des lunettes.**
Les événements $F$ et $\overline{F}$ forment une partition, avec $P(F)=0{,}6$ et $P(\overline{F})=0{,}4$. Par la formule des probabilités totales :
$$P(L)=P(F)\,P_F(L)+P(\overline{F})\,P_{\overline{F}}(L)=0{,}6\times0{,}3+0{,}4\times0{,}2.$$
Ainsi
$$P(L)=0{,}18+0{,}08=0{,}26.$$
**Étape 2 — Passer à l'événement contraire.**
L'événement $\overline{L}$ est le complémentaire de $L$, donc
$$P(\overline{L})=1-P(L)=1-0{,}26=0{,}74.$$
**Étape 3 — Vérifier et choisir.**
La valeur $0{,}26$ est la probabilité de porter des lunettes, pas celle de ne pas en porter. La proposition A est donc un piège. La valeur $0{,}74$ est cohérente et correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}74$ ».`,
    r`**Étape 1 — Calculer la probabilité de tirer une boule rouge.**
Les urnes $U_1$ et $U_2$ sont choisies au hasard, donc $P(U_1)=P(U_2)=\dfrac{1}{2}$. Dans $U_1$, il y a $3$ boules rouges sur $4$, donc $P_{U_1}(R)=\dfrac{3}{4}$. Dans $U_2$, il y a $1$ boule rouge sur $4$, donc $P_{U_2}(R)=\dfrac{1}{4}$. Ainsi
$$P(R\cap U_1)=P(U_1)P_{U_1}(R)=\frac{1}{2}\times\frac{3}{4}=\frac{3}{8}.$$
La proposition A est vraie.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(R)=P(U_1)P_{U_1}(R)+P(U_2)P_{U_2}(R)=\frac{1}{2}\times\frac{3}{4}+\frac{1}{2}\times\frac{1}{4}=\frac{3}{8}+\frac{1}{8}=\frac{1}{2}.$$
Les propositions B et D sont vraies.
**Étape 3 — Vérifier la proposition C.**
De même,
$$P(B)=\frac{1}{2}\times\frac{1}{4}+\frac{1}{2}\times\frac{3}{4}=\frac{1}{8}+\frac{3}{8}=\frac{1}{2},$$
et non $\dfrac{1}{8}$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(R\cap U_1)=\dfrac{3}{8}$ », la proposition B : « $P(R)=\dfrac{1}{2}$ » et la proposition D : « $P(R)=P(U_1)P_{U_1}(R)+P(U_2)P_{U_2}(R)$ ».`,
    r`**Étape 1 — Faire une partition selon la première boule tirée.**
Notons $B_1$ l'événement « la première boule est blanche », $N_1$ l'événement « la première boule est noire » et $B_2$ l'événement « la deuxième boule est blanche ». Les événements $B_1$ et $N_1$ forment une partition. On a
$$P(B_1)=\frac{4}{6}=\frac{2}{3},\qquad P(N_1)=\frac{2}{6}=\frac{1}{3}.$$
**Étape 2 — Calculer les probabilités conditionnelles sans remise.**
Si la première boule est blanche, il reste $3$ blanches sur $5$ boules : $P_{B_1}(B_2)=\dfrac{3}{5}$. Si la première boule est noire, il reste $4$ blanches sur $5$ boules : $P_{N_1}(B_2)=\dfrac{4}{5}$.
**Étape 3 — Appliquer la formule des probabilités totales.**
$$P(B_2)=P(B_1)P_{B_1}(B_2)+P(N_1)P_{N_1}(B_2).$$
Donc
$$P(B_2)=\frac{2}{3}\times\frac{3}{5}+\frac{1}{3}\times\frac{4}{5}=\frac{2}{5}+\frac{4}{15}=\frac{6}{15}+\frac{4}{15}=\frac{10}{15}=\frac{2}{3}.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{2}{3}$ ».`,
    r`**Étape 1 — Partitionner selon la couleur de la première boule.**
Notons $R_1$, $V_1$, $B_1$ les événements « la première boule est rouge, verte, bleue » et $V_2$ l'événement « la deuxième boule est verte ». L'urne contient $5$ boules : $2$ rouges, $2$ vertes et $1$ bleue. Donc
$$P(R_1)=\frac{2}{5},\qquad P(V_1)=\frac{2}{5},\qquad P(B_1)=\frac{1}{5}.$$
**Étape 2 — Calculer les probabilités conditionnelles sans remise.**
Après un tirage, il reste $4$ boules dans l'urne. Si la première est rouge, il reste $2$ vertes : $P_{R_1}(V_2)=\dfrac{2}{4}$. Si la première est verte, il reste $1$ verte : $P_{V_1}(V_2)=\dfrac{1}{4}$. Si la première est bleue, il reste $2$ vertes : $P_{B_1}(V_2)=\dfrac{2}{4}$.
**Étape 3 — Appliquer la formule des probabilités totales.**
$$P(V_2)=\frac{2}{5}\times\frac{2}{4}+\frac{2}{5}\times\frac{1}{4}+\frac{1}{5}\times\frac{2}{4}.$$
On calcule :
$$P(V_2)=\frac{4}{20}+\frac{2}{20}+\frac{2}{20}=\frac{8}{20}=0{,}4.$$
On vérifie que $0{,}4$ est bien la proportion initiale de boules vertes, ce qui est cohérent.

> **Conclusion.** On a $P(V_2)=\boxed{0{,}4}$.`,
    r`**Étape 1 — Calculer la probabilité d'erreur.**
Les trois laboratoires forment une partition des analyses, avec des poids $0{,}5$, $0{,}3$ et $0{,}2$. Les taux d'erreur conditionnels sont $0{,}02$, $0{,}03$ et $0{,}04$. Par la formule des probabilités totales :
$$P(E)=0{,}5\times0{,}02+0{,}3\times0{,}03+0{,}2\times0{,}04.$$
Ainsi
$$P(E)=0{,}010+0{,}009+0{,}008=0{,}027.$$
**Étape 2 — Passer à l'événement contraire.**
Une analyse est correcte lorsqu'elle n'est pas erronée, donc la probabilité cherchée est
$$P(\overline{E})=1-P(E)=1-0{,}027=0{,}973.$$
**Étape 3 — Vérifier.**
La valeur $0{,}973$ est proche de $1$, ce qui est cohérent avec des taux d'erreur de $2\,\%$ à $4\,\%$. On peut aussi calculer directement $0{,}5\times0{,}98+0{,}3\times0{,}97+0{,}2\times0{,}96=0{,}49+0{,}291+0{,}192=0{,}973$.

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}973}$.`,
    r`**Étape 1 — Identifier la partition des salariés.**
Les sites $A$, $B$ et $C$ forment une partition de l'entreprise, avec $P(A)=0{,}5$, $P(B)=0{,}3$ et $P(C)=0{,}2$. Notons $K$ l'événement « le salarié est un cadre ». Les données donnent $P_A(K)=0{,}4$, $P_B(K)=0{,}3$ et $P_C(K)=0{,}5$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(K)=P(A)P_A(K)+P(B)P_B(K)+P(C)P_C(K).$$
En remplaçant :
$$P(K)=0{,}5\times0{,}4+0{,}3\times0{,}3+0{,}2\times0{,}5.$$
On calcule chaque terme :
$$0{,}5\times0{,}4=0{,}20,\quad 0{,}3\times0{,}3=0{,}09,\quad 0{,}2\times0{,}5=0{,}10.$$
**Étape 3 — Additionner et choisir.**
On obtient $P(K)=0{,}20+0{,}09+0{,}10=0{,}39$. La valeur $0{,}39$ est comprise entre $0{,}3$ et $0{,}5$, donc cohérente. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}39$ ».`,
    r`**Étape 1 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline{A}$ forment une partition, avec $P(A)=0{,}4$ et $P(\overline{A})=0{,}6$. Donc
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)=0{,}4\times0{,}8+0{,}6\times0{,}3.$$
Ainsi
$$P(B)=0{,}32+0{,}18=0{,}50.$$
La proposition A est vraie, ainsi que la proposition D qui rappelle la formule utilisée.
**Étape 2 — Calculer $P(A\cap B)$.**
Par la formule de multiplication,
$$P(A\cap B)=P(A)P_A(B)=0{,}4\times0{,}8=0{,}32.$$
La proposition B est vraie.
**Étape 3 — Vérifier la proposition C.**
On a $P(\overline{B})=1-P(B)=1-0{,}50=0{,}50$, et non $0{,}70$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(B)=0{,}50$ », la proposition B : « $P(A\cap B)=0{,}32$ » et la proposition D : « $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$ ».`,
  ],
  "1re-probabilites-conditionnelles-p4-s2": [
    r`**Étape 1 — Rappeler la règle de lecture d'un chemin.**
Sur un arbre pondéré, la probabilité d'un chemin est le produit des poids des branches qui le composent. Le chemin considéré ici va de la racine à $A$, puis de $A$ à $B$.
**Étape 2 — Effectuer le produit.**
Le poids de la branche racine $\to A$ est $0{,}3$ et celui de la branche $A\to B$ est $0{,}4$. Donc
$$P(A\cap B)=0{,}3\times0{,}4=0{,}12.$$
**Étape 3 — Éliminer les autres propositions.**
La valeur $0{,}7$ serait obtenue en additionnant $0{,}3$ et $0{,}4$, ce qui n'a pas de sens pour un chemin ; $0{,}4$ est seulement le second poids ; $0{,}34$ est la somme de $0{,}3$ et $0{,}04$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}12$ ».`,
    r`**Étape 1 — Identifier les deux branches issues de la racine.**
À la racine de l'arbre, les deux branches mènent à $A$ et à $\overline{A}$. Comme $A$ et $\overline{A}$ forment une partition de l'univers, la somme des poids de ces deux branches vaut $1$.
**Étape 2 — Calculer le poids manquant.**
Le poids de la branche vers $A$ est $0{,}65$, donc
$$P(\overline{A})=1-P(A)=1-0{,}65=0{,}35.$$
**Étape 3 — Vérifier.**
On a bien $0{,}65+0{,}35=1$. Le poids de la branche vers $\overline{A}$ est donc $0{,}35$.

> **Conclusion.** Le poids cherché est $\boxed{0{,}35}$.`,
    r`**Étape 1 — Se placer à un nœud de l'arbre.**
À un nœud donné, les branches qui en partent correspondent aux issues possibles de l'étape suivante. Ces issues sont incompatibles et exhaustives : elles forment une partition de l'ensemble des possibilités à partir de ce nœud.
**Étape 2 — Appliquer la somme des probabilités.**
La somme des probabilités de ces issues conditionnelles vaut donc $1$. C'est la règle de construction d'un arbre pondéré : la somme des poids des branches issues d'un même nœud est égale à $1$.
**Étape 3 — Conclure.**
Par exemple, si un nœud a deux branches de poids $0{,}7$ et $0{,}3$, leur somme vaut bien $1$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le chemin correspondant à $A\cap B$.**
L'événement $A\cap B$ correspond au chemin qui va de la racine à $A$, puis de $A$ à $B$. Sa probabilité est le produit des poids des deux branches :
$$P(A\cap B)=P(A)\times P_A(B).$$
**Étape 2 — Remplacer par les données.**
On a $P(A)=0{,}5$ et $P_A(B)=0{,}8$, donc
$$P(A\cap B)=0{,}5\times0{,}8=0{,}4.$$
**Étape 3 — Vérifier.**
La probabilité obtenue est inférieure à chacun des deux poids, ce qui est normal pour un produit de nombres compris entre $0$ et $1$. Le résultat $0{,}4$ est cohérent.

> **Conclusion.** On a $P(A\cap B)=\boxed{0{,}4}$.`,
    r`**Étape 1 — Calculer $P(\overline{A})$ et $P(A\cap B)$.**
On a $P(\overline{A})=1-P(A)=1-0{,}6=0{,}4$. Le chemin racine $\to A\to B$ a pour poids
$$P(A\cap B)=P(A)P_A(B)=0{,}6\times0{,}5=0{,}3.$$
Les propositions A et B sont vraies.
**Étape 2 — Calculer $P(\overline{A}\cap B)$.**
Le chemin racine $\to\overline{A}\to B$ a pour poids
$$P(\overline{A}\cap B)=P(\overline{A})P_{\overline{A}}(B)=0{,}4\times0{,}25=0{,}1.$$
La proposition C est vraie.
**Étape 3 — Calculer $P(B)$ et réfuter D.**
Les chemins aboutissant à $B$ sont les deux précédents, incompatibles, donc
$$P(B)=P(A\cap B)+P(\overline{A}\cap B)=0{,}3+0{,}1=0{,}4.$$
La proposition D annonce $0{,}25$, elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\overline{A})=0{,}4$ », la proposition B : « $P(A\cap B)=0{,}3$ » et la proposition C : « $P(\overline{A}\cap B)=0{,}1$ ».`,
    r`**Étape 1 — Calculer $P(\overline{A})$.**
On a $P(A)=0{,}7$, donc $P(\overline{A})=1-0{,}7=0{,}3$.
**Étape 2 — Calculer le poids de chaque chemin aboutissant à $B$.**
Le chemin passant par $A$ a pour probabilité
$$P(A\cap B)=0{,}7\times0{,}2=0{,}14.$$
Le chemin passant par $\overline{A}$ a pour probabilité
$$P(\overline{A}\cap B)=0{,}3\times0{,}6=0{,}18.$$
**Étape 3 — Additionner et choisir.**
Les deux chemins sont incompatibles, donc
$$P(B)=0{,}14+0{,}18=0{,}32.$$
La valeur est comprise entre $0{,}2$ et $0{,}6$, ce qui est cohérent. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}32$ ».`,
    r`**Étape 1 — Calculer $P(\overline{A})$.**
On a $P(A)=0{,}45$, donc
$$P(\overline{A})=1-0{,}45=0{,}55.$$
**Étape 2 — Lire le chemin $\overline{A}$ puis $B$.**
La branche de $\overline{A}$ vers $B$ a pour poids $P_{\overline{A}}(B)=0{,}2$. La probabilité de l'intersection est le produit :
$$P(\overline{A}\cap B)=P(\overline{A})\times P_{\overline{A}}(B)=0{,}55\times0{,}2=0{,}11.$$
**Étape 3 — Vérifier.**
La valeur $0{,}11$ est inférieure à $0{,}2$ et à $0{,}55$, ce qui est cohérent pour un produit de deux probabilités. Le résultat est donc $0{,}11$.

> **Conclusion.** On a $P(\overline{A}\cap B)=\boxed{0{,}11}$.`,
    r`**Étape 1 — Rappeler la règle de lecture.**
Sur un arbre pondéré, les poids portés par les branches d'un chemin se multiplient pour donner la probabilité de l'issue correspondante. Ils ne s'additionnent pas.
**Étape 2 — Donner un exemple.**
Si un chemin comporte une branche de poids $0{,}5$ puis une branche de poids $0{,}4$, sa probabilité vaut $0{,}5\times0{,}4=0{,}2$. La somme $0{,}5+0{,}4=0{,}9$ n'a pas de sens ici : elle pourrait dépasser $1$ si les poids étaient $0{,}8$ et $0{,}7$, ce qui est impossible pour une probabilité.
**Étape 3 — Conclure.**
La probabilité d'un chemin est le produit, et non la somme, des poids des branches. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la règle de la somme à la racine.**
Les branches issues de la racine forment une partition de l'univers : la somme de leurs poids vaut $1$.
**Étape 2 — Écrire l'équation.**
On a donc
$$0{,}5+0{,}3+x=1,$$
soit
$$0{,}8+x=1.$$
**Étape 3 — Résoudre et vérifier.**
On obtient $x=1-0{,}8=0{,}2$. On vérifie que $0{,}5+0{,}3+0{,}2=1$ et que $x$ est bien compris entre $0$ et $1$. Le poids manquant est $0{,}2$.

> **Conclusion.** On a $x=\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer les deux intersections aboutissant à $B$.**
On a $P(A)=0{,}4$ et $P(\overline{A})=0{,}6$. Les chemins vers $B$ donnent :
$$P(A\cap B)=P(A)P_A(B)=0{,}4\times0{,}7=0{,}28,$$
$$P(\overline{A}\cap B)=P(\overline{A})P_{\overline{A}}(B)=0{,}6\times0{,}2=0{,}12.$$
Les propositions A et B sont vraies.
**Étape 2 — Calculer $P(B)$.**
Les deux chemins sont incompatibles, donc
$$P(B)=0{,}28+0{,}12=0{,}40.$$
La proposition C est vraie.
**Étape 3 — Calculer $P(A\cap\overline{B})$ et conclure.**
Le chemin racine $\to A\to\overline{B}$ a pour poids
$$P(A\cap\overline{B})=P(A)P_A(\overline{B})=0{,}4\times(1-0{,}7)=0{,}4\times0{,}3=0{,}12.$$
La proposition D annonce $0{,}30$, elle est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}28$ », la proposition B : « $P(\overline{A}\cap B)=0{,}12$ » et la proposition C : « $P(B)=0{,}40$ ».`,
    r`**Étape 1 — Calculer $P(B)$ par lecture de l'arbre.**
On a $P(A)=0{,}35$, donc $P(\overline{A})=0{,}65$. Les deux chemins aboutissant à $B$ sont incompatibles, donc
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$
En remplaçant :
$$P(B)=0{,}35\times0{,}8+0{,}65\times0{,}4=0{,}28+0{,}26=0{,}54.$$
**Étape 2 — Passer à l'événement contraire.**
L'événement $C$ est l'événement « $B$ ne se réalise pas », c'est-à-dire $\overline{B}$. Donc
$$P(C)=P(\overline{B})=1-P(B)=1-0{,}54=0{,}46.$$
**Étape 3 — Vérifier et choisir.**
La valeur $0{,}54$ est la probabilité de $B$, pas celle de $C$ : la proposition A est un piège. La valeur $0{,}46$ est cohérente et correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}46$ ».`,
    r`**Étape 1 — Calculer $P(B)$ par les deux chemins.**
On a $P(A)=0{,}6$ et $P(\overline{A})=0{,}4$. Donc
$$P(A\cap B)=0{,}6\times0{,}75=0{,}45,$$
$$P(\overline{A}\cap B)=0{,}4\times0{,}25=0{,}10.$$
Ainsi
$$P(B)=0{,}45+0{,}10=0{,}55.$$
**Étape 2 — Passer au complémentaire.**
L'événement $\overline{B}$ est le complémentaire de $B$, donc
$$P(\overline{B})=1-P(B)=1-0{,}55=0{,}45.$$
**Étape 3 — Vérifier par les chemins directs.**
On peut aussi calculer $P(\overline{B})=P(A\cap\overline{B})+P(\overline{A}\cap\overline{B})$ :
$$0{,}6\times0{,}25+0{,}4\times0{,}75=0{,}15+0{,}30=0{,}45.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** On a $P(\overline{B})=\boxed{0{,}45}$.`,
    r`**Étape 1 — Retrouver $P_A(B)$ à partir de l'intersection.**
On sait que $P(A\cap B)=P(A)\times P_A(B)$. Donc
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}18}{0{,}45}=\frac{18}{45}=\frac{2}{5}=0{,}4.$$
**Étape 2 — Calculer $P(\overline{A}\cap B)$.**
On a $P(\overline{A})=1-0{,}45=0{,}55$, donc
$$P(\overline{A}\cap B)=P(\overline{A})\times P_{\overline{A}}(B)=0{,}55\times0{,}3=0{,}165.$$
**Étape 3 — Additionner les deux chemins vers $B$.**
Les événements $A\cap B$ et $\overline{A}\cap B$ sont incompatibles et leur réunion est $B$, donc
$$P(B)=0{,}18+0{,}165=0{,}345.$$
Cette valeur est comprise entre $0{,}3$ et $0{,}4$, ce qui est cohérent.

> **Conclusion.** On a $P(B)=\boxed{0{,}345}$.`,
    r`**Étape 1 — Calculer $P(B)$ par l'arbre.**
On a $P(A)=0{,}8$, $P(\overline{A})=0{,}2$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}9$. Donc
$$P(B)=0{,}8\times0{,}6+0{,}2\times0{,}9=0{,}48+0{,}18=0{,}66.$$
**Étape 2 — Passer au complémentaire.**
On cherche $P(\overline{B})$, donc
$$P(\overline{B})=1-P(B)=1-0{,}66=0{,}34.$$
**Étape 3 — Vérifier et choisir.**
On peut aussi calculer directement $P(\overline{B})=0{,}8\times0{,}4+0{,}2\times0{,}1=0{,}32+0{,}02=0{,}34$. La proposition D est correcte ; $0{,}66$ est la probabilité de $B$ et non de son complémentaire.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}34$ ».`,
    r`**Étape 1 — Calculer $P(A\cap B)$ et $P(\overline{A}\cap B)$.**
On a $P(A)=0{,}25$ et $P(\overline{A})=0{,}75$. Donc
$$P(A\cap B)=0{,}25\times0{,}6=0{,}15,$$
$$P(\overline{A}\cap B)=0{,}75\times0{,}8=0{,}60.$$
Les propositions A et B sont vraies.
**Étape 2 — Calculer $P(B)$.**
Les deux chemins sont incompatibles, donc
$$P(B)=0{,}15+0{,}60=0{,}75,$$
et non $0{,}70$. La proposition C est fausse.
**Étape 3 — Calculer $P(\overline{A}\cap\overline{B})$.**
Sur la branche de $\overline{A}$ vers $B$, le poids est $0{,}8$, donc le poids de la branche vers $\overline{B}$ est $1-0{,}8=0{,}2$. Ainsi
$$P(\overline{A}\cap\overline{B})=0{,}75\times0{,}2=0{,}15.$$
La proposition D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}15$ », la proposition B : « $P(\overline{A}\cap B)=0{,}60$ » et la proposition D : « $P(\overline{A}\cap\overline{B})=0{,}15$ ».`,
    r`**Étape 1 — Calculer $P(D)$ par les trois chemins.**
Les trois branches initiales sont incompatibles et exhaustives, donc
$$P(D)=0{,}5\times0{,}4+0{,}3\times0{,}6+0{,}2\times0{,}8.$$
On calcule chaque terme :
$$0{,}5\times0{,}4=0{,}20,\qquad 0{,}3\times0{,}6=0{,}18,\qquad 0{,}2\times0{,}8=0{,}16.$$
Ainsi
$$P(D)=0{,}20+0{,}18+0{,}16=0{,}54.$$
**Étape 2 — Passer au complémentaire.**
On cherche $P(\overline{D})$, donc
$$P(\overline{D})=1-P(D)=1-0{,}54=0{,}46.$$
**Étape 3 — Vérifier et choisir.**
On peut aussi lire les trois branches vers $\overline{D}$ de poids $0{,}6$, $0{,}4$ et $0{,}2$ :
$$0{,}5\times0{,}6+0{,}3\times0{,}4+0{,}2\times0{,}2=0{,}30+0{,}12+0{,}04=0{,}46.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}46$ ».`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
On a $P(A)=0{,}4$ et $P_A(B)=0{,}5$, donc
$$P(A\cap B)=0{,}4\times0{,}5=0{,}20.$$
**Étape 2 — Utiliser le complémentaire conditionnel de $\overline{A}$.**
On donne $P_{\overline{A}}(\overline{B})=0{,}7$, donc
$$P_{\overline{A}}(B)=1-0{,}7=0{,}3.$$
De plus, $P(\overline{A})=1-0{,}4=0{,}6$, donc
$$P(\overline{A}\cap B)=0{,}6\times0{,}3=0{,}18.$$
**Étape 3 — Additionner les deux chemins vers $B$.**
Les événements $A\cap B$ et $\overline{A}\cap B$ sont incompatibles et de réunion $B$, donc
$$P(B)=0{,}20+0{,}18=0{,}38.$$

> **Conclusion.** On a $P(B)=\boxed{0{,}38}$.`,
    r`**Étape 1 — Exprimer $P(B)$ en fonction de l'inconnue.**
Notons $x=P_{\overline{A}}(B)$. On a $P(A)=0{,}75$ et $P(\overline{A})=0{,}25$. Par lecture de l'arbre :
$$P(B)=0{,}75\times0{,}4+0{,}25\times x=0{,}3+0{,}25x.$$
**Étape 2 — Utiliser la donnée sur $\overline{B}$.**
On sait que $P(\overline{B})=0{,}55$, donc
$$P(B)=1-0{,}55=0{,}45.$$
En égalant les deux expressions :
$$0{,}3+0{,}25x=0{,}45.$$
**Étape 3 — Résoudre et vérifier.**
On isole $0{,}25x=0{,}45-0{,}3=0{,}15$, donc
$$x=\frac{0{,}15}{0{,}25}=0{,}6.$$
Vérification : $P(\overline{B})=0{,}75\times0{,}6+0{,}25\times0{,}4=0{,}45+0{,}10=0{,}55$. La valeur $x=0{,}6$ convient.

> **Conclusion.** On a $P_{\overline{A}}(B)=\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer $P(B)$.**
On a $P(\overline{B})=0{,}45$, donc
$$P(B)=1-0{,}45=0{,}55.$$
**Étape 2 — Calculer la part de $B$ venant de $A$.**
On a $P(A)=0{,}6$ et $P_A(B)=0{,}7$, donc
$$P(A\cap B)=0{,}6\times0{,}7=0{,}42.$$
**Étape 3 — Isoler la part venant de $\overline{A}$, puis diviser par $P(\overline{A})$.**
Comme $B=(A\cap B)\cup(\overline{A}\cap B)$ avec des événements incompatibles,
$$P(\overline{A}\cap B)=P(B)-P(A\cap B)=0{,}55-0{,}42=0{,}13.$$
Enfin, $P(\overline{A})=1-0{,}6=0{,}4$, donc
$$P_{\overline{A}}(B)=\frac{P(\overline{A}\cap B)}{P(\overline{A})}=\frac{0{,}13}{0{,}4}=0{,}325.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}325$ ».`,
    r`**Étape 1 — Calculer $P(A\cap B)$ et $P(A\cap\overline{B})$.**
On a $P(A)=0{,}35$ et $P_A(B)=0{,}8$, donc
$$P(A\cap B)=0{,}35\times0{,}8=0{,}28,$$
$$P(A\cap\overline{B})=0{,}35\times(1-0{,}8)=0{,}35\times0{,}2=0{,}07.$$
La proposition A est vraie.
**Étape 2 — Utiliser le complémentaire conditionnel de $\overline{A}$.**
On a $P(\overline{A})=1-0{,}35=0{,}65$ et $P_{\overline{A}}(\overline{B})=0{,}6$, donc
$$P_{\overline{A}}(B)=1-0{,}6=0{,}4.$$
Ainsi
$$P(\overline{A}\cap B)=0{,}65\times0{,}4=0{,}26,$$
et
$$P(\overline{A}\cap\overline{B})=0{,}65\times0{,}6=0{,}39.$$
Les propositions B et D sont vraies.
**Étape 3 — Calculer $P(B)$ et réfuter C.**
Les deux chemins vers $B$ donnent
$$P(B)=P(A\cap B)+P(\overline{A}\cap B)=0{,}28+0{,}26=0{,}54,$$
et non $0{,}46$. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}28$ », la proposition B : « $P(\overline{A}\cap B)=0{,}26$ » et la proposition D : « $P(\overline{A}\cap\overline{B})=0{,}39$ ».`,
  ],
  "1re-probabilites-conditionnelles-p4-s3": [
    r`**Étape 1 — Identifier la partition et les poids.**
Les événements $F$ et $\overline{F}$ forment une partition de l'univers. On a $P(F)=0{,}7$ et $P(\overline{F})=1-0{,}7=0{,}3$. Les taux conditionnels sont $P_F(S)=0{,}2$ et $P_{\overline{F}}(S)=0{,}3$.
**Étape 2 — Appliquer la formule des probabilités totales.**
Il faut pondérer chaque taux conditionnel par la proportion du groupe correspondant :
$$P(S)=P(F)P_F(S)+P(\overline{F})P_{\overline{F}}(S)=0{,}7\times0{,}2+0{,}3\times0{,}3.$$
Ainsi
$$P(S)=0{,}14+0{,}09=0{,}23.$$
**Étape 3 — Éliminer les autres expressions.**
La somme $0{,}2+0{,}3=0{,}5$ additionne des taux sans tenir compte des effectifs : c'est incorrect. La moyenne $\dfrac{0{,}2+0{,}3}{2}=0{,}25$ suppose à tort que les deux groupes ont le même poids. L'expression D échange les poids des deux groupes. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}7\times0{,}2+0{,}3\times0{,}3$ ».`,
    r`**Étape 1 — Identifier les poids des deux groupes.**
Notons $A$ l'événement « l'habitant a plus de $30$ ans ». Alors $P(A)=0{,}8$ et $P(\overline{A})=1-0{,}8=0{,}2$. Les données sont $P_A(M)=0{,}1$ et $P_{\overline{A}}(M)=0{,}25$.
**Étape 2 — Pondérer chaque probabilité conditionnelle.**
La formule des probabilités totales donne
$$P(M)=P(A)P_A(M)+P(\overline{A})P_{\overline{A}}(M).$$
En remplaçant :
$$P(M)=0{,}8\times0{,}1+0{,}2\times0{,}25=0{,}08+0{,}05=0{,}13.$$
**Étape 3 — Comparer avec le calcul erroné.**
L'élève avait additionné $0{,}1+0{,}25=0{,}35$, ce qui n'a pas de sens : il a oublié de multiplier chaque taux par la proportion du groupe. La vraie probabilité est bien $0{,}13$.

> **Conclusion.** On a $P(M)=\boxed{0{,}13}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
Pour une partition formée de $A$ et $\overline{A}$, la formule des probabilités totales donne
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$
**Étape 2 — Montrer que la somme directe est fausse.**
Les probabilités conditionnelles $P_A(B)$ et $P_{\overline{A}}(B)$ ne sont pas des probabilités d'événements incompatibles dans l'univers entier : il faut les affecter des poids $P(A)$ et $P(\overline{A})$. Par exemple, si $P(A)=0{,}9$, $P_A(B)=0{,}2$ et $P_{\overline{A}}(B)=0{,}6$, la somme directe vaut $0{,}8$, tandis que la vraie probabilité est $0{,}9\times0{,}2+0{,}1\times0{,}6=0{,}18+0{,}06=0{,}24$.
**Étape 3 — Conclure.**
La somme $P_A(B)+P_{\overline{A}}(B)$ peut d'ailleurs dépasser $1$ sans que ce soit choquant, alors qu'une probabilité ne dépasse jamais $1$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier les poids des deux catégories.**
Notons $C$ l'événement « le client est un particulier ». On a $P(C)=0{,}6$ et $P(\overline{C})=0{,}4$. Les données sont $P_C(E)=0{,}3$ et $P_{\overline{C}}(E)=0{,}5$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(E)=P(C)P_C(E)+P(\overline{C})P_{\overline{C}}(E).$$
Donc
$$P(E)=0{,}6\times0{,}3+0{,}4\times0{,}5=0{,}18+0{,}20=0{,}38.$$
**Étape 3 — Interpréter l'erreur du stagiaire.**
La moyenne $\dfrac{0{,}3+0{,}5}{2}=0{,}4$ donnerait le même poids aux particuliers et aux professionnels, alors que les particuliers sont majoritaires ($60\,\%$). Leur taux plus faible pèse donc davantage, ce qui explique que $P(E)=0{,}38<0{,}4$.

> **Conclusion.** On a $P(E)=\boxed{0{,}38}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La formule $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$ est exactement la formule des probabilités totales appliquée à la partition $A$, $\overline{A}$. La proposition A est vraie.
**Étape 2 — Réfuter B et D, vérifier C.**
La moyenne non pondérée $\dfrac{P_A(B)+P_{\overline{A}}(B)}{2}$ ne tient pas compte des poids $P(A)$ et $P(\overline{A})$ : elle n'est pas égale à $P(B)$ en général. B est fausse. De même, la somme $P_A(B)+P_{\overline{A}}(B)$ omet les poids : D est fausse. En revanche, si $P(A)=P(\overline{A})=\dfrac{1}{2}$, alors
$$P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)=\frac{1}{2}\left(P_A(B)+P_{\overline{A}}(B)\right),$$
donc la moyenne des deux probabilités conditionnelles est bien égale à $P(B)$. C est vraie. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$ » et la proposition C : « Si $P(A)=P(\overline{A})=\dfrac{1}{2}$, la moyenne de $P_A(B)$ et de $P_{\overline{A}}(B)$ est égale à $P(B)$. ».`,
    r`**Étape 1 — Pondérer chaque site par sa part.**
Les sites $A$, $B$ et $C$ forment une partition, de probabilités $0{,}5$, $0{,}3$ et $0{,}2$. Les taux de télétravail conditionnels sont $0{,}2$, $0{,}4$ et $0{,}6$. Donc
$$P(T)=0{,}5\times0{,}2+0{,}3\times0{,}4+0{,}2\times0{,}6.$$
**Étape 2 — Calculer.**
On obtient
$$P(T)=0{,}10+0{,}12+0{,}12=0{,}34.$$
**Étape 3 — Interpréter et choisir.**
La somme $0{,}2+0{,}4+0{,}6=1{,}2$ dépassait $1$, ce qui révèle immédiatement l'erreur : on avait additionné des taux conditionnels sans les pondérer. La valeur $0{,}34$ est comprise entre $0{,}2$ et $0{,}6$, elle est cohérente. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}34$ ».`,
    r`**Étape 1 — Identifier la partition des pièces.**
Les pièces viennent de $M_1$ ou de $M_2$ : ces événements forment une partition, avec $P(M_1)=0{,}4$ et $P(M_2)=0{,}6$. Les taux de défaut conditionnels sont $P_{M_1}(D)=0{,}05$ et $P_{M_2}(D)=0{,}02$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(D)=P(M_1)P_{M_1}(D)+P(M_2)P_{M_2}(D).$$
Ainsi
$$P(D)=0{,}4\times0{,}05+0{,}6\times0{,}02=0{,}02+0{,}012=0{,}032.$$
**Étape 3 — Comparer au calcul erroné.**
Le calcul $0{,}05+0{,}02=0{,}07$ additionne les taux sans tenir compte du fait que $M_1$ ne produit que $40\,\%$ des pièces. La vraie probabilité est $0{,}032=3{,}2\,\%$, différente de $7\,\%$.

> **Conclusion.** On a $P(D)=\boxed{0{,}032}$.`,
    r`**Étape 1 — Calculer $P(\overline{A})$.**
On a $P(A)=0{,}7$, donc $P(\overline{A})=1-0{,}7=0{,}3$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$
En remplaçant :
$$P(B)=0{,}7\times0{,}2+0{,}3\times0{,}4=0{,}14+0{,}12=0{,}26.$$
**Étape 3 — Vérifier.**
Le calcul proposé est exactement celui de la formule des probabilités totales : chaque probabilité conditionnelle est multipliée par le poids de sa branche. Le résultat $0{,}26$ est compris entre $0{,}2$ et $0{,}4$, ce qui est cohérent. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les deux formes et leurs poids.**
Les formes $A$ et $B$ forment une partition des malades, avec $P(A)=0{,}2$ et $P(B)=0{,}8$. Les probabilités conditionnelles de guérison sont $P_A(G)=0{,}9$ et $P_B(G)=0{,}6$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(G)=P(A)P_A(G)+P(B)P_B(G).$$
Donc
$$P(G)=0{,}2\times0{,}9+0{,}8\times0{,}6=0{,}18+0{,}48=0{,}66.$$
**Étape 3 — Interpréter le calcul erroné.**
La somme $0{,}9+0{,}6=1{,}5$ dépasse $1$, ce qui est impossible pour une probabilité : elle montre que l'on a oublié de pondérer chaque taux par la proportion de la forme correspondante. La vraie probabilité est $0{,}66$.

> **Conclusion.** On a $P(G)=\boxed{0{,}66}$.`,
    r`**Étape 1 — Calculer la probabilité totale.**
On a $P(F)=0{,}6$ et $P(\overline{F})=0{,}4$. Par la formule des probabilités totales :
$$P(E)=P(F)P_F(E)+P(\overline{F})P_{\overline{F}}(E)=0{,}6\times0{,}4+0{,}4\times0{,}25.$$
Ainsi
$$P(E)=0{,}24+0{,}10=0{,}34.$$
Les propositions A et C sont vraies.
**Étape 2 — Réfuter la proposition B.**
La somme $0{,}4+0{,}25=0{,}65$ additionne les taux conditionnels sans les pondérer : c'est une erreur de pondération, car les filles ne représentent que $60\,\%$ des élèves. B est fausse.
**Étape 3 — Réfuter la proposition D.**
La moyenne $\dfrac{0{,}4+0{,}25}{2}=0{,}325$ suppose que les filles et les garçons sont à égalité, ce qui est faux ici. D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(E)=0{,}34$ » et la proposition C : « $P(E)=0{,}6\times0{,}4+0{,}4\times0{,}25$ ».`,
    r`**Étape 1 — Identifier la partition et les poids.**
La personne est soit malade, soit non malade : $P(M)=0{,}02$ et $P(\overline{M})=0{,}98$. Les données sont $P_M(T)=0{,}90$ et $P_{\overline{M}}(T)=0{,}10$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(T)=P(M)P_M(T)+P(\overline{M})P_{\overline{M}}(T).$$
En remplaçant :
$$P(T)=0{,}02\times0{,}90+0{,}98\times0{,}10=0{,}018+0{,}098=0{,}116.$$
**Étape 3 — Éliminer les autres propositions.**
La somme $0{,}90+0{,}10=1$ oublie les poids des deux groupes. L'expression C échange les taux conditionnels : elle donnerait la probabilité que le test soit négatif. La moyenne $0{,}50$ suppose à tort $50\,\%$ de malades. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}02\times0{,}90+0{,}98\times0{,}10=0{,}116$ ».`,
    r`**Étape 1 — Identifier les groupes et leurs poids.**
Les techniciens et les ingénieurs forment une partition, avec $P(Tech)=0{,}6$ et $P(Ing)=0{,}4$. Les proportions de femmes sont $P_{Tech}(W)=0{,}3$ et $P_{Ing}(W)=0{,}6$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(W)=P(Tech)P_{Tech}(W)+P(Ing)P_{Ing}(W).$$
Donc
$$P(W)=0{,}6\times0{,}3+0{,}4\times0{,}6=0{,}18+0{,}24=0{,}42.$$
**Étape 3 — Interpréter l'erreur.**
Le calcul $30+60=90\,\%$ additionne les taux sans les pondérer et donne une valeur supérieure à $100\,\%$ ! La vraie proportion de femmes est $42\,\%$, comprise entre $30\,\%$ et $60\,\%$, ce qui est cohérent.

> **Conclusion.** On a $P(W)=\boxed{0{,}42}$.`,
    r`**Étape 1 — Identifier la partition des votants.**
Notons $J$ l'événement « le votant a moins de $40$ ans ». Alors $P(J)=0{,}55$ et $P(\overline{J})=0{,}45$. Les taux conditionnels sont $P_J(V)=0{,}4$ et $P_{\overline{J}}(V)=0{,}25$.
**Étape 2 — Appliquer la formule des probabilités totales.**
$$P(V)=P(J)P_J(V)+P(\overline{J})P_{\overline{J}}(V).$$
En remplaçant :
$$P(V)=0{,}55\times0{,}4+0{,}45\times0{,}25=0{,}22+0{,}1125=0{,}3325.$$
**Étape 3 — Interpréter l'erreur du journaliste.**
La somme $40+25=65\,\%$ additionne les taux conditionnels sans les pondérer par les parts des deux classes d'âge. La probabilité réelle est $0{,}3325$, soit $33{,}25\,\%$, bien différente de $65\,\%$.

> **Conclusion.** On a $P(V)=\boxed{0{,}3325}$.`,
    r`**Étape 1 — Calculer la probabilité de l'intersection $M\cap T$.**
On a $P(M)=0{,}05$ et $P_M(T)=0{,}8$, donc
$$P(M\cap T)=P(M)P_M(T)=0{,}05\times0{,}8=0{,}04.$$
**Étape 2 — Trouver la part des non-malades parmi les tests positifs.**
L'événement $T$ est la réunion disjointe de $M\cap T$ et de $\overline{M}\cap T$. Donc
$$P(\overline{M}\cap T)=P(T)-P(M\cap T)=0{,}12-0{,}04=0{,}08.$$
**Étape 3 — Diviser par $P(\overline{M})$.**
On a $P(\overline{M})=1-0{,}05=0{,}95$, donc
$$P_{\overline{M}}(T)=\frac{P(\overline{M}\cap T)}{P(\overline{M})}=\frac{0{,}08}{0{,}95}=\frac{8}{95}.$$
La proposition D est correcte. La valeur $0{,}08$ est la probabilité de l'intersection, pas la conditionnelle ; $0{,}75$ vient d'une soustraction incorrecte.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{8}{95}$ ».`,
    r`**Étape 1 — Calculer $P(D)$ par pondération.**
Les fournisseurs $A$ et $B$ forment une partition, avec $P(A)=0{,}3$ et $P(B)=0{,}7$. Donc
$$P(D)=P(A)P_A(D)+P(B)P_B(D)=0{,}3\times0{,}10+0{,}7\times0{,}05.$$
Ainsi
$$P(D)=0{,}03+0{,}035=0{,}065.$$
Les propositions A et C sont vraies.
**Étape 2 — Réfuter la proposition B.**
La somme $0{,}10+0{,}05=0{,}15$ additionne les taux sans les pondérer : elle compte deux fois les fournisseurs au lieu de tenir compte de leurs parts respectives ($30\,\%$ et $70\,\%$). B est fausse.
**Étape 3 — Calculer $P(A\cap D)$.**
$$P(A\cap D)=P(A)P_A(D)=0{,}3\times0{,}10=0{,}03.$$
La proposition D est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(D)=0{,}065$ », la proposition C : « $P(D)=0{,}30\times0{,}10+0{,}70\times0{,}05$ » et la proposition D : « $P(A\cap D)=0{,}03$ ».`,
    r`**Étape 1 — Identifier la partition et les poids.**
Les événements $J$ et $\overline{J}$ forment une partition, avec $P(J)=0{,}4$ et $P(\overline{J})=0{,}6$. Les taux conditionnels sont $P_J(U)=0{,}55$ et $P_{\overline{J}}(U)=0{,}35$.
**Étape 2 — Calculer la vraie probabilité $P(U)$.**
Par la formule des probabilités totales :
$$P(U)=P(J)P_J(U)+P(\overline{J})P_{\overline{J}}(U)=0{,}4\times0{,}55+0{,}6\times0{,}35.$$
Donc
$$P(U)=0{,}22+0{,}21=0{,}43.$$
**Étape 3 — Calculer l'écart avec la moyenne naïve.**
La moyenne non pondérée vaut $\dfrac{0{,}55+0{,}35}{2}=0{,}45$. L'écart avec la vraie probabilité est
$$0{,}45-0{,}43=0{,}02.$$
La proposition C est correcte. L'erreur vient de ce que les deux classes d'âge n'ont pas le même poids ($40\,\%$ et $60\,\%$).

> **Conclusion.** La bonne réponse est la proposition C : « $P(U)=0{,}43$ et l'écart est $0{,}02$ ».`,
    r`**Étape 1 — Calculer la vraie probabilité $P(D)$.**
Les ateliers $A$, $B$ et $C$ forment une partition, avec $P(A)=0{,}5$, $P(B)=0{,}3$ et $P(C)=0{,}2$. Les taux conditionnels sont $0{,}04$, $0{,}02$ et $0{,}06$. Donc
$$P(D)=0{,}5\times0{,}04+0{,}3\times0{,}02+0{,}2\times0{,}06.$$
On calcule :
$$P(D)=0{,}020+0{,}006+0{,}012=0{,}038.$$
**Étape 2 — Calculer l'écart avec la somme erronée.**
Le contrôleur avait trouvé $0{,}04+0{,}02+0{,}06=0{,}12$. L'écart est donc
$$0{,}12-P(D)=0{,}12-0{,}038=0{,}082.$$
**Étape 3 — Interpréter.**
La somme $0{,}12$ surestime la probabilité réelle de $0{,}082$, soit $8{,}2$ points de pourcentage. L'erreur est importante car elle ne tient aucun compte du fait que les ateliers ne produisent pas la même part des pièces.

> **Conclusion.** L'écart cherché est $\boxed{0{,}082}$.`,
    r`**Étape 1 — Identifier les poids corrects.**
Notons $B$ l'événement « le salarié travaille dans le bâtiment ». On a $P(B)=0{,}7$ et $P(\overline{B})=0{,}3$. Les données sont $P_B(I)=0{,}15$ et $P_{\overline{B}}(I)=0{,}35$.
**Étape 2 — Appliquer la formule des probabilités totales.**
Il faut associer chaque taux au groupe qui lui correspond :
$$P(I)=P(B)P_B(I)+P(\overline{B})P_{\overline{B}}(I)=0{,}7\times0{,}15+0{,}3\times0{,}35.$$
Ainsi
$$P(I)=0{,}105+0{,}105=0{,}21.$$
**Étape 3 — Comparer avec le calcul erroné.**
Le stagiaire avait calculé $0{,}7\times0{,}35+0{,}3\times0{,}15=0{,}245+0{,}045=0{,}29$ : il avait échangé les deux taux conditionnels. La vraie probabilité est $0{,}21$, comprise entre $0{,}15$ et $0{,}35$, ce qui est cohérent.

> **Conclusion.** On a $P(I)=\boxed{0{,}21}$.`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
On a $P(A)=0{,}6$ et $P_A(B)=0{,}8$, donc
$$P(A\cap B)=P(A)P_A(B)=0{,}6\times0{,}8=0{,}48.$$
**Étape 2 — Trouver $P(\overline{A}\cap B)$.**
Comme $B$ est la réunion disjointe de $A\cap B$ et de $\overline{A}\cap B$,
$$P(\overline{A}\cap B)=P(B)-P(A\cap B)=0{,}62-0{,}48=0{,}14.$$
**Étape 3 — Diviser par $P(\overline{A})$.**
On a $P(\overline{A})=1-0{,}6=0{,}4$, donc
$$P_{\overline{A}}(B)=\frac{P(\overline{A}\cap B)}{P(\overline{A})}=\frac{0{,}14}{0{,}4}=0{,}35.$$
La proposition B est correcte. La valeur $0{,}14$ est la probabilité de l'intersection, pas la conditionnelle, et $0{,}16$ vient d'un produit incorrect.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}35$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La formule $P(B)=\sum_{i=1}^{n}P(A_i)P_{A_i}(B)$ est la formule des probabilités totales pour la partition $A_1,\ldots,A_n$. La proposition A est vraie.
**Étape 2 — Analyser la moyenne non pondérée.**
La moyenne non pondérée $\dfrac{1}{n}\sum_{i=1}^{n}P_{A_i}(B)$ ne coïncide avec $P(B)$ que si les poids $P(A_i)$ sont tous égaux. En général, elle donne la même importance à chaque cause, ce qui est faux : la proposition B est fausse.
**Étape 3 — Vérifier C et réfuter D.**
Si les $P(A_i)$ sont tous égaux, comme leur somme vaut $1$, chacun vaut $\dfrac{1}{n}$. Alors
$$P(B)=\sum_{i=1}^{n}\frac{1}{n}P_{A_i}(B)=\frac{1}{n}\sum_{i=1}^{n}P_{A_i}(B),$$
ce qui est bien la moyenne non pondérée : C est vraie. Enfin, pour deux événements $A$ et $\overline{A}$, la formule correcte est $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$, et non la somme des seules probabilités conditionnelles : D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(B)=P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+\cdots+P(A_n)P_{A_n}(B)$ » et la proposition C : « La moyenne non pondérée des probabilités conditionnelles $P_{A_i}(B)$ donne $P(B)$ lorsque tous les événements $A_i$ ont la même probabilité. ».`,
  ],
  "1re-probabilites-conditionnelles-p5-s0": [
    r`**Étape 1 — Écrire la définition de l'indépendance.**
Deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Calculer le produit demandé.**
Ici $P(A)\times P(B)=0,3\times 0,5$. On obtient
$$P(A)\times P(B)=0,15.$$

**Étape 3 — Interpréter.**
Si l'on avait $P(A\cap B)=0,15$, les événements $A$ et $B$ seraient indépendants. Le produit vaut bien $0,15$.

> **Conclusion.** On a $P(A)\times P(B)=\boxed{0.15}$.`,
    r`**Étape 1 — Rappeler la définition du cours.**
Deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Vérifier que c'est une équivalence.**
Cette égalité est la définition même de l'indépendance : elle sert à la fois à prouver que $A$ et $B$ sont indépendants et à reconnaître qu'ils le sont.

**Étape 3 — Conclure.**
L'énoncé reprend exactement la définition du cours, donc l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)\times P(B)=0,4\times 0,5=0,2$.

**Étape 2 — Comparer avec $P(A\cap B)$.**
L'énoncé donne $P(A\cap B)=0,2$. Ainsi
$$P(A\cap B)=0,2=P(A)\times P(B).$$
Les événements $A$ et $B$ sont donc indépendants.

**Étape 3 — Éliminer les autres propositions.**
Comme $P(A\cap B)=0,2\ne 0$, les événements ne sont pas incompatibles. De plus $P(A)+P(B)=0,9\ne 0,2$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $A$ et $B$ sont indépendants, on a $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Calculer.**
On obtient
$$P(A\cap B)=0,2\times 0,7=0,14.$$

**Étape 3 — Vérifier la cohérence.**
Le résultat $0,14$ est compris entre $0$ et $1$, et il est inférieur ou égal à $P(A)$ comme à $P(B)$. C'est cohérent avec $A\cap B\subset A$ et $A\cap B\subset B$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.14}$.`,
    r`**Étape 1 — Énoncer la définition.**
Deux événements $A$ et $B$ sont indépendants lorsque la probabilité de leur intersection est égale au produit de leurs probabilités.

**Étape 2 — Vérifier les propositions.**
La proposition C donne exactement $P(A\cap B)=P(A)\times P(B)$. La proposition A additionne au lieu de multiplier, la proposition B utilise la réunion et la proposition D confond probabilité conditionnelle et probabilité de l'intersection.

**Étape 3 — Conclure.**
La caractérisation de l'indépendance est bien l'égalité $P(A\cap B)=P(A)\times P(B)$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $P(A\cap B)=P(A)\times P(B)$ ».`,
    r`**Étape 1 — Écrire le produit à calculer.**
On cherche $P(A)\times P(B)$ avec $P(A)=0,6$ et $P(B)=0,5$.

**Étape 2 — Calculer.**
On a
$$P(A)\times P(B)=0,6\times 0,5=0,3.$$

**Étape 3 — Comparer à $P(A\cap B)$.**
L'énoncé donne $P(A\cap B)=0,25$. Comme $0,25\ne 0,3$, les événements $A$ et $B$ ne sont pas indépendants. Le produit et l'intersection diffèrent : la réalisation de $A$ modifie la probabilité de $B$, donc il y a dépendance.

> **Conclusion.** On a $P(A)\times P(B)=\boxed{0.3}$.`,
    r`**Étape 1 — Utiliser le critère d'indépendance.**
Pour savoir si $A$ et $B$ sont indépendants, on compare $P(A\cap B)$ et $P(A)\times P(B)$.

**Étape 2 — Calculer le produit.**
On a $P(A)\times P(B)=0,5\times 0,4=0,2$.

**Étape 3 — Conclure.**
L'énoncé donne $P(A\cap B)=0,2$, donc $P(A\cap B)=P(A)\times P(B)$. Les événements $A$ et $B$ sont indépendants, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la relation d'indépendance.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Isoler $P(B)$.**
On a $0,12=0,3\times P(B)$, donc $P(B)=\frac{0,12}{0,3}$. La division par $P(A)=0,3$ est licite car $P(A)>0$.

**Étape 3 — Calculer et vérifier.**
On obtient $P(B)=\frac{12}{30}=\frac{2}{5}=0,4$. En effet $0,3\times 0,4=0,12=P(A\cap B)$, ce qui confirme l'indépendance.

> **Conclusion.** On a $P(B)=\boxed{0.4}$.`,
    r`**Étape 1 — Tester la situation A.**
A : $0,5\times 0,4=0,2=P(A\cap B)$. Indépendants. Vraie.

**Étape 2 — Tester les situations B et C.**
B : $0,3\times 0,6=0,18=P(A\cap B)$. Indépendants. Vraie.
C : $0,8\times 0,25=0,2=P(A\cap B)$. Indépendants. Vraie.

**Étape 3 — Tester la situation D.**
D : $0,4\times 0,4=0,16$, alors que $P(A\cap B)=0,24$. Il y a inégalité, donc $A$ et $B$ ne sont pas indépendants. Fausse. Les situations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=0,5$, $P(B)=0,4$, $P(A\cap B)=0,2$ », la proposition B : « $P(A)=0,3$, $P(B)=0,6$, $P(A\cap B)=0,18$ » et la proposition C : « $P(A)=0,8$, $P(B)=0,25$, $P(A\cap B)=0,2$ ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)\times P(B)=0,25\times 0,8=0,2$.

**Étape 2 — Comparer avec l'intersection.**
L'énoncé donne $P(A\cap B)=0,2$. Ainsi
$$P(A\cap B)=P(A)\times P(B)=0,2.$$
Les événements $A$ et $B$ sont donc indépendants.

**Étape 3 — Éliminer les autres propositions.**
Ils ne sont pas incompatibles car $P(A\cap B)=0,2\ne 0$. De plus $P(A)+P(B)=1,05$ n'est pas le critère d'indépendance. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $A$ et $B$ sont indépendants car $P(A\cap B)=P(A)P(B)=0,2$. ».`,
    r`**Étape 1 — Calculer la probabilité de l'intersection.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,35\times 0,2=0,07$.

**Étape 2 — Utiliser la formule de la réunion.**
Pour tous événements $A$ et $B$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 3 — Calculer.**
On obtient
$$P(A\cup B)=0,35+0,2-0,07=0,48.$$
Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** On a $P(A\cup B)=\boxed{0.48}$.`,
    r`**Étape 1 — Utiliser l'inclusion.**
Si $P(A)=0$, alors $A$ est un événement de probabilité nulle. Or $A\cap B\subset A$, donc $P(A\cap B)\le P(A)=0$.

**Étape 2 — Comparer au produit.**
Comme une probabilité est positive, $P(A\cap B)=0$. Par ailleurs $P(A)\times P(B)=0\times P(B)=0$.

**Étape 3 — Conclure.**
On a bien $P(A\cap B)=P(A)\times P(B)$ pour tout événement $B$. La définition de l'indépendance s'applique sans condition de probabilité non nulle : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,4\times 0,3=0,12$.

**Étape 2 — Calculer la réunion.**
On utilise $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, d'où
$$P(A\cup B)=0,4+0,3-0,12=0,58.$$

**Étape 3 — Vérifier la cohérence.**
La valeur $0,58$ est comprise entre $0$ et $1$. On peut aussi contrôler que $P(A\cap B)=0,12$ est bien inférieur à $P(A)$ et à $P(B)$, et que la réunion est plus probable que chacun des deux événements.

> **Conclusion.** On a $P(A\cup B)=\boxed{0.58}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'égalité $P(A\cap B)=P(A)\times P(B)$ est symétrique en $A$ et $B$ : elle ne change pas si l'on échange les rôles. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : si $P(A)=0$ ou $P(B)=0$, le produit est nul et $P(A\cap B)$ est nul aussi, donc l'égalité reste valable. Vraie.
C : c'est la définition même de l'indépendance. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $A$ et $B$ sont indépendants, $P(A\cup B)=P(A)+P(B)-P(A)P(B)$, et non $P(A)+P(B)$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La définition est symétrique en $A$ et $B$. », la proposition B : « La définition s'applique même si $P(A)=0$ ou $P(B)=0$. » et la proposition C : « $A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$. ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)\times P(B)=0,2\times 0,7=0,14$.

**Étape 2 — Comparer à $P(A\cap B)$.**
Or $P(A\cap B)=0,16$, donc
$$P(A\cap B)=0,16\ne 0,14=P(A)P(B).$$
Les événements $A$ et $B$ ne sont pas indépendants.

**Étape 3 — Éliminer les autres propositions.**
La proposition A affirme à tort l'égalité, la proposition B est fausse car $P(A\cap B)\ne 0$ et la proposition D est fausse car $P(A\cap B)$ n'est pas nul. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ et $B$ ne sont pas indépendants car $P(A\cap B)\ne P(A)P(B)$. ».`,
    r`**Étape 1 — Écrire la formule de la réunion.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)$. Donc
$$P(A\cup B)=P(A)+P(B)-P(A)P(B).$$

**Étape 2 — Remplacer par les valeurs connues.**
Ici $0,7=0,4+P(B)-0,4\times P(B)$. En factorisant, $0,7=0,4+0,6\,P(B)$.

**Étape 3 — Résoudre.**
On obtient $0,6\,P(B)=0,3$, donc $P(B)=\frac{0,3}{0,6}=0,5$. On vérifie : $0,4+0,5-0,2=0,7$.

> **Conclusion.** On a $P(B)=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer l'intersection.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,5\times 0,6=0,3$.

**Étape 2 — Calculer la réunion.**
On a
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0,5+0,6-0,3=0,8.$$

**Étape 3 — Conclure.**
La réunion vaut $0,8$ et non $0,7$. La valeur $0,7$ correspondrait à une intersection nulle, ce qui n'est pas le cas ici puisque $P(A\cap B)=0,3$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer $A\cap\overline{B}$.**
L'événement $A$ est la réunion disjointe de $A\cap B$ et de $A\cap\overline{B}$. Donc $P(A\cap\overline{B})=P(A)-P(A\cap B)$.

**Étape 2 — Calculer $P(A\cap B)$.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,6\times 0,4=0,24$.

**Étape 3 — Calculer.**
On obtient
$$P(A\cap\overline{B})=0,6-0,24=0,36.$$
On peut aussi écrire $P(A\cap\overline{B})=P(A)\times(1-P(B))=0,6\times 0,6=0,36$.

> **Conclusion.** On a $P(A\cap\overline{B})=\boxed{0.36}$.`,
    r`**Étape 1 — Écrire la formule générale.**
Pour tous événements $A$ et $B$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Utiliser l'indépendance.**
Si $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)$. En remplaçant,
$$P(A\cup B)=P(A)+P(B)-P(A)P(B).$$

**Étape 3 — Éliminer les autres formules.**
La proposition A oublie l'intersection, la proposition B ajoute l'intersection au lieu de la retrancher et la proposition C donne seulement $P(A\cap B)$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $P(A)+P(B)-P(A)P(B)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $P(A)=1$, alors $A\cap B=B$, donc $P(A\cap B)=P(B)=1\times P(B)=P(A)\times P(B)$. Ainsi $A$ est indépendant de tout $B$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la définition de l'indépendance. Vraie.
C : l'égalité $P(A\cap B)=P(A)\times P(B)$ est symétrique en $A$ et $B$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $P(A\cap B)=0$ signifie que $A$ et $B$ sont incompatibles. S'ils sont de probabilités non nulles, $P(A)P(B)>0$, donc ils ne sont pas indépendants. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)=1$, alors $A$ est indépendant de tout événement $B$. », la proposition B : « $A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$. » et la proposition C : « La définition de l'indépendance est symétrique en $A$ et $B$. ».`,
  ],
  "1re-probabilites-conditionnelles-p5-s1": [
    r`**Étape 1 — Écrire la formule de la probabilité conditionnelle.**
Pour $P(A)>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Remplacer par les valeurs.**
Ici $P(A\cap B)=0,2$ et $P(A)=0,5$, donc
$$P_A(B)=\frac{0,2}{0,5}=0,4.$$

**Étape 3 — Vérifier la cohérence.**
Le résultat $0,4$ est bien compris entre $0$ et $1$, comme toute probabilité. De plus $P(A)\times P_A(B)=0,5\times 0,4=0,2=P(A\cap B)$.

> **Conclusion.** On a $P_A(B)=\boxed{0.4}$.`,
    r`**Étape 1 — Rappeler la caractérisation du cours.**
Si $P(A)>0$, alors $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.

**Étape 2 — Relier à la définition.**
En effet, $P_A(B)=P(B)$ équivaut à $\frac{P(A\cap B)}{P(A)}=P(B)$, puis, en multipliant par $P(A)>0$, à $P(A\cap B)=P(A)\times P(B)$.

**Étape 3 — Conclure.**
L'équivalence annoncée est exactement la caractérisation du cours : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la caractérisation.**
Ici $P(A)=0,4>0$. La caractérisation affirme que $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.

**Étape 2 — Comparer les valeurs.**
L'énoncé donne $P_A(B)=0,3$ et $P(B)=0,3$. Ainsi
$$P_A(B)=P(B)=0,3.$$
Les événements $A$ et $B$ sont donc indépendants.

**Étape 3 — Éliminer les autres propositions.**
On peut vérifier que $P(A\cap B)=P(A)\times P_A(B)=0,4\times 0,3=0,12\ne 0$, donc $A$ et $B$ ne sont pas incompatibles. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont indépendants car $P_A(B)=P(B)$. ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $P(A)>0$, $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Calculer.**
Avec $P(A\cap B)=0,1$ et $P(A)=0,25$, on obtient
$$P_A(B)=\frac{0,1}{0,25}=\frac{10}{25}=0,4.$$

**Étape 3 — Contrôler.**
On vérifie que $0,25\times 0,4=0,1=P(A\cap B)$. La condition $P(A)>0$ est bien satisfaite puisque $P(A)=0,25$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent pour une probabilité.

> **Conclusion.** On a $P_A(B)=\boxed{0.4}$.`,
    r`**Étape 1 — Se placer sous l'hypothèse $P(A)>0$.**
La probabilité conditionnelle $P_A(B)$ est définie lorsque $P(A)>0$. Elle mesure la probabilité de $B$ sachant que $A$ est réalisé.

**Étape 2 — Écrire la formule.**
Par définition,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
Le dénominateur est la probabilité de l'événement qui conditionne, ici $P(A)$.

**Étape 3 — Éliminer les autres formules.**
La proposition A divise par $P(B)$, la proposition C inverse le quotient et la proposition D ne fait pas intervenir l'intersection. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $P_A(B)=\frac{P(A\cap B)}{P(A)}$ ».`,
    r`**Étape 1 — Utiliser la définition de $P_A(B)$.**
Pour $P(A)>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}$, donc $P(A\cap B)=P(A)\times P_A(B)$.

**Étape 2 — Calculer.**
Ici $P(A)=0,8$ et $P_A(B)=0,25$, d'où
$$P(A\cap B)=0,8\times 0,25=0,2.$$

**Étape 3 — Interpréter l'hypothèse.**
Comme $P_A(B)=0,25=P(B)$, les événements $A$ et $B$ sont indépendants. On retrouve bien $P(A\cap B)=P(A)\times P(B)=0,8\times 0,25=0,2$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.2}$.`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
De la formule $P_A(B)=\frac{P(A\cap B)}{P(A)}$, on tire $P(A\cap B)=P(A)\times P_A(B)$.

**Étape 2 — Remplacer par les valeurs.**
On obtient
$$P(A\cap B)=0,5\times 0,7=0,35.$$

**Étape 3 — Comparer avec le produit $P(A)P(B)$.**
Or $P(A)\times P(B)=0,5\times 0,6=0,3$. Comme $0,35\ne 0,3$, on a $P(A\cap B)\ne P(A)P(B)$ : les événements $A$ et $B$ ne sont pas indépendants. On peut aussi comparer directement $P_A(B)=0,7\ne 0,6=P(B)$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier la condition qui réalise l'événement.**
La probabilité conditionnelle $P_B(A)$ est définie car $P(B)=0,5>0$. Par définition, $P_B(A)=\frac{P(A\cap B)}{P(B)}$.

**Étape 2 — Calculer.**
Avec $P(A\cap B)=0,1$ et $P(B)=0,5$, on obtient
$$P_B(A)=\frac{0,1}{0,5}=0,2.$$

**Étape 3 — Vérifier.**
On contrôle que $P(B)\times P_B(A)=0,5\times 0,2=0,1=P(A\cap B)$. Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** On a $P_B(A)=\boxed{0.2}$.`,
    r`**Étape 1 — Tester la situation A.**
A : $P(A)=0,5>0$ et $P_A(B)=0,4=P(B)$. D'après la caractérisation, $A$ et $B$ sont indépendants. Vraie.

**Étape 2 — Tester les situations B et D.**
B : $P(B)=0,25>0$ et $P_B(A)=0,6=P(A)$. Indépendants. Vraie.
D : $P(B)=0,7>0$ et $P_B(A)=0,2=P(A)$. Indépendants. Vraie.

**Étape 3 — Tester la situation C.**
C : $P(A)=0,8>0$ mais $P_A(B)=0,24\ne 0,3=P(B)$. La caractérisation n'est pas vérifiée : $A$ et $B$ ne sont pas indépendants. Fausse. Les situations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=0,5$, $P(B)=0,4$ et $P_A(B)=0,4$ », la proposition B : « $P(B)=0,25$, $P(A)=0,6$ et $P_B(A)=0,6$ » et la proposition D : « $P(A)=0,2$, $P(B)=0,7$ et $P_B(A)=0,2$ ».`,
    r`**Étape 1 — Utiliser la caractérisation en $B$.**
Ici $P(B)=0,5>0$. La caractérisation affirme que $A$ et $B$ sont indépendants si et seulement si $P_B(A)=P(A)$.

**Étape 2 — Comparer les valeurs.**
L'énoncé donne $P_B(A)=0,3$ et $P(A)=0,3$. Ainsi
$$P_B(A)=P(A)=0,3.$$
Les événements $A$ et $B$ sont indépendants.

**Étape 3 — Éliminer les autres propositions.**
On peut calculer $P(A\cap B)=P(B)\times P_B(A)=0,5\times 0,3=0,15=P(A)P(B)$. La proposition B se contredit donc. Les propositions A et D sont fausses. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ et $B$ sont indépendants car $P_B(A)=P(A)=0,3$. ».`,
    r`**Étape 1 — Écrire la relation entre $P_A(B)$ et $P(A\cap B)$.**
Pour $P(A)>0$, $P_A(B)=\frac{P(A\cap B)}{P(A)}$, donc $P(A\cap B)=P(A)\times P_A(B)$.

**Étape 2 — Calculer.**
Avec $P(A)=0,6$ et $P_A(B)=0,25$, on obtient
$$P(A\cap B)=0,6\times 0,25=0,15.$$

**Étape 3 — Vérifier.**
On retrouve $P_A(B)=\frac{0,15}{0,6}=0,25$ et le résultat $0,15$ est inférieur à $P(A)=0,6$, ce qui est cohérent avec $A\cap B\subset A$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.15}$.`,
    r`**Étape 1 — Utiliser la caractérisation.**
Si $P(A)>0$ et $P_A(B)=P(B)$, alors $A$ et $B$ sont indépendants. Cela signifie que $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Interpréter l'égalité $P_A(B)=P(B)$.**
La probabilité de $B$ sachant $A$ est égale à la probabilité de $B$ sans condition. Savoir que $A$ est réalisé ne modifie donc pas la probabilité de $B$.

**Étape 3 — Conclure.**
La réalisation de $A$ ne modifie pas la probabilité de $B$ : l'affirmation qui prétend le contraire est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $P_A(B)$.**
Comme $P(A)=0,4>0$, on a
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0,28}{0,4}=0,7.$$

**Étape 2 — Comparer à $P(B)$.**
L'énoncé donne $P(B)=0,7$. Ainsi $P_A(B)=0,7=P(B)$. D'après la caractérisation, $A$ et $B$ sont indépendants.

**Étape 3 — Vérifier par la définition.**
On a $P(A)\times P(B)=0,4\times 0,7=0,28=P(A\cap B)$. Les propositions A et B donnent un mauvais quotient, la proposition C conclut à tort à la dépendance. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $P_A(B)=0,7$ et $A$, $B$ sont indépendants. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la caractérisation du cours : si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : en échangeant les rôles de $A$ et $B$, si $P(B)>0$, l'indépendance équivaut à $P_B(A)=P(A)$. Vraie.
C : $P_A(B)=P(B)$ signifie précisément que savoir $A$ réalisé ne change pas la probabilité de $B$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $P(A)=0$, le quotient $\frac{P(A\cap B)}{P(A)}$ n'a pas de sens, donc $P_A(B)$ n'est pas défini. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$. », la proposition B : « Si $P(B)>0$, $A$ et $B$ sont indépendants si et seulement si $P_B(A)=P(A)$. » et la proposition C : « Si $P(A)>0$ et $P_A(B)=P(B)$, savoir que $A$ est réalisé ne change pas la probabilité de $B$. ».`,
    r`**Étape 1 — Utiliser la définition de $P_B(A)$.**
Comme $P(B)=0,4>0$, on a $P_B(A)=\frac{P(A\cap B)}{P(B)}$, donc $P(A\cap B)=P(B)\times P_B(A)$.

**Étape 2 — Calculer.**
On obtient
$$P(A\cap B)=0,4\times 0,5=0,2.$$

**Étape 3 — Vérifier la cohérence.**
Le résultat $0,2$ est inférieur à $P(B)=0,4$, ce qui est cohérent avec $A\cap B\subset B$. De plus, comme $P_B(A)=0,5\ne 0,4=P(A)$, les événements $A$ et $B$ ne sont pas indépendants.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.2}$.`,
    r`**Étape 1 — Calculer $P_B(A)$.**
Comme $P(B)=0,6>0$,
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0,18}{0,6}=0,3.$$

**Étape 2 — Utiliser l'hypothèse $P_B(A)=P(A)$.**
L'énoncé indique que $P_B(A)=P(A)$. On en déduit donc $P(A)=0,3$.

**Étape 3 — Vérifier.**
Avec $P(A)=0,3$ et $P(B)=0,6$, on a $P(A)\times P(B)=0,18=P(A\cap B)$ : les événements sont bien indépendants, ce qui est cohérent avec $P_B(A)=P(A)$.

> **Conclusion.** On a $P(A)=\boxed{0.3}$.`,
    r`**Étape 1 — Utiliser la définition de l'indépendance.**
L'hypothèse $P(A\cap B)=P(A)P(B)$ signifie que $A$ et $B$ sont indépendants.

**Étape 2 — Diviser par $P(A)$.**
Comme $P(A)>0$, on peut diviser les deux membres de $P(A\cap B)=P(A)P(B)$ par $P(A)$ :
$$\frac{P(A\cap B)}{P(A)}=P(B).$$

**Étape 3 — Reconnaître $P_A(B)$.**
Le membre de gauche est $P_A(B)$. On obtient donc $P_A(B)=P(B)$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $P(A\cap B)$.**
De $P_A(B)=\frac{P(A\cap B)}{P(A)}$, on tire $P(A\cap B)=P(A)\times P_A(B)$. Avec $P(A)=0,4$ et $P_A(B)=0,3$,
$$P(A\cap B)=0,4\times 0,3=0,12.$$

**Étape 2 — Appliquer la formule de la réunion.**
Pour tous événements $A$ et $B$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 3 — Calculer.**
On obtient
$$P(A\cup B)=0,4+0,25-0,12=0,53.$$
Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** On a $P(A\cup B)=\boxed{0.53}$.`,
    r`**Étape 1 — Interpréter la phrase.**
Dire que savoir $A$ réalisé ne change pas la probabilité de $B$ signifie que la probabilité conditionnelle de $B$ sachant $A$ est égale à la probabilité de $B$ sans condition.

**Étape 2 — Traduire en égalité.**
Lorsque $P(A)>0$, cela s'écrit $P_A(B)=P(B)$. C'est la caractérisation de l'indépendance de $A$ et $B$.

**Étape 3 — Éliminer les autres égalités.**
$P_A(B)=P(A)$ n'a pas de lien général avec l'indépendance, $P_A(B)=0$ signifie que $A$ et $B$ sont incompatibles et $P_A(B)=1$ signifie que $A\subset B$ presque sûrement. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $P_A(B)=P(B)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la caractérisation du cours : si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est la définition de la probabilité conditionnelle $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$. Vraie.
C : en échangeant les rôles, si $P(B)>0$, l'indépendance équivaut à $P_B(A)=P(A)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $P(A)=0$, le quotient $\frac{P(A\cap B)}{P(A)}$ n'est pas défini. La propriété $P_A(B)=P(B)$ n'a donc pas de sens dans ce cas, même si la définition $P(A\cap B)=P(A)P(B)$ reste valable. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)>0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$. », la proposition B : « Si $P(A)>0$, $P_A(B)=\frac{P(A\cap B)}{P(A)}$. » et la proposition C : « Si $P(B)>0$, $A$ et $B$ sont indépendants si et seulement si $P_B(A)=P(A)$. ».`,
  ],
  "1re-probabilites-conditionnelles-p5-s2": [
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants. Donc
$$P(A\cap\overline{B})=P(A)\times P(\overline{B}).$$

**Étape 2 — Calculer $P(\overline{B})$ puis le produit.**
On a $P(\overline{B})=1-P(B)=1-0,3=0,7$. Ainsi
$$P(A\cap\overline{B})=0,6\times 0,7=0,42.$$

**Étape 3 — Vérifier par une autre méthode.**
On peut aussi écrire $P(A\cap\overline{B})=P(A)-P(A\cap B)=0,6-0,6\times 0,3=0,6-0,18=0,42$. Les deux calculs concordent.

> **Conclusion.** On a $P(A\cap\overline{B})=\boxed{0.42}$.`,
    r`**Étape 1 — Écrire la démonstration du cours.**
Comme $A$ est la réunion disjointe de $A\cap B$ et de $A\cap\overline{B}$, on a $P(A\cap\overline{B})=P(A)-P(A\cap B)$.

**Étape 2 — Utiliser l'indépendance de $A$ et $B$.**
On remplace $P(A\cap B)$ par $P(A)P(B)$ :
$$P(A\cap\overline{B})=P(A)-P(A)P(B)=P(A)\bigl(1-P(B)\bigr)=P(A)P(\overline{B}).$$

**Étape 3 — Conclure.**
L'égalité $P(A\cap\overline{B})=P(A)P(\overline{B})$ caractérise l'indépendance de $A$ et $\overline{B}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer les probabilités des complémentaires.**
On a $P(\overline{A})=1-0,5=0,5$ et $P(\overline{B})=1-0,4=0,6$. D'où
$$P(\overline{A}\cap\overline{B})=0,5\times 0,6=0,3.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,2$ est $P(A\cap B)=P(A)P(B)$, $0,5$ est $P(\overline{A})$ et $0,8$ est $P(B)+P(\overline{A})$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,3$ ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. Donc $P(\overline{A}\cap B)=P(\overline{A})\times P(B)$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,8=0,2$. Ainsi
$$P(\overline{A}\cap B)=0,2\times 0,25=0,05.$$

**Étape 3 — Vérifier par la différence.**
On peut aussi écrire $P(\overline{A}\cap B)=P(B)-P(A\cap B)=0,25-0,8\times 0,25=0,25-0,2=0,05$. Le résultat est cohérent et compris entre $0$ et $1$.

> **Conclusion.** On a $P(\overline{A}\cap B)=\boxed{0.05}$.`,
    r`**Étape 1 — Identifier les paires garanties indépendantes.**
D'après la propriété de stabilité par complémentaire, si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont, ainsi que $\overline{A}$ et $B$, et $\overline{A}$ et $\overline{B}$.

**Étape 2 — Examiner la paire $A$ et $A\cap B$.**
L'événement $A\cap B$ est inclus dans $A$. En général, $P(A\cap(A\cap B))=P(A\cap B)=P(A)P(B)$, alors que $P(A)\times P(A\cap B)=P(A)\times P(A)P(B)=P(A)^2P(B)$. Ces deux valeurs ne sont égales que dans des cas particuliers.

**Étape 3 — Conclure avec un contre-exemple.**
Avec $P(A)=0,5$ et $P(B)=0,4$ indépendants, $P(A\cap B)=0,2$ et $P(A)\times P(A\cap B)=0,1\ne 0,2$. La paire $A$ et $A\cap B$ n'est donc pas nécessairement indépendante. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $A$ et $A\cap B$ ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,7=0,3$ et $P(\overline{B})=1-0,2=0,8$. D'où
$$P(\overline{A}\cap\overline{B})=0,3\times 0,8=0,24.$$

**Étape 3 — Vérifier par De Morgan.**
On peut aussi écrire $P(\overline{A}\cap\overline{B})=1-P(A\cup B)$. Or $P(A\cup B)=0,7+0,2-0,7\times 0,2=0,76$, donc le résultat est $1-0,76=0,24$. Les deux méthodes concordent.

> **Conclusion.** On a $P(\overline{A}\cap\overline{B})=\boxed{0.24}$.`,
    r`**Étape 1 — Appliquer deux fois la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. En remplaçant $B$ par $\overline{B}$ dans ce résultat, $\overline{A}$ et $\overline{B}$ sont indépendants.

**Étape 2 — Conclure sur la paire demandée.**
On a bien l'indépendance de $\overline{A}$ et $\overline{B}$, ce qui donne l'égalité $P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})$.

**Étape 3 — Vérifier sur un exemple.**
Avec $P(A)=0,4$ et $P(B)=0,3$ indépendants, $P(\overline{A}\cap\overline{B})=0,6\times 0,7=0,42$ et $1-P(A\cup B)=1-(0,4+0,3-0,12)=0,42$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'indépendance de $A$ et $\overline{B}$.**
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants. Donc $P(A\cap\overline{B})=P(A)\times P(\overline{B})$.

**Étape 2 — Calculer l'intersection.**
On a $P(\overline{B})=1-0,5=0,5$ et
$$P(A\cap\overline{B})=0,4\times 0,5=0,2.$$

**Étape 3 — Calculer la réunion.**
On utilise $P(A\cup\overline{B})=P(A)+P(\overline{B})-P(A\cap\overline{B})$, soit
$$P(A\cup\overline{B})=0,4+0,5-0,2=0,7.$$
Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** On a $P(A\cup\overline{B})=\boxed{0.7}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : $P(\overline{A})=1-P(A)=1-0,6=0,4$. Vraie.
B : $P(\overline{B})=1-P(B)=1-0,2=0,8$. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : comme $A$ et $\overline{B}$ sont indépendants, $P(A\cap\overline{B})=P(A)P(\overline{B})=0,6\times 0,8=0,48$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : comme $\overline{A}$ et $B$ sont indépendants, $P(\overline{A}\cap B)=P(\overline{A})P(B)=0,4\times 0,2=0,08$, et non $0,32$. Fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\overline{A})=0,4$ », la proposition B : « $P(\overline{B})=0,8$ » et la proposition C : « $P(A\cap\overline{B})=0,48$ ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,3=0,7$ et $P(\overline{B})=1-0,6=0,4$. Ainsi
$$P(\overline{A}\cap\overline{B})=0,7\times 0,4=0,28.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,18$ est $P(A\cap B)=P(A)P(B)$, $0,42$ est $P(A\cap\overline{B})=0,3\times 0,4$ et $0,12$ ne correspond pas au produit des complémentaires. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $0,28$ ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,9=0,1$ et $P(\overline{B})=1-0,8=0,2$. D'où
$$P(\overline{A}\cap\overline{B})=0,1\times 0,2=0,02.$$

**Étape 3 — Contrôler par De Morgan.**
On a $P(A\cup B)=0,9+0,8-0,9\times 0,8=1,7-0,72=0,98$, donc $P(\overline{A}\cap\overline{B})=1-0,98=0,02$. Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** On a $P(\overline{A}\cap\overline{B})=\boxed{0.02}$.`,
    r`**Étape 1 — Traduire l'indépendance de $\overline{A}$ et $B$.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants, donc $P(\overline{A}\cap B)=P(\overline{A})P(B)$.

**Étape 2 — Développer.**
On a $P(\overline{A})=1-P(A)$, donc
$$P(\overline{A}\cap B)=\bigl(1-P(A)\bigr)P(B)=P(B)-P(A)P(B).$$

**Étape 3 — Conclure.**
On peut aussi écrire $P(\overline{A}\cap B)=P(B)-P(A\cap B)=P(B)-P(A)P(B)$ puisque $A$ et $B$ sont indépendants. L'égalité annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser De Morgan.**
Les événements $\overline{A}\cup\overline{B}$ et $A\cap B$ sont complémentaires. Donc
$$P(\overline{A}\cup\overline{B})=1-P(A\cap B).$$

**Étape 2 — Calculer $P(A\cap B)$.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,2\times 0,5=0,1$.

**Étape 3 — Calculer la probabilité demandée.**
On obtient $P(\overline{A}\cup\overline{B})=1-0,1=0,9$. Les autres valeurs ne correspondent ni à $1-P(A\cap B)$ ni aux probabilités des complémentaires. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0,9$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants, donc $P(A\cap\overline{B})=P(A)P(\overline{B})$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : par stabilité, $\overline{A}$ et $B$ sont indépendants, donc $P(\overline{A}\cap B)=P(\overline{A})P(B)$. Vraie.
C : en appliquant deux fois la stabilité, $\overline{A}$ et $\overline{B}$ sont indépendants, donc $P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $P(A)=0,5$ et $P(B)=0,4$ indépendants, $P(\overline{A}\cap\overline{B})=0,5\times 0,6=0,3$, tandis que $P(A)P(B)=0,2$. En général $P(\overline{A}\cap\overline{B})=(1-P(A))(1-P(B))$, qui n'est pas égal à $P(A)P(B)$. Fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap\overline{B})=P(A)P(\overline{B})$ », la proposition B : « $P(\overline{A}\cap B)=P(\overline{A})P(B)$ » et la proposition C : « $P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})$ ».`,
    r`**Étape 1 — Utiliser la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,4=0,6$ et $P(\overline{B})=1-0,3=0,7$. D'où
$$P(\overline{A}\cap\overline{B})=0,6\times 0,7=0,42.$$

**Étape 3 — Vérifier par De Morgan.**
On peut aussi écrire $P(\overline{A}\cap\overline{B})=1-P(A\cup B)$. Or $P(A\cup B)=0,4+0,3-0,12=0,58$, donc on retrouve $1-0,58=0,42$. Le résultat est compris entre $0$ et $1$.

> **Conclusion.** On a $P(\overline{A}\cap\overline{B})=\boxed{0.42}$.`,
    r`**Étape 1 — Utiliser l'indépendance de $\overline{A}$ et $B$.**
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. Donc $P(\overline{A}\cap B)=P(\overline{A})\times P(B)$.

**Étape 2 — Calculer.**
On a $P(\overline{A})=1-0,65=0,35$. Ainsi
$$P(\overline{A}\cap B)=0,35\times 0,4=0,14.$$

**Étape 3 — Vérifier par la différence.**
On peut aussi écrire $P(\overline{A}\cap B)=P(B)-P(A\cap B)=0,4-0,65\times 0,4=0,4-0,26=0,14$. Le résultat est cohérent et compris entre $0$ et $1$.

> **Conclusion.** On a $P(\overline{A}\cap B)=\boxed{0.14}$.`,
    r`**Étape 1 — Raisonner par contraposée.**
La propriété de stabilité par complémentaire dit que si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.

**Étape 2 — Utiliser l'équivalence.**
Cette propriété s'applique aussi aux événements $\overline{A}$ et $\overline{B}$ : s'ils sont indépendants, alors leurs complémentaires $A$ et $B$ sont indépendants. L'indépendance de $A$ et $B$ équivaut donc à celle de $\overline{A}$ et $\overline{B}$.

**Étape 3 — Conclure par contraposée.**
Si $\overline{A}$ et $\overline{B}$ étaient indépendants, alors $A$ et $B$ le seraient aussi, ce qui contredit l'hypothèse. Donc $\overline{A}$ et $\overline{B}$ ne sont pas indépendants. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser De Morgan.**
Les événements $\overline{A}\cup\overline{B}$ et $A\cap B$ sont complémentaires. Donc
$$P(\overline{A}\cup\overline{B})=1-P(A\cap B).$$

**Étape 2 — Calculer $P(A\cap B)$.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)=0,3\times 0,8=0,24$.

**Étape 3 — Calculer la probabilité demandée.**
On obtient
$$P(\overline{A}\cup\overline{B})=1-0,24=0,76.$$
Le résultat est compris entre $0$ et $1$, ce qui est cohérent pour une probabilité.

> **Conclusion.** On a $P(\overline{A}\cup\overline{B})=\boxed{0.76}$.`,
    r`**Étape 1 — Appliquer la stabilité par complémentaire.**
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants, $\overline{A}$ et $B$ sont indépendants, et $\overline{A}$ et $\overline{B}$ sont indépendants.

**Étape 2 — Évaluer les propositions.**
La proposition A est donc vraie. Les propositions B et C affirment le contraire et sont fausses. La proposition D contredit également la propriété, puisque $\overline{A}$ et $\overline{B}$ sont indépendants.

**Étape 3 — Conclure.**
Une seule affirmation est vraie : l'indépendance de $\overline{A}$ et $\overline{B}$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\overline{A}$ et $\overline{B}$ sont indépendants. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A$ et $B$ sont indépendants, la stabilité par complémentaire donne l'indépendance de $A$ et $\overline{B}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : en appliquant deux fois la stabilité, $\overline{A}$ et $\overline{B}$ sont indépendants. Vraie.
C : on écrit $A$ comme réunion disjointe de $A\cap B$ et de $A\cap\overline{B}$, d'où $P(A\cap\overline{B})=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)P(\overline{B})$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $\overline{A}$ et $\overline{B}$ sont indépendants, la propriété appliquée à ces deux événements donne l'indépendance de leurs complémentaires $A$ et $B$. L'affirmation est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. » et la proposition C : « On démontre $P(A\cap\overline{B})=P(A)P(\overline{B})$ en écrivant $P(A\cap\overline{B})=P(A)-P(A\cap B)$. ».`,
  ],
  "1re-probabilites-conditionnelles-p5-s3": [
    r`**Étape 1 — Écrire le produit à calculer.**
On cherche $P(C)\times P(R)$ avec $P(C)=\frac14$ et $P(R)=\frac12$.

**Étape 2 — Calculer.**
On obtient
$$P(C)\times P(R)=\frac14\times\frac12=\frac18=0,125.$$

**Étape 3 — Interpréter.**
Sur les $52$ cartes du jeu, cela correspondrait à $52\times\frac18=6,5$ cartes, ce qui n'est pas un nombre entier : le produit n'est donc pas la probabilité d'un événement de ce tirage. C'est précisément ce produit que l'on compare à $P(C\cap R)$ pour tester l'indépendance.

> **Conclusion.** On a $P(C)\times P(R)=\boxed{0.125}$.`,
    r`**Étape 1 — Calculer $P(C\cap R)$.**
Un cœur est toujours rouge : l'événement $C\cap R$ est donc l'événement « la carte est un cœur ». Ainsi $P(C\cap R)=P(C)=\frac14$.

**Étape 2 — Calculer le produit $P(C)P(R)$.**
On a $P(C)\times P(R)=\frac14\times\frac12=\frac18$.

**Étape 3 — Comparer et conclure.**
Comme $\frac14\ne\frac18$, on a $P(C\cap R)\ne P(C)P(R)$. Les événements $C$ et $R$ ne sont pas indépendants : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dénombrer les cartes concernées.**
Les cartes qui sont à la fois un cœur et rouges sont les $13$ cœurs du jeu. Donc $P(C\cap R)=\frac{13}{52}$.

**Étape 2 — Simplifier.**
On obtient
$$P(C\cap R)=\frac{13}{52}=\frac14.$$

**Étape 3 — Éliminer les autres propositions.**
La valeur $\frac18$ est le produit $P(C)P(R)$, $\frac12$ est $P(R)$ et $\frac{1}{26}$ correspondrait à $2$ cartes seulement. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac14$ ».`,
    r`**Étape 1 — Identifier l'événement $C\cap R$.**
Un cœur est une carte rouge, donc $C\cap R=C$. L'événement $C\cap R$ est simplement « la carte est un cœur ».

**Étape 2 — Calculer sa probabilité.**
Il y a $13$ cœurs dans un jeu de $52$ cartes, donc
$$P(C\cap R)=P(C)=\frac{13}{52}=\frac14=0,25.$$

**Étape 3 — Interpréter.**
Le résultat est cohérent avec $C\subset R$, qui entraîne $P(C\cap R)\le P(R)=\frac12$. Il diffère du produit $P(C)P(R)=\frac18$.

> **Conclusion.** On a $P(C\cap R)=\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler le critère d'indépendance.**
Deux événements $C$ et $R$ sont indépendants si et seulement si $P(C\cap R)=P(C)P(R)$.

**Étape 2 — Interpréter l'inégalité.**
L'énoncé donne $P(C\cap R)\ne P(C)P(R)$. L'égalité caractéristique de l'indépendance n'est donc pas vérifiée : les événements $C$ et $R$ ne sont pas indépendants.

**Étape 3 — Éliminer les autres propositions.**
Dans le jeu de $52$ cartes, $P(C\cap R)=\frac14\ne 0$, donc $C$ et $R$ ne sont pas incompatibles. Les propositions A et D sont fausses. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $C$ et $R$ ne sont pas indépendants. ».`,
    r`**Étape 1 — Écrire la formule de la probabilité conditionnelle.**
Comme $P(R)=\frac12>0$,
$$P_R(C)=\frac{P(C\cap R)}{P(R)}.$$

**Étape 2 — Remplacer par les valeurs.**
L'événement $C\cap R$ est l'événement « la carte est un cœur », donc $P(C\cap R)=\frac14$. Ainsi
$$P_R(C)=\frac{\frac14}{\frac12}=\frac14\times 2=\frac12=0,5.$$

**Étape 3 — Interpréter.**
Parmi les $26$ cartes rouges, $13$ sont des cœurs : la proportion est bien $\frac{13}{26}=\frac12$. La probabilité d'être un cœur passe de $\frac14$ à $\frac12$ lorsque l'on sait que la carte est rouge.

> **Conclusion.** On a $P_R(C)=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $P(C\cap R)$.**
Comme $C\subset R$, on a $C\cap R=C$, donc $P(C\cap R)=P(C)=\frac14$.

**Étape 2 — Calculer le produit des probabilités.**
On a $P(C)\times P(R)=\frac14\times\frac12=\frac18$.

**Étape 3 — Comparer.**
On obtient $\frac14\ne\frac18$, soit $P(C\cap R)\ne P(C)P(R)$. La première valeur vaut $0,25$ et la seconde $0,125$ : elles ne sont pas égales. L'égalité d'indépendance n'est pas vérifiée, l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $P(C\cap R)$.**
Un cœur est rouge, donc $C\cap R=C$ et $P(C\cap R)=P(C)=\frac14$.

**Étape 2 — Appliquer la formule de la réunion.**
Pour tous événements $C$ et $R$,
$$P(C\cup R)=P(C)+P(R)-P(C\cap R).$$
On remplace : $P(C\cup R)=\frac14+\frac12-\frac14$.

**Étape 3 — Calculer.**
On obtient $P(C\cup R)=\frac12=0,5$. C'est cohérent car $C\subset R$, donc $C\cup R=R$ et $P(C\cup R)=P(R)=\frac12$.

> **Conclusion.** On a $P(C\cup R)=\boxed{0.5}$.`,
    r`**Étape 1 — Étudier la paire A.**
A : $C$ et $R$. On a $P(C\cap R)=\frac14$ et $P(C)P(R)=\frac18$. Comme les deux valeurs diffèrent, $C$ et $R$ sont dépendants. Vraie.

**Étape 2 — Étudier les paires B et D.**
B : $C$ et $N$ sont incompatibles car un cœur est rouge. Donc $P(C\cap N)=0$, alors que $P(C)P(N)=\frac14\times\frac12=\frac18\ne 0$. Dépendants. Vraie.
D : $D\subset R$, donc $P(R\cap D)=\frac14$ et $P(R)P(D)=\frac12\times\frac14=\frac18$. Dépendants. Vraie.

**Étape 3 — Étudier la paire C.**
C : $P(H)=\frac14$, $P(F)=\frac{12}{52}=\frac{3}{13}$ et $P(H\cap F)=\frac{3}{52}$ (les trois figures de cœur). Or $\frac14\times\frac{3}{13}=\frac{3}{52}=P(H\cap F)$ : $H$ et $F$ sont indépendants. Fausse. Les paires dépendantes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C$ et $R$ », la proposition B : « $C$ et $N$ » et la proposition D : « $R$ et $D$ ».`,
    r`**Étape 1 — Calculer la probabilité conditionnelle.**
Comme $P(R)=\frac12>0$, $P_R(C)=\frac{P(C\cap R)}{P(R)}$. Or $C\cap R=C$, donc $P(C\cap R)=\frac14$. Ainsi $P_R(C)=\frac{1/4}{1/2}=\frac12$.

**Étape 2 — Comparer à $P(C)$.**
On a $P(C)=\frac14$. Donc
$$P_R(C)=\frac12=2\times\frac14=2P(C).$$
Savoir que la carte est rouge double la probabilité qu'elle soit un cœur.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car $P_R(C)\ne P(C)$. La proposition C inverse le rapport et la proposition D est fausse car $P_R(C)\ne 0$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $P_R(C)=2P(C)$, donc savoir que la carte est rouge double la probabilité qu'elle soit un cœur. ».`,
    r`**Étape 1 — Exprimer $R\cap\overline{C}$.**
L'événement $R$ est la réunion disjointe de $R\cap C$ et de $R\cap\overline{C}$. Donc
$$P(R\cap\overline{C})=P(R)-P(R\cap C).$$

**Étape 2 — Calculer $P(R\cap C)$.**
Comme $C\subset R$, on a $R\cap C=C$, donc $P(R\cap C)=P(C)=\frac14$.

**Étape 3 — Calculer.**
On obtient
$$P(R\cap\overline{C})=\frac12-\frac14=\frac14=0,25.$$
On peut le vérifier directement : les cartes rouges qui ne sont pas des cœurs sont les $13$ carreaux, soit $\frac{13}{52}=\frac14$.

> **Conclusion.** On a $P(R\cap\overline{C})=\boxed{0.25}$.`,
    r`**Étape 1 — Calculer $P_R(C)$.**
Comme $P(R)=\frac12>0$ et $C\cap R=C$,
$$P_R(C)=\frac{P(C\cap R)}{P(R)}=\frac{\frac14}{\frac12}=\frac12.$$

**Étape 2 — Calculer $2P(C)$.**
On a $P(C)=\frac14$, donc $2P(C)=2\times\frac14=\frac12$.

**Étape 3 — Conclure.**
On a bien $P_R(C)=\frac12=2P(C)$. Savoir que la carte est rouge double la probabilité qu'elle soit un cœur : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule de $P_C(R)$.**
Comme $P(C)=\frac14>0$,
$$P_C(R)=\frac{P(C\cap R)}{P(C)}.$$

**Étape 2 — Remplacer par les valeurs.**
Un cœur est toujours rouge, donc $C\cap R=C$ et $P(C\cap R)=P(C)=\frac14$. Ainsi
$$P_C(R)=\frac{\frac14}{\frac14}=1.$$

**Étape 3 — Interpréter.**
Sachant que la carte est un cœur, il est certain qu'elle est rouge : aucune carte cœur n'est noire. C'est cohérent avec $C\subset R$.

> **Conclusion.** On a $P_C(R)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$C\cap R=C$ car tout cœur est rouge, donc $P(C\cap R)=P(C)=\frac14$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $P(C)P(R)=\frac14\times\frac12=\frac18$. Vraie.
C : comme $\frac14\ne\frac18$, on a $P(C\cap R)\ne P(C)P(R)$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : l'égalité caractéristique de l'indépendance n'est pas vérifiée, donc $C$ et $R$ ne sont pas indépendants. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(C\cap R)=P(C)=\frac14$ », la proposition B : « $P(C)P(R)=\frac18$ » et la proposition C : « $P(C\cap R)\ne P(C)P(R)$ ».`,
    r`**Étape 1 — Tester la paire A.**
A : $C$ et $R$. On a $P(C\cap R)=\frac14$ et $P(C)P(R)=\frac18$. Inégalité, donc dépendants. Pas indépendants.

**Étape 2 — Tester les paires B et C.**
B : $C$ et $N$ sont incompatibles : $P(C\cap N)=0$, tandis que $P(C)P(N)=\frac18$. Dépendants.
C : $D\subset R$, donc $P(R\cap D)=\frac14$ et $P(R)P(D)=\frac18$. Dépendants.

**Étape 3 — Tester la paire D.**
D : $R$ et $K$. Il y a $2$ rois rouges, donc $P(R\cap K)=\frac{2}{52}=\frac{1}{26}$. Par ailleurs $P(R)P(K)=\frac12\times\frac{4}{52}=\frac12\times\frac{1}{13}=\frac{1}{26}$. Il y a égalité : $R$ et $K$ sont indépendants. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $R$ et $K$ sont indépendants. ».`,
    r`**Étape 1 — Identifier les rois rouges.**
Les rois sont au nombre de $4$ : roi de cœur, roi de carreau, roi de pique et roi de trèfle. Les rois rouges sont le roi de cœur et le roi de carreau.

**Étape 2 — Compter.**
Il y a donc $2$ cartes qui réalisent à la fois $R$ et $K$. On peut écrire
$$P(R\cap K)=\frac{2}{52}=\frac{1}{26}.$$

**Étape 3 — Vérifier la cohérence.**
Le cardinal de $R\cap K$ est bien $2$, et la probabilité obtenue est inférieure à $P(K)=\frac{4}{52}=\frac{1}{13}$ et à $P(R)=\frac12$.

> **Conclusion.** Il y a $\boxed{2}$ rois rouges.`,
    r`**Étape 1 — Calculer $P(R)$, $P(K)$ et $P(R\cap K)$.**
Dans le jeu de $52$ cartes : $P(R)=\frac{26}{52}=\frac12$, $P(K)=\frac{4}{52}=\frac{1}{13}$ et $P(R\cap K)=\frac{2}{52}=\frac{1}{26}$ (les deux rois rouges).

**Étape 2 — Calculer le produit.**
On a
$$P(R)\times P(K)=\frac12\times\frac{1}{13}=\frac{1}{26}.$$

**Étape 3 — Comparer et conclure.**
On obtient $P(R\cap K)=\frac{1}{26}=P(R)P(K)$. Les événements $R$ et $K$ sont donc indépendants : la couleur rouge ne renseigne pas sur le fait que la carte soit un roi. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les figures qui sont des cœurs.**
Dans chaque couleur, les figures sont le valet, la dame et le roi, soit $3$ figures. parmi les cœurs, il y a donc le valet de cœur, la dame de cœur et le roi de cœur.

**Étape 2 — Compter.**
Il y a $3$ cartes qui sont à la fois un cœur et une figure, donc
$$P(C\cap F)=\frac{3}{52}.$$

**Étape 3 — Interpréter.**
On peut vérifier l'indépendance : $P(C)P(F)=\frac14\times\frac{12}{52}=\frac{3}{52}=P(C\cap F)$. La couleur et le fait d'être une figure sont indépendants, contrairement à la couleur rouge et au fait d'être un cœur.

> **Conclusion.** Il y a $\boxed{3}$ figures qui sont des cœurs.`,
    r`**Étape 1 — Calculer les trois probabilités.**
Dans le jeu de $52$ cartes : $P(R)=\frac{26}{52}=\frac12$, $P(K)=\frac{4}{52}=\frac{1}{13}$ et $P(R\cap K)=\frac{2}{52}=\frac{1}{26}$ (roi de cœur et roi de carreau).

**Étape 2 — Calculer le produit.**
On a
$$P(R)\times P(K)=\frac12\times\frac{1}{13}=\frac{1}{26}.$$

**Étape 3 — Comparer et conclure.**
Comme $P(R\cap K)=\frac{1}{26}=P(R)P(K)$, les événements $R$ et $K$ sont indépendants. La proposition A affirme le contraire, la proposition C est fausse car $P(R\cap K)\ne 0$ et la proposition D donne une valeur inexacte. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $R$ et $K$ sont indépendants car $P(R\cap K)=P(R)P(K)=\frac{1}{26}$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $P(C\cap R)=\frac14$ et $P(C)P(R)=\frac18$. Comme $\frac14\ne\frac18$, l'égalité d'indépendance n'est pas vérifiée : $C$ et $R$ ne sont pas indépendants. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $P_R(C)=\frac{P(C\cap R)}{P(R)}=\frac{1/4}{1/2}=\frac12$ et $2P(C)=2\times\frac14=\frac12$. Donc $P_R(C)=2P(C)$ : la probabilité est doublée. Vraie.
C : $P(R\cap K)=\frac{2}{52}=\frac{1}{26}$ et $P(R)P(K)=\frac12\times\frac{1}{13}=\frac{1}{26}$. Égalité, donc $R$ et $K$ sont indépendants. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $C$ et $R$ sont dépendants, mais $C\cap R=C$ contient $13$ cartes et n'est pas vide. L'affirmation est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C$ et $R$ ne sont pas indépendants car $P(C\cap R)\ne P(C)P(R)$. », la proposition B : « $P_R(C)=\frac12=2P(C)$ : savoir que la carte est rouge double la probabilité qu'elle soit un cœur. » et la proposition C : « $R$ et $K$ sont indépendants car $P(R\cap K)=P(R)P(K)$. ».`,
  ],
  "1re-probabilites-conditionnelles-p5-s4": [
    r`**Étape 1 — Identifier $A\cap B$.**
Les événements $A=\{1\}$ et $B=\{2\}$ sont incompatibles : aucune issue ne peut être à la fois égale à $1$ et à $2$. Donc $A\cap B=\varnothing$.

**Étape 2 — Calculer la probabilité.**
La probabilité de l'événement impossible est nulle :
$$P(A\cap B)=P(\varnothing)=0.$$

**Étape 3 — Interpréter.**
On peut vérifier que $P(A)=\frac16$ et $P(B)=\frac16$, donc $P(A)P(B)=\frac{1}{36}\ne 0$. L'intersection est nulle mais le produit ne l'est pas : les événements sont incompatibles et non indépendants.

> **Conclusion.** On a $P(A\cap B)=\boxed{0}$.`,
    r`**Étape 1 — Traduire l'incompatibilité.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$, donc $P(A\cap B)=0$.

**Étape 2 — Calculer le produit des probabilités.**
Comme $P(A)>0$ et $P(B)>0$, leur produit est strictement positif :
$$P(A)\times P(B)>0.$$

**Étape 3 — Comparer.**
On a donc $P(A\cap B)=0\ne P(A)P(B)$. L'égalité caractéristique de l'indépendance n'est jamais vérifiée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier la compatibilité.**
Les événements $A=\{1\}$ et $B=\{2\}$ n'ont aucune issue commune : $A\cap B=\varnothing$. Ils sont donc incompatibles et $P(A\cap B)=0$.

**Étape 2 — Étudier l'indépendance.**
On a $P(A)=\frac16$ et $P(B)=\frac16$, donc
$$P(A)\times P(B)=\frac16\times\frac16=\frac{1}{36}\ne 0=P(A\cap B).$$
Les événements ne sont pas indépendants.

**Étape 3 — Choisir la proposition.**
Les événements sont incompatibles et ne sont pas indépendants. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ et $B$ sont incompatibles et ne sont pas indépendants. ».`,
    r`**Étape 1 — Déterminer $E\cap F$.**
On a $E=\{2;4;6\}$ et $F=\{3;6\}$. Les issues communes sont les nombres à la fois pairs et multiples de $3$, c'est-à-dire les multiples de $6$ : $E\cap F=\{6\}$.

**Étape 2 — Compter les issues.**
L'ensemble $E\cap F$ contient une seule issue, le nombre $6$. La probabilité correspondante est $P(E\cap F)=\frac16$.

**Étape 3 — Vérifier.**
L'issue $6$ appartient bien à $E$ et à $F$. L'événement $E\cap F$ n'est pas vide, donc $E$ et $F$ sont compatibles.

> **Conclusion.** Il y a $\boxed{1}$ issue qui réalise $E\cap F$.`,
    r`**Étape 1 — Traduire l'incompatibilité en termes d'ensemble.**
Deux événements $A$ et $B$ sont incompatibles lorsque $A\cap B=\varnothing$ : ils ne peuvent pas se réaliser simultanément.

**Étape 2 — Passer aux probabilités.**
La probabilité de l'événement impossible $\varnothing$ est nulle, donc l'incompatibilité équivaut à $P(A\cap B)=0$.

**Étape 3 — Éliminer les autres égalités.**
L'égalité $P(A\cap B)=P(A)P(B)$ caractérise l'indépendance, pas l'incompatibilité. $P(A\cup B)=0$ signifierait que $A$ et $B$ sont tous deux impossibles, et $P(A)+P(B)=0$ aussi. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $P(A\cap B)=0$ ».`,
    r`**Étape 1 — Calculer $P(E)$ et $P(F)$.**
Dans le dé équilibré, $E=\{2;4;6\}$ contient $3$ issues sur $6$, donc $P(E)=\frac36=\frac12$. De même $F=\{3;6\}$ contient $2$ issues, donc $P(F)=\frac26=\frac13$.

**Étape 2 — Multiplier.**
On obtient
$$P(E)\times P(F)=\frac12\times\frac13=\frac16\approx 0,1667.$$

**Étape 3 — Arrondir.**
La valeur exacte $\frac16$ vaut $0,16666\ldots$ L'arrondi à $10^{-4}$ est $0,1667$. On remarque que $P(E\cap F)=P(\{6\})=\frac16$ : le produit est égal à la probabilité de l'intersection.

> **Conclusion.** On a $P(E)\times P(F)\approx\boxed{0.1667}$.`,
    r`**Étape 1 — Vérifier la compatibilité.**
On a $E\cap F=\{6\}$, qui n'est pas vide : les événements $E$ et $F$ sont compatibles et $P(E\cap F)=\frac16$.

**Étape 2 — Calculer le produit.**
On a $P(E)=\frac12$ et $P(F)=\frac13$, donc
$$P(E)\times P(F)=\frac12\times\frac13=\frac16=P(E\cap F).$$

**Étape 3 — Conclure.**
L'égalité $P(E\cap F)=P(E)P(F)$ est vérifiée et l'intersection est non vide : $E$ et $F$ sont à la fois compatibles et indépendants. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'incompatibilité.**
Comme $A$ et $B$ sont incompatibles, $A\cap B=\varnothing$ et $P(A\cap B)=0$.

**Étape 2 — Appliquer la formule de la réunion.**
Pour tous événements $A$ et $B$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 3 — Calculer.**
On obtient
$$P(A\cup B)=0,3+0,5-0=0,8.$$
Le résultat est compris entre $0$ et $1$, ce qui est cohérent. On peut aussi calculer $P(A)P(B)=0,3\times 0,5=0,15\ne 0=P(A\cap B)$ : les événements sont bien incompatibles et non indépendants.

> **Conclusion.** On a $P(A\cup B)=\boxed{0.8}$.`,
    r`**Étape 1 — Vérifier la paire A.**
A : $\{1\}\cap\{2\}=\varnothing$, aucune issue commune. Donc $A$ et $B$ sont incompatibles. Vraie.

**Étape 2 — Vérifier les paires C et D.**
C : $\{1;2\}\cap\{3;4\}=\varnothing$. Incompatibles. Vraie.
D : $E=\{2;4;6\}$ est l'ensemble des faces paires et $G=\{1;3;5\}$ celui des faces impaires. Leur intersection est vide. Incompatibles. Vraie.

**Étape 3 — Vérifier la paire B.**
B : $E\cap F=\{2;4;6\}\cap\{3;6\}=\{6\}$, qui n'est pas vide. Les événements sont compatibles, donc pas incompatibles. Fausse. Les paires incompatibles sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A=\{1\}$ et $B=\{2\}$ », la proposition C : « $A=\{1;2\}$ et $B=\{3;4\}$ » et la proposition D : « $E=\{2;4;6\}$ et $G=\{1;3;5\}$ ».`,
    r`**Étape 1 — Utiliser l'incompatibilité.**
Comme $A$ et $B$ sont incompatibles, $P(A\cap B)=0$.

**Étape 2 — Calculer la réunion.**
On a
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0,4+0,6-0=1.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,24$ est le produit $P(A)P(B)$, $0,76$ ne correspond pas à la formule et $0$ serait la probabilité de l'intersection. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Utiliser l'inclusion.**
Si $P(A)=0$, alors $A$ est de probabilité nulle. Or $A\cap B\subset A$, donc $P(A\cap B)\le P(A)=0$.

**Étape 2 — Conclure sur la probabilité.**
Une probabilité étant positive ou nulle, on obtient $P(A\cap B)=0$.

**Étape 3 — Interpréter.**
On peut aussi remarquer que $P(A)P(B)=0\times 0,7=0$, donc $P(A\cap B)=P(A)P(B)$ : les événements $A$ et $B$ sont indépendants. La valeur de $P(B)$ n'intervient pas.

> **Conclusion.** On a $P(A\cap B)=\boxed{0}$.`,
    r`**Étape 1 — Utiliser l'inclusion.**
Si $P(A)=0$, alors $P(A\cap B)\le P(A)=0$, donc $P(A\cap B)=0$ pour tout événement $B$.

**Étape 2 — Comparer au produit.**
Pour tout événement $B$, on a $P(A)\times P(B)=0\times P(B)=0$. Ainsi
$$P(A\cap B)=0=P(A)\times P(B).$$

**Étape 3 — Conclure.**
L'égalité caractéristique de l'indépendance est vérifiée pour tout $B$ : $A$ est indépendant de tout événement $B$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $A\cap B$.**
Si $P(A)=1$, alors $A$ est l'événement certain. Donc $A\cap B=B$ pour tout événement $B$.

**Étape 2 — Calculer la probabilité.**
On obtient
$$P(A\cap B)=P(B)=0,4.$$

**Étape 3 — Vérifier l'indépendance.**
On a aussi $P(A)\times P(B)=1\times 0,4=0,4=P(A\cap B)$. Les événements $A$ et $B$ sont indépendants, ce qui est cohérent avec le cas particulier du cours.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A$ et $B$ sont incompatibles, $P(A\cap B)=0$. Comme $P(A)>0$ et $P(B)>0$, $P(A)P(B)>0$, donc $P(A\cap B)\ne P(A)P(B)$. Ils ne sont pas indépendants. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : si $A$ et $B$ sont indépendants avec $P(A)>0$ et $P(B)>0$, alors $P(A\cap B)=P(A)P(B)>0$, donc $A\cap B\ne\varnothing$ : ils sont compatibles. Vraie.
C : si $P(A)=0$, alors $P(A\cap B)=0=P(A)P(B)$ pour tout $B$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : prenons $P(A)=0$ et $P(B)=0,5$ avec $A\cap B=\varnothing$. Les événements sont incompatibles mais $P(A\cap B)=0=0\times 0,5=P(A)P(B)$ : ils sont indépendants. L'affirmation est donc fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors ils ne sont pas indépendants. », la proposition B : « Si $A$ et $B$ sont indépendants avec $P(A)>0$ et $P(B)>0$, alors ils sont compatibles. » et la proposition C : « Si $P(A)=0$, alors $A$ est indépendant de tout événement $B$. ».`,
    r`**Étape 1 — Calculer le produit $P(A)P(B)$.**
On a
$$P(A)\times P(B)=0,5\times 0,2=0,1.$$

**Étape 2 — Comparer à $P(A\cap B)$.**
L'énoncé donne $P(A\cap B)=0,1$. Donc $P(A\cap B)=P(A)P(B)$ : les événements $A$ et $B$ sont indépendants.

**Étape 3 — Étudier la compatibilité.**
Comme $P(A\cap B)=0,1>0$, l'intersection $A\cap B$ n'est pas vide : les événements sont compatibles. Les propositions A et C sont fausses car on peut être compatible avec $P(A\cap B)\ne 0$, et la proposition B affirme à tort la dépendance. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $A$ et $B$ sont compatibles et indépendants car $P(A\cap B)=P(A)P(B)=0,1$. ».`,
    r`**Étape 1 — Écrire la formule de la réunion.**
Pour tous événements $A$ et $B$,
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Remplacer par les valeurs.**
On a $0,7=0,3+0,4-P(A\cap B)$, soit $0,7=0,7-P(A\cap B)$.

**Étape 3 — Résoudre et interpréter.**
On obtient $P(A\cap B)=0$. Les événements $A$ et $B$ sont donc incompatibles. De plus $P(A)P(B)=0,3\times 0,4=0,12\ne 0$, donc ils ne sont pas indépendants.

> **Conclusion.** On a $P(A\cap B)=\boxed{0}$.`,
    r`**Étape 1 — Traduire l'incompatibilité.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$ et $P(A\cap B)=0$.

**Étape 2 — Calculer le produit des probabilités.**
On a $P(A)P(B)=0,4\times 0,3=0,12$.

**Étape 3 — Comparer.**
Ainsi $P(A\cap B)=0\ne 0,12=P(A)P(B)$. L'égalité d'indépendance n'est pas vérifiée : $A$ et $B$ ne sont pas indépendants. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Calculer.**
On obtient
$$P(A\cap B)=0,5\times 0,6=0,3.$$

**Étape 3 — Interpréter la compatibilité.**
Comme $P(A\cap B)=0,3>0$, l'intersection $A\cap B$ n'est pas vide : les événements $A$ et $B$ sont compatibles. C'est cohérent avec la propriété du cours : des événements indépendants de probabilités non nulles ne sont jamais incompatibles.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.3}$.`,
    r`**Étape 1 — Identifier $A\cap B$.**
Si $P(A)=1$, alors $A$ est l'événement certain. Pour tout événement $B$, on a donc $A\cap B=B$ et $P(A\cap B)=P(B)$.

**Étape 2 — Comparer au produit.**
On a $P(A)\times P(B)=1\times P(B)=P(B)$. Ainsi
$$P(A\cap B)=P(B)=P(A)\times P(B).$$
Donc $A$ est indépendant de tout événement $B$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse en général (si $B$ est de probabilité non nulle), la proposition C contredit le résultat et la proposition D est fausse car $P(A\cap B)=P(B)$ et non $1$ pour tout $B$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ est indépendant de tout événement $B$ et $P(A\cap B)=P(B)$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $P(A)=0$, alors $P(A\cap B)=0$ et $P(A)P(B)=0$ pour tout $B$. Donc $P(A\cap B)=P(A)P(B)$ : $A$ est indépendant de tout $B$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : si $P(A)=1$, alors $A\cap B=B$, donc $P(A\cap B)=P(B)=1\times P(B)=P(A)P(B)$ : $A$ est indépendant de tout $B$. Vraie.
C : si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors $P(A\cap B)=0\ne P(A)P(B)>0$. Ils ne sont pas indépendants. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : si $A$ et $B$ sont indépendants avec $P(A)=0,5$ et $P(B)=0,6$, alors $P(A\cap B)=0,3\ne 0$. L'affirmation est donc fausse en général. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)=0$, alors $A$ est indépendant de tout événement $B$. », la proposition B : « Si $P(A)=1$, alors $A$ est indépendant de tout événement $B$. » et la proposition C : « Si $A$ et $B$ sont incompatibles avec $P(A)>0$ et $P(B)>0$, alors ils ne sont pas indépendants. ».`,
  ],
  "1re-probabilites-conditionnelles-p6-s0": [
    r`**Étape 1 — Écrire la formule de Bayes.**
Pour $P(A)>0$, $P(\overline{A})>0$ et $P(B)>0$ :
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut $0{,}5 \times 0{,}4=0{,}2$. Le second terme du dénominateur vaut $0{,}5 \times 0{,}2=0{,}1$, donc $P(B)=0{,}2+0{,}1=0{,}3$. Ainsi $P_B(A)=\dfrac{0{,}2}{0{,}3}=\dfrac{2}{3}$.

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{2}$ est $P(A)$. C $\dfrac{2}{5}$ est $P_A(B)$. D $\dfrac{3}{5}$ est $P(B)$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{2}{3}$ ».`,
    r`**Étape 1 — Poser la formule de Bayes.**
On a
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Calculer chaque terme.**
Le numérateur vaut $0{,}6 \times 0{,}5=0{,}3$. Comme $P(\overline{A})=1-0{,}6=0{,}4$, le second terme vaut $0{,}4 \times 0{,}25=0{,}1$. Donc $P(B)=0{,}3+0{,}1=0{,}4$.

**Étape 3 — Diviser.**
On obtient $P_B(A)=\dfrac{0{,}3}{0{,}4}=\dfrac{3}{4}=0{,}75$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent pour une probabilité.

> **Conclusion.** On a $P_B(A)=\boxed{0.75}$.`,
    r`**Étape 1 — Rappeler la formule de Bayes.**
Pour deux événements $A$ et $B$ avec $P(A)>0$, $P(\overline{A})>0$ et $P(B)>0$ :
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Identifier les données.**
Le membre de droite utilise exactement $P(A)$, $P_A(B)$, $P(\overline{A})$ et $P_{\overline{A}}(B)$. Connaissant ces quatre nombres, on peut calculer le numérateur, le dénominateur, puis leur quotient.

**Étape 3 — Conclure.**
La formule de Bayes permet bien de passer de $P_A(B)$ à $P_B(A)$, c'est-à-dire d'inverser le conditionnement. La réponse est oui.

> **Conclusion.** La réponse est « oui » : la formule $P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}$ calcule la probabilité inverse.`,
    r`**Étape 1 — Utiliser la définition de la probabilité conditionnelle.**
Par définition, si $P(B)>0$ :
$$P_B(A)=\dfrac{P(A\cap B)}{P(B)}.$$

**Étape 2 — Remplacer les valeurs.**
On donne $P(A\cap B)=0{,}12$ et $P(B)=0{,}3$, donc
$$P_B(A)=\dfrac{0{,}12}{0{,}3}=\dfrac{12}{30}=\dfrac{2}{5}=0{,}4.$$

**Étape 3 — Éliminer les distracteurs.**
A $0{,}12$ est $P(A\cap B)$. B $0{,}3$ est $P(B)$. D $0{,}25$ est $\dfrac{1}{4}$ et ne correspond pas au quotient. Seule la proposition C donne $0{,}4$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline{A}$ forment une partition de l'univers, donc
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$

**Étape 2 — Remplacer.**
On a $P(A)=0{,}5$, $P_A(B)=0{,}6$ et $P(\overline{A})=0{,}5$, donc
$$P(B)=0{,}5 \times 0{,}6+0{,}5 \times 0{,}2=0{,}3+0{,}1=0{,}4.$$

**Étape 3 — Vérifier.**
La probabilité obtenue est bien comprise entre $0$ et $1$. Les deux contributions sont $0{,}3$ et $0{,}1$, leur somme vaut $0{,}4$. La valeur demandée est $0{,}4$.

> **Conclusion.** On a $P(B)=\boxed{0.4}$.`,
    r`**Étape 1 — Calculer le numérateur.**
La formule de Bayes donne
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$
Le numérateur vaut $0{,}4 \times 0{,}5=0{,}2$. Comme $P(\overline{A})=0{,}6$, le second terme vaut $0{,}6 \times 0{,}15=0{,}09$ et $P(B)=0{,}29$.

**Étape 2 — Former le quotient.**
On obtient $P_B(A)=\dfrac{0{,}2}{0{,}29}=\dfrac{20}{29}$.

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{15}{29}$ correspond à un numérateur erroné. C $\dfrac{4}{7}$ et D $\dfrac{5}{7}$ ne correspondent pas au calcul. Seule la proposition A donne $\dfrac{20}{29}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{20}{29}$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Calculer.**
Le numérateur vaut $0{,}4 \times 0{,}6=0{,}24$. Comme $P(\overline{A})=0{,}6$, le second terme vaut $0{,}6 \times 0{,}1=0{,}06$. Donc $P(B)=0{,}24+0{,}06=0{,}30$.

**Étape 3 — Diviser et vérifier.**
Ainsi $P_B(A)=\dfrac{0{,}24}{0{,}30}=\dfrac{24}{30}=\dfrac{4}{5}=0{,}8$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** On a $P_B(A)=\boxed{0.8}$.`,
    r`**Étape 1 — Écrire la définition.**
Si $P(B)>0$, la probabilité conditionnelle de $A$ sachant $B$ est
$$P_B(A)=\dfrac{P(A\cap B)}{P(B)}.$$

**Étape 2 — Calculer.**
Avec $P(A\cap B)=0{,}12$ et $P(B)=0{,}3$ :
$$P_B(A)=\dfrac{0{,}12}{0{,}3}=0{,}4.$$

**Étape 3 — Conclure.**
On retrouve exactement la valeur proposée dans l'énoncé. Le calcul est cohérent car $0\le 0{,}4\le 1$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0{,}12}{0{,}3}=0{,}4$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de $P_B(A)$ lorsque $P(B)>0$ : $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$. A est vraie. B est la formule de multiplication : $P(A\cap B)=P(A)P_A(B)$ lorsque $P(A)>0$. B est vraie.

**Étape 2 — Vérifier C.**
Les événements $A$ et $\overline{A}$ forment une partition, donc la formule des probabilités totales donne $P(B)=P(A\cap B)+P(\overline{A}\cap B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$. C est vraie.

**Étape 3 — Réfuter D.**
$P_B(A)$ et $P_A(B)$ sont deux probabilités conditionnelles différentes : elles n'ont ni le même numérateur ni le même dénominateur en général. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$ », la proposition B : « $P(A\cap B)=P(A)P_A(B)$ » et la proposition C : « $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$ ».`,
    r`**Étape 1 — Poser la formule de Bayes.**
On a
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Calculer les termes.**
Le numérateur vaut $0{,}25 \times 0{,}8=0{,}2$. On a $P(\overline{A})=0{,}75$, donc le second terme vaut $0{,}75 \times 0{,}4=0{,}3$. Ainsi $P(B)=0{,}2+0{,}3=0{,}5$.

**Étape 3 — Diviser.**
On obtient $P_B(A)=\dfrac{0{,}2}{0{,}5}=0{,}4$. La probabilité est bien comprise entre $0$ et $1$.

> **Conclusion.** On a $P_B(A)=\boxed{0.4}$.`,
    r`**Étape 1 — Calculer le numérateur et $P(B)$.**
La formule de Bayes donne
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$
Le numérateur vaut $0{,}6 \times 0{,}3=0{,}18$. Comme $P(\overline{A})=0{,}4$, le second terme vaut $0{,}4 \times 0{,}7=0{,}28$. Donc $P(B)=0{,}18+0{,}28=0{,}46$.

**Étape 2 — Former le quotient.**
Ainsi $P_B(A)=\dfrac{0{,}18}{0{,}46}=\dfrac{18}{46}=\dfrac{9}{23}$.

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{9}{20}$ est une simplifications erronée. B $\dfrac{10}{23}$ et C $\dfrac{7}{23}$ ne correspondent pas au calcul. Seule la proposition D donne $\dfrac{9}{23}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{9}{23}$ ».`,
    r`**Étape 1 — Écrire la formule de Bayes.**
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Remplacer les données.**
Le numérateur vaut $0{,}4 \times 0{,}35=0{,}14$. Comme $P(\overline{A})=0{,}6$, le second terme vaut $0{,}6 \times 0{,}1=0{,}06$. Donc $P(B)=0{,}14+0{,}06=0{,}20$.

**Étape 3 — Calculer le quotient.**
On obtient $P_B(A)=\dfrac{0{,}14}{0{,}20}=\dfrac{14}{20}=\dfrac{7}{10}=0{,}7$. Le résultat est cohérent.

> **Conclusion.** On a $P_B(A)=\boxed{0.7}$.`,
    r`**Étape 1 — Écrire la formule de multiplication.**
Pour $P(A)>0$, on sait que
$$P(A\cap B)=P(A)P_A(B).$$
Le membre de droite est exactement le numérateur de la formule de Bayes.

**Étape 2 — Vérifier le rôle dans Bayes.**
La formule de Bayes s'écrit
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$
Le numérateur est donc bien $P(A)P_A(B)$, qui est aussi $P(A\cap B)$.

**Étape 3 — Conclure.**
L'égalité demandée est vraie. La réponse est oui.

> **Conclusion.** La réponse est « oui » : dans la formule de Bayes, le numérateur $P(A)P_A(B)$ est égal à $P(A\cap B)$.`,
    r`**Étape 1 — Vérifier les trois premières conditions.**
A : il faut $P(A)>0$ pour définir $P_A(B)$ et pour que le numérateur soit éventuellement non nul. A est nécessaire. B : il faut $P(\overline{A})>0$ pour définir $P_{\overline{A}}(B)$. B est nécessaire. C : il faut $P(B)>0$ pour que $P_B(A)$ soit défini et que le dénominateur soit non nul. C est nécessaire.

**Étape 2 — Réfuter la quatrième condition.**
Rien n'oblige $A$ et $\overline{A}$ à avoir la même probabilité. Par exemple, avec $P(A)=0{,}4$ et $P(\overline{A})=0{,}6$, la formule de Bayes s'applique parfaitement. D n'est pas nécessaire.

**Étape 3 — Conclure.**
Les conditions utiles sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A)>0$ », la proposition B : « $P(\overline{A})>0$ » et la proposition C : « $P(B)>0$ ».`,
    r`**Étape 1 — Calculer numérateur et dénominateur.**
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$
Le numérateur vaut $0{,}25 \times 0{,}6=0{,}15$. Comme $P(\overline{A})=0{,}75$, le second terme vaut $0{,}75 \times 0{,}2=0{,}15$. Donc $P(B)=0{,}30$.

**Étape 2 — Diviser.**
On trouve $P_B(A)=\dfrac{0{,}15}{0{,}30}=0{,}5$.

**Étape 3 — Vérifier.**
Les deux contributions à $P(B)$ sont égales : $P(A\cap B)=P(\overline{A}\cap B)=0{,}15$. La probabilité inverse vaut donc $0{,}5$, ce qui est cohérent.

> **Conclusion.** On a $P_B(A)=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer le numérateur et $P(B)$.**
La formule de Bayes donne
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$
Le numérateur vaut $0{,}1 \times 0{,}9=0{,}09$. Comme $P(\overline{A})=0{,}9$, le second terme vaut $0{,}9 \times 0{,}2=0{,}18$. Donc $P(B)=0{,}09+0{,}18=0{,}27$.

**Étape 2 — Simplifier.**
Ainsi $P_B(A)=\dfrac{0{,}09}{0{,}27}=\dfrac{9}{27}=\dfrac{1}{3}$.

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{9}$ et B $\dfrac{2}{9}$ sont trop petits. D $\dfrac{2}{3}$ est le complément à $1$ de la bonne réponse. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Écrire la formule.**
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)}.$$

**Étape 2 — Remplacer.**
Le numérateur vaut $0{,}25 \times 0{,}9=0{,}225$. On a $P(\overline{A})=0{,}75$, donc le second terme vaut $0{,}75 \times 0{,}1=0{,}075$. Ainsi $P(B)=0{,}225+0{,}075=0{,}3$.

**Étape 3 — Diviser.**
On obtient $P_B(A)=\dfrac{0{,}225}{0{,}3}=0{,}75$. Le résultat est compris entre $0$ et $1$.

> **Conclusion.** On a $P_B(A)=\boxed{0.75}$.`,
    r`**Étape 1 — Comparer les deux conditionnelles.**
$P_B(A)$ est la probabilité de $A$ sachant $B$, tandis que $P_A(B)$ est la probabilité de $B$ sachant $A$. La formule de Bayes donne
$$P_B(A)=\dfrac{P(A)P_A(B)}{P(B)}.$$

**Étape 2 — Chercher un contre-exemple.**
Si $P(A)=0{,}9$, $P(B)=0{,}1$ et $P_A(B)=0{,}2$, alors $P_B(A)=\dfrac{0{,}9 \times 0{,}2}{0{,}1}=1{,}8$, ce qui est impossible : ces valeurs ne sont pas compatibles. Prenons plutôt $P(A)=0{,}2$, $P(B)=0{,}3$ et $P_A(B)=0{,}6$, alors $P_B(A)=\dfrac{0{,}12}{0{,}3}=0{,}4<0{,}6$. Mais avec $P(A)=0{,}8$, $P(B)=0{,}4$ et $P_A(B)=0{,}3$, on obtient $P_B(A)=\dfrac{0{,}24}{0{,}4}=0{,}6>0{,}3$.

**Étape 3 — Conclure.**
L'inégalité n'est donc pas toujours vraie : tout dépend des valeurs de $P(A)$ et $P(B)$. La réponse est non.

> **Conclusion.** La réponse est « non » : l'inégalité $P_B(A)<P_A(B)$ n'est pas une conséquence générale de la formule de Bayes.`,
    r`**Étape 1 — Vérifier A et B.**
A : $P_M(T)$ est la probabilité que le test soit positif sachant que la personne est malade : c'est bien la sensibilité du test. A est vraie. B : $P_T(M)$ est la probabilité que la personne soit malade sachant que le test est positif : c'est la valeur prédictive positive. B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C : $P_M(T)$ et $P_T(M)$ sont deux conditionnelles inverses ; elles sont en général différentes. C est fausse. D : d'après la formule de Bayes, $P_T(M)$ fait intervenir $P(M)$ et $P(\overline{M})$, donc la prévalence. D est vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $P_M(T)$ est la probabilité que le test soit positif sachant que la personne est malade. », la proposition B : « $P_T(M)$ est la probabilité que la personne soit malade sachant que le test est positif. » et la proposition D : « $P_T(M)$ dépend de la prévalence $P(M)$. ».`,
    r`**Étape 1 — Poser la formule de Bayes.**
On cherche $P_T(M)$ :
$$P_T(M)=\dfrac{P(M)P_M(T)}{P(M)P_M(T)+P(\overline{M})P_{\overline{M}}(T)}.$$

**Étape 2 — Calculer les termes.**
Le numérateur vaut $0{,}3 \times 0{,}6=0{,}18$. Comme $P(\overline{M})=0{,}7$, le second terme vaut $0{,}7 \times 0{,}1=0{,}07$. Donc $P(T)=0{,}18+0{,}07=0{,}25$.

**Étape 3 — Diviser.**
Ainsi $P_T(M)=\dfrac{0{,}18}{0{,}25}=\dfrac{18}{25}=0{,}72$. La probabilité est bien comprise entre $0$ et $1$.

> **Conclusion.** On a $P_T(M)=\boxed{0.72}$.`,
  ],
  "1re-probabilites-conditionnelles-p6-s1": [
    r`**Étape 1 — Calculer $P(D)$ par la formule des probabilités totales.**
Les machines forment une partition, donc
$$P(D)=0{,}4 \times 0{,}01+0{,}35 \times 0{,}02+0{,}25 \times 0{,}04=0{,}004+0{,}007+0{,}010=0{,}021.$$

**Étape 2 — Appliquer Bayes à $M_1$.**
Le numérateur est $P(M_1\cap D)=0{,}4 \times 0{,}01=0{,}004$. Ainsi
$$P_D(M_1)=\dfrac{0{,}004}{0{,}021}=\dfrac{4}{21}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{3}$ est $P_D(M_2)$ car $0{,}35 \times 0{,}02=0{,}007$ et $\dfrac{0{,}007}{0{,}021}=\dfrac{7}{21}=\dfrac{1}{3}$. C $\dfrac{10}{21}$ est $P_D(M_3)$ car $0{,}25 \times 0{,}04=0{,}010$ et $\dfrac{0{,}010}{0{,}021}=\dfrac{10}{21}$. D $\dfrac{5}{21}$ ne correspond à aucune contribution. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{4}{21}$ ».`,
    r`**Étape 1 — Utiliser la formule des probabilités totales.**
Les trois machines forment une partition, donc
$$P(D)=P(M_1)P_{M_1}(D)+P(M_2)P_{M_2}(D)+P(M_3)P_{M_3}(D).$$

**Étape 2 — Calculer chaque contribution.**
On obtient $0{,}5 \times 0{,}02=0{,}010$, $0{,}3 \times 0{,}03=0{,}009$ et $0{,}2 \times 0{,}05=0{,}010$.

**Étape 3 — Additionner.**
Ainsi $P(D)=0{,}010+0{,}009+0{,}010=0{,}029$. La probabilité est bien comprise entre $0$ et $1$.

> **Conclusion.** On a $P(D)=\boxed{0.029}$.`,
    r`**Étape 1 — Énoncer la formule de Bayes pour une partition.**
Si $A_1,\ldots,A_n$ est une partition et $P(B)>0$, alors pour chaque $k$ :
$$P_B(A_k)=\dfrac{P(A_k\cap B)}{P(B)}=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}.$$

**Étape 2 — Vérifier les hypothèses.**
La formule proposée suppose $P(A_i)>0$ pour définir $P_{A_i}(B)$, et $P(B)>0$ pour que le dénominateur soit non nul. Ces hypothèses sont celles de l'énoncé.

**Étape 3 — Conclure.**
La formule proposée est exactement celle du cours. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour une partition et $P(B)>0$, on a $P_B(A_k)=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}$.`,
    r`**Étape 1 — Calculer $P(B)$.**
Par la formule des probabilités totales :
$$P(B)=0{,}5 \times 0{,}2+0{,}3 \times 0{,}1+0{,}2 \times 0{,}1=0{,}10+0{,}03+0{,}02=0{,}15.$$

**Étape 2 — Calculer le numérateur pour $A_1$.**
On a $P(A_1\cap B)=0{,}5 \times 0{,}2=0{,}10$, donc
$$P_B(A_1)=\dfrac{0{,}10}{0{,}15}=\dfrac{10}{15}=\dfrac{2}{3}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{3}$ est le complément de la bonne réponse. B $\dfrac{2}{5}$ est $P_{A_1}(B)$. D $\dfrac{3}{4}$ ne correspond pas au calcul. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{2}{3}$ ».`,
    r`**Étape 1 — Écrire la formule des probabilités totales.**
Puisque $A_1$, $A_2$ et $A_3$ forment une partition,
$$P(B)=P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+P(A_3)P_{A_3}(B).$$

**Étape 2 — Remplacer les données.**
On a
$$P(B)=0{,}2 \times 0{,}1+0{,}3 \times 0{,}2+0{,}5 \times 0{,}4=0{,}02+0{,}06+0{,}20.$$

**Étape 3 — Additionner.**
On obtient $P(B)=0{,}28$. La probabilité est cohérente et inférieure à $1$.

> **Conclusion.** On a $P(B)=\boxed{0.28}$.`,
    r`**Étape 1 — Calculer $P(R)$.**
Par la formule des probabilités totales :
$$P(R)=0{,}5 \times 0{,}4+0{,}3 \times 0{,}2+0{,}2 \times 0{,}1=0{,}20+0{,}06+0{,}02=0{,}28.$$

**Étape 2 — Appliquer Bayes.**
Le numérateur pour $B_1$ est $P(B_1\cap R)=0{,}5 \times 0{,}4=0{,}20$, donc
$$P_R(B_1)=\dfrac{0{,}20}{0{,}28}=\dfrac{20}{28}=\dfrac{5}{7}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{2}{7}$ est $P_R(B_3)$ et B $\dfrac{1}{2}$ est $P(B_1)$. C $\dfrac{3}{4}$ ne correspond pas au calcul. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{5}{7}$ ».`,
    r`**Étape 1 — Calculer $P(B)$.** 
On a
$$P(B)=0{,}25 \times 0{,}8+0{,}5 \times 0{,}2+0{,}25 \times 0{,}4=0{,}20+0{,}10+0{,}10=0{,}40.$$

**Étape 2 — Appliquer Bayes à $A_1$.**
Le numérateur vaut $P(A_1\cap B)=0{,}25 \times 0{,}8=0{,}20$. Ainsi
$$P_B(A_1)=\dfrac{0{,}20}{0{,}40}=0{,}5.$$

**Étape 3 — Vérifier.**
La probabilité obtenue est bien comprise entre $0$ et $1$. Le résultat est cohérent avec les contributions égales des différentes causes.

> **Conclusion.** On a $P_B(A_1)=\boxed{0.5}$.`,
    r`**Étape 1 — Écrire la formule de Bayes pour une partition.**
$$P_B(A_k)=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}.$$

**Étape 2 — Comparer numérateur et dénominateur.**
Le dénominateur est la somme $\sum_{i=1}^n P(A_i)P_{A_i}(B)$. Le numérateur est $P(A_k)P_{A_k}(B)$, qui est exactement le terme d'indice $k$ de cette somme.

**Étape 3 — Conclure.**
La réponse est oui : le numérateur est le terme d'indice $k$ du dénominateur.

> **Conclusion.** La réponse est « oui » : le numérateur $P(A_k)P_{A_k}(B)$ est le terme d'indice $k$ de la somme figurant au dénominateur.`,
    r`**Étape 1 — Vérifier A et B.**
A : les événements $A_1$, $A_2$, $A_3$ forment une partition et $B$ est réparti entre eux, donc $P_B(A_1)+P_B(A_2)+P_B(A_3)=1$. A est vraie. B : la formule des probabilités totales donne $\sum_{i=1}^3 P(A_i)P_{A_i}(B)=P(B)$, qui est le dénominateur. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $P_B(A_k)$ est une probabilité, donc comprise entre $0$ et $1$. C est vraie. D : $P_B(A_k)$ et $P_{A_k}(B)$ sont deux conditionnelles inverses, en général différentes. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P_B(A_1)+P_B(A_2)+P_B(A_3)=1$ », la proposition B : « Le dénominateur de $P_B(A_k)$ vaut $P(B)$. » et la proposition C : « Pour tout $k$, $0\le P_B(A_k)\le 1$. ».`,
    r`**Étape 1 — Appliquer la formule des probabilités totales.**
Les quatre fournisseurs forment une partition :
$$P(D)=0{,}1 \times 0{,}05+0{,}2 \times 0{,}04+0{,}3 \times 0{,}02+0{,}4 \times 0{,}01.$$

**Étape 2 — Calculer chaque terme.**
On obtient $0{,}005$, $0{,}008$, $0{,}006$ et $0{,}004$.

**Étape 3 — Additionner.**
Ainsi $P(D)=0{,}005+0{,}008+0{,}006+0{,}004=0{,}023$. La valeur est bien une probabilité.

> **Conclusion.** On a $P(D)=\boxed{0.023}$.`,
    r`**Étape 1 — Calculer $P(B)$.**
On a
$$P(B)=0{,}2 \times 0{,}3+0{,}5 \times 0{,}4+0{,}3 \times 0{,}2=0{,}06+0{,}20+0{,}06=0{,}32.$$

**Étape 2 — Appliquer Bayes à $A_2$.**
Le numérateur vaut $P(A_2\cap B)=0{,}5 \times 0{,}4=0{,}20$, donc
$$P_B(A_2)=\dfrac{0{,}20}{0{,}32}=\dfrac{20}{32}=\dfrac{5}{8}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{3}{8}$ est le complément de la bonne réponse. C $\dfrac{1}{2}$ est $P(A_2)$. D $\dfrac{5}{16}$ correspond à une division par $64$ erronée. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5}{8}$ ».`,
    r`**Étape 1 — Calculer $P(B)$.**
$$P(B)=0{,}5 \times 0{,}2+0{,}25 \times 0{,}4+0{,}25 \times 0{,}8=0{,}10+0{,}10+0{,}20=0{,}40.$$

**Étape 2 — Appliquer Bayes.**
Le numérateur pour $A_1$ vaut $0{,}5 \times 0{,}2=0{,}10$, donc
$$P_B(A_1)=\dfrac{0{,}10}{0{,}40}=0{,}25.$$

**Étape 3 — Vérifier.**
La valeur obtenue est comprise entre $0$ et $1$. Le calcul est cohérent avec la contribution de $A_1$.

> **Conclusion.** On a $P_B(A_1)=\boxed{0.25}$.`,
    r`**Étape 1 — Relier le dénominateur à $P(B)$.**
Pour une partition $A_1,\ldots,A_n$, la formule des probabilités totales donne
$$P(B)=\sum_{i=1}^n P(A_i)P_{A_i}(B).$$

**Étape 2 — Identifier le dénominateur.**
La formule de Bayes s'écrit
$$P_B(A_k)=\dfrac{P(A_k)P_{A_k}(B)}{\sum_{i=1}^n P(A_i)P_{A_i}(B)}.$$
Le dénominateur est donc exactement $P(B)$, qui est strictement positif par hypothèse.

**Étape 3 — Conclure.**
L'égalité demandée est vraie. La réponse est oui.

> **Conclusion.** La réponse est « oui » : le dénominateur de la formule de Bayes vaut $P(B)=\sum_{i=1}^n P(A_i)P_{A_i}(B)$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : la formule de Bayes pour une partition suppose que les $A_i$ forment une partition de l'univers. A est nécessaire. B : il faut $P(A_i)>0$ pour que $P_{A_i}(B)$ soit défini. B est nécessaire. C : il faut $P(B)>0$ pour que $P_B(A_k)$ existe et que le dénominateur soit non nul. C est nécessaire.

**Étape 2 — Réfuter D.**
Les probabilités des causes n'ont aucune raison d'être égales. Par exemple, on peut avoir $P(A_1)=0{,}5$, $P(A_2)=0{,}3$ et $P(A_3)=0{,}2$ : la formule de Bayes s'applique quand même. D n'est pas nécessaire.

**Étape 3 — Conclure.**
Les conditions à respecter sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Les événements $A_1,\ldots,A_n$ forment une partition de l'univers. », la proposition B : « $P(A_i)>0$ pour tout $i$. » et la proposition C : « $P(B)>0$. ».`,
    r`**Étape 1 — Calculer $P(B)$.**
$$P(B)=0{,}2 \times 0{,}5+0{,}3 \times 0{,}2+0{,}3 \times 0{,}1+0{,}2 \times 0{,}05=0{,}10+0{,}06+0{,}03+0{,}01=0{,}20.$$

**Étape 2 — Appliquer Bayes à $A_1$.**
Le numérateur vaut $0{,}2 \times 0{,}5=0{,}10$, donc
$$P_B(A_1)=\dfrac{0{,}10}{0{,}20}=0{,}5.$$

**Étape 3 — Vérifier.**
Le résultat est bien une probabilité. Il est cohérent puisque la contribution de $A_1$ représente la moitié de $P(B)$.

> **Conclusion.** On a $P_B(A_1)=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $P(S)$.**
On a
$$P(S)=0{,}1 \times 0{,}9+0{,}2 \times 0{,}6+0{,}3 \times 0{,}3+0{,}4 \times 0{,}1=0{,}09+0{,}12+0{,}09+0{,}04=0{,}34.$$

**Étape 2 — Appliquer Bayes à $B_2$.**
Le numérateur vaut $P(B_2\cap S)=0{,}2 \times 0{,}6=0{,}12$, donc
$$P_S(B_2)=\dfrac{0{,}12}{0{,}34}=\dfrac{12}{34}=\dfrac{6}{17}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{3}{17}$ est la moitié de la bonne réponse. C $\dfrac{12}{17}$ est le double. D $\dfrac{8}{17}$ ne correspond pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{6}{17}$ ».`,
    r`**Étape 1 — Calculer $P(B)$.**
$$P(B)=0{,}5 \times 0{,}6+0{,}25 \times 0{,}2+0{,}25 \times 0{,}2=0{,}30+0{,}05+0{,}05=0{,}40.$$

**Étape 2 — Appliquer Bayes.**
Le numérateur pour $A_1$ vaut $0{,}5 \times 0{,}6=0{,}30$, donc
$$P_B(A_1)=\dfrac{0{,}30}{0{,}40}=0{,}75.$$

**Étape 3 — Vérifier.**
La probabilité obtenue est comprise entre $0$ et $1$. La valeur $0{,}75$ est cohérente avec la prédominance de la contribution de $A_1$.

> **Conclusion.** On a $P_B(A_1)=\boxed{0.75}$.`,
    r`**Étape 1 — Écrire la formule de Bayes.**
Pour une partition $A_1,\ldots,A_n$ et $P(B)>0$ :
$$P_B(A_k)=\dfrac{P(A_k\cap B)}{P(B)}.$$

**Étape 2 — Interpréter $P_B(A_k)$.**
La notation $P_B(A_k)$ signifie « probabilité de $A_k$ sachant $B$ ». Elle donne donc la probabilité que la cause $A_k$ soit à l'origine de l'événement observé $B$.

**Étape 3 — Conclure.**
L'interprétation proposée est correcte. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $P_B(A_k)$ est la probabilité de la cause $A_k$ sachant que l'événement $B$ est réalisé.`,
    r`**Étape 1 — Vérifier A et B.**
A : $P_B(A_k)$ se lit « probabilité de $A_k$ sachant $B$ » : c'est la probabilité postérieure de la cause $A_k$. A est vraie. B : la formule des probabilités totales donne $\sum_{i=1}^n P(A_i)P_{A_i}(B)=P(B)$, qui est le dénominateur. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : par la formule de multiplication, $P(A_k)P_{A_k}(B)=P(A_k\cap B)$. C est vraie. D : les événements $A_i$ forment une partition, ils ne sont pas indépendants en général ; l'indépendance n'est pas requise par la formule de Bayes. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P_B(A_k)$ est la probabilité de la cause $A_k$ sachant $B$. », la proposition B : « Le dénominateur de la formule de Bayes est $P(B)$. » et la proposition C : « Le numérateur $P(A_k)P_{A_k}(B)$ est égal à $P(A_k\cap B)$. ».`,
    r`**Étape 1 — Calculer $P(B)$.**
$$P(B)=0{,}4 \times 0{,}1+0{,}2 \times 0{,}2+0{,}4 \times 0{,}8=0{,}04+0{,}04+0{,}32=0{,}40.$$

**Étape 2 — Appliquer Bayes à $A_3$.**
Le numérateur vaut $P(A_3\cap B)=0{,}4 \times 0{,}8=0{,}32$, donc
$$P_B(A_3)=\dfrac{0{,}32}{0{,}40}=0{,}8.$$

**Étape 3 — Vérifier.**
La probabilité obtenue est bien dans $[0;1]$. Elle est cohérente avec le fait que $A_3$ fournit l'essentiel de $P(B)$.

> **Conclusion.** On a $P_B(A_3)=\boxed{0.8}$.`,
  ],
  "1re-probabilites-conditionnelles-p6-s2": [
    r`**Étape 1 — Lire l'arbre renversé.**
Dans un arbre renversé, le premier niveau est $D$ ou $\overline{D}$, et les branches issues de $D$ portent les probabilités conditionnelles $P_D(M_k)$.

**Étape 2 — Identifier la branche.**
La branche allant de $D$ vers $M_1$ porte $\dfrac{10}{29}$. Par définition, cette étiquette est
$$P_D(M_1)=\dfrac{10}{29}.$$

**Étape 3 — Éliminer les distracteurs.**
A $0{,}02$ est $P_{M_1}(D)$, la probabilité dans l'autre sens. C $\dfrac{29}{10}$ est supérieur à $1$, donc impossible pour une probabilité. D $0{,}5$ est $P(M_1)$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{10}{29}$ ».`,
    r`**Étape 1 — Repérer le niveau de l'arbre.**
Les branches issues de $D$ portent les probabilités conditionnelles $P_D(M_k)$. Ici, la branche de $D$ vers $M_2$ porte $0{,}7$.

**Étape 2 — Conclure.**
On lit donc directement
$$P_D(M_2)=0{,}7.$$

**Étape 3 — Vérifier.**
On peut contrôler la somme des branches issues de $D$ : $0{,}3+0{,}7=1$, ce qui est cohérent avec une distribution conditionnelle sachant $D$.

> **Conclusion.** On a $P_D(M_2)=\boxed{0.7}$.`,
    r`**Étape 1 — Rappeler la construction de l'arbre renversé.**
L'arbre renversé part du constat $D$ (ou $\overline{D}$) et remonte vers les causes $M_k$. Ses branches issues de $D$ portent les probabilités $P_D(M_k)$.

**Étape 2 — Justifier.**
Par définition, $P_D(M_k)$ est la probabilité de la cause $M_k$ sachant que $D$ est réalisé. C'est exactement ce que l'on veut lire sur la branche qui va de $D$ vers $M_k$.

**Étape 3 — Conclure.**
La réponse est oui : les branches partant de $D$ portent bien les probabilités $P_D(M_k)$.

> **Conclusion.** La réponse est « oui » : sur un arbre renversé, les branches issues de $D$ portent les probabilités $P_D(M_k)$.`,
    r`**Étape 1 — Utiliser la formule de multiplication.**
Le long de la branche allant de $D$ à $A$, on multiplie les probabilités :
$$P(D\cap A)=P(D) \times P_D(A).$$

**Étape 2 — Calculer.**
Avec $P(D)=0{,}08$ et $P_D(A)=0{,}25$ :
$$P(A\cap D)=0{,}08 \times 0{,}25=0{,}02.$$

**Étape 3 — Éliminer les distracteurs.**
A $0{,}04$ est le double du bon résultat. B $0{,}5$ est la somme $0{,}08+0{,}25+0{,}17$ sans rapport. D $0{,}48$ est $P(D)P_D(\overline{A})$ car $0{,}08 \times 0{,}75=0{,}06$ et non $0{,}48$ ; cette valeur ne correspond pas au calcul. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}02$ ».`,
    r`**Étape 1 — Lire la branche demandée.**
Dans l'arbre renversé, les branches issues de $D$ portent les probabilités $P_D(A)$ et $P_D(\overline{A})$.

**Étape 2 — Identifier la valeur.**
La branche de $D$ vers $\overline{A}$ porte $0{,}8$, donc
$$P_D(\overline{A})=0{,}8.$$

**Étape 3 — Vérifier.**
On a bien $P_D(A)+P_D(\overline{A})=0{,}2+0{,}8=1$. Cette somme égale à $1$ est normale : sachant $D$, les deux issues $A$ et $\overline{A}$ sont les seules possibles et incompatibles. La valeur lue sur la branche est donc bien la probabilité cherchée.

> **Conclusion.** On a $P_D(\overline{A})=\boxed{0.8}$.`,
    r`**Étape 1 — Lire les deux branches.**
Sur l'arbre renversé, les branches issues de $D$ portent $P_D(M_1)=\dfrac{10}{29}$ et $P_D(M_2)=\dfrac{9}{29}$.

**Étape 2 — Additionner.**
On obtient
$$P_D(M_1)+P_D(M_2)=\dfrac{10}{29}+\dfrac{9}{29}=\dfrac{19}{29}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{9}{29}$ est seulement $P_D(M_2)$. B $\dfrac{10}{29}$ est seulement $P_D(M_1)$. C $1$ est la somme des trois branches, car $P_D(M_3)=\dfrac{10}{29}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{19}{29}$ ».`,
    r`**Étape 1 — Écrire le produit le long de la branche.**
Sur l'arbre renversé, la branche $B$ puis $A$ donne
$$P(B\cap A)=P(B) \times P_B(A).$$

**Étape 2 — Calculer.**
Ici $P(B)=0{,}04$ et $P_B(A)=0{,}35$, donc
$$P(A\cap B)=0{,}04 \times 0{,}35=0{,}014.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. On peut aussi calculer l'autre issue : $P(B)P_B(\overline{A})=0{,}04 \times 0{,}65=0{,}026$, et $0{,}014+0{,}026=0{,}04=P(B)$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.014}$.`,
    r`**Étape 1 — Se placer sur l'arbre renversé.**
L'arbre renversé commence par $D$ et $\overline{D}$, puis chaque branche issue de $D$ mène à une cause $M_k$.

**Étape 2 — Lire l'étiquette.**
La branche qui relie $D$ à $M_1$ porte par construction la probabilité conditionnelle $P_D(M_1)$. Il n'y a pas de calcul supplémentaire à faire pour la lire.

**Étape 3 — Conclure.**
La réponse est oui : on peut lire $P_D(M_1)$ directement sur cette branche.

> **Conclusion.** La réponse est « oui » : dans un arbre renversé, la branche allant de $D$ vers $M_1$ porte directement $P_D(M_1)$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour un événement $B$ et son contraire, l'arbre renversé commence par les branches $B$ et $\overline{B}$. A est vraie. B : les branches issues de $B$ vont vers les causes $A_k$ et portent $P_B(A_k)$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : le long du chemin $B$ puis $A_k$, on multiplie : $P(B)P_B(A_k)=P(B\cap A_k)=P(A_k\cap B)$. C est vraie. D : dans l'arbre initial, la branche $A_k$ vers $B$ porte $P_{A_k}(B)$ ; dans l'arbre renversé, la branche $B$ vers $A_k$ porte $P_B(A_k)$, qui est en général différent. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Le premier niveau comporte les branches $B$ et $\overline{B}$. », la proposition B : « Les branches allant de $B$ vers $A_k$ portent $P_B(A_k)$. » et la proposition C : « Le produit $P(B)P_B(A_k)$ vaut $P(A_k\cap B)$. ».`,
    r`**Étape 1 — Multiplier le long de la branche.**
Sur l'arbre renversé, la branche allant de $D$ vers $M_1$ a pour probabilité $P_D(M_1)$. Ainsi
$$P(M_1\cap D)=P(D) \times P_D(M_1).$$

**Étape 2 — Calculer.**
Avec $P(D)=0{,}06$ et $P_D(M_1)=0{,}4$ :
$$P(M_1\cap D)=0{,}06 \times 0{,}4=0{,}024.$$

**Étape 3 — Vérifier.**
On peut calculer de même $P(M_2\cap D)=0{,}06 \times 0{,}6=0{,}036$, et $0{,}024+0{,}036=0{,}06=P(D)$. Le résultat est cohérent.

> **Conclusion.** On a $P(M_1\cap D)=\boxed{0.024}$.`,
    r`**Étape 1 — Utiliser le produit le long de la branche.**
Sur l'arbre renversé :
$$P(M_1\cap D)=P(D) \times P_D(M_1).$$

**Étape 2 — Remplacer les valeurs.**
Ici $P(D)=0{,}025$ et $P_D(M_1)=0{,}2$, donc
$$P(M_1\cap D)=0{,}025 \times 0{,}2=0{,}005.$$

**Étape 3 — Éliminer les distracteurs.**
B $0{,}025$ est $P(D)$. C $0{,}2$ est $P_D(M_1)$. D $0{,}25$ est $P_D(M_2)$ multiplié par $P(D)$ de façon erronée ou une valeur sans rapport. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}005$ ».`,
    r`**Étape 1 — Écrire le produit.**
Le chemin allant de $B$ vers $A_1$ sur l'arbre renversé donne
$$P(A_1\cap B)=P(B) \times P_B(A_1).$$

**Étape 2 — Calculer.**
Avec $P(B)=0{,}12$ et $P_B(A_1)=0{,}25$ :
$$P(A_1\cap B)=0{,}12 \times 0{,}25=0{,}03.$$

**Étape 3 — Vérifier.**
On a aussi $P(A_2\cap B)=0{,}12 \times 0{,}75=0{,}09$, et $0{,}03+0{,}09=0{,}12=P(B)$. Le calcul est cohérent.

> **Conclusion.** On a $P(A_1\cap B)=\boxed{0.03}$.`,
    r`**Étape 1 — Distinguer les deux conditionnelles.**
$P_{M_1}(D)$ est la probabilité de $D$ sachant $M_1$ : elle se lit sur l'arbre initial. $P_D(M_1)$ est la probabilité de $M_1$ sachant $D$ : elle se lit sur l'arbre renversé.

**Étape 2 — Comparer avec la formule de Bayes.**
La formule de Bayes donne
$$P_D(M_1)=\dfrac{P(M_1)P_{M_1}(D)}{P(D)}.$$
Le facteur $\dfrac{P(M_1)}{P(D)}$ n'est pas égal à $1$ en général, donc les deux conditionnelles sont différentes.

**Étape 3 — Conclure.**
Les nombres $P_{M_1}(D)$ et $P_D(M_1)$ ne sont pas toujours égaux. La réponse est non.

> **Conclusion.** La réponse est « non » : $P_{M_1}(D)$ et $P_D(M_1)$ sont deux probabilités conditionnelles inverses, en général différentes.`,
    r`**Étape 1 — Vérifier A et B.**
A : l'arbre renversé commence par le constat $D$ ou son contraire $\overline{D}$, donc le premier niveau utilise $P(D)$ et $P(\overline{D})$. A est vraie. B : les branches du second niveau portent $P_D(M_k)$ et se calculent par la formule de Bayes. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : les données de départ sont les probabilités initiales $P(M_k)$ et $P_{M_k}(D)$, que l'on combine par la formule des probabilités totales et Bayes. C est vraie. D : on ne peut pas simplement échanger les étiquettes en gardant les mêmes probabilités, car $P_D(M_k)\ne P_{M_k}(D)$ en général. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Le premier niveau du nouvel arbre utilise $P(D)$ et $P(\overline{D})$. », la proposition B : « Les probabilités $P_D(M_k)$ se calculent par la formule de Bayes. » et la proposition C : « On utilise les probabilités initiales $P(M_k)$ et $P_{M_k}(D)$. ».`,
    r`**Étape 1 — Écrire le produit.**
Sur l'arbre renversé, la branche allant de $D$ vers $M_1$ donne
$$P(M_1\cap D)=P(D) \times P_D(M_1).$$

**Étape 2 — Calculer.**
Ici $P(D)=0{,}08$ et $P_D(M_1)=0{,}15$, donc
$$P(M_1\cap D)=0{,}08 \times 0{,}15=0{,}012.$$

**Étape 3 — Vérifier.**
On peut contrôler les autres contributions : $0{,}08 \times 0{,}35=0{,}028$ et $0{,}08 \times 0{,}5=0{,}04$. La somme $0{,}012+0{,}028+0{,}04=0{,}08$ redonne bien $P(D)$.

> **Conclusion.** On a $P(M_1\cap D)=\boxed{0.012}$.`,
    r`**Étape 1 — Identifier le sens de la branche.**
Sur l'arbre renversé, les branches partent de $D$ vers les causes $M_k$. La branche de $D$ vers $M_3$ porte donc $P_D(M_3)$, et non $P_{M_3}(D)$.

**Étape 2 — Calculer $P_D(M_3)$.**
La formule de Bayes donne
$$P_D(M_3)=\dfrac{P(M_3)P_{M_3}(D)}{P(D)}=\dfrac{0{,}2 \times 0{,}05}{0{,}029}=\dfrac{0{,}010}{0{,}029}=\dfrac{10}{29}.$$

**Étape 3 — Éliminer les distracteurs.**
A $P_{M_3}(D)=0{,}05$ est la branche de l'arbre initial. B $P(M_3)=0{,}2$ est la probabilité a priori. D $P(D)=0{,}029$ est la probabilité totale. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $P_D(M_3)=\dfrac{10}{29}$ ».`,
    r`**Étape 1 — Écrire le produit.**
Sur l'arbre renversé, la branche allant de $D$ vers $A_2$ donne
$$P(A_2\cap D)=P(D) \times P_D(A_2).$$

**Étape 2 — Calculer.**
Avec $P(D)=0{,}15$ et $P_D(A_2)=0{,}5$ :
$$P(A_2\cap D)=0{,}15 \times 0{,}5=0{,}075.$$

**Étape 3 — Vérifier.**
Les autres contributions sont $0{,}15 \times 0{,}2=0{,}03$ et $0{,}15 \times 0{,}3=0{,}045$. Leur somme avec $0{,}075$ vaut $0{,}03+0{,}045+0{,}075=0{,}15=P(D)$.

> **Conclusion.** On a $P(A_2\cap D)=\boxed{0.075}$.`,
    r`**Étape 1 — Rappeler ce que porte l'arbre renversé.**
Par construction, la branche allant de $D$ vers $M_1$ porte directement $P_D(M_1)$, la probabilité postérieure de la cause $M_1$ sachant $D$.

**Étape 2 — Répondre à la question.**
Si les probabilités des branches sont déjà connues, il n'est pas nécessaire de réappliquer la formule de Bayes : il suffit de lire l'étiquette de la branche $D$ vers $M_1$.

**Étape 3 — Conclure.**
La réponse est oui : la lecture directe de l'arbre renversé donne $P_D(M_1)$.

> **Conclusion.** La réponse est « oui » : lorsque l'arbre renversé est déjà construit, $P_D(M_1)$ se lit directement sur la branche allant de $D$ vers $M_1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $P_D(M_1)$ est la probabilité de $M_1$ sachant $D$, tandis que $P_{M_1}(D)$ est la probabilité de $D$ sachant $M_1$ ; ce sont deux conditionnelles inverses, en général différentes. A est vraie. B : les branches issues de $D$ correspondent aux causes possibles sachant $D$ ; leur somme vaut $1$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : le long de la branche $D$ puis $M_1$, on multiplie : $P(D)P_D(M_1)=P(M_1\cap D)$. C est vraie. D : les branches issues de $\overline{D}$ portent les probabilités $P_{\overline{D}}(M_i)$ et non $P_{M_i}(D)$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P_D(M_1)$ et $P_{M_1}(D)$ sont en général différents. », la proposition B : « La somme des probabilités des branches issues de $D$ vaut $1$. » et la proposition C : « $P(D)P_D(M_1)=P(M_1\cap D)$. ».`,
    r`**Étape 1 — Écrire le produit.**
Sur l'arbre renversé, la branche allant de $D$ vers $M_2$ donne
$$P(M_2\cap D)=P(D) \times P_D(M_2).$$

**Étape 2 — Calculer.**
Avec $P(D)=0{,}04$ et $P_D(M_2)=0{,}25$ :
$$P(M_2\cap D)=0{,}04 \times 0{,}25=0{,}01.$$

**Étape 3 — Vérifier.**
Les autres contributions valent $0{,}04 \times 0{,}1=0{,}004$ et $0{,}04 \times 0{,}65=0{,}026$. La somme $0{,}004+0{,}01+0{,}026=0{,}04$ redonne $P(D)$.

> **Conclusion.** On a $P(M_2\cap D)=\boxed{0.01}$.`,
  ],
  "1re-probabilites-conditionnelles-p7-s0": [
    r`**Étape 1 — Modéliser la répétition.**
Les trois lancers d'un dé équilibré sont identiques et indépendants. À chaque lancer, la probabilité d'obtenir un $6$ vaut $\dfrac{1}{6}$.

**Étape 2 — Multiplier.**
La probabilité d'obtenir trois $6$ est donc
$$\left(\dfrac{1}{6}\right)^3=\dfrac{1}{216}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{18}$ correspond à $\dfrac{1}{6} \times \dfrac{1}{3}$. C $\dfrac{1}{6}$ est la probabilité d'un seul $6$. D $\dfrac{1}{2}$ ne correspond pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{216}$ ».`,
    r`**Étape 1 — Identifier les probabilités.**
Pour une pièce équilibrée, $P(\text{Pile})=\dfrac{1}{2}$ et $P(\text{Face})=\dfrac{1}{2}$. Les deux lancers sont indépendants.

**Étape 2 — Multiplier.**
La probabilité d'obtenir Pile puis Face vaut
$$P(\text{Pile})\times P(\text{Face})=\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}=0{,}25.$$

**Étape 3 — Vérifier.**
L'issue Pile-Face est l'une des quatre issues équiprobables PP, PF, FP, FF : sa probabilité est bien $\dfrac{1}{4}$.

> **Conclusion.** On a $P=\boxed{0.25}$.`,
    r`**Étape 1 — Reconnaître l'indépendance.**
Les lancers successifs d'un même dé équilibré sont des expériences identiques et indépendantes : le résultat d'un lancer n'influence pas le suivant.

**Étape 2 — Calculer la probabilité conditionnelle.**
Quel que soit le résultat du premier lancer, la probabilité d'obtenir un $6$ au deuxième reste
$$P(\text{6 au deuxième})=P_{\text{premier résultat}}(\text{6 au deuxième})=\dfrac{1}{6}.$$

**Étape 3 — Conclure.**
La probabilité ne dépend pas du premier résultat. La réponse est non.

> **Conclusion.** La réponse est « non » : au deuxième lancer, la probabilité d'obtenir un $6$ reste $\dfrac{1}{6}$, indépendamment du premier résultat.`,
    r`**Étape 1 — Reconnaître un tirage avec remise.**
L'urne contient $5$ boules dont $3$ rouges, donc $P(R)=\dfrac{3}{5}$. Comme on remet la boule après chaque tirage, la composition de l'urne reste identique : les deux tirages sont indépendants.

**Étape 2 — Multiplier.**
Ainsi
$$P(R_1\cap R_2)=P(R_1)P(R_2)=\dfrac{3}{5}\times\dfrac{3}{5}=\dfrac{9}{25}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{3}{10}$ est la probabilité de deux rouges sans remise. B $\dfrac{9}{10}$ et D $\dfrac{3}{5}$ ne correspondent pas au calcul. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{9}{25}$ ».`,
    r`**Étape 1 — Calculer la probabilité d'un nombre pair.**
Un dé équilibré possède $3$ faces paires sur $6$, donc
$$P(\text{pair})=\dfrac{3}{6}=\dfrac{1}{2}.$$

**Étape 2 — Utiliser l'indépendance.**
Les deux lancers sont indépendants, donc la probabilité d'obtenir un nombre pair aux deux lancers vaut
$$\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}=0{,}25.$$

**Étape 3 — Vérifier.**
Les issues favorables sont $2$, $4$ ou $6$ au premier lancer et $2$, $4$ ou $6$ au second, soit $9$ issues sur $36$, c'est-à-dire $\dfrac{1}{4}$.

> **Conclusion.** On a $P=\boxed{0.25}$.`,
    r`**Étape 1 — Calculer les probabilités de chaque tirage.**
L'urne contient $10$ boules dont $4$ blanches et $6$ noires. Avec remise, les probabilités restent
$$P(B)=\dfrac{4}{10}=0{,}4,\qquad P(N)=\dfrac{6}{10}=0{,}6.$$

**Étape 2 — Multiplier.**
Les tirages avec remise sont indépendants, donc
$$P(B_1\cap N_2)=0{,}4\times0{,}6=0{,}24=\dfrac{6}{25}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{3}{25}$ est $\dfrac{1}{2}$ de la bonne réponse. C $\dfrac{1}{5}$ et D $\dfrac{6}{10}$ ne correspondent pas au calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{6}{25}$ ».`,
    r`**Étape 1 — Identifier les probabilités.**
La pièce donne Pile avec la probabilité $p=0{,}7$ et Face avec la probabilité $1-p=0{,}3$. Les trois lancers sont indépendants.

**Étape 2 — Multiplier dans l'ordre demandé.**
L'issue Pile, Pile puis Face a pour probabilité
$$p \times p \times (1-p)=0{,}7\times0{,}7\times0{,}3=0{,}49\times0{,}3=0{,}147.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$ et correspond à deux succès et un échec dans cet ordre précis.

> **Conclusion.** On a $P=\boxed{0.147}$.`,
    r`**Étape 1 — Étudier le premier tirage.**
Si l'urne contient par exemple $3$ boules rouges et $2$ boules bleues, alors $P(R_1)=\dfrac{3}{5}$.

**Étape 2 — Étudier le second tirage sans remise.**
Si la première boule tirée est rouge, il reste $2$ rouges sur $4$ boules, donc $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$. Cette valeur est différente de $P(R_1)=\dfrac{3}{5}$.

**Étape 3 — Conclure.**
Après un tirage sans remise, la composition de l'urne change et la probabilité du second tirage dépend du premier. La réponse est non.

> **Conclusion.** La réponse est « non » : sans remise, $P_{R_1}(R_2)\ne P(R_1)$ en général, car la composition de l'urne est modifiée.`,
    r`**Étape 1 — Vérifier A et B.**
A : lancer $4$ fois un dé équilibré répète la même expérience de façon indépendante. A convient. B : tirer avec remise remet l'urne dans son état initial à chaque tirage, donc l'expérience est identique et indépendante. B convient.

**Étape 2 — Réfuter C et vérifier D.**
C : tirer sans remise modifie la composition de l'urne, donc les tirages ne sont pas indépendants. C ne convient pas. D : prélever dans une production très importante revient pratiquement à un tirage avec remise, donc les prélèvements sont assimilés à des répétitions indépendantes. D convient.

**Étape 3 — Conclure.**
Les situations correctes sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Lancer $4$ fois un dé équilibré. », la proposition B : « Tirer $3$ boules avec remise dans une urne. » et la proposition D : « Prélever $3$ pièces dans une production très importante, assimilable à un tirage avec remise. ».`,
    r`**Étape 1 — Écrire la formule de l'intersection.**
Si $A$ et $B$ sont indépendants, alors
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Calculer.**
Avec $P(A)=0{,}4$ et $P(B)=0{,}5$ :
$$P(A\cap B)=0{,}4\times0{,}5=0{,}2.$$

**Étape 3 — Vérifier.**
La probabilité obtenue est bien comprise entre $0$ et $1$. Le résultat est cohérent avec l'indépendance : la probabilité de l'intersection est le produit des probabilités $0{,}4$ et $0{,}5$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.2}$.`,
    r`**Étape 1 — Écrire la formule.**
L'indépendance de $A$ et $B$ donne
$$P(A\cap B)=P(A)P(B).$$

**Étape 2 — Calculer.**
On a $P(A)=0{,}3$ et $P(B)=0{,}6$, donc
$$P(A\cap B)=0{,}3\times0{,}6=0{,}18.$$

**Étape 3 — Éliminer les distracteurs.**
A $0{,}09$ est $0{,}3^2$. B $0{,}5$ est la moyenne de $0{,}3$ et $0{,}6$ ? non, $0{,}5$ ne correspond pas. C $0{,}9$ est $P(A)+P(B)$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}18$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Les trois expériences sont identiques et indépendantes. À chaque expérience, $P(A)=0{,}2$ et $P(\overline{A})=0{,}8$.

**Étape 2 — Multiplier.**
La probabilité que $A$ se produise aux trois expériences vaut
$$P(A)^3=0{,}2^3=0{,}2\times0{,}2\times0{,}2=0{,}008.$$

**Étape 3 — Vérifier.**
Le résultat est bien compris entre $0$ et $1$. On peut aussi écrire $0{,}2^3=0{,}008$ : le produit des trois probabilités, toutes égales à $0{,}2$, donne bien $0{,}008$.

> **Conclusion.** On a $P=\boxed{0.008}$.`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)=0{,}5$ et $P(B)=0{,}4$, donc
$$P(A)\times P(B)=0{,}5\times0{,}4=0{,}2.$$

**Étape 2 — Comparer avec $P(A\cap B)$.**
L'énoncé donne $P(A\cap B)=0{,}2$. On constate que
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 3 — Conclure.**
Le critère d'indépendance est vérifié. Les événements $A$ et $B$ sont indépendants. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $P(A\cap B)=0{,}2=P(A)P(B)$, donc $A$ et $B$ sont indépendants.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de l'indépendance : $P(A\cap B)=P(A)P(B)$. A est vraie. B : si $P(B)>0$, $P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{P(A)P(B)}{P(B)}=P(A)$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : de même, $P_A(B)=\dfrac{P(A\cap B)}{P(A)}=P(B)$. C est vraie. D : $P(A\cap B)=P(A)+P(B)$ est impossible en général ici, car $P(A)+P(B)$ peut dépasser $1$ et ne correspond pas à la définition de l'indépendance. D est fausse.

**Étape 3 — Conclure.**
Les égalités qui caractérisent l'indépendance sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P(A\cap B)=P(A)P(B)$ », la proposition B : « $P_B(A)=P(A)$ » et la proposition C : « $P_A(B)=P(B)$ ».`,
    r`**Étape 1 — Identifier les probabilités.**
Pour une pièce équilibrée, chaque lancer donne Pile ou Face avec la probabilité $\dfrac{1}{2}$. Les $4$ lancers sont indépendants.

**Étape 2 — Multiplier.**
L'issue Pile, Pile, Face, Pile a pour probabilité
$$\left(\dfrac{1}{2}\right)^4=\dfrac{1}{16}=0{,}0625.$$

**Étape 3 — Vérifier.**
Il y a $2^4=16$ issues équiprobables, et une seule correspond à cette suite précise. Le résultat est cohérent.

> **Conclusion.** On a $P=\boxed{0.0625}$.`,
    r`**Étape 1 — Appliquer la définition.**
Les événements $A$ et $B$ étant indépendants,
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Calculer.**
Avec $P(A)=0{,}2$ et $P(B)=0{,}8$ :
$$P(A\cap B)=0{,}2\times0{,}8=0{,}16.$$

**Étape 3 — Éliminer les distracteurs.**
B $1$ est $P(A)+P(B)$. C $0{,}8$ est $P(B)$. D $0{,}4$ ne correspond pas au produit. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}16$ ».`,
    r`**Étape 1 — Calculer les probabilités de chaque tirage.**
L'urne contient $10$ boules dont $2$ rouges et $8$ bleues. Avec remise,
$$P(R)=\dfrac{2}{10}=0{,}2,\qquad P(B)=\dfrac{8}{10}=0{,}8.$$

**Étape 2 — Multiplier dans l'ordre demandé.**
Les tirages sont indépendants, donc
$$P(R,B,B)=0{,}2\times0{,}8\times0{,}8=0{,}128.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$.

> **Conclusion.** On a $P=\boxed{0.128}$.`,
    r`**Étape 1 — Utiliser l'indépendance.**
Si $A$ et $B$ sont indépendants avec $P(B)>0$, alors
$$P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{P(A)P(B)}{P(B)}=P(A).$$

**Étape 2 — Interpréter.**
La réalisation de $B$ ne modifie pas la probabilité de $A$ : c'est le sens intuitif de l'indépendance.

**Étape 3 — Conclure.**
L'égalité $P_B(A)=P(A)$ est vraie. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $A$ et $B$ sont indépendants, alors $P_B(A)=P(A)$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de l'indépendance. A est vraie. B : si $P(A)=0$ ou $P(B)=0$, alors $P(A\cap B)=0$ et $P(A)P(B)=0$, donc l'égalité d'indépendance est vérifiée. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $P(A\cup B)=P(A)+P(B)-P(A\cap B)=P(A)+P(B)-P(A)P(B)$ lorsque $A$ et $B$ sont indépendants. C est vraie. D : si $A$ et $B$ sont indépendants et de probabilités non nulles, alors $P(A\cap B)=P(A)P(B)>0$, donc ils ne sont pas incompatibles. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. », la proposition B : « Si $P(A)=0$ ou $P(B)=0$, alors $A$ et $B$ sont indépendants. » et la proposition C : « Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$. ».`,
    r`**Étape 1 — Identifier les probabilités.**
Le succès a pour probabilité $p=0{,}3$ et l'échec a pour probabilité $1-p=0{,}7$. Les trois expériences sont indépendantes.

**Étape 2 — Multiplier dans l'ordre demandé.**
L'issue succès, échec puis succès vaut
$$0{,}3\times0{,}7\times0{,}3=0{,}21\times0{,}3=0{,}063.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité, comprise entre $0$ et $1$.

> **Conclusion.** On a $P=\boxed{0.063}$.`,
  ],
  "1re-probabilites-conditionnelles-p7-s1": [
    r`**Étape 1 — Identifier $n$, $k$ et $p$.**
On a $n=4$ répétitions, $k=2$ succès et $p=\dfrac{1}{3}$. Les échecs ont pour probabilité $1-p=\dfrac{2}{3}$.

**Étape 2 — Appliquer la formule d'une issue précise.**
L'ordre étant fixé, la probabilité vaut
$$p^k(1-p)^{n-k}=\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^2=\dfrac{1}{9}\times\dfrac{4}{9}=\dfrac{4}{81}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{8}{81}$ est le double du bon résultat. C $\dfrac{1}{9}$ est $p^2$. D $\dfrac{4}{9}$ est $(1-p)^2$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{4}{81}$ ».`,
    r`**Étape 1 — Repérer l'ordre précis.**
L'issue est $A,\overline{A},\overline{A}$ : il y a $k=1$ succès et $n-k=2$ échecs, avec $p=0{,}6$ et $1-p=0{,}4$.

**Étape 2 — Calculer.**
La probabilité d'une issue précise est
$$p^k(1-p)^{n-k}=0{,}6\times0{,}4^2=0{,}6\times0{,}16=0{,}096.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$ et correspond à un ordre unique.

> **Conclusion.** On a $P=\boxed{0.096}$.`,
    r`**Étape 1 — Écrire la formule.**
Pour une issue précise avec $k$ succès et $n-k$ échecs, les répétitions étant indépendantes, on multiplie les probabilités :
$$P=p^k(1-p)^{n-k}.$$

**Étape 2 — Justifier.**
Chaque succès apporte un facteur $p$, chaque échec un facteur $1-p$. L'ordre étant fixé, il n'y a pas de coefficient binomial à ajouter.

**Étape 3 — Conclure.**
La formule proposée est correcte. La réponse est oui.

> **Conclusion.** La réponse est « oui » : la probabilité d'une issue précise vaut $p^k(1-p)^{n-k}$.`,
    r`**Étape 1 — Repérer les succès et les échecs.**
L'issue Pile, Pile, Face comporte $k=2$ Piles et $n-k=1$ Face, avec $n=3$ et $p=\dfrac{1}{2}$.

**Étape 2 — Appliquer la formule.**
$$p^k(1-p)^{n-k}=\left(\dfrac{1}{2}\right)^2\times\dfrac{1}{2}=\dfrac{1}{8}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{3}{8}$ est la probabilité d'obtenir exactement deux Piles, en tenant compte des trois ordres possibles. C $\dfrac{1}{4}$ et D $\dfrac{1}{2}$ ne correspondent pas. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{8}$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $n=2$, $k=2$, $p=\dfrac{1}{4}$ et donc $1-p=\dfrac{3}{4}$. L'issue $A,A$ comporte deux succès.

**Étape 2 — Calculer.**
La probabilité est
$$p^k(1-p)^{n-k}=\left(\dfrac{1}{4}\right)^2=\dfrac{1}{16}=0{,}0625.$$

**Étape 3 — Vérifier.**
Le résultat est bien compris entre $0$ et $1$. Le produit $\dfrac{1}{4}\times\dfrac{1}{4}$ donne $\dfrac{1}{16}$, ce qui est bien la valeur décimale $0{,}0625$.

> **Conclusion.** On a $P=\boxed{0.0625}$.`,
    r`**Étape 1 — Identifier $n$, $k$ et $p$.**
L'issue $A,\overline{A},A,\overline{A}$ comporte $k=2$ succès et $2$ échecs, avec $p=\dfrac{2}{3}$ et $1-p=\dfrac{1}{3}$.

**Étape 2 — Appliquer la formule.**
$$p^k(1-p)^{n-k}=\left(\dfrac{2}{3}\right)^2\left(\dfrac{1}{3}\right)^2=\dfrac{4}{9}\times\dfrac{1}{9}=\dfrac{4}{81}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{8}{81}$ est le double. B $\dfrac{4}{27}$ correspond à $n=3$. D $\dfrac{16}{81}$ correspond à $(2/3)^4$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{4}{81}$ ».`,
    r`**Étape 1 — Déterminer $k$ et $n-k$.**
L'issue $A,A,\overline{A},\overline{A}$ comporte $k=2$ succès et $n-k=2$ échecs, avec $p=0{,}3$ et $1-p=0{,}7$.

**Étape 2 — Calculer.**
$$P=0{,}3^2\times0{,}7^2=0{,}09\times0{,}49=0{,}0441.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. Il correspond à un ordre unique, sans coefficient binomial. En effet, l'ordre $A,A,\overline{A},\overline{A}$ est fixé : on ne multiplie pas par $\binom42$, car on ne compte qu'une seule issue précise.

> **Conclusion.** On a $P=\boxed{0.0441}$.`,
    r`**Étape 1 — Calculer la première probabilité.**
L'issue $A,A,\overline{A}$ comporte $2$ succès et $1$ échec, donc
$$P(A,A,\overline{A})=p^2(1-p)=0{,}4^2\times0{,}6=0{,}16\times0{,}6=0{,}096.$$

**Étape 2 — Calculer la seconde.**
L'issue $\overline{A},A,A$ comporte aussi $2$ succès et $1$ échec, donc
$$P(\overline{A},A,A)=(1-p)p^2=0{,}6\times0{,}4^2=0{,}096.$$

**Étape 3 — Conclure.**
Les deux produits font intervenir les mêmes facteurs, seul l'ordre des multiplications change. Les deux probabilités sont égales. La réponse est oui.

> **Conclusion.** La réponse est « oui » : les issues $A,A,\overline{A}$ et $\overline{A},A,A$ ont la même probabilité $p^2(1-p)=0{,}096$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la probabilité d'une issue précise avec $k$ succès est $p^k(1-p)^{n-k}$. A est vraie. B : le produit $p^k(1-p)^{n-k}$ ne dépend pas de l'ordre des facteurs, donc la probabilité ne dépend pas de l'ordre. B est fausse.

**Étape 2 — Vérifier C et D.**
C : le produit comporte un facteur $p$ par succès et un facteur $1-p$ par échec, soit exactement $k$ facteurs $p$ et $n-k$ facteurs $1-p$. C est vraie. D : avec $p=0{,}5$ et $n=4$, la probabilité d'une issue précise est $\left(\dfrac{1}{2}\right)^4=\dfrac{1}{16}$ quel que soit le nombre de succès. D est vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Sa probabilité vaut $p^k(1-p)^{n-k}$. », la proposition C : « Sa probabilité est le produit de $k$ facteurs égaux à $p$ et de $n-k$ facteurs égaux à $1-p$. » et la proposition D : « Si $p=0{,}5$ et $n=4$, toute issue précise comportant $2$ succès a pour probabilité $\dfrac{1}{16}$. ».`,
    r`**Étape 1 — Identifier $k$.**
L'issue $A,A,\overline{A}$ comporte $k=2$ succès et $n-k=1$ échec, avec $p=0{,}2$ et $1-p=0{,}8$.

**Étape 2 — Calculer.**
$$P=0{,}2^2\times0{,}8=0{,}04\times0{,}8=0{,}032.$$

**Étape 3 — Vérifier.**
Le résultat est bien compris entre $0$ et $1$. Le calcul est cohérent avec la formule $p^2(1-p)$ pour $p=0{,}2$ : on obtient $0{,}04\times0{,}8=0{,}032$.

> **Conclusion.** On a $P=\boxed{0.032}$.`,
    r`**Étape 1 — Repérer les paramètres.**
L'issue $A,A,\overline{A}$ comporte $k=2$ succès et $1$ échec, avec $p=\dfrac{1}{5}$ et $1-p=\dfrac{4}{5}$.

**Étape 2 — Calculer.**
$$p^k(1-p)^{n-k}=\left(\dfrac{1}{5}\right)^2\times\dfrac{4}{5}=\dfrac{1}{25}\times\dfrac{4}{5}=\dfrac{4}{125}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{12}{125}$ est la probabilité d'exactement deux succès (coefficient binomial $3$). B $\dfrac{1}{25}$ est $p^2$. C $\dfrac{4}{5}$ est $1-p$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{4}{125}$ ».`,
    r`**Étape 1 — Déterminer les facteurs.**
L'issue $A,\overline{A},A$ comporte $k=2$ succès et $1$ échec, avec $p=0{,}8$ et $1-p=0{,}2$.

**Étape 2 — Calculer.**
$$P=0{,}8^2\times0{,}2=0{,}64\times0{,}2=0{,}128.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. C'est la même valeur que pour toute issue précise comportant deux succès et un échec. On peut le vérifier en permutant les facteurs : $0{,}8\times0{,}8\times0{,}2=0{,}64\times0{,}2=0{,}128$.

> **Conclusion.** On a $P=\boxed{0.128}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=5$, $k=2$ et $p=0{,}5$ :
$$P=p^k(1-p)^{n-k}=\left(\dfrac{1}{2}\right)^2\left(\dfrac{1}{2}\right)^3=\left(\dfrac{1}{2}\right)^5=\dfrac{1}{32}.$$

**Étape 2 — Simplifier.**
L'ordre précis ne change pas le produit : les cinq facteurs valent tous $\dfrac{1}{2}$. La probabilité vaut donc bien $\dfrac{1}{32}$.

**Étape 3 — Conclure.**
La valeur proposée est correcte. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $n=5$, $k=2$ et $p=0{,}5$, la probabilité d'une issue précise vaut $\left(\dfrac{1}{2}\right)^5=\dfrac{1}{32}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $0<p<1$, alors $p>0$ et $1-p>0$, donc le produit $p^k(1-p)^{n-k}$ est strictement positif. A est vraie. B : le produit ne dépend que du nombre de succès $k$, pas de leur placement. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : si $p=\dfrac{1}{2}$, alors $p^k(1-p)^{n-k}=\left(\dfrac{1}{2}\right)^n$, indépendamment de $k$. C est vraie. D : le coefficient $\binom{n}{k}$ sert à compter les ordres possibles pour « exactement $k$ succès », pas pour une issue précise. Pour une issue précise, il ne faut pas multiplier par $\binom{n}{k}$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $0<p<1$, cette probabilité est strictement positive. », la proposition B : « Cette probabilité dépend de $k$ mais pas de l'ordre des succès et des échecs. » et la proposition C : « Si $p=\dfrac{1}{2}$, toute issue précise de longueur $n$ a pour probabilité $\left(\dfrac{1}{2}\right)^n$. ».`,
    r`**Étape 1 — Repérer les succès et les échecs.**
L'issue $\overline{A},A,\overline{A}$ comporte $1$ succès et $2$ échecs, avec $p=0{,}7$ et $1-p=0{,}3$.

**Étape 2 — Calculer.**
$$P=(1-p)^2 \times p=0{,}3^2\times0{,}7=0{,}09\times0{,}7=0{,}063.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. On peut aussi calculer $0{,}3\times0{,}7\times0{,}3=0{,}21\times0{,}3=0{,}063$.

> **Conclusion.** On a $P=\boxed{0.063}$.`,
    r`**Étape 1 — Identifier $k$.**
L'issue $A,\overline{A},A$ comporte $k=2$ succès et $1$ échec, avec $p=\dfrac{2}{5}$ et $1-p=\dfrac{3}{5}$.

**Étape 2 — Calculer.**
$$p^k(1-p)^{n-k}=\left(\dfrac{2}{5}\right)^2\times\dfrac{3}{5}=\dfrac{4}{25}\times\dfrac{3}{5}=\dfrac{12}{125}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{18}{125}$ correspond à $\left(\dfrac{2}{5}\right)\left(\dfrac{3}{5}\right)^2$, soit un succès et deux échecs. C $\dfrac{36}{125}$ est le triple du bon résultat. D $\dfrac{6}{125}$ ne correspond pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{12}{125}$ ».`,
    r`**Étape 1 — Identifier $k$ et $n-k$.**
L'issue $A,A,\overline{A},A$ comporte $k=3$ succès et $1$ échec, avec $p=0{,}9$ et $1-p=0{,}1$.

**Étape 2 — Calculer.**
$$P=0{,}9^3\times0{,}1=0{,}729\times0{,}1=0{,}0729.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. On remarque que $0{,}9^3=0{,}729$ ; en multipliant par la probabilité de l'échec $0{,}1$, on retrouve $0{,}0729$.

> **Conclusion.** On a $P=\boxed{0.0729}$.`,
    r`**Étape 1 — Calculer la probabilité de l'issue.**
L'issue $A,\overline{A},\overline{A}$ comporte $1$ succès et $2$ échecs, avec $p=0{,}2$ et $1-p=0{,}8$ :
$$P=0{,}2\times0{,}8^2=0{,}2\times0{,}64=0{,}128.$$

**Étape 2 — Comparer à la valeur proposée.**
La valeur annoncée dans l'énoncé est $0{,}032$, qui correspondrait à $0{,}2^2\times0{,}8$ (deux succès et un échec) et non à un succès et deux échecs.

**Étape 3 — Conclure.**
On a $P=0{,}128\ne0{,}032$. La réponse est non.

> **Conclusion.** La réponse est « non » : pour $p=0{,}2$ et $n=3$, la probabilité de l'issue $A,\overline{A},\overline{A}$ vaut $0{,}2\times0{,}8^2=0{,}128$ et non $0{,}032$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : la probabilité d'une issue précise avec $k$ succès est $p^k(1-p)^{n-k}$. A est vraie. B : pour $k=0$, il n'y a que des échecs, donc la probabilité vaut $(1-p)^n$. B est vraie. C : pour $k=n$, il n'y a que des succès, donc la probabilité vaut $p^n$. C est vraie.

**Étape 2 — Réfuter D.**
L'expression $\binom{n}{k}p^k(1-p)^{n-k}$ est la probabilité d'obtenir exactement $k$ succès, tous ordres confondus, et non celle d'une issue précise. Pour une issue précise, le coefficient binomial ne doit pas être ajouté. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Une issue précise comportant $k$ succès a pour probabilité $p^k(1-p)^{n-k}$. », la proposition B : « L'issue précise comportant $0$ succès a pour probabilité $(1-p)^n$. » et la proposition C : « L'issue précise comportant $n$ succès a pour probabilité $p^n$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'issue $A,A,A,\overline{A},\overline{A}$ comporte $n=5$ tirages, $k=3$ succès et $2$ échecs, avec $p=0{,}4$ et $1-p=0{,}6$.

**Étape 2 — Calculer.**
$$P=0{,}4^3\times0{,}6^2=0{,}064\times0{,}36=0{,}02304.$$

**Étape 3 — Vérifier.**
Le résultat est bien compris entre $0$ et $1$. On peut contrôler le calcul en remarquant que $0{,}4^3=0{,}064$ et $0{,}6^2=0{,}36$, dont le produit vaut $0{,}02304$.

> **Conclusion.** On a $P=\boxed{0.02304}$.`,
  ],
  "1re-probabilites-conditionnelles-p7-s2": [
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$ lancers, $k=2$ Piles et $p=\dfrac{1}{2}$. Le nombre d'issues favorables est $\binom42=6$.

**Étape 2 — Appliquer la formule.**
$$P=\binom42\left(\dfrac{1}{2}\right)^2\left(\dfrac{1}{2}\right)^2=6\times\dfrac{1}{16}=\dfrac{6}{16}=\dfrac{3}{8}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{16}$ est la probabilité d'une issue précise. C $\dfrac{1}{2}$ et D $\dfrac{1}{4}$ ne correspondent pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3}{8}$ ».`,
    r`**Étape 1 — Calculer le coefficient binomial.**
Pour $n=3$ et $k=2$, il y a $\binom32=3$ positions possibles pour les deux succès.

**Étape 2 — Appliquer la formule.**
$$P=\binom32 p^2(1-p)^{1}=3\times0{,}5^2\times0{,}5=3\times0{,}25\times0{,}5=0{,}375.$$

**Étape 3 — Vérifier.**
Les trois issues S,S,E ; S,E,S ; E,S,S sont incompatibles et ont chacune pour probabilité $0{,}125$ ; leur somme vaut bien $0{,}375$.

> **Conclusion.** On a $P=\boxed{0.375}$.`,
    r`**Étape 1 — Rappeler la formule.**
Si l'on répète $n$ fois une expérience indépendante avec $p$ pour probabilité de succès, la probabilité d'obtenir exactement $k$ succès est
$$P=\binom nk p^k(1-p)^{n-k}.$$

**Étape 2 — Expliquer les facteurs.**
Le coefficient $\binom nk$ compte les positions des $k$ succès, $p^k(1-p)^{n-k}$ est la probabilité d'une issue précise, et l'on additionne les $\binom nk$ issues incompatibles correspondantes.

**Étape 3 — Conclure.**
La formule proposée est correcte. La réponse est oui.

> **Conclusion.** La réponse est « oui » : la probabilité d'obtenir exactement $k$ fois $A$ vaut $\binom nk p^k(1-p)^{n-k}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=3$, $k=1$ et $p=0{,}2$. Le coefficient binomial vaut $\binom31=3$.

**Étape 2 — Calculer.**
$$P=3\times0{,}2^1\times0{,}8^2=3\times0{,}2\times0{,}64=0{,}384.$$

**Étape 3 — Éliminer les distracteurs.**
A $0{,}128$ est la probabilité d'une issue précise avec un succès. B $0{,}032$ correspond à $p^2(1-p)$. C $0{,}096$ correspond à $3p^2(1-p)$, soit exactement deux succès. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}384$ ».`,
    r`**Étape 1 — Repérer $n$, $k$ et $p$.**
On a $n=2$ répétitions, $k=1$ succès et $p=0{,}3$. Le coefficient est $\binom21=2$.

**Étape 2 — Appliquer la formule.**
$$P=\binom21\times0{,}3^1\times0{,}7^1=2\times0{,}3\times0{,}7=0{,}42.$$

**Étape 3 — Vérifier.**
Les issues S,E et E,S ont chacune pour probabilité $0{,}21$, leur somme vaut $0{,}42$. On retrouve bien le coefficient binomial $\binom21=2$ multipliant la probabilité $0{,}3\times0{,}7=0{,}21$ d'une issue précise.

> **Conclusion.** On a $P=\boxed{0.42}$.`,
    r`**Étape 1 — Calculer le coefficient binomial.**
Pour $n=5$ et $k=2$ :
$$\binom52=\dfrac{5\times4}{2}=10.$$

**Étape 2 — Appliquer la formule.**
$$P=10\times\left(\dfrac{1}{2}\right)^2\left(\dfrac{1}{2}\right)^3=10\times\dfrac{1}{32}=\dfrac{10}{32}=\dfrac{5}{16}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{32}$ est la probabilité d'une issue précise. B $\dfrac{5}{32}$ correspond à $\binom51/32$. D $\dfrac{3}{8}$ ne correspond pas. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{5}{16}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $k=3$ et $p=0{,}5$. Il y a $\binom43=4$ positions possibles pour l'unique échec.

**Étape 2 — Calculer.**
$$P=4\times0{,}5^3\times0{,}5=4\times\dfrac{1}{16}=\dfrac{4}{16}=0{,}25.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité comprise entre $0$ et $1$. On peut aussi voir que l'unique échec peut occuper l'une des $4$ positions, chacune de probabilité $\dfrac{1}{16}$, d'où $\dfrac{4}{16}=\dfrac{1}{4}$.

> **Conclusion.** On a $P=\boxed{0.25}$.`,
    r`**Étape 1 — Utiliser la formule du coefficient binomial.**
$$\binom nk=\dfrac{n!}{k!(n-k)!}.$$
Pour $n=4$ et $k=2$ :
$$\binom42=\dfrac{4!}{2!\times2!}=\dfrac{24}{2\times2}=\dfrac{24}{4}=6.$$

**Étape 2 — Vérifier par le dénombrement.**
Les positions possibles des deux succès parmi quatre sont $12$, $13$, $14$, $23$, $24$, $34$, soit $6$ possibilités.

**Étape 3 — Conclure.**
La valeur est bien $6$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $\binom42=\dfrac{4!}{2!\,2!}=6$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\binom42=\dfrac{4\times3}{2}=6$. A est correcte. B : $\binom52=\dfrac{5\times4}{2}=10$. B est correcte.

**Étape 2 — Vérifier C et réfuter D.**
C : $\binom33=1$, car il n'y a qu'une façon de choisir tous les éléments. C est correcte. D : $\binom43=\dfrac{4!}{3!\,1!}=4$ et non $3$. D est fausse.

**Étape 3 — Conclure.**
Les égalités correctes sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom42=6$ », la proposition B : « $\binom52=10$ » et la proposition C : « $\binom33=1$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=3$, $k=1$ et $p=0{,}4$. Le coefficient vaut $\binom31=3$.

**Étape 2 — Calculer.**
$$P=3\times0{,}4^1\times0{,}6^2=3\times0{,}4\times0{,}36=0{,}432.$$

**Étape 3 — Vérifier.**
La probabilité est comprise entre $0$ et $1$. Les trois positions possibles du succès donnent trois issues incompatibles de probabilité $0{,}4\times0{,}6^2=0{,}144$, et $3\times0{,}144=0{,}432$.

> **Conclusion.** On a $P=\boxed{0.432}$.`,
    r`**Étape 1 — Calculer le coefficient.**
Pour $n=5$ et $k=2$ :
$$\binom52=10.$$

**Étape 2 — Appliquer la formule.**
$$P=10\times\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^3=10\times\dfrac{1}{9}\times\dfrac{8}{27}=\dfrac{80}{243}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{40}{243}$ est la moitié du bon résultat. B $\dfrac{80}{81}$ est le triple. C $\dfrac{10}{243}$ oublie le facteur $8$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{80}{243}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $k=2$, $p=0{,}3$ et $1-p=0{,}7$. Le coefficient vaut $\binom42=6$.

**Étape 2 — Calculer.**
$$P=6\times0{,}3^2\times0{,}7^2=6\times0{,}09\times0{,}49=6\times0{,}0441=0{,}2646.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. Le calcul peut être contrôlé ainsi : $0{,}3^2=0{,}09$, $0{,}7^2=0{,}49$, et $6\times0{,}09\times0{,}49=0{,}2646$.

> **Conclusion.** On a $P=\boxed{0.2646}$.`,
    r`**Étape 1 — Appliquer la formule du coefficient binomial.**
$$\binom52=\dfrac{5!}{2!\times3!}=\dfrac{120}{2\times6}=\dfrac{120}{12}=10.$$

**Étape 2 — Vérifier par le dénombrement.**
Choisir $2$ positions parmi $5$ revient à choisir $5\times4$ paires ordonnées puis à diviser par $2$ pour tenir compte de l'ordre, soit $\dfrac{20}{2}=10$.

**Étape 3 — Conclure.**
La valeur est bien $10$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $\binom52=\dfrac{5!}{2!\,3!}=10$.`,
    r`**Étape 1 — Vérifier A et B.**
A : les différents choix de positions des $k$ succès donnent des issues différentes, donc incompatibles deux à deux. A est vraie. B : choisir les $k$ positions des succès parmi $n$ donne $\binom nk$ possibilités. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : pour une issue précise, la probabilité est le produit de $k$ facteurs $p$ et de $n-k$ facteurs $1-p$, soit $p^k(1-p)^{n-k}$. C est vraie. D : la formule $\binom nk p^k(1-p)^{n-k}$ additionne les $\binom nk$ issues précises et donne la probabilité d'exactement $k$ succès, pas celle d'une seule issue. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Les événements « $k$ succès aux positions choisies » sont incompatibles deux à deux. », la proposition B : « Il y a $\binom nk$ positions possibles pour les $k$ succès. » et la proposition C : « La probabilité d'une issue précise avec $k$ succès est $p^k(1-p)^{n-k}$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $k=2$, $p=0{,}8$ et $1-p=0{,}2$. Le coefficient vaut $\binom42=6$.

**Étape 2 — Calculer.**
$$P=6\times0{,}8^2\times0{,}2^2=6\times0{,}64\times0{,}04=6\times0{,}0256=0{,}1536.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité, comprise entre $0$ et $1$. On peut vérifier que $0{,}8^2\times0{,}2^2=0{,}64\times0{,}04=0{,}0256$, puis multiplier par $\binom42=6$ pour obtenir $0{,}1536$.

> **Conclusion.** On a $P=\boxed{0.1536}$.`,
    r`**Étape 1 — Calculer le coefficient.**
Pour $n=6$ et $k=2$ :
$$\binom62=\dfrac{6\times5}{2}=15.$$

**Étape 2 — Appliquer la formule.**
$$P=15\times\left(\dfrac{1}{2}\right)^2\left(\dfrac{1}{2}\right)^4=15\times\dfrac{1}{64}=\dfrac{15}{64}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{15}{32}$ est le double. C $\dfrac{5}{16}$ correspond à $\dfrac{20}{64}$. D $\dfrac{3}{32}$ ne correspond pas. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{15}{64}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=5$, $k=3$, $p=0{,}2$ et $1-p=0{,}8$. Le coefficient vaut $\binom53=10$.

**Étape 2 — Calculer.**
$$P=10\times0{,}2^3\times0{,}8^2=10\times0{,}008\times0{,}64=10\times0{,}00512=0{,}0512.$$

**Étape 3 — Vérifier.**
La valeur est bien comprise entre $0$ et $1$. On peut aussi calculer la probabilité d'une issue précise : $0{,}2^3\times0{,}8^2=0{,}008\times0{,}64=0{,}00512$, puis multiplier par $\binom53=10$.

> **Conclusion.** On a $P=\boxed{0.0512}$.`,
    r`**Étape 1 — Calculer le coefficient.**
Pour $n=5$ et $k=3$ :
$$\binom53=\dfrac{5!}{3!\,2!}=\dfrac{120}{6\times2}=10.$$

**Étape 2 — Appliquer la formule.**
$$P=10\times\left(\dfrac{1}{2}\right)^3\left(\dfrac{1}{2}\right)^2=10\times\dfrac{1}{32}=\dfrac{10}{32}=\dfrac{5}{16}.$$

**Étape 3 — Conclure.**
La valeur proposée est correcte. La réponse est oui.

> **Conclusion.** La réponse est « oui » : avec $n=5$, $k=3$ et $p=0{,}5$, on a $P=\binom53\left(\dfrac{1}{2}\right)^5=\dfrac{5}{16}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\binom50\left(\dfrac{1}{2}\right)^5=\dfrac{1}{32}$. A est vraie. B : $\binom55\left(\dfrac{1}{2}\right)^5=\dfrac{1}{32}$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $\binom52\left(\dfrac{1}{2}\right)^5=10\times\dfrac{1}{32}=\dfrac{5}{16}$. C est vraie. D : pour exactement $1$ succès, on a $\binom51\left(\dfrac{1}{2}\right)^5=5\times\dfrac{1}{32}=\dfrac{5}{32}$, qui n'est pas égal à $\dfrac{1}{8}=\dfrac{4}{32}$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « La probabilité d'obtenir exactement $0$ succès vaut $\dfrac{1}{32}$. », la proposition B : « La probabilité d'obtenir exactement $5$ succès vaut $\dfrac{1}{32}$. » et la proposition C : « La probabilité d'obtenir exactement $2$ succès vaut $\dfrac{5}{16}$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $n=4$, $k=1$, $p=0{,}1$ et $1-p=0{,}9$. Le coefficient vaut $\binom41=4$.

**Étape 2 — Calculer.**
$$P=4\times0{,}1^1\times0{,}9^3=4\times0{,}1\times0{,}729=0{,}2916.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité comprise entre $0$ et $1$. On contrôle le calcul en écrivant $0{,}9^3=0{,}729$ et $4\times0{,}1\times0{,}729=0{,}2916$.

> **Conclusion.** On a $P=\boxed{0.2916}$.`,
  ],
  "1re-probabilites-conditionnelles-p7-s3": [
    r`**Étape 1 — Calculer $P(R_1)$ puis $P_{R_1}(R_2)$.**
L'urne contient $5$ boules dont $3$ rouges, donc $P(R_1)=\dfrac{3}{5}$. Après avoir tiré une rouge sans remise, il reste $4$ boules dont $2$ rouges, donc $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$.

**Étape 2 — Multiplier.**
$$P(R_1\cap R_2)=P(R_1)\times P_{R_1}(R_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{9}{25}$ est $P(R_1)P(R_2)$ avec $P(R_2)=\dfrac{3}{5}$ : c'est le calcul faux qui traite les tirages comme indépendants. C $\dfrac{3}{5}$ est $P(R_1)$ et D $\dfrac{1}{10}$ ne correspond pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3}{10}$ ».`,
    r`**Étape 1 — Calculer la première probabilité.**
L'urne contient $5$ boules dont $2$ rouges, donc $P(R_1)=\dfrac{2}{5}$.

**Étape 2 — Calculer la conditionnelle puis multiplier.**
Après avoir tiré une rouge sans remise, il reste $4$ boules dont $1$ rouge, donc $P_{R_1}(R_2)=\dfrac{1}{4}$. Ainsi
$$P(R_1\cap R_2)=\dfrac{2}{5}\times\dfrac{1}{4}=\dfrac{2}{20}=0{,}1.$$

**Étape 3 — Vérifier.**
Le résultat est bien compris entre $0$ et $1$. On remarque qu'il diffère de $P(R_1)P(R_2)=\dfrac{2}{5}\times\dfrac{2}{5}=0{,}16$ : les tirages ne sont pas indépendants.

> **Conclusion.** On a $P(R_1\cap R_2)=\boxed{0.1}$.`,
    r`**Étape 1 — Calculer $P(R_1)P(R_2)$.**
Dans l'urne, $P(R_1)=\dfrac{3}{5}$. Au deuxième tirage sans remise, la composition a changé, mais par symétrie $P(R_2)=\dfrac{3}{5}$ également. Donc
$$P(R_1)P(R_2)=\dfrac{3}{5}\times\dfrac{3}{5}=\dfrac{9}{25}=0{,}36.$$

**Étape 2 — Calculer $P(R_1\cap R_2)$.**
On a $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$, donc
$$P(R_1\cap R_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}=0{,}3.$$

**Étape 3 — Conclure.**
On a $\dfrac{3}{10}\ne\dfrac{9}{25}$ : les événements $R_1$ et $R_2$ ne sont pas indépendants. La réponse est non.

> **Conclusion.** La réponse est « non » : sans remise, $P(R_1\cap R_2)=\dfrac{3}{10}$ tandis que $P(R_1)P(R_2)=\dfrac{9}{25}$.`,
    r`**Étape 1 — Lire l'énoncé.**
L'urne contient $10$ boules dont $4$ rouges. On tire une première boule sans remise.

**Étape 2 — Calculer la conditionnelle sachant $R_1$.**
Si la première boule tirée est rouge, il reste $9$ boules dans l'urne, dont $3$ rouges. Donc
$$P_{R_1}(R_2)=\dfrac{3}{9}=\dfrac{1}{3}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{2}{5}$ est $P(R_1)=\dfrac{4}{10}$. C $\dfrac{3}{10}$ est $P(R_1\cap R_2)$. D $\dfrac{4}{9}$ correspondrait à une erreur de numérateur. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Calculer $P(R_1)$.**
L'urne contient $3$ boules rouges sur $5$, donc $P(R_1)=\dfrac{3}{5}$.

**Étape 2 — Mettre à jour l'urne.**
Après le tirage d'une boule rouge sans remise, il reste $4$ boules dont $2$ rouges. Donc
$$P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}=0{,}5.$$

**Étape 3 — Vérifier.**
La probabilité a diminué de $\dfrac{3}{5}=0{,}6$ à $0{,}5$ : le premier tirage a modifié la composition de l'urne, ce qui confirme la dépendance des deux tirages.

> **Conclusion.** On a $P_{R_1}(R_2)=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier $P(R_1\cap R_2)$.**
Sans remise, $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$, donc
$$P(R_1\cap R_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}.$$
L'option A est fausse, l'option C est vraie.

**Étape 2 — Vérifier $P_{R_1}(R_2)$ et l'indépendance.**
$P_{R_1}(R_2)=\dfrac{1}{2}$ et non $\dfrac{3}{5}$ : B est fausse. Comme $P(R_1)P(R_2)=\dfrac{9}{25}\ne\dfrac{3}{10}$, les événements ne sont pas indépendants : D est fausse.

**Étape 3 — Conclure.**
La seule affirmation vraie est C.

> **Conclusion.** La bonne réponse est la proposition C : « $P(R_1\cap R_2)=\dfrac{3}{10}$ et $P(R_1)=P(R_2)=\dfrac{3}{5}$ ».`,
    r`**Étape 1 — Calculer les deux probabilités.**
L'urne contient $5$ boules dont $3$ bleues, donc $P(B_1)=\dfrac{3}{5}$. Après avoir tiré une bleue sans remise, il reste $4$ boules dont $2$ bleues, donc $P_{B_1}(B_2)=\dfrac{2}{4}=\dfrac{1}{2}$.

**Étape 2 — Multiplier.**
$$P(B_1\cap B_2)=P(B_1)\times P_{B_1}(B_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}=0{,}3.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité. Il est différent de $P(B_1)P(B_2)=\dfrac{9}{25}=0{,}36$, ce qui confirme que les tirages sans remise ne sont pas indépendants.

> **Conclusion.** On a $P(B_1\cap B_2)=\boxed{0.3}$.`,
    r`**Étape 1 — Comparer avant et après le tirage.**
Au départ, avec $3$ boules rouges sur $5$, on a $P(R_1)=\dfrac{3}{5}$.

**Étape 2 — Calculer la nouvelle probabilité.**
Après avoir retiré une boule rouge sans remise, l'urne contient $4$ boules dont $2$ rouges. La probabilité de tirer une rouge au deuxième tirage sachant $R_1$ est donc
$$P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}.$$

**Étape 3 — Conclure.**
On a $\dfrac{1}{2}\ne\dfrac{3}{5}$ : la probabilité a changé car la composition de l'urne a été modifiée. La réponse est non.

> **Conclusion.** La réponse est « non » : après un tirage sans remise, $P_{R_1}(R_2)=\dfrac{1}{2}\ne P(R_1)=\dfrac{3}{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : au premier tirage, $P(R_1)=\dfrac{3}{5}$. A est vraie. B : par symétrie des tirages, la probabilité que le deuxième tirage soit rouge est aussi $P(R_2)=\dfrac{3}{5}$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : sans remise, $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$, donc $P(R_1\cap R_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}$. C est vraie. D : on a $P(R_1)P(R_2)=\dfrac{9}{25}\ne\dfrac{3}{10}$, donc $R_1$ et $R_2$ ne sont pas indépendants. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P(R_1)=\dfrac{3}{5}$ », la proposition B : « $P(R_2)=\dfrac{3}{5}$ » et la proposition C : « $P(R_1\cap R_2)=\dfrac{3}{10}$ ».`,
    r`**Étape 1 — Mettre à jour l'urne après $B_1$.**
L'urne contient $3$ rouges et $2$ bleues. Si la première boule tirée est bleue et n'est pas remise, il reste $4$ boules dont $3$ rouges et $1$ bleue.

**Étape 2 — Calculer la conditionnelle.**
La probabilité de tirer une rouge au deuxième tirage sachant que la première était bleue est donc
$$P_{B_1}(R_2)=\dfrac{3}{4}=0{,}75.$$

**Étape 3 — Vérifier.**
La valeur est bien comprise entre $0$ et $1$, et elle est supérieure à $P(R_1)=\dfrac{3}{5}$ : retirer une bleue augmente la proportion de rouges.

> **Conclusion.** On a $P_{B_1}(R_2)=\boxed{0.75}$.`,
    r`**Étape 1 — Calculer la première probabilité.**
L'urne contient $10$ boules dont $4$ rouges, donc $P(R_1)=\dfrac{4}{10}$.

**Étape 2 — Enchaîner les trois tirages.**
Après $R_1$, il reste $9$ boules dont $3$ rouges, donc $P_{R_1}(R_2)=\dfrac{3}{9}$. Après $R_1\cap R_2$, il reste $8$ boules dont $2$ rouges, donc $P_{R_1\cap R_2}(R_3)=\dfrac{2}{8}$. Ainsi
$$P(R_1\cap R_2\cap R_3)=\dfrac{4}{10}\times\dfrac{3}{9}\times\dfrac{2}{8}=\dfrac{24}{720}=\dfrac{1}{30}.$$

**Étape 3 — Éliminer les distracteurs.**
A $\dfrac{1}{125}$ est $\left(\dfrac{1}{5}\right)^3$, calcul avec remise. B $\dfrac{1}{10}$ et C $\dfrac{2}{15}$ ne correspondent pas au produit. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{30}$ ».`,
    r`**Étape 1 — Calculer $P(R_1)$.**
L'urne contient $2$ rouges sur $5$ boules, donc $P(R_1)=\dfrac{2}{5}$.

**Étape 2 — Enchaîner sans remise.**
Après $R_1$, il reste $4$ boules dont $1$ rouge et $3$ bleues, donc $P_{R_1}(B_2)=\dfrac{3}{4}$. Après $R_1\cap B_2$, il reste $3$ boules dont $1$ rouge, donc $P_{R_1\cap B_2}(R_3)=\dfrac{1}{3}$. Ainsi
$$P(R_1\cap B_2\cap R_3)=\dfrac{2}{5}\times\dfrac{3}{4}\times\dfrac{1}{3}=\dfrac{6}{60}=0{,}1.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité comprise entre $0$ et $1$. Les probabilités conditionnelles ont bien été recalculées après chaque tirage, car il n'y a pas de remise.

> **Conclusion.** On a $P(R_1\cap B_2\cap R_3)=\boxed{0.1}$.`,
    r`**Étape 1 — Rappeler le cadre de la formule.**
La formule $\binom nk p^k(1-p)^{n-k}$ décrit $n$ répétitions identiques et indépendantes, avec une probabilité de succès $p$ constante.

**Étape 2 — Comparer avec les tirages sans remise.**
Sans remise, la composition de l'urne change après chaque tirage : la probabilité de succès n'est plus la même et les tirages ne sont pas indépendants. Le modèle binomial ne s'applique donc pas.

**Étape 3 — Conclure.**
La réponse est non : la formule binomiale ne convient pas aux tirages sans remise.

> **Conclusion.** La réponse est « non » : la formule $\binom nk p^k(1-p)^{n-k}$ suppose des répétitions identiques et indépendantes, ce qui n'est pas le cas sans remise.`,
    r`**Étape 1 — Vérifier A.**
Sans remise, après un tirage, le nombre de boules et le nombre de boules favorables diminuent : la probabilité de succès change à chaque tirage. A est valable.

**Étape 2 — Vérifier B et C.**
Comme la composition de l'urne est modifiée, le résultat d'un tirage influe sur les suivants : les tirages ne sont pas indépendants. B est valable. La probabilité $p$ de tirer une boule rouge n'est pas la même au premier et au deuxième tirage : elle n'est pas constante. C est valable.

**Étape 3 — Réfuter D.**
Les tirages sans remise ne sont pas identiques et indépendants : au contraire, ils sont dépendants. D est faux. Les raisons valables sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « La probabilité de tirer une boule rouge change après chaque tirage. », la proposition B : « Les tirages ne sont pas indépendants. » et la proposition C : « La probabilité $p$ n'est pas constante d'un tirage à l'autre. ».`,
    r`**Étape 1 — Calculer $P(B_1)$.**
L'urne contient $2$ boules bleues sur $5$, donc $P(B_1)=\dfrac{2}{5}$.

**Étape 2 — Calculer la conditionnelle et multiplier.**
Après avoir tiré une bleue sans remise, il reste $4$ boules dont $3$ rouges, donc $P_{B_1}(R_2)=\dfrac{3}{4}$. Ainsi
$$P(B_1\cap R_2)=P(B_1)\times P_{B_1}(R_2)=\dfrac{2}{5}\times\dfrac{3}{4}=\dfrac{6}{20}=0{,}3.$$

**Étape 3 — Vérifier.**
Le résultat est compris entre $0$ et $1$. Il diffère de $P(B_1)P(R_2)=\dfrac{2}{5}\times\dfrac{3}{5}=0{,}24$, ce qui illustre la dépendance due à l'absence de remise.

> **Conclusion.** On a $P(B_1\cap R_2)=\boxed{0.3}$.`,
    r`**Étape 1 — Calculer $P(R_1)$.**
L'urne contient $5$ rouges sur $10$ boules, donc $P(R_1)=\dfrac{5}{10}=\dfrac{1}{2}$.

**Étape 2 — Calculer $P_{R_1}(B_2)$.**
Après avoir tiré une rouge sans remise, il reste $9$ boules dont $5$ bleues (les $5$ bleues n'ont pas été touchées). Donc $P_{R_1}(B_2)=\dfrac{5}{9}$. Ainsi
$$P(R_1\cap B_2)=\dfrac{1}{2}\times\dfrac{5}{9}=\dfrac{5}{18}.$$

**Étape 3 — Éliminer les distracteurs.**
B $\dfrac{1}{4}$ serait obtenu avec remise ; C $\dfrac{5}{9}$ est seulement $P_{R_1}(B_2)$ ; D $\dfrac{1}{2}$ est $P(R_1)$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5}{18}$ ».`,
    r`**Étape 1 — Calculer $P(R_1)$.**
L'urne contient $4$ rouges sur $6$ boules, donc $P(R_1)=\dfrac{4}{6}=\dfrac{2}{3}$.

**Étape 2 — Enchaîner les trois tirages.**
Après $R_1$, il reste $5$ boules dont $3$ rouges : $P_{R_1}(R_2)=\dfrac{3}{5}$. Après $R_1\cap R_2$, il reste $4$ boules dont $2$ rouges : $P_{R_1\cap R_2}(R_3)=\dfrac{2}{4}=\dfrac{1}{2}$. Donc
$$P(R_1\cap R_2\cap R_3)=\dfrac{2}{3}\times\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{6}{30}=0{,}2.$$

**Étape 3 — Vérifier.**
Le résultat est bien une probabilité. Avec remise, on aurait obtenu $\left(\dfrac{2}{3}\right)^3=\dfrac{8}{27}\approx0{,}296$, valeur différente : l'absence de remise change le résultat.

> **Conclusion.** On a $P(R_1\cap R_2\cap R_3)=\boxed{0.2}$.`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(R_1)=P(R_2)=\dfrac{3}{5}$, donc
$$P(R_1)\times P(R_2)=\dfrac{3}{5}\times\dfrac{3}{5}=\dfrac{9}{25}=0{,}36.$$

**Étape 2 — Comparer à l'intersection.**
L'énoncé donne $P(R_1\cap R_2)=\dfrac{3}{10}=0{,}3$. On constate que
$$P(R_1\cap R_2)\ne P(R_1)P(R_2).$$

**Étape 3 — Conclure.**
Le critère d'indépendance n'est pas vérifié. Les événements $R_1$ et $R_2$ ne sont pas indépendants. La réponse est non.

> **Conclusion.** La réponse est « non » : $P(R_1\cap R_2)=\dfrac{3}{10}\ne\dfrac{9}{25}=P(R_1)P(R_2)$.`,
    r`**Étape 1 — Vérifier A et B.**
A : après $R_1$, il reste $2$ rouges sur $4$ boules, donc $P_{R_1}(R_2)=\dfrac{2}{4}=\dfrac{1}{2}$. A est vraie. B : après $B_1$, il reste $3$ rouges sur $4$ boules, donc $P_{B_1}(R_2)=\dfrac{3}{4}$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $P(R_1\cap R_2)=P(R_1)P_{R_1}(R_2)=\dfrac{3}{5}\times\dfrac{1}{2}=\dfrac{3}{10}$. C est vraie. D : $P(R_1)P(R_2)=\dfrac{3}{5}\times\dfrac{3}{5}=\dfrac{9}{25}$, et non $\dfrac{3}{10}$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $P_{R_1}(R_2)=\dfrac{1}{2}$ », la proposition B : « $P_{B_1}(R_2)=\dfrac{3}{4}$ » et la proposition C : « $P(R_1\cap R_2)=\dfrac{3}{10}$ ».`,
    r`**Étape 1 — Calculer $P(R_1)$.**
L'urne contient $3$ rouges sur $6$ boules, donc $P(R_1)=\dfrac{3}{6}=\dfrac{1}{2}$.

**Étape 2 — Enchaîner sans remise.**
Après $R_1$, il reste $5$ boules dont $2$ rouges et $3$ bleues : $P_{R_1}(R_2)=\dfrac{2}{5}$. Après $R_1\cap R_2$, il reste $4$ boules dont $3$ bleues : $P_{R_1\cap R_2}(B_3)=\dfrac{3}{4}$. Donc
$$P(R_1\cap R_2\cap B_3)=\dfrac{1}{2}\times\dfrac{2}{5}\times\dfrac{3}{4}=\dfrac{6}{40}=0{,}15.$$

**Étape 3 — Vérifier.**
Le résultat est une probabilité comprise entre $0$ et $1$. Les trois probabilités conditionnelles ont été recalculées après chaque tirage sans remise.

> **Conclusion.** On a $P(R_1\cap R_2\cap B_3)=\boxed{0.15}$.`,
  ],
  "1re-probabilites-conditionnelles-p8-s0": [
    r`**Étape 1 — Rappeler la définition d'une probabilité conditionnelle.**
Pour deux événements $A$ et $B$ avec $P(A)>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
Dans un tableau à double entrée d'effectif total $N$, on a $P(A\cap B)=\frac{n_{A\cap B}}{N}$ et $P(A)=\frac{n_A}{N}$.

**Étape 2 — Simplifier le quotient.**
En remplaçant dans la formule, on obtient
$$P_A(B)=\frac{\frac{n_{A\cap B}}{N}}{\frac{n_A}{N}}=\frac{n_{A\cap B}}{n_A}.$$
Le total $N$ s'élimine : on divise l'effectif de la case d'intersection par le total marginal de $A$.

**Étape 3 — Choisir la bonne réponse.**
La proposition B traduit exactement ce calcul. La proposition A donne $P(A\cap B)$ et non $P_A(B)$.

> **Conclusion.** La bonne réponse est la proposition B : « Le quotient de l'effectif de la case $A\cap B$ par le total de la ligne ou de la colonne $A$. ».`,
    r`**Étape 1 — Identifier la condition.**
On cherche la probabilité qu'un élève fasse du latin sachant que c'est une fille : c'est $P_F(L)$. La condition est « l'élève est une fille », donc on se restreint aux $120$ filles du lycée.

**Étape 2 — Lire l'effectif de l'intersection.**
Parmi ces $120$ filles, $60$ font du latin. L'effectif de la case « fille et latiniste » est donc $n_{F\cap L}=60$, et le total de la condition est $n_F=120$.

**Étape 3 — Calculer.**
On obtient
$$P_F(L)=\frac{n_{F\cap L}}{n_F}=\frac{60}{120}=\frac12=0{,}5.$$
Parmi les filles, la moitié font du latin.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Décrire le tableau.**
Les $N$ individus sont répartis dans les cases d'un tableau à double entrée. Chaque individu appartient à une seule case, celle qui correspond à ses deux caractères.

**Étape 2 — Additionner les cases.**
En additionnant les effectifs de toutes les cases, on compte donc chaque individu exactement une fois. La somme obtenue est égale à l'effectif total $N$.

**Étape 3 — Relier aux marges.**
Cette somme est aussi la somme des totaux de lignes et la somme des totaux de colonnes. C'est ce qui permet de contrôler la cohérence d'un tableau complété.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La probabilité d'un événement est le quotient de son effectif par l'effectif total : $P(A)=\frac{n_A}{N}$ (A) et $P(A\cap B)=\frac{n_{A\cap B}}{N}$ (B). Ces deux formules sont correctes.

**Étape 2 — Justifier C.**
La probabilité conditionnelle $P_A(B)$ se calcule en divisant l'effectif de l'intersection par l'effectif de la condition $A$ :
$$P_A(B)=\frac{n_{A\cap B}}{n_A}.$$
La proposition C est donc correcte.

**Étape 3 — Réfuter D.**
Diviser $n_{A\cap B}$ par l'effectif total $N$ donnerait $P(A\cap B)$ et non $P_A(B)$. Il faut diviser par $n_A$, le total de la ligne ou de la colonne qui porte la condition. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A)=\frac{n_A}{N}$ », la proposition B : « $P(A\cap B)=\frac{n_{A\cap B}}{N}$ » et la proposition C : « $P_A(B)=\frac{n_{A\cap B}}{n_A}$ ».`,
    r`**Étape 1 — Identifier la condition.**
On cherche la probabilité qu'un élève fasse du latin sachant que c'est un garçon, c'est-à-dire $P_G(L)$. La condition est « l'élève est un garçon », donc le total à utiliser est le nombre de garçons : $n_G=80$.

**Étape 2 — Repérer l'intersection.**
Parmi ces $80$ garçons, $30$ font du latin. L'effectif de la case « garçon latiniste » est donc $n_{G\cap L}=30$.

**Étape 3 — Calculer.**
On obtient
$$P_G(L)=\frac{n_{G\cap L}}{n_G}=\frac{30}{80}=0{,}375.$$
Cela signifie que $37{,}5\%$ des garçons font du latin.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}375}$.`,
    r`**Étape 1 — Identifier les effectifs utiles.**
On cherche la probabilité qu'un membre pratique la natation sachant qu'il pratique le tennis : c'est $P_T(N)$. La condition est « pratique le tennis », donc le total à utiliser est $n_T=30$. L'intersection « tennis et natation » compte $n_{T\cap N}=12$ membres.

**Étape 2 — Calculer la probabilité conditionnelle.**
On divise l'effectif de l'intersection par le total de la condition :
$$P_T(N)=\frac{n_{T\cap N}}{n_T}=\frac{12}{30}=\frac25=0{,}4.$$

**Étape 3 — Choisir la bonne réponse.**
La valeur $0{,}24$ correspondrait à $\frac{12}{50}=P(T\cap N)$, et $0{,}6$ à $\frac{12}{20}=P_N(T)$. La seule valeur correcte est $0{,}4$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Compléter les effectifs.**
Le groupe compte $120$ personnes, dont $70$ femmes. Il y a donc $120-70=50$ hommes. Sur les $45$ cyclistes, $30$ sont des femmes : il reste donc $45-30=15$ hommes cyclistes.

**Étape 2 — Identifier la condition.**
On cherche la probabilité qu'une personne fasse du vélo sachant que c'est un homme : $P_H(V)$. La condition est « homme », donc le total est $n_H=50$, et l'intersection « homme cycliste » a pour effectif $15$.

**Étape 3 — Calculer.**
On obtient
$$P_H(V)=\frac{15}{50}=\frac{3}{10}=0{,}3.$$
Parmi les hommes, $30\%$ font du vélo.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Utiliser la définition.**
Pour $P(A)>0$, la définition donne
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
En multipliant les deux membres par $P(A)$, on obtient $P(A\cap B)=P(A)\times P_A(B)$.

**Étape 2 — Calculer.**
Avec $P(A)=0{,}5$ et $P_A(B)=0{,}4$, on trouve
$$P(A\cap B)=0{,}5\times0{,}4=0{,}2.$$

**Étape 3 — Conclure.**
La valeur annoncée est bien $0{,}2$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Dans un tableau à double entrée, le total d'une ligne s'obtient en additionnant les effectifs de ses cases : la proposition A est vraie. De même, la somme des totaux de lignes compte tous les individus, tout comme la somme des totaux de colonnes : ces deux sommes valent l'effectif total $N$, donc B est vraie.

**Étape 2 — Justifier C.**
La formule $P_A(B)=\frac{n_{A\cap B}}{n_A}$ montre que l'on divise par $n_A$, c'est-à-dire par le total marginal de la ligne ou de la colonne qui porte la condition $A$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
$P_A(B)=\frac{n_{A\cap B}}{n_A}$ et $P_B(A)=\frac{n_{A\cap B}}{n_B}$ : ces deux quotients ont le même numérateur mais pas le même dénominateur en général. Ils ne sont donc pas toujours égaux. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le total d'une ligne est la somme des effectifs de cette ligne. », la proposition B : « La somme des totaux de lignes est égale à la somme des totaux de colonnes. » et la proposition C : « $P_A(B)$ se calcule avec le total de la ligne ou de la colonne qui porte la condition $A$. ».`,
    r`**Étape 1 — Trouver le nombre d'hommes.**
Le club compte $250$ adhérents, dont $150$ femmes. Il y a donc
$$250-150=100$$ hommes.
Parmi les danseurs, il y a $90$ femmes et $60$ hommes, soit $90+60=150$ danseurs au total.

**Étape 2 — Identifier la condition.**
On cherche la probabilité qu'un adhérent soit un homme sachant qu'il pratique la danse : $P_D(H)$. La condition est « pratique la danse », donc le total est $n_D=150$.

**Étape 3 — Calculer.**
La case « homme danseur » contient $60$ adhérents, donc
$$P_D(H)=\frac{60}{150}=\frac25=0{,}4.$$

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}4}$.`,
    r`**Étape 1 — Dresser le tableau des effectifs.**
Sur $400$ salariés, $45\%$ sont des hommes, soit $400\times0{,}45=180$ hommes. Il y a donc $400-180=220$ femmes. Parmi elles, $30\%$ sont en télétravail : $220\times0{,}30=66$ femmes.

**Étape 2 — Trouver les hommes en télétravail.**
Le télétravail concerne $200$ salariés au total. Comme $66$ sont des femmes, les hommes en télétravail sont au nombre de
$$200-66=134.$$

**Étape 3 — Calculer la probabilité conditionnelle.**
On cherche $P_T(H)$, où $T$ désigne le télétravail. La condition est $T$, de total $200$ :
$$P_T(H)=\frac{134}{200}=0{,}67.$$

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0,67}$.`,
    r`**Étape 1 — Se placer dans la condition A.**
Quand on calcule $P_A(\overline{B})$, on se restreint aux individus qui vérifient $A$. Parmi eux, chacun vérifie soit $B$, soit $\overline{B}$, et pas les deux à la fois.

**Étape 2 — Additionner les deux probabilités.**
Ainsi, les effectifs de $A\cap B$ et de $A\cap\overline{B}$ se complètent pour donner $n_A$. En divisant par $n_A$, on obtient
$$P_A(B)+P_A(\overline{B})=1.$$

**Étape 3 — Isoler la probabilité demandée.**
On en déduit
$$P_A(\overline{B})=1-P_A(B),$$
ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1-P_A(B)$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Pour $P(A)>0$, on a
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
Ici, $P(A)=0{,}4$ et $P(A\cap B)=0{,}1$.

**Étape 2 — Calculer.**
On obtient
$$P_A(B)=\frac{0{,}1}{0{,}4}=\frac14=0{,}25.$$

**Étape 3 — Conclure.**
La valeur annoncée est bien $0{,}25$. La réponse est oui. On peut vérifier que $P(A)\times P_A(B)=0{,}4\times0{,}25=0{,}1=P(A\cap B)$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
$P_A(B)$ se calcule en divisant l'effectif de l'intersection par le total de $A$ : c'est la proposition A, vraie. La définition $P_A(B)=\frac{P(A\cap B)}{P(A)}$ pour $P(A)>0$ est la proposition B, vraie. L'expression « parmi les latinistes » fait de « latiniste » la condition, donc la probabilité est $P_L(F)$ : la proposition C est vraie.

**Étape 2 — Réfuter D.**
$P_A(B)$ et $P_B(A)$ ont le même numérateur $P(A\cap B)$ mais des dénominateurs différents, $P(A)$ et $P(B)$. Ils ne sont donc pas égaux en général. La proposition D est fausse.

**Étape 3 — Conclure.**
Les trois propositions correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_A(B)$ se lit avec le total de la ligne ou de la colonne de $A$. », la proposition B : « $P_A(B)=\frac{P(A\cap B)}{P(A)}$ lorsque $P(A)>0$. » et la proposition C : « L'énoncé « parmi les latinistes, $60$ sont des filles » conduit à $P_L(F)$. ».`,
    r`**Étape 1 — Organiser les effectifs.**
Sur $1000$ personnes testées, $100$ sont malades et $900$ ne le sont pas. Parmi les malades, $90$ ont un test positif. Parmi les non-malades, $90$ ont aussi un test positif. Le nombre total de tests positifs est donc
$$90+90=180.$$

**Étape 2 — Identifier la condition.**
On cherche la probabilité qu'une personne soit malade sachant que son test est positif : $P_+(M)$. La condition est « test positif », donc on divise par $180$ malades ou non confondus.

**Étape 3 — Calculer.**
Parmi ces $180$ tests positifs, $90$ concernent des personnes malades :
$$P_+(M)=\frac{90}{180}=0{,}5.$$

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer les probabilités utiles.**
On a $P(F)=\frac{180}{300}=0{,}6$ et $P(F\cap C)=\frac{72}{300}=0{,}24$. Donc
$$P_F(C)=\frac{P(F\cap C)}{P(F)}=\frac{0{,}24}{0{,}6}=0{,}4.$$
Par ailleurs, le nombre total de cadres est $72+36=108$, donc $P(C)=\frac{108}{300}=0{,}36$.

**Étape 2 — Tester l'indépendance.**
On compare $P_F(C)$ et $P(C)$ : $0{,}4\ne0{,}36$. On peut aussi calculer $P(F)\times P(C)=0{,}6\times0{,}36=0{,}216$, différent de $P(F\cap C)=0{,}24$. Les événements ne sont donc pas indépendants.

**Étape 3 — Choisir la bonne réponse.**
La proposition D donne les bonnes valeurs et la bonne conclusion.

> **Conclusion.** La bonne réponse est la proposition D : « $P_F(C)=0{,}4$ et $P(C)=0{,}36$ : les événements ne sont pas indépendants. ».`,
    r`**Étape 1 — Compléter le tableau des lunettes.**
Le groupe compte $200$ personnes : $120$ femmes et donc $80$ hommes. $50$ personnes portent des lunettes, dont $30$ femmes. Les hommes qui portent des lunettes sont donc au nombre de
$$50-30=20.$$

**Étape 2 — Identifier la condition.**
On cherche la probabilité qu'une personne soit une femme sachant qu'elle porte des lunettes : $P_L(F)$. La condition est « porte des lunettes », donc le total à utiliser est $50$.

**Étape 3 — Calculer.**
Parmi ces $50$ porteurs de lunettes, $30$ sont des femmes :
$$P_L(F)=\frac{30}{50}=0{,}6.$$
La proposition A correspond à ce résultat.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}6$ ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)\times P(B)=0{,}3\times0{,}5=0{,}15$.

**Étape 2 — Comparer à l'intersection.**
L'énoncé donne $P(A\cap B)=0{,}15$. On constate que
$$P(A\cap B)=P(A)\times P(B).$$
C'est exactement la définition de l'indépendance de $A$ et $B$.

**Étape 3 — Conclure.**
Les événements $A$ et $B$ sont bien indépendants. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
Toutes les cases d'un tableau à double entrée recouvrent l'ensemble des individus sans chevauchement : la somme de leurs effectifs vaut $N$, donc A est vraie. La définition $P_A(B)=\frac{P(A\cap B)}{P(A)}$ pour $P(A)>0$ est la proposition B, vraie. Pour $60$ filles sur $120$ qui font du latin, $P_F(L)=\frac{n_{F\cap L}}{n_F}=\frac{60}{120}$ : la proposition C est vraie.

**Étape 2 — Réfuter D.**
$P_A(B)$ et $P_{\overline{A}}(B)$ ne sont pas complémentaires : leurs dénominateurs sont $P(A)$ et $P(\overline{A})$. La formule correcte est celle des probabilités totales :
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$
La somme $P_A(B)+P_{\overline{A}}(B)$ n'est donc pas égale à $1$ en général. La proposition D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme des effectifs de toutes les cases d'un tableau vaut l'effectif total $N$. », la proposition B : « $P_A(B)=\frac{P(A\cap B)}{P(A)}$ pour $P(A)>0$. » et la proposition C : « Pour un tableau de $200$ élèves, $P_F(L)=\frac{60}{120}$ quand $60$ filles sur $120$ font du latin. ».`,
    r`**Étape 1 — Dresser le tableau des effectifs.**
Sur $250$ salariés, $60\%$ sont des cadres, soit $250\times0{,}60=150$ cadres et $100$ non-cadres. Parmi les cadres, $40\%$ ont plus de $10$ ans d'ancienneté : cela fait $150\times0{,}40=60$ cadres. Parmi les non-cadres, $20\%$ ont plus de $10$ ans d'ancienneté : $100\times0{,}20=20$ non-cadres.

**Étape 2 — Calculer le total des salariés anciens.**
Les salariés ayant plus de $10$ ans d'ancienneté sont au nombre de
$$60+20=80.$$

**Étape 3 — Calculer la probabilité conditionnelle.**
On cherche la probabilité qu'un salarié soit cadre sachant qu'il a plus de $10$ ans d'ancienneté : $P_A(C)$, où $A$ désigne « plus de $10$ ans d'ancienneté ». La condition $A$ regroupe $80$ salariés, dont $60$ cadres :
$$P_A(C)=\frac{60}{80}=0{,}75.$$

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}75}$.`,
  ],
  "1re-probabilites-conditionnelles-p8-s1": [
    r`**Étape 1 — Rappeler la définition.**
Deux événements $A$ et $B$ sont indépendants lorsque la probabilité de leur intersection est le produit de leurs probabilités :
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Écarter les autres propositions.**
$P(A\cap B)=0$ caractérise des événements incompatibles, pas indépendants. La formule $P(A\cup B)=P(A)+P(B)$ n'est vraie que pour des événements incompatibles. Enfin, pour des événements indépendants, on a $P_A(B)=P(B)$ et non $P(A)$.

**Étape 3 — Choisir la bonne réponse.**
La proposition B est la définition de l'indépendance.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A\cap B)=P(A)\times P(B)$ ».`,
    r`**Étape 1 — Poser le calcul.**
On connaît $P(F)=0{,}6$ et $P(L)=0{,}45$. Le produit demandé est
$$P(F)\times P(L)=0{,}6\times0{,}45.$$

**Étape 2 — Calculer.**
On obtient
$$0{,}6\times0{,}45=0{,}27.$$
On peut vérifier : $6\times45=270$, et il y a deux chiffres après la virgule au total dans les deux facteurs.

**Étape 3 — Interpréter.**
Si $F$ et $L$ étaient indépendants, $P(F\cap L)$ vaudrait ce produit, soit $0{,}27$. Dans l'exemple du cours, $P(F\cap L)=0{,}30$, donc les événements ne sont pas indépendants.

> **Conclusion.** Le produit vaut $\boxed{0{,}27}$.`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a
$$P(A)\times P(B)=0{,}5\times0{,}4=0{,}2.$$

**Étape 2 — Comparer à l'intersection.**
L'énoncé donne $P(A\cap B)=0{,}2$. Ainsi,
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 3 — Conclure.**
Cette égalité est la définition de l'indépendance : les événements $A$ et $B$ sont indépendants. On peut aussi comparer $P_A(B)$ à $P(B)$ : $P_A(B)=\frac{0{,}2}{0{,}5}=0{,}4=P(B)$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
La proposition A est la définition de l'indépendance : $P(A\cap B)=P(A)P(B)$. Si $P_A(B)=P(B)$ avec $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)=P(A)P(B)$, donc $A$ et $B$ sont indépendants : B est vraie. De même, $P_B(A)=P(A)$ équivaut à $P(A\cap B)=P(A)P(B)$ : C est vraie.

**Étape 2 — Réfuter D.**
Pour tout événement $B$, on a $P_A(B)+P_A(\overline{B})=1$. L'égalité $P_A(B)=P_A(\overline{B})$ imposerait $P_A(B)=0{,}5$, ce qui ne garantit pas $P_A(B)=P(B)$ ni l'indépendance. La proposition D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=P(A)P(B)$ », la proposition B : « $P_A(B)=P(B)$ » et la proposition C : « $P_B(A)=P(A)$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $A$ et $B$ sont indépendants, on a
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 2 — Calculer.**
On remplace par les valeurs données :
$$P(A\cap B)=0{,}3\times0{,}6=0{,}18.$$

**Étape 3 — Vérifier la cohérence.**
La valeur obtenue est bien comprise entre $0$ et $1$, et elle est inférieure à $P(A)=0{,}3$ ainsi qu'à $P(B)=0{,}6$, ce qui est nécessaire pour une intersection.

> **Conclusion.** La probabilité de l'intersection vaut $\boxed{0{,}18}$.`,
    r`**Étape 1 — Calculer la probabilité conditionnelle.**
Pour $P(A)=0{,}4>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}24}{0{,}4}=0{,}6.$$

**Étape 2 — Comparer à la probabilité de B.**
On a $P_A(B)=0{,}6$ et $P(B)=0{,}5$. Ces deux nombres sont différents, donc la probabilité de $B$ change lorsque l'on sait que $A$ est réalisé : les événements ne sont pas indépendants.

**Étape 3 — Vérifier par le produit.**
On peut aussi calculer $P(A)\times P(B)=0{,}4\times0{,}5=0{,}2$, qui est différent de $P(A\cap B)=0{,}24$. La proposition A donne le bon calcul et la bonne conclusion.

> **Conclusion.** La bonne réponse est la proposition A : « $P_A(B)=0{,}6\ne P(B)$ : les événements ne sont pas indépendants. ».`,
    r`**Étape 1 — Compter les latinistes.**
Le tableau contient $60$ filles latinistes et $30$ garçons latinistes, soit au total
$$60+30=90$$ latinistes.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $250$ élèves. Donc
$$P(L)=\frac{90}{250}=\frac{9}{25}=0{,}36.$$

**Étape 3 — Interpréter.**
Cela signifie que $36\%$ des élèves du lycée font du latin. On peut aussi calculer $P_F(L)=\frac{60}{150}=0{,}4$, différent de $0{,}36$, ce qui montre que $F$ et $L$ ne sont pas indépendants.

> **Conclusion.** La probabilité vaut $\boxed{0{,}36}$.`,
    r`**Étape 1 — Rappeler le critère.**
Deux événements $F$ et $L$ sont indépendants si et seulement si $P_F(L)=P(L)$ (avec $P(F)>0$).

**Étape 2 — Comparer les valeurs.**
Ici, $P_F(L)=0{,}5$ et $P(L)=0{,}45$. Comme
$$0{,}5\ne0{,}45,$$
la probabilité de faire du latin n'est pas la même parmi les filles que dans l'ensemble du lycée : les événements $F$ et $L$ ne sont pas indépendants.

**Étape 3 — Conclure.**
L'écart est faible mais réel ; seul le calcul exact permet de le confirmer. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Si $P_A(B)=P(B)$ avec $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)=P(A)P(B)$, donc $A$ et $B$ sont indépendants : A est vraie. La proposition B est la définition même de l'indépendance : elle est vraie.

**Étape 2 — Justifier C.**
Comme $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$, comparer ces deux nombres permet bien de tester l'indépendance : C est vraie.

**Étape 3 — Réfuter D.**
Si $A$ et $B$ sont incompatibles, alors $P(A\cap B)=0$. Mais avec $P(A)>0$ et $P(B)>0$, le produit $P(A)P(B)$ est strictement positif. Donc $P(A\cap B)\ne P(A)P(B)$ et les événements ne sont pas indépendants. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P_A(B)=P(B)$ avec $P(A)>0$, alors $A$ et $B$ sont indépendants. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. » et la proposition C : « Comparer $P_A(B)$ et $P(B)$ permet de tester l'indépendance. ».`,
    r`**Étape 1 — Écrire la définition.**
Pour $P(A)>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$

**Étape 2 — Calculer.**
Avec $P(A)=0{,}6$ et $P(A\cap B)=0{,}15$,
$$P_A(B)=\frac{0{,}15}{0{,}6}=\frac14=0{,}25.$$

**Étape 3 — Interpréter.**
On remarque que $P_A(B)=0{,}25=P(B)$ : la probabilité de $B$ est inchangée lorsque $A$ est réalisé. Les événements $A$ et $B$ sont donc indépendants.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Compter les cadres.**
Le tableau indique $84$ femmes cadres et $36$ hommes cadres. Le nombre total de cadres est donc
$$84+36=120.$$

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $400$ personnes. On obtient
$$P(C)=\frac{120}{400}=\frac{3}{10}=0{,}3.$$

**Étape 3 — Vérifier.**
La probabilité d'être cadre vaut $0{,}3$, soit $30\%$. On peut vérifier que les effectifs se répartissent bien : $84+36+$ non-cadres $=400$.

> **Conclusion.** La probabilité vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Calculer les deux probabilités.**
Parmi les $240$ femmes, $84$ sont cadres, donc
$$P_F(C)=\frac{84}{240}=0{,}35.$$
Globalement, il y a $84+36=120$ cadres sur $400$ personnes, donc
$$P(C)=\frac{120}{400}=0{,}3.$$

**Étape 2 — Comparer.**
On constate que $P_F(C)=0{,}35\ne P(C)=0{,}3$. La probabilité d'être cadre dépend donc du sexe : les événements $F$ et $C$ ne sont pas indépendants. On peut aussi vérifier que $P(F)\times P(C)=0{,}6\times0{,}3=0{,}18\ne P(F\cap C)=0{,}21$.

**Étape 3 — Choisir la bonne réponse.**
La proposition C donne les bonnes valeurs et la conclusion correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $P_F(C)=0{,}35$ et $P(C)=0{,}3$ : non indépendants. ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a
$$P(A)\times P(B)=0{,}25\times0{,}8=0{,}2.$$

**Étape 2 — Comparer à l'intersection.**
L'énoncé donne $P(A\cap B)=0{,}2$. On constate que
$$P(A\cap B)=P(A)\times P(B).$$

**Étape 3 — Conclure.**
L'égalité caractéristique de l'indépendance est vérifiée : les événements $A$ et $B$ sont indépendants. On peut aussi vérifier que $P_A(B)=\frac{0{,}2}{0{,}25}=0{,}8=P(B)$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
Si $P_A(B)=P(B)$ et $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)=P(A)P(B)$ : la proposition A est vraie. Comparer $P_A(B)$ à $P(B)$ dans un tableau d'effectifs permet de décider si $A$ et $B$ sont indépendants : la proposition C est vraie.

**Étape 2 — Justifier B.**
Si $P(A)=0$, alors $A$ est un événement impossible et $A\cap B$ aussi, donc $P(A\cap B)=0$. Or $P(A)P(B)=0\times P(B)=0$. L'égalité $P(A\cap B)=P(A)P(B)$ est donc vérifiée pour tout événement $B$ : la proposition B est vraie.

**Étape 3 — Réfuter D.**
Si $P(A\cap B)\ne P(A)P(B)$, alors en divisant par $P(A)>0$ on obtient $P_A(B)\ne P(B)$. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P_A(B)=P(B)$ et $P(A)>0$, alors $P(A\cap B)=P(A)P(B)$. », la proposition B : « Si $P(A)=0$, alors $P(A\cap B)=P(A)P(B)$ pour tout événement $B$. » et la proposition C : « Dans un tableau d'effectifs, on peut tester l'indépendance en comparant $P_A(B)$ à $P(B)$. ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Le sexe et la pratique sportive étant indépendants, la probabilité qu'un adhérent soit un homme et pratique un sport est le produit des probabilités :
$$P(H\cap S)=P(H)\times P(S).$$

**Étape 2 — Calculer.**
On a $P(H)=0{,}3$ et $P(S)=0{,}4$, donc
$$P(H\cap S)=0{,}3\times0{,}4=0{,}12.$$

**Étape 3 — Vérifier.**
La valeur $0{,}12$ est bien comprise entre $0$ et $1$, et inférieure à chacune des deux probabilités $0{,}3$ et $0{,}4$, ce qui est cohérent pour une intersection.

> **Conclusion.** La probabilité demandée est $\boxed{0{,}12}$.`,
    r`**Étape 1 — Calculer les probabilités utiles.**
Sur $200$ personnes, il y a $120$ femmes, donc $P(F)=\frac{120}{200}=0{,}6$. Les fumeurs sont au nombre de $30+20=50$, donc $P(U)=\frac{50}{200}=0{,}25$. Enfin, il y a $30$ femmes fumeuses, donc $P(F\cap U)=\frac{30}{200}=0{,}15$.

**Étape 2 — Calculer le produit.**
On obtient
$$P(F)\times P(U)=0{,}6\times0{,}25=0{,}15.$$
Ainsi $P(F\cap U)=P(F)\times P(U)$.

**Étape 3 — Conclure et choisir.**
L'égalité de l'indépendance est vérifiée : les événements $F$ et $U$ sont indépendants. La proposition D donne exactement ce calcul et cette conclusion.

> **Conclusion.** La bonne réponse est la proposition D : « Oui, car $P(F)\times P(U)=0{,}6\times0{,}25=0{,}15=P(F\cap U)$. ».`,
    r`**Étape 1 — Calculer l'intersection.**
Pour $P(A)=0{,}2>0$, la définition donne
$$P(A\cap B)=P(A)\times P_A(B)=0{,}2\times0{,}3=0{,}06.$$

**Étape 2 — Comparer au produit des probabilités.**
Le produit des probabilités marginales vaut
$$P(A)\times P(B)=0{,}2\times0{,}5=0{,}1.$$
On constate que $P(A\cap B)=0{,}06\ne0{,}1=P(A)P(B)$.

**Étape 3 — Choisir la bonne réponse.**
L'égalité caractéristique de l'indépendance n'est pas vérifiée : $A$ et $B$ ne sont pas indépendants. La proposition B traduit ce résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ et $B$ ne sont pas indépendants car $P(A\cap B)=0{,}06\ne P(A)P(B)=0{,}1$. ».`,
    r`**Étape 1 — Calculer le produit des probabilités.**
On a $P(A)=0{,}5$ et $P(B)=0{,}4$, donc
$$P(A)\times P(B)=0{,}5\times0{,}4=0{,}2.$$

**Étape 2 — Comparer à l'intersection.**
L'énoncé donne $P(A\cap B)=0{,}25$. On constate que
$$P(A\cap B)=0{,}25\ne0{,}2=P(A)\times P(B).$$

**Étape 3 — Conclure.**
L'égalité de l'indépendance n'est pas vérifiée : les événements $A$ et $B$ ne sont pas indépendants. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Si $P_A(B)=P(B)$ avec $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)=P(A)P(B)$ : les événements sont indépendants, A est vraie. La proposition B est la définition de l'indépendance : elle est vraie.

**Étape 2 — Justifier C.**
Si $A$ et $B$ sont incompatibles, $P(A\cap B)=0$. Si de plus $P(A)>0$ et $P(B)>0$, alors $P(A)P(B)>0$, donc $P(A\cap B)\ne P(A)P(B)$ : les événements ne sont pas indépendants. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Si $P(A\cap B)\ne P(A)P(B)$, alors $P_A(B)=\frac{P(A\cap B)}{P(A)}\ne P(B)$ lorsque $P(A)>0$. La proposition D, qui affirme l'égalité, est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P_A(B)=P(B)$ avec $P(A)>0$, les événements $A$ et $B$ sont indépendants. », la proposition B : « Si $P(A\cap B)=P(A)P(B)$, alors $A$ et $B$ sont indépendants. » et la proposition C : « Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants. ».`,
    r`**Étape 1 — Calculer les effectifs de chaque groupe.**
Sur $600$ élèves, $60\%$ sont des filles, soit $600\times0{,}60=360$ filles et $600-360=240$ garçons. Parmi les filles, $45\%$ font du latin : $360\times0{,}45=162$ filles latinistes. Parmi les garçons, $30\%$ font du latin : $240\times0{,}30=72$ garçons latinistes.

**Étape 2 — Additionner les latinistes.**
Le nombre total de latinistes est
$$162+72=234.$$

**Étape 3 — Calculer la probabilité.**
La probabilité qu'un élève fasse du latin vaut donc
$$P(L)=\frac{234}{600}=0{,}39.$$

> **Conclusion.** La probabilité demandée est $\boxed{0{,}39}$.`,
  ],
  "1re-probabilites-conditionnelles-p9-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour deux événements $A$ et $B$ avec $P(A)>0$, la probabilité de $B$ sachant $A$ est
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
Le dénominateur est la probabilité de l'événement qui suit « sachant ».

**Étape 2 — Écarter les autres formules.**
Diviser par $P(B)$ donnerait $P_B(A)$ et non $P_A(B)$. Le quotient $\frac{P(A)}{P(A\cap B)}$ n'a pas de sens comme probabilité conditionnelle. Enfin, le dénominateur n'est pas $P(A\cup B)$.

**Étape 3 — Choisir la bonne réponse.**
La proposition A donne la formule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{P(A\cap B)}{P(A)}$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Comme $P(A)=0{,}4>0$, on peut écrire
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$

**Étape 2 — Calculer.**
Avec $P(A\cap B)=0{,}1$ et $P(A)=0{,}4$,
$$P_A(B)=\frac{0{,}1}{0{,}4}=\frac14=0{,}25.$$

**Étape 3 — Vérifier.**
On retrouve bien $P(A\cap B)=P(A)\times P_A(B)=0{,}4\times0{,}25=0{,}1$. Le calcul est cohérent. De plus, la valeur $P_A(B)=0{,}25$ est comprise entre $0$ et $1$, ce qui est bien cohérent pour une probabilité.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Regarder le dénominateur.**
La définition $P_A(B)=\frac{P(A\cap B)}{P(A)}$ divise par $P(A)$.

**Étape 2 — Analyser le cas $P(A)=0$.**
Si $P(A)=0$, le dénominateur est nul et le quotient n'est pas défini. On ne peut donc pas calculer $P_A(B)$ : l'événement conditionnant est impossible.

**Étape 3 — Conclure.**
La probabilité conditionnelle $P_A(B)$ n'existe pas lorsque $P(A)=0$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
La définition est $P_A(B)=\frac{P(A\cap B)}{P(A)}$ : écrire $P(B)$ au dénominateur est une erreur, donc A est à éviter. $P_A(B)$ et $P_B(A)$ ont des dénominateurs différents, $P(A)$ et $P(B)$ : les confondre est une erreur, donc B est à éviter.

**Étape 2 — Justifier C.**
Si $P(A)=0$, la division par $P(A)$ est impossible : utiliser $P_A(B)$ dans ce cas est une erreur. La proposition C est à éviter.

**Étape 3 — Écarter D.**
Écrire la définition avant de calculer est au contraire une bonne pratique qui évite les confusions. La proposition D ne doit pas être évitée.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Écrire $P_A(B)=\frac{P(A\cap B)}{P(B)}$. », la proposition B : « Confondre $P_A(B)$ et $P_B(A)$. » et la proposition C : « Utiliser $P_A(B)$ lorsque $P(A)=0$. ».`,
    r`**Étape 1 — Isoler l'intersection.**
La définition donne $P_A(B)=\frac{P(A\cap B)}{P(A)}$, donc, en multipliant par $P(A)$,
$$P(A\cap B)=P(A)\times P_A(B).$$

**Étape 2 — Calculer.**
Avec $P(A)=0{,}5$ et $P_A(B)=0{,}3$,
$$P(A\cap B)=0{,}5\times0{,}3=0{,}15.$$

**Étape 3 — Vérifier.**
On contrôle que $P_A(B)=\frac{0{,}15}{0{,}5}=0{,}3$, ce qui redonne la valeur de départ.

> **Conclusion.** La probabilité de l'intersection vaut $\boxed{0{,}15}$.`,
    r`**Étape 1 — Appliquer le critère d'indépendance.**
Pour $P(A)>0$, les événements $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.

**Étape 2 — Comparer les valeurs.**
Ici, $P_A(B)=0{,}3$ et $P(B)=0{,}3$ : ces deux nombres sont égaux. Donc la probabilité de $B$ est inchangée lorsque $A$ est réalisé, ce qui caractérise l'indépendance.

**Étape 3 — Choisir la bonne réponse.**
Les événements ne sont pas incompatibles pour autant : rien n'indique que $P(A\cap B)=0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Identifier la condition.**
On cherche $P_B(A)$, c'est-à-dire la probabilité de $A$ sachant $B$. La condition est $B$, donc le dénominateur est $P(B)=0{,}4$.

**Étape 2 — Calculer.**
On utilise la définition :
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}12}{0{,}4}=0{,}3.$$

**Étape 3 — Éviter la confusion.**
On aurait obtenu $P_A(B)=\frac{0{,}12}{0{,}5}=0{,}24$, qui est une autre probabilité conditionnelle. Ici, la condition est bien $B$, donc le résultat est $0{,}3$.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Traduire l'incompatibilité.**
Si $A$ et $B$ sont incompatibles, ils ne peuvent pas se réaliser en même temps, donc
$$P(A\cap B)=0.$$

**Étape 2 — Comparer au produit des probabilités.**
On calcule
$$P(A)\times P(B)=0{,}3\times0{,}4=0{,}12.$$
Comme $0\ne0{,}12$, on a $P(A\cap B)\ne P(A)P(B)$.

**Étape 3 — Conclure.**
La condition d'indépendance n'est pas vérifiée : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
$P_A(B)$ et $P_{\overline{A}}(B)$ sont pondérées différemment : rien n'impose que leur somme vaille $1$. La proposition A est vraie. La formule des probabilités totales s'écrit bien
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B),$$
ce qui correspond à la proposition B, vraie.

**Étape 2 — Justifier C.**
Si $A$ et $B$ sont incompatibles et si $P(A)>0$, $P(B)>0$, alors $P(A\cap B)=0$ tandis que $P(A)P(B)>0$, donc les événements ne sont pas indépendants. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Pour des événements incompatibles, $P(A\cap B)=0$, qui est différent de $P(A)P(B)$ lorsque les probabilités sont non nulles. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_A(B)+P_{\overline{A}}(B)$ n'est pas forcément égale à $1$. », la proposition B : « La formule des probabilités totales s'écrit $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$. » et la proposition C : « Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants. ».`,
    r`**Étape 1 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline{A}$ forment une partition de l'univers, donc
$$P(B)=P(A\cap B)+P(\overline{A}\cap B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$

**Étape 2 — Calculer chaque terme.**
On sait que $P(A)=0{,}6$, donc $P(\overline{A})=1-0{,}6=0{,}4$. Ainsi,
$$P(A)P_A(B)=0{,}6\times0{,}2=0{,}12,$$
$$P(\overline{A})P_{\overline{A}}(B)=0{,}4\times0{,}5=0{,}2.$$

**Étape 3 — Additionner.**
On obtient
$$P(B)=0{,}12+0{,}2=0{,}32.$$

> **Conclusion.** La probabilité de $B$ vaut $\boxed{0{,}32}$.`,
    r`**Étape 1 — Repérer les deux branches qui mènent à B.**
Sur l'arbre, l'événement $B$ peut se réaliser par le chemin $A$ puis $B$, ou par le chemin $\overline{A}$ puis $B$. La formule des probabilités totales donne
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$

**Étape 2 — Calculer.**
Ici $P(A)=0{,}4$, donc $P(\overline{A})=0{,}6$. On obtient
$$P(B)=0{,}4\times0{,}7+0{,}6\times0{,}2=0{,}28+0{,}12=0{,}4.$$

**Étape 3 — Vérifier.**
La valeur $0{,}4$ est comprise entre $0$ et $1$, ce qui est cohérent pour une probabilité.

> **Conclusion.** La probabilité de $B$ vaut $\boxed{0{,}4}$.`,
    r`**Étape 1 — Partir de la définition.**
Pour $P(A)>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$

**Étape 2 — Isoler l'intersection.**
En multipliant les deux membres par $P(A)$, on obtient
$$P(A\cap B)=P(A)\times P_A(B).$$

**Étape 3 — Choisir la bonne réponse.**
Cette expression correspond à la proposition C. Les autres propositions additionnent ou divisent les mauvaises quantités.

> **Conclusion.** La bonne réponse est la proposition C : « $P(A)\times P_A(B)$ ».`,
    r`**Étape 1 — Identifier le nœud concerné.**
Dans un arbre pondéré, un nœud de probabilité nulle correspond à un événement de probabilité $0$. La branche qui en découle porterait une probabilité conditionnelle par cet événement.

**Étape 2 — Appliquer la définition.**
Une probabilité conditionnelle $P_A(B)$ exige $P(A)>0$. Si le nœud a une probabilité nulle, la condition est impossible et le quotient $\frac{P(A\cap B)}{P(A)}$ n'est pas défini. La branche n'a donc pas de poids exploitable.

**Étape 3 — Conclure.**
On ne peut pas utiliser une telle branche pour calculer une probabilité conditionnelle. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
La formule de Bayes s'obtient en écrivant $P_B(A)=\frac{P(A\cap B)}{P(B)}$ puis $P(A\cap B)=P(A)P_A(B)$ : elle donne $P_B(A)=\frac{P(A)P_A(B)}{P(B)}$ pour $P(B)>0$, donc A est vraie. Pour calculer la probabilité d'un événement, il faut additionner tous les chemins de l'arbre qui y aboutissent : B est vraie.

**Étape 2 — Justifier C.**
À chaque nœud, les branches représentent des événements complémentaires qui partitionnent les issues possibles. La somme de leurs probabilités vaut donc $1$ : C est vraie.

**Étape 3 — Réfuter D.**
Sans remise, la composition de l'urne change après chaque tirage : la probabilité de succès varie d'un tirage à l'autre. On ne peut pas appliquer la formule du binôme avec un même $p$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La formule de Bayes donne $P_B(A)=\frac{P(A)P_A(B)}{P(B)}$ pour $P(B)>0$. », la proposition B : « Il faut additionner tous les chemins de l'arbre qui aboutissent à l'événement étudié. » et la proposition C : « Dans un arbre, la somme des probabilités des branches issues d'un même nœud vaut $1$. ».`,
    r`**Étape 1 — Mettre à jour la composition de l'urne.**
Au départ, l'urne contient $6$ boules rouges et $5$ boules blanches, soit $11$ boules. La première boule tirée est rouge et n'est pas remise : il reste donc $5$ boules rouges et $5$ boules blanches, soit $10$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
La condition est « la première boule était rouge ». Parmi les $10$ boules restantes, $5$ sont rouges, donc
$$P_{\text{1re rouge}}(\text{2e rouge})=\frac{5}{10}=0{,}5.$$

**Étape 3 — Vérifier.**
Sans remise, la probabilité de tirer une rouge au deuxième tirage sachant que la première était rouge vaut bien $5/10$ et non $6/11$.

> **Conclusion.** La probabilité conditionnelle vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer la probabilité conditionnelle.**
Pour $P(A)=0{,}4>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}25}{0{,}4}=0{,}625.$$

**Étape 2 — Comparer à la probabilité de B.**
On a $P_A(B)=0{,}625$ et $P(B)=0{,}5$. Ces deux nombres sont différents : la probabilité de $B$ change lorsque $A$ est réalisé.

**Étape 3 — Choisir la bonne réponse.**
Les événements $A$ et $B$ ne sont donc pas indépendants. On peut aussi vérifier que $P(A)\times P(B)=0{,}4\times0{,}5=0{,}2\ne P(A\cap B)=0{,}25$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $P_A(B)=0{,}625$ ; les événements ne sont pas indépendants. ».`,
    r`**Étape 1 — Examiner A.**
Si $A$ et $B$ sont incompatibles, alors $P(A\cap B)=0$. Si de plus $P(A)>0$ et $P(B)>0$, alors $P(A)P(B)>0$. Donc $P(A\cap B)=0\ne P(A)P(B)$ : les événements ne sont pas indépendants, et la proposition A est vraie.

**Étape 2 — Réfuter B et C.**
Dire « incompatibles donc indépendants » est faux : l'incompatibilité donne $P(A\cap B)=0$, pas l'égalité avec le produit. La proposition B est fausse. De plus, des événements indépendants peuvent avoir une intersection non vide : $P(A\cap B)=P(A)P(B)$ peut être strictement positif. La proposition C est fausse.

**Étape 3 — Réfuter D.**
La formule des probabilités totales est $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$, et non avec $P(B)$ en facteur devant chaque terme. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ et $B$ sont incompatibles et $P(A)>0$, $P(B)>0$, alors $P(A\cap B)=0\ne P(A)P(B)$. ».`,
    r`**Étape 1 — Calculer la probabilité de l'intersection.**
On utilise $P(A\cap B)=P(A)\times P_A(B)$ :
$$P(A\cap B)=0{,}3\times0{,}4=0{,}12.$$

**Étape 2 — Calculer le produit des marginales.**
On a
$$P(A)\times P(B)=0{,}3\times0{,}15=0{,}045.$$

**Étape 3 — Comparer et conclure.**
Comme $0{,}12\ne0{,}045$, on a $P(A\cap B)\ne P(A)P(B)$ : les événements $A$ et $B$ ne sont pas indépendants. On le voit aussi en comparant $P_A(B)=0{,}4$ et $P(B)=0{,}15$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
La probabilité conditionnelle $P_A(B)$ est définie par le quotient $\frac{P(A\cap B)}{P(A)}$ : il faut donc $P(A)>0$, et A est vraie. La formule de Bayes $P_B(A)=\frac{P(A)P_A(B)}{P(B)}$ utilise $P(A)$, $P_A(B)$ et $P(B)$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
Dans un arbre pondéré, la probabilité d'un chemin s'obtient en multipliant les probabilités portées par les branches de ce chemin : la proposition C est vraie.

**Étape 3 — Réfuter D.**
À chaque nœud, les probabilités des branches doivent avoir pour somme $1$. Une somme différente de $1$ signale une erreur de calcul ou de lecture et fausse la suite du calcul. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour conditionner par $A$, il faut vérifier $P(A)>0$. », la proposition B : « La formule de Bayes permet de calculer $P_B(A)$ à partir de $P(A)$, $P_A(B)$ et $P(B)$. » et la proposition C : « Dans un arbre, la probabilité d'un chemin est le produit des probabilités portées sur ses branches. ».`,
    r`**Étape 1 — Calculer la probabilité d'être défectueuse.**
Notons $A$ l'événement « la pièce provient de la machine A » et $D$ l'événement « la pièce est défectueuse ». On a $P(A)=0{,}6$, $P(\overline{A})=0{,}4$, $P_A(D)=0{,}02$ et $P_{\overline{A}}(D)=0{,}05$. La formule des probabilités totales donne
$$P(D)=0{,}6\times0{,}02+0{,}4\times0{,}05=0{,}012+0{,}02=0{,}032.$$

**Étape 2 — Calculer la probabilité de l'intersection.**
La pièce provient de A et est défectueuse avec la probabilité
$$P(A\cap D)=P(A)\times P_A(D)=0{,}6\times0{,}02=0{,}012.$$

**Étape 3 — Appliquer la formule de Bayes.**
On cherche $P_D(A)$ :
$$P_D(A)=\frac{P(A\cap D)}{P(D)}=\frac{0{,}012}{0{,}032}=\frac{12}{32}=\frac{3}{8}=0{,}375.$$

> **Conclusion.** La probabilité demandée est $\boxed{0{,}375}$.`,
  ],
  "1re-probabilites-conditionnelles-p10-s0": [
    r`**Étape 1 — Identifier la formule des probabilités composées.** 
Pour deux événements $A$ et $B$ avec $P(A)>0$ :
$$P(A\cap B) = P(A)\,P_A(B).$$
C'est la définition même de la probabilité conditionnelle.

**Étape 2 — Remplacer les données.** 
Ici $P(A) = 0{,}6$ et $P_A(B) = 0{,}5$, donc :
$$P(A\cap B) = 0{,}6 \times 0{,}5 = 0{,}3.$$

**Étape 3 — Éliminer les autres propositions.** 
$1{,}1$ est la somme $0{,}6+0{,}5$ ; $0{,}8$ ne correspond à aucune opération correcte ; $0{,}2$ serait obtenu par une soustraction. Seule la proposition A donne le produit attendu, inférieur ou égal à chaque facteur.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}3$ ».`,
    r`**Étape 1 — Appliquer la formule à trois événements.** 
Si $P(A)>0$ et $P(A\cap B)>0$, la formule des probabilités composées donne :
$$P(A\cap B\cap C) = P(A)\,P_A(B)\,P_{A\cap B}(C).$$

**Étape 2 — Effectuer le produit.** 
On remplace $P(A)=0{,}8$, $P_A(B)=0{,}25$ et $P_{A\cap B}(C)=0{,}5$ :
$$P(A\cap B\cap C) = 0{,}8 \times 0{,}25 \times 0{,}5 = 0{,}2 \times 0{,}5 = 0{,}1.$$

**Étape 3 — Contrôler la vraisemblance.** 
Le résultat $0{,}1$ est compris entre $0$ et $1$ et inférieur à chacun des trois facteurs $0{,}8$, $0{,}25$ et $0{,}5$, ce qui est cohérent avec une intersection d'événements.

> **Conclusion.** On a $P(A\cap B\cap C) = \boxed{0.1}$.`,
    r`**Étape 1 — Traduire l'événement par deux conditions successives.** 
Notons $R_1$ « la première boule est rouge » et $R_2$ « la seconde boule est rouge ». On cherche $P(R_1\cap R_2)$. Sans remise, la composition de l'urne change après le premier tirage :
$$P(R_1) = \frac35, \qquad P_{R_1}(R_2) = \frac24 = \frac12.$$

**Étape 2 — Appliquer la formule des probabilités composées.** 
$$P(R_1\cap R_2) = P(R_1)\,P_{R_1}(R_2) = \frac35 \times \frac12 = \frac{3}{10}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{9}{25}$ correspond à un tirage avec remise ; $\frac25$ est la probabilité d'obtenir une seule boule rouge en premier, pas deux ; $\frac35$ est $P(R_1)$. Seule la proposition B donne $\frac{3}{10}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3}{10}$ ».`,
    r`**Étape 1 — Poser les événements et la première probabilité.** 
Soit $R_1$ « la première boule est rouge » et $R_2$ « la seconde boule est rouge ». L'urne contient $5$ boules dont $2$ rouges, donc :
$$P(R_1) = \frac25.$$

**Étape 2 — Conditionner le second tirage.** 
Sachant que la première boule tirée est rouge et n'est pas remise, il reste $4$ boules dont $1$ rouge :
$$P_{R_1}(R_2) = \frac14.$$

**Étape 3 — Multiplier et vérifier.** 
$$P(R_1\cap R_2) = \frac25 \times \frac14 = \frac{2}{20} = \frac{1}{10} = 0{,}1.$$
On peut contrôler par un tirage simultané de deux boules : $\frac{\binom22}{\binom52} = \frac{1}{10}$.

> **Conclusion.** La probabilité vaut $\boxed{0.1}$.`,
    r`**Étape 1 — Vérifier les conditions d'application.** 
La formule $P(A\cap B\cap C)=P(A)P_A(B)P_{A\cap B}(C)$ exige $P(A)>0$ puis $P(A\cap B)>0$ pour que les deux conditionnements existent. La proposition A est donc vraie.

**Étape 2 — Vérifier la proposition B.** 
Pour deux événements avec $P(A)>0$, la formule des probabilités composées s'écrit $P(A\cap B)=P(A)P_A(B)$. La proposition B est vraie.

**Étape 3 — Éliminer C et D.** 
- C : la formule des probabilités composées est vraie pour tous les événements, sans hypothèse d'indépendance. C est fausse.
- D : si $P(A\cap B)=0$, la probabilité conditionnelle $P_{A\cap B}(C)$ divise par $0$ et n'est pas définie. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)>0$ et $P(A\cap B)>0$, alors $P(A\cap B\cap C)=P(A)P_A(B)P_{A\cap B}(C)$. » et la proposition B : « Si $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)$. ».`,
    r`**Étape 1 — Isoler $P(A)$ dans la formule composée.** 
Pour $P(A)>0$, on sait que :
$$P(A\cap B) = P(A)\,P_A(B).$$
Ici $P(A\cap B)=0{,}24$ et $P_A(B)=0{,}6 \neq 0$, donc :
$$P(A) = \frac{P(A\cap B)}{P_A(B)} = \frac{0{,}24}{0{,}6} = 0{,}4.$$

**Étape 2 — Vérifier le résultat.** 
En recalculant : $P(A)P_A(B)=0{,}4 \times 0{,}6 = 0{,}24$. Le résultat est cohérent et compris entre $0$ et $1$.

**Étape 3 — Éliminer les autres propositions.** 
$0{,}144$ est le produit $0{,}24 \times 0{,}6$ ; $0{,}6$ est $P_A(B)$ et non $P(A)$ ; $0{,}84$ est la somme $0{,}24+0{,}6$. Seule la proposition C donne $0{,}4$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Écrire la formule des probabilités composées.** 
Les trois conditionnements sont licites puisque $P(A)=0{,}8>0$ et $P(A\cap B)=0{,}8 \times 0{,}75 = 0{,}6>0$ :
$$P(A\cap B\cap C) = P(A)\,P_A(B)\,P_{A\cap B}(C).$$

**Étape 2 — Calculer étape par étape.** 
D'abord $P(A\cap B) = 0{,}8 \times 0{,}75 = 0{,}6$. Puis :
$$P(A\cap B\cap C) = 0{,}6 \times 0{,}5 = 0{,}3.$$

**Étape 3 — Contrôler.** 
Le résultat est inférieur ou égal à $0{,}8$, $0{,}75$ et $0{,}5$, et positif : c'est compatible avec une probabilité d'intersection.

> **Conclusion.** On a $P(A\cap B\cap C) = \boxed{0.3}$.`,
    r`**Étape 1 — Décomposer le tirage en deux étapes.** 
Notons $R_1$ « la première boule est rouge » et $B_2$ « la seconde boule est bleue ». L'urne contient $6$ boules dont $4$ rouges, donc :
$$P(R_1) = \frac46 = \frac23.$$

**Étape 2 — Conditionner au premier tirage.** 
La boule rouge n'est pas remise : il reste $5$ boules dont $2$ bleues. Ainsi :
$$P_{R_1}(B_2) = \frac25.$$

**Étape 3 — Multiplier et comparaison avec les propositions.** 
$$P(R_1\cap B_2) = \frac46 \times \frac25 = \frac{8}{30} = \frac{4}{15}.$$
$\frac{2}{9}$ correspondrait à un autre tirage ; $\frac13$ et $\frac{8}{15}$ ne correspondent pas au calcul sans remise. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{4}{15}$ ».`,
    r`**Étape 1 — Poser les événements.** 
Soit $A_1$ « le premier jeton est de type $A$ » et $B_2$ « le second jeton est de type $B$ ». Le sac contient $5$ jetons donc :
$$P(A_1) = \frac35.$$

**Étape 2 — Conditionner au premier tirage.** 
Après avoir tiré un jeton $A$ sans remise, il reste $4$ jetons dont $2$ de type $B$ :
$$P_{A_1}(B_2) = \frac24 = \frac12.$$

**Étape 3 — Calculer.** 
$$P(A_1\cap B_2) = \frac35 \times \frac12 = \frac{3}{10} = 0{,}3.$$
Le résultat est compris entre $0$ et $1$, inférieur à $\frac35$ et à $\frac12$.

> **Conclusion.** La probabilité vaut $\boxed{0.3}$.`,
    r`**Étape 1 — Vérifier les égalités A et B.** 
- A : en appliquant deux fois la définition, $P(A\cap B\cap C)=P(A)P_A(B)P_{A\cap B}(C)$. A est correcte.
- B : en écrivant l'intersection dans l'ordre $C$, puis $B$, puis $A$, on obtient $P(A\cap B\cap C)=P(C)P_C(B)P_{C\cap B}(A)$. B est correcte.

**Étape 2 — Éliminer C.** 
La formule correcte utilise $P_{A\cap B}(C)$ après $P(A)P_A(B)$, et non $P_B(C)$. L'égalité C est fausse en général : par exemple si $C\subset A\cap B$ et $A,B$ indépendants, elle donnerait un facteur $P(C)$ au lieu de $1$ pour la dernière conditionnelle.

**Étape 3 — Éliminer D.** 
Pour deux événements, $P(A\cap B)=P(B)P_B(A)$, et non $P(B)P_A(B)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ » et la proposition B : « $P(A\cap B\cap C)=P(C)\,P_C(B)\,P_{C\cap B}(A)$ ».`,
    r`**Étape 1 — Décrire les trois tirages successifs.** 
L'urne contient $10$ boules : $5$ rouges, $3$ bleues et $2$ vertes. Notons $R_1$, $B_2$ et $V_3$ les événements correspondant aux couleurs tirées dans cet ordre.

**Étape 2 — Écrire les probabilités conditionnelles.** 
Sans remise :
$$P(R_1) = \frac{5}{10} = \frac12, \qquad P_{R_1}(B_2) = \frac{3}{9} = \frac13, \qquad P_{R_1\cap B_2}(V_3) = \frac{2}{8} = \frac14.$$

**Étape 3 — Multiplier et éliminer les distracteurs.** 
$$P(R_1\cap B_2\cap V_3) = \frac12 \times \frac13 \times \frac14 = \frac{1}{24}.$$
$\frac{1}{120}$ et $\frac{3}{100}$ ne correspondent pas aux effectifs restants ; $\frac18$ oublie une étape. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{24}$ ».`,
    r`**Étape 1 — Poser la chaîne de conditionnements.** 
Notons $A_1$, $A_2$, $A_3$, $A_4$ les quatre événements dans l'ordre. La formule générale donne :
$$P(A_1\cap A_2\cap A_3\cap A_4) = P(A_1)\,P_{A_1}(A_2)\,P_{A_1\cap A_2}(A_3)\,P_{A_1\cap A_2\cap A_3}(A_4).$$

**Étape 2 — Remplacer les valeurs.** 
$$P(A_1\cap A_2\cap A_3\cap A_4) = \frac12 \times \frac23 \times \frac34 \times \frac14.$$
On simplifie : $\frac12 \times \frac23 = \frac13$, puis $\frac13 \times \frac34 = \frac14$, enfin $\frac14 \times \frac14 = \frac{1}{16}$.

**Étape 3 — Donner la valeur décimale.** 
$\frac{1}{16} = 0{,}0625$. On vérifie que les conditionnements sont licites : chaque probabilité partielle précédente est strictement positive.

> **Conclusion.** On a $P(A\cap B\cap C\cap D) = \boxed{0.0625}$.`,
    r`**Étape 1 — Traduire les pourcentages en probabilités.** 
On note $L$ « l'élève fait du latin » et $G$ « l'élève fait du grec ». Les données sont $P(L) = 0{,}4$ et $P_L(G) = 0{,}25$.

**Étape 2 — Appliquer la formule composée.** 
$$P(L\cap G) = P(L)\,P_L(G) = 0{,}4 \times 0{,}25 = 0{,}1.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}65$ est la somme $0{,}4+0{,}25$ ; $0{,}25$ est la conditionnelle $P_L(G)$ ; $0{,}15$ est la différence $0{,}4-0{,}25$. Seule la proposition D donne $0{,}1$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}1$ ».`,
    r`**Étape 1 — Écrire le produit des quatre facteurs.** 
La formule des probabilités composées donne :
$$P(A\cap B\cap C\cap D) = P(A)\,P_A(B)\,P_{A\cap B}(C)\,P_{A\cap B\cap C}(D).$$

**Étape 2 — Calculer.** 
$$P(A\cap B\cap C\cap D) = 0{,}5 \times 0{,}4 \times 0{,}5 \times 0{,}25.$$
Or $0{,}5 \times 0{,}4 = 0{,}2$, puis $0{,}2 \times 0{,}5 = 0{,}1$, et enfin $0{,}1 \times 0{,}25 = 0{,}025$.

**Étape 3 — Vérifier.** 
Les probabilités intermédiaires valent $0{,}5$, $0{,}2$, $0{,}1$ : elles sont toutes strictement positives, donc les conditionnements sont bien définis. Le résultat final est bien compris entre $0$ et $1$.

> **Conclusion.** On a $P(A\cap B\cap C\cap D) = \boxed{0.025}$.`,
    r`**Étape 1 — Traduire les trois tirages rouges successifs.** 
Notons $R_1$, $R_2$, $R_3$ les événements « la $i$-ème boule tirée est rouge ». L'urne contient $10$ boules dont $7$ rouges.

**Étape 2 — Écrire les probabilités conditionnelles.** 
Sans remise, les effectifs diminuent de $1$ à chaque tirage :
$$P(R_1)=\frac{7}{10}, \qquad P_{R_1}(R_2)=\frac{6}{9}=\frac23, \qquad P_{R_1\cap R_2}(R_3)=\frac{5}{8}.$$

**Étape 3 — Multiplier et éliminer les autres propositions.** 
$$P(R_1\cap R_2\cap R_3) = \frac{7}{10}\times\frac23\times\frac58 = \frac{7\times2\times5}{10\times3\times8} = \frac{70}{240} = \frac{7}{24}.$$
$\frac{343}{1000}$ correspond à un tirage avec remise ; $\frac16$ et $\frac{21}{100}$ ne sont pas les bons produits. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{7}{24}$ ».`,
    r`**Étape 1 — Traduire « s'arrêter au troisième tirage ».** 
S'arrêter exactement au troisième tirage signifie que les deux premières boules sont rouges et que la troisième est bleue. En effet, dès qu'une boule bleue sort, le processus s'arrête.

**Étape 2 — Calculer les probabilités successives.** 
L'urne contient $3$ rouges et $2$ bleues, soit $5$ boules. Sans remise :
$$P(R_1) = \frac35, \qquad P_{R_1}(R_2) = \frac24 = \frac12, \qquad P_{R_1\cap R_2}(B_3) = \frac23.$$

**Étape 3 — Multiplier et éliminer les autres propositions.** 
$$P(R_1\cap R_2\cap B_3) = \frac35\times\frac12\times\frac23 = \frac{6}{30} = \frac15.$$
$\frac{3}{10}$ est la probabilité que les deux premiers tirages soient rouges (sans imposer le troisième) ; $\frac25$ est $P(B_1)$ ; $\frac{1}{10}$ ne correspond pas au calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac15$ ».`,
    r`**Étape 1 — Compter les tirages possibles.** 
Tirer $3$ boules sans remise revient à choisir un sous-ensemble de $3$ boules parmi $6$, soit :
$$\binom{6}{3} = \frac{6\times5\times4}{3\times2\times1} = 20$$
tirages également probables.

**Étape 2 — Compter les tirages favorables.** 
Pour avoir exactement $2$ boules rouges et $1$ blanche, on choisit $2$ rouges parmi $4$ et $1$ blanche parmi $2$ :
$$\binom{4}{2}\times\binom{2}{1} = 6 \times 2 = 12.$$

**Étape 3 — Calculer et vérifier par les probabilités composées.** 
La probabilité vaut $\frac{12}{20} = \frac35 = 0{,}6$. On retrouve le résultat en remarquant que chaque ordre (Rouge-Rouge-Blanche, Rouge-Blanche-Rouge, Blanche-Rouge-Rouge) a pour probabilité $\frac46\times\frac35\times\frac24 = \frac15$, et il y a trois ordres possibles : $3\times\frac15 = \frac35$.

> **Conclusion.** La probabilité vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Pour trois tirages sans remise dans une urne contenant $4$ rouges et $3$ bleues :
$$P(R_1\cap R_2\cap R_3) = P(R_1)P_{R_1}(R_2)P_{R_1\cap R_2}(R_3) = \frac47\times\frac36\times\frac25.$$
La proposition A est vraie.

**Étape 2 — Éliminer B et C.** 
- B : après $R_1$, il reste $3$ rouges et $3$ bleues sur $6$ boules, donc $P_{R_1}(B_2)=\frac36=\frac12$, et non $\frac37$. B est fausse.
- C : après $R_1$ puis $B_2$, il reste $3$ rouges et $2$ bleues sur $5$ boules, donc $P_{R_1\cap B_2}(R_3)=\frac35$, et non $\frac25$. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
$$P(B_1\cap B_2) = P(B_1)P_{B_1}(B_2) = \frac37\times\frac26.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(R_1\cap R_2\cap R_3)=\frac47\times\frac36\times\frac25$ » et la proposition D : « $P(B_1\cap B_2)=\frac37\times\frac26$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.** 
- A : c'est la formule des probabilités composées à deux événements, valable dès que $P(A_1\cap\cdots\cap A_{n-1})>0$. A est vraie.
- B : la formule à $2$ événements est la définition ; si elle est vraie au rang $n-1$, on l'applique à $C=A_1\cap\cdots\cap A_{n-1}$ et $A_n$, puis on remplace $P(C)$ par l'hypothèse de récurrence. B est vraie.
- C : la formule s'écrit $P(A_1)\times P_{A_1}(A_2)\times\cdots\times P_{A_1\cap\cdots\cap A_{n-1}}(A_n)$ : il y a bien $n-1$ facteurs conditionnels en plus de $P(A_1)$. C est vraie.

**Étape 2 — Éliminer D.** 
Si un conditionnement porte sur un événement de probabilité nulle, la probabilité conditionnelle correspondante n'est pas définie : la formule ne peut pas être appliquée « sans précaution ». La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A_1\cap\cdots\cap A_{n-1})>0$, alors $P(A_1\cap\cdots\cap A_n)=P(A_1\cap\cdots\cap A_{n-1})\,P_{A_1\cap\cdots\cap A_{n-1}}(A_n)$. », la proposition B : « La formule des probabilités composées pour $n$ événements se démontre par récurrence sur $n$. » et la proposition C : « Dans la formule des probabilités composées à $n$ événements, il y a $n-1$ facteurs conditionnels en plus de $P(A_1)$. ».`,
    r`**Étape 1 — Séparer selon la couleur du premier tirage.** 
Soit $R_1$ l'événement « le premier tirage est rouge » et $B_1$ « le premier tirage est bleu ». On a $P(R_1)=\frac35$ et $P(B_1)=\frac25$.

**Étape 2 — Décrire l'urne modifiée et la seconde couleur.** 
- Si le premier tirage est rouge, on remet la boule rouge et on retire une boule bleue : l'urne contient $3$ rouges et $1$ bleue, soit $4$ boules. Pour obtenir deux couleurs différentes, il faut tirer une bleue : $P_{R_1}(\text{différentes}) = \frac14$.
- Si le premier tirage est bleu, on remet la boule bleue et on retire une boule rouge : l'urne contient $2$ rouges et $2$ bleues. Il faut tirer une rouge : $P_{B_1}(\text{différentes}) = \frac24 = \frac12$.

**Étape 3 — Utiliser la formule des probabilités totales.** 
L'événement « deux couleurs différentes » est la réunion disjointe de « $R_1$ puis bleue » et de « $B_1$ puis rouge ». Donc :
$$P(\text{différentes}) = \frac35\times\frac14 + \frac25\times\frac12 = \frac{3}{20} + \frac{4}{20} = \frac{7}{20} = 0{,}35.$$

**Étape 4 — Contrôler.** 
La probabilité d'obtenir deux boules de même couleur vaut $\frac35\times\frac34 + \frac25\times\frac24 = \frac{9}{20}+\frac{4}{20} = \frac{13}{20}$, et $\frac{7}{20}+\frac{13}{20}=1$. Le résultat est cohérent.

> **Conclusion.** La probabilité vaut $\boxed{0.35}$.`,
  ],
  "1re-probabilites-conditionnelles-p10-s1": [
    r`**Étape 1 — Calculer $P(B)$ par la formule des probabilités totales.** 
Comme $A$ et $\overline{A}$ forment une partition :
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)=0{,}4\times0{,}5+0{,}6\times0{,}25=0{,}2+0{,}15=0{,}35.$$

**Étape 2 — Calculer la probabilité de l'intersection.** 
$$P(A\cap B)=P(A)P_A(B)=0{,}4\times0{,}5=0{,}2.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}2}{0{,}35}=\frac{20}{35}=\frac47.$$
$\frac37$ utiliserait la mauvaise intersection ; $\frac12$ et $\frac43$ ne correspondent pas au quotient. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac47$ ».`,
    r`**Étape 1 — Exprimer $P(B)$ avec les deux causes.** 
Les événements $A$ et $\overline{A}$ forment une partition, donc :
$$P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B).$$
Avec $P(A)=0{,}5$, on a $P(\overline{A})=0{,}5$, d'où :
$$P(B)=0{,}5\times0{,}2+0{,}5\times0{,}6=0{,}1+0{,}3=0{,}4.$$

**Étape 2 — Appliquer la formule de Bayes.** 
Le numérateur est $P(A\cap B)=P(A)P_A(B)=0{,}1$. Ainsi :
$$P_B(A)=\frac{0{,}1}{0{,}4}=0{,}25.$$

**Étape 3 — Vérifier.** 
On peut calculer la probabilité de la cause contraire : $P_B(\overline{A})=1-0{,}25=0{,}75$, ce qui correspond bien au rapport $\frac{0{,}3}{0{,}4}$.

> **Conclusion.** On a $P_B(A)=\boxed{0.25}$.`,
    r`**Étape 1 — Calculer $P(M)$.** 
Comme $A$ et $B$ forment une partition :
$$P(M)=P(A)P_A(M)+P(B)P_B(M)=0{,}3\times0{,}4+0{,}7\times0{,}7=0{,}12+0{,}49=0{,}61.$$

**Étape 2 — Écrire la probabilité de l'intersection $A\cap M$.** 
$$P(A\cap M)=P(A)P_A(M)=0{,}3\times0{,}4=0{,}12.$$

**Étape 3 — Appliquer Bayes et éliminer les distracteurs.** 
$$P_M(A)=\frac{P(A\cap M)}{P(M)}=\frac{0{,}12}{0{,}61}=\frac{12}{61}.$$
$\frac{2}{5}$ est $P_A(M)$ ; $\frac{12}{49}$ utilise seulement $P(B)P_B(M)$ au dénominateur ; $\frac{3}{10}$ est $P(A)$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{12}{61}$ ».`,
    r`**Étape 1 — Calculer $P(E)$ par la formule des probabilités totales.** 
$$P(E)=P(A_1)P_{A_1}(E)+P(A_2)P_{A_2}(E)=\frac13\times0{,}3+\frac23\times0{,}6=0{,}1+0{,}4=0{,}5.$$

**Étape 2 — Calculer $P(A_1\cap E)$.** 
$$P(A_1\cap E)=P(A_1)P_{A_1}(E)=\frac13\times0{,}3=0{,}1.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_E(A_1)=\frac{P(A_1\cap E)}{P(E)}=\frac{0{,}1}{0{,}5}=0{,}2.$$
Contrôle : $P_E(A_2)=\frac{0{,}4}{0{,}5}=0{,}8$, et $0{,}2+0{,}8=1$.

> **Conclusion.** On a $P_E(A_1)=\boxed{0.2}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et D.** 
- A : dans la formule de Bayes, le dénominateur est $P(B)=\sum_k P(A_k)P_{A_k}(B)$ ; il ne contient pas $k$ et ne change pas d'une cause à l'autre. A est vraie.
- B : les événements $A_1,\ldots,A_n$ forment une partition de $B$ (à un ensemble négligeable près), donc la somme de leurs probabilités sachant $B$ vaut $1$. B est vraie.
- D : c'est la formule des probabilités totales appliquée à la partition $A_1,\ldots,A_n$. D est vraie.

**Étape 2 — Éliminer la proposition C.** 
Pour toutes les causes, le dénominateur commun est $P(B)$, calculé une seule fois. Il n'y a donc pas deux dénominateurs différents à recalculer. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans la formule de Bayes, le dénominateur est $P(B)$ et ne dépend pas de la cause considérée. », la proposition B : « La somme des probabilités $P_B(A_k)$ vaut $1$. » et la proposition D : « On a $P(B)=P(A_1)P_{A_1}(B)+\cdots+P(A_n)P_{A_n}(B)$. ».`,
    r`**Étape 1 — Calculer la probabilité d'être reçu.** 
Les événements « avoir révisé » et « ne pas avoir révisé » forment une partition. Donc :
$$P(\text{reçu})=0{,}7\times0{,}6+0{,}3\times0{,}2=0{,}42+0{,}06=0{,}48.$$

**Étape 2 — Calculer la probabilité d'avoir révisé et d'être reçu.** 
$$P(\text{reçu et révisé})=0{,}7\times0{,}6=0{,}42.$$

**Étape 3 — Appliquer la formule de Bayes et éliminer les autres propositions.** 
$$P_{\text{reçu}}(\text{révisé})=\frac{0{,}42}{0{,}48}=\frac{42}{48}=\frac78.$$
$\frac38$ et $\frac{7}{10}$ ne correspondent pas au quotient ; $\frac{7}{20}$ est une probabilité a priori ou un produit partiel. Seule la proposition A donne $\frac78$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{7}{8}$ ».`,
    r`**Étape 1 — Calculer la probabilité d'observer une pièce défectueuse.** 
Par la formule des probabilités totales :
$$P(D)=P(A)P_A(D)+P(B)P_B(D)=0{,}7\times0{,}02+0{,}3\times0{,}06=0{,}014+0{,}018=0{,}032.$$

**Étape 2 — Calculer la probabilité que la pièce provienne de $A$ et soit défectueuse.** 
$$P(A\cap D)=0{,}7\times0{,}02=0{,}014.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_D(A)=\frac{P(A\cap D)}{P(D)}=\frac{0{,}014}{0{,}032}=\frac{14}{32}=\frac{7}{16}=0{,}4375.$$
On vérifie que $P_D(B)=\frac{0{,}018}{0{,}032}=0{,}5625$ et que la somme vaut $1$.

> **Conclusion.** On a $P_D(A)=\boxed{0.4375}$.`,
    r`**Étape 1 — Calculer $P(A\cap B)$.** 
La formule des probabilités composées donne :
$$P(A\cap B)=P(A)P_A(B)=0{,}6\times0{,}4=0{,}24.$$

**Étape 2 — Appliquer la formule de Bayes.** 
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}24}{0{,}5}=0{,}48.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}24$ est $P(A\cap B)$ et non une probabilité conditionnelle ; $0{,}4$ est $P_A(B)$ ; $0{,}6$ est $P(A)$. Seule la proposition C donne $P_B(A)=0{,}48$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}48$ ».`,
    r`**Étape 1 — Retrouver $P(A\cap B)$.** 
On utilise la définition de la probabilité conditionnelle sachant $B$ :
$$P(A\cap B)=P(B)P_B(A)=0{,}4\times0{,}5=0{,}2.$$

**Étape 2 — Calculer $P_A(B)$.** 
De même, $P(A\cap B)=P(A)P_A(B)$, donc :
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}2}{0{,}25}=\frac{20}{25}=0{,}8.$$

**Étape 3 — Contrôler.** 
$P_A(B)=0{,}8$ est bien compris entre $0$ et $1$. De plus $P(A)P_A(B)=0{,}25\times0{,}8=0{,}2=P(B)P_B(A)$.

> **Conclusion.** On a $P_A(B)=\boxed{0.8}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
La formule de Bayes pour une partition $A_1,A_2,A_3$ et $P(B)>0$ s'écrit :
$$P_B(A_1)=\frac{P(A_1)P_{A_1}(B)}{P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+P(A_3)P_{A_3}(B)}.$$
A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
Les événements $A_1,A_2,A_3$ sont disjoints et leur réunion est $\Omega$, donc, conditionnellement à $B$, ils forment encore une partition de $B$ : $P_B(A_1)+P_B(A_2)+P_B(A_3)=1$. B est vraie. Cette somme vaut $1$ et non $P(B)$ en général, donc C est fausse.

**Étape 3 — Éliminer D.** 
La formule de Bayes exige $P(B)>0$, ce qui garantit les quotients $\frac{P(A_k\cap B)}{P(B)}$. Les probabilités $P_{A_k}(B)$ peuvent être nulles sans empêcher la formule (le numérateur correspondant vaut alors $0$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_B(A_1)=\frac{P(A_1)P_{A_1}(B)}{P(A_1)P_{A_1}(B)+P(A_2)P_{A_2}(B)+P(A_3)P_{A_3}(B)}$ » et la proposition B : « $P_B(A_1)+P_B(A_2)+P_B(A_3)=1$ ».`,
    r`**Étape 1 — Calculer la probabilité de tirer une boule rouge.** 
Notons $R$ l'événement « la boule tirée est rouge ». Les deux urnes sont choisies avec la probabilité $\frac12$, donc :
$$P(R)=\frac12\times\frac25+\frac12\times\frac35=\frac15+\frac{3}{10}=\frac{5}{10}=\frac12.$$

**Étape 2 — Calculer la probabilité de tirer une boule rouge de $U_1$.** 
$$P(U_1\cap R)=\frac12\times\frac25=\frac15.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_R(U_1)=\frac{P(U_1\cap R)}{P(R)}=\frac{1/5}{1/2}=\frac25.$$
$3/5$ est $P_R(U_2)$ ; $1/2$ est $P(R)$ ; $1/5$ est $P(U_1\cap R)$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac25$ ».`,
    r`**Étape 1 — Calculer $P(T)$, probabilité d'un test positif.** 
Avec $P(M)=0{,}2$ et $P(\overline{M})=0{,}8$ :
$$P(T)=P(M)P_M(T)+P(\overline{M})P_{\overline{M}}(T)=0{,}2\times0{,}8+0{,}8\times0{,}2=0{,}16+0{,}16=0{,}32.$$

**Étape 2 — Calculer $P(M\cap T)$.** 
$$P(M\cap T)=P(M)P_M(T)=0{,}2\times0{,}8=0{,}16.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_T(M)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}16}{0{,}32}=0{,}5.$$
Ici les faux positifs ($0{,}8\times0{,}2=0{,}16$) sont aussi nombreux que les vrais positifs, d'où une valeur prédictive de $50\,\%$.

> **Conclusion.** La probabilité vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer la probabilité d'être contrôlé.** 
Notons $V$ l'événement « rouler à vitesse excessive » et $C$ l'événement « être contrôlé ». On a $P(V)=\frac16$, $P_V(C)=\frac25$ et $P_{\overline{V}}(C)=\frac45$. Donc :
$$P(C)=\frac16\times\frac25+\frac56\times\frac45=\frac{2}{30}+\frac{20}{30}=\frac{22}{30}=\frac{11}{15}.$$

**Étape 2 — Isoler la probabilité de l'intersection.** 
$$P(V\cap C)=\frac16\times\frac25=\frac{2}{30}=\frac{1}{15}.$$

**Étape 3 — Appliquer la formule de Bayes et éliminer les autres propositions.** 
$$P_C(V)=\frac{P(V\cap C)}{P(C)}=\frac{1/15}{11/15}=\frac{1}{11}.$$
$\frac25$ est $P_V(C)$ et non $P_C(V)$ ; $\frac16$ est $P(V)$ ; $\frac{2}{11}$ serait obtenu en doublant le numérateur. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{11}$ ».`,
    r`**Étape 1 — Calculer la probabilité qu'une pièce soit défectueuse.** 
Notons $D$ l'événement « la pièce est défectueuse ». La formule des probabilités totales donne :
$$P(D)=0{,}5\times0{,}02+0{,}3\times0{,}01+0{,}2\times0{,}06=0{,}01+0{,}003+0{,}012=0{,}025.$$

**Étape 2 — Calculer la part de $C$ dans les pièces défectueuses.** 
$$P(C\cap D)=P(C)P_C(D)=0{,}2\times0{,}06=0{,}012.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P_D(C)=\frac{P(C\cap D)}{P(D)}=\frac{0{,}012}{0{,}025}=\frac{12}{25}=0{,}48.$$
On vérifie que $P_D(A)=\frac{0{,}01}{0{,}025}=0{,}4$ et $P_D(B)=\frac{0{,}003}{0{,}025}=0{,}12$ ; la somme vaut $0{,}48+0{,}4+0{,}12=1$.

> **Conclusion.** On a $P_D(C)=\boxed{0.48}$.`,
    r`**Étape 1 — Calculer la probabilité de porter des lunettes.** 
Notons $F$ l'événement « le membre est une femme » et $L$ l'événement « il porte des lunettes ». Avec $P(F)=0{,}6$ et $P(\overline{F})=0{,}4$ :
$$P(L)=0{,}6\times0{,}2+0{,}4\times0{,}3=0{,}12+0{,}12=0{,}24.$$

**Étape 2 — Calculer $P(F\cap L)$.** 
$$P(F\cap L)=0{,}6\times0{,}2=0{,}12.$$

**Étape 3 — Appliquer la formule de Bayes et éliminer les autres propositions.** 
$$P_L(F)=\frac{P(F\cap L)}{P(L)}=\frac{0{,}12}{0{,}24}=0{,}5.$$
$0{,}2$ est $P_F(L)$ ; $0{,}3$ est $P_{\overline{F}}(L)$ ; $0{,}6$ est $P(F)$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}5$ ».`,
    r`**Étape 1 — Exprimer la valeur prédictive positive en fonction de $p$.** 
Soit $M$ l'événement « être malade » et $T$ « le test est positif ». On a $P(M)=p$, $P_M(T)=0{,}9$ et, par spécificité $0{,}9$, $P_{\overline{M}}(T)=0{,}1$. Donc :
$$P(T)=0{,}9p+0{,}1(1-p)=0{,}1+0{,}8p.$$

**Étape 2 — Écrire l'inégalité demandée.** 
$$P_T(M)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}9p}{0{,}1+0{,}8p}\ge\frac12.$$
Comme $0{,}1+0{,}8p>0$, on multiplie sans changer le sens :
$$0{,}9p\ge\frac12(0{,}1+0{,}8p)\iff0{,}9p\ge0{,}05+0{,}4p\iff0{,}5p\ge0{,}05\iff p\ge0{,}1.$$

**Étape 3 — Vérifier la borne.** 
Pour $p=0{,}1$, $P(T)=0{,}1+0{,}08=0{,}18$, $P(M\cap T)=0{,}09$ et $P_T(M)=\frac{0{,}09}{0{,}18}=\frac12$. La valeur minimale est bien $0{,}1$.

> **Conclusion.** La prévalence minimale vaut $\boxed{0.1}$.`,
    r`**Étape 1 — Calculer la probabilité d'obtenir une boule rouge.** 
Notons $R$ l'événement « la boule est rouge ». Avec les probabilités de choix des urnes :
$$P(R)=\frac12\times\frac25+\frac13\times\frac35+\frac16\times\frac45=\frac15+\frac15+\frac{2}{15}=\frac{3+3+2}{15}=\frac{8}{15}.$$

**Étape 2 — Calculer la contribution de l'urne $C$.** 
$$P(C\cap R)=\frac16\times\frac45=\frac{4}{30}=\frac{2}{15}.$$

**Étape 3 — Appliquer la formule de Bayes et éliminer les distracteurs.** 
$$P_R(C)=\frac{P(C\cap R)}{P(R)}=\frac{2/15}{8/15}=\frac14.$$
$\frac16$ est la probabilité a priori de choisir $C$ ; $\frac{2}{15}$ est $P(C\cap R)$ ; $\frac13$ ne correspond pas au quotient. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : la formule des probabilités totales montre que $P(B)=\sum_{k=1}^{n}P(A_k\cap B)=\sum_{k=1}^{n}P(A_k)P_{A_k}(B)$ pour $P(B)>0$. En divisant chaque terme par $P(B)$, on obtient $\sum_{k=1}^{n}P_B(A_k)=1$. A est vraie.
- B : on écrit $P_B(A_k)=\frac{P(A_k\cap B)}{P(B)}$, puis on remplace $P(B)$ par la formule des probabilités totales. B est vraie.

**Étape 2 — Vérifier C.** 
$P_B(A_k)$ est la probabilité de la cause $A_k$ après avoir observé $B$ : c'est bien la probabilité a posteriori. C est vraie.

**Étape 3 — Éliminer D.** 
La probabilité a posteriori $P_B(A_k)$ diffère en général de la probabilité a priori $P(A_k)$ : c'est tout l'intérêt de l'observation de $B$. Par exemple, avec $P(A_1)=0{,}2$, $P_{A_1}(B)=0{,}9$ et $P_{A_2}(B)=0{,}1$, on obtient $P_B(A_1)=\frac{0{,}18}{0{,}18+0{,}08}=0{,}69\neq0{,}2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A_1,\ldots,A_n$ forment une partition et $P(B)>0$, alors $\sum_{k=1}^{n}P_B(A_k)=1$. », la proposition B : « La formule de Bayes s'obtient en écrivant $P_B(A_k)=\frac{P(A_k\cap B)}{P(B)}$ puis en remplaçant $P(B)$ par la formule des probabilités totales. » et la proposition C : « La probabilité $P_B(A_k)$ est appelée probabilité a posteriori de la cause $A_k$. ».`,
    r`**Étape 1 — Calculer la probabilité d'être malade et positive aux deux tests.** 
Notons $M$ l'événement « être malade », $A$ « le premier test est positif » et $B$ « le second test est positif ». Les résultats des deux tests sont indépendants conditionnellement au statut de la personne, donc :
$$P(M\cap A\cap B)=P(M)P_M(A)P_M(B)=0{,}05\times0{,}95\times0{,}90=0{,}04275.$$

**Étape 2 — Calculer la probabilité d'être bien-portant et positive aux deux tests.** 
De même, $P(\overline{M})=0{,}95$, $P_{\overline{M}}(A)=0{,}10$ et $P_{\overline{M}}(B)=0{,}05$ :
$$P(\overline{M}\cap A\cap B)=0{,}95\times0{,}10\times0{,}05=0{,}00475.$$

**Étape 3 — Appliquer la formule de Bayes.** 
La probabilité d'être positive aux deux tests vaut $P(A\cap B)=0{,}04275+0{,}00475=0{,}0475$. Donc :
$$P_{A\cap B}(M)=\frac{P(M\cap A\cap B)}{P(A\cap B)}=\frac{0{,}04275}{0{,}0475}=0{,}9.$$

**Étape 4 — Interpréter.** 
Après deux tests positifs, la valeur prédictive atteint $90\,\%$, car les faux positifs des deux tests se cumulent beaucoup moins que les vrais positifs.

> **Conclusion.** La probabilité cherchée est $\boxed{0.9}$.`,
    r`**Étape 1 — Calculer les intersections avec le sport.** 
On note $F$ « l'élève est une fille » et $S$ « l'élève pratique un sport ». Alors $P(F)=0{,}6$, $P(\overline{F})=0{,}4$, donc :
$$P(F\cap S)=0{,}6\times0{,}4=0{,}24, \qquad P(\overline{F}\cap S)=0{,}4\times0{,}3=0{,}12.$$
La proposition A est vraie et la proposition D est vraie.

**Étape 2 — Calculer $P(S)$.** 
Par la formule des probabilités totales :
$$P(S)=P(F\cap S)+P(\overline{F}\cap S)=0{,}24+0{,}12=0{,}36.$$
La proposition B est vraie.

**Étape 3 — Éliminer la proposition C.** 
$$P_S(F)=\frac{P(F\cap S)}{P(S)}=\frac{0{,}24}{0{,}36}=\frac23,$$
et non $\frac35$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\text{fille et sport})=0{,}24$ », la proposition B : « $P(\text{sport})=0{,}36$ » et la proposition D : « $P(\text{garçon et sport})=0{,}12$ ».`,
  ],
  "1re-probabilites-conditionnelles-p10-s2": [
    r`**Étape 1 — Appliquer la définition de l'indépendance.** 
Deux événements $A$ et $B$ sont indépendants si et seulement si :
$$P(A\cap B)=P(A)P(B).$$

**Étape 2 — Calculer.** 
$$P(A\cap B)=0{,}5\times0{,}4=0{,}2.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}9$ est la somme $0{,}5+0{,}4$ ; $0{,}1$ est la différence $0{,}5-0{,}4$ ; $0{,}7$ est $P(A\cup B)=0{,}5+0{,}4-0{,}2$. Seule la proposition B donne le produit $0{,}2$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}2$ ».`,
    r`**Étape 1 — Écrire la définition pour trois événements.** 
Comme $A$, $B$, $C$ sont mutuellement indépendants, la probabilité de leur intersection est le produit des probabilités :
$$P(A\cap B\cap C)=P(A)P(B)P(C).$$

**Étape 2 — Remplacer et calculer.** 
$$P(A\cap B\cap C)=0{,}2\times0{,}5\times0{,}8=0{,}1\times0{,}8=0{,}08.$$

**Étape 3 — Vérifier l'ordre de grandeur.** 
Le produit $0{,}08$ est inférieur à chacune des probabilités $0{,}2$, $0{,}5$ et $0{,}8$, ce qui est cohérent pour une intersection.

> **Conclusion.** On a $P(A\cap B\cap C)=\boxed{0.08}$.`,
    r`**Étape 1 — Passer par les événements contraires.** 
Pour trois événements mutuellement indépendants, les événements $\overline{A}$, $\overline{B}$, $\overline{C}$ sont aussi mutuellement indépendants. Donc :
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C)).$$

**Étape 2 — Calculer la probabilité de l'intersection des contraires.** 
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=\frac12\times\frac12\times\frac12=\frac18.$$

**Étape 3 — Utiliser De Morgan.** 
L'événement $A\cup B\cup C$ est le contraire de $\overline{A}\cap\overline{B}\cap\overline{C}$, donc :
$$P(A\cup B\cup C)=1-\frac18=\frac78.$$
$\frac18$ est la probabilité qu'aucun événement ne se produise ; $\frac12$ et $\frac34$ ne correspondent pas au calcul. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac78$ ».`,
    r`**Étape 1 — Écrire la formule de l'union.** 
Pour deux événements quelconques :
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

**Étape 2 — Exploiter l'indépendance.** 
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)P(B)=0{,}6\times0{,}5=0{,}3$. Ainsi :
$$P(A\cup B)=0{,}6+0{,}5-0{,}3=0{,}8.$$

**Étape 3 — Contrôler par les contraires.** 
$P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})=0{,}4\times0{,}5=0{,}2$, d'où $P(A\cup B)=1-0{,}2=0{,}8$. Les deux méthodes concordent.

> **Conclusion.** On a $P(A\cup B)=\boxed{0.8}$.`,
    r`**Étape 1 — Vérifier la définition et la proposition A.** 
Pour trois événements, l'indépendance mutuelle demande les trois égalités deux à deux et l'égalité pour la triple intersection, soit quatre égalités. A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : si les quatre égalités sont vraies, les trois premières donnent l'indépendance deux à deux. B est vraie.
- C : l'indépendance deux à deux ne suffit pas ; le contre-exemple des deux pièces le montre. C est fausse.

**Étape 3 — Vérifier D.** 
Pour $n$ événements, il faut vérifier une égalité pour chaque partie d'au moins deux indices. Il y a $2^n$ parties au total, dont $n$ singletons et la partie vide, soit $2^n-n-1$ égalités. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour trois événements $A,B,C$, l'indépendance mutuelle exige les quatre égalités $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$ et $P(A\cap B\cap C)=P(A)P(B)P(C)$. », la proposition B : « Si $A,B,C$ sont mutuellement indépendants, alors ils sont deux à deux indépendants. » et la proposition D : « L'indépendance mutuelle de $n$ événements exige $2^n-n-1$ égalités. ».`,
    r`**Étape 1 — Utiliser l'indépendance mutuelle.** 
Pour trois événements mutuellement indépendants :
$$P(A\cap B\cap C)=P(A)P(B)P(C).$$

**Étape 2 — Isoler $P(C)$.** 
$$P(C)=\frac{P(A\cap B\cap C)}{P(A)P(B)}=\frac{1/12}{(1/2)\times(1/3)}=\frac{1/12}{1/6}=\frac12.$$

**Étape 3 — Éliminer les autres propositions.** 
En remplaçant $P(C)$ par $\frac13$, on obtiendrait $P(A\cap B\cap C)=\frac{1}{18}$ ; par $\frac14$, on obtiendrait $\frac{1}{24}$ ; par $\frac16$, on obtiendrait $\frac{1}{36}$. Seule la proposition A donne $\frac{1}{12}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Passer aux événements contraires.** 
Les événements $\overline{A_1}$, $\overline{A_2}$, $\overline{A_3}$, $\overline{A_4}$ sont mutuellement indépendants et chacun a pour probabilité $\frac12$. Donc la probabilité qu'aucun des $A_i$ ne se produise est :
$$P(\overline{A_1}\cap\overline{A_2}\cap\overline{A_3}\cap\overline{A_4})=\left(\frac12\right)^4=\frac{1}{16}.$$

**Étape 2 — Utiliser l'événement contraire.** 
L'événement « au moins l'un des $A_i$ se produit » est le contraire de « aucun ne se produit ». Sa probabilité vaut :
$$1-\frac{1}{16}=\frac{15}{16}=0{,}9375.$$

**Étape 3 — Vérifier.** 
La probabilité est proche de $1$, ce qui est cohérent : sur quatre essais équilibrés, il est très probable d'obtenir au moins un succès.

> **Conclusion.** La probabilité vaut $\boxed{0.9375}$.`,
    r`**Étape 1 — Utiliser l'indépendance avec le contraire.** 
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont aussi. Donc :
$$P(A\cap\overline{B})=P(A)P(\overline{B}).$$

**Étape 2 — Calculer $P(\overline{B})$ puis le produit.** 
$P(\overline{B})=1-0{,}5=0{,}5$, d'où :
$$P(A\cap\overline{B})=0{,}3\times0{,}5=0{,}15.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}35$ serait $P(A\cup B)$ si l'on oubliait l'intersection ; $0{,}2$ ne correspond pas au calcul ; $0{,}3$ est $P(A)$. Seule la proposition C donne $0{,}15$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}15$ ».`,
    r`**Étape 1 — Écrire les trois cas disjoints.** 
« Exactement un des trois se produit » est la réunion disjointe des événements « $A$ seul », « $B$ seul » et « $C$ seul ». Par indépendance mutuelle :
$$P(A\text{ seul})=P(A)P(\overline{B})P(\overline{C})=0{,}5\times0{,}6\times0{,}75=0{,}225,$$
$$P(B\text{ seul})=P(\overline{A})P(B)P(\overline{C})=0{,}5\times0{,}4\times0{,}75=0{,}15,$$
$$P(C\text{ seul})=P(\overline{A})P(\overline{B})P(C)=0{,}5\times0{,}6\times0{,}25=0{,}075.$$

**Étape 2 — Additionner.** 
$$0{,}225+0{,}15+0{,}075=0{,}45.$$

**Étape 3 — Contrôler.** 
La somme des probabilités des quatre nombres de succès possibles vaut $1$ ; la valeur $0{,}45$ est plausible et strictement comprise entre $0$ et $1$.

> **Conclusion.** La probabilité vaut $\boxed{0.45}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $P(A\cap B)=P(A)P(B)=\frac12\times\frac13=\frac16$. A est vraie.
- B : $P(A\cap B\cap C)=P(A)P(B)P(C)=\frac12\times\frac13\times\frac14=\frac{1}{24}$. B est vraie.

**Étape 2 — Vérifier C.** 
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)=\frac12+\frac13-\frac16=\frac{3+2-1}{6}=\frac46=\frac23.$$
C est vraie.

**Étape 3 — Éliminer D.** 
Par les événements contraires :
$$P(A\cup B\cup C)=1-\frac12\times\frac23\times\frac34=1-\frac14=\frac34=\frac{18}{24}\neq\frac{23}{24}.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=\frac16$ », la proposition B : « $P(A\cap B\cap C)=\frac{1}{24}$ » et la proposition C : « $P(A\cup B)=\frac23$ ».`,
    r`**Étape 1 — Décrire les issues équiprobables.** 
Les deux pièces équilibrées et indépendantes donnent quatre issues équiprobables : $PP$, $PF$, $FP$, $FF$, de probabilité $\frac14$ chacune. Les événements sont :
$$A=\{PP,PF\}, \qquad B=\{PP,FP\}, \qquad C=\{PF,FP\},$$
d'où $P(A)=P(B)=P(C)=\frac12$.

**Étape 2 — Vérifier les indépendances deux à deux.** 
$$A\cap B=\{PP\},\quad A\cap C=\{PF\},\quad B\cap C=\{FP\},$$
donc chaque intersection a pour probabilité $\frac14$, égale au produit $\frac12\times\frac12$. Ainsi $A$, $B$, $C$ sont deux à deux indépendants.

**Étape 3 — Tester l'indépendance mutuelle et éliminer les autres propositions.** 
$A\cap B\cap C=\varnothing$, donc $P(A\cap B\cap C)=0$, qui diffère de $P(A)P(B)P(C)=\frac18$. Ils ne sont pas mutuellement indépendants. $A$ et $B$ sont bien indépendants, et $P(A\cap B\cap C)=0\neq\frac18$. Seule la proposition B décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition B : « $A$, $B$ et $C$ sont deux à deux indépendants mais pas mutuellement indépendants. ».`,
    r`**Étape 1 — Énumérer les cas d'exactement deux succès.** 
Il y a trois configurations disjointes : $A\cap B\cap\overline{C}$, $A\cap\overline{B}\cap C$ et $\overline{A}\cap B\cap C$. Par indépendance mutuelle, leurs probabilités sont :
$$P(A\cap B\cap\overline{C})=0{,}6\times0{,}5\times0{,}6=0{,}18,$$
$$P(A\cap\overline{B}\cap C)=0{,}6\times0{,}5\times0{,}4=0{,}12,$$
$$P(\overline{A}\cap B\cap C)=0{,}4\times0{,}5\times0{,}4=0{,}08.$$

**Étape 2 — Additionner les trois cas disjoints.** 
$$P(\text{exactement deux})=0{,}18+0{,}12+0{,}08=0{,}38.$$

**Étape 3 — Contrôler.** 
La probabilité d'exactement un succès vaut $0{,}6\times0{,}5\times0{,}6+\cdots$ et celle de trois succès vaut $0{,}12$ ; le total de toutes les issues doit être $1$, ce qui est cohérent avec $0{,}38$.

> **Conclusion.** La probabilité vaut $\boxed{0.38}$.`,
    r`**Étape 1 — Traduire « aucun ne se produit ».** 
Si $A$, $B$, $C$ sont mutuellement indépendants, alors leurs contraires le sont aussi. La probabilité qu'aucun ne se produise est donc :
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-p)^3.$$

**Étape 2 — Résoudre l'équation.** 
On sait que $(1-p)^3=\frac18$. Comme $1-p\ge0$, on en déduit :
$$1-p=\sqrt[3]{\frac18}=\frac12, \qquad\text{donc}\qquad p=\frac12.$$

**Étape 3 — Éliminer les autres propositions.** 
$p=\frac14$ donnerait $(\frac34)^3=\frac{27}{64}$ ; $p=\frac34$ donnerait $(\frac14)^3=\frac{1}{64}$ ; $p=\frac18$ donnerait $(\frac78)^3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Décrire la condition de fonctionnement.** 
Le système fonctionne si exactement deux composants fonctionnent, ou si les trois fonctionnent. Chaque composant fonctionne avec la probabilité $1-0{,}1=0{,}9$.

**Étape 2 — Calculer les deux types de cas.** 
- Exactement deux fonctionnent : il y a $3$ choix du composant en panne, donc $3\times0{,}9^2\times0{,}1=0{,}243$.
- Les trois fonctionnent : $0{,}9^3=0{,}729$.

**Étape 3 — Additionner et vérifier par le complémentaire.** 
$$P(\text{fonctionne})=0{,}243+0{,}729=0{,}972.$$
Par le complémentaire : le système ne fonctionne pas si $0$ ou $1$ composant fonctionne, soit $0{,}1^3+3\times0{,}9\times0{,}1^2=0{,}001+0{,}027=0{,}028$, et $1-0{,}028=0{,}972$.

> **Conclusion.** La probabilité que le système fonctionne vaut $\boxed{0.972}$.`,
    r`**Étape 1 — Reconnaître trois épreuves indépendantes.** 
Les trois dés sont indépendants et chacun donne $6$ avec la probabilité $\frac16$. On cherche la probabilité d'exactement deux succès parmi trois épreuves de même paramètre.

**Étape 2 — Choisir les deux dés et calculer.** 
Il y a $\binom32=3$ façons de choisir les deux dés qui donnent $6$. Pour chacune, la probabilité est $\left(\frac16\right)^2\times\frac56$. Donc :
$$P(\text{exactement deux six})=3\times\frac{1}{36}\times\frac56=\frac{15}{216}=\frac{5}{72}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{1}{216}$ correspond aux trois dés donnant $6$ ; $\frac{5}{36}$ oublie le facteur $3$ ; $\frac{1}{72}$ ne correspond pas au calcul. Seule la proposition D donne $\frac{5}{72}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5}{72}$ ».`,
    r`**Étape 1 — Écrire l'événement complémentaire.** 
La probabilité d'obtenir au moins une fois Pile en $n$ lancers est le complément de la probabilité d'obtenir $n$ fois Face :
$$P(\text{au moins un Pile})=1-\left(\frac12\right)^n.$$

**Étape 2 — Traduire la condition.** 
On veut $1-\left(\frac12\right)^n>0{,}99$, c'est-à-dire :
$$\left(\frac12\right)^n<0{,}01 \iff 2^n>100.$$

**Étape 3 — Trouver le plus petit entier.** 
On a $2^6=64<100$ et $2^7=128>100$. Le plus petit entier convenable est donc $n=7$. Pour $n=7$, la probabilité vaut $1-\frac{1}{128}=\frac{127}{128}\approx0{,}992$.

> **Conclusion.** Le plus petit nombre de pièces est $\boxed{7}$.`,
    r`**Étape 1 — Écrire les trois cas d'exactement un événement.** 
Les cas « $A$ seul », « $B$ seul » et « $C$ seul » sont disjoints. Par indépendance mutuelle :
$$P(A\text{ seul})=\frac12\times\frac23\times\frac34=\frac14,$$
$$P(B\text{ seul})=\frac12\times\frac13\times\frac34=\frac18,$$
$$P(C\text{ seul})=\frac12\times\frac23\times\frac14=\frac{1}{12}.$$

**Étape 2 — Additionner.** 
$$\frac14+\frac18+\frac{1}{12}=\frac{6+3+2}{24}=\frac{11}{24}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac14$, $\frac18$ et $\frac{1}{12}$ sont les trois probabilités partielles et non leur somme. Seule la proposition C donne $\frac{11}{24}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{11}{24}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Par indépendance mutuelle des quatre événements :
- A : $P(A\cap B\cap C\cap D)=\frac12\times\frac13\times\frac14\times\frac15=\frac{1}{120}$. A est vraie.
- B : $P(A\cap B\cap C)=\frac12\times\frac13\times\frac14=\frac{1}{24}$. B est vraie.

**Étape 2 — Éliminer C.** 
Les contraires $\overline{A}$ et $\overline{B}$ sont indépendants, donc :
$$P(\overline{A}\cap\overline{B})=\left(1-\frac12\right)\left(1-\frac13\right)=\frac12\times\frac23=\frac13\neq\frac14.$$
C est fausse.

**Étape 3 — Vérifier D.** 
Par De Morgan et l'indépendance des contraires :
$$P(A\cup B\cup C\cup D)=1-\frac12\times\frac23\times\frac34\times\frac45=1-\frac15=\frac45.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B\cap C\cap D)=\frac{1}{120}$ », la proposition B : « $P(A\cap B\cap C)=\frac{1}{24}$ » et la proposition D : « $P(A\cup B\cup C\cup D)=\frac45$ ».`,
    r`**Étape 1 — Décomposer en cas disjoints.** 
Réussir au moins deux lancers francs sur trois, c'est réussir exactement deux lancers ou les trois. Chaque lancer est indépendant et réussi avec la probabilité $0{,}8$.

**Étape 2 — Calculer les probabilités.** 
- Exactement deux réussites : il y a $\binom32=3$ placements de l'échec, d'où $3\times0{,}8^2\times0{,}2=3\times0{,}64\times0{,}2=0{,}384$.
- Trois réussites : $0{,}8^3=0{,}512$.

**Étape 3 — Additionner.** 
$$P(\text{au moins deux réussites})=0{,}384+0{,}512=0{,}896.$$
On peut contrôler par le complémentaire : $P(0\text{ ou }1\text{ réussite})=0{,}2^3+3\times0{,}8\times0{,}2^2=0{,}008+0{,}096=0{,}104$, et $1-0{,}104=0{,}896$.

> **Conclusion.** La probabilité vaut $\boxed{0.896}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Si $A$, $B$, $C$ sont mutuellement indépendants, alors :
$$P(A\cap(B\cup C))=P(A\cap B)+P(A\cap C)-P(A\cap B\cap C).$$
Or $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$ et $P(A\cap B\cap C)=P(A)P(B)P(C)$. Donc :
$$P(A\cap(B\cup C))=P(A)\bigl(P(B)+P(C)-P(B\cap C)\bigr)=P(A)P(B\cup C).$$
A et $B\cup C$ sont indépendants. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : en remplaçant $A$ par $\overline{A}$, la propriété de stabilité par événement contraire donne l'indépendance mutuelle de $\overline{A}$, $B$, $C$. B est vraie.
- C : $P((A\cap B)\cap C)=P(A)P(B)P(C)$ et $P(A\cap B)P(C)=P(A)P(B)P(C)$, donc $A\cap B$ et $C$ sont indépendants. C est vraie.

**Étape 3 — Éliminer D.** 
Trois événements mutuellement indépendants exigent les trois égalités deux à deux et l'égalité de la triple intersection, soit quatre égalités. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $A$ et $B\cup C$ sont indépendants. », la proposition B : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $B$, $C$ sont mutuellement indépendants. » et la proposition C : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $A\cap B$ et $C$ sont indépendants. ».`,
  ],
  "1re-probabilites-conditionnelles-p10-s3": [
    r`**Étape 1 — Utiliser la stabilité par événement contraire.** 
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont aussi indépendants. Donc :
$$P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})=(1-P(A))(1-P(B)).$$

**Étape 2 — Remplacer les valeurs.** 
$$P(\overline{A}\cap\overline{B})=0{,}2\times0{,}3=0{,}06.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}56$ est $P(A)P(B)$ ; $0{,}44$ est $P(A\cup B)$ ; $0{,}14$ est $P(A\cap\overline{B})$. Seule la proposition A donne $0{,}06$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}06$ ».`,
    r`**Étape 1 — Passer aux événements contraires.** 
Les événements $\overline{A}$, $\overline{B}$, $\overline{C}$ sont mutuellement indépendants. Donc leur intersection a pour probabilité le produit de leurs probabilités :
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-0{,}2)(1-0{,}3)(1-0{,}5).$$

**Étape 2 — Calculer.** 
$$0{,}8\times0{,}7\times0{,}5=0{,}56\times0{,}5=0{,}28.$$

**Étape 3 — Contrôler.** 
La probabilité qu'aucun des trois événements ne se produise vaut $0{,}28$. La probabilité qu'au moins l'un se produise vaut donc $1-0{,}28=0{,}72$, valeur cohérente.

> **Conclusion.** On a $P(\overline{A}\cap\overline{B}\cap\overline{C})=\boxed{0.28}$.`,
    r`**Étape 1 — Utiliser l'indépendance avec le contraire.** 
Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. Ainsi :
$$P(\overline{A}\cap B)=P(\overline{A})P(B).$$

**Étape 2 — Calculer.** 
$P(\overline{A})=1-0{,}4=0{,}6$, donc :
$$P(\overline{A}\cap B)=0{,}6\times0{,}6=0{,}36.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}24$ est $P(A\cap B)$ ; $0{,}16$ est $P(\overline{A}\cap\overline{B})$ ; $0{,}4$ est $P(A)$. Seule la proposition C donne $0{,}36$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}36$ ».`,
    r`**Étape 1 — Passer à l'événement contraire.** 
« Au moins l'un des trois événements se produit » est le contraire de « aucun des trois ne se produit ». Comme les événements sont mutuellement indépendants :
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-0{,}1)^3=0{,}9^3=0{,}729.$$

**Étape 2 — Calculer la probabilité demandée.** 
$$P(A\cup B\cup C)=1-0{,}729=0{,}271.$$

**Étape 3 — Vérifier.** 
La valeur est bien comprise entre $0$ et $1$ et relativement faible, car chaque événement n'a que $10\,\%$ de chances de se produire.

> **Conclusion.** La probabilité vaut $\boxed{0.271}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. En remplaçant $A$ par son contraire, on obtient $P(\overline{A}\cap B)=P(\overline{A})P(B)$, donc $\overline{A}$ et $B$ sont indépendants. A est vraie.

**Étape 2 — Vérifier B et D.** 
La propriété de stabilité s'applique en remplaçant les événements un à un par leurs contraires : $\overline{A}$, $\overline{B}$, $\overline{C}$ sont mutuellement indépendants. B est vraie. Pour la même raison :
$$P(\overline{A}\cap\overline{B}\cap\overline{C})=P(\overline{A})P(\overline{B})P(\overline{C})=(1-P(A))(1-P(B))(1-P(C)).$$
D est vraie.

**Étape 3 — Éliminer C.** 
Le bon produit est $(1-P(A))(1-P(B))$ et non $P(A)P(B)$. Par exemple avec $P(A)=P(B)=\frac12$, le premier vaut $\frac14$ et le second aussi, mais avec $P(A)=0{,}8$ et $P(B)=0{,}7$ ils valent respectivement $0{,}06$ et $0{,}56$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. », la proposition B : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $\overline{B}$, $\overline{C}$ sont mutuellement indépendants. » et la proposition D : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C))$. ».`,
    r`**Étape 1 — Appliquer la propriété aux quatre contraires.** 
Les quatre événements contraires sont mutuellement indépendants et chacun a pour probabilité $1-\frac13=\frac23$. Donc :
$$P(\overline{A_1}\cap\overline{A_2}\cap\overline{A_3}\cap\overline{A_4})=\left(\frac23\right)^4.$$

**Étape 2 — Calculer.** 
$$\left(\frac23\right)^4=\frac{2^4}{3^4}=\frac{16}{81}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{1}{81}$ correspond à $(\frac13)^4$ ; $\frac{65}{81}$ est $1-\frac{16}{81}$, probabilité qu'au moins un événement se produise ; $\frac{8}{81}$ ne correspond pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{16}{81}$ ».`,
    r`**Étape 1 — Passer par les événements contraires.** 
Pour quatre événements mutuellement indépendants de probabilité $0{,}2$, la probabilité qu'aucun ne se produise vaut :
$$P(\overline{A_1}\cap\cdots\cap\overline{A_4})=(1-0{,}2)^4=0{,}8^4.$$

**Étape 2 — Calculer.** 
$$0{,}8^4=0{,}4096,$$
donc la probabilité qu'au moins l'un se produise est :
$$1-0{,}4096=0{,}5904.$$

**Étape 3 — Vérifier.** 
La valeur est comprise entre $0$ et $1$ et supérieure à la probabilité d'un seul événement ($0{,}2$), ce qui est cohérent puisque l'on considère la réunion de quatre événements.

> **Conclusion.** La probabilité vaut $\boxed{0.5904}$.`,
    r`**Étape 1 — Utiliser De Morgan.** 
L'événement $\overline{A}\cup\overline{B}$ est le contraire de $A\cap B$. Donc :
$$P(\overline{A}\cup\overline{B})=1-P(A\cap B).$$

**Étape 2 — Exploiter l'indépendance.** 
$P(A\cap B)=P(A)P(B)=0{,}9\times0{,}5=0{,}45$, d'où :
$$P(\overline{A}\cup\overline{B})=1-0{,}45=0{,}55.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}45$ est $P(A\cap B)$ ; $0{,}05$ est $P(\overline{A}\cap B)$ ; $0{,}5$ est $P(B)$. Seule la proposition D donne $0{,}55$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}55$ ».`,
    r`**Étape 1 — Traduire le fonctionnement du système.** 
Les quatre composants sont en série : le système fonctionne si les quatre fonctionnent. Les pannes étant indépendantes, les événements « le composant $i$ fonctionne » sont mutuellement indépendants.

**Étape 2 — Multiplier les probabilités.** 
Chaque composant fonctionne avec la probabilité $0{,}9$, donc :
$$P(\text{système fonctionne})=0{,}9^4=0{,}6561.$$

**Étape 3 — Interpréter.** 
La probabilité de panne du système vaut $1-0{,}6561=0{,}3439$ : malgré la fiabilité de chaque composant, la mise en série augmente le risque de panne globale.

> **Conclusion.** La probabilité que le système fonctionne vaut $\boxed{0.6561}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : par la propriété des contraires, $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-0{,}4)(1-0{,}5)(1-0{,}2)=0{,}6\times0{,}5\times0{,}8=0{,}24$. A est vraie.
- B : $P(A\cup B\cup C)=1-P(\overline{A}\cap\overline{B}\cap\overline{C})=1-0{,}24=0{,}76$. B est vraie.

**Étape 2 — Éliminer C.** 
$P(\overline{A}\cap B)=P(\overline{A})P(B)=0{,}6\times0{,}5=0{,}3$, et non $0{,}2$. C est fausse.

**Étape 3 — Vérifier D.** 
$P(A\cap\overline{B}\cap C)=P(A)P(\overline{B})P(C)=0{,}4\times0{,}5\times0{,}2=0{,}04$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\overline{A}\cap\overline{B}\cap\overline{C})=0{,}24$ », la proposition B : « $P(A\cup B\cup C)=0{,}76$ » et la proposition D : « $P(A\cap\overline{B}\cap C)=0{,}04$ ».`,
    r`**Étape 1 — Considérer l'événement complémentaire.** 
« Au moins un des trois témoins dit la vérité » est le contraire de « aucun des trois ne dit la vérité ». Les événements « le témoin $i$ dit la vérité » sont mutuellement indépendants, donc leurs contraires aussi.

**Étape 2 — Calculer la probabilité qu'aucun ne dise la vérité.** 
Chaque témoin ment avec la probabilité $1-0{,}8=0{,}2$, donc :
$$P(\text{aucun ne dit la vérité})=0{,}2^3=0{,}008.$$

**Étape 3 — Prendre le contraire.** 
$$P(\text{au moins un dit la vérité})=1-0{,}008=0{,}992.$$
$0{,}512$ est $0{,}8^3$ ; $0{,}488$ est $1-0{,}512$ ; $0{,}008$ est la probabilité qu'aucun ne dise la vérité. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}992$ ».`,
    r`**Étape 1 — Écrire l'événement contraire.** 
« Au moins une alarme se déclenche » est le contraire de « aucune alarme ne se déclenche ». Chaque alarme ne se déclenche pas avec la probabilité $0{,}1$, et les alarmes sont indépendantes.

**Étape 2 — Calculer la probabilité qu'aucune ne se déclenche.** 
$$P(\text{aucune alarme})=0{,}1^4=0{,}0001.$$

**Étape 3 — Conclure.** 
$$P(\text{au moins une alarme})=1-0{,}0001=0{,}9999.$$
Le résultat est très proche de $1$, ce qui est attendu avec quatre alarmes fiables et indépendantes.

> **Conclusion.** La probabilité vaut $\boxed{0.9999}$.`,
    r`**Étape 1 — Passer à l'événement contraire.** 
« Au moins un dé donne 6 » est le contraire de « aucun dé ne donne 6 ». Pour un dé, la probabilité de ne pas obtenir 6 est $\frac56$. Les trois dés étant indépendants :
$$P(\text{aucun six})=\left(\frac56\right)^3=\frac{125}{216}.$$

**Étape 2 — Calculer la probabilité demandée.** 
$$P(\text{au moins un six})=1-\frac{125}{216}=\frac{91}{216}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{125}{216}$ est la probabilité de n'obtenir aucun six ; $\frac12$ et $\frac{215}{216}$ ne correspondent pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{91}{216}$ ».`,
    r`**Étape 1 — Traduire « au moins une livraison échoue ».** 
C'est le contraire de « les trois livraisons réussissent ». Les trois livraisons sont indépendantes, donc la probabilité que toutes réussissent est le produit des trois probabilités de réussite :
$$P(\text{toutes réussissent})=0{,}9\times0{,}8\times0{,}7=0{,}72\times0{,}7=0{,}504.$$

**Étape 2 — Prendre le contraire.** 
$$P(\text{au moins une échoue})=1-0{,}504=0{,}496.$$

**Étape 3 — Interpréter.** 
La probabilité d'au moins une livraison échouée vaut près de $50\,\%$, même si chaque livraison réussit avec une forte probabilité : la multiplication des étapes augmente le risque d'au moins un incident.

> **Conclusion.** La probabilité vaut $\boxed{0.496}$.`,
    r`**Étape 1 — Utiliser la stabilité par événement contraire.** 
Les événements $A$, $B$, $\overline{C}$ sont mutuellement indépendants, donc :
$$P(A\cap B\cap\overline{C})=P(A)P(B)P(\overline{C}).$$

**Étape 2 — Remplacer les valeurs.** 
$P(\overline{C})=1-\frac14=\frac34$, d'où :
$$P(A\cap B\cap\overline{C})=\frac12\times\frac13\times\frac34=\frac{3}{24}=\frac18.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{1}{24}$ correspond à $P(A\cap B\cap C)$ ; $\frac14$ est $P(C)$ ; $\frac{1}{12}$ est $P(A\cap\overline{B}\cap C)$ ou un produit partiel erroné. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac18$ ».`,
    r`**Étape 1 — Écrire l'événement contraire.** 
La probabilité d'obtenir au moins un 6 en $n$ lancers est :
$$P(\text{au moins un 6})=1-\left(\frac56\right)^n.$$

**Étape 2 — Traduire la condition.** 
On veut $1-\left(\frac56\right)^n>0{,}99$, soit :
$$\left(\frac56\right)^n<0{,}01.$$
En prenant les logarithmes, $\ln\left(\frac56\right)<0$, donc l'inégalité s'inverse :
$$n>\frac{\ln0{,}01}{\ln(5/6)}\approx\frac{-4{,}605}{-0{,}1823}\approx25{,}26.$$

**Étape 3 — Vérifier les entiers voisins.** 
Pour $n=25$, $(5/6)^{25}\approx0{,}01048>0{,}01$, donc la probabilité vaut environ $0{,}9895<0{,}99$. Pour $n=26$, $(5/6)^{26}\approx0{,}00874<0{,}01$, donc la probabilité vaut environ $0{,}9913>0{,}99$. Le plus petit entier est $26$.

> **Conclusion.** Le nombre minimal de lancers est $\boxed{26}$.`,
    r`**Étape 1 — Énumérer les trois cas d'exactement deux succès.** 
Les événements « exactement deux des trois se produisent » se décompose en trois cas disjoints :
$$A\cap B\cap\overline{C}, \qquad A\cap\overline{B}\cap C, \qquad \overline{A}\cap B\cap C.$$
Par indépendance mutuelle, y compris avec les contraires :
$$P(A\cap B\cap\overline{C})=0{,}9\times0{,}8\times0{,}3=0{,}216,$$
$$P(A\cap\overline{B}\cap C)=0{,}9\times0{,}2\times0{,}7=0{,}126,$$
$$P(\overline{A}\cap B\cap C)=0{,}1\times0{,}8\times0{,}7=0{,}056.$$

**Étape 2 — Additionner les trois probabilités.** 
$$0{,}216+0{,}126+0{,}056=0{,}398.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}504$ est $P(A\cap B\cap C)$ ; $0{,}216$, $0{,}126$ et $0{,}056$ sont les trois contributions partielles. Seule la proposition D donne $0{,}398$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}398$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-0{,}2)(1-0{,}5)(1-0{,}8)=0{,}8\times0{,}5\times0{,}2=0{,}08$. A est vraie.
- B : $P(A\cup B\cup C)=1-P(\overline{A}\cap\overline{B}\cap\overline{C})=1-0{,}08=0{,}92$. B est vraie.

**Étape 2 — Éliminer C.** 
$P(\overline{A}\cap B)=P(\overline{A})P(B)=0{,}8\times0{,}5=0{,}4$, et non $0{,}2$. C est fausse.

**Étape 3 — Vérifier D.** 
$P(A\cap B\cap\overline{C})=P(A)P(B)P(\overline{C})=0{,}2\times0{,}5\times0{,}2=0{,}02$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\overline{A}\cap\overline{B}\cap\overline{C})=0{,}08$ », la proposition B : « $P(A\cup B\cup C)=0{,}92$ » et la proposition D : « $P(A\cap B\cap\overline{C})=0{,}02$ ».`,
    r`**Étape 1 — Passer par l'événement contraire.** 
Le système fonctionne si au moins deux composants fonctionnent. Il ne fonctionne donc pas si aucun ou un seul composant fonctionne. Calculons cette probabilité d'échec.

**Étape 2 — Calculer la probabilité qu'exactement un composant fonctionne.** 
Les composants fonctionnent avec les probabilités $0{,}9$, $0{,}8$, $0{,}7$, $0{,}6$ et sont indépendants. La probabilité qu'aucun ne fonctionne vaut :
$$P(0\text{ fonctionne})=0{,}1\times0{,}2\times0{,}3\times0{,}4=0{,}0024.$$
Pour exactement un composant fonctionnel, on additionne les quatre cas :
$$0{,}9\times0{,}2\times0{,}3\times0{,}4=0{,}0216,$$
$$0{,}1\times0{,}8\times0{,}3\times0{,}4=0{,}0096,$$
$$0{,}1\times0{,}2\times0{,}7\times0{,}4=0{,}0056,$$
$$0{,}1\times0{,}2\times0{,}3\times0{,}6=0{,}0036.$$
Leur somme vaut $0{,}0404$.

**Étape 3 — Conclure.** 
La probabilité d'échec vaut $0{,}0024+0{,}0404=0{,}0428$, donc :
$$P(\text{le système fonctionne})=1-0{,}0428=0{,}9572.$$

> **Conclusion.** La probabilité que le système fonctionne vaut $\boxed{0.9572}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Pour $n$ événements mutuellement indépendants, les événements contraires sont mutuellement indépendants, donc :
$$P(\overline{A_1}\cap\cdots\cap\overline{A_n})=\prod_{i=1}^{n}P(\overline{A_i})=\prod_{i=1}^{n}(1-P(A_i)).$$
A est vraie.

**Étape 2 — Éliminer B.** 
La formule correcte de la réunion est :
$$P(A_1\cup\cdots\cup A_n)=1-\prod_{i=1}^{n}(1-P(A_i)),$$
et non $1-\prod_{i=1}^{n}P(A_i)$. Par exemple, pour deux événements de probabilité $\frac12$, la première formule donne $\frac34$ et la seconde $\frac34$ par coïncidence, mais pour $P(A)=0{,}9$ et $P(B)=0{,}8$, la seconde donnerait $1-0{,}72=0{,}28$, valeur inférieure à $P(A)$, ce qui est impossible. B est fausse.

**Étape 3 — Vérifier C et D.** 
- C : si $A$ et $B$ sont indépendants, alors $P(\overline{A}\cap\overline{B})=P(\overline{A})P(\overline{B})$, donc $\overline{A}$ et $\overline{B}$ sont indépendants. C est vraie.
- D : la propriété de stabilité par événement contraire s'applique à chaque événement séparément ; $\overline{A}$, $B$, $\overline{C}$ restent mutuellement indépendants. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\overline{A_1}\cap\cdots\cap\overline{A_n})=\prod_{i=1}^{n}(1-P(A_i))$ », la proposition C : « Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. » et la proposition D : « Si $A$, $B$, $C$ sont mutuellement indépendants, alors $\overline{A}$, $B$, $\overline{C}$ sont mutuellement indépendants. ».`,
  ],
  "1re-probabilites-conditionnelles-p10-s4": [
    r`**Étape 1 — Décrire l'événement conditionnant.** 
Les deux pièces étant équilibrées et indépendantes, les quatre issues $PP$, $PF$, $FP$, $FF$ sont équiprobables, de probabilité $\frac14$. L'événement $C$ « les deux résultats sont identiques » correspond à $\{PP,FF\}$, donc $P(C)=\frac12$.

**Étape 2 — Calculer l'intersection avec $C$.** 
$A\cap B=\{PP\}$, qui est inclus dans $C$. Donc :
$$P(A\cap B\cap C)=P(\{PP\})=\frac14.$$

**Étape 3 — Appliquer la définition d'une probabilité conditionnelle.** 
$$P_C(A\cap B)=\frac{P(A\cap B\cap C)}{P(C)}=\frac{1/4}{1/2}=\frac12.$$
$0$ est faux car $PP$ est compatible avec $C$ ; $\frac14$ est $P(A\cap B)$ et non la probabilité conditionnelle ; $1$ serait vrai pour $P_C(A\cap B)$ sachant que les deux pièces donnent Pile, ce qui n'est pas $C$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac12$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=0{,}5\times0{,}25=0{,}125$. Donc :
$$P(C)=P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}5+0{,}25-0{,}125=0{,}625.$$

**Étape 2 — Calculer l'intersection avec $C$.** 
L'événement $A\cap B$ est inclus dans $A\cup B=C$, donc $A\cap B\cap C=A\cap B$ et :
$$P(A\cap B\cap C)=0{,}125.$$

**Étape 3 — Appliquer la définition.** 
$$P_C(A\cap B)=\frac{0{,}125}{0{,}625}=\frac{125}{625}=\frac15=0{,}2.$$

> **Conclusion.** On a $P_C(A\cap B)=\boxed{0.2}$.`,
    r`**Étape 1 — Identifier les événements.** 
Sur un dé équilibré, $A=\{2,4,6\}$, $B=\{3,6\}$ et $C=\{1,2,3,4,5\}$. L'intersection $A\cap B=\{6\}$.

**Étape 2 — Vérifier l'indépendance initiale et calculer $P(C)$.** 
$P(A)=\frac12$, $P(B)=\frac13$ et $P(A\cap B)=\frac16=P(A)P(B)$ : $A$ et $B$ sont indépendants. De plus, $C$ contient cinq issues sur six, donc $P(C)=\frac56$.

**Étape 3 — Conditionner.** 
$A\cap B\cap C=\{6\}\cap\{1,2,3,4,5\}=\varnothing$, donc :
$$P_C(A\cap B)=\frac{P(A\cap B\cap C)}{P(C)}=0.$$
$\frac16$ est $P(A\cap B)$ et non la probabilité conditionnelle ; $\frac{2}{25}$ serait $P_C(A)P_C(B)$ et $\frac15$ est $P_C(B)$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
L'événement $C$ est la réunion disjointe de $A\cap\overline{B}$ et $\overline{A}\cap B$. Par indépendance :
$$P(A\cap\overline{B})=0{,}2\times0{,}5=0{,}1, \qquad P(\overline{A}\cap B)=0{,}8\times0{,}5=0{,}4.$$
Donc $P(C)=0{,}1+0{,}4=0{,}5$.

**Étape 2 — Calculer $P(A\cap C)$.** 
Si $C$ est réalisé et $A$ aussi, alors $B$ ne se produit pas : $A\cap C=A\cap\overline{B}$. Ainsi :
$$P(A\cap C)=0{,}1.$$

**Étape 3 — Appliquer la définition.** 
$$P_C(A)=\frac{P(A\cap C)}{P(C)}=\frac{0{,}1}{0{,}5}=0{,}2.$$
On peut vérifier que $P_C(B)=\frac{0{,}4}{0{,}5}=0{,}8$ et que $P_C(A\cap B)=0$ : sous $C$, les deux événements deviennent incompatibles.

> **Conclusion.** On a $P_C(A)=\boxed{0.2}$.`,
    r`**Étape 1 — Réfuter la proposition A.** 
L'indépendance n'est pas stable par conditionnement en général. Le contre-exemple des deux pièces avec $C$ « les deux résultats sont identiques » le montre : $P_C(A\cap B)=\frac12\neq\frac14=P_C(A)P_C(B)$. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : le même contre-exemple donne $P_C(A\cap B)=\frac12$ et $P_C(A)P_C(B)=\frac14$, valeurs différentes. B est vraie.
- C : si $P(C)=1$, alors $P_C(A)=P(A\cap C)=P(A)$, et de même pour $B$ et $A\cap B$, donc $P_C(A\cap B)=P(A\cap B)=P(A)P(B)=P_C(A)P_C(B)$. C est vraie.

**Étape 3 — Éliminer D.** 
D est exactement la négation de A et donc fausse : le conditionnement peut détruire l'indépendance.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $A$ et $B$ sont indépendants et $P(C)>0$, il est possible que $P_C(A\cap B)$ diffère de $P_C(A)P_C(B)$. » et la proposition C : « Si $A$ et $B$ sont indépendants et si $C$ est un événement de probabilité $1$, alors $A$ et $B$ restent indépendants conditionnellement à $C$. ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
L'événement $C$ « au moins une pièce donne Pile » est le contraire de « les deux pièces donnent Face », donc :
$$P(C)=1-\frac14=\frac34.$$

**Étape 2 — Calculer $P(A\cap C)$.** 
Si la première pièce donne Pile, alors au moins une pièce donne Pile : $A\subset C$, donc $A\cap C=A$ et :
$$P(A\cap C)=P(A)=\frac12.$$

**Étape 3 — Conditionner et éliminer les autres propositions.** 
$$P_C(A)=\frac{P(A\cap C)}{P(C)}=\frac{1/2}{3/4}=\frac23.$$
$\frac12$ est $P(A)$ et non $P_C(A)$ ; $\frac14$ est $P(A\cap B)$ ; $\frac13$ ne correspond pas au quotient. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac23$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
Par indépendance, $P(A\cap B)=0{,}5\times0{,}6=0{,}3$. Donc :
$$P(C)=P(A\cup B)=0{,}5+0{,}6-0{,}3=0{,}8.$$

**Étape 2 — Calculer l'intersection avec $C$.** 
Comme $A\cap B\subset A\cup B=C$ :
$$P(A\cap B\cap C)=P(A\cap B)=0{,}3.$$

**Étape 3 — Conditionner.** 
$$P_C(A\cap B)=\frac{0{,}3}{0{,}8}=\frac38=0{,}375.$$
On peut vérifier la dépendance conditionnelle : $P_C(A)=\frac{0{,}5}{0{,}8}=0{,}625$ et $P_C(B)=\frac{0{,}6}{0{,}8}=0{,}75$, dont le produit vaut $0{,}46875\neq0{,}375$.

> **Conclusion.** On a $P_C(A\cap B)=\boxed{0.375}$.`,
    r`**Étape 1 — Utiliser la définition de l'indépendance.** 
Les événements $A$ et $B$ sont indépendants, donc :
$$P(A\cap B)=P(A)P(B).$$

**Étape 2 — Calculer $P_A(B)$.** 
Par définition, si $P(A)>0$ :
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{P(A)P(B)}{P(A)}=P(B)=0{,}5.$$
Savoir que $A$ est réalisé ne modifie pas la probabilité de $B$.

**Étape 3 — Éliminer les autres propositions.** 
$0{,}2$ est $P(A\cap B)$ ; $0{,}4$ est $P(A)$ ; $0{,}8$ est $P(\overline{B})$ ou une valeur sans rapport. Seule la proposition B donne $0{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}5$ ».`,
    r`**Étape 1 — Calculer les probabilités conditionnelles sous $C$.** 
L'événement $C$ « les deux pièces donnent le même résultat » correspond à $\{PP,FF\}$, de probabilité $\frac12$. Sous $C$, les deux issues $PP$ et $FF$ sont équiprobables :
$$P_C(A)=P_C(B)=\frac12, \qquad P_C(A\cap B)=P_C(\{PP\})=\frac12.$$

**Étape 2 — Calculer le produit.** 
$$P_C(A)P_C(B)=\frac12\times\frac12=\frac14.$$

**Étape 3 — Faire la différence.** 
$$P_C(A\cap B)-P_C(A)P_C(B)=\frac12-\frac14=\frac14=0{,}25.$$
Cette différence positive montre que, conditionnellement à $C$, $A$ et $B$ sont fortement dépendants : savoir que la première pièce donne Pile force la seconde à donner Pile.

> **Conclusion.** L'écart vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Éliminer la proposition A.** 
L'indépendance n'est pas stable par conditionnement : le contre-exemple des deux pièces avec $C$ « les deux résultats sont identiques » donne $P_C(A\cap B)=\frac12\neq\frac14=P_C(A)P_C(B)$. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : si $C=A\cup B$ avec $A,B$ indépendants de probabilités $\frac12$, alors $P_C(A\cap B)=\frac13$ et $P_C(A)P_C(B)=\frac49$. L'égalité peut donc avoir lieu (par exemple si $C=\Omega$). B est vraie.
- C : le même exemple des deux pièces montre que l'inégalité peut avoir lieu. C est vraie.

**Étape 3 — Vérifier D.** 
Conditionner par l'événement certain $\Omega$ ne change rien : $P_\Omega(A\cap B)=P(A\cap B)=P(A)P(B)=P_\Omega(A)P_\Omega(B)$. Donc l'indépendance est conservée. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Il est possible que $P_C(A\cap B)=P_C(A)P_C(B)$. », la proposition C : « Il est possible que $P_C(A\cap B)\neq P_C(A)P_C(B)$. » et la proposition D : « Conditionner par l'événement certain $\Omega$ conserve l'indépendance de $A$ et $B$. ».`,
    r`**Étape 1 — Identifier les issues satisfaisant $C$.** 
L'événement $C$ « exactement une des deux pièces donne Pile » correspond aux issues $PF$ et $FP$, chacune de probabilité $\frac14$. Donc $P(C)=\frac12$.

**Étape 2 — Chercher l'intersection avec $A\cap B$.** 
L'événement $A\cap B$ correspond à l'issue $PP$, qui n'appartient pas à $C$. Ainsi $A\cap B\cap C=\varnothing$.

**Étape 3 — Conclure.** 
$$P_C(A\cap B)=\frac{P(A\cap B\cap C)}{P(C)}=0.$$
Sous $C$, $A$ et $B$ sont même incompatibles : $P_C(A)=P_C(B)=\frac12$ et $P_C(A\cap B)=0$. Les propositions $\frac14$, $\frac12$ et $1$ ne correspondent pas au calcul. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
$C=\overline{A}\cup\overline{B}=\overline{A\cap B}$. Comme $A$ et $B$ sont indépendants, $P(A\cap B)=0{,}4\times0{,}5=0{,}2$, donc :
$$P(C)=1-0{,}2=0{,}8.$$

**Étape 2 — Calculer $P(A\cap C)$.** 
L'événement $A\cap C$ signifie que $A$ se produit et que $A\cap B$ ne se produit pas, c'est-à-dire $A\cap\overline{B}$. Par indépendance :
$$P(A\cap C)=P(A\cap\overline{B})=P(A)P(\overline{B})=0{,}4\times0{,}5=0{,}2.$$

**Étape 3 — Appliquer la définition.** 
$$P_C(A)=\frac{P(A\cap C)}{P(C)}=\frac{0{,}2}{0{,}8}=0{,}25.$$

> **Conclusion.** On a $P_C(A)=\boxed{0.25}$.`,
    r`**Étape 1 — Calculer la probabilité de $C$.** 
La somme de deux dés est impaire lorsque les parités des deux dés sont différentes. Il y a $18$ issues favorables sur $36$, donc :
$$P(C)=\frac12.$$

**Étape 2 — Chercher l'intersection.** 
Si le premier dé est pair et le second pair, la somme est paire : $A\cap B$ est donc incompatible avec $C$. Ainsi :
$$P(A\cap B\cap C)=0.$$

**Étape 3 — Conclure et éliminer les autres propositions.** 
$$P_C(A\cap B)=\frac{0}{1/2}=0.$$
Sous $C$, les parités sont nécessairement différentes : $P_C(A)=P_C(B)=\frac12$ et $P_C(A\cap B)=0\neq\frac14=P_C(A)P_C(B)$. Les valeurs $\frac14$, $\frac12$ et $1$ ne conviennent pas. Seule la proposition A donne $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Décrire l'univers conditionnel.** 
La condition $C$ « le résultat est strictement supérieur à 2 » restreint les issues à $\{3,4,5,6\}$, équiprobables, donc $P(C)=\frac46=\frac23$.

**Étape 2 — Décrire $A\cup B$ dans cet univers.** 
$A=\{2,4,6\}$ et $B=\{3,6\}$, donc $A\cup B=\{2,3,4,6\}$. L'intersection avec l'univers conditionnel est :
$$(A\cup B)\cap C=\{3,4,6\}.$$

**Étape 3 — Calculer la probabilité conditionnelle.** 
$$P_C(A\cup B)=\frac{P((A\cup B)\cap C)}{P(C)}=\frac{3/6}{4/6}=\frac34=0{,}75.$$
On peut vérifier que $P_C(A)=\frac12$, $P_C(B)=\frac12$ et $P_C(A\cap B)=\frac14$, donc l'indépendance se conserve pour ce conditionnement particulier.

> **Conclusion.** On a $P_C(A\cup B)=\boxed{0.75}$.`,
    r`**Étape 1 — Décrire les issues de $C$.** 
L'événement $C$ « les résultats diffèrent » correspond à $\{PF,FP\}$, de probabilité $\frac12$. Sous $C$, ces deux issues sont équiprobables :
$$P_C(A)=\frac12 \quad(A\text{ correspond à }PF), \qquad P_C(B)=\frac12 \quad(B\text{ correspond à }FP).$$

**Étape 2 — Calculer $A\cap B$ sous $C$.** 
L'issue $PP$ n'appartient pas à $C$, donc $A\cap B\cap C=\varnothing$ et $P_C(A\cap B)=0$.

**Étape 3 — Tester les propositions.** 
$P_C(A\cap B)=0\neq\frac14=P_C(A)P_C(B)$, donc $A$ et $B$ ne sont pas indépendants sachant $C$. Les propositions A, B et D sont fausses ; seule la proposition C donne les deux probabilités conditionnelles égales à $\frac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $P_C(A)=\frac12$ et $P_C(B)=\frac12$. ».`,
    r`**Étape 1 — Décrire l'événement conditionnant.** 
Il y a $8$ issues équiprobables pour trois pièces. L'événement $C$ « au moins deux Piles » correspond à $PPP$, $PPF$, $PFP$, $FPP$, donc $P(C)=\frac48=\frac12$.

**Étape 2 — Calculer les probabilités conditionnelles sous $C$.** 
Parmi ces quatre issues :
- $A$ (la première donne Pile) est réalisé pour $PPP$, $PPF$, $PFP$, soit $P_C(A)=\frac34$ ;
- $B$ (la deuxième donne Pile) est réalisé pour $PPP$, $PPF$, $FPP$, soit $P_C(B)=\frac34$ ;
- $A\cap B$ est réalisé pour $PPP$ et $PPF$, soit $P_C(A\cap B)=\frac24=\frac12$.

**Étape 3 — Calculer l'écart.** 
$$P_C(A\cap B)-P_C(A)P_C(B)=\frac12-\frac34\times\frac34=\frac12-\frac{9}{16}=\frac{8-9}{16}=-\frac{1}{16}=-0{,}0625.$$
L'écart négatif signifie que, sous $C$, $A$ et $B$ sont négativement liés : savoir que la première pièce donne Pile rend moins probable que la deuxième donne aussi Pile, car il faut alors que la troisième donne Pile pour atteindre au moins deux Piles.

> **Conclusion.** L'écart vaut $\boxed{-0.0625}$.`,
    r`**Étape 1 — Décrire les issues de $C$.** 
Pour deux dés, la somme vaut $8$ pour les cinq issues $(2,6)$, $(3,5)$, $(4,4)$, $(5,3)$, $(6,2)$, équiprobables conditionnellement à $C$. Donc $P(C)=\frac{5}{36}$.

**Étape 2 — Calculer $P_C(A)$ et $P_C(B)$.** 
Parmi ces cinq issues, $A$ « le premier dé donne 6 » n'est réalisé que par $(6,2)$ :
$$P_C(A)=\frac{1/36}{5/36}=\frac15.$$
De même, $B$ « le second dé donne 6 » n'est réalisé que par $(2,6)$ :
$$P_C(B)=\frac15.$$

**Étape 3 — Multiplier et éliminer les autres propositions.** 
$$P_C(A)P_C(B)=\frac15\times\frac15=\frac{1}{25}.$$
En revanche $P_C(A\cap B)=0$, car la somme $12$ n'est pas $8$ ; $0$ serait donc la réponse pour l'intersection et non pour le produit. Les valeurs $\frac15$ et $\frac16$ ne conviennent pas. Seule la proposition B donne $\frac{1}{25}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{25}$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
Comme $A$ et $B$ sont indépendants, $P(A\cap B)=0{,}4\times0{,}5=0{,}2$. Donc :
$$P(C)=P(A\cup B)=0{,}4+0{,}5-0{,}2=0{,}7.$$
La proposition A est vraie.

**Étape 2 — Vérifier B et C.** 
L'événement $A\cap B$ est inclus dans $A\cup B=C$, donc $P(A\cap B\cap C)=P(A\cap B)=0{,}2$. Ainsi :
$$P_C(A\cap B)=\frac{0{,}2}{0{,}7}=\frac27.$$
B est vraie. De même, $A\subset C$, donc $P(A\cap C)=P(A)=0{,}4$ et :
$$P_C(A)=\frac{0{,}4}{0{,}7}=\frac47.$$
C est vraie.

**Étape 3 — Éliminer D.** 
$B\subset C$, donc $P_C(B)=\frac{P(B)}{P(C)}=\frac{0{,}5}{0{,}7}=\frac57$, et non $\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(C)=0{,}7$ », la proposition B : « $P_C(A\cap B)=\frac27$ » et la proposition C : « $P_C(A)=\frac47$ ».`,
    r`**Étape 1 — Calculer $P(C)$.** 
Les deux pièces sont indépendantes. La seule issue de $C$ « au plus une Pile » qui n'est pas réalisée est $PP$, de probabilité $0{,}5\times\frac13=\frac16$. Donc :
$$P(C)=1-\frac16=\frac56.$$

**Étape 2 — Calculer $P(A\cap C)$.** 
Pour que $A$ « la première donne Pile » et $C$ « au plus une Pile » soient réalisés simultanément, il faut que la première donne Pile et la seconde donne Face :
$$P(A\cap C)=0{,}5\times\left(1-\frac13\right)=\frac12\times\frac23=\frac13.$$

**Étape 3 — Appliquer la définition.** 
$$P_C(A)=\frac{P(A\cap C)}{P(C)}=\frac{1/3}{5/6}=\frac13\times\frac65=\frac25=0{,}4.$$
On vérifie que $P_C(B)=\frac{P(B\cap C)}{P(C)}=\frac{(1/2)\times(1/3)?}{5/6}$ ; plus directement, $B\cap C$ est l'issue $FP$, de probabilité $\frac12\times\frac13=\frac16$, donc $P_C(B)=\frac{1/6}{5/6}=\frac15$. Le produit $P_C(A)P_C(B)=\frac{2}{25}$ diffère de $P_C(A\cap B)=0$.

> **Conclusion.** On a $P_C(A)=\boxed{0.4}$.`,
    r`**Étape 1 — Vérifier la proposition A.** 
Pour $P(C)>0$, l'égalité $P_C(A\cap B)=P_C(A)P_C(B)$ s'écrit :
$$\frac{P(A\cap B\cap C)}{P(C)}=\frac{P(A\cap C)}{P(C)}\times\frac{P(B\cap C)}{P(C)}.$$
En multipliant par $P(C)^2$, elle équivaut à :
$$P(A\cap B\cap C)P(C)=P(A\cap C)P(B\cap C),$$
et en divisant par $P(C)>0$ on retrouve l'égalité initiale. A est vraie.

**Étape 2 — Vérifier B.** 
Sachant $A$, on a $P_A(A)=1$ et, par indépendance de $A$ et $B$ :
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=P(B), \qquad P_A(A\cap B)=\frac{P(A\cap B)}{P(A)}=P(B).$$
Ainsi $P_A(A\cap B)=P_A(A)P_A(B)$. B est vraie.

**Étape 3 — Éliminer C et D.** 
- C : si $A$ et $B$ sont indépendants et $P(A\cup B)=1$, alors $A\cup B$ est certain et l'indépendance conditionnelle est conservée ; de plus, si $P(A)=0$ ou $P(B)=0$, l'égalité peut aussi avoir lieu. C est fausse.
- D : prendre $A$ et $B$ indépendants de probabilité $\frac12$ et $C=B$. Alors $P_C(A)=P_B(A)=P(A)=\frac12$ (indépendance), mais $P_C(B)=1\neq\frac12=P(B)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $P(C)>0$, l'égalité $P_C(A\cap B)=P_C(A)P_C(B)$ équivaut à $P(A\cap B\cap C)P(C)=P(A\cap C)P(B\cap C)$. » et la proposition B : « Si $A$ et $B$ sont indépendants et $P(A)>0$, alors $A$ et $B$ sont indépendants sachant $A$. ».`,
  ],
  "1re-probabilites-conditionnelles-p10-s5": [
    r`**Étape 1 — Vérifier l'indépendance de $A$ et $B$.** 
Les deux pièces sont indépendantes et équilibrées. Ainsi :
$$P(A\cap B)=\frac12\times\frac12=\frac14=P(A)P(B),$$
donc $A$ et $B$ sont indépendants.

**Étape 2 — Vérifier l'indépendance de $B$ et $C$.** 
La seconde pièce est indépendante de la première, donc de l'événement $C$ « la première donne Face ». De plus :
$$P(B\cap C)=\frac12\times\frac12=\frac14=P(B)P(C),$$
donc $B$ et $C$ sont indépendants.

**Étape 3 — Tester $A$ et $C$.** 
Les événements $A$ « la première donne Pile » et $C$ « la première donne Face » sont incompatibles :
$$P(A\cap C)=0\neq\frac12\times\frac12=P(A)P(C).$$
Ainsi $A$ et $C$ ne sont pas indépendants : l'indépendance n'est pas transitive. Seule la proposition A décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants. ».`,
    r`**Étape 1 — Reconnaître deux lancers indépendants.** 
Les deux pièces sont équilibrées et leurs lancers sont indépendants. Chacun des événements $A$ et $B$ a pour probabilité $\frac12$.

**Étape 2 — Appliquer la définition.** 
$$P(A\cap B)=P(A)P(B)=\frac12\times\frac12=\frac14.$$

**Étape 3 — Donner la valeur décimale.** 
$\frac14=0{,}25$. On peut aussi compter les issues : parmi les quatre issues équiprobables $PP$, $PF$, $FP$, $FF$, une seule réalise $A\cap B$, l'issue $PP$, d'où $\frac14$.

> **Conclusion.** On a $P(A\cap B)=\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler ce que signifie l'indépendance.** 
Deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)P(B)$. L'indépendance de $B$ et $C$ donne une égalité analogue, mais aucune ne relie directement $A$ et $C$.

**Étape 2 — Donner un contre-exemple.** 
On lance deux pièces équilibrées et on pose $A$ « la première donne Pile », $B$ « la seconde donne Pile » et $C$ « la première donne Face ». Alors $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A\cap C=\varnothing$ donc $P(A\cap C)=0\neq\frac14=P(A)P(C)$.

**Étape 3 — Conclure et éliminer les autres propositions.** 
L'indépendance n'est donc pas transitive : on ne peut pas conclure. A et D sont fausses ; B est trop catégorique puisque $A$ et $C$ peuvent être indépendants dans d'autres situations. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Non, pas nécessairement. ».`,
    r`**Étape 1 — Reconnaître l'indépendance.** 
Comme $A$ et $B$ sont indépendants et que $P(A)=\frac12>0$ :
$$P_A(B)=P(B)=\frac12.$$

**Étape 2 — Retrouver le résultat par la définition.** 
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{1/4}{1/2}=\frac12.$$

**Étape 3 — Donner la valeur décimale.** 
$\frac12=0{,}5$. Ce résultat est cohérent avec l'indépendance : savoir que la première pièce donne Pile ne modifie pas la probabilité que la seconde donne Pile.

> **Conclusion.** On a $P_A(B)=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier la proposition A et la proposition C.** 
- A : l'égalité $P(A\cap B)=P(A)P(B)$ est symétrique en $A$ et $B$, donc si $A$ et $B$ sont indépendants, alors $B$ et $A$ le sont aussi. A est vraie.
- C : la relation d'indépendance est bien symétrique, pour la même raison. C est vraie.

**Étape 2 — Vérifier la proposition B.** 
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont aussi : en effet,
$$P(A\cap\overline{B})=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)(1-P(B)).$$
B est vraie.

**Étape 3 — Éliminer la proposition D.** 
La transitivité est fausse : avec les deux pièces équilibrées, $A$ « la première donne Pile », $B$ « la seconde donne Pile » et $C$ « la première donne Face », on a $A$ et $B$ indépendants, $B$ et $C$ indépendants, mais $A$ et $C$ incompatibles donc non indépendants. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $B$ et $A$ sont indépendants. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants. » et la proposition C : « La relation d'indépendance entre deux événements est symétrique. ».`,
    r`**Étape 1 — Traduire les hypothèses en égalités.** 
L'indépendance de $A$ et $B$ donne $P(A\cap B)=0{,}5\times0{,}4=0{,}2$. Celle de $B$ et $C$ donne $P(B\cap C)=0{,}4\times0{,}3=0{,}12$. Ces deux égalités ne font intervenir que $B$ avec $A$, et $B$ avec $C$.

**Étape 2 — Montrer que $P(A\cap C)$ n'est pas déterminé.** 
L'indépendance de $A$ et $C$ exigerait $P(A\cap C)=0{,}5\times0{,}3=0{,}15$. Or rien dans les hypothèses n'impose cette valeur : on peut imaginer $A$ et $C$ incompatibles ($P(A\cap C)=0$) ou, au contraire, indépendants, tout en gardant $B$ indépendant de l'un et de l'autre.

**Étape 3 — Conclure et éliminer les autres propositions.** 
On ne peut donc conclure ni à l'indépendance, ni à la dépendance, ni à l'incompatibilité de $A$ et $C$. Les propositions A, B et D sont trop affirmatives ; seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « On ne peut pas conclure sans information supplémentaire sur $P(A\cap C)$. ».`,
    r`**Étape 1 — Utiliser l'indépendance des deux pièces.** 
Les événements $B$ « la seconde pièce donne Pile » et $C$ « la première pièce donne Face » portent sur deux pièces distinctes et indépendantes. Donc $B$ et $C$ sont indépendants, avec $P(B)=0{,}5$ et $P(C)=1-0{,}6=0{,}4$.

**Étape 2 — Multiplier.** 
$$P(B\cap C)=P(B)P(C)=0{,}5\times0{,}4=0{,}2.$$

**Étape 3 — Contrôler.** 
On peut aussi voir directement que « première Face et seconde Pile » a pour probabilité $0{,}4\times0{,}5=0{,}2$, ce qui confirme le résultat.

> **Conclusion.** On a $P(B\cap C)=\boxed{0.2}$.`,
    r`**Étape 1 — Identifier les événements et leurs probabilités.** 
Sur un dé équilibré : $A=\{2,4,6\}$ de probabilité $\frac12$, $B=\{3,6\}$ de probabilité $\frac13$ et $C=\{1,2,3\}$ de probabilité $\frac12$.

**Étape 2 — Tester les trois intersections.** 
- $A\cap B=\{6\}$, donc $P(A\cap B)=\frac16=\frac12\times\frac13=P(A)P(B)$ : $A$ et $B$ sont indépendants.
- $B\cap C=\{3\}$, donc $P(B\cap C)=\frac16=\frac13\times\frac12=P(B)P(C)$ : $B$ et $C$ sont indépendants.
- $A\cap C=\{2\}$, donc $P(A\cap C)=\frac16\neq\frac12\times\frac12=\frac14$ : $A$ et $C$ ne sont pas indépendants.

**Étape 3 — Choisir la bonne proposition.** 
Les propositions A et B sont fausses puisque $A,B$ et $B,C$ sont indépendants ; C est fausse car $A,C$ ne sont pas indépendants. Seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants. ».`,
    r`**Étape 1 — Calculer le produit $P(A)P(C)$.** 
$$P(A)P(C)=0{,}5\times0{,}25=0{,}125.$$

**Étape 2 — Faire la différence.** 
$$P(A)P(C)-P(A\cap C)=0{,}125-0{,}1=0{,}025.$$

**Étape 3 — Interpréter.** 
La différence est non nulle : $P(A\cap C)=0{,}1\neq0{,}125$, donc $A$ et $C$ ne sont pas indépendants. Les hypothèses $A\perp B$ et $B\perp C$ ne suffisent pas à assurer $A\perp C$, et l'écart vaut $0{,}025$.
Ainsi, connaître $P(A\cap B)=0{,}2$ et $P(B\cap C)=0{,}12$ ne détermine pas $P(A\cap C)$ : c'est précisément le défaut de transitivité de l'indépendance.

> **Conclusion.** L'écart vaut $\boxed{0.025}$.`,
    r`**Étape 1 — Éliminer A.** 
L'indépendance n'est pas transitive : avec deux pièces équilibrées, $A$ « la première donne Pile », $B$ « la seconde donne Pile », $C$ « la première donne Face », on a $A$ et $B$ indépendants, $B$ et $C$ indépendants, mais $P(A\cap C)=0\neq\frac14$. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : le contre-exemple précédent fournit précisément trois événements tels que $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants et $A$ et $C$ ne le sont pas. B est vraie.
- C : si $A$, $B$, $C$ sont mutuellement indépendants, alors en particulier $P(A\cap C)=P(A)P(C)$. C est vraie.

**Étape 3 — Éliminer D.** 
L'indépendance de $A$ et $C$ ne dit rien sur $A$ et $B$. Par exemple avec $A$ et $C$ indépendants, on peut prendre $B=A$, qui n'est pas indépendant de $A$ lorsque $0<P(A)<1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Il existe des événements $A,B,C$ tels que $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants. » et la proposition C : « L'indépendance mutuelle de $A,B,C$ implique l'indépendance de $A$ et $C$. ».`,
    r`**Étape 1 — Identifier l'incompatibilité sous $C$.** 
L'événement $A$ « les deux premières pièces donnent Pile » exige que la première pièce donne Pile. Or $C$ « la première pièce donne Face » impose le contraire.

**Étape 2 — En déduire l'intersection.** 
Ainsi $A\cap C=\varnothing$, donc $P(A\cap C)=0$. Comme $P(C)=\frac12>0$ :
$$P_C(A)=\frac{P(A\cap C)}{P(C)}=\frac{0}{1/2}=0.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac14$ est $P(A)$ et non la probabilité conditionnelle ; $\frac12$ est $P(C)$ ; $1$ n'est pas compatible avec l'incompatibilité de $A$ et $C$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Reconnaître l'indépendance de $B$ et $C$.** 
$B$ « la seconde pièce donne Pile » porte sur la seconde pièce, tandis que $C$ « la première pièce donne Face » porte sur la première. Les lancers étant indépendants et les pièces équilibrées, $B$ et $C$ sont indépendants et $P(C)=\frac12$.

**Étape 2 — Appliquer l'indépendance.** 
Comme $P(B)=\frac12>0$ :
$$P_B(C)=P(C)=\frac12.$$
On peut le vérifier par la définition : $P(B\cap C)=\frac14$, donc $P_B(C)=\frac{1/4}{1/2}=\frac12$.

**Étape 3 — Conclure.** 
$\frac12=0{,}5$. Savoir que la seconde pièce donne Pile ne change rien à la probabilité que la première donne Face.

> **Conclusion.** On a $P_B(C)=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer les probabilités individuelles.** 
Sur un dé équilibré : $P(A)=\frac36=\frac12$, $P(B)=\frac26=\frac13$ et $P(C)=\frac36=\frac12$.

**Étape 2 — Tester les trois paires.** 
- $A\cap B=\{2\}$, donc $P(A\cap B)=\frac16=\frac12\times\frac13=P(A)P(B)$ : $A$ et $B$ sont indépendants.
- $B\cap C=\{2\}$, donc $P(B\cap C)=\frac16=\frac13\times\frac12=P(B)P(C)$ : $B$ et $C$ sont indépendants.
- $A\cap C=\{1,2\}$, donc $P(A\cap C)=\frac26=\frac13\neq\frac12\times\frac12=\frac14$ : $A$ et $C$ ne sont pas indépendants.

**Étape 3 — Choisir la proposition.** 
Les propositions A et B sont fausses, D aussi puisque $A$ et $C$ ne sont pas indépendants. Seule la proposition C décrit exactement la situation.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ et $B$, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne le sont pas. ».`,
    r`**Étape 1 — Dénombrer l'univers.** 
Les entiers de $1$ à $10$ sont équiprobables, soit $10$ issues. On a $A=\{1,2,3,4,5\}$ et $C=\{1,2,3,4,7\}$.

**Étape 2 — Déterminer l'intersection.** 
$$A\cap C=\{1,2,3,4\},$$
qui contient $4$ issues sur $10$.

**Étape 3 — Calculer.** 
$$P(A\cap C)=\frac4{10}=0{,}4.$$
On peut noter que $P(A)P(C)=0{,}5\times0{,}5=0{,}25\neq0{,}4$ : $A$ et $C$ ne sont pas indépendants, ce qui illustre encore une fois la non-transitivité.

> **Conclusion.** On a $P(A\cap C)=\boxed{0.4}$.`,
    r`**Étape 1 — Décrire les issues sous $B$.** 
L'événement $B$ « le premier dé donne un nombre pair » correspond à $3$ valeurs possibles pour le premier dé et $6$ pour le second, soit $18$ issues équiprobables. Donc $P(B)=\frac12$.

**Étape 2 — Compter les issues de $A\cap B$.** 
Pour que la somme vaille $7$ avec un premier dé pair, le premier dé doit être $2$, $4$ ou $6$, et le second vaut alors respectivement $5$, $3$ ou $1$. Il y a donc $3$ issues favorables sur $36$ :
$$P(A\cap B)=\frac3{36}=\frac{1}{12}.$$

**Étape 3 — Conditionner.** 
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{1/12}{1/2}=\frac16.$$
$\frac{1}{12}$ est $P(A\cap B)$ et non $P_B(A)$ ; $\frac12$ est $P(B)$ ; $\frac13$ ne correspond pas au quotient. Seule la proposition C donne $\frac16$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac16$ ».`,
    r`**Étape 1 — Calculer les intersections à partir des hypothèses.** 
On a $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(C)=0{,}3$. Par indépendance :
$$P(A\cap B)=0{,}5\times0{,}4=0{,}2, \qquad P(B\cap C)=0{,}4\times0{,}3=0{,}12.$$
On donne $P(A\cap C)=0{,}2$ et $P(A\cap B\cap C)=0{,}08$.

**Étape 2 — Isoler les trois cas d'exactement deux attributs.** 
- $A\cap B$ sans $C$ : $P(A\cap B)-P(A\cap B\cap C)=0{,}2-0{,}08=0{,}12$.
- $A\cap C$ sans $B$ : $P(A\cap C)-P(A\cap B\cap C)=0{,}2-0{,}08=0{,}12$.
- $B\cap C$ sans $A$ : $P(B\cap C)-P(A\cap B\cap C)=0{,}12-0{,}08=0{,}04$.

**Étape 3 — Additionner.** 
$$P(\text{exactement deux attributs})=0{,}12+0{,}12+0{,}04=0{,}28.$$
Chaque valeur est positive et inférieure à la probabilité de l'intersection correspondante, ce qui est cohérent.

> **Conclusion.** La probabilité vaut $\boxed{0.28}$.`,
    r`**Étape 1 — Exploiter l'inclusion $A\subset C$.** 
Puisque $A$ est inclus dans $C$, on a $A\cap C=A$, d'où :
$$P(A\cap C)=P(A).$$

**Étape 2 — Raisonner par l'absurde.** 
Si $A$ et $C$ étaient indépendants, on aurait $P(A\cap C)=P(A)P(C)$, soit $P(A)=P(A)P(C)$, donc $P(A)(1-P(C))=0$. Or $P(A)>0$ et $P(C)<1$, donc $1-P(C)>0$ : le produit ne peut pas être nul. C'est une contradiction.

**Étape 3 — Éliminer les autres propositions.** 
$A$ et $C$ ne sont pas indépendants, donc A et D sont fausses. Ils ne sont pas non plus incompatibles puisque $A\cap C=A$ et $P(A)>0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Ils ne sont pas indépendants. ».`,
    r`**Étape 1 — Éliminer A.** 
L'indépendance n'est pas transitive : avec deux pièces équilibrées, $A$ « la première donne Pile », $B$ « la seconde donne Pile », $C$ « la première donne Face », on a $A\perp B$ et $B\perp C$, mais $P(A\cap C)=0\neq\frac14$. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : si $A,B,C$ sont mutuellement indépendants, alors $P(A\cap C)=P(A)P(C)$ en particulier. B est vraie.
- C : si $P(B)=1$, alors $P(A\cap B)=P(A)-P(A\cap\overline{B})=P(A)$, car $\overline{B}$ est de probabilité nulle. Donc $P(A\cap B)=P(A)=P(A)P(B)$. C est vraie.

**Étape 3 — Éliminer D.** 
L'exemple des deux pièces donne trois événements deux à deux indépendants mais non mutuellement indépendants. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'indépendance mutuelle de $A,B,C$ entraîne l'indépendance de $A$ et $C$. » et la proposition C : « Si $P(B)=1$, alors $B$ est indépendant de tout événement $A$. ».`,
    r`**Étape 1 — Décrire les événements.** 
Dans l'univers $\{1;\ldots;20\}$, on a :
$$A=\{1,\ldots,10\} \quad(P(A)=\tfrac{10}{20}), \qquad C=\{1,3,4,11,13,14,15,16,17,18\} \quad(P(C)=\tfrac{10}{20}).$$

**Étape 2 — Calculer l'intersection.** 
Les éléments communs à $A$ et $C$ sont $1$, $3$ et $4$, donc :
$$A\cap C=\{1,3,4\}, \qquad P(A\cap C)=\frac3{20}=0{,}15.$$

**Étape 3 — Utiliser la formule de la réunion.** 
$$P(A\cup C)=P(A)+P(C)-P(A\cap C)=\frac{10+10-3}{20}=\frac{17}{20}=0{,}85.$$

> **Conclusion.** On a $P(A\cup C)=\boxed{0.85}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : $P(A\cap B)=\frac12\times\frac12=\frac14$, car les deux pièces sont indépendantes. A est vraie.
- B : $B$ porte sur la seconde pièce et $C$ sur la première, donc $B$ et $C$ sont indépendants : $P(B\cap C)=\frac12\times\frac12=\frac14$. B est vraie.

**Étape 2 — Éliminer C.** 
$A$ « la première donne Pile » et $C$ « la première donne Face » sont incompatibles : $P(A\cap C)=0$, alors que $P(A)P(C)=\frac14$. C est fausse.

**Étape 3 — Vérifier D.** 
On a $P(A\cap B)=P(A)P(B)=\frac14$ et $P(B\cap C)=P(B)P(C)=\frac14$, mais $P(A\cap C)=0\neq\frac14=P(A)P(C)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=\frac14$ », la proposition B : « $P(B\cap C)=\frac14$ » et la proposition D : « $A$ et $B$ sont indépendants, $B$ et $C$ sont indépendants, mais $A$ et $C$ ne sont pas indépendants. ».`,
  ],
  "1re-probabilites-conditionnelles-p10-s6": [
    r`**Étape 1 — Traduire les données.** 
On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». La prévalence donne $P(M)=0{,}01$, la sensibilité $P(T\mid M)=0{,}99$ et la spécificité $P(\overline{T}\mid\overline{M})=0{,}95$.

**Étape 2 — Calculer l'intersection.** 
Pour être malade et testée positive, la personne doit être malade puis avoir un test positif :
$$P(M\cap T)=P(M)P(T\mid M)=0{,}01\times0{,}99=0{,}0099.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}01$ est $P(M)$ ; $0{,}05$ est la probabilité qu'un sujet sain soit testé positif, $P(T\mid\overline{M})=1-0{,}95$ ; $0{,}0594$ est $P(T)$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}0099$ ».`,
    r`**Étape 1 — Décomposer selon l'état de santé.** 
On note $M$ « être malade » et $T$ « le test est positif ». L'événement $T$ est la réunion disjointe de $M\cap T$ et de $\overline{M}\cap T$. On a $P(M)=0{,}01$, $P(T\mid M)=0{,}99$ et $P(T\mid\overline{M})=1-0{,}95=0{,}05$.

**Étape 2 — Calculer les deux contributions.** 
$$P(M\cap T)=0{,}01\times0{,}99=0{,}0099,$$
$$P(\overline{M}\cap T)=P(\overline{M})P(T\mid\overline{M})=0{,}99\times0{,}05=0{,}0495.$$

**Étape 3 — Additionner.** 
$$P(T)=0{,}0099+0{,}0495=0{,}0594.$$
Les faux positifs contribuent donc cinq fois plus que les vrais positifs.

> **Conclusion.** On a $P(T)=\boxed{0.0594}$.`,
    r`**Étape 1 — Calculer $P(T)$.** 
Avec $P(M)=0{,}01$, $P(T\mid M)=0{,}99$ et $P(T\mid\overline{M})=0{,}05$ :
$$P(T)=0{,}01\times0{,}99+0{,}99\times0{,}05=0{,}0099+0{,}0495=0{,}0594.$$

**Étape 2 — Appliquer la définition d'une probabilité conditionnelle.** 
$$P_T(M)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}0099}{0{,}0594}=\frac{99}{594}=\frac16.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{99}{100}$ est la sensibilité $P(T\mid M)$ ; $\frac{1}{20}$ est la probabilité de faux positif ; $\frac{1}{10}$ ne correspond à aucun quotient du problème. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac16$ ».`,
    r`**Étape 1 — Compter les sujets sains.** 
La maladie touchant $1\,\%$ de $10\,000$ personnes, il y a $100$ malades et $9\,900$ sujets sains.

**Étape 2 — Appliquer la spécificité.** 
La spécificité vaut $95\,\%$, donc un sujet sain est testé positif avec la probabilité $1-0{,}95=0{,}05$. Le nombre moyen de faux positifs est :
$$9\,900\times0{,}05=495.$$

**Étape 3 — Interpréter.** 
Pour comparaison, les vrais positifs sont au nombre de $100\times0{,}99=99$. Les faux positifs sont donc cinq fois plus nombreux, ce qui illustre le paradoxe du dépistage à faible prévalence.

> **Conclusion.** On attend en moyenne $\boxed{495}$ faux positifs.`,
    r`**Étape 1 — Vérifier les propositions A et B.** 
- A : la sensibilité est $P(T\mid M)$, donc $99\,\%$ des malades sont testés positifs. A est vraie.
- B : la spécificité est $P(\overline{T}\mid\overline{M})$, probabilité qu'un sujet sain ait un test négatif. B est vraie.

**Étape 2 — Éliminer la proposition C.** 
Avec une prévalence de $1\,\%$, le nombre attendu de malades sur $10\,000$ personnes est $10\,000\times0{,}01=100$, et non $9\,900$. C est fausse.

**Étape 3 — Vérifier la proposition D.** 
Un faux positif est bien un résultat positif chez un sujet sain, c'est-à-dire l'événement $T\cap\overline{M}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un test de sensibilité $99\,\%$ signifie que $99\,\%$ des malades sont testés positifs. », la proposition B : « La spécificité $95\,\%$ est la probabilité qu'un sujet sain ait un test négatif. » et la proposition D : « Un faux positif est un test positif chez un sujet sain. ».`,
    r`**Étape 1 — Traduire les données.** 
La prévalence est $P(M)=0{,}02$. La sensibilité donne $P(T\mid M)=0{,}90$ et la spécificité $P(\overline{T}\mid\overline{M})=0{,}95$, donc $P(T\mid\overline{M})=0{,}05$.

**Étape 2 — Décomposer puis calculer.** 
$$P(T)=P(M)P(T\mid M)+P(\overline{M})P(T\mid\overline{M})$$
$$=0{,}02\times0{,}90+0{,}98\times0{,}05=0{,}018+0{,}049=0{,}067.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}018$ est $P(M\cap T)$ ; $0{,}049$ est $P(\overline{M}\cap T)$ ; $0{,}09$ ne correspond pas au calcul. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}067$ ».`,
    r`**Étape 1 — Calculer les deux contributions de $P(T)$.** 
Avec $P(M)=0{,}10$, $P(T\mid M)=0{,}99$ et $P(T\mid\overline{M})=0{,}05$ :
$$P(M\cap T)=0{,}10\times0{,}99=0{,}099,$$
$$P(\overline{M}\cap T)=0{,}90\times0{,}05=0{,}045.$$
Donc $P(T)=0{,}099+0{,}045=0{,}144$.

**Étape 2 — Appliquer la formule de Bayes.** 
$$P_T(M)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}099}{0{,}144}=\frac{99}{144}=\frac{11}{16}=0{,}6875.$$

**Étape 3 — Interpréter.** 
Quand la prévalence passe de $1\,\%$ à $10\,\%$, la valeur prédictive positive passe de $\frac16$ à $\frac{11}{16}$ : la prévalence joue un rôle décisif.

> **Conclusion.** La probabilité vaut $\boxed{0.6875}$.`,
    r`**Étape 1 — Calculer les effectifs attendus pour $10\,000$ personnes.** 
Avec une prévalence de $10\,\%$, il y a $1\,000$ malades et $9\,000$ sujets sains. Les vrais positifs sont $1\,000\times0{,}99=990$ et les faux positifs $9\,000\times0{,}05=450$.

**Étape 2 — Additionner.** 
Le nombre attendu de tests positifs est $990+450=1\,440$, soit une proportion :
$$P(T)=\frac{1\,440}{10\,000}=0{,}144.$$

**Étape 3 — Éliminer les autres propositions.** 
$0{,}099$ est $P(M\cap T)$ ; $0{,}045$ est $P(\overline{M}\cap T)$ ; $0{,}6875$ est la valeur prédictive positive $P_T(M)$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}144$ ».`,
    r`**Étape 1 — Décomposer selon l'état de santé.** 
On a $P(M)=0{,}05$, $P(T\mid M)=0{,}98$ et $P(T\mid\overline{M})=1-0{,}96=0{,}04$. Donc :
$$P(T)=0{,}05\times0{,}98+0{,}95\times0{,}04.$$

**Étape 2 — Calculer.** 
$$P(M\cap T)=0{,}049, \qquad P(\overline{M}\cap T)=0{,}038,$$
$$P(T)=0{,}049+0{,}038=0{,}087.$$

**Étape 3 — Interpréter.** 
La valeur prédictive positive vaudrait $0{,}049/0{,}087\approx0{,}563$, mais la question porte sur la probabilité d'un test positif, qui est bien $0{,}087$.

> **Conclusion.** La probabilité vaut $\boxed{0.087}$.`,
    r`**Étape 1 — Éliminer la proposition A.** 
La valeur prédictive positive est $P_T(M)$ ; par la formule de Bayes, elle dépend de la prévalence $P(M)$. Un même test peut avoir une valeur prédictive très différente selon la population. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : la sensibilité et la spécificité décrivent le test pour un malade ou un sujet sain donné ; elles ne dépendent pas de la prévalence. B est vraie.
- C : on a $P_T(M)=\frac{p\cdot\text{sens}}{p\cdot\text{sens}+(1-p)(1-\text{spec})}$, rapport qui augmente avec la prévalence $p$ à caractéristiques fixées. C est vraie.

**Étape 3 — Vérifier D.** 
Avec une prévalence de $1\,\%$, la sensibilité $99\,\%$ et la spécificité $95\,\%$, on trouve $495$ faux positifs pour seulement $99$ vrais positifs sur $10\,000$ personnes : la plupart des tests positifs sont des faux positifs. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si la prévalence augmente, la sensibilité et la spécificité restent inchangées. », la proposition C : « Si la prévalence augmente, la valeur prédictive positive augmente, à sensibilité et spécificité fixées. » et la proposition D : « À prévalence très faible, la plupart des tests positifs peuvent être des faux positifs même avec un bon test. ».`,
    r`**Étape 1 — Calculer les contributions de $P(T)$.** 
On a $P(M)=0{,}01$, $P(T\mid M)=0{,}95$ et $P(T\mid\overline{M})=1-0{,}90=0{,}10$. Donc :
$$P(M\cap T)=0{,}01\times0{,}95=0{,}0095,$$
$$P(\overline{M}\cap T)=0{,}99\times0{,}10=0{,}099.$$

**Étape 2 — Calculer la valeur prédictive positive.** 
$$P(T)=0{,}0095+0{,}099=0{,}1085,$$
$$P_T(M)=\frac{0{,}0095}{0{,}1085}=\frac{95}{1085}=\frac{19}{217}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{95}{99}$ est un rapport de faux positifs potentiel sans lien ; $\frac{1}{11}$ vaut environ $0{,}091$ et $\frac{19}{200}=0{,}095$ : aucune de ces valeurs n'est égale à $\frac{19}{217}\approx0{,}0876$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{19}{217}$ ».`,
    r`**Étape 1 — Calculer la probabilité $P(T)$.** 
Avec $P(M)=0{,}01$, $P(T\mid M)=0{,}95$ et $P(T\mid\overline{M})=0{,}10$ :
$$P(T)=0{,}01\times0{,}95+0{,}99\times0{,}10=0{,}0095+0{,}099=0{,}1085.$$

**Étape 2 — Passer à l'effectif attendu.** 
Sur $100\,000$ personnes, le nombre moyen de tests positifs vaut :
$$100\,000\times0{,}1085=10\,850.$$
On peut détailler : $1\,000$ malades donnent $950$ vrais positifs et $99\,000$ sujets sains donnent $99\,000\times0{,}10=9\,900$ faux positifs, soit $950+9\,900=10\,850$ tests positifs.

**Étape 3 — Contrôler l'ordre de grandeur.** 
Les faux positifs sont plus de dix fois plus nombreux que les vrais positifs, ce qui est cohérent avec une prévalence faible et une spécificité de $90\,\%$ seulement.

> **Conclusion.** On attend en moyenne $\boxed{10850}$ tests positifs.`,
    r`**Étape 1 — Calculer les contributions de $P(T)$.** 
Ici $P(M)=0{,}005$, $P(T\mid M)=0{,}98$ et $P(T\mid\overline{M})=1-0{,}97=0{,}03$. Ainsi :
$$P(M\cap T)=0{,}005\times0{,}98=0{,}0049,$$
$$P(\overline{M}\cap T)=0{,}995\times0{,}03=0{,}02985.$$

**Étape 2 — Calculer la valeur prédictive positive.** 
$$P(T)=0{,}0049+0{,}02985=0{,}03475,$$
$$P_T(M)=\frac{0{,}0049}{0{,}03475}=\frac{490}{3\,475}=\frac{98}{695}.$$

**Étape 3 — Éliminer les autres propositions.** 
$\frac{49}{500}=0{,}098$ et $\frac{98}{995}\approx0{,}0985$ ne correspondent pas au quotient ; $\frac{597}{695}$ est la probabilité complémentaire, celle que le sujet ne soit pas malade sachant le test positif. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{98}{695}$ ».`,
    r`**Étape 1 — Calculer la prévalence globale.** 
La prévalence dans le mélange est la moyenne pondérée des deux prévalences :
$$p=\frac13\times0{,}20+\frac23\times0{,}02=\frac{0{,}24}{3}=0{,}08.$$

**Étape 2 — Appliquer la formule des probabilités totales.** 
Avec une sensibilité de $90\,\%$ et une spécificité de $90\,\%$, donc $P(T\mid\overline{M})=0{,}10$ :
$$P(T)=0{,}08\times0{,}90+0{,}92\times0{,}10=0{,}072+0{,}092=0{,}164.$$

**Étape 3 — Vérifier par les effectifs.** 
Sur $300$ personnes : $100$ dans le groupe à risque donnent $100\times(0{,}20\times0{,}90+0{,}80\times0{,}10)=26$ tests positifs, et $200$ dans l'autre groupe donnent $200\times(0{,}02\times0{,}90+0{,}98\times0{,}10)=23{,}2$ tests positifs. Le total vaut $49{,}2$ sur $300$, soit $0{,}164$.

> **Conclusion.** La probabilité vaut $\boxed{0.164}$.`,
    r`**Étape 1 — Calculer la probabilité que les deux tests soient positifs chez un malade.** 
La sensibilité de chaque test est $99\,\%$ et les deux tests sont indépendants. Donc :
$$P(T_1\cap T_2\mid M)=(0{,}99)^2=0{,}9801,$$
d'où $P(M\cap T_1\cap T_2)=0{,}01\times0{,}9801=0{,}009801$.

**Étape 2 — Calculer la même probabilité chez un sujet sain.** 
La spécificité est $98\,\%$, donc un sujet sain est testé positif avec la probabilité $0{,}02$ à chaque test :
$$P(T_1\cap T_2\mid\overline{M})=(0{,}02)^2=0{,}0004,$$
d'où $P(\overline{M}\cap T_1\cap T_2)=0{,}99\times0{,}0004=0{,}000396$.

**Étape 3 — Appliquer la formule de Bayes.** 
$$P(T_1\cap T_2)=0{,}009801+0{,}000396=0{,}010197,$$
$$P(M\mid T_1\cap T_2)=\frac{0{,}009801}{0{,}010197}=\frac{9\,801}{10\,197}=\frac{99}{103}.$$
Les propositions A, B et D ne correspondent pas à ce quotient. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{99}{103}$ ».`,
    r`**Étape 1 — Traiter le groupe à risque.** 
Ce groupe compte $20\,\%$ de $10\,000$, soit $2\,000$ personnes, avec une prévalence de $5\,\%$. La probabilité d'un test positif y est :
$$0{,}05\times0{,}96+0{,}95\times0{,}06=0{,}048+0{,}057=0{,}105.$$
Le nombre attendu de tests positifs est donc $2\,000\times0{,}105=210$.

**Étape 2 — Traiter le groupe à faible risque.** 
Ce groupe compte $8\,000$ personnes, avec une prévalence de $0{,}5\,\%$. La probabilité d'un test positif y est :
$$0{,}005\times0{,}96+0{,}995\times0{,}06=0{,}0048+0{,}0597=0{,}0645.$$
Le nombre attendu de tests positifs est $8\,000\times0{,}0645=516$.

**Étape 3 — Additionner.** 
$$210+516=726.$$
Les deux contributions sont cohérentes : le groupe à faible risque, plus nombreux, fournit davantage de tests positifs malgré sa faible prévalence.

> **Conclusion.** On attend en moyenne $\boxed{726}$ tests positifs.`,
    r`**Étape 1 — Calculer la probabilité de deux tests positifs chez un malade.** 
Chez un malade, les deux tests indépendants sont positifs avec la probabilité :
$$0{,}99\times0{,}90=0{,}891.$$
Donc $P(M\cap T_1\cap T_2)=0{,}01\times0{,}891=0{,}00891$.

**Étape 2 — Calculer la même probabilité chez un sujet sain.** 
Un sujet sain est testé positif par le premier test avec la probabilité $0{,}05$ et par le second avec la probabilité $0{,}10$. Donc :
$$P(\overline{M}\cap T_1\cap T_2)=0{,}99\times0{,}05\times0{,}10=0{,}00495.$$

**Étape 3 — Appliquer la formule de Bayes.** 
$$P(T_1\cap T_2)=0{,}00891+0{,}00495=0{,}01386,$$
$$P(M\mid T_1\cap T_2)=\frac{0{,}00891}{0{,}01386}=\frac{891}{1\,386}=\frac{9}{14}.$$
Les autres propositions ne correspondent pas à ce quotient. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{9}{14}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.** 
Avec $P(M)=0{,}01$, $P(T\mid M)=0{,}99$ et $P(T\mid\overline{M})=0{,}05$ :
$$P(T)=0{,}01\times0{,}99+0{,}99\times0{,}05=0{,}0099+0{,}0495=0{,}0594.$$
A est vraie.

**Étape 2 — Éliminer B et vérifier C.** 
B est fausse : $99\,\%$ est la sensibilité, alors que la valeur prédictive positive vaut $P_T(M)=\frac{0{,}0099}{0{,}0594}=\frac16$, soit environ $16{,}7\,\%$. Pour C, sur $10\,000$ personnes : il y a $100$ malades, donc $99$ vrais positifs, et $9\,900$ sujets sains, donc $9\,900\times0{,}05=495$ faux positifs. C est vraie.

**Étape 3 — Vérifier D.** 
D est vraie : c'est exactement le calcul $P_T(M)=\frac16$ effectué à l'étape 2.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité qu'une personne choisie au hasard ait un test positif vaut $0{,}0594$. », la proposition C : « Parmi $10\,000$ personnes, on attend $495$ faux positifs et $99$ vrais positifs. » et la proposition D : « Sachant que le test est positif, la probabilité que la personne soit malade vaut $\frac16$. ».`,
    r`**Étape 1 — Calculer la probabilité que les deux tests soient positifs.** 
Pour un malade : $0{,}99\times0{,}90=0{,}891$, d'où $0{,}01\times0{,}891=0{,}00891$. Pour un sujet sain : $0{,}05\times0{,}10=0{,}005$, d'où $0{,}99\times0{,}005=0{,}00495$. Ainsi :
$$P(T_1\cap T_2)=0{,}00891+0{,}00495=0{,}01386.$$

**Étape 2 — Multiplier par l'effectif.** 
Sur $100\,000$ personnes, le nombre attendu de doubles positifs vaut :
$$100\,000\times0{,}01386=1\,386.$$

**Étape 3 — Contrôler par les effectifs.** 
Il y a $1\,000$ malades, dont $1\,000\times0{,}891=891$ doubles positifs, et $99\,000$ sujets sains, dont $99\,000\times0{,}005=495$ doubles positifs. On retrouve bien $891+495=1\,386$.

> **Conclusion.** On attend en moyenne $\boxed{1386}$ doubles positifs.`,
    r`**Étape 1 — Éliminer la proposition A.** 
Avec une prévalence de $1\,\%$, une sensibilité de $99\,\%$ et une spécificité de $95\,\%$, on a $P(M\cap T)=0{,}0099$ et $P(T)=0{,}0594$, donc :
$$P_T(M)=\frac{0{,}0099}{0{,}0594}=\frac16\approx16{,}7\,\%,$$
ce qui est inférieur à $50\,\%$. A est fausse.

**Étape 2 — Vérifier B et C.** 
- B : la formule de Bayes donne $P_T(M)=\frac{p\cdot\text{sens}}{p\cdot\text{sens}+(1-p)(1-\text{spec})}$, qui croît avec la prévalence $p$ à sensibilité et spécificité fixées. B est vraie.
- C : la valeur prédictive positive fait intervenir la prévalence $p$ ; sans elle, ni par le calcul ni expérimentalement, on ne peut la déterminer. C est vraie.

**Étape 3 — Vérifier D.** 
Quand $p$ tend vers $0$, le numérateur $p\cdot\text{sens}$ tend vers $0$ et le dénominateur $p\cdot\text{sens}+(1-p)(1-\text{spec})$ tend vers $1-\text{spec}>0$ puisque la spécificité est strictement inférieure à $1$. Le quotient tend donc vers $0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « À sensibilité et spécificité fixées, la valeur prédictive positive augmente avec la prévalence. », la proposition C : « La valeur prédictive positive d'un test ne peut pas être calculée sans connaître la prévalence ou une probabilité a priori. » et la proposition D : « Quand la prévalence tend vers $0$, la valeur prédictive positive d'un test de sensibilité et de spécificité strictement inférieures à $1$ tend vers $0$. ».`,
  ],
  "1re-probabilites-conditionnelles-p11-s0": [
    r`**Étape 1 — Écrire la définition du conditionnement.**
Pour un événement $A$ tel que $P(A)>0$, la probabilité conditionnelle de $B$ sachant $A$ est $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Le dénominateur est la probabilité de l'événement conditionnant, le numérateur celle de l'intersection.

**Étape 2 — Remplacer les données.**
Ici $P(A)=0{,}5$ et $P(A\cap B)=0{,}3$. On obtient donc $P_A(B)=\frac{0{,}3}{0{,}5}=0{,}6$. Le résultat est compris entre $0$ et $1$, ce qui est cohérent pour une probabilité.

**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $100\,P_A(B)=100\times 0{,}6=60$. Dire que $P_A(B)=0{,}6$ revient à dire que $B$ se réalise dans $60\%$ des cas où $A$ est réalisé.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Se rappeler la formule.**
La probabilité conditionnelle de $B$ sachant $A$ est définie lorsque $P(A)>0$ par $P_A(B)=\frac{P(A\cap B)}{P(A)}$.

**Étape 2 — Interpréter les rôles.**
Le dénominateur est la probabilité de l'événement conditionnant $A$, et le numérateur est la probabilité de l'intersection $A\cap B$.

**Étape 3 — Choisir la proposition.**
La proposition B reproduit exactement cette définition. Les autres inversent numérateur et dénominateur ou remplacent par un produit.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{P(A\cap B)}{P(A)}$ ».`,
    r`**Étape 1 — Se placer dans l'univers conditionné par A.**
Lorsque $P(A)>0$, les événements $B$ et $\overline{B}$ forment une partition de l'univers. Leurs probabilités conditionnelles s'additionnent donc à $1$.

**Étape 2 — Écrire l'égalité.**
On a $P_A(B)+P_A(\overline{B})=1$, d'où $P_A(\overline{B})=1-P_A(B)$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout événement $B$, dès que $P(A)>0$.

> **Conclusion.** La réponse est « vrai » : si $P(A)>0$, alors $P_A(\overline{B})=1-P_A(B)$.`,
    r`**Étape 1 — Valider A et B.**
La définition du conditionnement donne $P_A(B)=\frac{P(A\cap B)}{P(A)}$ pour $P(A)>0$ : A est vraie. En multipliant par $P(A)$, on obtient $P(A\cap B)=P(A)P_A(B)$ : B est vraie.

**Étape 2 — Réfuter C.**
Si $P(A)=0$, la division par $P(A)$ est impossible. La probabilité conditionnelle $P_A(B)$ n'est donc pas définie : C est fausse.

**Étape 3 — Valider D.**
Dans l'univers conditionné par $A$, les événements $B$ et $\overline{B}$ sont contraires, donc $P_A(\overline{B})=1-P_A(B)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P(A)>0$, alors $P_A(B)=\frac{P(A\cap B)}{P(A)}$. », la proposition B : « Si $P(A)>0$, alors $P(A\cap B)=P(A)P_A(B)$. » et la proposition D : « Si $P(A)>0$, alors $P_A(\overline{B})=1-P_A(B)$. ».`,
    r`**Étape 1 — Utiliser la formule du produit.**
Pour $P(A)>0$, la définition $P_A(B)=\frac{P(A\cap B)}{P(A)}$ équivaut, en multipliant par $P(A)$, à $P(A\cap B)=P(A)P_A(B)$.

**Étape 2 — Remplacer les données.**
Ici $P(A)=0{,}4$ et $P_A(B)=0{,}25$. Donc $P(A\cap B)=0{,}4\times 0{,}25=0{,}1$. On retrouve bien $P_A(B)=\frac{0{,}1}{0{,}4}=0{,}25$, ce qui vérifie le calcul.

**Étape 3 — Multiplier par 100.**
On obtient $100\,P(A\cap B)=100\times 0{,}1=10$. Autrement dit, $A\cap B$ a pour probabilité $10\%$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Écrire la formule du produit.**
Puisque $P(A)=0{,}8>0$, on peut utiliser $P(A\cap B)=P(A)P_A(B)$. Cette formule traduit la définition du conditionnement réécrite sous forme de produit.

**Étape 2 — Remplacer les valeurs.**
Avec $P(A)=0{,}8$ et $P_A(B)=0{,}35$, on obtient $P(A\cap B)=0{,}8\times 0{,}35$. Le résultat doit être inférieur à $P_A(B)$ puisque $P(A)<1$.

**Étape 3 — Calculer et exprimer en pourcentage.**
On trouve $P(A\cap B)=0{,}28$, puis $100\,P(A\cap B)=100\times 0{,}28=28$. L'intersection $A\cap B$ a donc pour probabilité $28\%$.

> **Conclusion.** La valeur cherchée est $\boxed{28}$.`,
    r`**Étape 1 — Rappeler la condition d'existence.**
La probabilité conditionnelle $P_A(B)$ est définie par $P_A(B)=\frac{P(A\cap B)}{P(A)}$ à condition que $P(A)>0$.

**Étape 2 — Examiner le cas P(A)=0.**
Si $P(A)=0$, le dénominateur serait nul et l'écriture de $P_A(B)$ n'aurait pas de sens. On ne peut pas conditionner par un événement de probabilité nulle.

**Étape 3 — Conclure.**
L'affirmation est vraie : lorsque $P(A)=0$, $P_A(B)$ n'est pas défini.

> **Conclusion.** La réponse est « vrai » : si $P(A)=0$, alors $P_A(B)$ n'est pas défini.`,
    r`**Étape 1 — Écrire la définition.**
On sait que $P_A(B)=\frac{P(A\cap B)}{P(A)}$, car $P(A)=0{,}6>0$.

**Étape 2 — Remplacer les données.**
Ici $P(A\cap B)=0{,}24$ et $P(A)=0{,}6$, donc $P_A(B)=\frac{0{,}24}{0{,}6}=0{,}4$.

**Étape 3 — Choisir la proposition.**
La valeur $0{,}4$ correspond à la proposition D. Les autres valeurs proviennent d'une division inversée ou d'une soustraction.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}4$ ».`,
    r`**Étape 1 — Valider A.**
On a $P(A\cap B)=P(A)P_A(B)=0{,}5\times 0{,}3=0{,}15$. L'affirmation A est vraie.

**Étape 2 — Valider B.**
La formule de la réunion conditionnée donne $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)=0{,}3+0{,}4-0{,}1=0{,}6$. B est vraie.

**Étape 3 — Valider C et réfuter D.**
On a $P(A\cap B\cap C)=P(A)P_A(B\cap C)=0{,}5\times 0{,}1=0{,}05$ : C est vraie. En revanche, $P_A(\overline{B})=1-P_A(B)=1-0{,}3=0{,}7$, et non $0{,}3$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}15$. », la proposition B : « $P_A(B\cup C)=0{,}6$. » et la proposition C : « $P(A\cap B\cap C)=0{,}05$. ».`,
    r`**Étape 1 — Utiliser la formule du produit.**
Pour $P(A)>0$, on a $P(A\cap B)=P(A)P_A(B)$.

**Étape 2 — Remplacer les données.**
Ici $P(A)=0{,}25$ et $P_A(B)=0{,}8$, donc $P(A\cap B)=0{,}25\times 0{,}8$.

**Étape 3 — Calculer et choisir.**
On obtient $0{,}2$, ce qui correspond à la proposition A. Les autres valeurs viennent d'une addition ou d'une division par $P_A(B)$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}2$ ».`,
    r`**Étape 1 — Calculer d'abord P_A(B).**
La définition du conditionnement donne $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Ici $P(A\cap B)=0{,}42$ et $P(A)=0{,}7$, donc $P_A(B)=\frac{0{,}42}{0{,}7}=0{,}6$. Ce résultat est bien un nombre compris entre $0$ et $1$.

**Étape 2 — Utiliser l'événement contraire.**
Dans l'univers conditionné par $A$, les événements $B$ et $\overline{B}$ sont contraires. Leurs probabilités conditionnelles s'additionnent donc à $1$ : $P_A(B)+P_A(\overline{B})=1$.

**Étape 3 — Calculer et choisir.**
On obtient $P_A(\overline{B})=1-P_A(B)=1-0{,}6=0{,}4$, ce qui correspond à la proposition C. La valeur $0{,}58$ viendrait d'une soustraction directe $1-0{,}42$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Écrire la formule.**
Puisque $P(A)=\frac14>0$, la relation $P(A\cap B)=P(A)P_A(B)$ s'applique sans réserve. Les fractions se multiplient en multipliant les numérateurs entre eux et les dénominateurs entre eux.

**Étape 2 — Remplacer les fractions.**
Ici $P(A)=\frac14$ et $P_A(B)=\frac25$. On obtient donc $P(A\cap B)=\frac14\times\frac25=\frac{2}{20}$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Simplifier.**
En divisant numérateur et dénominateur par $2$, on trouve $\frac{1}{10}$. La fraction est irréductible. On peut vérifier : $\frac{1/10}{1/4}=\frac{4}{10}=\frac25=P_A(B)$.

> **Conclusion.** La valeur exacte est $\frac{1}{10}$, c'est-à-dire la réponse « 1/10 ».`,
    r`**Étape 1 — Écrire la définition du conditionnement.**
La probabilité de $B$ sachant $A$ est le rapport de la probabilité de l'intersection sur celle de l'événement conditionnant : $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Ici $P(A)=0{,}3>0$, donc le calcul est possible.

**Étape 2 — Remplacer les données.**
On sait que $P(A\cap B)=0{,}18$ et $P(A)=0{,}3$. Donc $P_A(B)=\frac{0{,}18}{0{,}3}=0{,}6$. On vérifie que ce nombre est bien compris entre $0$ et $1$.

**Étape 3 — Multiplier par 100.**
On obtient $100\,P_A(B)=100\times 0{,}6=60$. Cela signifie que l'événement $B$ a une probabilité de $60\%$ de se réaliser sachant que $A$ est réalisé.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Valider A.**
Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$ et $P(A\cap B)=0$. Comme on conditionne par $A$ avec $P(A)>0$, on obtient $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0}{P(A)}=0$. L'affirmation A est vraie.

**Étape 2 — Valider B et C.**
Dans l'univers conditionné par $A$, les événements $B$ et $\overline{B}$ sont contraires, donc leurs probabilités s'additionnent à $1$ : $P_A(\overline{B})=1-P_A(B)$. B est vraie. De même, la formule de la réunion s'applique après conditionnement : $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $P(A)=0$, la division $\frac{P(A\cap B)}{P(A)}$ ne peut pas être effectuée. La probabilité $P_A(B)$ n'est donc pas définie dans ce cas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont incompatibles, alors $P_A(B)=0$. », la proposition B : « $P_A(\overline{B})=1-P_A(B)$. » et la proposition C : « $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$. ».`,
    r`**Étape 1 — Conditionner par A.**
On divise par $P(A)=0{,}5$ : $P_A(B)=\frac{0{,}2}{0{,}5}=0{,}4$, $P_A(C)=\frac{0{,}15}{0{,}5}=0{,}3$ et $P_A(B\cap C)=\frac{0{,}05}{0{,}5}=0{,}1$.

**Étape 2 — Appliquer la formule de la réunion.**
On obtient $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)=0{,}4+0{,}3-0{,}1=0{,}6$.

**Étape 3 — Multiplier par 100.**
Ainsi $100\,P_A(B\cup C)=100\times 0{,}6=60$.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Appliquer la formule de la réunion conditionnée.**
Pour $P(A)>0$, on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.

**Étape 2 — Remplacer les données.**
Ici $P_A(B)=0{,}5$, $P_A(C)=0{,}4$ et $P_A(B\cap C)=0{,}2$. Donc $P_A(B\cup C)=0{,}5+0{,}4-0{,}2$.

**Étape 3 — Calculer et choisir.**
On obtient $0{,}7$, ce qui correspond à la proposition B. La valeur $0{,}9$ correspondrait à une réunion sans intersection.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}7$ ».`,
    r`**Étape 1 — Écrire la formule correcte.**
Pour $P(A)>0$, la formule de la réunion conditionnée est $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.

**Étape 2 — Expliquer le terme oublié.**
Si $B$ et $C$ ne sont pas incompatibles, l'événement $B\cap C$ est compté deux fois dans la somme $P_A(B)+P_A(C)$. Il faut donc retrancher $P_A(B\cap C)$ pour ne pas le compter en double.

**Étape 3 — Donner un contre-exemple.**
Prenons $B=C$ avec $P_A(B)=0{,}4$. Le membre de gauche vaut $P_A(B)=0{,}4$, tandis que la somme proposée vaut $0{,}8$. L'égalité est donc fausse en général.

> **Conclusion.** La réponse est « faux » : on a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$, et non $P_A(B)+P_A(C)$.`,
    r`**Étape 1 — Calculer la réunion conditionnée.**
On a $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)=0{,}6+0{,}5-0{,}3=0{,}8$.

**Étape 2 — Passer à l'intersection avec A.**
Pour $P(A)>0$, on a $P(A\cap(B\cup C))=P(A)P_A(B\cup C)$. Donc cette probabilité vaut $0{,}25\times 0{,}8=0{,}2$.

**Étape 3 — Multiplier par 100.**
On obtient $100\,P(A\cap(B\cup C))=100\times 0{,}2=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Isoler P(A).**
La formule $P(A\cap B)=P(A)P_A(B)$ permet d'écrire $P(A)=\frac{P(A\cap B)}{P_A(B)}$, car $P_A(B)=0{,}3>0$.

**Étape 2 — Remplacer les données.**
On sait que $P(A\cap B)=0{,}12$. Donc $P(A)=\frac{0{,}12}{0{,}3}=0{,}4$.

**Étape 3 — Choisir la proposition.**
La valeur $0{,}4$ correspond à la proposition D. La valeur $0{,}036$ serait obtenue en multipliant au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}4$ ».`,
    r`**Étape 1 — Utiliser le conditionnement par A.**
On a $P(A\cap B\cap C)=P(A)P_A(B\cap C)$. C'est le numérateur pertinent, car $B\cap C$ est précisé dans le conditionnement par $A$.

**Étape 2 — Remplacer les données.**
Ici $P(A)=0{,}9$ et $P_A(B\cap C)=0{,}4$. Donc $P(A\cap B\cap C)=0{,}9\times 0{,}4=0{,}36$.

**Étape 3 — Multiplier par 100.**
On obtient $100\,P(A\cap B\cap C)=100\times 0{,}36=36$.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
  ],
  "1re-probabilites-conditionnelles-p11-s1": [
    r`**Étape 1 — Repérer le chemin qui réalise $A\cap B$.** Dans l'arbre, $A\cap B$ correspond à l'unique chemin qui part de la racine, arrive au nœud $A$, puis suit la branche vers $B$.

**Étape 2 — Multiplier les probabilités des branches.** Le poids de ce chemin est le produit des probabilités portées par ses branches : $P(A\cap B)=P(A)\times P_A(B)=0{,}7\times 0{,}4=0{,}28$. Ce poids est bien compris entre $0$ et $1$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(A\cap B)=100\times 0{,}28=28$. Autrement dit, $P(A\cap B)=28\%$.

> **Conclusion.** La valeur cherchée est $\boxed{28}$.`,
    r`**Étape 1 — Se placer à un nœud de l'arbre.** À chaque nœud, les branches qui en partent représentent les issues possibles de l'étape suivante, conditionnées par le chemin déjà parcouru.

**Étape 2 — Utiliser la règle de la somme.** Ces issues forment une partition de l'univers conditionné, donc la somme des probabilités portées par ces branches vaut $1$. C'est vrai à la racine comme à tout autre nœud.

**Étape 3 — Choisir la proposition.** La somme vaut toujours $1$, indépendamment du nœud considéré. Cela correspond à la proposition C. Les valeurs $0$ et $\frac12$ sont fausses, et la réponse D est contredite par la règle.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Définir le poids d'un chemin.** Dans un arbre pondéré, le poids d'un chemin est le produit des probabilités portées par ses branches. Ce poids est la probabilité de l'intersection des événements rencontrés le long du chemin.

**Étape 2 — Combiner plusieurs chemins.** Un événement $E$ peut être réalisé par plusieurs chemins, qui correspondent à des issues incompatibles. La probabilité de $E$ est donc la somme des poids de tous les chemins qui le réalisent.

**Étape 3 — Conclure.** L'affirmation proposée est exacte : on additionne les poids des chemins qui réalisent l'événement $E$. On ne les multiplie jamais entre eux.

> **Conclusion.** La réponse est « vrai » : la probabilité d'un événement est la somme des poids des chemins qui le réalisent.`,
    r`**Étape 1 — Valider A et B.** Le long d'un chemin, on multiplie les probabilités portées par les branches : A est vraie. À chaque nœud, les branches issues de ce nœud forment une partition de l'univers conditionné : la somme de leurs probabilités vaut $1$. B est vraie.

**Étape 2 — Valider C et réfuter D.** Un événement est réalisé par plusieurs chemins incompatibles : sa probabilité est la somme des poids de ces chemins, donc C est vraie. En revanche, multiplier les poids des chemins ne donnerait pas la bonne probabilité : D est fausse. Par exemple, deux chemins de poids $0{,}1$ réalisant le même événement donnent $0{,}2$ et non $0{,}01$.

**Étape 3 — Conclure.** Les seules affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le poids d'un chemin est le produit des probabilités portées par ses branches. », la proposition B : « La somme des probabilités portées par les branches issues d'un même nœud vaut $1$. » et la proposition C : « La probabilité d'un événement est la somme des poids des chemins qui le réalisent. ».`,
    r`**Étape 1 — Identifier le chemin.** L'événement $\overline{A}\cap B$ est réalisé par le chemin qui va de la racine au nœud $\overline{A}$, puis au nœud $B$.

**Étape 2 — Multiplier les probabilités des branches.** Le poids de ce chemin est le produit des probabilités portées par ses branches : $P(\overline{A}\cap B)=P(\overline{A})\times P_{\overline{A}}(B)=0{,}35\times 0{,}6=0{,}21$. On vérifie que le résultat est inférieur à $P(\overline{A})=0{,}35$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(\overline{A}\cap B)=100\times 0{,}21=21$.

> **Conclusion.** La valeur cherchée est $\boxed{21}$.`,
    r`**Étape 1 — Repérer le chemin.** L'événement $A\cap B$ correspond au chemin qui part de la racine, passe par le nœud $A$, puis suit la branche vers $B$.

**Étape 2 — Appliquer la règle du produit.** Le poids d'un chemin est le produit des probabilités portées par ses branches : $P(A\cap B)=P(A)\times P_A(B)=0{,}8\times 0{,}25=0{,}2$. Le résultat est inférieur à $P(A)=0{,}8$, ce qui est cohérent.

**Étape 3 — Répondre à la question posée.** On obtient $100\times P(A\cap B)=100\times 0{,}2=20$. Sur la branche parallèle, on aurait $P_A(\overline{B})=1-0{,}25=0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Écrire la formule des probabilités composées.** Pour deux événements avec $P(A)>0$, on a $P(A\cap B)=P(A)\times P_A(B)$.

**Étape 2 — Justifier sur l'arbre.** Le chemin menant à $A$ puis à $B$ a pour poids le produit des probabilités portées par ses deux branches, exactement $P(A)\times P_A(B)$.

**Étape 3 — Conclure.** L'affirmation est donc vraie : la probabilité de l'intersection se lit en multipliant les probabilités portées par les branches du chemin, et non en les additionnant.

> **Conclusion.** La réponse est « vrai » : dans un arbre pondéré, $P(A\cap B)$ s'obtient en multipliant les probabilités portées par les branches du chemin menant à $A$, puis à $B$.`,
    r`**Étape 1 — Repérer les chemins qui réalisent B.** Sur l'arbre, $B$ est atteint par deux chemins : le chemin $A$ puis $B$, et le chemin $\overline{A}$ puis $B$. Comme $P(A)=0{,}3$, on a $P(\overline{A})=1-0{,}3=0{,}7$.

**Étape 2 — Calculer le poids de chaque chemin.** Le premier vaut $P(A)\times P_A(B)=0{,}3\times 0{,}6=0{,}18$. Le second vaut $P(\overline{A})\times P_{\overline{A}}(B)=0{,}7\times 0{,}5=0{,}35$.

**Étape 3 — Additionner et choisir.** On obtient $P(B)=0{,}18+0{,}35=0{,}53$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}53$ ».`,
    r`**Étape 1 — Valider A et B.** Le poids du chemin $A$ puis $B$ vaut $P(A)\times P_A(B)=0{,}5\times 0{,}2=0{,}1$ : A est vraie. Le poids du chemin $A$ puis $\overline{B}$ vaut $P(A)\times P_A(\overline{B})=0{,}5\times 0{,}8=0{,}4$ : B est vraie.

**Étape 2 — Valider C.** Les deux chemins issus de $A$ réalisent $A$ : la somme de leurs poids vaut $0{,}1+0{,}4=0{,}5$, soit $P(A)$. C est vraie.

**Étape 3 — Réfuter D.** Les branches issues du nœud $A$ portent $P_A(B)$ et $P_A(\overline{B})$, dont la somme vaut $1$ : ici $0{,}2+0{,}8=1$, et non $0{,}8$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}1$. », la proposition B : « $P(A\cap\overline{B})=0{,}4$. » et la proposition C : « $P(A\cap B)+P(A\cap\overline{B})=0{,}5$. ».`,
    r`**Étape 1 — Utiliser la règle des branches issues d'un nœud.** Au nœud $A$, les deux branches mènent à $B$ et à $\overline{B}$. La somme des probabilités portées par ces branches vaut $1$.

**Étape 2 — Isoler la branche cherchée.** On a donc $P_A(B)+P_A(\overline{B})=1$, d'où $P_A(\overline{B})=1-P_A(B)$. Avec $P_A(B)=0{,}65$, on obtient $P_A(\overline{B})=1-0{,}65=0{,}35$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P_A(\overline{B})=100\times 0{,}35=35$.

> **Conclusion.** La valeur cherchée est $\boxed{35}$.`,
    r`**Étape 1 — Utiliser la règle de la somme à un nœud.** Au nœud $\overline{A}$, les deux branches issues de ce nœud mènent à $B$ et à $\overline{B}$. Leurs probabilités vérifient $P_{\overline{A}}(B)+P_{\overline{A}}(\overline{B})=1$.

**Étape 2 — Calculer la probabilité manquante.** On isole $P_{\overline{A}}(\overline{B})=1-P_{\overline{A}}(B)$. Avec $P_{\overline{A}}(B)=0{,}42$, on obtient $P_{\overline{A}}(\overline{B})=1-0{,}42=0{,}58$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}58$ correspond à la proposition D. La proposition A reproduit la donnée et les autres valeurs proviennent d'une erreur de calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}58$ ».`,
    r`**Étape 1 — Rappeler la règle de lecture.** Dans un arbre pondéré, la probabilité d'un événement $E$ est la somme des poids des chemins qui le réalisent, chaque poids étant le produit des probabilités portées par les branches de son chemin.

**Étape 2 — Expliquer l'erreur de l'énoncé.** L'énoncé remplace la somme par un produit. Or deux chemins incompatibles réalisant le même événement s'additionnent. Par exemple, deux chemins de poids $0{,}1$ et $0{,}2$ donnent une probabilité $0{,}1+0{,}2=0{,}3$, et non $0{,}1\times 0{,}2=0{,}02$.

**Étape 3 — Conclure.** L'affirmation est fausse : on additionne les poids des chemins qui réalisent l'événement $E$.

> **Conclusion.** La réponse est « faux » : la probabilité d'un événement est la somme, et non le produit, des poids des chemins qui le réalisent.`,
    r`**Étape 1 — Écrire la formule des probabilités composées.** Pour trois événements dont les conditionnements sont définis, on a $P(A\cap B\cap C)=P(A)\times P_A(B)\times P_{A\cap B}(C)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}6$, $P_A(B)=0{,}5$ et $P_{A\cap B}(C)=0{,}4$. On obtient donc $P(A\cap B\cap C)=0{,}6\times 0{,}5\times 0{,}4$. Les deux premiers facteurs donnent $P(A\cap B)=0{,}3$.

**Étape 3 — Calculer et multiplier par 100.** On trouve $P(A\cap B\cap C)=0{,}3\times 0{,}4=0{,}12$, puis $100\times P(A\cap B\cap C)=100\times 0{,}12=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Valider A et B.** La formule des probabilités composées pour trois événements donne $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ lorsque les conditionnements sont définis : A est vraie. Pour deux événements, $P(A\cap B)=P(A)\,P_A(B)$ : B est vraie.

**Étape 2 — Réfuter C.** L'égalité $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ n'est vraie qu'en cas d'indépendance mutuelle, pas pour tous événements. Par exemple, avec $A=B=C$ et $P(A)=0{,}5$, on a $P(A\cap A\cap A)=0{,}5$, alors que $P(A)^3=0{,}125$. C est fausse.

**Étape 3 — Valider D.** En appliquant la formule à deux événements $A\cap B$ et $C$, on obtient $P(A\cap B\cap C)=P(A\cap B)\,P_{A\cap B}(C)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$. », la proposition B : « $P(A\cap B)=P(A)\,P_A(B)$. » et la proposition D : « $P(A\cap B\cap C)=P(A\cap B)\,P_{A\cap B}(C)$. ».`,
    r`**Étape 1 — Écrire le poids du chemin.** Le chemin qui réalise $A\cap B\cap C$ a pour poids le produit des probabilités portées par ses trois branches : $P(A\cap B\cap C)=P(A)\times P_A(B)\times P_{A\cap B}(C)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}9$, $P_A(B)=0{,}6$ et $P_{A\cap B}(C)=\frac13$. Donc $P(A\cap B\cap C)=0{,}9\times 0{,}6\times\frac13$. Le début du produit vaut $0{,}54$.

**Étape 3 — Calculer et multiplier par 100.** On obtient $0{,}54\times\frac13=0{,}18$, puis $100\times P(A\cap B\cap C)=100\times 0{,}18=18$.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
    r`**Étape 1 — Utiliser la règle des branches issues d'un nœud.** Au nœud $A\cap B$, les deux branches mènent à $C$ et à $\overline{C}$. Leur somme vaut $1$, donc $P_{A\cap B}(\overline{C})=1-P_{A\cap B}(C)=1-0{,}5=0{,}5$.

**Étape 2 — Calculer le poids du chemin.** D'après la formule des probabilités composées, $P(A\cap B\cap\overline{C})=P(A)\times P_A(B)\times P_{A\cap B}(\overline{C})=0{,}4\times 0{,}7\times 0{,}5$. On obtient $0{,}28\times 0{,}5=0{,}14$.

**Étape 3 — Multiplier par 100 et choisir.** Ainsi $100\times P(A\cap B\cap\overline{C})=100\times 0{,}14=14$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $14$ ».`,
    r`**Étape 1 — Énoncer la règle.** Dans un arbre pondéré, les branches issues de n'importe quel nœud représentent les issues possibles de l'étape suivante, conditionnées par le chemin déjà parcouru.

**Étape 2 — Appliquer la règle de la somme.** Ces issues forment une partition de l'univers conditionné, donc la somme des probabilités portées par les branches issues de ce nœud vaut $1$, que le nœud soit la racine ou non.

**Étape 3 — Conclure.** L'affirmation est fausse : la somme vaut toujours $1$ à chaque nœud de l'arbre, et pas seulement à la racine.

> **Conclusion.** La réponse est « faux » : dans un arbre pondéré, la somme des probabilités des branches issues d'un même nœud vaut $1$ à tout nœud, pas seulement à la racine.`,
    r`**Étape 1 — Repérer les chemins qui réalisent B.** Sur l'arbre, $B$ est atteint par le chemin $A$ puis $B$, et par le chemin $\overline{A}$ puis $B$. Comme $P(A)=0{,}4$, on a $P(\overline{A})=1-0{,}4=0{,}6$.

**Étape 2 — Calculer les poids des deux chemins.** Le premier vaut $P(A)\times P_A(B)=0{,}4\times 0{,}8=0{,}32$. Le second vaut $P(\overline{A})\times P_{\overline{A}}(B)=0{,}6\times 0{,}3=0{,}18$.

**Étape 3 — Additionner et multiplier par 100.** On obtient $P(B)=0{,}32+0{,}18=0{,}5$, puis $100\times P(B)=100\times 0{,}5=50$.

> **Conclusion.** La valeur cherchée est $\boxed{50}$.`,
    r`**Étape 1 — Compléter la branche manquante.** Au nœud $A$, les branches vers $B$ et vers $\overline{B}$ somment à $1$, donc $P_A(\overline{B})=1-P_A(B)=1-0{,}5=0{,}5$. Ainsi $P(A\cap B)=P(A\cap\overline{B})=0{,}2\times 0{,}5=0{,}1$.

**Étape 2 — Calculer le poids de chaque chemin.** Le chemin $A$ puis $B$ puis $C$ vaut $0{,}1\times 0{,}3=0{,}03$. Le chemin $A$ puis $\overline{B}$ puis $C$ vaut $0{,}1\times 0{,}9=0{,}09$.

**Étape 3 — Additionner et choisir.** L'événement $A\cap C$ est réalisé par ces deux chemins, donc $P(A\cap C)=0{,}03+0{,}09=0{,}12$, puis $100\times P(A\cap C)=12$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $12$ ».`,
    r`**Étape 1 — Écrire la formule attendue.** Dans un arbre pondéré, le poids d'un chemin de trois branches vaut $P(A\cap B\cap C)=P(A)\times P_A(B)\times P_{A\cap B}(C)$ : on multiplie trois probabilités, dont deux sont conditionnelles.

**Étape 2 — Examiner les propositions.** La proposition A est la formule de l'indépendance, pas celle des probabilités composées. La proposition C additionne les probabilités au lieu de les multiplier. La proposition D utilise $P_A(C)$ au lieu de $P_{A\cap B}(C)$, ce qui est incorrect.

**Étape 3 — Choisir la proposition.** Seule la proposition B reproduit la formule des probabilités composées avec les bons conditionnements.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)$ ».`,
  ],
  "1re-probabilites-conditionnelles-p11-s2": [
    r`**Étape 1 — Écrire la formule des probabilités totales.** Les événements $A$ et $\overline{A}$ forment une partition de l'univers. On a donc $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}6$, $P_A(B)=0{,}4$, $P(\overline{A})=0{,}4$ et $P_{\overline{A}}(B)=0{,}5$. Donc $P(B)=0{,}6\times 0{,}4+0{,}4\times 0{,}5=0{,}24+0{,}2=0{,}44$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(B)=100\times 0{,}44=44$. Les deux termes $0{,}24$ et $0{,}2$ sont les poids des deux chemins qui réalisent $B$.

> **Conclusion.** La valeur cherchée est $\boxed{44}$.`,
    r`**Étape 1 — Rappeler la partition associée à $A$.** Puisque $0<P(A)<1$, les événements $A$ et $\overline{A}$ forment une partition de l'univers.

**Étape 2 — Écrire la formule des probabilités totales.** On a $P(B)=P(A\cap B)+P(\overline{A}\cap B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.** La proposition B utilise de mauvais conditionnements, la proposition C additionne des probabilités au lieu de pondérer, et la proposition D multiplie les deux termes entre eux au lieu de les additionner.

> **Conclusion.** La bonne réponse est la proposition A : « $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$ ».`,
    r`**Étape 1 — Décomposer l'événement $B$.** Pour tout événement $A$ tel que $0<P(A)<1$, les événements $A$ et $\overline{A}$ forment une partition de l'univers. Donc $B=(A\cap B)\cup(\overline{A}\cap B)$, réunion d'événements incompatibles.

**Étape 2 — Appliquer la formule des probabilités totales.** On en déduit $P(B)=P(A\cap B)+P(\overline{A}\cap B)$. Or $P(A\cap B)=P(A)\,P_A(B)$ et $P(\overline{A}\cap B)=P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 3 — Conclure.** On obtient $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$, pour tout événement $B$. L'égalité proposée est donc vraie.

> **Conclusion.** La réponse est « vrai » : si $0<P(A)<1$, alors $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.`,
    r`**Étape 1 — Valider A et B.** La formule du crible donne $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ : A est vraie. La probabilité de l'événement contraire vérifie $P(\overline{A})=1-P(A)$ : B est vraie.

**Étape 2 — Réfuter C.** L'égalité $P(A\cup B)=P(A)+P(B)$ oublie de retrancher $P(A\cap B)$. Par exemple, avec $A=B$ et $P(A)=0{,}5$, le membre de gauche vaut $0{,}5$ et le membre de droite $1$. C est fausse.

**Étape 3 — Valider D.** Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)P(B)$. En remplaçant dans la formule du crible, on obtient $P(A\cup B)=P(A)+P(B)-P(A)P(B)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. », la proposition B : « $P(\overline{A})=1-P(A)$. » et la proposition D : « Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)-P(A)P(B)$. ».`,
    r`**Étape 1 — Écrire la formule du crible.** Pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}3$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}1$. On obtient $P(A\cup B)=0{,}3+0{,}5-0{,}1=0{,}7$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(A\cup B)=100\times 0{,}7=70$. Sans retrancher l'intersection, on aurait trouvé $0{,}8$, ce qui serait faux.

> **Conclusion.** La valeur cherchée est $\boxed{70}$.`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** Les événements $A$ et $\overline{A}$ forment une partition de l'univers, donc $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}7$, $P_A(B)=0{,}2$, $P(\overline{A})=0{,}3$ et $P_{\overline{A}}(B)=0{,}6$. On obtient $P(B)=0{,}7\times 0{,}2+0{,}3\times 0{,}6=0{,}14+0{,}18$.

**Étape 3 — Calculer.** La somme vaut $P(B)=0{,}32$, puis $100\times P(B)=100\times 0{,}32=32$. Les deux branches contribuent de façon comparable.

> **Conclusion.** La valeur cherchée est $\boxed{32}$.`,
    r`**Étape 1 — Rappeler la formule correcte.** Pour tous événements $A$ et $B$, la formule du crible s'écrit $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Expliquer l'erreur.** L'énoncé omet le terme $-P(A\cap B)$. Or, lorsque $A$ et $B$ se recouvrent, les éléments de l'intersection sont comptés deux fois dans la somme $P(A)+P(B)$.

**Étape 3 — Donner un contre-exemple.** Prenons $A=B$ avec $P(A)=0{,}5$. Alors $P(A\cup B)=P(A)=0{,}5$, tandis que $P(A)+P(B)=1$. L'égalité proposée est donc fausse en général.

> **Conclusion.** La réponse est « faux » : on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, et non $P(A)+P(B)$.`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** Comme $A$ et $\overline{A}$ forment une partition de l'univers, on a $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 2 — Calculer chaque terme.** Le premier vaut $P(A)\,P_A(B)=0{,}65\times 0{,}8=0{,}52$. Le second vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}35\times 0{,}2=0{,}07$.

**Étape 3 — Additionner et choisir.** On obtient $P(B)=0{,}52+0{,}07=0{,}59$, ce qui correspond à la proposition C. Les autres valeurs sont l'un des deux termes seuls ou une erreur de calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}59$ ».`,
    r`**Étape 1 — Valider A.** On a $P(A_1\cap B)=P(A_1)\,P_{A_1}(B)=0{,}5\times 0{,}2=0{,}1$ : A est vraie.

**Étape 2 — Valider B et C.** Avec les trois événements de la partition, la formule des probabilités totales donne $P(B)=\sum_{i=1}^3 P(A_i)\,P_{A_i}(B)$ : B est vraie. Numériquement, $P(B)=0{,}5\times 0{,}2+0{,}3\times 0{,}4+0{,}2\times 0{,}5=0{,}1+0{,}12+0{,}1=0{,}32$ : C est vraie.

**Étape 3 — Réfuter D.** La somme $0{,}2+0{,}4+0{,}5=1{,}1$ additionne les probabilités conditionnelles sans les pondérer par $P(A_i)$ et donne même un nombre supérieur à $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A_1\cap B)=0{,}1$. », la proposition B : « $P(B)=P(A_1)\,P_{A_1}(B)+P(A_2)\,P_{A_2}(B)+P(A_3)\,P_{A_3}(B)$. » et la proposition C : « $P(B)=0{,}32$. ».`,
    r`**Étape 1 — Utiliser l'événement contraire.** Pour tout événement $A$, on a $P(A)+P(\overline{A})=1$, donc $P(\overline{A})=1-P(A)$.

**Étape 2 — Remplacer la donnée.** Ici $P(A)=0{,}18$. On obtient donc $P(\overline{A})=1-0{,}18=0{,}82$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(\overline{A})=100\times 0{,}82=82$. Autrement dit, $\overline{A}$ a pour probabilité $82\%$.

> **Conclusion.** La valeur cherchée est $\boxed{82}$.`,
    r`**Étape 1 — Écrire la formule du crible.** Pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}4$, $P(B)=0{,}7$ et $P(A\cap B)=0{,}25$. Donc $P(A\cup B)=0{,}4+0{,}7-0{,}25$. La somme $P(A)+P(B)=1{,}1$ dépasse $1$, c'est précisément l'intersection qui doit être retranchée.

**Étape 3 — Calculer et choisir.** On obtient $P(A\cup B)=0{,}85$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}85$ ».`,
    r`**Étape 1 — Décomposer $B$ selon la partition.** Les événements $A_1,\ldots,A_n$ sont deux à deux incompatibles et leur réunion est l'univers. Les événements $A_i\cap B$ forment donc une partition de $B$.

**Étape 2 — Additionner les probabilités.** On a $B=(A_1\cap B)\cup\cdots\cup(A_n\cap B)$, donc $P(B)=\sum_{i=1}^n P(A_i\cap B)$. Or, comme $P(A_i)>0$, on a $P(A_i\cap B)=P(A_i)\,P_{A_i}(B)$.

**Étape 3 — Conclure.** On obtient $P(B)=\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $A_1,\ldots,A_n$ est une partition de l'univers avec $P(A_i)>0$, alors $P(B)=\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$.`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** La partition $A_1$, $A_2$, $A_3$ donne $P(B)=P(A_1)\,P_{A_1}(B)+P(A_2)\,P_{A_2}(B)+P(A_3)\,P_{A_3}(B)$.

**Étape 2 — Calculer chaque terme.** On obtient $0{,}2\times 0{,}6=0{,}12$, puis $0{,}5\times 0{,}1=0{,}05$, puis $0{,}3\times 0{,}8=0{,}24$.

**Étape 3 — Additionner et multiplier par 100.** La somme vaut $P(B)=0{,}12+0{,}05+0{,}24=0{,}41$, donc $100\times P(B)=100\times 0{,}41=41$.

> **Conclusion.** La valeur cherchée est $\boxed{41}$.`,
    r`**Étape 1 — Retrouver $P(A\cap B)$ et $P(\overline{A})$.** La formule du crible donne $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}6+0{,}5-0{,}8=0{,}3$ : A est vraie. De plus $P(\overline{A})=1-P(A)=1-0{,}6=0{,}4$ : B est vraie.

**Étape 2 — Valider C.** L'égalité $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ est la formule du crible elle-même : C est vraie.

**Étape 3 — Réfuter D.** Le membre de droite $P(A)+P(B)+P(A\cup B)=0{,}6+0{,}5+0{,}8=1{,}9$ ne peut pas être une probabilité. L'intersection vaut $0{,}3$ et non $1{,}9$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(A\cap B)=0{,}3$. », la proposition B : « $P(\overline{A})=0{,}4$. » et la proposition C : « $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. ».`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** Les événements $A$ et $\overline{A}$ forment une partition de l'univers, donc $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}25$, $P_A(B)=0{,}4$, $P(\overline{A})=0{,}75$ et $P_{\overline{A}}(B)=0{,}6$. On obtient $P(B)=0{,}25\times 0{,}4+0{,}75\times 0{,}6=0{,}1+0{,}45$.

**Étape 3 — Calculer et choisir.** Ainsi $P(B)=0{,}55$, ce qui correspond à la proposition D. Les valeurs $0{,}1$ et $0{,}45$ sont les termes intermédiaires, pas leur somme.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}55$ ».`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** Pour la partition $A_1$, $A_2$, $A_3$, $A_4$, on a $P(B)=\sum_{i=1}^4 P(A_i)\,P_{A_i}(B)$.

**Étape 2 — Calculer les quatre termes.** On obtient successivement $0{,}1\times 0{,}5=0{,}05$, $0{,}2\times 0{,}4=0{,}08$, $0{,}3\times 0{,}2=0{,}06$ et $0{,}4\times 0{,}1=0{,}04$.

**Étape 3 — Additionner et multiplier par 100.** La somme vaut $P(B)=0{,}05+0{,}08+0{,}06+0{,}04=0{,}23$, donc $100\times P(B)=100\times 0{,}23=23$.

> **Conclusion.** La valeur cherchée est $\boxed{23}$.`,
    r`**Étape 1 — Écrire la formule du crible.** On a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}55$, $P(B)=0{,}6$ et $P(A\cap B)=0{,}35$. Donc $P(A\cup B)=0{,}55+0{,}6-0{,}35$.

**Étape 3 — Calculer et choisir.** On obtient $P(A\cup B)=1{,}15-0{,}35=0{,}8$, ce qui correspond à la proposition B. La valeur $1{,}15$ est la somme $P(A)+P(B)$ avant soustraction.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}8$ ».`,
    r`**Étape 1 — Rappeler la formule correcte.** Si $A_1,\ldots,A_n$ est une partition de l'univers, la formule des probabilités totales s'écrit $P(B)=\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$.

**Étape 2 — Expliquer l'erreur.** Les événements $A_i\cap B$ sont incompatibles et leur réunion est $B$ : leurs probabilités s'additionnent. Remplacer la somme par un produit n'a aucune justification.

**Étape 3 — Donner un contre-exemple.** Avec $A$ et $\overline{A}$, $P(A)=P(\overline{A})=0{,}5$, $P_A(B)=0{,}6$ et $P_{\overline{A}}(B)=0{,}2$, on trouve $P(B)=0{,}3+0{,}1=0{,}4$, alors que le produit des termes vaut $0{,}3\times 0{,}1=0{,}03$.

> **Conclusion.** La réponse est « faux » : dans la formule des probabilités totales, on additionne les termes $P(A_i)\,P_{A_i}(B)$, on ne les multiplie pas.`,
    r`**Étape 1 — Isoler l'intersection.** La formule du crible donne $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, donc $P(A\cap B)=P(A)+P(B)-P(A\cup B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}5$, $P(B)=0{,}6$ et $P(A\cup B)=0{,}9$. On obtient $P(A\cap B)=0{,}5+0{,}6-0{,}9=0{,}2$.

**Étape 3 — Multiplier par 100.** Ainsi $100\times P(A\cap B)=100\times 0{,}2=20$. On vérifie que $P(A\cap B)$ est bien inférieur à $P(A)$ et à $P(B)$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Écrire la formule des probabilités totales.** La partition $A_1$, $A_2$, $A_3$ donne $P(B)=P(A_1)\,P_{A_1}(B)+P(A_2)\,P_{A_2}(B)+P(A_3)\,P_{A_3}(B)$.

**Étape 2 — Calculer chaque terme.** On obtient $0{,}5\times 0{,}6=0{,}3$, puis $0{,}3\times 0{,}4=0{,}12$, puis $0{,}2\times 0{,}1=0{,}02$.

**Étape 3 — Additionner et choisir.** La somme vaut $P(B)=0{,}3+0{,}12+0{,}02=0{,}44$, ce qui correspond à la proposition A. La valeur $0{,}11$ serait la moyenne des trois probabilités conditionnelles, ce qui n'a pas de sens ici.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}44$ ».`,
  ],
  "1re-probabilites-conditionnelles-p11-s3": [
    r`**Étape 1 — Écrire la caractérisation de l'indépendance.** Deux événements $A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}4$ et $P(B)=0{,}5$, donc $P(A\cap B)=0{,}4\times 0{,}5=0{,}2$. Le résultat est bien inférieur à chacune des deux probabilités.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(A\cap B)=100\times 0{,}2=20$. Sans l'hypothèse d'indépendance, on n'aurait pas pu calculer cette intersection.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Rappeler la définition.** Deux événements $A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)\,P(B)$.

**Étape 2 — Identifier la bonne proposition.** Cette égalité correspond à la proposition B. Les autres propositions sont incorrectes : la proposition A additionne les probabilités, la proposition C utilise la réunion et la proposition D confond $P_A(B)$ avec $P(A)$.

**Étape 3 — Conclure.** L'indépendance s'exprime par une égalité de produit, et non par une somme ou une réunion.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A\cap B)=P(A)\,P(B)$ ».`,
    r`**Étape 1 — Utiliser l'indépendance.** Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)\,P(B)$.

**Étape 2 — Écrire la probabilité conditionnelle.** Comme $P(A)>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{P(A)\,P(B)}{P(A)}=P(B)$. La probabilité de $B$ ne change donc pas lorsqu'on conditionne par $A$.

**Étape 3 — Conclure.** L'égalité $P_A(B)=P(B)$ est vraie pour tous événements indépendants $A$ et $B$ avec $P(A)>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $A$ et $B$ sont indépendants et $P(A)>0$, alors $P_A(B)=P(B)$.`,
    r`**Étape 1 — Valider A et B.** La définition de l'indépendance donne $P(A\cap B)=P(A)\,P(B)$ : A est vraie. Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont aussi : B est vraie.

**Étape 2 — Réfuter C.** Si $A$ et $B$ sont incompatibles, alors $P(A\cap B)=0$. Or $P(A)>0$ et $P(B)>0$ donnent $P(A)\,P(B)>0$, donc $P(A\cap B)\ne P(A)\,P(B)$. C est fausse.

**Étape 3 — Valider D.** Si $P(A)>0$ et $P_A(B)=P(B)$, alors $P(A\cap B)=P(A)\,P_A(B)=P(A)\,P(B)$ : A et B sont indépendants. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)\,P(B)$. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants. » et la proposition D : « Si $P_A(B)=P(B)$, alors $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Écrire la formule de l'indépendance.** Lorsque $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Remplacer les données.** Ici $P(A)=0{,}3$ et $P(B)=0{,}6$. On obtient donc $P(A\cap B)=0{,}3\times 0{,}6=0{,}18$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(A\cap B)=100\times 0{,}18=18$. L'intersection a donc pour probabilité $18\%$.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
    r`**Étape 1 — Écrire la formule du crible.** Pour tous événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Exploiter l'indépendance.** Comme $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)\,P(B)=0{,}5\times 0{,}4=0{,}2$. Donc $P(A\cup B)=0{,}5+0{,}4-0{,}2$.

**Étape 3 — Calculer.** On obtient $P(A\cup B)=0{,}9-0{,}2=0{,}7$, puis $100\times P(A\cup B)=100\times 0{,}7=70$. Retrancher l'intersection évite de compter deux fois $A\cap B$.

> **Conclusion.** La valeur cherchée est $\boxed{70}$.`,
    r`**Étape 1 — Calculer l'intersection d'événements incompatibles.** Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$ et $P(A\cap B)=0$.

**Étape 2 — Comparer avec le produit.** Comme $P(A)>0$ et $P(B)>0$, on a $P(A)\,P(B)>0$. Ainsi $P(A\cap B)=0\ne P(A)\,P(B)$, donc $A$ et $B$ ne sont pas indépendants.

**Étape 3 — Conclure.** Des événements incompatibles de probabilités non nulles ne sont jamais indépendants. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`,
    r`**Étape 1 — Calculer le produit des probabilités.** Pour tester l'indépendance, on compare $P(A\cap B)$ et $P(A)\,P(B)$. Ici $P(A)\,P(B)=0{,}5\times 0{,}2=0{,}1$.

**Étape 2 — Comparer.** On constate que $P(A\cap B)=0{,}1=P(A)\,P(B)$. Donc $A$ et $B$ sont indépendants : la proposition C est vraie. L'intersection n'est pas vide, donc $A$ et $B$ ne sont pas incompatibles.

**Étape 3 — Vérifier la dernière proposition.** On a $P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}5+0{,}2-0{,}1=0{,}6$, et non $0{,}8$.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Valider A.** On calcule $P(A)\,P(B)=0{,}6\times 0{,}5=0{,}3$, qui est égal à $P(A\cap B)$. Donc $A$ et $B$ sont indépendants : A est vraie.

**Étape 2 — Valider B et C.** Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont aussi : B est vraie. De même, $\overline{A}$ et $\overline{B}$ sont indépendants, donc $P(\overline{A}\cap\overline{B})=(1-0{,}6)\times(1-0{,}5)=0{,}4\times 0{,}5=0{,}2$ : C est vraie.

**Étape 3 — Réfuter D.** On a $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}3}{0{,}6}=0{,}5=P(B)$, et non $0{,}6$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$ et $B$ sont indépendants. », la proposition B : « $A$ et $\overline{B}$ sont indépendants. » et la proposition C : « $P(\overline{A}\cap\overline{B})=0{,}2$. ».`,
    r`**Étape 1 — Exploiter l'indépendance.** Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants eux aussi. On a donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer les probabilités des contraires.** On obtient $P(\overline{A})=1-0{,}2=0{,}8$ et $P(\overline{B})=1-0{,}5=0{,}5$. Donc $P(\overline{A}\cap\overline{B})=0{,}8\times 0{,}5=0{,}4$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(\overline{A}\cap\overline{B})=100\times 0{,}4=40$. On peut vérifier avec $1-P(A\cup B)=1-(0{,}2+0{,}5-0{,}1)=0{,}4$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Utiliser l'incompatibilité.** Si $A$ et $B$ sont incompatibles, alors $A\cap B=\varnothing$ et $P(A\cap B)=0$. Les propositions A et C qui annoncent $P(A\cap B)=0{,}2$ sont donc fausses.

**Étape 2 — Tester l'indépendance.** On calcule $P(A)\,P(B)=0{,}4\times 0{,}5=0{,}2$. Comme $P(A\cap B)=0$ est différent de $0{,}2$, les événements $A$ et $B$ ne sont pas indépendants.

**Étape 3 — Choisir la proposition.** On a $P(A\cap B)=0$ et les événements ne sont pas indépendants, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $P(A\cap B)=0$ et $A$, $B$ ne sont pas indépendants. ».`,
    r`**Étape 1 — Utiliser la propriété des contraires.** Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants, puis $\overline{A}$ et $\overline{B}$ sont indépendants. On peut aussi le vérifier par le calcul.

**Étape 2 — Calculer par le complémentaire.** On a $P(\overline{A}\cap\overline{B})=1-P(A\cup B)=1-P(A)-P(B)+P(A\cap B)$. L'indépendance donne $P(A\cap B)=P(A)\,P(B)$, donc l'expression vaut $1-P(A)-P(B)+P(A)\,P(B)=(1-P(A))(1-P(B))=P(\overline{A})\,P(\overline{B})$.

**Étape 3 — Conclure.** Les événements $\overline{A}$ et $\overline{B}$ sont donc indépendants. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.`,
    r`**Étape 1 — Exploiter l'indépendance.** Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Donc $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer les probabilités des contraires.** Ici $P(\overline{A})=1-0{,}8=0{,}2$ et $P(\overline{B})=1-0{,}3=0{,}7$. On obtient $P(\overline{A}\cap\overline{B})=0{,}2\times 0{,}7=0{,}14$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(\overline{A}\cap\overline{B})=100\times 0{,}14=14$. On peut vérifier que $P(A\cup B)=0{,}8+0{,}3-0{,}24=0{,}86$, donc $1-0{,}86=0{,}14$.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Valider A.** L'indépendance mutuelle de $A$, $B$ et $C$ exige que les événements soient deux à deux indépendants et que $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$. La proposition A énonce exactement ces quatre égalités : elle est vraie.

**Étape 2 — Valider B et D.** La troisième égalité de la définition donne $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ : B est vraie. Pour des événements mutuellement indépendants, les contraires le sont aussi, d'où $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C))$ : D est vraie.

**Étape 3 — Réfuter C.** L'indépendance deux à deux ne suffit pas. Sur deux lancers de pièce, avec $A$ « le premier lancer donne pile », $B$ « le second donne pile » et $C$ « les deux lancers donnent le même résultat », les événements sont deux à deux indépendants, mais $P(A\cap B\cap C)=\frac14$ alors que $P(A)\,P(B)\,P(C)=\frac18$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$, $B$ et $C$ sont mutuellement indépendants si et seulement si $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$ et $P(A\cap B\cap C)=P(A)P(B)P(C)$. », la proposition B : « Si $A$, $B$ et $C$ sont mutuellement indépendants, alors $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$. » et la proposition D : « Si $A$, $B$ et $C$ sont mutuellement indépendants, alors $P(\overline{A}\cap\overline{B}\cap\overline{C})=(1-P(A))(1-P(B))(1-P(C))$. ».`,
    r`**Étape 1 — Utiliser la propriété du conditionnement.** Si $P(A)>0$, les événements $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$.

**Étape 2 — Comparer les valeurs.** Ici $P_A(B)=0{,}3$ et $P(B)=0{,}3$. Les deux nombres sont égaux, donc $A$ et $B$ sont indépendants. La proposition A est vraie.

**Étape 3 — Écarter les autres propositions.** On peut vérifier que $P(A\cap B)=P(A)\,P_A(B)=0{,}7\times 0{,}3=0{,}21\ne 0$, donc $A$ et $B$ ne sont pas incompatibles. De plus $P(A\cup B)=0{,}7+0{,}3-0{,}21=0{,}79$, et non $0{,}1$.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont indépendants. ».`,
    r`**Étape 1 — Utiliser la propriété des contraires.** Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ sont indépendants. Donc $P(\overline{A}\cap B)=P(\overline{A})\times P(B)$.

**Étape 2 — Calculer.** On a $P(\overline{A})=1-0{,}6=0{,}4$ et $P(B)=0{,}2$. On obtient $P(\overline{A}\cap B)=0{,}4\times 0{,}2=0{,}08$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P(\overline{A}\cap B)=100\times 0{,}08=8$. Le résultat est bien inférieur à $P(B)=0{,}2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser les contraires.** Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants. Ainsi $P(\overline{A}\cap\overline{B})=P(\overline{A})\times P(\overline{B})$.

**Étape 2 — Calculer.** On a $P(\overline{A})=1-0{,}5=0{,}5$ et $P(\overline{B})=1-0{,}6=0{,}4$. Donc $P(\overline{A}\cap\overline{B})=0{,}5\times 0{,}4=0{,}2$, puis $100\times P(\overline{A}\cap\overline{B})=20$.

**Étape 3 — Choisir la proposition.** La valeur $20$ correspond à la proposition A. La valeur $80$ serait $P(A)\,P(B)$, et les autres valeurs proviennent d'erreurs.

> **Conclusion.** La bonne réponse est la proposition A : « $20$ ».`,
    r`**Étape 1 — Rappeler la définition complète.** L'indépendance mutuelle de $A$, $B$ et $C$ exige les trois égalités deux à deux et l'égalité $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$.

**Étape 2 — Expliquer l'insuffisance.** Les trois égalités deux à deux ne suffisent pas. Sur deux lancers de pièce, avec $A$ « le premier lancer donne pile », $B$ « le second donne pile » et $C$ « les deux lancers donnent le même résultat », les événements sont deux à deux indépendants.

**Étape 3 — Vérifier la triple intersection.** Pourtant $P(A\cap B\cap C)=\frac14$, alors que $P(A)\,P(B)\,P(C)=\frac12\times\frac12\times\frac12=\frac18$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux » : les égalités deux à deux ne suffisent pas, il faut aussi $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$.`,
    r`**Étape 1 — Calculer la probabilité conditionnelle.** Comme $P(A)=0{,}5>0$, on a $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Ici $P_A(B)=\frac{0{,}3}{0{,}5}=0{,}6$.

**Étape 2 — Comparer avec $P(B)$.** On constate que $P_A(B)=0{,}6$ est différent de $P(B)=0{,}4$. Donc $A$ et $B$ ne sont pas indépendants : le conditionnement par $A$ modifie la probabilité de $B$.

**Étape 3 — Répondre à la question posée.** On multiplie par $100$ : $100\times P_A(B)=100\times 0{,}6=60$. On peut vérifier que $P(A)\,P(B)=0{,}2\ne P(A\cap B)=0{,}3$.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Énoncer la définition.** Trois événements $A$, $B$ et $C$ sont mutuellement indépendants lorsque les trois égalités deux à deux sont vérifiées et que $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$.

**Étape 2 — Examiner les propositions.** La proposition A oublie les égalités deux à deux, la proposition B oublie la triple intersection, et la proposition D oublie l'égalité concernant $B$ et $C$ ainsi que la triple intersection.

**Étape 3 — Choisir.** Seule la proposition C énonce les quatre conditions nécessaires et suffisantes.

> **Conclusion.** La bonne réponse est la proposition C : « Les trois égalités deux à deux et $P(A\cap B\cap C)=P(A)\,P(B)\,P(C)$ sont vérifiées. ».`,
  ],
  "1re-probabilites-conditionnelles-p11-s4": [
    r`**Étape 1 — Écrire la formule de Bayes.** Pour $P(B)>0$, on a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer le numérateur et le dénominateur.** Le numérateur vaut $P(A)\,P_A(B)=0{,}6\times 0{,}5=0{,}3$. Le second terme du dénominateur vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}4\times 0{,}25=0{,}1$, donc le dénominateur est $0{,}3+0{,}1=0{,}4$.

**Étape 3 — Diviser et multiplier par 100.** On obtient $P_B(A)=\frac{0{,}3}{0{,}4}=0{,}75$, puis $100\times P_B(A)=75$.

> **Conclusion.** La valeur cherchée est $\boxed{75}$.`,
    r`**Étape 1 — Construire le dénominateur.** Par la formule des probabilités totales, $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$. C'est le dénominateur de la formule de Bayes.

**Étape 2 — Écrire le numérateur.** L'intersection $A\cap B$ a pour probabilité $P(A)\,P_A(B)$. Ainsi $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A additionne deux probabilités, la proposition B oublie de diviser par $P(B)$, et la proposition D place au numérateur le terme correspondant à $\overline{A}$.

> **Conclusion.** La bonne réponse est la proposition C : « $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$ ».`,
    r`**Étape 1 — Développer le dénominateur.** D'après la formule des probabilités totales appliquée à la partition $A$, $\overline{A}$, on a $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$.

**Étape 2 — Interpréter le rapport.** Le numérateur $P(A)\,P_A(B)$ est égal à $P(A\cap B)$. Le dénominateur est donc bien $P(B)$, et le rapport vaut $\frac{P(A\cap B)}{P(B)}=P_B(A)$.

**Étape 3 — Conclure.** L'affirmation est vraie : le dénominateur de la formule de Bayes n'est rien d'autre que $P(B)$, ce qui suppose $P(B)>0$.

> **Conclusion.** La réponse est « vrai » : si $P(B)>0$, le dénominateur de la formule de Bayes est égal à $P(B)$.`,
    r`**Étape 1 — Valider A et B.** Par définition du conditionnement, $P_B(A)=\frac{P(A\cap B)}{P(B)}$ : A est vraie. La formule des probabilités totales appliquée à la partition $A$, $\overline{A}$ donne $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$ : B est vraie.

**Étape 2 — Valider C.** La formule de Bayes exprime précisément $P_B(A)$ à l'aide des probabilités conditionnelles dans l'autre sens, $P_A(B)$ et $P_{\overline{A}}(B)$ : C est vraie.

**Étape 3 — Réfuter D.** Les deux conditionnels ne coïncident pas en général. Avec $P(A)=0{,}9$, $P(B)=0{,}5$ et $P_A(B)=0{,}4$, on a $P(A\cap B)=0{,}36$, donc $P_B(A)=0{,}72\ne 0{,}4=P_A(B)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_B(A)=\frac{P(A\cap B)}{P(B)}$. », la proposition B : « $P(B)=P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)$. » et la proposition C : « La formule de Bayes permet de calculer $P_B(A)$ à partir de $P_A(B)$ et de $P_{\overline{A}}(B)$. ».`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes du dénominateur.** Le premier vaut $P(A)\,P_A(B)=0{,}4\times 0{,}5=0{,}2$. Le second vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}6\times 0{,}5=0{,}3$. Leur somme est $P(B)=0{,}5$.

**Étape 3 — Diviser et multiplier par 100.** On obtient $P_B(A)=\frac{0{,}2}{0{,}5}=0{,}4$, puis $100\times P_B(A)=100\times 0{,}4=40$. La probabilité a posteriori de $A$ est donc $40\%$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Écrire la formule de Bayes.** Pour $P(B)>0$, $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer numérateur et dénominateur.** Le numérateur vaut $0{,}6\times 0{,}3=0{,}18$. Le terme associé à $\overline{A}$ vaut $0{,}4\times 0{,}8=0{,}32$, donc le dénominateur vaut $P(B)=0{,}18+0{,}32=0{,}5$.

**Étape 3 — Diviser et multiplier par 100.** On obtient $P_B(A)=\frac{0{,}18}{0{,}5}=0{,}36$, puis $100\times P_B(A)=100\times 0{,}36=36$.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
    r`**Étape 1 — Rappeler la condition d'application.** La formule de Bayes s'écrit $P_B(A)=\frac{P(A)\,P_A(B)}{P(B)}$ pour $P(B)>0$ : le dénominateur est $P(B)$.

**Étape 2 — Examiner le cas $P(B)=0$.** Si $P(B)=0$, le dénominateur de la formule est nul et la division n'a pas de sens. La probabilité conditionnelle $P_B(A)$ n'est alors pas définie.

**Étape 3 — Conclure.** La formule de Bayes ne permet donc pas de calculer $P_B(A)$ lorsque $P(B)=0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la formule de Bayes exige $P(B)>0$ ; lorsque $P(B)=0$, $P_B(A)$ n'est pas défini.`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes.** Le numérateur vaut $P(A)\,P_A(B)=0{,}5\times 0{,}4=0{,}2$. Le second terme du dénominateur vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}5\times 0{,}6=0{,}3$. Le dénominateur est donc $P(B)=0{,}5$.

**Étape 3 — Diviser et choisir.** On obtient $P_B(A)=\frac{0{,}2}{0{,}5}=0{,}4$, ce qui correspond à la proposition A. La valeur $0{,}2$ est seulement le numérateur.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4$ ».`,
    r`**Étape 1 — Valider A.** La formule des probabilités totales donne $P(B)=0{,}5\times 0{,}4+0{,}3\times 0{,}6+0{,}2\times 0{,}2=0{,}2+0{,}18+0{,}04=0{,}42$ : A est vraie.

**Étape 2 — Valider B et C.** Pour $A_1$, le numérateur vaut $P(A_1)\,P_{A_1}(B)=0{,}2$. Donc $P_B(A_1)=\frac{0{,}2}{0{,}42}=\frac{20}{42}=\frac{10}{21}$ : B est vraie. La formule de Bayes pour une partition a pour dénominateur $\sum_{i=1}^3 P(A_i)\,P_{A_i}(B)$ : C est vraie.

**Étape 3 — Réfuter D.** Les événements $A_1$, $A_2$, $A_3$ forment une partition conditionnée par $B$, donc $P_B(A_1)+P_B(A_2)+P_B(A_3)=1$, et non $0{,}42$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(B)=0{,}42$. », la proposition B : « $P_B(A_1)=\frac{10}{21}$. » et la proposition C : « Le dénominateur de la formule de Bayes est $\sum_{i=1}^3 P(A_i)\,P_{A_i}(B)$. ».`,
    r`**Étape 1 — Écrire la formule de Bayes.** Pour $P(B)>0$, on a $P_B(A)=\frac{P(A\cap B)}{P(B)}$. Le numérateur $P(A\cap B)$ s'écrit aussi $P(A)\,P_A(B)$.

**Étape 2 — Remplacer les données.** Ici $P(B)=0{,}65$ et $P(A\cap B)=0{,}26$. Donc $P_B(A)=\frac{0{,}26}{0{,}65}=0{,}4$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P_B(A)=100\times 0{,}4=40$. Autrement dit, $A$ a une probabilité de $40\%$ de se réaliser sachant que $B$ est réalisé.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes du dénominateur.** Le numérateur vaut $P(A)\,P_A(B)=0{,}7\times 0{,}2=0{,}14$. Le terme associé à $\overline{A}$ vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}3\times 0{,}6=0{,}18$. Le dénominateur vaut donc $0{,}14+0{,}18=0{,}32$.

**Étape 3 — Diviser et choisir.** On obtient $P_B(A)=\frac{0{,}14}{0{,}32}=\frac{14}{32}=\frac{7}{16}=0{,}4375$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}4375$ ».`,
    r`**Étape 1 — Écrire la formule de Bayes pour une partition.** Pour $P(B)>0$, on a $P_B(A_k)=\frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}$.

**Étape 2 — Interpréter le dénominateur.** La somme $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$ est égale à $\sum_{i=1}^n P(A_i\cap B)$. Les événements $A_i\cap B$ sont incompatibles et de réunion $B$, donc cette somme vaut $P(B)$ par la formule des probabilités totales.

**Étape 3 — Conclure.** Le dénominateur est bien $P(B)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : le dénominateur $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$ de la formule de Bayes est égal à $P(B)$.`,
    r`**Étape 1 — Calculer $P(B)$.** La formule des probabilités totales donne $P(B)=0{,}5\times 0{,}6+0{,}3\times 0{,}2+0{,}2\times 0{,}2=0{,}3+0{,}06+0{,}04=0{,}4$.

**Étape 2 — Appliquer la formule de Bayes.** Le numérateur pour $A_1$ vaut $P(A_1)\,P_{A_1}(B)=0{,}5\times 0{,}6=0{,}3$. Donc $P_B(A_1)=\frac{0{,}3}{0{,}4}=0{,}75$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P_B(A_1)=100\times 0{,}75=75$. Sachant que $B$ est réalisé, $A_1$ a donc une probabilité de $75\%$.

> **Conclusion.** La valeur cherchée est $\boxed{75}$.`,
    r`**Étape 1 — Valider A et B.** La formule de Bayes pour une partition s'écrit $P_B(A_k)=\frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}$ : A est vraie. Le dénominateur est la somme des $P(A_i\cap B)$, qui vaut $P(B)$ par les probabilités totales : B est vraie.

**Étape 2 — Réfuter C.** La proposition C oublie de diviser par $P(B)$. Par exemple, avec $P(B)=0{,}4$ et $P(A_k)\,P_{A_k}(B)=0{,}3$, on a $P_B(A_k)=0{,}75\ne 0{,}3$. C est fausse.

**Étape 3 — Valider D.** Conditionnellement à $B$, les événements $A_1,\ldots,A_n$ forment une partition de l'univers. La somme de leurs probabilités conditionnelles vaut donc $1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_B(A_k)=\frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}$. », la proposition B : « Le dénominateur $\sum_{i=1}^n P(A_i)\,P_{A_i}(B)$ est égal à $P(B)$. » et la proposition D : « $\sum_{k=1}^n P_B(A_k)=1$. ».`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes.** Le numérateur vaut $P(A)\,P_A(B)=0{,}5\times 0{,}3=0{,}15$. Le second terme vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}5\times 0{,}7=0{,}35$. Le dénominateur est donc $P(B)=0{,}15+0{,}35=0{,}5$.

**Étape 3 — Diviser et choisir.** On obtient $P_B(A)=\frac{0{,}15}{0{,}5}=0{,}3$, ce qui correspond à la proposition B. La valeur $0{,}15$ n'est que le numérateur.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}3$ ».`,
    r`**Étape 1 — Calculer $P(B)$.** La formule des probabilités totales donne $P(B)=0{,}4\times 0{,}5+0{,}4\times 0{,}25+0{,}2\times 0{,}5=0{,}2+0{,}1+0{,}1=0{,}4$.

**Étape 2 — Appliquer la formule de Bayes.** Pour $A_2$, le numérateur vaut $P(A_2)\,P_{A_2}(B)=0{,}4\times 0{,}25=0{,}1$. Donc $P_B(A_2)=\frac{0{,}1}{0{,}4}=0{,}25$.

**Étape 3 — Multiplier par 100.** On obtient $100\times P_B(A_2)=100\times 0{,}25=25$. Sachant que $B$ est réalisé, $A_2$ a donc une probabilité de $25\%$.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes.** Le numérateur vaut $0{,}5\times 0{,}6=0{,}3$. Le second terme vaut $0{,}5\times 0{,}2=0{,}1$. Le dénominateur est donc $P(B)=0{,}3+0{,}1=0{,}4$.

**Étape 3 — Diviser et choisir.** On obtient $P_B(A)=\frac{0{,}3}{0{,}4}=0{,}75$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}75$ ».`,
    r`**Étape 1 — Écrire les deux conditionnements.** D'une part $P_B(A)=\frac{P(A\cap B)}{P(B)}$, d'autre part $P_A(B)=\frac{P(A\cap B)}{P(A)}$. Les numérateurs sont égaux, mais les dénominateurs sont différents en général.

**Étape 2 — Donner un contre-exemple.** Prenons $P(A)=0{,}8$, $P(B)=0{,}5$ et $P_A(B)=0{,}4$. Alors $P(A\cap B)=0{,}8\times 0{,}4=0{,}32$, donc $P_B(A)=\frac{0{,}32}{0{,}5}=0{,}64$, tandis que $P_A(B)=0{,}4$.

**Étape 3 — Conclure.** Les deux probabilités conditionnelles sont différentes : l'affirmation est fausse. Elles ne coïncident que dans des cas particuliers, par exemple lorsque $P(A)=P(B)$.

> **Conclusion.** La réponse est « faux » : en général $P_B(A)\ne P_A(B)$ ; on a $P_B(A)=\frac{P(A)\,P_A(B)}{P(B)}$.`,
    r`**Étape 1 — Écrire la formule de Bayes.** On a $P_B(A)=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline{A})\,P_{\overline{A}}(B)}$.

**Étape 2 — Calculer les deux termes.** Le numérateur vaut $P(A)\,P_A(B)=0{,}8\times 0{,}1=0{,}08$. Le second terme vaut $P(\overline{A})\,P_{\overline{A}}(B)=0{,}2\times 0{,}6=0{,}12$. Le dénominateur est donc $P(B)=0{,}08+0{,}12=0{,}2$.

**Étape 3 — Diviser et multiplier par 100.** On obtient $P_B(A)=\frac{0{,}08}{0{,}2}=0{,}4$, puis $100\times P_B(A)=100\times 0{,}4=40$. Malgré $P(A)=0{,}8$, la probabilité a posteriori tombe à $40\%$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Calculer $P(B)$.** La formule des probabilités totales donne $P(B)=0{,}4\times 0{,}5+0{,}2\times 0{,}5+0{,}4\times 0{,}25=0{,}2+0{,}1+0{,}1=0{,}4$.

**Étape 2 — Appliquer la formule de Bayes.** Pour $A_1$, le numérateur vaut $P(A_1)\,P_{A_1}(B)=0{,}4\times 0{,}5=0{,}2$. Donc $P_B(A_1)=\frac{0{,}2}{0{,}4}=0{,}5$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}5$ correspond à la proposition A. La valeur $0{,}2$ est le numérateur, et $0{,}4$ est $P(B)$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}5$ ».`,
  ],
  "1re-probabilites-conditionnelles-p11-s5": [
    r`**Étape 1 — Identifier la situation.** L'issue comporte $k=2$ réalisations de $A$ et $n-k=1$ réalisation de $\overline{A}$, dans un ordre fixé, parmi $n=3$ épreuves indépendantes avec $p=0{,}4$.

**Étape 2 — Appliquer la formule de l'issue ordonnée.** La probabilité vaut $p^k(1-p)^{n-k}=0{,}4^2\times(1-0{,}4)^1=0{,}16\times 0{,}6=0{,}096$. Comme l'ordre est fixé, il n'y a pas de coefficient binomial.

**Étape 3 — Multiplier par 1000.** On obtient $1000\times 0{,}096=96$. Si l'ordre n'était pas fixé, il faudrait multiplier par $\binom{3}{2}=3$.

> **Conclusion.** La valeur cherchée est $\boxed{96}$.`,
    r`**Étape 1 — Écrire le nombre de réalisations.** Une issue comportant $k$ fois $A$ dans un ordre fixé contient $k$ épreuves réussies, chacune de probabilité $p$, et $n-k$ épreuves manquées, chacune de probabilité $1-p$.

**Étape 2 — Utiliser l'indépendance.** Les épreuves étant indépendantes, on multiplie les probabilités : la probabilité de l'issue vaut $p^k(1-p)^{n-k}$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A est la probabilité d'avoir exactement $k$ fois $A$ sans ordre imposé, car elle contient le coefficient binomial. La proposition B oublie les échecs, et la proposition D donne le mauvais exposant à $1-p$.

> **Conclusion.** La bonne réponse est la proposition C : « $p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Décomposer l'issue.** L'issue comporte $k$ épreuves où $A$ est réalisé, chacune de probabilité $p$, et $n-k$ épreuves où $A$ n'est pas réalisé, chacune de probabilité $1-p$.

**Étape 2 — Multiplier grâce à l'indépendance.** Comme les épreuves sont identiques et indépendantes, la probabilité de l'issue est le produit des probabilités de chaque étape : $p^k(1-p)^{n-k}$. L'ordre fixé impose seulement de savoir quelles positions portent $A$.

**Étape 3 — Conclure.** Aucun coefficient binomial n'intervient puisque l'ordre est fixé : l'issue est une seule suite de résultats. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la probabilité de l'issue comportant $k$ fois $A$ dans un ordre fixé est $p^k(1-p)^{n-k}$.`,
    r`**Étape 1 — Valider A, B et C.** Pour une issue avec $k$ fois $A$ dans un ordre fixé, on multiplie $k$ fois $p$ et $n-k$ fois $1-p$ : $p^k(1-p)^{n-k}$, donc A est vraie. Il y a $\binom{n}{k}$ ordres possibles, donc la probabilité d'avoir exactement $k$ fois $A$ est $\binom{n}{k}p^k(1-p)^{n-k}$ : B est vraie. Le contraire de « au moins une fois $A$ » est « jamais $A$ », de probabilité $(1-p)^n$, donc C est vraie.

**Étape 2 — Réfuter D.** La proposition D omet le coefficient binomial $\binom{n}{k}$. Par exemple, avec $n=3$, $k=2$ et $p=0{,}5$, elle donne $\frac18$ alors que la probabilité exacte vaut $3\times\frac18=\frac38$. D est fausse.

**Étape 3 — Conclure.** Les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'une issue comportant $k$ fois $A$ dans un ordre fixé est $p^k(1-p)^{n-k}$. », la proposition B : « La probabilité d'avoir exactement $k$ fois $A$ est $\binom{n}{k}p^k(1-p)^{n-k}$. » et la proposition C : « La probabilité d'avoir au moins une fois $A$ est $1-(1-p)^n$. ».`,
    r`**Étape 1 — Passer à l'événement contraire.** « $A$ se réalise au moins une fois » est le contraire de « $A$ ne se réalise jamais ». Avoir jamais $A$ en $4$ épreuves indépendantes a pour probabilité $(1-p)^4$.

**Étape 2 — Calculer.** Ici $p=0{,}1$ et $n=4$, donc la probabilité cherchée vaut $1-(1-p)^n=1-0{,}9^4=1-0{,}6561=0{,}3439$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Multiplier par 10000.** On obtient $10000\times 0{,}3439=3439$. On vérifie que $0{,}9^4=0{,}6561$ et que la somme des deux probabilités vaut $1$.

> **Conclusion.** La valeur cherchée est $\boxed{3439}$.`,
    r`**Étape 1 — Identifier $n$, $k$ et $p$.** On a $n=3$ épreuves, $k=2$ réalisations de $A$ et $p=0{,}5$. Comme l'ordre n'est pas imposé, il faut tenir compte des différentes positions de $A$.

**Étape 2 — Appliquer la formule.** La probabilité que $A$ se réalise exactement $k$ fois vaut $\binom{n}{k}p^k(1-p)^{n-k}$. Ici $\binom{3}{2}=3$, donc le calcul donne $3\times 0{,}5^2\times 0{,}5^1=3\times 0{,}125=0{,}375$.

**Étape 3 — Multiplier par 1000.** On obtient $1000\times 0{,}375=375$. Le coefficient $3$ correspond aux trois ordres possibles $A\,A\,\overline{A}$, $A\,\overline{A}\,A$ et $\overline{A}\,A\,A$.

> **Conclusion.** La valeur cherchée est $\boxed{375}$.`,
    r`**Étape 1 — Rappeler la formule correcte.** La probabilité que $A$ se réalise exactement $k$ fois en $n$ épreuves identiques et indépendantes est $\binom{n}{k}p^k(1-p)^{n-k}$.

**Étape 2 — Expliquer l'erreur.** L'énoncé donne la probabilité d'une issue comportant $k$ fois $A$ dans un ordre fixé. Il oublie le coefficient binomial $\binom{n}{k}$, qui compte les façons de choisir les $k$ positions de $A$ parmi les $n$ épreuves.

**Étape 3 — Donner un contre-exemple.** Avec $n=3$, $k=2$ et $p=0{,}5$, la formule proposée donne $0{,}5^2\times 0{,}5=0{,}125$, alors que la probabilité exacte est $\binom{3}{2}\times 0{,}125=0{,}375$.

> **Conclusion.** La réponse est « faux » : la probabilité d'avoir exactement $k$ fois $A$ est $\binom{n}{k}p^k(1-p)^{n-k}$, et non $p^k(1-p)^{n-k}$.`,
    r`**Étape 1 — Identifier les paramètres.** On a $n=3$ épreuves identiques et indépendantes, $k=2$ réalisations de $A$ et $p=0{,}4$. L'ordre n'est pas imposé.

**Étape 2 — Appliquer la formule binomiale.** La probabilité vaut $\binom{3}{2}p^2(1-p)^{3-2}$. Or $\binom{3}{2}=3$, donc on obtient $3\times 0{,}4^2\times 0{,}6=3\times 0{,}16\times 0{,}6=3\times 0{,}096$.

**Étape 3 — Calculer et choisir.** Le résultat est $0{,}288$, ce qui correspond à la proposition B. La valeur $0{,}096$ serait celle d'une issue dans un ordre fixé, sans le coefficient $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}288$ ».`,
    r`**Étape 1 — Valider A et B.** Avec $n=4$, $k=2$ et $p=\frac12$, la probabilité d'obtenir exactement deux fois $A$ vaut $\binom{4}{2}\left(\frac12\right)^2\left(\frac12\right)^2=6\times\frac{1}{16}=\frac{6}{16}$ : A est vraie. La probabilité d'obtenir au moins une fois $A$ vaut $1-\left(1-\frac12\right)^4=1-\frac{1}{16}=\frac{15}{16}$ : B est vraie.

**Étape 2 — Valider C.** Une issue comportant deux fois $A$ dans un ordre fixé, par exemple $A\,A\,\overline{A}\,\overline{A}$, a pour probabilité $\left(\frac12\right)^2\left(\frac12\right)^2=\frac{1}{16}$ : C est vraie.

**Étape 3 — Réfuter D.** La valeur $\frac{1}{16}$ est celle d'une issue ordonnée, pas celle d'avoir exactement deux fois $A$, qui vaut $\frac{6}{16}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité d'obtenir exactement deux fois $A$ est $\frac{6}{16}$. », la proposition B : « La probabilité d'obtenir au moins une fois $A$ est $\frac{15}{16}$. » et la proposition C : « La probabilité d'une issue comportant deux fois $A$ dans un ordre fixé est $\frac{1}{16}$. ».`,
    r`**Étape 1 — Passer au contraire.** La probabilité que $A$ se réalise au moins une fois en $n$ épreuves indépendantes est $1-(1-p)^n$. Ici $n=3$ et $p=0{,}2$, donc cette probabilité vaut $1-0{,}8^3$.

**Étape 2 — Calculer.** On a $0{,}8^3=0{,}512$, d'où $1-0{,}512=0{,}488$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Multiplier par 1000.** On obtient $1000\times 0{,}488=488$. La valeur $0{,}512$ correspond à l'événement contraire, jamais $A$ en trois épreuves.

> **Conclusion.** La valeur cherchée est $\boxed{488}$.`,
    r`**Étape 1 — Rappeler la définition du coefficient binomial.** Pour $n\ge 1$ et $0\le k\le n$, le nombre de façons de choisir $k$ épreuves parmi $n$ est $\binom{n}{k}=\frac{n!}{k!(n-k)!}$.

**Étape 2 — Identifier la bonne proposition.** Cette formule correspond à la proposition D. Le numérateur $n!$ compte les ordres des $n$ épreuves, et le dénominateur retire les permutations des $k$ succès et des $n-k$ échecs, qui ne changent pas l'issue.

**Étape 3 — Écarter les autres propositions.** La proposition A oublie $(n-k)!$, la proposition B prend l'inverse, et la proposition C oublie $k!$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{n!}{k!(n-k)!}$ ».`,
    r`**Étape 1 — Passer par l'événement contraire.** L'événement « $A$ se réalise au moins une fois » est le contraire de « $A$ ne se réalise jamais » au cours des $n$ épreuves.

**Étape 2 — Calculer la probabilité du contraire.** Sur une épreuve, la probabilité de ne pas réaliser $A$ est $1-p$. Les épreuves étant indépendantes, la probabilité de ne jamais réaliser $A$ est $(1-p)^n$.

**Étape 3 — Conclure.** On en déduit $P(\text{au moins une fois }A)=1-(1-p)^n$. L'affirmation est vraie pour tout $p$ et tout entier $n\ge 1$.

> **Conclusion.** La réponse est « vrai » : la probabilité que $A$ se réalise au moins une fois en $n$ épreuves identiques et indépendantes est $1-(1-p)^n$.`,
    r`**Étape 1 — Passer au contraire.** La probabilité que $A$ se réalise au moins une fois vaut $1-(1-p)^n$. Ici $n=4$ et $p=0{,}3$, donc cette probabilité est $1-0{,}7^4$.

**Étape 2 — Calculer.** On a $0{,}7^2=0{,}49$, puis $0{,}7^4=0{,}49^2=0{,}2401$. Donc la probabilité cherchée vaut $1-0{,}2401=0{,}7599$.

**Étape 3 — Multiplier par 10000.** On obtient $10000\times 0{,}7599=7599$. La valeur $0{,}2401$ correspond à l'événement contraire, jamais $A$ en quatre épreuves.

> **Conclusion.** La valeur cherchée est $\boxed{7599}$.`,
    r`**Étape 1 — Valider A et B.** Lors de tirages sans remise, la composition de l'urne change après chaque tirage : les épreuves ne sont ni identiques ni indépendantes. La formule binomiale ne s'applique donc pas : A et B sont vraies.

**Étape 2 — Réfuter C.** Deux tirages successifs sans remise ne sont pas indépendants : la probabilité de tirer une boule donnée au second tirage dépend du résultat du premier. Par exemple, avec $2$ boules rouges et $1$ boule bleue, la probabilité d'obtenir rouge au second tirage vaut $\frac12$ si rouge est sorti au premier, et $\frac23$ sinon. C est fausse.

**Étape 3 — Valider D.** Pour $n$ épreuves identiques et indépendantes, la probabilité d'obtenir au moins une fois $A$ vaut $1-(1-p)^n$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Effectuer des tirages sans remise dans une urne ne revient pas à répéter des expériences identiques et indépendantes. », la proposition B : « La formule $\binom{n}{k}p^k(1-p)^{n-k}$ ne s'applique pas à des tirages sans remise. » et la proposition D : « Dans un schéma de $n$ épreuves identiques et indépendantes, la probabilité d'obtenir au moins une fois $A$ est $1-(1-p)^n$. ».`,
    r`**Étape 1 — Identifier $n$, $k$ et $p$.** On a $n=5$ épreuves, $k=2$ réalisations de $A$ et $p=0{,}2$. L'ordre n'est pas imposé, donc on utilise la formule avec le coefficient binomial.

**Étape 2 — Appliquer la formule.** La probabilité vaut $\binom{5}{2}p^2(1-p)^3$. Or $\binom{5}{2}=10$, donc on obtient $10\times 0{,}2^2\times 0{,}8^3=10\times 0{,}04\times 0{,}512$.

**Étape 3 — Calculer et choisir.** On trouve $10\times 0{,}02048=0{,}2048$, ce qui correspond à la proposition A. La valeur $0{,}02048$ serait celle d'une issue dans un ordre fixé.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}2048$ ».`,
    r`**Étape 1 — Identifier les paramètres.** On a $n=5$ épreuves identiques et indépendantes, $k=3$ réalisations de $A$ et $p=0{,}2$. L'ordre des réalisations n'est pas imposé.

**Étape 2 — Appliquer la formule binomiale.** La probabilité vaut $\binom{5}{3}p^3(1-p)^{5-3}$. Or $\binom{5}{3}=10$, donc le calcul donne $10\times 0{,}2^3\times 0{,}8^2=10\times 0{,}008\times 0{,}64=10\times 0{,}0512$.

**Étape 3 — Multiplier par 10000.** La probabilité vaut $0{,}512$, puis $10000\times 0{,}512=512$. La valeur $0{,}0512$ correspond à une issue dans un ordre fixé.

> **Conclusion.** La valeur cherchée est $\boxed{512}$.`,
    r`**Étape 1 — Passer au contraire.** La probabilité que $A$ se réalise au moins une fois en $n$ épreuves indépendantes de probabilité $p$ est $1-(1-p)^n$.

**Étape 2 — Remplacer les données.** Ici $n=4$ et $p=0{,}5$, donc la probabilité cherchée vaut $1-(1-0{,}5)^4=1-\left(\frac12\right)^4=1-\frac{1}{16}$.

**Étape 3 — Calculer et choisir.** On obtient $\frac{15}{16}$, ce qui correspond à la proposition C. La valeur $\frac{1}{16}$ est la probabilité de ne jamais obtenir $A$, et $\frac{4}{16}$ ne correspond à aucune situation correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{15}{16}$ ».`,
    r`**Étape 1 — Analyser les tirages sans remise.** Lorsqu'on tire une boule sans la remettre, la composition de l'urne change après le premier tirage. Les épreuves ne sont donc pas identiques, et la probabilité de succès varie d'un tirage à l'autre.

**Étape 2 — Vérifier l'absence d'indépendance.** Avec $2$ boules rouges et $1$ boule bleue, la probabilité d'obtenir rouge au premier tirage vaut $\frac23$, puis $\frac12$ au second si rouge est déjà sorti. Elle est modifiée par le premier résultat : les tirages ne sont pas indépendants.

**Étape 3 — Conclure.** La formule binomiale suppose des épreuves identiques et indépendantes avec une même probabilité $p$ : elle ne s'applique pas ici. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : des tirages sans remise ne sont ni identiques ni indépendants, et la formule $\binom{n}{k}p^k(1-p)^{n-k}$ ne s'applique pas.`,
    r`**Étape 1 — Passer au contraire.** La probabilité que $A$ se réalise au moins une fois en $n$ épreuves indépendantes vaut $1-(1-p)^n$. Ici $n=3$ et $p=0{,}3$, donc elle vaut $1-0{,}7^3$.

**Étape 2 — Calculer.** On a $0{,}7^3=0{,}343$, d'où $1-0{,}343=0{,}657$. Le résultat est bien compris entre $0$ et $1$.

**Étape 3 — Multiplier par 1000.** On obtient $1000\times 0{,}657=657$. La probabilité de ne jamais réaliser $A$ en trois épreuves vaut $0{,}343$.

> **Conclusion.** La valeur cherchée est $\boxed{657}$.`,
    r`**Étape 1 — Identifier les paramètres.** On a $n=4$ épreuves identiques et indépendantes, $k=2$ réalisations de $A$ et $p=0{,}4$. L'ordre n'est pas imposé.

**Étape 2 — Appliquer la formule binomiale.** La probabilité vaut $\binom{4}{2}p^2(1-p)^2$. Or $\binom{4}{2}=6$, donc on obtient $6\times 0{,}4^2\times 0{,}6^2=6\times 0{,}16\times 0{,}36$.

**Étape 3 — Calculer et choisir.** On trouve $6\times 0{,}0576=0{,}3456$, ce qui correspond à la proposition B. La valeur $0{,}0576$ est celle d'une issue dans un ordre fixé, avant multiplication par $6$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}3456$ ».`,
  ],
};
