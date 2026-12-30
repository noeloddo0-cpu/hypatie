import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-combinatoire (Combinatoire et dénombrement). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-probabilites-p0-s0": [
    { title: r`Principe additif pour des ensembles disjoints`, prompt: r`Si $A$ et $B$ sont deux ensembles finis disjoints avec $\operatorname{Card}(A)=7$ et $\operatorname{Card}(B)=5$, quelle est la valeur de $\operatorname{Card}(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Les trois blocs du chapitre`, prompt: r`Dans ce chapitre, lequel des trois blocs correspond à l'étape « modéliser des expériences répétées » ?`, type: "qcm", options: [r`la combinatoire`, r`la loi binomiale $\mathcal B(n;p)$`, r`les intervalles de fluctuation et de confiance`, r`la trigonométrie`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Combinatoire et loi binomiale`, prompt: r`La combinatoire fournit-elle la formule de la loi binomiale $\mathcal B(n;p)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Probabilité d'une réunion`, prompt: r`Soit $A$ et $B$ deux événements tels que $P(A)=0{,}4$, $P(B)=0{,}5$ et $P(A\cap B)=0{,}2$. Quelle est la valeur de $P(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Cardinal du complémentaire`, prompt: r`Dans un ensemble fini $E$, si $A$ est une partie de $E$ et $\overline A$ son complémentaire, quelle relation est toujours vraie ?`, type: "qcm", options: [r`$\operatorname{Card}(A)=\operatorname{Card}(\overline A)$`, r`$\operatorname{Card}(A)+\operatorname{Card}(\overline A)=\operatorname{Card}(E)$`, r`$\operatorname{Card}(A)-\operatorname{Card}(\overline A)=\operatorname{Card}(E)$`, r`$\operatorname{Card}(A)\times\operatorname{Card}(\overline A)=\operatorname{Card}(E)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité conditionnelle`, prompt: r`Soit $A$ et $B$ deux événements avec $P(B)=0{,}25$ et $P(A\cap B)=0{,}1$. Quelle est la valeur de $P(A\mid B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Indépendance de deux événements`, prompt: r`Deux événements $A$ et $B$ de probabilités non nulles sont indépendants si et seulement si :`, type: "qcm", options: [r`$P(A\cap B)=0$`, r`$P(A\cap B)=P(A)P(B)$`, r`$P(A\cup B)=P(A)+P(B)$`, r`$P(A\mid B)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Formule de la variance`, prompt: r`La variance d'une variable aléatoire $X$ est-elle égale à $E(X^2)-(E(X))^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Prérequis du chapitre`, prompt: r`Cocher les prérequis utiles pour ce chapitre de probabilités.`, type: "multi", options: [r`la notion d'ensemble fini et de cardinal`, r`la probabilité conditionnelle $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$ pour $P(B)>0$`, r`l'espérance et la variance d'une variable aléatoire`, r`la dérivation des fonctions composées`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Lecture d'un coefficient binomial`, prompt: r`Que signifie la notation $\binom nk$ ?`, type: "qcm", options: [r`$k$ parmi $n$`, r`$n$ parmi $k$`, r`$n$ divisé par $k$`, r`$n^k$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Espérance d'une variable aléatoire`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=1)=0{,}3$ et $P(X=2)=0{,}7$. Quelle est la valeur de $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.7 }, difficulty: 3 },
    { title: r`Décider et estimer`, prompt: r`Quel outil permet de décider ou d'estimer à partir d'un échantillon de taille $n$ ?`, type: "qcm", options: [r`la loi binomiale $\mathcal B(n;p)$`, r`la combinatoire`, r`un intervalle de fluctuation ou de confiance`, r`la factorielle $n!$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intervalle de fluctuation`, prompt: r`Dans un intervalle de fluctuation, la proportion $p$ est-elle supposée connue ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Rôle des trois blocs`, prompt: r`Cocher les affirmations vraies sur les trois blocs du chapitre.`, type: "multi", options: [r`la combinatoire fournit la formule de la loi binomiale`, r`la loi binomiale fournit un modèle pour les sondages et les contrôles qualité`, r`l'étude de $F_n=X_n/n$ permet de passer d'une proportion supposée connue à une proportion à estimer`, r`un intervalle de confiance sert lorsque la proportion $p$ est connue avec certitude`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Fréquence observée`, prompt: r`Soit $X_n$ le nombre de succès dans un échantillon de taille $n=200$ et $F_n=X_n/n$. Si $X_n=36$, quelle est la valeur de $F_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 4 },
    { title: r`Variance d'une transformation affine`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=2$ et $V(X)=3$. Quelle est la valeur de $V(2X+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Hypothèses de la loi binomiale`, prompt: r`Avant d'écrire que $X$ suit la loi binomiale $\mathcal B(n;p)$, que faut-il énoncer ?`, type: "qcm", options: [r`uniquement la valeur de $n$`, r`uniquement l'espérance $np$`, r`la variance de $X$ sans hypothèses`, r`les hypothèses du schéma de Bernoulli : épreuves identiques et indépendantes à deux issues`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Intervalle de confiance`, prompt: r`Un intervalle de confiance concerne-t-il une proportion $p$ inconnue ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les intervalles statistiques`, prompt: r`Cocher les affirmations vraies sur les intervalles statistiques.`, type: "multi", options: [r`l'intervalle de fluctuation concerne une proportion $p$ supposée connue`, r`l'intervalle de confiance concerne une proportion $p$ inconnue que l'on estime`, r`une décision statistique se rédige en trois temps : hypothèse, calcul de l'intervalle, comparaison et conclusion prudente`, r`l'intervalle de fluctuation sert à estimer une proportion inconnue`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Probabilité d'une intersection`, prompt: r`Soit $A$ et $B$ deux événements indépendants tels que $P(A)=0{,}3$ et $P(B)=0{,}5$. Quelle est la valeur de $P(A\cap B)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s0": [
    { title: r`Cardinal d'une réunion disjointe`, prompt: r`Si $A$ et $B$ sont deux ensembles finis disjoints avec $\operatorname{Card}(A)=12$ et $\operatorname{Card}(B)=7$, quelle est la valeur de $\operatorname{Card}(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Principe additif pour deux ensembles disjoints`, prompt: r`Si $A$ et $B$ sont deux ensembles finis disjoints, alors :`, type: "qcm", options: [r`$\operatorname{Card}(A\cup B)=\operatorname{Card}(A)\times\operatorname{Card}(B)$`, r`$\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$`, r`$\operatorname{Card}(A\cup B)=\operatorname{Card}(A)-\operatorname{Card}(B)$`, r`$\operatorname{Card}(A\cup B)=\operatorname{Card}(A)\div\operatorname{Card}(B)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ensembles non disjoints`, prompt: r`Si $A$ et $B$ ne sont pas disjoints, a-t-on toujours $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Choix entre deux langues`, prompt: r`Dans un groupe de $25$ élèves, $14$ font de l'anglais et $8$ font de l'allemand, aucun ne fait les deux. Quelle est la valeur du nombre d'élèves qui font au moins une de ces deux langues ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 1 },
    { title: r`Réunion de plusieurs ensembles disjoints`, prompt: r`Un jeu de $32$ cartes est partagé en $4$ couleurs disjointes de $8$ cartes chacune. Combien de cartes contient ce jeu ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$32$`, r`$64$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Issues de couleurs disjointes`, prompt: r`Une urne contient $5$ boules rouges, $3$ boules bleues et $4$ boules vertes. On tire une boule. Quel est le nombre d'issues possibles de cette expérience ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Deux types de mots de passe`, prompt: r`Un mot de passe est soit composé de $4$ chiffres, soit de $4$ lettres. Il y a $10^4$ codes numériques et $26^4$ codes alphabétiques. Combien de mots de passe différents peut-on former ?`, type: "qcm", options: [r`$10^4+26^4$`, r`$10^4\times26^4$`, r`$(10+26)^4$`, r`$10^4-26^4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partition en cas disjoints`, prompt: r`Les cas d'une partition d'un ensemble $E$ sont-ils deux à deux disjoints ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Situations relevant du principe additif`, prompt: r`Cocher les situations où l'on applique le principe additif.`, type: "multi", options: [r`compter les issues d'une expérience qui se partage en cas deux à deux disjoints`, r`additionner les cardinaux d'ensembles deux à deux disjoints`, r`choisir une seule lettre parmi $5$ voyelles et $20$ consonnes`, r`choisir une entrée parmi $2$ et un plat parmi $3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de sports disjoints`, prompt: r`Parmi $30$ élèves, $18$ pratiquent le football, $7$ le basketball et $5$ la natation, chaque élève pratiquant au plus un de ces sports. Combien d'élèves pratiquent au moins un de ces sports ?`, type: "qcm", options: [r`$20$`, r`$25$`, r`$30$`, r`$35$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Codes commençant par un chiffre imposé`, prompt: r`Un code est soit un nombre de deux chiffres commençant par $1$, soit un nombre de deux chiffres commençant par $2$. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Choix d'un seul ouvrage`, prompt: r`Dans une bibliothèque, il y a $12$ romans policiers, $8$ romans de science-fiction et $5$ bandes dessinées. Un lecteur choisit un seul ouvrage. Combien de choix possibles a-t-il ?`, type: "qcm", options: [r`$12$`, r`$20$`, r`$480$`, r`$25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Addition de cardinaux`, prompt: r`Pour compter les issues de deux cas disjoints $A$ et $B$, additionne-t-on $\operatorname{Card}(A)$ et $\operatorname{Card}(B)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés du principe additif`, prompt: r`Cocher les affirmations vraies sur le principe additif.`, type: "multi", options: [r`si $A\cap B=\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$`, r`si $A$ et $B$ ne sont pas disjoints, $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)$`, r`si $A_1,\dots,A_m$ sont deux à deux disjoints, $\operatorname{Card}(A_1\cup\cdots\cup A_m)=\sum_{i=1}^m\operatorname{Card}(A_i)$`, r`si $A\cap B\ne\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Niveaux d'un lycée`, prompt: r`Dans un lycée de $450$ élèves, $180$ sont en seconde, $150$ en première et le reste en terminale. Combien d'élèves sont en terminale ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 4 },
    { title: r`Adhérents d'une association`, prompt: r`Une association propose $3$ activités : théâtre, musique et danse. Il y a $18$ inscrits au théâtre, $12$ à la musique et $9$ à la danse. Aucun adhérent n'est inscrit à plusieurs activités et $7$ adhérents ne pratiquent aucune de ces activités. Quel est le nombre total d'adhérents ?`, type: "numeric", answer: { type: "numeric", value: 46 }, difficulty: 4 },
    { title: r`Cartes qui sont un cœur ou un as`, prompt: r`Dans un jeu de $52$ cartes, combien y a-t-il de cartes qui sont soit un cœur, soit un as ?`, type: "qcm", options: [r`$13$`, r`$17$`, r`$52$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Application directe du principe additif`, prompt: r`Peut-on appliquer directement le principe additif à deux ensembles $A$ et $B$ qui ont un élément en commun ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur le principe additif`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $A\cap B=\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$`, r`dans un jeu de $32$ cartes, le nombre de cartes qui sont un roi ou un trèfle vaut $4+8-1=11$`, r`si $A$ et $B$ ont un élément en commun, il faut retirer $\operatorname{Card}(A\cap B)$ pour obtenir $\operatorname{Card}(A\cup B)$`, r`le principe additif s'applique à des ensembles qui ne sont pas disjoints sans correction`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Élèves étudiant au moins une langue`, prompt: r`Dans une classe de $36$ élèves, $20$ étudient l'espagnol, $15$ l'italien et $8$ étudient les deux langues. Combien d'élèves étudient au moins une de ces deux langues ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s1": [
    { title: r`Menus entrée et plat`, prompt: r`Au restaurant, il y a $3$ entrées et $4$ plats. Combien de menus différents peut-on composer avec une entrée et un plat ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Cardinal d'un produit cartésien`, prompt: r`Si $A$ et $B$ sont deux ensembles finis, alors $\operatorname{Card}(A\times B)$ est égal à :`, type: "qcm", options: [r`$\operatorname{Card}(A)+\operatorname{Card}(B)$`, r`$\operatorname{Card}(A)\times\operatorname{Card}(B)$`, r`$\operatorname{Card}(A)-\operatorname{Card}(B)$`, r`$\operatorname{Card}(A)^{\operatorname{Card}(B)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formation d'un couple`, prompt: r`Pour former un couple $(a;b)\in A\times B$, choisit-on d'abord $a$ puis $b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Code avec lettres puis chiffres`, prompt: r`Un code comporte $2$ lettres puis $3$ chiffres. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 676000 }, difficulty: 1 },
    { title: r`Expérience en trois étapes`, prompt: r`Une expérience se déroule en $3$ étapes avec respectivement $5$, $4$ et $2$ possibilités. Combien d'issues admet-elle ?`, type: "qcm", options: [r`$11$`, r`$20$`, r`$40$`, r`$120$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Tirages successifs avec remise`, prompt: r`Un sac contient $4$ billes rouges et $5$ billes bleues. On tire une bille rouge puis une bille bleue, avec remise. Combien de tirages ordonnés possibles y a-t-il ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Plaques d'immatriculation`, prompt: r`Une plaque d'immatriculation comporte $2$ lettres parmi $26$, puis $3$ chiffres parmi $10$. Combien de plaques différentes peut-on former ?`, type: "qcm", options: [r`$26+10$`, r`$26^2+10^3$`, r`$26^2\times10^3$`, r`$26\times10^3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit des possibilités`, prompt: r`Si une expérience se déroule en $k$ étapes avec $n_i$ possibilités à l'étape $i$, multiplie-t-on les $n_i$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Situations modélisées par le principe multiplicatif`, prompt: r`Cocher les situations modélisées par le principe multiplicatif.`, type: "multi", options: [r`composer un menu avec une entrée parmi $3$ et un plat parmi $4$`, r`choisir un code de $2$ lettres puis $3$ chiffres`, r`choisir une seule boisson parmi $5$ jus et $3$ sodas`, r`former un couple $(a;b)$ avec $a\in A$ et $b\in B$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Choix d'un téléphone`, prompt: r`Un magasin propose $3$ modèles de téléphone en $4$ coloris et $2$ capacités de stockage. Combien de choix différents un client peut-il faire ?`, type: "qcm", options: [r`$9$`, r`$12$`, r`$48$`, r`$24$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Places de parking`, prompt: r`Un parking attribue une place composée d'une lettre parmi $A$, $B$, $C$ et d'un numéro de $1$ à $12$. Combien de places différentes peut-il proposer ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`Chemins dans un arbre de choix`, prompt: r`Un arbre de choix a $3$ branches au premier niveau, $4$ au deuxième et $2$ au troisième. Combien de chemins complets comporte-t-il ?`, type: "qcm", options: [r`$9$`, r`$24$`, r`$12$`, r`$48$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Choix indépendants`, prompt: r`Lorsque les choix à chaque étape sont indépendants, le principe multiplicatif s'applique-t-il pour $k$ étapes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés du principe multiplicatif`, prompt: r`Cocher les affirmations vraies sur le principe multiplicatif.`, type: "multi", options: [r`$\operatorname{Card}(A\times B)=\operatorname{Card}(A)\times\operatorname{Card}(B)$`, r`si une expérience a $k$ étapes avec $n_i$ possibilités à l'étape $i$, alors elle a $n_1\times\cdots\times n_k$ issues`, r`pour un menu entrée et plat avec $3$ entrées et $4$ plats, il y a $12$ menus`, r`pour un menu entrée et plat avec $3$ entrées et $4$ plats, il y a $7$ menus`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Code avec chiffres puis lettres`, prompt: r`Un code comporte $2$ chiffres puis $2$ lettres. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 67600 }, difficulty: 4 },
    { title: r`Grilles de réponses`, prompt: r`Un questionnaire comporte $3$ questions à choix multiples avec respectivement $4$, $5$ et $3$ réponses possibles. Combien de grilles de réponses différentes peut-on remplir ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 4 },
    { title: r`Code de trois chiffres distincts`, prompt: r`Un code de $3$ chiffres distincts choisit son premier chiffre parmi $9$ possibilités, son deuxième parmi $9$ possibilités et son troisième parmi $8$ possibilités. Combien de codes différents peut-on former ?`, type: "qcm", options: [r`$648$`, r`$729$`, r`$504$`, r`$90$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Produit de trois possibilités`, prompt: r`Si $n_1=2$, $n_2=3$ et $n_3=4$, le nombre d'issues d'une expérience en trois étapes est-il égal à $24$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur le principe multiplicatif`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`un code de $4$ chiffres parmi $10$ admet $10^4$ possibilités`, r`une plaque de $2$ lettres puis $3$ chiffres admet $26^2\times10^3$ possibilités`, r`un menu avec $3$ entrées et $4$ plats admet $12$ possibilités`, r`une expérience en $2$ étapes avec $5$ puis $4$ possibilités admet $9$ issues`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Modèles de vélos`, prompt: r`Un revendeur propose $2$ modèles de vélo, chacun en $3$ tailles et $4$ couleurs. Combien de vélos différents peut-il proposer ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s2": [
    { title: r`Mots de trois lettres`, prompt: r`Combien de mots de $3$ lettres peut-on former sur un alphabet de $4$ lettres, en autorisant les répétitions ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 1 },
    { title: r`Nombre de $k$-listes`, prompt: r`Le nombre de $k$-listes d'un ensemble à $n$ éléments est :`, type: "qcm", options: [r`$n+k$`, r`$n^k$`, r`$k^n$`, r`$n!$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Répétitions dans une $k$-liste`, prompt: r`Dans une $k$-liste d'un ensemble à $n$ éléments, les répétitions sont-elles autorisées ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Codes de quatre chiffres`, prompt: r`Combien de codes de $4$ chiffres peut-on former avec les chiffres de $0$ à $9$ ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 1 },
    { title: r`Mots de deux lettres`, prompt: r`Combien de mots de $2$ lettres peut-on former avec les lettres $A$, $B$, $C$, en autorisant les répétitions ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Grilles de QCM`, prompt: r`Un questionnaire comporte $5$ questions, chacune avec $3$ réponses possibles. Combien de grilles de réponses différentes peut-on remplir ?`, type: "numeric", answer: { type: "numeric", value: 243 }, difficulty: 2 },
    { title: r`Codes de trois chiffres`, prompt: r`Combien de codes de $3$ chiffres peut-on former avec les chiffres de $0$ à $9$ ?`, type: "qcm", options: [r`$10+3$`, r`$10^3$`, r`$3^{10}$`, r`$10\times9\times8$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordre des éléments`, prompt: r`Le nombre de $k$-listes d'un ensemble à $n$ éléments dépend-il de l'ordre des éléments ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Situations modélisées par des $k$-listes`, prompt: r`Cocher les situations modélisées par des $k$-listes avec répétition.`, type: "multi", options: [r`former un code de $4$ chiffres`, r`former un mot de $3$ lettres avec répétitions autorisées`, r`choisir $2$ délégués distincts parmi $30$ élèves`, r`répondre à un QCM de $5$ questions avec $4$ choix par question`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Mots de quatre lettres`, prompt: r`Combien de mots de $4$ lettres peut-on former sur un alphabet de $2$ lettres, en autorisant les répétitions ?`, type: "qcm", options: [r`$8$`, r`$12$`, r`$16$`, r`$32$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Codes de cinq chiffres`, prompt: r`Combien de codes de $5$ chiffres peut-on former avec les chiffres de $0$ à $9$ ?`, type: "numeric", answer: { type: "numeric", value: 100000 }, difficulty: 3 },
    { title: r`Mots de passe de trois lettres`, prompt: r`Un clavier comporte $26$ lettres. Combien de mots de passe de $3$ lettres peut-on former en autorisant les répétitions ?`, type: "qcm", options: [r`$26^3$`, r`$26\times25\times24$`, r`$3^{26}$`, r`$26\times3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Puissance $n^k$`, prompt: r`Pour compter les $k$-listes d'un ensemble à $n$ éléments, élève-t-on $n$ à la puissance $k$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formules des $k$-listes`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$`, r`le nombre de codes de $4$ chiffres parmi $10$ chiffres est $10^4$`, r`le nombre de mots de $3$ lettres parmi $26$ lettres est $26^3$`, r`le nombre de $k$-listes d'un ensemble à $n$ éléments est $k^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Digicode à six chiffres`, prompt: r`Un digicode comporte $6$ chiffres. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 1000000 }, difficulty: 4 },
    { title: r`Mots de passe lettres et chiffres`, prompt: r`Un mot de passe comporte $2$ lettres parmi $26$ puis $2$ chiffres parmi $10$, les répétitions étant autorisées. Combien de mots de passe différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 67600 }, difficulty: 4 },
    { title: r`$4$-listes d'un ensemble à $3$ éléments`, prompt: r`Combien de $4$-listes d'un ensemble à $3$ éléments peut-on former ?`, type: "qcm", options: [r`$12$`, r`$24$`, r`$64$`, r`$81$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nombre de $3$-listes`, prompt: r`Un ensemble à $4$ éléments admet-il $4^3=64$ $3$-listes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les $k$-listes`, prompt: r`Cocher les affirmations vraies sur les $k$-listes.`, type: "multi", options: [r`$3^4=81$ est le nombre de $4$-listes d'un ensemble à $3$ éléments`, r`$10^4$ est le nombre de codes de $4$ chiffres`, r`$26^2$ est le nombre de mots de $2$ lettres d'un alphabet de $26$ lettres`, r`$5^2=10$ est le nombre de $2$-listes d'un ensemble à $5$ éléments`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Code chiffres puis lettre`, prompt: r`Un système demande un code de $3$ chiffres parmi $10$ puis $1$ lettre parmi $26$, les répétitions étant autorisées. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 26000 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s3": [
    { title: r`Podium de deux personnes`, prompt: r`Combien de podiums de $2$ personnes peut-on former parmi $5$ personnes, la première et la deuxième place étant distinctes ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Formule des arrangements`, prompt: r`Soient $n\ge1$ et $0\le k\le n$. Le nombre d'arrangements de $k$ éléments parmi $n$ est égal à :`, type: "qcm", options: [r`$n^k$`, r`$\frac{n!}{(n-k)!}$`, r`$\frac{n!}{k!(n-k)!}$`, r`$\frac{n}{n-k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition d'un arrangement`, prompt: r`Un arrangement de $k$ éléments parmi $n$ est-il une liste ordonnée de $k$ éléments distincts choisis parmi $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Code de quatre chiffres distincts`, prompt: r`Combien de codes de $4$ chiffres distincts peut-on former avec les chiffres de $0$ à $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5040 }, difficulty: 1 },
    { title: r`Président et vice-président`, prompt: r`Un club de $6$ personnes élit un président et un vice-président. Combien de résultats possibles y a-t-il ?`, type: "qcm", options: [r`$30$`, r`$15$`, r`$36$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Mots de deux lettres distinctes`, prompt: r`Combien de mots de $2$ lettres distinctes peut-on former avec les $8$ lettres d'un alphabet ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 2 },
    { title: r`Calcul d'un arrangement`, prompt: r`Quelle est la valeur de $A_7^2$ ?`, type: "qcm", options: [r`$14$`, r`$21$`, r`$42$`, r`$49$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Arrangement de zéro élément`, prompt: r`Pour $n\ge1$, a-t-on $A_n^0=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des arrangements`, prompt: r`Cocher les affirmations vraies sur les arrangements.`, type: "multi", options: [r`$A_n^k=n(n-1)\cdots(n-k+1)$`, r`$A_n^k=\frac{n!}{(n-k)!}$`, r`$A_n^n=n!$`, r`$A_n^k=\frac{n!}{k!(n-k)!}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Podium de trois coureurs`, prompt: r`Combien de podiums (premier, deuxième et troisième) peut-on former parmi $6$ coureurs ?`, type: "qcm", options: [r`$20$`, r`$216$`, r`$18$`, r`$120$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Codes de trois lettres distinctes`, prompt: r`Combien de codes de $3$ lettres distinctes peut-on former avec les $5$ lettres de l'alphabet $\{A;B;C;D;E\}$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 3 },
    { title: r`Calcul de $A_9^3$`, prompt: r`Quelle est la valeur de $A_9^3$ ?`, type: "qcm", options: [r`$84$`, r`$729$`, r`$504$`, r`$168$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Formule avec factorielles`, prompt: r`Pour $0\le k\le n$, peut-on écrire $A_n^k=\frac{n!}{(n-k)!}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalités avec des arrangements`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$A_{10}^3=720$`, r`$A_5^5=120$`, r`$A_7^1=7$`, r`$A_8^3=512$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombres à deux chiffres distincts`, prompt: r`Combien de nombres à $2$ chiffres distincts peut-on former avec les chiffres de $1$ à $9$ ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 4 },
    { title: r`Mots de passe sans répétition`, prompt: r`Un clavier comporte $26$ lettres. Combien de mots de passe de $3$ lettres distinctes peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 15600 }, difficulty: 4 },
    { title: r`Quotient de factorielles`, prompt: r`Quelle est la valeur de $\frac{7!}{4!}$ ?`, type: "qcm", options: [r`$210$`, r`$42$`, r`$840$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Répétitions et arrangements`, prompt: r`Dans un arrangement de $k$ éléments parmi $n$, les répétitions d'éléments sont-elles interdites ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les arrangements`, prompt: r`Cocher les affirmations vraies sur les arrangements.`, type: "multi", options: [r`$A_n^k=\frac{n!}{(n-k)!}$ pour $0\le k\le n$`, r`$A_n^k=A_n^{k-1}\times(n-k+1)$ pour $1\le k\le n$`, r`un podium de $3$ personnes parmi $10$ admet $720$ possibilités`, r`$A_n^k=\binom nk$ pour $0\le k\le n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Classement de quatre équipes`, prompt: r`Combien de façons de classer $4$ équipes parmi $7$ y a-t-il ?`, type: "numeric", answer: { type: "numeric", value: 840 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s4": [
    { title: r`Aligner quatre personnes`, prompt: r`Combien de façons différentes peut-on aligner $4$ personnes distinctes les unes à côté des autres ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Nombre de permutations`, prompt: r`Le nombre de permutations de $n$ objets distincts est égal à :`, type: "qcm", options: [r`$n$`, r`$n!$`, r`$n^2$`, r`$2n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Convention pour la factorielle de zéro`, prompt: r`Par convention, a-t-on $0!=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Ranger cinq livres`, prompt: r`Combien de façons différentes peut-on ranger $5$ livres distincts sur une étagère ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 1 },
    { title: r`Calcul de $4!$`, prompt: r`Quelle est la valeur de $4!$ ?`, type: "qcm", options: [r`$24$`, r`$16$`, r`$12$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordres de passage de trois personnes`, prompt: r`Trois personnes $A$, $B$ et $C$ doivent passer l'une après l'autre. Combien d'ordres de passage différents existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Permutations de six objets`, prompt: r`Le nombre de permutations de $6$ objets distincts est égal à :`, type: "qcm", options: [r`$36$`, r`$120$`, r`$720$`, r`$1440$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Arrangement de tous les éléments`, prompt: r`Un arrangement des $n$ éléments parmi $n$ est-il une permutation de ces $n$ éléments ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des permutations`, prompt: r`Cocher les affirmations vraies sur les permutations.`, type: "multi", options: [r`pour $n\ge1$, $n!=n\times(n-1)!$`, r`$0!=1$`, r`le nombre de permutations de $n$ objets distincts est $n!$`, r`le nombre de permutations de $5$ objets distincts est $100$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Classement de cinq équipes`, prompt: r`Combien de classements différents peut-on obtenir avec $5$ équipes distinctes ?`, type: "qcm", options: [r`$25$`, r`$100$`, r`$60$`, r`$120$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Anagrammes du mot EXAMEN`, prompt: r`Le mot EXAMEN comporte $6$ lettres dont deux E. Combien d'anagrammes distincts admet-il ?`, type: "numeric", answer: { type: "numeric", value: 360 }, difficulty: 3 },
    { title: r`Anagrammes du mot ÉCOLE`, prompt: r`Combien d'anagrammes distincts le mot ÉCOLE admet-il, sachant que la lettre E apparaît deux fois ?`, type: "qcm", options: [r`$120$`, r`$60$`, r`$24$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Relation de récurrence des factorielles`, prompt: r`Pour $n\ge1$, a-t-on $n!=n\times(n-1)!$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les permutations`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$5!=120$`, r`le nombre d'anagrammes du mot ANANAS est $\frac{6!}{3!\,2!}=60$`, r`le nombre de permutations de $n$ objets distincts est $n!$`, r`le nombre d'anagrammes du mot ANANAS est $6!=720$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Classement de sept coureurs`, prompt: r`Combien de classements différents peut-on obtenir à l'arrivée de $7$ coureurs distincts ?`, type: "numeric", answer: { type: "numeric", value: 5040 }, difficulty: 4 },
    { title: r`Anagrammes du mot BANANE`, prompt: r`Le mot BANANE comporte $6$ lettres dont deux A et deux N. Combien d'anagrammes distincts admet-il ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 4 },
    { title: r`Anagrammes du mot CASSER`, prompt: r`Combien d'anagrammes distincts le mot CASSER admet-il, sachant que la lettre S apparaît deux fois ?`, type: "qcm", options: [r`$120$`, r`$180$`, r`$360$`, r`$720$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Anagrammes du mot ANANAS`, prompt: r`Le mot ANANAS admet-il $6!=720$ anagrammes distincts ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les permutations`, prompt: r`Cocher les affirmations vraies sur les permutations et les anagrammes.`, type: "multi", options: [r`le nombre d'anagrammes du mot ANANAS est $60$`, r`le nombre d'anagrammes du mot ÉCOLE, qui comporte deux E, est $60$`, r`$6!=720$`, r`le nombre de permutations de $6$ objets distincts est $60$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Anagrammes du mot TERRIBLE`, prompt: r`Le mot TERRIBLE comporte $8$ lettres dont deux R et deux E. Combien d'anagrammes distincts admet-il ?`, type: "numeric", answer: { type: "numeric", value: 10080 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s5": [
    { title: r`Valeur d'un coefficient binomial`, prompt: r`Quelle est la valeur du coefficient binomial $\binom52$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Définition d'une combinaison`, prompt: r`Soient $n\ge0$ et $0\le k\le n$. Une combinaison de $k$ éléments parmi $n$ est :`, type: "qcm", options: [r`une liste ordonnée de $k$ éléments avec répétitions`, r`une liste ordonnée de $k$ éléments distincts`, r`une partie non ordonnée de cardinal $k$`, r`une permutation des $n$ éléments`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordre et combinaison`, prompt: r`Dans une combinaison de $k$ éléments parmi $n$, l'ordre des éléments compte-t-il ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Comité de deux élèves`, prompt: r`Combien de comités de $2$ élèves peut-on former parmi $10$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 1 },
    { title: r`Coefficient binomial $\binom62$`, prompt: r`Quelle est la valeur de $\binom62$ ?`, type: "qcm", options: [r`$30$`, r`$12$`, r`$20$`, r`$15$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Comité de trois élèves`, prompt: r`Combien de comités de $3$ élèves peut-on former parmi $8$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 2 },
    { title: r`Coefficient binomial $\binom73$`, prompt: r`Quelle est la valeur de $\binom73$ ?`, type: "qcm", options: [r`$21$`, r`$35$`, r`$42$`, r`$210$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Lien entre arrangements et combinaisons`, prompt: r`Pour $0\le k\le n$, a-t-on $\binom nk=\frac{A_n^k}{k!}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des combinaisons`, prompt: r`Cocher les affirmations vraies sur les combinaisons.`, type: "multi", options: [r`$\binom nk=\frac{n!}{k!(n-k)!}$`, r`$\binom nk=\frac{A_n^k}{k!}$`, r`$\binom nk$ compte les parties de cardinal $k$ d'un ensemble à $n$ éléments`, r`$\binom nk=A_n^k$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Mains de deux cartes`, prompt: r`Combien de mains de $2$ cartes peut-on obtenir dans un jeu de $12$ cartes ?`, type: "qcm", options: [r`$24$`, r`$132$`, r`$66$`, r`$144$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comité de trois élèves parmi douze`, prompt: r`Combien de comités de $3$ élèves peut-on former parmi $12$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 220 }, difficulty: 3 },
    { title: r`Coefficient binomial $\binom{10}3$`, prompt: r`Quelle est la valeur de $\binom{10}3$ ?`, type: "qcm", options: [r`$720$`, r`$240$`, r`$120$`, r`$360$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comité sans rôle`, prompt: r`Choisir un comité de $2$ élèves parmi $30$, sans attribuer de rôle, relève-t-il d'une combinaison ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Situations modélisées par une combinaison`, prompt: r`Cocher les situations modélisées par une combinaison.`, type: "multi", options: [r`choisir un comité de $3$ élèves parmi $30$`, r`choisir une main de $5$ cartes dans un jeu de $32$ cartes`, r`choisir un délégué et son adjoint parmi $30$ élèves`, r`choisir $2$ délégués sans rôle parmi $30$ élèves`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Mains de cinq cartes dans un jeu de 32`, prompt: r`Combien de mains de $5$ cartes peut-on obtenir dans un jeu de $32$ cartes ?`, type: "numeric", answer: { type: "numeric", value: 201376 }, difficulty: 4 },
    { title: r`Coefficient binomial $\binom{10}5$`, prompt: r`Quelle est la valeur de $\binom{10}5$ ?`, type: "numeric", answer: { type: "numeric", value: 252 }, difficulty: 4 },
    { title: r`Deux délégués parmi huit`, prompt: r`Combien de façons peut-on choisir $2$ délégués parmi $8$ élèves ?`, type: "qcm", options: [r`$28$`, r`$56$`, r`$16$`, r`$64$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Combinaison de zéro élément`, prompt: r`Pour $n\ge0$, a-t-on $\binom n0=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les combinaisons`, prompt: r`Cocher les affirmations vraies sur les combinaisons.`, type: "multi", options: [r`$\binom nk=\frac{n!}{k!(n-k)!}$ pour $0\le k\le n$`, r`$\binom nk=\frac{A_n^k}{k!}$ pour $0\le k\le n$`, r`$\binom{30}{2}=435$`, r`$\binom nk=k!\times A_n^k$ pour $0\le k\le n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Mains de quatre cartes dans un jeu de 32`, prompt: r`Combien de mains de $4$ cartes peut-on obtenir dans un jeu de $32$ cartes ?`, type: "numeric", answer: { type: "numeric", value: 35960 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s6": [
    { title: r`Combinaison de un parmi quinze`, prompt: r`Combien de façons peut-on choisir $1$ élève parmi $15$ élèves, c'est-à-dire quelle est la valeur de $\binom{15}{1}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Valeur de $\binom n0$`, prompt: r`Pour $n\ge0$, le coefficient binomial $\binom n0$ est égal à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$n$`, r`$n!$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Pour $0\le k\le n$, a-t-on $\binom nk=\binom{n}{n-k}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Comité de deux élèves parmi quinze`, prompt: r`Combien de comités de $2$ élèves peut-on former parmi $15$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 105 }, difficulty: 1 },
    { title: r`Ligne cinq du triangle de Pascal`, prompt: r`Quelle est la liste des coefficients binomiaux $\binom5k$ pour $k=0,1,\dots,5$ ?`, type: "qcm", options: [r`$1,5,10,10,5,1$`, r`$1,5,5,1$`, r`$1,4,6,4,1$`, r`$1,6,15,20,15,6,1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Symétrie et calcul de $\binom86$`, prompt: r`Quelle est la valeur de $\binom86$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Coefficient $\binom{100}{98}$`, prompt: r`Quelle est la valeur de $\binom{100}{98}$ ?`, type: "qcm", options: [r`$100$`, r`$9900$`, r`$4950$`, r`$98$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nature entière des coefficients binomiaux`, prompt: r`Pour $0\le k\le n$, le coefficient binomial $\binom nk$ est-il toujours un entier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés élémentaires`, prompt: r`Cocher les affirmations vraies sur les coefficients binomiaux.`, type: "multi", options: [r`$\binom n0=1$`, r`$\binom nn=1$`, r`$\binom nk=\binom{n}{n-k}$`, r`$\binom n2=n(n-1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient $\binom{10}{2}$`, prompt: r`Quelle est la valeur de $\binom{10}{2}$ ?`, type: "qcm", options: [r`$20$`, r`$90$`, r`$100$`, r`$45$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comité de trois élèves parmi trente`, prompt: r`Combien de comités de $3$ élèves peut-on former parmi $30$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 4060 }, difficulty: 3 },
    { title: r`Coefficient $\binom{20}{17}$`, prompt: r`Quelle est la valeur de $\binom{20}{17}$ ?`, type: "qcm", options: [r`$20$`, r`$17$`, r`$1140$`, r`$6840$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Coefficient avec $k$ supérieur à $n$`, prompt: r`A-t-on $\binom57=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalités avec des coefficients binomiaux`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\binom n0=\binom nn=1$`, r`$\binom n1=n$`, r`$\binom nk=0$ si $k>n$`, r`$\binom{10}{4}=\binom{10}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombres à quatre chiffres distincts`, prompt: r`Combien de nombres à $4$ chiffres distincts peut-on former, le premier chiffre ne pouvant pas être $0$ ?`, type: "numeric", answer: { type: "numeric", value: 4536 }, difficulty: 4 },
    { title: r`Mains contenant exactement un as`, prompt: r`Dans un jeu de $32$ cartes, combien de mains de $5$ cartes contiennent exactement un as ?`, type: "numeric", answer: { type: "numeric", value: 81900 }, difficulty: 4 },
    { title: r`Coefficient $\binom72$`, prompt: r`Quelle est la valeur de $\binom72$ ?`, type: "qcm", options: [r`$21$`, r`$42$`, r`$14$`, r`$49$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Symétrie avec $\binom{10}{4}$`, prompt: r`A-t-on $\binom{10}{4}=\binom{10}{6}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les coefficients binomiaux`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\binom n2=\frac{n(n-1)}{2}$`, r`$\binom{32}{5}-\binom{28}{5}=103096$`, r`$\binom{10}{3}=\binom{10}{7}$`, r`$\binom n0=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Mains contenant au moins un as`, prompt: r`Dans un jeu de $32$ cartes, combien de mains de $5$ cartes contiennent au moins un as ?`, type: "numeric", answer: { type: "numeric", value: 103096 }, difficulty: 6 },
  ],
  "tle-probabilites-p1-s7": [
    { title: r`Au moins une carte rouge`, prompt: r`Dans un jeu de $6$ cartes, dont $2$ cartes rouges et $4$ cartes noires, combien de mains de $2$ cartes contiennent au moins une carte rouge ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Stratégie pour « au moins un »`, prompt: r`Pour compter les issues vérifiant une condition du type « au moins un », quelle stratégie est souvent la plus simple ?`, type: "qcm", options: [r`compter directement chaque cas favorable sans simplification`, r`passer par l'événement complémentaire « aucun »`, r`utiliser uniquement le principe multiplicatif`, r`additionner les cardinaux de tous les cas sans vérifier qu'ils sont disjoints`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Complémentaire de « au moins un »`, prompt: r`Pour compter les issues vérifiant « au moins un », peut-on passer par le complémentaire « aucun » et calculer $\operatorname{Card}(E)-\operatorname{Card}(\overline A)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombres à deux chiffres contenant un 7`, prompt: r`Combien de nombres à $2$ chiffres (de $10$ à $99$) contiennent au moins un chiffre $7$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 1 },
    { title: r`Comité de trois parmi vingt`, prompt: r`Quelle est la valeur de $\binom{20}{3}$ ?`, type: "qcm", options: [r`$1140$`, r`$6840$`, r`$8000$`, r`$60$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Au moins une carte rouge parmi dix`, prompt: r`Dans un jeu de $10$ cartes, dont $3$ cartes rouges et $7$ cartes noires, combien de mains de $3$ cartes contiennent au moins une carte rouge ?`, type: "numeric", answer: { type: "numeric", value: 85 }, difficulty: 2 },
    { title: r`Rôle de l'ordre dans un dénombrement`, prompt: r`Le produit $20\times19\times18=6840$ correspond au nombre :`, type: "qcm", options: [r`$\binom{20}{3}$`, r`$A_{20}^3$`, r`$\binom{20}{18}$`, r`$\frac{20!}{3!}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Partition en cas disjoints`, prompt: r`Pour appliquer $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$, deux cas d'une partition utilisée pour un dénombrement doivent-ils être disjoints ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Comparaison combinaison et arrangement`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour compter un événement du type « au moins un », on peut passer par le complémentaire « aucun »`, r`$\binom{20}{3}=1140$`, r`$20\times19\times18=6840$`, r`$\binom{20}{3}=6840$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Mains contenant au moins un as`, prompt: r`Dans un jeu de $32$ cartes, combien de mains de $5$ cartes contiennent au moins un as ?`, type: "qcm", options: [r`$201376$`, r`$103096$`, r`$98280$`, r`$81900$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Codes contenant au moins un zéro`, prompt: r`Combien de codes de $3$ chiffres (de $000$ à $999$) contiennent au moins une fois le chiffre $0$ ?`, type: "numeric", answer: { type: "numeric", value: 271 }, difficulty: 3 },
    { title: r`Au moins un as dans un jeu de huit cartes`, prompt: r`Dans un jeu de $8$ cartes, dont $2$ as et $6$ autres cartes, combien de mains de $2$ cartes contiennent au moins un as ?`, type: "qcm", options: [r`$15$`, r`$28$`, r`$13$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Complémentaire de « au moins un »`, prompt: r`Le complémentaire $\overline A$ d'un événement $A$ du type « au moins un » est-il un événement du type « aucun » ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Stratégies de dénombrement`, prompt: r`Cocher les affirmations vraies sur les stratégies de dénombrement.`, type: "multi", options: [r`pour compter les mains contenant au moins un as, on peut retirer les mains sans as du total`, r`pour un ensemble compliqué, on peut le partitionner en cas disjoints`, r`$\binom{20}{3}=1140$ et $20\times19\times18=6840$`, r`pour compter un événement du type au moins un, il faut toujours additionner tous les cas un par un`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombres à trois chiffres contenant un zéro`, prompt: r`Combien de nombres à $3$ chiffres (de $100$ à $999$) contiennent au moins un chiffre $0$ ?`, type: "numeric", answer: { type: "numeric", value: 171 }, difficulty: 4 },
    { title: r`Nombres à quatre chiffres contenant un zéro`, prompt: r`Combien de nombres à $4$ chiffres (de $1000$ à $9999$) contiennent au moins un chiffre $0$ ?`, type: "numeric", answer: { type: "numeric", value: 2439 }, difficulty: 4 },
    { title: r`Nombres à quatre chiffres distincts sans zéro initial`, prompt: r`Parmi les nombres à $4$ chiffres distincts, combien y en a-t-il dont le premier chiffre n'est pas $0$ ?`, type: "qcm", options: [r`$5040$`, r`$4032$`, r`$3024$`, r`$4536$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Partition selon le premier chiffre`, prompt: r`Pour compter les nombres à quatre chiffres distincts, sépare-t-on le cas où le premier chiffre est $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les stratégies de comptage`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`le nombre de mains de $5$ cartes d'un jeu de $32$ contenant au moins un as est $\binom{32}{5}-\binom{28}{5}$`, r`le nombre de mains de $5$ cartes d'un jeu de $32$ contenant exactement un as est $\binom41\binom{28}{4}$`, r`pour compter les nombres à quatre chiffres distincts, on peut écarter les cas où le premier chiffre est $0$`, r`$\binom{32}{5}-\binom{28}{5}=\binom{28}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Mains contenant exactement un as`, prompt: r`Dans un jeu de $32$ cartes, combien de mains de $5$ cartes contiennent exactement un as ?`, type: "numeric", answer: { type: "numeric", value: 81900 }, difficulty: 6 },
  ],
  "tle-probabilites-p2-s0": [
    { title: r`Appliquer la relation de Pascal`, prompt: r`Quelle égalité est une application directe de la relation de Pascal ?`, type: "qcm", options: [r`$\binom{7}{3}=\binom{6}{3}+\binom{6}{2}$`, r`$\binom{7}{3}=\binom{6}{3}+\binom{6}{3}$`, r`$\binom{7}{3}=\binom{7}{2}+\binom{7}{3}$`, r`$\binom{7}{3}=\binom{6}{2}+\binom{6}{1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de deux coefficients voisins`, prompt: r`En utilisant la relation de Pascal, calculer $\binom{6}{2}+\binom{6}{3}$.`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 1 },
    { title: r`Cas limite k égal n`, prompt: r`Pour $n\ge 1$, la relation de Pascal appliquée avec $k=n$ et la convention $\binom{n}{k}=0$ hors des bornes donne :`, type: "qcm", options: [r`$\binom{n}{n}=\binom{n-1}{n}=0$`, r`$\binom{n}{n}=\binom{n-1}{n-1}+\binom{n-1}{n}=2$`, r`$\binom{n}{n}=\binom{n-1}{n-1}=1$`, r`$\binom{n}{n}=n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Égalités issues de la relation de Pascal`, prompt: r`Quelles égalités sont des applications correctes de la relation de Pascal ?`, type: "multi", options: [r`$\binom{8}{3}=\binom{7}{3}+\binom{7}{2}$`, r`$\binom{5}{2}=\binom{4}{2}+\binom{4}{1}$`, r`$\binom{9}{4}=\binom{8}{4}+\binom{8}{3}$`, r`$\binom{6}{2}=\binom{5}{2}+\binom{5}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer un coefficient par Pascal`, prompt: r`Sachant que $\binom{8}{3}=56$ et $\binom{8}{4}=70$, calculer $\binom{9}{4}$ à l'aide de la relation de Pascal.`, type: "numeric", answer: { type: "numeric", value: 126 }, difficulty: 2 },
    { title: r`Rôle de l'élément fixé dans la démonstration`, prompt: r`Dans la démonstration combinatoire de la relation de Pascal, on considère un ensemble $E$ à $n$ éléments et un élément fixé $a\in E$. Combien y a-t-il de parties de $E$ à $k$ éléments contenant $a$ ?`, type: "qcm", options: [r`$\binom{n-1}{k}$`, r`$\binom{n-1}{k-1}$`, r`$\binom{n}{k-1}$`, r`$\binom{n-1}{k+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer un coefficient par Pascal`, prompt: r`Sachant que $\binom{9}{3}=84$ et $\binom{9}{4}=126$, calculer $\binom{10}{4}$.`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 2 },
    { title: r`Vérifier des égalités de Pascal`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{7}{2}=\binom{6}{2}+\binom{6}{1}$`, r`$\binom{8}{5}=\binom{7}{5}+\binom{7}{4}$`, r`$\binom{6}{3}=\binom{5}{3}+\binom{5}{2}$`, r`$\binom{9}{2}=\binom{8}{2}+\binom{8}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Retrouver l'indice manquant`, prompt: r`La relation de Pascal s'écrit $\binom{12}{5}=\binom{11}{5}+\binom{11}{k}$. Déterminer l'entier $k$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Taille de l'ensemble privé de a`, prompt: r`Dans la démonstration combinatoire de la relation de Pascal, on note $E$ un ensemble à $n$ éléments et $a\in E$. Combien d'éléments possède l'ensemble $E\setminus\{a\}$ ?`, type: "short", answer: { type: "short", accepted: ["n-1", "n - 1"] }, difficulty: 3 },
    { title: r`Interprétation combinatoire de la relation de Pascal`, prompt: r`Soit $E$ un ensemble à $n$ éléments et $a\in E$. Dans la démonstration combinatoire de la relation de Pascal, laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Les parties de $E$ à $k$ éléments qui ne contiennent pas $a$ sont au nombre de $\binom{n-1}{k}$`, r`Les parties de $E$ à $k$ éléments qui contiennent $a$ sont au nombre de $\binom{n-1}{k}$`, r`Les parties de $E$ à $k$ éléments qui contiennent $a$ sont au nombre de $\binom{n}{k-1}$`, r`Les parties de $E$ à $k$ éléments qui ne contiennent pas $a$ sont au nombre de $\binom{n-1}{k-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calculer un coefficient par Pascal`, prompt: r`Sachant que $\binom{10}{4}=210$ et $\binom{10}{5}=252$, calculer $\binom{11}{5}$.`, type: "numeric", answer: { type: "numeric", value: 462 }, difficulty: 3 },
    { title: r`Cas particuliers de la relation de Pascal`, prompt: r`Pour $n\ge 1$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{n}{0}=\binom{n-1}{0}=1$`, r`$\binom{n}{n}=\binom{n-1}{n-1}=1$`, r`$\binom{n}{1}=\binom{n-1}{1}+\binom{n-1}{0}$`, r`$\binom{n}{n}=\binom{n-1}{n}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre une équation avec la relation de Pascal`, prompt: r`Déterminer l'entier $n\ge 2$ tel que $\binom{n}{2}+\binom{n}{1}=15$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Deux coefficients de la ligne précédente`, prompt: r`Pour $n\ge 1$ et $1\le k\le n-1$, la relation de Pascal exprime-t-elle $\binom{n}{k}$ à l'aide de deux coefficients de la ligne $n-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Parties contenant au moins un des deux éléments`, prompt: r`Soit $E$ un ensemble à $n$ éléments ($n\ge 2$) et $a$, $b$ deux éléments distincts de $E$. Combien de parties de $E$ à $k$ éléments contiennent $a$ ou $b$ (au moins l'un des deux) ?`, type: "qcm", options: [r`$\binom{n-1}{k-1}+\binom{n-1}{k-2}$`, r`$\binom{n-1}{k-1}$`, r`$2\binom{n-1}{k-1}$`, r`$2\binom{n-1}{k-1}-\binom{n-2}{k-2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calculer un coefficient par Pascal`, prompt: r`Sachant que $\binom{12}{5}=792$ et $\binom{12}{6}=924$, calculer $\binom{13}{6}$.`, type: "numeric", answer: { type: "numeric", value: 1716 }, difficulty: 5 },
    { title: r`Égalités de Pascal pour tout n`, prompt: r`Pour $n\ge 3$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{n}{2}=\binom{n-1}{2}+\binom{n-1}{1}$`, r`$\binom{n}{n-1}=\binom{n-1}{n-1}+\binom{n-1}{n-2}$`, r`$\binom{n}{n-2}=\binom{n-1}{n-2}+\binom{n-1}{n-3}$`, r`$\binom{n}{2}=\binom{n-1}{2}+\binom{n-1}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Résoudre une équation avec la relation de Pascal`, prompt: r`Déterminer l'entier $n\ge 2$ tel que $\binom{n}{2}+\binom{n}{1}=28$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Valeur du coefficient k égal n`, prompt: r`Pour $n\ge 1$, la relation de Pascal appliquée avec $k=n$ donne $\binom{n}{n}=\binom{n-1}{n-1}$. Que vaut $\binom{n}{n}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 6 },
  ],
  "tle-probabilites-p2-s1": [
    { title: r`Reconnaître la formule d'itération`, prompt: r`Quelle égalité traduit la formule d'itération pour $1\le k\le n$ ?`, type: "qcm", options: [r`$\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$`, r`$\binom{n}{k}=\frac{k}{n}\binom{n-1}{k-1}$`, r`$\binom{n}{k}=\frac{n}{k}\binom{n-1}{k}$`, r`$\binom{n}{k}=n\binom{n-1}{k-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer un coefficient par itération`, prompt: r`En utilisant la formule d'itération $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$, calculer $\binom{8}{3}$.`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 1 },
    { title: r`Calculer un coefficient par itération`, prompt: r`Sachant que $\binom{8}{1}=8$, que vaut $\binom{9}{2}$ d'après la formule d'itération ?`, type: "qcm", options: [r`$18$`, r`$32$`, r`$36$`, r`$72$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérifier des égalités d'itération`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{7}{3}=\frac{7}{3}\binom{6}{2}$`, r`$\binom{9}{4}=\frac{9}{4}\binom{8}{3}$`, r`$\binom{6}{2}=\frac{6}{2}\binom{5}{1}$`, r`$\binom{8}{3}=\frac{3}{8}\binom{7}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer un coefficient par itération`, prompt: r`Sachant que $\binom{11}{4}=330$, calculer $\binom{12}{5}$ à l'aide de la formule d'itération.`, type: "numeric", answer: { type: "numeric", value: 792 }, difficulty: 2 },
    { title: r`Domaine de validité de la formule d'itération`, prompt: r`La formule d'itération $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ est valable pour :`, type: "qcm", options: [r`$0\le k\le n$`, r`$1\le k\le n$`, r`$1\le k\le n-1$`, r`$k\ge 0$ quelconque`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver n avec la formule d'itération`, prompt: r`On sait que $\binom{n}{3}=35$ et $\binom{n-1}{2}=15$. En utilisant la formule d'itération, déterminer l'entier $n$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Symétrie et formule d'itération`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{10}{7}=\binom{10}{3}$`, r`$\binom{10}{3}=\frac{10}{3}\binom{9}{2}$`, r`$\binom{10}{7}=\frac{10}{7}\binom{9}{6}$`, r`$\binom{10}{7}=\frac{7}{10}\binom{9}{6}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer un coefficient par itération`, prompt: r`Calculer $\binom{15}{14}$ en utilisant la formule d'itération.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Cas k égal zéro`, prompt: r`La formule d'itération $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ est-elle valable pour $k=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Calculer un coefficient par itération`, prompt: r`En utilisant la formule d'itération, que vaut $\binom{20}{18}$ ?`, type: "qcm", options: [r`$171$`, r`$1140$`, r`$380$`, r`$190$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer un coefficient par itération`, prompt: r`Calculer $\binom{16}{14}$ à l'aide de la formule d'itération.`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 3 },
    { title: r`Itération et symétrie`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{12}{5}=\frac{12}{5}\binom{11}{4}$`, r`$\binom{12}{7}=\binom{12}{5}$`, r`$\binom{12}{7}=\frac{12}{7}\binom{11}{6}$`, r`$\binom{12}{7}=\frac{7}{12}\binom{11}{6}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre une équation avec la formule d'itération`, prompt: r`Déterminer l'entier $n\ge 2$ tel que $\binom{n}{2}=45$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Utilité de la formule d'itération`, prompt: r`Pour $1\le k\le n$, la formule d'itération permet-elle de calculer $\binom{n}{k}$ à partir de $\binom{n-1}{k-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Appliquer deux fois la formule d'itération`, prompt: r`Pour $2\le k\le n$, on applique la formule d'itération une deuxième fois à $\binom{n-1}{k-1}$. On obtient :`, type: "qcm", options: [r`$\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$`, r`$\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-1}$`, r`$\binom{n}{k}=\frac{n}{k(k-1)}\binom{n-2}{k-2}$`, r`$\binom{n}{k}=\frac{n(n-1)}{k^2}\binom{n-2}{k-2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Itérer deux fois pour calculer un coefficient`, prompt: r`En appliquant deux fois la formule d'itération et sachant que $\binom{8}{1}=8$, calculer $\binom{10}{3}$.`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 5 },
    { title: r`Formes équivalentes de la formule d'itération`, prompt: r`Pour $1\le k\le n$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$`, r`$k\binom{n}{k}=n\binom{n-1}{k-1}$`, r`$\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$ pour $k\ge 2$`, r`$\binom{n}{k}=\frac{k}{n}\binom{n-1}{k-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Résoudre une équation avec la formule d'itération`, prompt: r`Déterminer l'entier $n\ge 3$ tel que $\binom{n}{3}=4\binom{n-1}{2}$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Cas k égal n dans la formule d'itération`, prompt: r`Pour $n\ge 1$, la formule d'itération avec $k=n$ donne $\binom{n}{n}=\frac{n}{n}\binom{n-1}{n-1}$. Que vaut $\binom{n}{n}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 6 },
  ],
  "tle-probabilites-p2-s2": [
    { title: r`Reconnaître la ligne 4 du triangle de Pascal`, prompt: r`Dans le triangle de Pascal, la ligne 4 est :`, type: "qcm", options: [r`$1 \quad 4 \quad 6 \quad 4 \quad 1$`, r`$1 \quad 4 \quad 4 \quad 4 \quad 1$`, r`$1 \quad 3 \quad 3 \quad 1$`, r`$1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des termes de la ligne 5`, prompt: r`Dans le triangle de Pascal, quelle est la somme des termes de la ligne 5, c'est-à-dire $\sum_{k=0}^{5}\binom{5}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Lire un coefficient dans le triangle de Pascal`, prompt: r`Quel terme du triangle de Pascal vaut $\binom{6}{3}$ ?`, type: "qcm", options: [r`$15$`, r`$20$`, r`$6$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombres présents dans la ligne 5`, prompt: r`Quels nombres apparaissent dans la ligne 5 du triangle de Pascal ?`, type: "multi", options: [r`$10$`, r`$5$`, r`$1$`, r`$15$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Lire un coefficient dans le triangle de Pascal`, prompt: r`Calculer $\binom{6}{2}$ à l'aide du triangle de Pascal.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Additionner deux termes voisins de la ligne 6`, prompt: r`Dans le triangle de Pascal, le terme $\binom{7}{3}$ s'obtient en additionnant quels termes de la ligne 6 ?`, type: "qcm", options: [r`$\binom{6}{2}$ et $\binom{6}{1}$`, r`$\binom{6}{3}$ et $\binom{6}{4}$`, r`$\binom{6}{3}$ et $\binom{6}{2}$`, r`$\binom{6}{3}$ et $\binom{6}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compléter la ligne 7`, prompt: r`En complétant la ligne 7 du triangle de Pascal, calculer $\binom{7}{4}$.`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Lire des égalités dans le triangle de Pascal`, prompt: r`Quelles égalités peut-on lire dans le triangle de Pascal ?`, type: "multi", options: [r`$\binom{6}{2}=\binom{5}{2}+\binom{5}{1}$`, r`$\binom{6}{4}=\binom{5}{4}+\binom{5}{3}$`, r`$\binom{5}{2}=\binom{4}{2}+\binom{4}{1}$`, r`$\binom{6}{3}=\binom{5}{3}+\binom{5}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme des termes de la ligne 6`, prompt: r`Dans le triangle de Pascal, on lit sur la ligne 6 les nombres $1;6;15;20;15;6;1$. Calculer la somme des termes de cette ligne.`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 3 },
    { title: r`Premier terme d'une ligne du triangle de Pascal`, prompt: r`Dans le triangle de Pascal, quel est le premier terme de chaque ligne, c'est-à-dire la valeur de $\binom{n}{0}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 3 },
    { title: r`Symétrie d'une ligne du triangle de Pascal`, prompt: r`Dans le triangle de Pascal, la symétrie de chaque ligne traduit la propriété :`, type: "qcm", options: [r`$\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$`, r`$\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$`, r`$\binom{n}{k}=k\binom{n}{k-1}$`, r`$\binom{n}{k}=\binom{n}{n-k}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compléter la ligne 8`, prompt: r`En complétant la ligne 8 du triangle de Pascal à partir de la ligne 7, calculer $\binom{8}{3}$.`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Structure du triangle de Pascal`, prompt: r`Quelles affirmations sur le triangle de Pascal sont vraies ?`, type: "multi", options: [r`Chaque ligne commence et se termine par $1$`, r`Chaque terme est la somme des deux termes situés juste au-dessus de lui dans la ligne précédente`, r`La ligne $n$ contient $n+1$ termes`, r`La ligne $n$ contient $n$ termes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de termes de la ligne 10`, prompt: r`Combien de termes compte la ligne 10 du triangle de Pascal, c'est-à-dire la ligne des coefficients $\binom{10}{k}$ pour $0\le k\le 10$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Terme central de la ligne 4`, prompt: r`Dans le triangle de Pascal, la ligne 4 est $1;4;6;4;1$. Le nombre $6$ est-il le terme central de cette ligne ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Somme des termes de deux lignes consécutives`, prompt: r`Dans le triangle de Pascal, on note $L_n$ la somme des termes de la ligne $n$. Quelle relation lie $L_n$ et $L_{n-1}$ ?`, type: "qcm", options: [r`$L_n=2L_{n-1}$`, r`$L_n=L_{n-1}+1$`, r`$L_n=L_{n-1}^2$`, r`$L_n=L_{n-1}+n$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compléter la ligne 8`, prompt: r`En complétant la ligne 8 du triangle de Pascal, calculer $\binom{8}{4}$.`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 5 },
    { title: r`Égalités lues dans le triangle de Pascal`, prompt: r`Dans le triangle de Pascal, quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{7}{2}=\binom{6}{2}+\binom{6}{1}$`, r`$\binom{8}{4}=\binom{7}{4}+\binom{7}{3}$`, r`$\binom{7}{5}=\binom{6}{5}+\binom{6}{4}$`, r`$\binom{8}{3}=\binom{7}{3}+\binom{7}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Quatrième terme de la ligne 9`, prompt: r`Dans le triangle de Pascal, la ligne 9 commence par $1;9;36;\ldots$. Calculer le quatrième terme de cette ligne.`, type: "numeric", answer: { type: "numeric", value: 84 }, difficulty: 6 },
    { title: r`Présence du nombre 12 dans la ligne 5`, prompt: r`Dans le triangle de Pascal, la ligne 5 contient-elle le nombre $12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "tle-probabilites-p2-s3": [
    { title: r`Énoncer la formule du binôme de Newton`, prompt: r`Quelle est la formule du binôme de Newton pour $n\ge 0$ ?`, type: "qcm", options: [r`$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$`, r`$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{k}$`, r`$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k} b^{n-k}$`, r`$(a+b)^n=\sum_{k=0}^{n}\binom{k}{n}a^k b^{n-k}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient d'un terme dans (1+x)^3`, prompt: r`Dans le développement de $(1+x)^3$, quel est le coefficient de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Coefficient d'un terme dans (a+b)^5`, prompt: r`Dans le développement de $(a+b)^5$, le coefficient du terme $a^2 b^3$ est :`, type: "qcm", options: [r`$5$`, r`$20$`, r`$10$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficients du développement de (a+b)^4`, prompt: r`Quels nombres sont des coefficients binomiaux présents dans le développement de $(a+b)^4$ ?`, type: "multi", options: [r`$4$`, r`$6$`, r`$1$`, r`$8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Terme central du développement de (a+b)^6`, prompt: r`Le développement de $(a+b)^6$ contient un terme de la forme $c\,a^3b^3$. Déterminer le coefficient $c$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Coefficient d'un terme dans (1+x)^5`, prompt: r`Le coefficient de $x^2$ dans le développement de $(1+x)^5$ est :`, type: "qcm", options: [r`$5$`, r`$10$`, r`$20$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Développer (2x+1)^3`, prompt: r`Développer $(2x+1)^3$. Quel est le coefficient de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Affirmations sur le développement de (a+b)^5`, prompt: r`Dans le développement de $(a+b)^5$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le coefficient de $a^5$ est $1$`, r`Le coefficient de $a^3b^2$ est $10$`, r`Le coefficient de $a^2b^3$ est $10$`, r`Le coefficient de $a^4b$ est $4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Coefficient d'un terme dans (x+2)^5`, prompt: r`Déterminer le coefficient de $x^3$ dans le développement de $(x+2)^5$.`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Nombre de termes d'un développement`, prompt: r`Dans le développement de $(a+b)^n$, combien de termes compte-t-on avant simplification ?`, type: "short", answer: { type: "short", accepted: ["n+1"] }, difficulty: 3 },
    { title: r`Coefficient d'un terme dans (2x-1)^5`, prompt: r`Le coefficient de $x^2$ dans le développement de $(2x-1)^5$ est :`, type: "qcm", options: [r`$40$`, r`$80$`, r`$-80$`, r`$-40$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient d'un terme dans (x+1/x)^6`, prompt: r`Déterminer le coefficient de $x^2$ dans le développement de $(x+\frac{1}{x})^6$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Développement de (x+1)^4`, prompt: r`Quelles affirmations sur le développement de $(x+1)^4$ sont vraies ?`, type: "multi", options: [r`$(x+1)^4=x^4+4x^3+6x^2+4x+1$`, r`Le coefficient de $x^2$ est $6$`, r`La somme des coefficients vaut $16$`, r`Le coefficient de $x^3$ est $3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient d'un terme dans (2x+3)^4`, prompt: r`Déterminer le coefficient de $x^3$ dans le développement de $(2x+3)^4$.`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 4 },
    { title: r`Exposant de a dans le terme d'indice n`, prompt: r`Dans le développement de $(a+b)^n$, quel est l'exposant de $a$ dans le terme correspondant à $k=n$ ?`, type: "short", answer: { type: "short", accepted: ["n"] }, difficulty: 4 },
    { title: r`Coefficient d'un terme dans (x^2+1/x)^6`, prompt: r`Le coefficient de $x^3$ dans le développement de $(x^2+\frac{1}{x})^6$ est :`, type: "qcm", options: [r`$20$`, r`$15$`, r`$6$`, r`$30$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Coefficient d'un terme dans (x^2+2)^5`, prompt: r`Déterminer le coefficient de $x^4$ dans le développement de $(x^2+2)^5$.`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 5 },
    { title: r`Coefficients du développement de (1+x)^6`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le coefficient de $x^2$ dans $(1+x)^6$ est $15$`, r`Le coefficient de $x^3$ dans $(1+x)^6$ est $20$`, r`Le coefficient de $x^4$ dans $(1+x)^6$ est $15$`, r`Le coefficient de $x^5$ dans $(1+x)^6$ est $5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Coefficient d'un terme dans (x+2/x)^6`, prompt: r`Déterminer le coefficient de $x^2$ dans le développement de $(x+\frac{2}{x})^6$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 6 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Dans le développement de $(a+b)^n$, les coefficients binomiaux vérifient-ils $\binom{n}{k}=\binom{n}{n-k}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "tle-probabilites-p2-s4": [
    { title: r`Somme des coefficients binomiaux`, prompt: r`Pour tout entier $n\ge 0$, la somme $\sum_{k=0}^{n}\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$2^n$`, r`$2^{n-1}$`, r`$n^2$`, r`$2n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer une somme de coefficients binomiaux`, prompt: r`Calculer $\sum_{k=0}^{5}\binom{5}{k}$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Somme alternée des coefficients binomiaux`, prompt: r`Pour $n\ge 1$, la somme $\sum_{k=0}^{n}(-1)^k\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$2^n$`, r`$0$`, r`$1$`, r`$2^{n-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître les conséquences du binôme`, prompt: r`Quelles égalités sont vraies pour $n\ge 1$ ?`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}=2^n$`, r`$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$`, r`$\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$`, r`$\sum_{k=0}^{n}\binom{n}{k}=n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer une somme pondérée par k`, prompt: r`Calculer $\sum_{k=0}^{5} k\binom{5}{k}$.`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 2 },
    { title: r`Parties de cardinal pair`, prompt: r`Pour $n\ge 1$, combien de parties de cardinal pair un ensemble à $n$ éléments possède-t-il ?`, type: "qcm", options: [r`$2^n$`, r`$2^{n-2}$`, r`$2^{n-1}$`, r`$n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des coefficients d'indice pair`, prompt: r`Calculer $\binom{8}{0}+\binom{8}{2}+\binom{8}{4}+\binom{8}{6}+\binom{8}{8}$.`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 2 },
    { title: r`Parité du cardinal des parties`, prompt: r`Quelles affirmations sont vraies pour $n\ge 1$ ?`, type: "multi", options: [r`Il y a autant de parties de cardinal pair que de cardinal impair`, r`Le nombre de parties de cardinal pair est $2^{n-1}$`, r`Le nombre total de parties est $2^n$`, r`Le nombre de parties de cardinal impair est $2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer une somme alternée`, prompt: r`Calculer $\sum_{k=0}^{6}(-1)^k\binom{6}{k}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Valeur de la somme alternée`, prompt: r`Pour $n\ge 1$, combien vaut $\sum_{k=0}^{n}(-1)^k\binom{n}{k}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Somme des k fois le coefficient binomial`, prompt: r`Pour $n\ge 1$, la somme $\sum_{k=0}^{n}k\binom{n}{k}$ vaut :`, type: "qcm", options: [r`$n\,2^n$`, r`$2^{n-1}$`, r`$n^2\,2^{n-1}$`, r`$n\,2^{n-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer une somme pondérée par k`, prompt: r`Calculer $\sum_{k=0}^{10} k\binom{10}{k}$.`, type: "numeric", answer: { type: "numeric", value: 5120 }, difficulty: 3 },
    { title: r`Sommes paires, impaires et totales`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\binom{10}{0}+\binom{10}{2}+\cdots+\binom{10}{10}=512$`, r`$\binom{10}{1}+\binom{10}{3}+\cdots+\binom{10}{9}=512$`, r`$\sum_{k=0}^{10}\binom{10}{k}=1024$`, r`$\sum_{k=0}^{10}k\binom{10}{10-k}=10\times2^{10}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver n à partir de la somme des coefficients`, prompt: r`Déterminer l'entier $n\ge 0$ tel que $\sum_{k=0}^{n}\binom{n}{k}=64$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Nombre de parties de cardinal pair pour n égal 5`, prompt: r`Pour $n\ge 1$, le nombre de parties de cardinal pair d'un ensemble à $n$ éléments est $2^{n-1}$. Pour $n=5$, combien vaut ce nombre ?`, type: "short", answer: { type: "short", accepted: ["16"] }, difficulty: 4 },
    { title: r`Coefficient d'un terme dans (x+1/x)^10`, prompt: r`Le coefficient de $x^2$ dans le développement de $(x+\frac{1}{x})^{10}$ est :`, type: "qcm", options: [r`$210$`, r`$120$`, r`$252$`, r`$45$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Coefficient d'un terme dans (3x+1)^4`, prompt: r`Déterminer le coefficient de $x^2$ dans le développement de $(3x+1)^4$.`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 5 },
    { title: r`Double comptage des couples (S,x)`, prompt: r`On compte les couples $(S,x)$ où $S$ est une partie de $E$ (ensemble à $n$ éléments) et $x\in S$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`En choisissant d'abord $x$ ($n$ choix) puis une partie de $E\setminus\{x\}$ ($2^{n-1}$ choix), on obtient $n\,2^{n-1}$ couples`, r`En choisissant d'abord le cardinal $k$ de $S$, on obtient $\sum_{k=0}^{n}k\binom{n}{k}$ couples`, r`On en déduit $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$`, r`On en déduit $\sum_{k=0}^{n}k\binom{n}{k}=2^{n}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calculer une somme pondérée par k`, prompt: r`Calculer $\sum_{k=1}^{8} k\binom{8}{k}$.`, type: "numeric", answer: { type: "numeric", value: 1024 }, difficulty: 6 },
    { title: r`Formule de la somme pondérée par k`, prompt: r`Pour $n\ge 1$, la somme $\sum_{k=0}^{n}k\binom{n}{k}$ est-elle égale à $n\,2^{n-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "tle-combinatoire-methodes-s0": [
    { title: r`Codes de 4 chiffres parmi 10`, prompt: r`Combien de codes de 4 chiffres peut-on former avec les chiffres de $0$ à $9$, les répétitions étant autorisées ?`, type: "qcm", options: [r`$10^4$`, r`$10\times9\times8\times7$`, r`$\binom{10}{4}$`, r`$4^{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Podium de 3 coureurs parmi 10`, prompt: r`Combien de podiums (premier, deuxième, troisième) peut-on former avec $10$ coureurs ?`, type: "numeric", answer: { type: "numeric", value: 720 }, difficulty: 1 },
    { title: r`Mains de 2 cartes parmi 5`, prompt: r`Combien de mains de $2$ cartes peut-on tirer parmi $5$ cartes différentes ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 1 },
    { title: r`Codes de 3 chiffres parmi x chiffres`, prompt: r`Un cadenas possède $3$ roues, chacune portant les $x$ chiffres de $0$ à $x-1$ (avec $x\ge 2$). Exprimer le nombre de codes possibles en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^3", variable: "x" }, difficulty: 1 },
    { title: r`Mains de 5 cartes dans un jeu de 32 cartes`, prompt: r`Combien de mains de $5$ cartes peut-on tirer d'un jeu de $32$ cartes ?`, type: "qcm", options: [r`$32^5$`, r`$\binom{5}{32}$`, r`$\binom{32}{5}$`, r`$32\times31\times30\times29\times28$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Arrangements de 3 éléments parmi 8`, prompt: r`Combien de listes ordonnées de $3$ éléments distincts peut-on former à partir d'un ensemble de $8$ éléments ?`, type: "numeric", answer: { type: "numeric", value: 336 }, difficulty: 2 },
    { title: r`Reconnaître le bon modèle de choix`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une main de $5$ cartes parmi $32$ est un ensemble non ordonné sans répétition, au nombre de $\binom{32}{5}$.`, r`Un code de $4$ chiffres parmi $10$ est une liste ordonnée avec répétition, au nombre de $10^4$.`, r`Un podium de $3$ coureurs parmi $10$ est un ensemble non ordonné, au nombre de $\binom{10}{3}$.`, r`Choisir $3$ boules de glace parmi $8$ parfums, avec répétitions possibles et sans ordre, revient à $\binom{10}{3}$ choix.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Nombre de parties d'un ensemble à x éléments`, prompt: r`Un ensemble $E$ contient $x$ éléments ($x\ge 1$). Exprimer le nombre de parties (sous-ensembles) de $E$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^x", variable: "x" }, difficulty: 2 },
    { title: r`Tirages successifs sans remise de 3 boules parmi 10`, prompt: r`Parmi $10$ boules numérotées, on tire successivement $3$ boules sans remise et on note l'ordre des tirages. Combien de résultats possibles ?`, type: "qcm", options: [r`$10^3$`, r`$10\times9\times8$`, r`$\binom{10}{3}$`, r`$10\times9\times8\times7$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mots de 4 lettres parmi 26`, prompt: r`Combien de mots de $4$ lettres (les répétitions sont autorisées) peut-on former avec les $26$ lettres de l'alphabet ?`, type: "numeric", answer: { type: "numeric", value: 456976 }, difficulty: 3 },
    { title: r`Vérifier des dénombrements`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une main de $5$ cartes tirées parmi $32$ est un ensemble non ordonné sans répétition : il y en a $\binom{32}{5}=201\,376$.`, r`Un podium de $3$ coureurs parmi $10$ est une liste ordonnée sans répétition : il y a $10\times9\times8=720$ podiums.`, r`Un code de $4$ chiffres parmi $10$ est une liste ordonnée avec répétition : il y a $10^4$ codes.`, r`Le nombre de façons de choisir $3$ boules de glace parmi $8$ parfums, avec répétitions et sans ordre, est $\binom{8}{3}=56$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Mots de 4 lettres distinctes parmi 26`, prompt: r`Combien de mots de $4$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet ?`, type: "qcm", options: [r`$26^4$`, r`$26\times25\times24\times23$`, r`$\binom{26}{4}$`, r`$26\times25\times24\times23\times22$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Bureau d'un club de 12 personnes`, prompt: r`Un club de $12$ personnes doit élire un président, un trésorier et un secrétaire (rôles distincts). Combien de bureaux peut-il former ?`, type: "numeric", answer: { type: "numeric", value: 1320 }, difficulty: 4 },
    { title: r`Listes ordonnées de 3 éléments distincts parmi x`, prompt: r`Un ensemble contient $x$ éléments ($x$ entier, $x\ge 3$). On note $A(x)$ le nombre de listes ordonnées de $3$ éléments distincts de cet ensemble. Exprimer $A(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)", variable: "x" }, difficulty: 4 },
    { title: r`Combinaisons, arrangements et parties`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\binom{10}{3}=120$`, r`$10\times9\times8=720$`, r`$\binom{n}{k}$ compte les listes ordonnées de $k$ éléments distincts choisis parmi $n$.`, r`Le nombre de parties d'un ensemble à $n$ éléments est $2^n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Mains de 5 cartes contenant exactement un roi`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, combien de mains de $5$ cartes contiennent exactement un roi ?`, type: "qcm", options: [r`$\binom{28}{4}$`, r`$4\binom{28}{4}$`, r`$\binom{32}{5}$`, r`$4\times\binom{32}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Mots de passe contenant au moins un chiffre`, prompt: r`Un mot de passe comporte $4$ caractères choisis parmi $26$ lettres et $10$ chiffres, avec répétitions possibles. Combien de mots de passe contiennent au moins un chiffre ?`, type: "numeric", answer: { type: "numeric", value: 1222640 }, difficulty: 5 },
    { title: r`Trajets dans un quadrillage de (0,0) à (4,2)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(4\,;\,2)$ en ne se déplaçant que d'une unité vers la droite ou d'une unité vers le haut ?`, type: "short", answer: { type: "short", accepted: ["15"] }, difficulty: 5 },
    { title: r`Président, vice-président et trois membres`, prompt: r`Un jury de $10$ personnes doit désigner un président et un vice-président (rôles distincts), puis choisir les $3$ autres membres d'un bureau parmi les $8$ personnes restantes. Combien de bureaux peut-on former ?`, type: "qcm", options: [r`$\binom{10}{2}\times\binom{8}{3}$`, r`$10\times9\times8\times7\times6$`, r`$\binom{10}{5}$`, r`$10\times9\times\binom{8}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Choisir une partie non vide puis un élément`, prompt: r`Soit $E$ un ensemble à $x$ éléments ($x\ge 1$). On choisit une partie non vide $A$ de $E$, puis un élément de $A$. Exprimer le nombre de tels choix en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*2^(x-1)", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-methodes-s1": [
    { title: r`Menus complets`, prompt: r`Un restaurant propose $4$ entrées, $5$ plats et $3$ desserts. Combien de menus complets (une entrée, un plat et un dessert) peut-il composer ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`Trajets de (0 ; 0) à (2 ; 1)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(2\,;\,1)$ en ne se déplaçant que d'une unité vers la droite ou d'une unité vers le haut ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 1 },
    { title: r`Principe multiplicatif pour un menu`, prompt: r`Un restaurant propose $3$ entrées, $4$ plats et $2$ desserts. Combien de menus complets peut-il composer ?`, type: "qcm", options: [r`$9$`, r`$24$`, r`$12$`, r`$48$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Feuilles d'un arbre à deux niveaux`, prompt: r`Un arbre des choix possède $x$ branches au premier niveau et $x+1$ branches sous chacune d'elles ($x\ge 1$). Exprimer le nombre de feuilles de cet arbre en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x+1)", variable: "x" }, difficulty: 1 },
    { title: r`Trajets de (0 ; 0) à (3 ; 2)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(3\,;\,2)$ en ne se déplaçant que vers la droite ou vers le haut ?`, type: "qcm", options: [r`$10$`, r`$5$`, r`$20$`, r`$32$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Trajets de (0 ; 0) à (4 ; 3)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(4\,;\,3)$ en ne se déplaçant que d'une unité vers la droite ou d'une unité vers le haut ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Principes additif et multiplicatif : quatre affirmations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si un choix s'effectue en $k$ étapes successives, avec $n_i$ possibilités à l'étape $i$, le nombre total de choix est $n_1n_2\cdots n_k$.`, r`Lorsqu'une situation se partage en cas disjoints, le nombre total de possibilités est la somme des nombres de possibilités de chaque cas.`, r`Un arbre ayant $m$ branches au premier niveau et $n$ branches sous chacune d'elles possède $m+n$ feuilles.`, r`Un ensemble à $n$ éléments possède $2^n$ parties.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Trajets de (0 ; 0) à (x ; 2)`, prompt: r`Pour $x\ge 0$, on note $T(x)$ le nombre de trajets allant de $(0\,;\,0)$ à $(x\,;\,2)$ en ne se déplaçant que d'une unité vers la droite ou vers le haut. Exprimer $T(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x+2)*(x+1)/2", variable: "x" }, difficulty: 2 },
    { title: r`Menus avec entrée et plat ou plat et dessert`, prompt: r`Un restaurant propose $3$ entrées, $4$ plats et $2$ desserts. Combien de menus peut-il composer contenant soit une entrée et un plat, soit un plat et un dessert (mais pas les trois) ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Parties de cardinal pair d'un ensemble à 6 éléments`, prompt: r`Un ensemble contient $6$ éléments. Combien de parties de cardinal pair possède-t-il ?`, type: "short", answer: { type: "short", accepted: ["32"] }, difficulty: 3 },
    { title: r`Principe additif et trajets de (0 ; 0) à (3 ; 2)`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un trajet de $(0\,;\,0)$ à $(3\,;\,2)$ comporte $5$ déplacements.`, r`Il y a $\binom{5}{2}=10$ trajets de $(0\,;\,0)$ à $(3\,;\,2)$.`, r`Parmi ces trajets, $\binom{4}{2}=6$ commencent vers la droite et $\binom{4}{1}=4$ commencent vers le haut, et $6+4=10$.`, r`Les trajets commençant vers la droite et ceux commençant vers le haut ne sont pas disjoints.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Trajets de (0 ; 0) à (4 ; 2)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(4\,;\,2)$ en ne se déplaçant que vers la droite ou vers le haut ?`, type: "qcm", options: [r`$\binom{4}{2}=6$`, r`$\binom{6}{3}=20$`, r`$\binom{6}{2}=15$`, r`$2^6=64$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Codes de 4 chiffres distincts avec exactement un pair`, prompt: r`Un code est formé de $4$ chiffres distincts choisis parmi les chiffres de $1$ à $9$. Combien de codes contiennent exactement un chiffre pair ?`, type: "qcm", options: [r`$240$`, r`$480$`, r`$1440$`, r`$960$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ranger 5 livres avec deux livres côte à côte`, prompt: r`De combien de façons peut-on ranger $5$ livres distincts sur une étagère de sorte que deux livres précis soient côte à côte ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
    { title: r`Principes de dénombrement : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il y a $6\times20\times24\times23=66\,240$ mots de $4$ lettres distinctes commençant par une voyelle et finissant par une consonne.`, r`Il y a $2\times4!=48$ façons de ranger $5$ livres distincts de sorte que deux livres précis soient côte à côte.`, r`Un ensemble à $n$ éléments possède $2^{n-1}$ parties contenant un élément fixé $a$.`, r`Le principe additif s'applique à des cas qui se recoupent.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Parties contenant un élément fixé`, prompt: r`Un ensemble $E$ contient $x$ éléments ($x\ge 1$) et $a$ est l'un d'eux. Exprimer le nombre de parties de $E$ contenant $a$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^(x-1)", variable: "x" }, difficulty: 4 },
    { title: r`Trajets de (0 ; 0) à (4 ; 4) évitant (2 ; 2)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(4\,;\,4)$ en ne se déplaçant que vers la droite ou vers le haut, sans passer par le point $(2\,;\,2)$ ?`, type: "qcm", options: [r`$36$`, r`$70$`, r`$34$`, r`$28$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Parties de cardinal impair d'un ensemble à 8 éléments`, prompt: r`Un ensemble contient $8$ éléments. Combien de parties de cardinal impair possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 5 },
    { title: r`Mots de 4 lettres distinctes commençant par une voyelle`, prompt: r`Combien de mots de $4$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, commençant par une voyelle ($6$ choix) et finissant par une consonne ($20$ choix) ?`, type: "qcm", options: [r`$6\times20\times24\times23$`, r`$6\times20\times26\times25$`, r`$6\times20\times24^2$`, r`$6\times20\times23\times22$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Trajets de (0 ; 0) à (x ; 2) passant par (1 ; 1)`, prompt: r`Pour $x\ge 2$, on note $T(x)$ le nombre de trajets allant de $(0\,;\,0)$ à $(x\,;\,2)$ en ne se déplaçant que d'une unité vers la droite ou vers le haut et passant par le point $(1\,;\,1)$. Exprimer $T(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-methodes-s2": [
    { title: r`Calcul de binom(100 ; 98)`, prompt: r`Que vaut $\binom{100}{98}$ ?`, type: "qcm", options: [r`$4\,950$`, r`$9\,900$`, r`$100$`, r`$4\,851$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de binom(15 ; 13)`, prompt: r`Calculer $\binom{15}{13}$.`, type: "numeric", answer: { type: "numeric", value: 105 }, difficulty: 1 },
    { title: r`Calcul de binom(12 ; 10)`, prompt: r`Que vaut $\binom{12}{10}$ ?`, type: "short", answer: { type: "short", accepted: ["66"] }, difficulty: 1 },
    { title: r`Expression de binom(x+1 ; 2)`, prompt: r`Pour $x\ge 1$, exprimer $\binom{x+1}{2}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x+1)/2", variable: "x" }, difficulty: 1 },
    { title: r`Commission contenant au moins un délégué`, prompt: r`Parmi $30$ élèves dont deux délégués, on veut former une commission de $5$ élèves contenant au moins un délégué. Combien de commissions peut-on former ?`, type: "qcm", options: [r`$40\,950$`, r`$3\,276$`, r`$44\,226$`, r`$142\,506$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Commission de 4 élèves avec au moins un délégué`, prompt: r`Parmi $20$ élèves dont deux délégués, on veut former une commission de $4$ élèves contenant au moins un délégué. Combien de commissions peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 1785 }, difficulty: 2 },
    { title: r`Symétrie et complément : quatre affirmations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous entiers $n$ et $k$ tels que $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$.`, r`$\binom{100}{98}=\binom{100}{2}=4\,950$.`, r`Chaque combinaison de $k$ éléments engendre $k!$ arrangements distincts, donc $A_n^k=k!\binom{n}{k}$.`, r`Il est utile de passer par le complément lorsque les cas favorables sont rares et les cas contraires très nombreux.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Listes ordonnées de 2 éléments distincts parmi x`, prompt: r`Pour $x\ge 2$, on note $A(x)$ le nombre de listes ordonnées de $2$ éléments distincts choisis parmi $x$. Exprimer $A(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)", variable: "x" }, difficulty: 2 },
    { title: r`Mains contenant au moins un roi`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, on tire simultanément $5$ cartes. Quel est le nombre de mains contenant au moins un roi ?`, type: "qcm", options: [r`$\binom{32}{5}-\binom{4}{5}$`, r`$\binom{32}{5}-\binom{28}{4}$`, r`$\binom{28}{5}$`, r`$\binom{32}{5}-\binom{28}{5}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Tirages de 4 boules avec au moins une rouge`, prompt: r`Une urne contient $10$ boules dont $3$ rouges. On tire simultanément $4$ boules. Combien de tirages contiennent au moins une boule rouge ?`, type: "numeric", answer: { type: "numeric", value: 175 }, difficulty: 3 },
    { title: r`Parties de cardinal 6 d'un ensemble à 8 éléments`, prompt: r`Un ensemble contient $8$ éléments. Combien de parties de cardinal $6$ possède-t-il ?`, type: "short", answer: { type: "short", accepted: ["28"] }, difficulty: 3 },
    { title: r`Somme des coefficients binomiaux`, prompt: r`Pour tout entier $n\ge 1$, que vaut $\binom{n}{0}+\binom{n}{1}+\cdots+\binom{n}{n}$ ?`, type: "qcm", options: [r`$2^n$`, r`$n!$`, r`$n^2$`, r`$\binom{2n}{n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Mains de 5 cartes contenant exactement 2 rois`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, combien de mains de $5$ cartes contiennent exactement $2$ rois ?`, type: "numeric", answer: { type: "numeric", value: 19656 }, difficulty: 4 },
    { title: r`Parties de cardinal 2 d'un ensemble à x éléments`, prompt: r`Pour $x\ge 2$, on note $B(x)$ le nombre de parties de cardinal $2$ d'un ensemble à $x$ éléments. Exprimer $B(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)/2", variable: "x" }, difficulty: 4 },
    { title: r`Combinaisons et arrangements : quatre affirmations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\binom{100}{98}=4\,950$`, r`$A_{10}^{3}=3!\binom{10}{3}=720$`, r`$\binom{8}{4}=60$`, r`$\binom{n}{k}$ est un entier pour tous entiers $n$ et $k$ tels que $0\le k\le n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Délégations de 4 élèves avec au moins une fille`, prompt: r`Une classe compte $25$ élèves dont $10$ filles. Combien de délégations de $4$ élèves contenant au moins une fille peut-on former ?`, type: "qcm", options: [r`$12\,650$`, r`$11\,285$`, r`$1\,365$`, r`$13\,800$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Mains de 4 cartes avec au moins un roi ou une dame`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois et $4$ dames, combien de mains de $4$ cartes contiennent au moins un roi ou au moins une dame ?`, type: "numeric", answer: { type: "numeric", value: 25334 }, difficulty: 5 },
    { title: r`Commission de 4 personnes avec au moins 2 femmes`, prompt: r`Parmi $6$ hommes et $5$ femmes, combien de commissions de $4$ personnes comprenant au moins $2$ femmes peut-on former ?`, type: "qcm", options: [r`$200$`, r`$330$`, r`$215$`, r`$115$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme des parties d'un ensemble à x éléments`, prompt: r`Pour $x\ge 1$, on pose $S(x)=\binom{x}{0}+\binom{x}{1}+\cdots+\binom{x}{x}$. Exprimer $S(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^x", variable: "x" }, difficulty: 6 },
    { title: r`Combinaisons et complément : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\binom{30}{5}-\binom{28}{5}=44\,226$`, r`$\binom{32}{5}-\binom{28}{5}=103\,096$`, r`$\binom{11}{4}-\binom{6}{4}-\binom{5}{1}\binom{6}{3}=115$`, r`$\binom{n}{k}=\binom{n}{n-k}$ pour $0\le k\le n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-combinatoire-methodes-s3": [
    { title: r`Mots de 3 lettres distinctes commençant par une consonne`, prompt: r`Combien de mots de $3$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, commençant par une consonne ($20$ choix) ?`, type: "qcm", options: [r`$20\times26\times25$`, r`$20\times25\times24$`, r`$20\times25^2$`, r`$26^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Menus d'un restaurant`, prompt: r`Un restaurant propose $5$ entrées, $6$ plats et $4$ desserts. Combien de menus complets (une entrée, un plat et un dessert) peut-il composer ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 1 },
    { title: r`Trajets de (0 ; 0) à (3 ; 1)`, prompt: r`Combien de trajets permettent d'aller de $(0\,;\,0)$ à $(3\,;\,1)$ en ne se déplaçant que d'une unité vers la droite ou d'une unité vers le haut ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 1 },
    { title: r`Listes ordonnées de 3 éléments distincts parmi x`, prompt: r`Pour $x\ge 3$, on note $L(x)$ le nombre de listes ordonnées de $3$ éléments distincts choisis parmi $x$. Exprimer $L(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)", variable: "x" }, difficulty: 1 },
    { title: r`Tirages de 3 boules avec au moins une noire`, prompt: r`Une urne contient $10$ boules dont $3$ noires. On tire simultanément $3$ boules. Combien de tirages contiennent au moins une boule noire ?`, type: "qcm", options: [r`$35$`, r`$120$`, r`$85$`, r`$50$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Mots de 3 lettres distinctes parmi 26`, prompt: r`Combien de mots de $3$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet ?`, type: "numeric", answer: { type: "numeric", value: 15600 }, difficulty: 2 },
    { title: r`Les quatre questions du dénombrement`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un tirage simultané de boules correspond à une combinaison : l'ordre est ignoré et il n'y a pas de répétition.`, r`Un tirage successif avec remise correspond à une liste ordonnée avec répétition.`, r`Si deux cas se recoupent, on additionne leurs nombres de possibilités pour obtenir le total.`, r`Pour une contrainte du type « au moins », le passage au complément est souvent efficace.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Trajets de (0 ; 0) à (x ; 1)`, prompt: r`Pour $x\ge 0$, on note $T(x)$ le nombre de trajets allant de $(0\,;\,0)$ à $(x\,;\,1)$ en ne se déplaçant que d'une unité vers la droite ou vers le haut. Exprimer $T(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x+1", variable: "x" }, difficulty: 2 },
    { title: r`Drapeaux tricolores à bandes distinctes`, prompt: r`Un drapeau est formé de $3$ bandes verticales de couleurs distinctes choisies parmi $5$ couleurs. Combien de drapeaux peut-on former ?`, type: "qcm", options: [r`$125$`, r`$60$`, r`$10$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Mots de 4 lettres distinctes commençant par une voyelle`, prompt: r`Combien de mots de $4$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, commençant par une voyelle ($6$ choix) ?`, type: "numeric", answer: { type: "numeric", value: 82800 }, difficulty: 3 },
    { title: r`Parties de cardinal 3 d'un ensemble à 5 éléments`, prompt: r`Un ensemble contient $5$ éléments. Combien de parties de cardinal $3$ possède-t-il ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 3 },
    { title: r`Dénombrements : vérifier quatre résultats`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il y a $5\times4\times3=60$ drapeaux tricolores à bandes de couleurs distinctes choisies parmi $5$ couleurs.`, r`Il y a $\binom{10}{3}-\binom{7}{3}=85$ tirages de $3$ boules parmi $10$ contenant au moins une des $3$ boules noires.`, r`Le nombre de mots de $3$ lettres distinctes parmi $26$ est $26^3$.`, r`Un ensemble à $5$ éléments possède $\binom{5}{3}=10$ parties de cardinal $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Mots de 4 lettres distinctes : voyelle initiale et consonne finale`, prompt: r`Combien de mots de $4$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, commençant par une voyelle ($6$ choix) et finissant par une consonne ($20$ choix) ?`, type: "qcm", options: [r`$6\times20\times26\times25$`, r`$6\times20\times24^2$`, r`$6\times20\times23\times22$`, r`$6\times20\times24\times23$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Bureau de 4 personnes avec au moins une femme`, prompt: r`Un club de $10$ personnes compte $6$ hommes et $4$ femmes. Combien de bureaux de $4$ personnes comprenant au moins une femme peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 195 }, difficulty: 4 },
    { title: r`Dénombrement en quatre questions : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il y a $6\times20\times24\times23=66\,240$ mots de $4$ lettres distinctes commençant par une voyelle et finissant par une consonne.`, r`Parmi $10$ personnes dont $6$ hommes et $4$ femmes, il y a $\binom{10}{4}-\binom{6}{4}=195$ bureaux de $4$ personnes contenant au moins une femme.`, r`Un drapeau à $3$ bandes distinctes choisies parmi $6$ couleurs : il y a $6^3=216$ drapeaux possibles.`, r`Le nombre de trajets de $(0\,;\,0)$ à $(4\,;\,2)$ vaut $\binom{6}{2}=15$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Trajets de (0 ; 0) à (x ; 3)`, prompt: r`Pour $x\ge 0$, on note $T(x)$ le nombre de trajets allant de $(0\,;\,0)$ à $(x\,;\,3)$ en ne se déplaçant que d'une unité vers la droite ou vers le haut. Exprimer $T(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x+3)*(x+2)*(x+1)/6", variable: "x" }, difficulty: 4 },
    { title: r`Mots de 4 lettres distinctes avec exactement une voyelle`, prompt: r`Combien de mots de $4$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, contenant exactement une voyelle ($6$ voyelles et $20$ consonnes) ?`, type: "qcm", options: [r`$4\times6\times20\times19\times18$`, r`$6\times20\times19\times18$`, r`$4\times6\times20^3$`, r`$4\times6\times20\times19$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Mains avec exactement 2 rois et 1 dame`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois et $4$ dames, combien de mains de $5$ cartes contiennent exactement $2$ rois et $1$ dame ?`, type: "numeric", answer: { type: "numeric", value: 6624 }, difficulty: 5 },
    { title: r`Tirages contenant au moins une boule de chaque couleur`, prompt: r`Une urne contient $5$ boules rouges et $3$ boules blanches. On tire simultanément $3$ boules. Combien de tirages contiennent au moins une boule de chaque couleur ?`, type: "qcm", options: [r`$11$`, r`$56$`, r`$45$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Parties de cardinal pair d'un ensemble à x éléments`, prompt: r`Pour $x\ge 1$, on note $E(x)$ le nombre de parties de cardinal pair d'un ensemble à $x$ éléments. Exprimer $E(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^(x-1)", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-pieges-s0": [
    { title: r`Tirage simultané de 3 boules parmi 10`, prompt: r`On tire simultanément $3$ boules parmi $10$ boules numérotées. Combien de résultats possibles ?`, type: "qcm", options: [r`$120$`, r`$720$`, r`$1\,000$`, r`$240$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Tirages successifs sans remise de 2 boules parmi 8`, prompt: r`On tire successivement et sans remise $2$ boules parmi $8$ boules numérotées, en notant l'ordre des tirages. Combien de résultats possibles ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 1 },
    { title: r`Ensembles de 3 lettres parmi 26`, prompt: r`Avec les $26$ lettres de l'alphabet, combien d'ensembles de $3$ lettres peut-on former ?`, type: "short", answer: { type: "short", accepted: ["2600"] }, difficulty: 1 },
    { title: r`Mots de 2 lettres distinctes parmi x lettres`, prompt: r`Pour $x\ge 2$, on note $M(x)$ le nombre de mots de $2$ lettres distinctes formés avec $x$ lettres, l'ordre des lettres comptant. Exprimer $M(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)", variable: "x" }, difficulty: 1 },
    { title: r`Mots de 3 lettres distinctes parmi 26`, prompt: r`Avec les $26$ lettres de l'alphabet, combien de mots de $3$ lettres distinctes peut-on former si l'ordre des lettres compte ?`, type: "qcm", options: [r`$2\,600$`, r`$26^3$`, r`$15\,600$`, r`$78$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Mains de 5 cartes parmi 32`, prompt: r`Combien de mains de $5$ cartes peut-on tirer d'un jeu de $32$ cartes ?`, type: "numeric", answer: { type: "numeric", value: 201376 }, difficulty: 2 },
    { title: r`Listes, arrangements et combinaisons`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les $k$-listes d'un ensemble à $n$ éléments (répétitions autorisées) sont au nombre de $n^k$.`, r`Les arrangements de $k$ éléments parmi $n$ valent $n(n-1)\cdots(n-k+1)$.`, r`$\binom{n}{k}=\dfrac{A_n^k}{k!}$.`, r`Un tirage simultané de $3$ boules parmi $10$ donne $10\times9\times8=720$ résultats.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Combinaisons de 2 éléments parmi x`, prompt: r`Pour $x\ge 2$, on note $C(x)$ le nombre de combinaisons de $2$ éléments choisis parmi $x$ éléments. Exprimer $C(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)/2", variable: "x" }, difficulty: 2 },
    { title: r`Chaque ensemble compté plusieurs fois`, prompt: r`Le nombre de tirages simultanés de $3$ boules parmi $10$ vaut $\binom{10}{3}=120$. Combien de fois chaque ensemble de $3$ boules est-il compté dans les tirages successifs sans remise ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$120$`, r`$720$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ensembles de 4 lettres parmi 26`, prompt: r`Avec les $26$ lettres de l'alphabet, combien d'ensembles de $4$ lettres peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 14950 }, difficulty: 3 },
    { title: r`Tirage simultané de 2 boules parmi 6`, prompt: r`Combien y a-t-il de résultats distincts en tirant simultanément $2$ boules parmi $6$ boules numérotées ?`, type: "short", answer: { type: "short", accepted: ["15"] }, difficulty: 3 },
    { title: r`Tirage simultané ou successif : vérifier quatre affirmations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un tirage simultané de $3$ boules parmi $10$ donne $\binom{10}{3}=120$ résultats.`, r`Un tirage successif sans remise de $3$ boules parmi $10$ donne $10\times9\times8=720$ résultats.`, r`Chaque ensemble de $3$ boules est compté $3$ fois dans les tirages successifs sans remise.`, r`$A_{10}^3=6\binom{10}{3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Mains de 5 cartes avec exactement un as`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ as, combien de mains de $5$ cartes contiennent exactement un as ?`, type: "qcm", options: [r`$20\,475$`, r`$81\,900$`, r`$201\,376$`, r`$98\,280$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Mots de 5 lettres distinctes parmi 26`, prompt: r`Combien de mots de $5$ lettres distinctes peut-on former avec les $26$ lettres de l'alphabet, l'ordre des lettres comptant ?`, type: "numeric", answer: { type: "numeric", value: 7893600 }, difficulty: 4 },
    { title: r`Arrangements et combinaisons de 3 lettres parmi 26`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$A_{26}^3=15\,600$`, r`$\binom{26}{3}=2\,600$`, r`$A_{26}^3=3!\binom{26}{3}$`, r`$\binom{26}{3}=26\times25\times24$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Expression de binom(x ; 3)`, prompt: r`Pour $x\ge 3$, exprimer $\binom{x}{3}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)/6", variable: "x" }, difficulty: 4 },
    { title: r`Tirage simultané de 4 boules parmi 12`, prompt: r`On tire simultanément $4$ boules parmi $12$ boules numérotées. Combien de résultats possibles ?`, type: "qcm", options: [r`$11\,880$`, r`$1\,980$`, r`$12^4$`, r`$495$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Ensembles de 5 lettres parmi 26`, prompt: r`Avec les $26$ lettres de l'alphabet, combien d'ensembles de $5$ lettres peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 65780 }, difficulty: 5 },
    { title: r`Tirages dont le plus grand numéro est 6`, prompt: r`Une urne contient $8$ boules numérotées de $1$ à $8$. On en tire $3$ simultanément. Combien de tirages ont pour plus grand numéro $6$ ?`, type: "qcm", options: [r`$21$`, r`$56$`, r`$10$`, r`$20$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Écart entre listes avec et sans répétition`, prompt: r`Pour $x\ge 1$, on note $G(x)$ le nombre de mots de $2$ lettres formés avec $x$ lettres (répétitions autorisées) et $H(x)$ le nombre de mots de $2$ lettres distinctes formés avec ces $x$ lettres. Exprimer $G(x)-H(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-pieges-s1": [
    { title: r`Anagrammes du mot LOUP`, prompt: r`Le mot LOUP comporte $4$ lettres distinctes. Combien d'anagrammes (mots obtenus en permutant toutes les lettres) possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Anagrammes du mot ANNE`, prompt: r`Combien d'anagrammes le mot ANNE possède-t-il ?`, type: "qcm", options: [r`$24$`, r`$12$`, r`$6$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Anagrammes du mot ELLE`, prompt: r`Le mot ELLE comporte $4$ lettres. Combien d'anagrammes possède-t-il ?`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 1 },
    { title: r`Choisir 3 lettres puis les ordonner`, prompt: r`Pour $x\ge 3$, on note $R(x)$ le nombre de façons de choisir $3$ lettres parmi $x$ lettres puis de les ordonner pour former un mot. Exprimer $R(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)", variable: "x" }, difficulty: 1 },
    { title: r`Anagrammes du mot BANANE`, prompt: r`Combien d'anagrammes le mot BANANE possède-t-il ?`, type: "qcm", options: [r`$720$`, r`$360$`, r`$180$`, r`$90$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Anagrammes du mot BALLE`, prompt: r`Le mot BALLE comporte $5$ lettres. Combien d'anagrammes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Anagrammes, rôles et factorielles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le nombre d'anagrammes du mot BANANE est $\dfrac{6!}{2!\times2!}=180$.`, r`Pour un comité de $3$ personnes parmi $8$, attribuer $3$ rôles distincts donne $3!\binom{8}{3}=336$ bureaux.`, r`Diviser par $k!$ est toujours justifié pour compter des ensembles.`, r`Avec des lettres répétées, les permutations distinctes d'un mot de $k$ lettres valent $\dfrac{k!}{m_1!m_2!\cdots}$, où $m_i$ est le nombre d'occurrences de chaque lettre identique.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Combinaisons puis ordres`, prompt: r`Pour $x\ge 2$, exprimer $\binom{x}{2}\times2$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)", variable: "x" }, difficulty: 2 },
    { title: r`Anagrammes du mot MATHS`, prompt: r`Combien d'anagrammes le mot MATHS possède-t-il ?`, type: "qcm", options: [r`$5$`, r`$24$`, r`$60$`, r`$120$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Anagrammes du mot VOULOIR`, prompt: r`Le mot VOULOIR comporte $7$ lettres. Combien d'anagrammes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 2520 }, difficulty: 3 },
    { title: r`Bureau de 3 personnes avec rôles distincts parmi 8`, prompt: r`Une association de $8$ personnes doit élire un président, un trésorier et un secrétaire. Combien de bureaux peut-elle former ?`, type: "short", answer: { type: "short", accepted: ["336"] }, difficulty: 3 },
    { title: r`Comités, rôles et anagrammes : vérifier`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il y a $\binom{8}{3}=56$ comités de $3$ personnes parmi $8$.`, r`Attribuer $3$ rôles distincts aux $3$ membres d'un comité donne $3!=6$ répartitions.`, r`Le nombre de bureaux (3 rôles distincts parmi 8 personnes) est $56\times6=336$.`, r`Le nombre d'anagrammes du mot BALLE est $5!=120$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Anagrammes du mot MISSISSIPPI`, prompt: r`Combien d'anagrammes le mot MISSISSIPPI possède-t-il ?`, type: "qcm", options: [r`$\dfrac{11!}{4!\,4!}$`, r`$69\,300$`, r`$34\,650$`, r`$11!$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Anagrammes d'un mot de 8 lettres avec trois A`, prompt: r`Un mot de $8$ lettres comporte $3$ lettres A identiques et $5$ autres lettres toutes distinctes et différentes de A. Combien d'anagrammes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 6720 }, difficulty: 4 },
    { title: r`Anagrammes avec lettres répétées : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le mot BANANE a $\dfrac{6!}{2!\times2!}=180$ anagrammes.`, r`Le mot MISSISSIPPI a $\dfrac{11!}{4!\,4!\,2!}=34\,650$ anagrammes.`, r`Un mot de $8$ lettres comportant $3$ lettres identiques et $5$ lettres distinctes a $8!/3!=6\,720$ anagrammes.`, r`$A_8^3=56$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart entre arrangements et combinaisons de 2 éléments`, prompt: r`Pour $x\ge 2$, exprimer $A_x^2-\binom{x}{2}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)/2", variable: "x" }, difficulty: 4 },
    { title: r`Anagrammes du mot ABRACADABRA`, prompt: r`Combien d'anagrammes le mot ABRACADABRA possède-t-il ?`, type: "qcm", options: [r`$83\,160$`, r`$41\,580$`, r`$\dfrac{11!}{5!\,2!}$`, r`$11!$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Mots de 9 lettres avec trois A et deux B`, prompt: r`On dispose de $9$ lettres : $3$ lettres A identiques, $2$ lettres B identiques et $4$ lettres toutes distinctes. Combien de mots de $9$ lettres peut-on former en utilisant toutes ces lettres ?`, type: "numeric", answer: { type: "numeric", value: 30240 }, difficulty: 5 },
    { title: r`Nombres à 7 chiffres avec 1, 1, 1, 2, 2, 3, 3`, prompt: r`Combien de nombres à $7$ chiffres peut-on former en utilisant exactement les chiffres $1,1,1,2,2,3,3$ ?`, type: "qcm", options: [r`$5\,040$`, r`$210$`, r`$420$`, r`$126$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Listes ordonnées de 4 personnes parmi x`, prompt: r`Pour $x\ge 4$, on note $P(x)$ le nombre de listes ordonnées de $4$ personnes distinctes choisies parmi $x$ personnes (président, vice-président, trésorier, secrétaire). Exprimer $P(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)*(x-3)", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-pieges-s2": [
    { title: r`Comité de 3 avec au moins une fille parmi 5 filles et 4 garçons`, prompt: r`Un groupe compte $5$ filles et $4$ garçons. Combien de comités de $3$ personnes contenant au moins une fille peut-on former ?`, type: "qcm", options: [r`$140$`, r`$80$`, r`$84$`, r`$30$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Comité de 3 avec au moins une fille parmi 4 filles et 5 garçons`, prompt: r`Un groupe compte $4$ filles et $5$ garçons. Combien de comités de $3$ personnes contenant au moins une fille peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 74 }, difficulty: 1 },
    { title: r`Comités de 3 formés uniquement de garçons`, prompt: r`Un groupe compte $5$ filles et $4$ garçons. Combien de comités de $3$ personnes composés uniquement de garçons peut-on former ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 1 },
    { title: r`Président et vice-président parmi x personnes`, prompt: r`Pour $x\ge 2$, on note $D(x)$ le nombre de façons de choisir un président puis un vice-président (rôles distincts) parmi $x$ personnes. Exprimer $D(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)", variable: "x" }, difficulty: 1 },
    { title: r`Comité de 3 avec au moins une fille parmi 6 filles et 5 garçons`, prompt: r`Un groupe compte $6$ filles et $5$ garçons. Combien de comités de $3$ personnes contenant au moins une fille peut-on former ?`, type: "qcm", options: [r`$165$`, r`$10$`, r`$155$`, r`$270$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Comité de 4 avec au moins une fille parmi 6 filles et 4 garçons`, prompt: r`Un groupe compte $6$ filles et $4$ garçons. Combien de comités de $4$ personnes contenant au moins une fille peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 209 }, difficulty: 2 },
    { title: r`Cas disjoints et double comptage`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le principe additif ne s'applique qu'à des cas disjoints.`, r`Choisir d'abord une personne imposée puis compléter le reste peut compter plusieurs fois un même comité.`, r`Un nombre de cas favorables peut dépasser le nombre total d'objets à compter.`, r`Pour un comité contenant au moins une fille, le complément consiste à compter les comités sans aucune fille.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Comités de 3 parmi x personnes`, prompt: r`Pour $x\ge 3$, on note $C(x)$ le nombre de comités de $3$ personnes choisis parmi $x$ personnes. Exprimer $C(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*(x-1)*(x-2)/6", variable: "x" }, difficulty: 2 },
    { title: r`Comité avec exactement une fille parmi 7 filles et 5 garçons`, prompt: r`Un groupe compte $7$ filles et $5$ garçons. Combien de comités de $3$ personnes contenant exactement une fille peut-on former ?`, type: "qcm", options: [r`$21$`, r`$105$`, r`$35$`, r`$70$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comité de 3 avec au moins une fille parmi 7 filles et 5 garçons`, prompt: r`Un groupe compte $7$ filles et $5$ garçons. Combien de comités de $3$ personnes contenant au moins une fille peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 3 },
    { title: r`Comité avec exactement deux filles parmi 7 filles et 5 garçons`, prompt: r`Un groupe compte $7$ filles et $5$ garçons. Combien de comités de $3$ personnes contenant exactement deux filles peut-on former ?`, type: "short", answer: { type: "short", accepted: ["105"] }, difficulty: 3 },
    { title: r`Double comptage : vérifier quatre affirmations`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Parmi $5$ filles et $4$ garçons, il y a $\binom{9}{3}-\binom{4}{3}=80$ comités de $3$ contenant au moins une fille.`, r`Le raisonnement qui choisit une fille puis $2$ personnes parmi les $8$ restantes donne $5\times\binom{8}{2}=140$ comités, ce qui est impossible car $140>\binom{9}{3}=84$.`, r`Dans le groupe de $5$ filles et $4$ garçons, il y a $5\times\binom{4}{2}=30$ comités avec exactement une fille.`, r`Un comité composé de $3$ filles est compté une seule fois par le raisonnement fautif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Comité de 4 avec au moins deux filles parmi 8 filles et 6 garçons`, prompt: r`Un groupe compte $8$ filles et $6$ garçons. Combien de comités de $4$ personnes contenant au moins deux filles peut-on former ?`, type: "qcm", options: [r`$826$`, r`$986$`, r`$160$`, r`$841$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Mains de 4 cartes avec au moins deux rois`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, combien de mains de $4$ cartes contiennent au moins deux rois ?`, type: "numeric", answer: { type: "numeric", value: 2381 }, difficulty: 4 },
    { title: r`Complément et cas disjoints : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Parmi $8$ filles et $6$ garçons, $\binom{14}{4}-\binom{6}{4}-\binom{8}{1}\binom{6}{3}=826$ comités de $4$ contiennent au moins deux filles.`, r`Dans un jeu de $32$ cartes, $\binom{4}{2}\binom{28}{2}+\binom{4}{3}\binom{28}{1}+1=2\,381$ mains de $4$ cartes contiennent au moins deux rois.`, r`Un nombre de cas favorables peut être supérieur au nombre total d'objets : c'est normal.`, r`Pour nier « au moins deux », on utilise « au plus un ».`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Parties non vides d'un ensemble à x éléments`, prompt: r`Pour $x\ge 1$, on note $S(x)$ le nombre de parties non vides d'un ensemble à $x$ éléments. Exprimer $S(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^x-1", variable: "x" }, difficulty: 4 },
    { title: r`Comité de 5 avec au moins deux filles et au moins un garçon`, prompt: r`Un groupe compte $10$ filles et $8$ garçons. Combien de comités de $5$ personnes contenant au moins deux filles et au moins un garçon peut-on former ?`, type: "qcm", options: [r`$8\,568$`, r`$7\,812$`, r`$7\,560$`, r`$6\,804$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Comité de 4 avec au moins une fille et au moins un garçon`, prompt: r`Un groupe compte $6$ filles et $5$ garçons. Combien de comités de $4$ personnes comprenant au moins une fille et au moins un garçon peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 310 }, difficulty: 5 },
    { title: r`Mains de 5 cartes avec au moins un roi et au moins une dame`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois et $4$ dames, combien de mains de $5$ cartes contiennent au moins un roi et au moins une dame ?`, type: "qcm", options: [r`$47\,320$`, r`$103\,096$`, r`$4\,816$`, r`$201\,376$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Parties non vides ne contenant pas un élément fixé`, prompt: r`Pour $x\ge 1$, on note $N(x)$ le nombre de parties non vides d'un ensemble à $x$ éléments ne contenant pas un élément fixé $a$. Exprimer $N(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^(x-1)-1", variable: "x" }, difficulty: 6 },
  ],
  "tle-combinatoire-pieges-s3": [
    { title: r`Parties d'un ensemble à 10 éléments avec au moins deux éléments`, prompt: r`Combien de parties d'un ensemble à $10$ éléments possèdent au moins deux éléments ?`, type: "qcm", options: [r`$1\,024$`, r`$11$`, r`$1\,013$`, r`$1\,012$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Parties d'un ensemble à 8 éléments avec au moins deux éléments`, prompt: r`Combien de parties d'un ensemble à $8$ éléments possèdent au moins deux éléments ?`, type: "numeric", answer: { type: "numeric", value: 247 }, difficulty: 1 },
    { title: r`Parties d'un ensemble à 6 éléments avec au plus un élément`, prompt: r`Combien de parties d'un ensemble à $6$ éléments possèdent au plus un élément ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Parties possédant au plus un élément`, prompt: r`Pour $x\ge 1$, on note $A(x)$ le nombre de parties d'un ensemble à $x$ éléments possédant au plus un élément. Exprimer $A(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x+1", variable: "x" }, difficulty: 1 },
    { title: r`Mains de 5 cartes parmi 52 avec au moins un as`, prompt: r`Dans un jeu de $52$ cartes, combien de mains de $5$ cartes contiennent au moins un as ?`, type: "qcm", options: [r`$1\,712\,304$`, r`$886\,656$`, r`$2\,598\,960$`, r`$778\,320$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Parties d'un ensemble à 9 éléments avec au moins deux éléments`, prompt: r`Combien de parties d'un ensemble à $9$ éléments possèdent au moins deux éléments ?`, type: "numeric", answer: { type: "numeric", value: 502 }, difficulty: 2 },
    { title: r`« Au moins », « au plus » et convention`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`« Au moins deux » signifie $k\ge 2$ et son contraire est « au plus un ».`, r`Par convention, $\binom{n}{k}=0$ si $k<0$ ou $k>n$.`, r`Le nombre de parties d'un ensemble à $10$ éléments possédant au moins deux éléments est $2^{10}-1-10=1\,013$.`, r`Entre $1$ et $100$, il y a $50+33=83$ entiers divisibles par $2$ ou par $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Parties ni vides ni égales à l'ensemble`, prompt: r`Pour $x\ge 1$, on note $Q(x)$ le nombre de parties d'un ensemble à $x$ éléments qui ne sont ni vides ni égales à l'ensemble tout entier. Exprimer $Q(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^x-2", variable: "x" }, difficulty: 2 },
    { title: r`Mains de 5 cartes parmi 52 avec au moins deux as`, prompt: r`Dans un jeu de $52$ cartes, combien de mains de $5$ cartes contiennent au moins deux as ?`, type: "qcm", options: [r`$886\,656$`, r`$778\,320$`, r`$103\,776$`, r`$108\,336$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Mains de 5 cartes parmi 32 avec au plus un roi`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, combien de mains de $5$ cartes contiennent au plus un roi ?`, type: "numeric", answer: { type: "numeric", value: 180180 }, difficulty: 3 },
    { title: r`Parties d'un ensemble à 7 éléments avec au moins 6 éléments`, prompt: r`Combien de parties d'un ensemble à $7$ éléments possèdent au moins $6$ éléments ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 3 },
    { title: r`« Au moins » et « au plus » : vérifier quatre calculs`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le nombre de parties d'un ensemble à $10$ éléments possédant au moins deux éléments vaut $1\,024-11=1\,013$.`, r`Une main de $5$ cartes parmi $52$ contient au moins un as de $\binom{52}{5}-\binom{48}{5}=886\,656$ façons.`, r`Le contraire de « au moins deux » est « au moins un ».`, r`Entre $1$ et $100$, il y a $50+33-16=67$ multiples de $2$ ou de $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Mains de 5 cartes avec au moins un roi et au moins un cœur`, prompt: r`Dans un jeu de $52$ cartes, combien de mains de $5$ cartes contiennent au moins un roi et au moins un cœur ?`, type: "qcm", options: [r`$886\,656$`, r`$687\,891$`, r`$575\,757$`, r`$310\,899$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Mains de 5 cartes parmi 32 avec au plus deux rois`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, combien de mains de $5$ cartes contiennent au plus deux rois ?`, type: "numeric", answer: { type: "numeric", value: 199836 }, difficulty: 4 },
    { title: r`Bornes et inclusion-exclusion : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le nombre de parties d'un ensemble à $12$ éléments possédant au moins $10$ éléments vaut $79$.`, r`Une main de $5$ cartes parmi $32$ contient au plus deux rois de $199\,836$ façons.`, r`Le nombre de parties d'un ensemble à $10$ éléments possédant au moins deux éléments vaut $2^{10}-10=1\,014$.`, r`Dans un jeu de $52$ cartes, il y a $\binom{52}{5}-\binom{48}{5}-\binom{39}{5}+\binom{36}{5}=687\,891$ mains de $5$ cartes contenant au moins un roi et au moins un cœur.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Parties possédant au plus deux éléments`, prompt: r`Pour $x\ge 2$, on note $H(x)$ le nombre de parties d'un ensemble à $x$ éléments possédant au plus deux éléments. Exprimer $H(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/2+x/2+1", variable: "x" }, difficulty: 4 },
    { title: r`Parties d'un ensemble à 10 éléments entre 3 et 7 éléments`, prompt: r`Combien de parties d'un ensemble à $10$ éléments possèdent au moins $3$ éléments et au plus $7$ éléments ?`, type: "qcm", options: [r`$912$`, r`$1\,024$`, r`$968$`, r`$1\,013$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Mains avec au moins un roi et aucune dame`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois et $4$ dames, combien de mains de $5$ cartes contiennent au moins un roi et aucune dame ?`, type: "numeric", answer: { type: "numeric", value: 55776 }, difficulty: 5 },
    { title: r`Mains avec au moins un roi, une dame et un valet`, prompt: r`Dans un jeu de $32$ cartes comportant $4$ rois, $4$ dames et $4$ valets, combien de mains de $5$ cartes contiennent au moins un roi, au moins une dame et au moins un valet ?`, type: "qcm", options: [r`$201\,376$`, r`$47\,320$`, r`$18\,544$`, r`$15\,504$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Parties possédant au moins deux éléments`, prompt: r`Pour $x\ge 1$, on note $F(x)$ le nombre de parties d'un ensemble à $x$ éléments possédant au moins deux éléments. Exprimer $F(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2^x-1-x", variable: "x" }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s0": [
    { title: r`Applications d'un ensemble de trois éléments`, prompt: r`Soit $E$ un ensemble à $5$ éléments. Combien d'applications de l'ensemble $\{1;2;3\}$ dans $E$ existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 1 },
    { title: r`Nombre d'injections`, prompt: r`Soit $E$ un ensemble à $n$ éléments et $0\le k\le n$. Le nombre d'injections de $\{1;\dots;k\}$ dans $E$ est égal à :`, type: "qcm", options: [r`$n^k$`, r`$\frac{n!}{(n-k)!}$`, r`$\frac{n!}{k!}$`, r`$k!$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition d'une injection`, prompt: r`Une injection de $\{1;\dots;k\}$ dans $E$ est-elle une application telle que $f(i)=f(j)$ implique $i=j$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Bijections d'un ensemble sur lui-même`, prompt: r`Soit $E$ un ensemble à $4$ éléments. Combien de bijections de $E$ sur lui-même existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Parties de cardinal $k$`, prompt: r`Soit $E$ un ensemble à $n$ éléments et $0\le k\le n$. Le nombre de parties de cardinal $k$ de $E$ est égal à :`, type: "qcm", options: [r`$n^k$`, r`$A_n^k$`, r`$\binom nk$`, r`$k!$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Injections d'un ensemble de trois éléments`, prompt: r`Combien d'injections existe-t-il d'un ensemble à $3$ éléments dans un ensemble à $6$ éléments ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 2 },
    { title: r`Applications dans un ensemble de deux éléments`, prompt: r`Combien d'applications de l'ensemble $\{1;2;3;4\}$ dans l'ensemble $\{0;1\}$ existe-t-il ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$24$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Bijection et permutation`, prompt: r`Une bijection d'un ensemble fini $E$ sur lui-même est-elle une permutation de $E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Applications, injections et bijections`, prompt: r`Cocher les affirmations vraies sur les applications entre ensembles finis.`, type: "multi", options: [r`le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$`, r`pour $k\le n$, le nombre d'injections de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $A_n^k$`, r`le nombre de bijections d'un ensemble à $n$ éléments sur lui-même est $n!$`, r`le nombre de parties de cardinal $k$ d'un ensemble à $n$ éléments est $A_n^k$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Parties de cardinal deux`, prompt: r`Soit $E$ un ensemble à $5$ éléments. Combien de parties de cardinal $2$ de $E$ existe-t-il ?`, type: "qcm", options: [r`$10$`, r`$20$`, r`$25$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Applications surjectives sur deux éléments`, prompt: r`Combien d'applications surjectives de l'ensemble $\{1;2;3\}$ dans l'ensemble $\{a;b\}$ existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Injections impossibles`, prompt: r`Combien d'injections existe-t-il d'un ensemble à $4$ éléments dans un ensemble à $3$ éléments ?`, type: "qcm", options: [r`$12$`, r`$24$`, r`$81$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Injection d'un grand ensemble`, prompt: r`Existe-t-il une injection d'un ensemble à $5$ éléments dans un ensemble à $4$ éléments ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés de cardinal`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $k>n$, il n'existe aucune injection de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments`, r`le nombre total de parties d'un ensemble à $n$ éléments est $2^n$`, r`le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$`, r`le nombre d'injections de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $k^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Fonctions strictement croissantes`, prompt: r`Combien de fonctions strictement croissantes de l'ensemble $\{1;2;3\}$ dans l'ensemble $\{1;2;\dots;7\}$ existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 4 },
    { title: r`Applications surjectives sur trois éléments`, prompt: r`Combien d'applications surjectives de l'ensemble $\{1;2;3;4;5\}$ dans l'ensemble $\{a;b;c\}$ existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 4 },
    { title: r`Fonctions strictement croissantes de longueur quatre`, prompt: r`Combien de fonctions strictement croissantes de l'ensemble $\{1;2;3;4\}$ dans l'ensemble $\{1;2;\dots;8\}$ existe-t-il ?`, type: "qcm", options: [r`$70$`, r`$1680$`, r`$4096$`, r`$56$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Fonction croissante et ensemble de valeurs`, prompt: r`Une fonction strictement croissante de $\{1;\dots;k\}$ dans $\{1;\dots;n\}$ est-elle entièrement déterminée par l'ensemble de ses valeurs ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les applications`, prompt: r`Cocher les affirmations vraies sur les applications d'ensembles finis.`, type: "multi", options: [r`le nombre total de parties d'un ensemble à $n$ éléments est $2^n$`, r`le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$`, r`le nombre d'injections d'un ensemble à $n$ éléments dans lui-même est $n!$`, r`toute application d'un ensemble fini à $n\ge2$ éléments dans lui-même est bijective`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Couples formés d'un élément et d'une partie`, prompt: r`Soit $E$ un ensemble à $6$ éléments. Combien de couples $(x;A)$ existe-t-il, où $A$ est une partie de $E$ et $x$ est un élément de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 192 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s1": [
    { title: r`Parties contenant un élément fixé`, prompt: r`Soit $E$ un ensemble à $6$ éléments et $x$ un élément fixé de $E$. Combien de parties de $E$ contiennent $x$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Couples de parties emboîtées`, prompt: r`Soit $E$ un ensemble à $n$ éléments. Combien de couples $(A;B)$ de parties de $E$ telles que $A\subset B$ existe-t-il ?`, type: "qcm", options: [r`$2^n$`, r`$3^n$`, r`$4^n$`, r`$n^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Principe du double comptage`, prompt: r`Si l'on compte un même ensemble fini $E$ de deux façons différentes, obtient-on la même valeur pour $\operatorname{Card}(E)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Poignées de main entre dix personnes`, prompt: r`Dans un groupe de $10$ personnes, chacune serre la main à toutes les autres exactement une fois. Combien de poignées de main sont échangées ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 1 },
    { title: r`Couples quelconques de parties`, prompt: r`Soit $E$ un ensemble à $n$ éléments. Combien de couples $(A;B)$ de parties quelconques de $E$ existe-t-il ?`, type: "qcm", options: [r`$2^n$`, r`$3^n$`, r`$4^n$`, r`$n^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des poignées de main`, prompt: r`Dans un groupe de $7$ personnes, chacune serre la main à toutes les autres. Quelle est la somme des nombres de poignées de main de chaque personne ?`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 2 },
    { title: r`Double comptage des poignées de main`, prompt: r`Dans un groupe de $n$ personnes, la somme des nombres de poignées de main de chaque personne vaut :`, type: "qcm", options: [r`$\frac{n(n-1)}{2}$`, r`$n(n-1)$`, r`$n^2$`, r`$2n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des degrés d'un graphe`, prompt: r`Dans un graphe simple, la somme des degrés $\sum_s\deg(s)$ est-elle égale au nombre d'arêtes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Dénombrements par double comptage`, prompt: r`Cocher les affirmations vraies sur les parties d'un ensemble $E$ à $n$ éléments.`, type: "multi", options: [r`le nombre de couples $(A;B)$ de parties telles que $A\subset B$ est $3^n$`, r`le nombre de couples $(A;B)$ de parties disjointes est $3^n$`, r`le nombre de couples $(A;B)$ de parties quelconques est $4^n$`, r`le nombre de poignées de main entre $n$ personnes est $n(n-1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Parties contenant un élément donné`, prompt: r`Soit $E$ un ensemble à $n$ éléments et $x$ un élément fixé de $E$. Combien de parties de $E$ contiennent $x$ ?`, type: "qcm", options: [r`$2^n$`, r`$n$`, r`$2n$`, r`$2^{n-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Couples élément et partie`, prompt: r`Soit $E$ un ensemble à $8$ éléments. Combien de couples $(x;A)$ existe-t-il, où $A$ est une partie de $E$ et $x$ est un élément de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 1024 }, difficulty: 3 },
    { title: r`Comité avec président`, prompt: r`Combien de façons peut-on choisir un comité de $3$ personnes parmi $10$, puis désigner un président parmi les $3$ membres du comité ?`, type: "qcm", options: [r`$120$`, r`$240$`, r`$720$`, r`$360$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux ordres de comptage`, prompt: r`Pour compter les couples $(x;A)$ avec $x\in A\subset E$, peut-on choisir d'abord la partie $A$ puis l'élément $x$, ou d'abord $x$ puis $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Identités de double comptage`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\sum_{k=0}^{n} k\binom nk=n2^{n-1}$`, r`le nombre de couples $(x;A)$ avec $x\in A\subset E$ et $|E|=n$ est $n2^{n-1}$`, r`le nombre de couples $(A;B)$ de parties de $E$ telles que $A\subset B$ est $3^n$`, r`$\sum_{k=0}^{n} k\binom nk=2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Chemins sur un quadrillage`, prompt: r`Combien de chemins les plus courts permettent d'aller du point $(0;0)$ au point $(4;3)$ en se déplaçant uniquement vers la droite ou vers le haut ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 4 },
    { title: r`Couples emboîtés avec une partie de cardinal deux`, prompt: r`Soit $E$ un ensemble à $5$ éléments. Combien de couples $(A;B)$ de parties de $E$ vérifient $A\subset B$ et $\operatorname{Card}(A)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 4 },
    { title: r`Rectangles d'un quadrillage`, prompt: r`Un quadrillage est formé de $4$ lignes horizontales et $5$ lignes verticales. Combien de rectangles non dégénérés dont les côtés suivent ces lignes peut-on former ?`, type: "qcm", options: [r`$60$`, r`$20$`, r`$120$`, r`$40$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Chemins et mots`, prompt: r`Un chemin le plus court de $(0;0)$ à $(m;n)$ correspond-il à un mot de $m$ déplacements horizontaux et $n$ déplacements verticaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur le double comptage`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`le nombre de chemins les plus courts de $(0;0)$ à $(m;n)$ est $\binom{m+n}{m}$`, r`le nombre de rectangles d'un quadrillage à $p$ lignes horizontales et $q$ lignes verticales est $\binom p2\binom q2$`, r`un comité de $3$ personnes parmi $10$ avec un président choisi parmi elles donne $3\binom{10}{3}=360$ possibilités`, r`le nombre de chemins les plus courts de $(0;0)$ à $(m;n)$ est $m+n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Couples strictement emboîtés`, prompt: r`Soit $E$ un ensemble à $4$ éléments. Combien de couples $(A;B)$ de parties de $E$ vérifient $A\subset B$ et $A\ne B$ ?`, type: "numeric", answer: { type: "numeric", value: 65 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s2": [
    { title: r`Élèves pratiquant au moins une langue`, prompt: r`Dans une classe de $30$ élèves, $18$ étudient l'anglais, $12$ étudient l'espagnol et $5$ étudient les deux langues. Combien d'élèves étudient au moins une de ces deux langues ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Formule pour deux parties`, prompt: r`Pour deux parties finies $A$ et $B$ d'un ensemble, $|A\cup B|$ est égal à :`, type: "qcm", options: [r`$|A|+|B|$`, r`$|A|+|B|-|A\cap B|$`, r`$|A|+|B|+|A\cap B|$`, r`$|A|\times|B|$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Parties disjointes`, prompt: r`Si $A$ et $B$ sont deux parties disjointes, a-t-on $|A\cup B|=|A|+|B|-|A\cap B|$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Multiples de 2 ou de 5`, prompt: r`Combien d'entiers compris entre $1$ et $100$ sont divisibles par $2$ ou par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`Dérangements de trois éléments`, prompt: r`Combien de permutations de l'ensemble $\{1;2;3\}$ n'ont aucun point fixe, c'est-à-dire combien vaut $D_3$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Multiples de 2 ou de 3`, prompt: r`Combien d'entiers compris entre $1$ et $100$ sont divisibles par $2$ ou par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 67 }, difficulty: 2 },
    { title: r`Inclusion-exclusion pour trois parties`, prompt: r`Pour trois parties finies $A$, $B$ et $C$, $|A\cup B\cup C|$ est égal à :`, type: "qcm", options: [r`$|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$`, r`$|A|+|B|+|C|-|A\cap B\cap C|$`, r`$|A|+|B|+|C|+|A\cap B|+|A\cap C|+|B\cap C|-|A\cap B\cap C|$`, r`$|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|-|A\cap B\cap C|$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe des intersections deux à deux`, prompt: r`Dans la formule d'inclusion-exclusion à trois parties, retire-t-on les termes $|A\cap B|$, $|A\cap C|$ et $|B\cap C|$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules d'inclusion-exclusion`, prompt: r`Cocher les affirmations vraies sur le principe d'inclusion-exclusion.`, type: "multi", options: [r`$|A\cup B|=|A|+|B|-|A\cap B|$`, r`$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$`, r`le nombre de dérangements de $n$ éléments est $n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$`, r`$D_3=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérangements de quatre éléments`, prompt: r`Combien de permutations de l'ensemble $\{1;2;3;4\}$ n'ont aucun point fixe, c'est-à-dire combien vaut $D_4$ ?`, type: "qcm", options: [r`$24$`, r`$9$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérangements de cinq éléments`, prompt: r`Combien de permutations de l'ensemble $\{1;2;3;4;5\}$ n'ont aucun point fixe, c'est-à-dire combien vaut $D_5$ ?`, type: "numeric", answer: { type: "numeric", value: 44 }, difficulty: 3 },
    { title: r`Dérangements de six éléments`, prompt: r`Combien de permutations de l'ensemble $\{1;2;3;4;5;6\}$ n'ont aucun point fixe, c'est-à-dire combien vaut $D_6$ ?`, type: "qcm", options: [r`$720$`, r`$264$`, r`$265$`, r`$120$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Définition d'un dérangement`, prompt: r`Un dérangement de $n$ éléments est-il une permutation de $\{1;\dots;n\}$ sans point fixe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés des dérangements`, prompt: r`Cocher les affirmations vraies sur les dérangements.`, type: "multi", options: [r`$D_4=9$`, r`$D_5=44$`, r`$D_n=n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$`, r`$D_n$ est pair pour tout $n\ge2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Surjections d'un ensemble de quatre éléments`, prompt: r`Combien d'applications surjectives de l'ensemble $\{1;2;3;4\}$ dans l'ensemble $\{a;b;c\}$ existe-t-il ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Entiers non divisibles par 2, 3 ou 5`, prompt: r`Combien d'entiers compris entre $1$ et $1000$ ne sont divisibles ni par $2$, ni par $3$, ni par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 266 }, difficulty: 4 },
    { title: r`Multiples de 2, 3 ou 5`, prompt: r`Combien d'entiers compris entre $1$ et $100$ sont divisibles par $2$, par $3$ ou par $5$ ?`, type: "qcm", options: [r`$66$`, r`$72$`, r`$68$`, r`$74$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Calcul explicite de $D_4$`, prompt: r`Le nombre de dérangements $D_4$ est-il égal à $24-24+12-4+1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur l'inclusion-exclusion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`le nombre de dérangements de $3$ éléments est $2$`, r`le nombre d'entiers de $1$ à $100$ divisibles par $2$, $3$ ou $5$ est $74$`, r`le nombre d'applications surjectives de $\{1;2;3;4\}$ dans $\{a;b;c\}$ est $36$`, r`le nombre de dérangements de $5$ éléments est $120$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dérangements de sept éléments`, prompt: r`Combien de permutations de l'ensemble $\{1;2;3;4;5;6;7\}$ n'ont aucun point fixe, c'est-à-dire combien vaut $D_7$ ?`, type: "numeric", answer: { type: "numeric", value: 1854 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s3": [
    { title: r`Coefficient binomial $\binom62$`, prompt: r`Quelle est la valeur de $\binom{6}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Coefficient binomial $\binom73$`, prompt: r`Quelle est la valeur de $\binom{7}{3}$ ?`, type: "qcm", options: [r`$35$`, r`$21$`, r`$28$`, r`$42$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`A-t-on $\binom nk=\binom{n}{n-k}$ pour tout entier $0\le k\le n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme de la ligne cinq du triangle de Pascal`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{5}\binom{5}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Ligne quatre du triangle de Pascal`, prompt: r`Quelle ligne du triangle de Pascal correspond à $n=4$ ?`, type: "qcm", options: [r`$1;3;3;1$`, r`$1;4;6;4;1$`, r`$1;4;4;1$`, r`$1;5;10;10;5;1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient binomial $\binom83$`, prompt: r`Quelle est la valeur de $\binom{8}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 2 },
    { title: r`Relation de Pascal`, prompt: r`Pour $1\le k\le n-1$, la relation de Pascal s'écrit :`, type: "qcm", options: [r`$\binom nk=\binom{n-1}{k-1}+\binom{n}{k-1}$`, r`$\binom nk=\binom{n-1}{k}+\binom{n}{k+1}$`, r`$\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$`, r`$\binom nk=\binom{n}{k-1}+\binom{n}{k+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Symétrie d'une ligne du triangle`, prompt: r`Dans le triangle de Pascal, la ligne $n$ est-elle symétrique, c'est-à-dire $\binom nk=\binom{n}{n-k}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Identités classiques sur les coefficients binomiaux`, prompt: r`Cocher les identités vraies pour tout entier $n\ge1$.`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom nk=2^n$`, r`$\sum_{k=0}^{n}(-1)^k\binom nk=0$ pour $n\ge1$`, r`$\sum_{k=0}^{n} k\binom nk=n2^{n-1}$`, r`$\binom nk=\binom{n-1}{k-1}-\binom{n-1}{k}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient binomial $\binom94$`, prompt: r`Quelle est la valeur de $\binom94$ ?`, type: "qcm", options: [r`$84$`, r`$252$`, r`$3024$`, r`$126$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme pondérée par $k$ pour $n=10$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{10} k\binom{10}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 5120 }, difficulty: 3 },
    { title: r`Somme alternée pour $n=8$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{8}(-1)^k\binom8k$ ?`, type: "qcm", options: [r`$0$`, r`$256$`, r`$128$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérification d'une somme pondérée`, prompt: r`A-t-on $\sum_{k=0}^{5}k\binom5k=5\times2^4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Identités de sommes binomiales`, prompt: r`Cocher les identités vraies pour tout entier $n\ge1$.`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$`, r`$\sum_{k=0}^{n}k\binom nk=n2^{n-1}$`, r`$\sum_{k=0}^{n}k(k-1)\binom nk=n(n-1)2^{n-2}$`, r`$\sum_{k=0}^{n}\binom nk=2^{n-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des $k(k-1)\binom nk$ pour $n=6$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{6}k(k-1)\binom6k$ ?`, type: "numeric", answer: { type: "numeric", value: 480 }, difficulty: 4 },
    { title: r`Somme des carrés des coefficients pour $n=5$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{5}\binom5k^2$ ?`, type: "numeric", answer: { type: "numeric", value: 252 }, difficulty: 4 },
    { title: r`Somme des $k^2\binom nk$ pour $n=4$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}k^2\binom4k$ ?`, type: "qcm", options: [r`$48$`, r`$80$`, r`$64$`, r`$96$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Identité des carrés binomiaux`, prompt: r`A-t-on $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$ pour tout entier $n\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les sommes binomiales`, prompt: r`Cocher les affirmations vraies pour $n=4$.`, type: "multi", options: [r`$\sum_{k=0}^{4}\binom4k=16$`, r`$\sum_{k=0}^{4}\binom4k^2=\binom84=70$`, r`$\sum_{k=0}^{4}k\binom4k=32$`, r`$\sum_{k=0}^{4}(-1)^k\binom4k=16$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des $k(k-1)(k-2)\binom nk$ pour $n=5$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{5}k(k-1)(k-2)\binom5k$ ?`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s4": [
    { title: r`Crosse de hockey pour $k=2$ et $n=5$`, prompt: r`Quelle est la valeur de $\sum_{j=2}^{5}\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Formule de la crosse de hockey`, prompt: r`Pour $0\le k\le n$, la somme $\sum_{j=k}^{n}\binom jk$ est égale à :`, type: "qcm", options: [r`$\binom{n}{k+1}$`, r`$\binom{n+1}{k}$`, r`$\binom{n+1}{k+1}$`, r`$\binom{n+2}{k+2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cas particulier $k=0$`, prompt: r`A-t-on $\sum_{j=0}^{n}\binom j0=n+1$ pour tout entier $n\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Crosse de hockey pour $k=1$ et $n=4$`, prompt: r`Quelle est la valeur de $\sum_{j=1}^{4}\binom j1$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Crosse de hockey pour $k=3$ et $n=6$`, prompt: r`Quelle est la valeur de $\sum_{j=3}^{6}\binom j3$ ?`, type: "qcm", options: [r`$20$`, r`$35$`, r`$56$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Crosse de hockey pour $k=2$ et $n=7$`, prompt: r`Quelle est la valeur de $\sum_{j=2}^{7}\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 2 },
    { title: r`Crosse de hockey pour $k=1$ et $n=5$`, prompt: r`Quelle est la valeur de $\sum_{j=1}^{5}\binom j1$ ?`, type: "qcm", options: [r`$10$`, r`$21$`, r`$20$`, r`$15$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Cas limite $k=n$`, prompt: r`Pour $k=n$, a-t-on $\sum_{j=n}^{n}\binom jn=\binom{n+1}{n+1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Premières conséquences de la crosse de hockey`, prompt: r`Cocher les identités vraies pour $0\le k\le n$.`, type: "multi", options: [r`$\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$`, r`$\sum_{j=3}^{7}\binom j3=\binom84$`, r`$\sum_{j=0}^{n}\binom j0=n+1$`, r`$\sum_{j=k}^{n}\binom jk=\binom{n}{k+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Crosse de hockey pour $k=4$ et $n=8$`, prompt: r`Quelle est la valeur de $\sum_{j=4}^{8}\binom j4$ ?`, type: "qcm", options: [r`$126$`, r`$70$`, r`$56$`, r`$84$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme à terme initial nul`, prompt: r`Quelle est la valeur de $\sum_{j=1}^{10}\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 165 }, difficulty: 3 },
    { title: r`Crosse de hockey avec décalage`, prompt: r`Pour $0\le k\le n$, la somme $\sum_{j=k+1}^{n}\binom{j+1}{k+1}$ est égale à :`, type: "qcm", options: [r`$\binom{n+2}{k+2}$`, r`$\binom{n+2}{k+2}-1$`, r`$\binom{n+1}{k+1}$`, r`$\binom{n+2}{k+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formule décalée`, prompt: r`A-t-on $\sum_{j=k+1}^{n}\binom{j+1}{k+1}=\binom{n+2}{k+2}-1$ pour $0\le k<n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Identités avec décalage`, prompt: r`Cocher les identités vraies pour $0\le k<n$.`, type: "multi", options: [r`$\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$`, r`$\sum_{j=k+1}^{n}\binom{j+1}{k+1}=\binom{n+2}{k+2}-1$`, r`$\sum_{j=0}^{n}\binom j0=n+1$`, r`$\sum_{j=k}^{n}\binom jk=\binom{n+1}{k}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme pondérée par $j-2$`, prompt: r`Quelle est la valeur de $\sum_{j=2}^{8}(j-2)\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 378 }, difficulty: 4 },
    { title: r`Double crosse de hockey`, prompt: r`Quelle est la valeur de $\sum_{j=2}^{8}(9-j)\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 4 },
    { title: r`Somme pondérée par $j-k$`, prompt: r`Pour $0\le k\le n$, la somme $\sum_{j=k}^{n}(j-k)\binom jk$ est égale à :`, type: "qcm", options: [r`$k\binom{n+1}{k+1}$`, r`$(k+1)\binom{n+1}{k+2}$`, r`$\binom{n+1}{k+2}$`, r`$(k+1)\binom{n+1}{k+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Identité de la double crosse de hockey`, prompt: r`A-t-on $\sum_{j=k}^{n}(n+1-j)\binom jk=\binom{n+2}{k+2}$ pour $0\le k\le n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les sommes pondérées`, prompt: r`Cocher les identités vraies pour $0\le k\le n$.`, type: "multi", options: [r`$\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$`, r`$\sum_{j=k}^{n}(j-k)\binom jk=(k+1)\binom{n+1}{k+2}$`, r`$\sum_{j=k}^{n}(n+1-j)\binom jk=\binom{n+2}{k+2}$`, r`$\sum_{j=k}^{n}(j-k)\binom jk=\binom{n+1}{k+2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme pondérée par $j$`, prompt: r`Quelle est la valeur de $\sum_{j=2}^{8}j\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 546 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s5": [
    { title: r`Vandermonde pour $r=4$, $s=5$ et $n=2$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{2}\binom4k\binom5{2-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Énoncé de la formule de Vandermonde`, prompt: r`Pour $r,s\ge0$ et $0\le n\le r+s$, la somme $\sum_{k=0}^{n}\binom rk\binom{s}{n-k}$ est égale à :`, type: "qcm", options: [r`$\binom{r+s}{n-1}$`, r`$\binom{r+s}{n}$`, r`$\binom{r+s}{n+1}$`, r`$\binom rn+\binom sn$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vandermonde pour $r=s=2$ et $n=1$`, prompt: r`A-t-on $\sum_{k=0}^{1}\binom2k\binom2{1-k}=\binom41$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vandermonde pour $r=5$, $s=4$ et $n=3$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{3}\binom5k\binom4{3-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 84 }, difficulty: 1 },
    { title: r`Vandermonde pour $r=s=3$ et $n=2$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{2}\binom3k\binom3{2-k}$ ?`, type: "qcm", options: [r`$9$`, r`$12$`, r`$15$`, r`$18$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vandermonde pour $r=6$, $s=5$ et $n=4$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}\binom6k\binom5{4-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 330 }, difficulty: 2 },
    { title: r`Somme des carrés des coefficients binomiaux`, prompt: r`Pour tout entier $n\ge0$, la somme $\sum_{k=0}^{n}\binom nk^2$ est égale à :`, type: "qcm", options: [r`$\binom{2n}{n}$`, r`$\binom{2n}{n-1}$`, r`$\binom{2n+1}{n}$`, r`$2^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vandermonde pour $r=s=4$ et $n=3$`, prompt: r`A-t-on $\sum_{k=0}^{3}\binom4k\binom4{3-k}=\binom83$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences de la formule de Vandermonde`, prompt: r`Cocher les identités vraies pour $r,s\ge0$ et $0\le n\le r+s$.`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom rk\binom{s}{n-k}=\binom{r+s}{n}$`, r`$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$`, r`$\sum_{k=0}^{n}\binom nk\binom rk=\binom{n+r}{n}$`, r`$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Vandermonde pour $r=7$, $s=6$ et $n=3$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{3}\binom7k\binom6{3-k}$ ?`, type: "qcm", options: [r`$220$`, r`$252$`, r`$260$`, r`$286$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vandermonde pour $r=s=10$ et $n=5$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{5}\binom{10}{k}\binom{10}{5-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 15504 }, difficulty: 3 },
    { title: r`Somme des carrés pour $n=6$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{6}\binom6k^2$ ?`, type: "qcm", options: [r`$462$`, r`$924$`, r`$792$`, r`$1716$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Identité avec $\binom nk$ et $\binom{2n}{k}$`, prompt: r`A-t-on $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$ pour tout entier $n\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Identités de convolutions binomiales`, prompt: r`Cocher les identités vraies pour $n,r,s\ge0$.`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$`, r`$\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$`, r`$\sum_{k=0}^{n}\binom rk\binom{s}{n-k}=\binom{r+s}{n}$`, r`$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Vandermonde pour $r=8$, $s=7$ et $n=4$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}\binom8k\binom7{4-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 1365 }, difficulty: 4 },
    { title: r`Vandermonde pondérée par $k$ pour $r=8$, $s=6$ et $n=4$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{4}k\binom8k\binom6{4-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 2288 }, difficulty: 4 },
    { title: r`Formule de Vandermonde pondérée`, prompt: r`Pour $r,s\ge1$ et $1\le n\le r+s$, la somme $\sum_{k=0}^{n}k\binom rk\binom{s}{n-k}$ est égale à :`, type: "qcm", options: [r`$n\binom{r+s-1}{n-1}$`, r`$r\binom{r+s}{n-1}$`, r`$r\binom{r+s-1}{n-1}$`, r`$s\binom{r+s-1}{n-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme alternée des carrés pour $n$ impair`, prompt: r`A-t-on $\sum_{k=0}^{n}(-1)^k\binom nk^2=0$ lorsque $n$ est impair ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les identités de Vandermonde`, prompt: r`Cocher les identités vraies pour $n\ge1$ et $r,s\ge1$.`, type: "multi", options: [r`$\sum_{k=0}^{n}k\binom rk\binom{s}{n-k}=r\binom{r+s-1}{n-1}$`, r`$\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$`, r`$\sum_{k=0}^{n}(-1)^k\binom nk^2=0$ lorsque $n$ est impair`, r`$\sum_{k=0}^{n}k\binom rk\binom{s}{n-k}=n\binom{r+s-1}{n-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme alternée des carrés pour $n=8$`, prompt: r`Quelle est la valeur de $\sum_{k=0}^{8}(-1)^k\binom8k^2$ ?`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s6": [
    { title: r`Somme des $k\binom{n}{k}$`, prompt: r`Pour $n\ge1$, la somme $\sum_{k=0}^{n}k\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$2^{n-1}$`, r`$n2^{n}$`, r`$n2^{n-1}$`, r`$n(n-1)2^{n-2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul pour $n=6$`, prompt: r`Que vaut $\sum_{k=0}^{6}k\binom{6}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 192 }, difficulty: 1 },
    { title: r`Preuve de l'identité $\sum k\binom{n}{k}$`, prompt: r`Vrai ou faux : pour $n\ge1$, en utilisant $k\binom{n}{k}=n\binom{n-1}{k-1}$, on obtient $\sum_{k=1}^{n}k\binom{n}{k}=n2^{n-1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul avec $k(k-1)$`, prompt: r`Que vaut $\sum_{k=0}^{5}k(k-1)\binom{5}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 160 }, difficulty: 1 },
    { title: r`Somme des $k(k-1)\binom{n}{k}$`, prompt: r`Pour $n\ge2$, la somme $\sum_{k=0}^{n}k(k-1)\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$n(n-1)2^{n-2}$`, r`$n(n-1)2^{n-1}$`, r`$n^2 2^{n-2}$`, r`$n(n+1)2^{n-2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des $k^2\binom{n}{k}$`, prompt: r`Pour $n\ge2$, la somme $\sum_{k=0}^{n}k^2\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$n(n-1)2^{n-2}$`, r`$n(n+1)2^{n-2}$`, r`$n^2 2^{n-2}$`, r`$n(n+1)2^{n-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul pour $n=4$`, prompt: r`Que vaut $\sum_{k=0}^{4}k^2\binom{4}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 2 },
    { title: r`Décomposition de $k^2$`, prompt: r`Vrai ou faux : pour $n\ge2$, on a $\sum_{k=0}^{n}k^2\binom{n}{k}=\sum_{k=0}^{n}k(k-1)\binom{n}{k}+\sum_{k=0}^{n}k\binom{n}{k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Calcul pour $n=10$`, prompt: r`Que vaut $\sum_{k=0}^{10}k(k-1)\binom{10}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 23040 }, difficulty: 3 },
    { title: r`Vérifications pour $n=4$`, prompt: r`Pour $n=4$, lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sum_{k=0}^{4}\binom{4}{k}=16$`, r`$\sum_{k=0}^{4}k\binom{4}{k}=32$`, r`$\sum_{k=0}^{4}k^2\binom{4}{k}=64$`, r`$\sum_{k=0}^{4}k(k-1)\binom{4}{k}=48$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Identité fine avec les carrés`, prompt: r`Parmi les identités suivantes, laquelle est vraie pour tout $n\ge1$ ?`, type: "qcm", options: [r`$\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\binom{2n-1}{n-1}$`, r`$\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\binom{2n}{n}$`, r`$\sum_{k=0}^{n}k\binom{n}{k}^{2}=\binom{2n-1}{n}$`, r`$\sum_{k=0}^{n}k\binom{n}{k}^{2}=2n\binom{2n-1}{n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Application numérique de l'identité fine`, prompt: r`Que vaut $\sum_{k=0}^{5}k\binom{5}{k}^{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 630 }, difficulty: 3 },
    { title: r`Cas $n=2$`, prompt: r`Vrai ou faux : $\sum_{k=0}^{2}k\binom{2}{k}^{2}=6$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme des $k(n-k)\binom{n}{k}$`, prompt: r`Que vaut $\sum_{k=0}^{5}k(5-k)\binom{5}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 160 }, difficulty: 4 },
    { title: r`Vérifications pour $n=3$`, prompt: r`Pour $n=3$, lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sum_{k=0}^{3}k\binom{3}{k}^{2}=15$`, r`$\sum_{k=0}^{3}k^2\binom{3}{k}=48$`, r`$\sum_{k=0}^{3}k\binom{3}{k}=12$`, r`$\sum_{k=0}^{3}k(k-1)\binom{3}{k}=12$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 4 },
    { title: r`Somme des $(2k-n)^2\binom{n}{k}$`, prompt: r`Pour $n\ge1$, la somme $\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$n2^{n-1}$`, r`$n(n+1)2^{n-2}$`, r`$n^2 2^{n}$`, r`$n2^{n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calcul pour $n=6$`, prompt: r`Que vaut $\sum_{k=0}^{6}(2k-6)^2\binom{6}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 384 }, difficulty: 5 },
    { title: r`Identité des écarts au centre`, prompt: r`Vrai ou faux : pour $n\ge1$, $\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}=n2^{n}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Somme avec les carrés des coefficients`, prompt: r`Que vaut $\sum_{k=0}^{4}k(4-k)\binom{4}{k}^{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 6 },
    { title: r`Synthèse pour $n=5$`, prompt: r`Pour $n=5$, lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sum_{k=0}^{5}(k+1)\binom{5}{k}=112$`, r`$\sum_{k=0}^{5}k^2\binom{5}{k}=480$`, r`$\sum_{k=0}^{5}(2k-5)^2\binom{5}{k}=160$`, r`$\sum_{k=0}^{5}k\binom{5}{k}^{2}=630$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s7": [
    { title: r`Nombre de contributions d'un terme`, prompt: r`Dans le développement de $(a+b)^n$, combien de contributions donnent le terme $a^k b^{n-k}$ ?`, type: "qcm", options: [r`$\binom{n}{k}$`, r`$n^k$`, r`$k!$`, r`$2^k$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de contributions pour $n=7$`, prompt: r`Combien de contributions distinctes apparaissent dans le développement du produit $(a+b)^7$ ?`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 1 },
    { title: r`Coefficient de $a^k b^{n-k}$`, prompt: r`Vrai ou faux : dans le développement de $(a+b)^n$, le coefficient de $a^k b^{n-k}$ est $\binom{n}{k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient de $a^3b^5$`, prompt: r`Quel est le coefficient de $a^3b^5$ dans le développement de $(a+b)^8$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 1 },
    { title: r`Interprétation du choix des facteurs`, prompt: r`Dans la démonstration par comptage de la formule du binôme, le choix des $k$ facteurs où l'on prend $a$ correspond :`, type: "qcm", options: [r`à un arrangement de $k$ éléments parmi $n$`, r`à une liste ordonnée de $k$ facteurs distincts`, r`à une partie de $\{1,\dots,n\}$ de cardinal $k$`, r`à une permutation des $n$ facteurs`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des coefficients binomiaux`, prompt: r`Pour $n\ge1$, la somme $\sum_{k=0}^{n}\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$n!$`, r`$2^n$`, r`$2^{n-1}$`, r`$n^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme pour $n=6$`, prompt: r`Que vaut $\sum_{k=0}^{6}\binom{6}{k}$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 2 },
    { title: r`Spécialisation $a=b=1$`, prompt: r`Vrai ou faux : en posant $a=b=1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Coefficient de $x^4$ dans $(2+x)^7$`, prompt: r`Quel est le coefficient de $x^4$ dans le développement de $(2+x)^7$ ?`, type: "numeric", answer: { type: "numeric", value: 280 }, difficulty: 3 },
    { title: r`Égalités pour $n=5$ et $n=4$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sum_{k=0}^{5}\binom{5}{k}=32$`, r`$\sum_{k=0}^{5}\binom{5}{k}=2^{6}$`, r`$\binom{5}{2}+\binom{5}{3}=20$`, r`$\sum_{k=0}^{4}\binom{4}{k}=8$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Contribution d'une partie $I$`, prompt: r`Dans le développement du produit de $n$ facteurs $(a+b)^n$, quelle contribution est associée à une partie $I\subset\{1,\dots,n\}$?`, type: "qcm", options: [r`$a^{n-|I|}b^{|I|}$`, r`$(ab)^{|I|}$`, r`$a^{|I|}+b^{n-|I|}$`, r`$a^{|I|}b^{n-|I|}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient de $x^5$ dans $(1+x)^{10}$`, prompt: r`Quel est le coefficient de $x^5$ dans le développement de $(1+x)^{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 252 }, difficulty: 3 },
    { title: r`Terme extrême $a^n$`, prompt: r`Vrai ou faux : dans le développement de $(a+b)^n$, le terme $a^n$ a pour coefficient $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme pondérée par $2^k$`, prompt: r`Que vaut $\sum_{k=0}^{8}\binom{8}{k}2^k$ ?`, type: "numeric", answer: { type: "numeric", value: 6561 }, difficulty: 4 },
    { title: r`Vérifications pour $n=4$`, prompt: r`Pour $n=4$, lesquels des énoncés suivants sont vrais ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le coefficient de $a^2b^2$ dans $(a+b)^4$ vaut $6$.`, r`La somme des coefficients de $(a+b)^4$ vaut $16$.`, r`Le coefficient de $a^4$ dans $(a+b)^4$ vaut $4$.`, r`Le coefficient de $a^3b$ dans $(a+b)^4$ vaut $3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme alternée`, prompt: r`Pour $n\ge1$, la somme $\sum_{k=0}^{n}(-1)^k\binom{n}{k}$ est égale à :`, type: "qcm", options: [r`$2^n$`, r`$2^{n-1}$`, r`$0$`, r`$(-1)^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Coefficient de $x^3$ dans $(2x-1)^5$`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(2x-1)^5$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 5 },
    { title: r`Parties de cardinal pair`, prompt: r`Vrai ou faux : pour $n\ge1$, la somme des $\binom{n}{k}$ pour $k$ pair est égale à $2^{n-1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Coefficient de $x^3$ dans $(x^2+x^{-1})^6$`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(x^2+x^{-1})^6$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Spécialisations du binôme`, prompt: r`Pour $n\ge1$, lesquelles des égalités suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sum_{k=0}^{n}\binom{n}{k}2^k=3^n$`, r`$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$`, r`$\sum_{k=0}^{n}\binom{n}{k}=2^{n-1}$`, r`$\sum_{k=0}^{n}\binom{n}{k}(-2)^k=(-1)^n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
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
  "tle-probabilites-p11-s0": [
    { title: r`Principe additif pour deux parties disjointes`, prompt: r`Soit $A$ et $B$ deux parties disjointes d'un ensemble fini, avec $\operatorname{Card}(A)=12$ et $\operatorname{Card}(B)=7$. Que vaut $\operatorname{Card}(A\cup B)$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Principe multiplicatif en trois étapes`, prompt: r`Une expérience se déroule en trois étapes successives offrant respectivement $2$, $4$ et $3$ possibilités. Combien d'issues cette expérience admet-elle ?`, type: "qcm", options: [r`$9$`, r`$12$`, r`$24$`, r`$48$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de $k$-listes d'un ensemble`, prompt: r`Vrai ou faux : le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules du dénombrement`, prompt: r`Pour $0\le k\le n$, lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$A_n^k=\dfrac{n!}{(n-k)!}$`, r`$\binom nk=\dfrac{A_n^k}{k!}$`, r`$0!=1$`, r`$A_n^k=\dfrac{\binom nk}{k!}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rangements de livres sur une étagère`, prompt: r`Combien de façons différentes peut-on ranger $5$ livres distincts sur une étagère ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 2 },
    { title: r`Bureau d'un comité`, prompt: r`Parmi $8$ candidats, combien de façons peut-on choisir un président, un secrétaire et un trésorier, les trois rôles étant distincts ?`, type: "numeric", answer: { type: "numeric", value: 336 }, difficulty: 2 },
    { title: r`Poignées de main entre six personnes`, prompt: r`Six personnes se rencontrent et chacune serre la main de chacune des autres exactement une fois. Combien de poignées de main sont échangées ?`, type: "qcm", options: [r`$15$`, r`$30$`, r`$36$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Combinaisons ou arrangements`, prompt: r`Vrai ou faux : le nombre de combinaisons de $3$ éléments parmi $10$ est égal à $A_{10}^3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Petits coefficients binomiaux`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\binom{6}{2}=15$`, r`$\binom{5}{2}=10$`, r`$\binom{6}{3}=20$`, r`$\binom{6}{2}=30$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Code à quatre chiffres`, prompt: r`Un code est formé de $4$ chiffres choisis parmi les chiffres $0$ à $9$, les répétitions étant autorisées. Combien de codes différents peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 3 },
    { title: r`Plaques d'immatriculation`, prompt: r`Une plaque d'immatriculation comporte $2$ lettres choisies parmi $26$, puis $3$ chiffres choisis parmi $10$, les répétitions étant autorisées. Combien de plaques différentes peut-on former ?`, type: "numeric", answer: { type: "numeric", value: 676000 }, difficulty: 3 },
    { title: r`Sous-ensembles de taille $2$ ou $3$`, prompt: r`Combien de sous-ensembles de taille $2$ ou de taille $3$ possède un ensemble à $5$ éléments ?`, type: "qcm", options: [r`$10$`, r`$20$`, r`$25$`, r`$40$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Symétrie des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$ et tout entier $k$ tel que $0\le k\le n$, on a $\binom nk=\binom{n}{n-k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Valeurs associées à $7$`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\binom{7}{3}=35$`, r`$A_7^3=210$`, r`$\binom{7}{0}=1$`, r`$\binom{7}{2}=42$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Délégué et suppléant`, prompt: r`Dans une classe de $12$ élèves, on choisit un délégué et son suppléant, les deux élèves étant distincts. Combien de choix différents sont possibles ?`, type: "numeric", answer: { type: "numeric", value: 132 }, difficulty: 4 },
    { title: r`Mots formés avec les lettres de MATHS`, prompt: r`Combien de mots de $5$ lettres, toutes distinctes, peut-on former avec les $5$ lettres du mot MATHS ?`, type: "qcm", options: [r`$60$`, r`$20$`, r`$240$`, r`$120$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Comité mixte filles et garçons`, prompt: r`Un club compte $10$ membres : $6$ filles et $4$ garçons. Combien de comités de $4$ membres comprenant exactement $2$ filles et $2$ garçons peut-on former ?`, type: "qcm", options: [r`$15$`, r`$90$`, r`$24$`, r`$45$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Lien entre arrangements et combinaisons`, prompt: r`Vrai ou faux : pour tout entier $n\ge 0$ et tout entier $k$ tel que $0\le k\le n$, on a $A_n^k=k!\binom nk$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Formules générales pour $n\ge 2$`, prompt: r`Soit $n\ge 2$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$A_n^2=n(n-1)$`, r`$\binom n2=\dfrac{n(n-1)}{2}$`, r`$A_n^1=\binom n1$`, r`$\binom n2=A_n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Diagonales d'un polygone convexe`, prompt: r`Combien de diagonales possède un polygone convexe à $10$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s1": [
    { title: r`Relation de Pascal appliquée`, prompt: r`On sait que $\binom{6}{2}=15$ et $\binom{6}{3}=20$. En utilisant la relation de Pascal, que vaut $\binom{7}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 1 },
    { title: r`Énoncé de la relation de Pascal`, prompt: r`Pour $1\le k\le n-1$, le coefficient $\binom nk$ est égal à :`, type: "qcm", options: [r`$\binom{n-1}{k-1}+\binom{n-1}{k}$`, r`$\binom{n-1}{k}+\binom{n}{k-1}$`, r`$\binom{n}{k-1}+\binom{n}{k+1}$`, r`$\binom{n-1}{k-1}-\binom{n-1}{k}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Relation de Pascal généralisée`, prompt: r`Vrai ou faux : pour $1\le k\le n-1$, on a $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Premières valeurs des coefficients binomiaux`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\binom n0=1$`, r`$\binom nn=1$`, r`$\binom n1=n$`, r`$\binom52=\binom41+\binom43$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Coefficient de $x^3$ dans $(x+1)^6$`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(x+1)^6$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Coefficient de $x^3$ dans $(x+2)^5$`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(x+2)^5$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Somme des coefficients binomiaux pour $n=6$`, prompt: r`Que vaut $\displaystyle\sum_{k=0}^{6}\binom 6k$ ?`, type: "qcm", options: [r`$32$`, r`$64$`, r`$63$`, r`$128$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des coefficients binomiaux ou puissance de $2$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\displaystyle\sum_{k=0}^{n}\binom nk=2^{n-1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Ligne $4$ du triangle de Pascal`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\binom40=1$`, r`$\binom41=4$`, r`$\binom42=6$`, r`$\binom43=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme pondérée par $k$ pour $n=5$`, prompt: r`Que vaut $\displaystyle\sum_{k=0}^{5}k\binom 5k$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 3 },
    { title: r`Itération pour passer de $10$ à $11$`, prompt: r`On sait que $\binom{10}{2}=45$. En utilisant la relation d'itération $\binom nk=\dfrac nk\binom{n-1}{k-1}$, que vaut $\binom{11}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 165 }, difficulty: 3 },
    { title: r`Somme alternée des coefficients binomiaux`, prompt: r`Pour $n\ge 1$, que vaut $\displaystyle\sum_{k=0}^{n}(-1)^k\binom nk$ ?`, type: "qcm", options: [r`$2^n$`, r`$1$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme pondérée par $k$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$, on a $\displaystyle\sum_{k=0}^{n}k\binom nk=n\,2^{n-1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Trois sommes pour $n=4$`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\displaystyle\sum_{k=0}^{4}\binom 4k=16$`, r`$\displaystyle\sum_{k=0}^{4}(-1)^k\binom 4k=0$`, r`$\displaystyle\sum_{k=0}^{4}k\binom 4k=32$`, r`$\displaystyle\sum_{k=0}^{4}\binom 4k=8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient de $x^2$ dans $(x-3)^5$`, prompt: r`Quel est le coefficient de $x^2$ dans le développement de $(x-3)^5$ ?`, type: "numeric", answer: { type: "numeric", value: -270 }, difficulty: 4 },
    { title: r`Coefficient de $x^3$ dans $(2x+1)^5$`, prompt: r`Quel est le coefficient de $x^3$ dans le développement de $(2x+1)^5$ ?`, type: "qcm", options: [r`$40$`, r`$10$`, r`$160$`, r`$80$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme pondérée pour $n=6$`, prompt: r`Que vaut $\displaystyle\sum_{k=0}^{6}k\binom 6k$ ?`, type: "qcm", options: [r`$64$`, r`$96$`, r`$192$`, r`$384$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Formule d'itération des coefficients binomiaux`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$ et tout entier $k$ tel que $1\le k\le n$, on a $\binom nk=\dfrac nk\binom{n-1}{k-1}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Trois outils pour $\binom62$`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\binom62=\binom51+\binom52$`, r`$\binom62=\dfrac62\binom51$`, r`$\binom62=\binom64$`, r`$\binom62=\binom51+\binom42$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des coefficients de degré pair`, prompt: r`Dans le développement de $(1+x)^7$, quelle est la somme des coefficients des termes de degré pair ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 6 },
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
};

export const solutions: Record<string, string[]> = {
  "tle-probabilites-p0-s0": [
    r`**Étape 1 — Utiliser le principe additif.**
Comme $A$ et $B$ sont des ensembles finis disjoints, on a $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Remplacer par les données.**
On obtient $\operatorname{Card}(A\cup B)=7+5=12$. La disjointure est essentielle : sans elle, il faudrait retirer les éléments comptés deux fois.

**Étape 3 — Conclure.**
Le cardinal de la réunion vaut $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Associer chaque bloc à son rôle.**
La combinatoire sert à compter sans énumérer, la loi binomiale modélise des expériences répétées et les intervalles servent à décider ou estimer.

**Étape 2 — Identifier la proposition.**
L'étape « modéliser des expériences répétées » correspond à la loi binomiale $\mathcal B(n;p)$, c'est-à-dire à la proposition B. La combinatoire est l'étape de comptage, les intervalles sont l'étape de décision et la trigonométrie n'intervient pas ici.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « la loi binomiale $\mathcal B(n;p)$ ».`,
    r`**Étape 1 — Rappeler l'organisation du chapitre.**
Le chapitre s'organise en trois blocs : la combinatoire pour compter, la loi binomiale pour modéliser, puis les intervalles de fluctuation et de confiance pour décider et estimer.

**Étape 2 — Identifier le rôle de la combinatoire.**
La combinatoire permet de compter les issues favorables dans un schéma de Bernoulli et fournit ainsi la formule de la loi binomiale, avec les coefficients binomiaux. On obtient précisément $P(X=k)=\binom nk p^k(1-p)^{n-k}$.

**Étape 3 — Conclure.**
La combinatoire fournit bien la formule de la loi binomiale $\mathcal B(n;p)$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : la combinatoire fournit la formule de la loi binomiale $\mathcal B(n;p)$.`,
    r`**Étape 1 — Écrire la formule de la réunion.**
Pour deux événements $A$ et $B$, on a $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Étape 2 — Remplacer par les données.**
On obtient $P(A\cup B)=0{,}4+0{,}5-0{,}2=0{,}7$. On retire l'intersection pour ne pas compter deux fois les issues favorables à la fois à $A$ et à $B$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}7$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}7}$.`,
    r`**Étape 1 — Partitionner l'ensemble.**
Pour toute partie $A$ d'un ensemble fini $E$, les ensembles $A$ et son complémentaire $\overline A$ sont disjoints et leur réunion vaut $E$.

**Étape 2 — Appliquer le principe additif.**
On obtient donc $\operatorname{Card}(A\cup\overline A)=\operatorname{Card}(A)+\operatorname{Card}(\overline A)$. Comme $A\cup\overline A=E$, cela donne $\operatorname{Card}(A)+\operatorname{Card}(\overline A)=\operatorname{Card}(E)$.

**Étape 3 — Conclure.**
Cette relation correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{Card}(A)+\operatorname{Card}(\overline A)=\operatorname{Card}(E)$ ».`,
    r`**Étape 1 — Écrire la définition.**
Pour $P(B)>0$, la probabilité conditionnelle de $A$ sachant $B$ est $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$.

**Étape 2 — Remplacer par les données.**
On obtient $P(A\mid B)=\frac{0{,}1}{0{,}25}$. En calculant, $0{,}1\div0{,}25=0{,}4$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}4$. On peut vérifier que ce résultat est cohérent : $P(A\mid B)$ est compris entre $0$ et $1$, et $P(A\cap B)=0{,}1$ est bien inférieur à $P(B)=0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Rappeler la définition.**
Deux événements $A$ et $B$ sont indépendants si et seulement si $P(A\cap B)=P(A)P(B)$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition B. La proposition A caractérise des événements incompatibles, la proposition C est la formule de la réunion pour des événements disjoints et la proposition D est incorrecte pour des événements non nuls.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $P(A\cap B)=P(A)P(B)$ ».`,
    r`**Étape 1 — Rappeler la formule de la variance.**
Pour une variable aléatoire finie $X$, la variance est définie par $V(X)=E(X^2)-(E(X))^2$.

**Étape 2 — Vérifier la formule.**
Cette formule est équivalente à $V(X)=E\left((X-E(X))^2\right)$ : elle mesure la dispersion des valeurs de $X$ autour de son espérance. Elle est toujours positive ou nulle.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : la variance d'une variable aléatoire $X$ est bien égale à $E(X^2)-(E(X))^2$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : les ensembles finis et leur cardinal sont la base du dénombrement. B est vraie : la probabilité conditionnelle fait partie des prérequis de Première. C est vraie : l'espérance et la variance d'une variable aléatoire sont utilisées pour étudier la loi binomiale.

**Étape 2 — Réfuter D.**
D est fausse : la dérivation des fonctions composées relève de l'analyse et n'est pas un prérequis de ce chapitre de probabilités.

**Étape 3 — Conclure.**
Les prérequis A, B et C sont utiles, D ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la notion d'ensemble fini et de cardinal », la proposition B : « la probabilité conditionnelle $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$ pour $P(B)>0$ » et la proposition C : « l'espérance et la variance d'une variable aléatoire ».`,
    r`**Étape 1 — Lire la notation.**
Le coefficient binomial se note $\binom nk$ et se lit « $k$ parmi $n$ » : on choisit $k$ éléments dans un ensemble qui en contient $n$.

**Étape 2 — Identifier la proposition.**
La lecture correcte correspond à la proposition A. La proposition B inverse les rôles de $n$ et $k$, la proposition C évoque un quotient et la proposition D une puissance.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $k$ parmi $n$ ».`,
    r`**Étape 1 — Écrire la formule de l'espérance.**
Pour une variable aléatoire discrète $X$, on a $E(X)=\sum_i x_iP(X=x_i)$.

**Étape 2 — Appliquer aux valeurs données.**
Ici $X$ prend les valeurs $1$ et $2$, donc $E(X)=1\times0{,}3+2\times0{,}7=0{,}3+1{,}4=1{,}7$.

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}7$. On peut vérifier que l'espérance est bien comprise entre les valeurs extrêmes $1$ et $2$ de la variable aléatoire $X$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}7}$.`,
    r`**Étape 1 — Distinguer les trois blocs.**
La loi binomiale modélise les expériences répétées, la combinatoire compte les issues et les intervalles permettent de prendre une décision ou d'estimer un paramètre.

**Étape 2 — Identifier l'outil de décision.**
Pour décider ou estimer à partir d'un échantillon de taille $n$, on utilise un intervalle de fluctuation ou un intervalle de confiance, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « un intervalle de fluctuation ou de confiance ».`,
    r`**Étape 1 — Rappeler la différence entre les deux intervalles.**
Un intervalle de fluctuation s'utilise lorsque la proportion $p$ est supposée connue : on compare une fréquence observée à cette valeur de référence.

**Étape 2 — Appliquer au cas de l'intervalle de fluctuation.**
Dans un intervalle de fluctuation, la proportion $p$ est donc donnée par l'énoncé ou par l'hypothèse testée. Elle est supposée connue avant l'observation de l'échantillon.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : dans un intervalle de fluctuation, la proportion $p$ est supposée connue.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : la combinatoire fournit les coefficients binomiaux qui apparaissent dans la formule de la loi binomiale. B est vraie : la loi binomiale modélise notamment les sondages et les contrôles qualité.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la fréquence $F_n=X_n/n$ permet de passer d'une proportion $p$ supposée connue à une estimation de $p$. D est fausse : un intervalle de confiance s'utilise justement lorsque $p$ est inconnue, pas connue avec certitude.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la combinatoire fournit la formule de la loi binomiale », la proposition B : « la loi binomiale fournit un modèle pour les sondages et les contrôles qualité » et la proposition C : « l'étude de $F_n=X_n/n$ permet de passer d'une proportion supposée connue à une proportion à estimer ».`,
    r`**Étape 1 — Écrire la définition de la fréquence.**
La fréquence observée est $F_n=\frac{X_n}{n}$, où $X_n$ est le nombre de succès et $n$ la taille de l'échantillon.

**Étape 2 — Remplacer par les données.**
Ici $X_n=36$ et $n=200$, donc $F_n=\frac{36}{200}$. En simplifiant, $F_n=0{,}18$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}18$. On peut vérifier que $\frac{36}{200}=\frac{18}{100}$, ce qui donne bien la fréquence décimale $0{,}18$, comprise entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}18}$.`,
    r`**Étape 1 — Rappeler l'effet d'une transformation affine sur la variance.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. L'ajout de $b$ ne change pas la dispersion et la multiplication par $a$ multiplie la variance par $a^2$.

**Étape 2 — Appliquer aux données.**
Ici $a=2$, $b=1$ et $V(X)=3$, donc $V(2X+1)=2^2\times V(X)=4\times3=12$.

**Étape 3 — Conclure.**
La valeur cherchée est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Rappeler les hypothèses du schéma de Bernoulli.**
On répète $n$ épreuves identiques et indépendantes, chacune n'ayant que deux issues : le succès de probabilité $p$ et l'échec de probabilité $1-p$.

**Étape 2 — Identifier la proposition.**
Si $X$ compte le nombre de succès, ces hypothèses permettent d'affirmer que $X$ suit la loi binomiale $\mathcal B(n;p)$. Il faut donc les énoncer avant d'écrire cette conclusion, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « les hypothèses du schéma de Bernoulli : épreuves identiques et indépendantes à deux issues ».`,
    r`**Étape 1 — Rappeler la différence entre les deux intervalles.**
L'intervalle de fluctuation concerne une proportion $p$ supposée connue, tandis que l'intervalle de confiance permet d'estimer une proportion $p$ inconnue à partir d'un échantillon.

**Étape 2 — Appliquer au cas de l'intervalle de confiance.**
Dans un intervalle de confiance, la proportion $p$ n'est pas connue : c'est précisément ce que l'on cherche à estimer à l'aide de la fréquence observée.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : un intervalle de confiance concerne une proportion $p$ inconnue.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : l'intervalle de fluctuation se construit sous une hypothèse de proportion $p$ connue. B est vraie : l'intervalle de confiance sert à estimer une proportion $p$ inconnue.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : on énonce l'hypothèse, on calcule l'intervalle, puis on compare et on conclut avec prudence. D est fausse : c'est l'intervalle de confiance qui permet d'estimer une proportion inconnue, pas l'intervalle de fluctuation.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'intervalle de fluctuation concerne une proportion $p$ supposée connue », la proposition B : « l'intervalle de confiance concerne une proportion $p$ inconnue que l'on estime » et la proposition C : « une décision statistique se rédige en trois temps : hypothèse, calcul de l'intervalle, comparaison et conclusion prudente ».`,
    r`**Étape 1 — Utiliser l'indépendance.**
Si $A$ et $B$ sont indépendants, alors $P(A\cap B)=P(A)\times P(B)$.

**Étape 2 — Remplacer par les données.**
On obtient $P(A\cap B)=0{,}3\times0{,}5=0{,}15$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}15$. On peut vérifier que $P(A\cap B)=0{,}15$ est bien inférieur ou égal à $P(A)=0{,}3$ et à $P(B)=0{,}5$, comme attendu pour une intersection.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}15}$.`,
  ],
  "tle-probabilites-p1-s0": [
    r`**Étape 1 — Utiliser le principe additif.**
Comme $A$ et $B$ sont disjoints, on a $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Remplacer par les données.**
On obtient $\operatorname{Card}(A\cup B)=12+7=19$. La condition de disjointure garantit qu'aucun élément n'est compté deux fois.

**Étape 3 — Conclure.**
Le cardinal de la réunion vaut $19$.

> **Conclusion.** La valeur cherchée est $\boxed{19}$.`,
    r`**Étape 1 — Énoncer le principe additif.**
Si $A$ et $B$ sont deux ensembles finis disjoints, c'est-à-dire $A\cap B=\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition B. La proposition A donne un produit, la proposition C une différence et la proposition D un quotient, qui ne correspondent pas à une réunion d'ensembles disjoints.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$ ».`,
    r`**Étape 1 — Prendre un contre-exemple.**
Si $A$ et $B$ ne sont pas disjoints, leurs éléments communs sont comptés deux fois dans la somme $\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Corriger la somme.**
La formule correcte est $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)$. Par exemple, avec $A=\{1;2\}$ et $B=\{2;3\}$, on a $\operatorname{Card}(A\cup B)=3$ alors que $\operatorname{Card}(A)+\operatorname{Card}(B)=4$.

**Étape 3 — Conclure.**
L'égalité proposée n'est pas toujours vraie, la réponse est négative.

> **Conclusion.** La réponse est « non » : si $A$ et $B$ ne sont pas disjoints, on ne peut pas appliquer directement le principe additif.`,
    r`**Étape 1 — Reconnaître des ensembles disjoints.**
Les élèves qui font de l'anglais et ceux qui font de l'allemand forment deux ensembles disjoints, puisqu'aucun élève ne fait les deux langues.

**Étape 2 — Appliquer le principe additif.**
Le nombre d'élèves qui font au moins une langue est donc $14+8=22$. On peut vérifier que $22\le25$, ce qui est cohérent avec l'effectif total du groupe.

**Étape 3 — Conclure.**
La valeur cherchée est $22$.

> **Conclusion.** La valeur cherchée est $\boxed{22}$.`,
    r`**Étape 1 — Identifier les ensembles.**
Les $4$ couleurs forment des ensembles de cartes deux à deux disjoints, chacun de cardinal $8$.

**Étape 2 — Additionner les cardinaux.**
D'après le principe additif généralisé, le nombre total de cartes est $8+8+8+8$. On obtient $8\times4=32$.

**Étape 3 — Conclure.**
Le jeu contient $32$ cartes, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $32$ ».`,
    r`**Étape 1 — Identifier les cas disjoints.**
Le tirage donne soit une boule rouge, soit une boule bleue, soit une boule verte. Ces trois cas sont deux à deux disjoints.

**Étape 2 — Additionner les nombres d'issues.**
Le nombre d'issues possibles est donc $5+3+4=12$. On peut vérifier que chaque boule est comptée une seule fois dans cette somme.

**Étape 3 — Conclure.**
La valeur cherchée est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Identifier deux cas disjoints.**
Un mot de passe est soit numérique, soit alphabétique : ces deux catégories sont disjointes. On applique donc le principe additif.

**Étape 2 — Additionner les nombres de codes.**
Le nombre total de mots de passe est $10^4+26^4$, ce qui correspond à la proposition A. La proposition B donnerait un produit, la proposition C un calcul différent et la proposition D une différence.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $10^4+26^4$ ».`,
    r`**Étape 1 — Définir une partition.**
Une partition d'un ensemble $E$ est un ensemble de parties non vides de $E$, deux à deux disjointes, dont la réunion est $E$.

**Étape 2 — Vérifier la disjointure.**
Par définition, les éléments d'une partition sont deux à deux disjoints : leur intersection est vide deux à deux. On peut alors additionner leurs cardinaux pour obtenir $\operatorname{Card}(E)$.

**Étape 3 — Conclure.**
Les cas d'une partition sont bien deux à deux disjoints, la réponse est positive.

> **Conclusion.** La réponse est « oui » : les cas d'une partition sont deux à deux disjoints.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : le principe additif s'applique lorsque les cas sont deux à deux disjoints. B est vraie : on additionne les cardinaux d'ensembles deux à deux disjoints pour obtenir le cardinal de leur réunion.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : choisir une seule lettre parmi $5$ voyelles et $20$ consonnes donne $5+20=25$ choix, car les deux ensembles sont disjoints. D est fausse : choisir une entrée puis un plat relève du principe multiplicatif, avec $2\times3=6$ menus.

**Étape 3 — Conclure.**
Les situations A, B et C relèvent du principe additif, D non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « compter les issues d'une expérience qui se partage en cas deux à deux disjoints », la proposition B : « additionner les cardinaux d'ensembles deux à deux disjoints » et la proposition C : « choisir une seule lettre parmi $5$ voyelles et $20$ consonnes ».`,
    r`**Étape 1 — Vérifier la disjointure.**
Chaque élève pratique au plus un sport, donc les ensembles d'élèves pratiquant le football, le basketball et la natation sont deux à deux disjoints.

**Étape 2 — Additionner les effectifs.**
Le nombre d'élèves pratiquant au moins un de ces sports est $18+7+5=30$. On peut vérifier que ce total est égal à l'effectif de la classe, ce qui est cohérent.

**Étape 3 — Conclure.**
La valeur cherchée est $30$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $30$ ».`,
    r`**Étape 1 — Compter les codes dans chaque cas.**
Un nombre de deux chiffres commençant par $1$ s'écrit $1d$ avec $d$ un chiffre de $0$ à $9$ : il y en a $10$. De même, il y a $10$ nombres commençant par $2$.

**Étape 2 — Appliquer le principe additif.**
Les deux cas sont disjoints, car un nombre ne peut pas commencer à la fois par $1$ et par $2$. Le nombre total de codes est donc $10+10=20$.

**Étape 3 — Conclure.**
La valeur cherchée est $20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier la disjointure.**
Le lecteur choisit un seul ouvrage : les romans policiers, les romans de science-fiction et les bandes dessinées forment trois catégories deux à deux disjointes.

**Étape 2 — Additionner les nombres d'ouvrages.**
Le nombre de choix possibles est $12+8+5=25$. On peut vérifier que ce total est bien supérieur à chacune des catégories prises séparément.

**Étape 3 — Conclure.**
La valeur cherchée est $25$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $25$ ».`,
    r`**Étape 1 — Rappeler le principe additif.**
Si $A$ et $B$ sont deux ensembles finis disjoints, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Appliquer aux cas disjoints.**
Pour compter les issues de deux cas disjoints, on additionne donc leurs cardinaux. Par exemple, si un cas offre $4$ issues et l'autre $6$ issues, le total est $4+6=10$.

**Étape 3 — Conclure.**
On additionne bien les cardinaux, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour compter les issues de deux cas disjoints, on additionne leurs cardinaux.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le principe additif pour deux ensembles disjoints. B est vraie : c'est la formule générale de la réunion, valable que les ensembles soient disjoints ou non.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : le principe additif se généralise à une réunion finie d'ensembles deux à deux disjoints. D est fausse : si $A$ et $B$ ne sont pas disjoints, il faut retirer $\operatorname{Card}(A\cap B)$ pour corriger le double comptage.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $A\cap B=\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$ », la proposition B : « si $A$ et $B$ ne sont pas disjoints, $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)$ » et la proposition C : « si $A_1,\dots,A_m$ sont deux à deux disjoints, $\operatorname{Card}(A_1\cup\cdots\cup A_m)=\sum_{i=1}^m\operatorname{Card}(A_i)$ ».`,
    r`**Étape 1 — Calculer l'effectif des deux premiers niveaux.**
Les élèves de seconde et de première forment deux ensembles disjoints. Leur effectif total est $180+150=330$.

**Étape 2 — Utiliser le complémentaire.**
Le lycée compte $450$ élèves en tout, donc le nombre d'élèves de terminale est $450-330$. On obtient $120$.

**Étape 3 — Vérifier et conclure.**
On vérifie que $180+150+120=450$. La valeur cherchée est $120$.

> **Conclusion.** La valeur cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Additionner les inscrits aux activités.**
Les trois activités sont disjointes puisque aucun adhérent n'est inscrit à plusieurs activités. Le nombre d'adhérents pratiquant au moins une activité est donc $18+12+9=39$.

**Étape 2 — Ajouter ceux qui ne pratiquent aucune activité.**
Les $7$ adhérents qui ne pratiquent aucune activité forment un cas disjoint du précédent. Le nombre total d'adhérents est donc $39+7=46$.

**Étape 3 — Conclure.**
La valeur cherchée est $46$.

> **Conclusion.** La valeur cherchée est $\boxed{46}$.`,
    r`**Étape 1 — Compter les cœurs et les as.**
Dans un jeu de $52$ cartes, il y a $13$ cœurs et $4$ as. La somme $13+4=17$ compte deux fois l'as de cœur.

**Étape 2 — Retirer l'intersection.**
L'intersection est formée de l'as de cœur, de cardinal $1$. Le nombre de cartes qui sont un cœur ou un as est donc $13+4-1=16$.

**Étape 3 — Conclure.**
La valeur cherchée est $16$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Rappeler la condition du principe additif.**
Le principe additif s'applique à des ensembles disjoints, c'est-à-dire dont l'intersection est vide.

**Étape 2 — Examiner le cas d'une intersection non vide.**
Si $A$ et $B$ ont un élément en commun, la somme $\operatorname{Card}(A)+\operatorname{Card}(B)$ compte cet élément deux fois. Il faut donc retirer $\operatorname{Card}(A\cap B)$ pour obtenir $\operatorname{Card}(A\cup B)$.

**Étape 3 — Conclure.**
On ne peut pas appliquer directement le principe additif, la réponse est négative.

> **Conclusion.** La réponse est « non » : le principe additif ne s'applique pas directement à deux ensembles qui ont un élément en commun.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le principe additif pour deux ensembles disjoints. B est vraie : dans un jeu de $32$ cartes, il y a $4$ rois et $8$ trèfles, et le roi de trèfle est compté deux fois, donc $4+8-1=11$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la formule générale de la réunion retire l'intersection pour corriger le double comptage. D est fausse : si les ensembles ne sont pas disjoints, le principe additif direct donne un total trop grand.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $A\cap B=\varnothing$, alors $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$ », la proposition B : « dans un jeu de $32$ cartes, le nombre de cartes qui sont un roi ou un trèfle vaut $4+8-1=11$ » et la proposition C : « si $A$ et $B$ ont un élément en commun, il faut retirer $\operatorname{Card}(A\cap B)$ pour obtenir $\operatorname{Card}(A\cup B)$ ».`,
    r`**Étape 1 — Utiliser la formule de la réunion.**
Pour deux ensembles finis $A$ et $B$, on a $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)-\operatorname{Card}(A\cap B)$.

**Étape 2 — Remplacer par les données.**
Ici $\operatorname{Card}(A)=20$, $\operatorname{Card}(B)=15$ et $\operatorname{Card}(A\cap B)=8$. On obtient donc $20+15-8=27$.

**Étape 3 — Conclure.**
La valeur cherchée est $27$. On vérifie que $27\le36$, ce qui est cohérent avec l'effectif de la classe.

> **Conclusion.** La valeur cherchée est $\boxed{27}$.`,
  ],
  "tle-probabilites-p1-s1": [
    r`**Étape 1 — Identifier les deux étapes.**
Un menu se compose en choisissant d'abord une entrée parmi $3$, puis un plat parmi $4$.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de menus est donc $3\times4=12$. On peut vérifier que pour chacune des $3$ entrées, il y a $4$ plats possibles, soit $4+4+4=12$.

**Étape 3 — Conclure.**
La valeur cherchée est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Énoncer le principe multiplicatif.**
Si $A$ et $B$ sont deux ensembles finis, alors $\operatorname{Card}(A\times B)=\operatorname{Card}(A)\times\operatorname{Card}(B)$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition B. La proposition A donne le cardinal d'une réunion disjointe, la proposition C une différence et la proposition D une puissance qui n'a pas de sens général ici.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{Card}(A)\times\operatorname{Card}(B)$ ».`,
    r`**Étape 1 — Décrire la formation d'un couple.**
Un élément de $A\times B$ est un couple $(a;b)$ où $a\in A$ et $b\in B$. On choisit donc d'abord la première coordonnée $a$, puis la seconde coordonnée $b$.

**Étape 2 — Relier au principe multiplicatif.**
Pour chaque choix de $a$, il y a $\operatorname{Card}(B)$ choix possibles pour $b$. On obtient ainsi $\operatorname{Card}(A)$ paquets disjoints de $\operatorname{Card}(B)$ couples.

**Étape 3 — Conclure.**
On choisit bien $a$ puis $b$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour former un couple $(a;b)\in A\times B$, on choisit d'abord $a$ puis $b$.`,
    r`**Étape 1 — Compter les choix de chaque étape.**
Pour les $2$ lettres, il y a $26$ choix à chaque position, soit $26^2$ possibilités. Pour les $3$ chiffres, il y a $10$ choix à chaque position, soit $10^3$ possibilités.

**Étape 2 — Multiplier les nombres de choix.**
Le nombre total de codes est $26^2\times10^3$. On obtient $676\times1000=676000$.

**Étape 3 — Conclure.**
La valeur cherchée est $676000$.

> **Conclusion.** La valeur cherchée est $\boxed{676000}$.`,
    r`**Étape 1 — Identifier les trois étapes.**
L'expérience comporte trois étapes avec respectivement $5$, $4$ et $2$ possibilités.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre d'issues est le produit $5\times4\times2$. On calcule $5\times4=20$, puis $20\times2=40$.

**Étape 3 — Conclure.**
La valeur cherchée est $40$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $40$ ».`,
    r`**Étape 1 — Compter les choix successifs.**
On choisit d'abord une bille rouge parmi $4$, puis une bille bleue parmi $5$. La remise autorise tous les couples de choix.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de tirages ordonnés possibles est donc $4\times5=20$. On peut vérifier que chacun des $4$ choix de bille rouge se combine avec chacun des $5$ choix de bille bleue.

**Étape 3 — Conclure.**
La valeur cherchée est $20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Compter les choix des lettres et des chiffres.**
Pour les $2$ lettres, il y a $26$ choix à chaque position, soit $26^2$ possibilités. Pour les $3$ chiffres, il y a $10$ choix à chaque position, soit $10^3$ possibilités.

**Étape 2 — Multiplier les nombres de choix.**
Le nombre de plaques est donc $26^2\times10^3$, ce qui correspond à la proposition C. La proposition B additionne les nombres de possibilités au lieu de les multiplier.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $26^2\times10^3$ ».`,
    r`**Étape 1 — Rappeler le principe multiplicatif.**
Si une expérience se déroule en $k$ étapes avec $n_i$ possibilités à l'étape $i$, et si les choix à chaque étape sont indépendants des précédents, alors le nombre d'issues est $n_1\times n_2\times\cdots\times n_k$.

**Étape 2 — Répondre à la question.**
Le nombre total d'issues s'obtient donc en multipliant les nombres de possibilités de chaque étape, et non en les additionnant.

**Étape 3 — Conclure.**
On multiplie bien les $n_i$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : avec $k$ étapes et $n_i$ possibilités à l'étape $i$, on multiplie les $n_i$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est vraie : un menu entrée et plat se choisit en deux étapes, donc $3\times4=12$ menus. B est vraie : le code se forme en $5$ étapes, soit $26^2\times10^3$ codes. D est vraie : un couple $(a;b)$ se choisit en deux étapes, donc $\operatorname{Card}(A\times B)=\operatorname{Card}(A)\operatorname{Card}(B)$.

**Étape 2 — Réfuter C.**
C est fausse : choisir une seule boisson parmi $5$ jus et $3$ sodas conduit à $5+3=8$ choix, ce qui relève du principe additif et non du principe multiplicatif.

**Étape 3 — Conclure.**
Les situations A, B et D relèvent du principe multiplicatif, C non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « composer un menu avec une entrée parmi $3$ et un plat parmi $4$ », la proposition B : « choisir un code de $2$ lettres puis $3$ chiffres » et la proposition D : « former un couple $(a;b)$ avec $a\in A$ et $b\in B$ ».`,
    r`**Étape 1 — Identifier les étapes.**
Le client choisit un modèle parmi $3$, puis un coloris parmi $4$, puis une capacité parmi $2$.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de choix différents est $3\times4\times2$. On calcule $3\times4=12$, puis $12\times2=24$.

**Étape 3 — Conclure.**
La valeur cherchée est $24$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $24$ ».`,
    r`**Étape 1 — Compter les choix de chaque étape.**
La place comporte une lettre parmi $A$, $B$, $C$, soit $3$ choix, puis un numéro de $1$ à $12$, soit $12$ choix.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de places différentes est donc $3\times12=36$. On peut vérifier que pour chacune des $3$ lettres, il existe $12$ numéros possibles.

**Étape 3 — Conclure.**
La valeur cherchée est $36$.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
    r`**Étape 1 — Compter les branches à chaque niveau.**
L'arbre a $3$ branches au premier niveau, $4$ au deuxième et $2$ au troisième.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de chemins complets est le produit $3\times4\times2$. On obtient $3\times4=12$, puis $12\times2=24$.

**Étape 3 — Conclure.**
La valeur cherchée est $24$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $24$ ».`,
    r`**Étape 1 — Rappeler le principe multiplicatif.**
Lorsque les choix à chaque étape sont indépendants des choix précédents, le nombre d'issues d'une expérience en $k$ étapes est le produit $n_1\times n_2\times\cdots\times n_k$ des nombres de possibilités de chaque étape.

**Étape 2 — Appliquer au cas considéré.**
Le principe multiplicatif s'applique donc bien pour $k$ étapes, par récurrence sur le nombre d'étapes : on multiplie successivement les possibilités de chaque étape.

**Étape 3 — Conclure.**
Le principe multiplicatif s'applique bien, la réponse est positive.

> **Conclusion.** La réponse est « oui » : lorsque les choix sont indépendants, le principe multiplicatif s'applique pour $k$ étapes.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la définition du cardinal d'un produit cartésien. B est vraie : c'est la généralisation du principe multiplicatif à $k$ étapes, avec $n_1\times\cdots\times n_k$ issues.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $3$ entrées et $4$ plats, il y a $3\times4=12$ menus. D est fausse : $7$ est la somme $3+4$, qui relèverait du principe additif et ne correspond pas à un menu complet.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\operatorname{Card}(A\times B)=\operatorname{Card}(A)\times\operatorname{Card}(B)$ », la proposition B : « si une expérience a $k$ étapes avec $n_i$ possibilités à l'étape $i$, alors elle a $n_1\times\cdots\times n_k$ issues » et la proposition C : « pour un menu entrée et plat avec $3$ entrées et $4$ plats, il y a $12$ menus ».`,
    r`**Étape 1 — Compter les choix des chiffres et des lettres.**
Pour les $2$ chiffres, il y a $10$ choix à chaque position, soit $10^2$ possibilités. Pour les $2$ lettres, il y a $26$ choix à chaque position, soit $26^2$ possibilités.

**Étape 2 — Multiplier les nombres de choix.**
Le nombre total de codes est $10^2\times26^2$. On obtient $100\times676=67600$.

**Étape 3 — Conclure.**
La valeur cherchée est $67600$.

> **Conclusion.** La valeur cherchée est $\boxed{67600}$.`,
    r`**Étape 1 — Identifier les trois questions.**
Le questionnaire comporte $3$ questions avec respectivement $4$, $5$ et $3$ réponses possibles.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de grilles différentes est $4\times5\times3$. On calcule $4\times5=20$, puis $20\times3=60$.

**Étape 3 — Conclure.**
La valeur cherchée est $60$. On peut vérifier que ce total est cohérent avec les choix de la première question : pour chacune des $4$ réponses, il y a $5\times3=15$ façons de compléter la grille, soit $4\times15=60$.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Identifier les trois étapes.**
Le code se forme en choisissant successivement le premier chiffre parmi $9$, le deuxième parmi $9$ et le troisième parmi $8$.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de codes est $9\times9\times8$. On calcule $9\times9=81$, puis $81\times8=648$.

**Étape 3 — Conclure.**
La valeur cherchée est $648$, ce qui correspond à la proposition A. On peut vérifier que $9\times9\times8=81\times8=648$, et que ce nombre est bien inférieur à $10^3=1000$.

> **Conclusion.** La bonne réponse est la proposition A : « $648$ ».`,
    r`**Étape 1 — Identifier les trois étapes.**
L'expérience comporte trois étapes avec $n_1=2$, $n_2=3$ et $n_3=4$ possibilités.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre d'issues est $n_1\times n_2\times n_3=2\times3\times4$. On obtient $2\times3=6$, puis $6\times4=24$.

**Étape 3 — Conclure.**
Le nombre d'issues vaut bien $24$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : avec $n_1=2$, $n_2=3$ et $n_3=4$, le nombre d'issues est égal à $24$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : un code de $4$ chiffres parmi $10$ admet $10^4$ possibilités. B est vraie : une plaque de $2$ lettres puis $3$ chiffres admet $26^2\times10^3$ possibilités. C est vraie : un menu avec $3$ entrées et $4$ plats admet $3\times4=12$ possibilités.

**Étape 2 — Réfuter D.**
D est fausse : une expérience en $2$ étapes avec $5$ puis $4$ possibilités admet $5\times4=20$ issues, et non $9$, qui serait la somme $5+4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « un code de $4$ chiffres parmi $10$ admet $10^4$ possibilités », la proposition B : « une plaque de $2$ lettres puis $3$ chiffres admet $26^2\times10^3$ possibilités » et la proposition C : « un menu avec $3$ entrées et $4$ plats admet $12$ possibilités ».`,
    r`**Étape 1 — Identifier les trois étapes.**
Le revendeur choisit un modèle parmi $2$, puis une taille parmi $3$, puis une couleur parmi $4$.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de vélos différents est $2\times3\times4$. On calcule $2\times3=6$, puis $6\times4=24$.

**Étape 3 — Conclure.**
La valeur cherchée est $24$. On peut vérifier que ce total correspond aussi à $4$ couleurs pour chacun des $2\times3=6$ couples modèle-taille.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
  ],
  "tle-probabilites-p1-s2": [
    r`**Étape 1 — Identifier le nombre d'éléments et la longueur.**
On forme des mots de $k=3$ lettres choisies dans un ensemble de $n=4$ lettres, avec répétitions autorisées : ce sont des $3$-listes.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de mots est $n^k=4^3$. On calcule $4^3=4\times4\times4=64$. On peut vérifier que chaque position offre $4$ choix, indépendamment des autres, ce qui conduit bien à $64$ listes.

**Étape 3 — Conclure.**
La valeur cherchée est $64$.

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
    r`**Étape 1 — Rappeler la formule.**
Une $k$-liste d'un ensemble à $n$ éléments est une liste ordonnée de $k$ éléments, répétitions autorisées. Pour chaque emplacement, il y a $n$ choix.

**Étape 2 — Identifier la proposition.**
Le principe multiplicatif donne donc $n\times n\times\cdots\times n=n^k$ listes. Cette formule correspond à la proposition B. La proposition C inverse la base et l'exposant, la proposition A additionne et la proposition D utilise la factorielle.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $n^k$ ».`,
    r`**Étape 1 — Rappeler la définition d'une $k$-liste.**
Une $k$-liste d'un ensemble $E$ à $n$ éléments est une liste ordonnée $(x_1;x_2;\dots;x_k)$ d'éléments de $E$, où les répétitions sont autorisées.

**Étape 2 — Justifier l'autorisation des répétitions.**
Chaque élément $x_i$ peut être choisi librement parmi les $n$ éléments de $E$, sans interdiction liée aux choix précédents. On peut donc avoir $x_1=x_2$, par exemple.

**Étape 3 — Conclure.**
Les répétitions sont bien autorisées, la réponse est positive.

> **Conclusion.** La réponse est « oui » : dans une $k$-liste d'un ensemble à $n$ éléments, les répétitions sont autorisées.`,
    r`**Étape 1 — Identifier le nombre de listes.**
Un code de $4$ chiffres est une $4$-liste de l'ensemble des $10$ chiffres de $0$ à $9$.

**Étape 2 — Appliquer la formule.**
Le nombre de codes est donc $n^k=10^4$. On obtient $10^4=10\times10\times10\times10=10000$. On peut vérifier que chaque chiffre peut être choisi indépendamment des autres, la répétition étant autorisée.

**Étape 3 — Conclure.**
La valeur cherchée est $10000$.

> **Conclusion.** La valeur cherchée est $\boxed{10000}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On forme des mots de $k=2$ lettres parmi $n=3$ lettres, avec répétitions autorisées : il s'agit de $2$-listes d'un ensemble à $3$ éléments.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de mots est $3^2=9$. On peut vérifier que l'on a $AA,AB,AC,BA,BB,BC,CA,CB,CC$.

**Étape 3 — Conclure.**
La valeur cherchée est $9$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Chaque grille est une $5$-liste de l'ensemble des $3$ réponses possibles : $k=5$ et $n=3$.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de grilles est $3^5$. On calcule $3^2=9$, $3^3=27$, puis $3^5=243$. On peut vérifier que $3^5=3^3\times3^2=27\times9=243$, chaque question offrant $3$ réponses possibles.

**Étape 3 — Conclure.**
La valeur cherchée est $243$.

> **Conclusion.** La valeur cherchée est $\boxed{243}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Un code de $3$ chiffres est une $3$-liste de l'ensemble des $10$ chiffres : $k=3$ et $n=10$.

**Étape 2 — Appliquer la formule.**
Le nombre de codes est $10^3$, ce qui correspond à la proposition B. La proposition D donnerait des chiffres distincts, donc des arrangements, et non des $k$-listes avec répétitions.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $10^3$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Une $k$-liste est une liste ordonnée $(x_1;x_2;\dots;x_k)$ d'éléments d'un ensemble à $n$ éléments.

**Étape 2 — Comparer deux listes.**
Deux listes qui contiennent les mêmes éléments dans un ordre différent sont distinctes. Par exemple, $(A;B)$ et $(B;A)$ sont deux $2$-listes différentes.

**Étape 3 — Conclure.**
Le nombre de $k$-listes dépend bien de l'ordre des éléments, la réponse est positive.

> **Conclusion.** La réponse est « oui » : le nombre de $k$-listes d'un ensemble à $n$ éléments dépend de l'ordre des éléments.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est vraie : un code de $4$ chiffres est une $4$-liste de $10$ chiffres. B est vraie : un mot de $3$ lettres avec répétitions est une $3$-liste. D est vraie : un QCM de $5$ questions à $4$ choix est une $5$-liste de $4$ réponses possibles.

**Étape 2 — Réfuter C.**
C est fausse : choisir $2$ délégués distincts parmi $30$ élèves interdit les répétitions et tient compte de l'ordre des rôles ; ce n'est pas une $2$-liste avec répétition.

**Étape 3 — Conclure.**
Les situations A, B et D correspondent à des $k$-listes, C non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « former un code de $4$ chiffres », la proposition B : « former un mot de $3$ lettres avec répétitions autorisées » et la proposition D : « répondre à un QCM de $5$ questions avec $4$ choix par question ».`,
    r`**Étape 1 — Identifier les paramètres.**
On forme des mots de $k=4$ lettres parmi $n=2$ lettres, avec répétitions autorisées.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de mots est $2^4=16$. On peut vérifier que chaque position offre $2$ choix, soit $2\times2\times2\times2=16$.

**Étape 3 — Conclure.**
La valeur cherchée est $16$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $16$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Un code de $5$ chiffres est une $5$-liste de l'ensemble des $10$ chiffres : $k=5$ et $n=10$.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de codes est $10^5$. On obtient $10^5=100000$. On peut vérifier que ce nombre vaut $10$ fois le nombre de codes de $4$ chiffres, soit $10\times10000=100000$.

**Étape 3 — Conclure.**
La valeur cherchée est $100000$.

> **Conclusion.** La valeur cherchée est $\boxed{100000}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Un mot de passe de $3$ lettres est une $3$-liste de l'ensemble des $26$ lettres : $k=3$ et $n=26$.

**Étape 2 — Appliquer la formule.**
Le nombre de mots de passe est $26^3$, ce qui correspond à la proposition A. La proposition B correspond à des lettres distinctes, donc à des arrangements, et non à des $k$-listes avec répétitions.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $26^3$ ».`,
    r`**Étape 1 — Rappeler la formule.**
Le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$ : il y a $n$ choix pour chacun des $k$ emplacements.

**Étape 2 — Appliquer la formule.**
On élève donc bien $n$ à la puissance $k$, par le principe multiplicatif. Par exemple, pour $n=5$ et $k=2$, on obtient $5^2=25$ listes.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : pour compter les $k$-listes d'un ensemble à $n$ éléments, on élève $n$ à la puissance $k$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la formule générale des $k$-listes. B est vraie : un code de $4$ chiffres est une $4$-liste de $10$ chiffres, soit $10^4$ codes. C est vraie : un mot de $3$ lettres est une $3$-liste de $26$ lettres, soit $26^3$ mots.

**Étape 2 — Réfuter D.**
D est fausse : le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$ et non $k^n$. Par exemple, pour $n=3$ et $k=2$, on a $3^2=9$ listes et non $2^3=8$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$ », la proposition B : « le nombre de codes de $4$ chiffres parmi $10$ chiffres est $10^4$ » et la proposition C : « le nombre de mots de $3$ lettres parmi $26$ lettres est $26^3$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Un digicode de $6$ chiffres est une $6$-liste de l'ensemble des $10$ chiffres : $k=6$ et $n=10$.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de codes est $10^6$. On obtient $10^6=1000000$. On peut vérifier que ce nombre vaut $10$ fois le nombre de digicodes de $5$ chiffres, soit $10\times100000=1000000$.

**Étape 3 — Conclure.**
La valeur cherchée est $1000000$.

> **Conclusion.** La valeur cherchée est $\boxed{1000000}$.`,
    r`**Étape 1 — Compter les choix des lettres.**
Pour les $2$ lettres parmi $26$, avec répétitions autorisées, il y a $26^2$ possibilités.

**Étape 2 — Compter les choix des chiffres.**
Pour les $2$ chiffres parmi $10$, avec répétitions autorisées, il y a $10^2$ possibilités. Par le principe multiplicatif, le nombre total de mots de passe est $26^2\times10^2$.

**Étape 3 — Calculer et conclure.**
On obtient $676\times100=67600$. La valeur cherchée est $67600$. On peut vérifier que ce résultat est bien le produit du nombre de choix pour les lettres ($26^2=676$) et du nombre de choix pour les chiffres ($10^2=100$).

> **Conclusion.** La valeur cherchée est $\boxed{67600}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On forme des $4$-listes d'un ensemble à $3$ éléments : $k=4$ et $n=3$.

**Étape 2 — Appliquer la formule $n^k$.**
Le nombre de listes est $3^4$. On calcule $3^2=9$, puis $3^4=9\times9=81$. La valeur $64$ serait $4^3$ et non $3^4$.

**Étape 3 — Conclure.**
La valeur cherchée est $81$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $81$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Un ensemble à $4$ éléments et des listes de longueur $k=3$ : le nombre de $3$-listes est $n^k=4^3$.

**Étape 2 — Calculer.**
On obtient $4^3=4\times4\times4=64$. On peut vérifier que ce nombre est cohérent avec les $4$ choix possibles à chacune des $3$ positions.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un ensemble à $4$ éléments admet bien $4^3=64$ $3$-listes.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $3^4=81$ est le nombre de $4$-listes d'un ensemble à $3$ éléments. B est vraie : $10^4$ est le nombre de codes de $4$ chiffres parmi $10$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $26^2$ est le nombre de mots de $2$ lettres d'un alphabet de $26$ lettres. D est fausse : le nombre de $2$-listes d'un ensemble à $5$ éléments est $5^2=25$ et non $10$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3^4=81$ est le nombre de $4$-listes d'un ensemble à $3$ éléments », la proposition B : « $10^4$ est le nombre de codes de $4$ chiffres » et la proposition C : « $26^2$ est le nombre de mots de $2$ lettres d'un alphabet de $26$ lettres ».`,
    r`**Étape 1 — Compter les choix des chiffres.**
Pour les $3$ chiffres parmi $10$, avec répétitions autorisées, il y a $10^3$ possibilités.

**Étape 2 — Compter les choix de la lettre.**
Pour la lettre parmi $26$, il y a $26$ possibilités. Par le principe multiplicatif, le nombre total de codes est $10^3\times26$.

**Étape 3 — Calculer et conclure.**
On obtient $1000\times26=26000$. La valeur cherchée est $26000$.

> **Conclusion.** La valeur cherchée est $\boxed{26000}$.`,
  ],
  "tle-probabilites-p1-s3": [
    r`**Étape 1 — Identifier un arrangement.**
Former un podium de 2 personnes parmi 5, c'est choisir une liste ordonnée de 2 personnes distinctes : la première et la deuxième place ne peuvent pas être occupées par la même personne. Il s'agit donc d'un arrangement de 2 éléments parmi 5.

**Étape 2 — Appliquer la formule.**
On a $A_5^2=5\times4=20$, car il y a 5 choix pour la première place et 4 choix restants pour la seconde. On peut aussi écrire $A_5^2=\frac{5!}{3!}=20$.

**Étape 3 — Conclure.**
La valeur cherchée est 20.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Rappeler la définition d'un arrangement.**
Un arrangement de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts choisis parmi $n$.

**Étape 2 — Établir la formule.**
Il y a $n$ choix pour le premier élément, puis $n-1$ pour le second, et ainsi de suite jusqu'à $n-k+1$ choix pour le $k$-ième élément. Le principe multiplicatif donne donc $A_n^k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$. Cela correspond à la proposition B. La proposition A caractérise les $k$-listes avec répétitions, la proposition C les combinaisons et la proposition D est sans rapport.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{n!}{(n-k)!}$ ».`,
    r`**Étape 1 — Relire la définition.**
Un arrangement de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts choisis parmi $n$, avec $0\le k\le n$. L'ordre des éléments compte et un même élément ne peut pas apparaître deux fois.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=4$ et $k=2$, les arrangements sont les listes ordonnées de deux lettres distinctes parmi $A,B,C,D$ : il y en a $A_4^2=4\times3=12$. La liste $(A;B)$ est un arrangement, mais $(A;A)$ n'en est pas un car les éléments ne sont pas distincts. Le mot « liste ordonnée » est donc essentiel.

**Étape 3 — Conclure.**
La définition proposée est exacte, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un arrangement de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts.`,
    r`**Étape 1 — Identifier un arrangement.**
Un code de 4 chiffres distincts est une liste ordonnée de 4 chiffres choisis parmi les 10 chiffres de 0 à 9, sans répétition. C'est donc un arrangement de 4 éléments parmi 10.

**Étape 2 — Appliquer la formule.**
On a $A_{10}^4=10\times9\times8\times7$. On calcule $10\times9=90$, $90\times8=720$, puis $720\times7=5040$.

**Étape 3 — Conclure.**
La valeur cherchée est 5040. On peut vérifier que ce nombre est bien inférieur à $10^4=10000$, qui correspond aux codes avec répétitions autorisées.

> **Conclusion.** La valeur cherchée est $\boxed{5040}$.`,
    r`**Étape 1 — Reconnaître un arrangement.**
Le président et le vice-président sont deux personnes distinctes, et l'ordre des rôles compte : il s'agit d'un arrangement de 2 éléments parmi 6.

**Étape 2 — Calculer.**
On obtient $A_6^2=6\times5=30$. Ce résultat correspond à la proposition A. La proposition B vaut $15=\frac{6\times5}{2}$ et correspond à un comité de deux personnes sans rôle ; la proposition C vaut $6^2=36$ et autorise le même élève aux deux postes ; la proposition D ne correspond à aucun dénombrement correct.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $30$ ».`,
    r`**Étape 1 — Identifier un arrangement.**
Un mot de 2 lettres distinctes est une liste ordonnée de 2 lettres choisies parmi 8, sans répétition. Il s'agit d'un arrangement de 2 éléments parmi 8.

**Étape 2 — Appliquer la formule.**
Le nombre de mots est $A_8^2=8\times7=56$. On peut vérifier que l'on a 8 choix pour la première lettre, puis 7 choix pour la seconde, la lettre déjà utilisée étant interdite.

**Étape 3 — Conclure.**
La valeur cherchée est 56. On peut aussi écrire $A_8^2=\frac{8!}{6!}=56$.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Utiliser la formule des arrangements.**
Pour $n\ge1$ et $0\le k\le n$, on a $A_n^k=n(n-1)\cdots(n-k+1)$. Pour $n=7$ et $k=2$, cela donne $A_7^2=7\times6$.

**Étape 2 — Calculer et comparer.**
On obtient $A_7^2=42$, ce qui correspond à la proposition C. La proposition A vaut $14=7+7$, la proposition B vaut $21=\frac{7\times6}{2}=\binom72$ et correspond à une combinaison, la proposition D vaut $49=7^2$ et correspond à des $2$-listes avec répétitions autorisées.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $42$ ».`,
    r`**Étape 1 — Appliquer la formule aux cas extrêmes.**
Pour $0\le k\le n$, on a $A_n^k=\frac{n!}{(n-k)!}$. En prenant $k=0$, on obtient $A_n^0=\frac{n!}{n!}=1$.

**Étape 2 — Interpréter le résultat.**
Un arrangement de 0 élément est la liste vide : il n'y a qu'une seule liste vide, ce qui est cohérent avec $A_n^0=1$. La convention $0!=1$ permet d'ailleurs d'écrire aussi $A_n^n=\frac{n!}{0!}=n!$.

**Étape 3 — Conclure.**
L'égalité $A_n^0=1$ est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour tout $n\ge1$, on a $A_n^0=1$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la forme développée de la formule des arrangements, avec $n$ choix puis $n-1$, jusqu'à $n-k+1$. B est vraie : c'est la forme factorielle $A_n^k=\frac{n!}{(n-k)!}$. C est vraie : pour $k=n$, un arrangement est une permutation des $n$ éléments, donc $A_n^n=n!$.

**Étape 2 — Réfuter D.**
D est fausse : $\frac{n!}{k!(n-k)!}=\binom nk$ compte des combinaisons, où l'ordre ne compte pas. Or un arrangement tient compte de l'ordre.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_n^k=n(n-1)\cdots(n-k+1)$ », la proposition B : « $A_n^k=\frac{n!}{(n-k)!}$ » et la proposition C : « $A_n^n=n!$ ».`,
    r`**Étape 1 — Reconnaître un arrangement.**
Un podium désigne trois coureurs distincts avec un ordre précis : premier, deuxième et troisième. C'est un arrangement de 3 éléments parmi 6.

**Étape 2 — Calculer.**
On obtient $A_6^3=6\times5\times4$. On calcule $6\times5=30$, puis $30\times4=120$. Ce résultat correspond à la proposition D. La proposition A vaut $20=\binom63$ et oublie l'ordre, la proposition B vaut $6^3=216$ et autorise les répétitions.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $120$ ».`,
    r`**Étape 1 — Identifier un arrangement.**
Un code de 3 lettres distinctes est une liste ordonnée de 3 lettres choisies parmi 5, sans répétition. Il s'agit d'un arrangement de 3 éléments parmi 5.

**Étape 2 — Appliquer la formule.**
Le nombre de codes est $A_5^3=5\times4\times3$. On calcule $5\times4=20$, puis $20\times3=60$. On peut aussi écrire $A_5^3=\frac{5!}{2!}=\frac{120}{2}=60$.

**Étape 3 — Conclure.**
La valeur cherchée est 60.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Utiliser la formule des arrangements.**
Pour $n\ge1$ et $0\le k\le n$, on a $A_n^k=n(n-1)\cdots(n-k+1)$. Pour $n=9$ et $k=3$, cela donne $A_9^3=9\times8\times7$.

**Étape 2 — Calculer et comparer.**
On obtient $9\times8=72$, puis $72\times7=504$, ce qui correspond à la proposition C. La proposition A vaut $84=\binom93$ et correspond à une combinaison ; la proposition B vaut $9^3=729$ et autorise les répétitions ; la proposition D vaut $168=\frac{504}{3}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $504$ ».`,
    r`**Étape 1 — Rappeler la formule des arrangements.**
Pour $0\le k\le n$, le nombre d'arrangements de $k$ éléments parmi $n$ est $A_n^k=\frac{n!}{(n-k)!}$, car il y a $n$ choix pour le premier élément, puis $n-1$, et ainsi de suite.

**Étape 2 — Vérifier la cohérence.**
Cette formule donne bien $A_n^n=\frac{n!}{0!}=n!$ et $A_n^1=\frac{n!}{(n-1)!}=n$. L'écriture $\frac{n!}{(n-k)!}$ suppose $k\le n$ pour que $(n-k)!$ soit défini avec un entier positif ou nul.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $0\le k\le n$, on peut écrire $A_n^k=\frac{n!}{(n-k)!}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $A_{10}^3=10\times9\times8=720$. B est vraie : $A_5^5=5!=120$, car un arrangement de 5 éléments parmi 5 est une permutation.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $A_7^1=7$, car il y a 7 choix pour un unique élément. D est fausse : $A_8^3=8\times7\times6=336$ et non $512$, qui vaudrait $8^3$ et correspondrait à des $3$-listes avec répétitions.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_{10}^3=720$ », la proposition B : « $A_5^5=120$ » et la proposition C : « $A_7^1=7$ ».`,
    r`**Étape 1 — Identifier un arrangement.**
Un nombre à 2 chiffres distincts formé avec les chiffres de 1 à 9 est une liste ordonnée de 2 chiffres distincts choisis parmi 9. Il s'agit d'un arrangement de 2 éléments parmi 9.

**Étape 2 — Appliquer la formule.**
Le nombre de tels nombres est $A_9^2=9\times8=72$. On peut vérifier qu'il y a 9 choix pour le chiffre des dizaines, puis 8 choix pour le chiffre des unités, différent du premier.

**Étape 3 — Conclure.**
La valeur cherchée est 72.

> **Conclusion.** La valeur cherchée est $\boxed{72}$.`,
    r`**Étape 1 — Identifier un arrangement.**
Un mot de passe de 3 lettres distinctes est une liste ordonnée de 3 lettres choisies parmi 26, sans répétition. C'est un arrangement de 3 éléments parmi 26.

**Étape 2 — Appliquer la formule.**
Le nombre de mots de passe est $A_{26}^3=26\times25\times24$. On calcule $26\times25=650$, puis $650\times24=15600$.

**Étape 3 — Conclure.**
La valeur cherchée est 15600. On peut vérifier que ce nombre est bien inférieur à $26^3=17576$, qui correspond aux mots de passe où les répétitions sont autorisées.

> **Conclusion.** La valeur cherchée est $\boxed{15600}$.`,
    r`**Étape 1 — Reconnaître un quotient de factorielles.**
On a $\frac{7!}{4!}=7\times6\times5$, car les facteurs $4\times3\times2\times1$ se simplifient. On reconnaît $A_7^3$.

**Étape 2 — Calculer et comparer.**
On obtient $7\times6=42$, puis $42\times5=210$, ce qui correspond à la proposition A. La proposition B vaut $42=7\times6$, la proposition C vaut $840=7\times6\times5\times4$ et la proposition D vaut $6=3!$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $210$ ».`,
    r`**Étape 1 — Relire la définition.**
Un arrangement de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts choisis parmi $n$. Le mot « distincts » signifie qu'un élément ne peut pas être choisi deux fois.

**Étape 2 — Comparer avec une $k$-liste.**
Dans une $k$-liste, les répétitions sont autorisées et il y a $n^k$ listes. Dans un arrangement, les répétitions sont interdites et il y a $A_n^k=n(n-1)\cdots(n-k+1)$ listes. Par exemple, avec $n=3$ et $k=2$, il y a $3^2=9$ $2$-listes mais seulement $3\times2=6$ arrangements.

**Étape 3 — Conclure.**
Les répétitions sont bien interdites, la réponse est positive.

> **Conclusion.** La réponse est « oui » : dans un arrangement de $k$ éléments parmi $n$, les répétitions sont interdites.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule factorielle des arrangements. B est vraie : $A_n^k=A_n^{k-1}\times(n-k+1)$, car on forme d'abord un arrangement de $k-1$ éléments parmi $n$, puis on choisit le $k$-ième parmi les $n-(k-1)=n-k+1$ éléments restants.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : un podium de 3 personnes parmi 10 admet $A_{10}^3=10\times9\times8=720$ possibilités. D est fausse : on a $A_n^k=k!\times\binom nk$, et non $A_n^k=\binom nk$, car l'ordre compte dans un arrangement.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_n^k=\frac{n!}{(n-k)!}$ pour $0\le k\le n$ », la proposition B : « $A_n^k=A_n^{k-1}\times(n-k+1)$ pour $1\le k\le n$ » et la proposition C : « un podium de $3$ personnes parmi $10$ admet $720$ possibilités ».`,
    r`**Étape 1 — Identifier un arrangement.**
Classer 4 équipes parmi 7, c'est choisir une liste ordonnée de 4 équipes distinctes parmi 7, sans répétition. Il s'agit d'un arrangement de 4 éléments parmi 7.

**Étape 2 — Appliquer la formule.**
Le nombre de classements est $A_7^4=7\times6\times5\times4$. On calcule $7\times6=42$, $42\times5=210$, puis $210\times4=840$.

**Étape 3 — Conclure.**
La valeur cherchée est 840. On peut vérifier que $A_7^4=\frac{7!}{3!}=\frac{5040}{6}=840$.

> **Conclusion.** La valeur cherchée est $\boxed{840}$.`,
  ],
  "tle-probabilites-p1-s4": [
    r`**Étape 1 — Identifier une permutation.**
Aligner 4 personnes distinctes, c'est choisir un ordre pour la totalité des 4 personnes : il s'agit d'une permutation de 4 objets distincts.

**Étape 2 — Appliquer la formule.**
Le nombre de façons est $4!=4\times3\times2\times1$. On calcule $4\times3=12$, $12\times2=24$, puis $24\times1=24$.

**Étape 3 — Conclure.**
La valeur cherchée est 24. On peut vérifier que pour chacune des 4 personnes placée en premier, il y a $3!=6$ façons d'aligner les trois autres.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Rappeler la définition d'une permutation.**
Une permutation de $n$ objets distincts est un arrangement des $n$ objets : c'est une liste ordonnée qui utilise chaque objet exactement une fois.

**Étape 2 — Établir la formule.**
Il y a $n$ choix pour le premier objet, $n-1$ pour le deuxième, et ainsi de suite jusqu'à 1 choix pour le dernier. Le principe multiplicatif donne $n\times(n-1)\times\cdots\times1=n!$, ce qui correspond à la proposition B. La proposition A donne $n$, la proposition C $n^2$ et la proposition D $2n$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $n!$ ».`,
    r`**Étape 1 — Énoncer la convention.**
Par convention, on pose $0!=1$. Cette convention est indispensable pour que les formules générales restent valables lorsque $k=0$ ou $k=n$.

**Étape 2 — Vérifier l'utilité de la convention.**
Avec $0!=1$, la formule des combinaisons donne $\binom n0=\frac{n!}{0!\,n!}=1$ et $\binom nn=1$. De même, $A_n^n=\frac{n!}{0!}=n!$ reste vrai. Cette convention correspond aussi au fait qu'il n'y a qu'une seule façon d'ordonner un ensemble vide.

**Étape 3 — Conclure.**
La convention proposée est exacte, la réponse est positive.

> **Conclusion.** La réponse est « oui » : par convention, $0!=1$.`,
    r`**Étape 1 — Identifier une permutation.**
Ranger 5 livres distincts sur une étagère, c'est choisir l'ordre de tous les livres : il s'agit d'une permutation de 5 objets distincts.

**Étape 2 — Appliquer la formule.**
Le nombre de rangements est $5!=5\times4\times3\times2\times1$. On calcule $5\times4=20$, $20\times3=60$, $60\times2=120$, puis $120\times1=120$.

**Étape 3 — Conclure.**
La valeur cherchée est 120. On peut vérifier que ce nombre est cohérent avec le choix d'un arrangement de 5 éléments parmi 5 : $A_5^5=5!=120$.

> **Conclusion.** La valeur cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Développer la factorielle.**
Pour tout entier $n\ge1$, on a $n!=n\times(n-1)\times\cdots\times2\times1$. Pour $n=4$, cela donne $4!=4\times3\times2\times1$.

**Étape 2 — Calculer et comparer.**
On obtient $4\times3=12$, puis $12\times2=24$, ce qui correspond à la proposition A. La proposition B vaut $16=4^2$ et correspondrait à des listes avec répétitions, la proposition C vaut $12=4\times3$ et la proposition D vaut $8=2\times4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $24$ ».`,
    r`**Étape 1 — Identifier une permutation.**
Les trois personnes sont distinctes et passent toutes les trois : un ordre de passage est une permutation de 3 objets distincts.

**Étape 2 — Appliquer la formule.**
Le nombre d'ordres de passage est $3!=3\times2\times1=6$. On peut vérifier en listant les ordres : $ABC$, $ACB$, $BAC$, $BCA$, $CAB$ et $CBA$, soit bien 6 possibilités.

**Étape 3 — Conclure.**
La valeur cherchée est 6.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la formule des permutations.**
Une permutation de 6 objets distincts est un ordre utilisant les 6 objets : le nombre de permutations est $6!$.

**Étape 2 — Calculer et comparer.**
On a $6!=6\times5\times4\times3\times2\times1$. On calcule $6\times5=30$, $30\times4=120$, $120\times3=360$, $360\times2=720$, ce qui correspond à la proposition C. La proposition A vaut $36=6^2$, la proposition B vaut $120=5!$ et la proposition D vaut $1440=2\times6!$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $720$ ».`,
    r`**Étape 1 — Comparer arrangement et permutation.**
Un arrangement de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts choisis parmi $n$. Pour $k=n$, cette liste utilise tous les éléments de l'ensemble, chacun une seule fois.

**Étape 2 — Retrouver la formule.**
Pour $k=n$, la formule des arrangements donne $A_n^n=\frac{n!}{(n-n)!}=\frac{n!}{0!}=n!$, ce qui est précisément le nombre de permutations de $n$ éléments. Une permutation est donc bien un cas particulier d'arrangement.

**Étape 3 — Conclure.**
L'affirmation est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un arrangement des $n$ éléments parmi $n$ est une permutation de ces $n$ éléments.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $n!=n\times(n-1)\times\cdots\times1=n\times(n-1)!$ pour $n\ge1$. B est vraie : $0!=1$ est la convention de base des factorielles.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : une permutation de $n$ objets distincts se choisit en $n$ étapes, ce qui donne $n!$. D est fausse : le nombre de permutations de 5 objets distincts est $5!=120$ et non $100$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $n\ge1$, $n!=n\times(n-1)!$ », la proposition B : « $0!=1$ » et la proposition C : « le nombre de permutations de $n$ objets distincts est $n!$ ».`,
    r`**Étape 1 — Identifier une permutation.**
Classer 5 équipes distinctes, c'est choisir l'ordre de la première à la cinquième place : il s'agit d'une permutation de 5 objets distincts.

**Étape 2 — Calculer.**
Le nombre de classements est $5!=5\times4\times3\times2\times1=120$, ce qui correspond à la proposition D. La proposition A vaut $25=5^2$, la proposition B vaut $100$ et la proposition C vaut $60=\frac{5!}{2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $120$ ».`,
    r`**Étape 1 — Compter les arrangements des lettres.**
Le mot EXAMEN comporte 6 lettres : E, X, A, M, E, N. Si les deux E étaient distingués, il y aurait $6!$ arrangements.

**Étape 2 — Corriger le double comptage.**
Les deux E sont identiques : chaque mot obtenu est compté $2!$ fois si l'on étiquette les deux E. Le nombre d'anagrammes distincts est donc $\frac{6!}{2!}$. On obtient $\frac{720}{2}=360$.

**Étape 3 — Conclure.**
La valeur cherchée est 360. On peut vérifier que ce nombre est bien la moitié de $6!=720$.

> **Conclusion.** La valeur cherchée est $\boxed{360}$.`,
    r`**Étape 1 — Compter les lettres.**
Le mot ÉCOLE comporte 5 lettres : É, C, O, L, E. La lettre E apparaît deux fois, les autres lettres une seule fois.

**Étape 2 — Appliquer la formule des anagrammes.**
Si les lettres étaient toutes distinctes, il y aurait $5!$ arrangements. Chaque anagramme est compté $2!$ fois à cause des deux E identiques, donc le nombre d'anagrammes est $\frac{5!}{2!}=\frac{120}{2}=60$.

**Étape 3 — Conclure.**
La valeur cherchée est 60, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $60$ ».`,
    r`**Étape 1 — Développer les deux factorielles.**
Pour $n\ge1$, on a $n!=n\times(n-1)\times\cdots\times2\times1$ et $(n-1)!=(n-1)\times\cdots\times2\times1$.

**Étape 2 — Comparer les deux expressions.**
En multipliant $(n-1)!$ par $n$, on retrouve exactement le produit $n\times(n-1)\times\cdots\times1$, donc $n!=n\times(n-1)!$. Par exemple, $5!=5\times4!=5\times24=120$.

**Étape 3 — Conclure.**
La relation proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $n\ge1$, on a $n!=n\times(n-1)!$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $5!=5\times4\times3\times2\times1=120$. B est vraie : le mot ANANAS comporte 6 lettres dont 3 A et 2 N, donc le nombre d'anagrammes est $\frac{6!}{3!\,2!}=\frac{720}{6\times2}=60$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est la formule du nombre de permutations de $n$ objets distincts. D est fausse : $6!=720$ compte les arrangements des 6 lettres étiquetées et non les anagrammes distincts, qui sont au nombre de 60.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $5!=120$ », la proposition B : « le nombre d'anagrammes du mot ANANAS est $\frac{6!}{3!\,2!}=60$ » et la proposition C : « le nombre de permutations de $n$ objets distincts est $n!$ ».`,
    r`**Étape 1 — Identifier une permutation.**
Les 7 coureurs sont distincts et le classement les ordonne tous les sept : un classement est une permutation de 7 objets distincts.

**Étape 2 — Appliquer la formule.**
Le nombre de classements est $7!=7\times6\times5\times4\times3\times2\times1$. On calcule $7\times6=42$, puis $7!=42\times5!=42\times120=5040$.

**Étape 3 — Conclure.**
La valeur cherchée est 5040. On peut vérifier que ce nombre vaut aussi $7\times6!=7\times720=5040$.

> **Conclusion.** La valeur cherchée est $\boxed{5040}$.`,
    r`**Étape 1 — Compter les lettres et leurs répétitions.**
Le mot BANANE comporte 6 lettres : B, A, N, A, N, E. La lettre A apparaît deux fois, la lettre N apparaît deux fois et les lettres B et E une seule fois.

**Étape 2 — Diviser par les factorielles des répétitions.**
Si toutes les lettres étaient distinguées, il y aurait $6!$ arrangements. Chaque anagramme est compté $2!\times2!$ fois à cause des deux A et des deux N. Le nombre d'anagrammes est donc $\frac{6!}{2!\,2!}=\frac{720}{4}=180$.

**Étape 3 — Conclure.**
La valeur cherchée est 180.

> **Conclusion.** La valeur cherchée est $\boxed{180}$.`,
    r`**Étape 1 — Compter les lettres.**
Le mot CASSER comporte 6 lettres : C, A, S, S, E, R. La lettre S apparaît deux fois, les quatre autres lettres une seule fois.

**Étape 2 — Appliquer la formule des anagrammes.**
Si les lettres étaient toutes distinctes, il y aurait $6!=720$ arrangements. Chaque anagramme est compté $2!$ fois à cause des deux S identiques, donc le nombre d'anagrammes est $\frac{6!}{2!}=\frac{720}{2}=360$.

**Étape 3 — Conclure.**
La valeur cherchée est 360, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $360$ ».`,
    r`**Étape 1 — Compter les lettres du mot ANANAS.**
Le mot ANANAS comporte 6 lettres : 3 A, 2 N et 1 S. Les lettres ne sont donc pas toutes distinctes, et le nombre d'anagrammes n'est pas $6!$.

**Étape 2 — Calculer le nombre d'anagrammes.**
Chaque anagramme est compté $3!\times2!$ fois si l'on distingue les A et les N entre eux. Le nombre d'anagrammes distincts est donc $\frac{6!}{3!\,2!}=\frac{720}{6\times2}=60$.

**Étape 3 — Conclure.**
Le nombre d'anagrammes est 60 et non 720, la réponse est négative.

> **Conclusion.** La réponse est « non » : le mot ANANAS admet $60$ anagrammes distincts et non $6!=720$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : le mot ANANAS comporte 3 A et 2 N, donc $\frac{6!}{3!\,2!}=60$ anagrammes distincts. B est vraie : le mot ÉCOLE comporte deux E, donc $\frac{5!}{2!}=60$ anagrammes distincts.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $6!=6\times5\times4\times3\times2\times1=720$. D est fausse : le nombre de permutations de 6 objets distincts est $6!=720$ et non 60.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre d'anagrammes du mot ANANAS est $60$ », la proposition B : « le nombre d'anagrammes du mot ÉCOLE, qui comporte deux E, est $60$ » et la proposition C : « $6!=720$ ».`,
    r`**Étape 1 — Compter les lettres et leurs répétitions.**
Le mot TERRIBLE comporte 8 lettres : T, E, R, R, I, B, L, E. La lettre R apparaît deux fois, la lettre E apparaît deux fois et les lettres T, I, B, L une seule fois.

**Étape 2 — Diviser par les factorielles des répétitions.**
Avec des lettres toutes distinctes, il y aurait $8!$ arrangements. Chaque anagramme est compté $2!\times2!$ fois à cause des deux R et des deux E. Le nombre d'anagrammes est donc $\frac{8!}{2!\,2!}=\frac{40320}{4}=10080$.

**Étape 3 — Conclure.**
La valeur cherchée est 10080.

> **Conclusion.** La valeur cherchée est $\boxed{10080}$.`,
  ],
  "tle-probabilites-p1-s5": [
    r`**Étape 1 — Écrire la formule.**
Pour $n\ge0$ et $0\le k\le n$, on a $\binom nk=\frac{n!}{k!(n-k)!}$. Pour $n=5$ et $k=2$, on obtient $\binom52=\frac{5!}{2!\,3!}$.

**Étape 2 — Simplifier et calculer.**
En simplifiant par $3!$, il reste $\binom52=\frac{5\times4}{2!}=\frac{20}{2}=10$. On peut vérifier que $A_5^2=5\times4=20$, et que $\frac{A_5^2}{2!}=\frac{20}{2}=10$.

**Étape 3 — Conclure.**
La valeur cherchée est 10.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une combinaison de $k$ éléments parmi $n$ est une partie de cardinal $k$ d'un ensemble à $n$ éléments : c'est un sous-ensemble non ordonné. Cela correspond à la proposition C.

**Étape 2 — Écarter les autres propositions.**
La proposition A décrit des $k$-listes avec répétitions, comptées par $n^k$. La proposition B décrit des arrangements, où l'ordre compte. La proposition D décrit une permutation des $n$ éléments. Seule la proposition C traduit le fait que l'ordre ne compte pas dans une combinaison.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « une partie non ordonnée de cardinal $k$ ».`,
    r`**Étape 1 — Relire la définition.**
Une combinaison de $k$ éléments parmi $n$ est une partie, c'est-à-dire un sous-ensemble non ordonné, de cardinal $k$. Deux combinaisons qui contiennent les mêmes éléments sont donc égales.

**Étape 2 — Vérifier sur un exemple.**
Choisir 2 éléments parmi $A$, $B$, $C$ donne les parties $\{A;B\}$, $\{A;C\}$ et $\{B;C\}$, soit $\binom32=3$ combinaisons. La liste $(A;B)$ et la liste $(B;A)$ donnent la même partie $\{A;B\}$ : l'ordre des éléments ne compte pas.

**Étape 3 — Conclure.**
L'ordre ne compte pas dans une combinaison, la réponse est négative.

> **Conclusion.** La réponse est « non » : dans une combinaison de $k$ éléments parmi $n$, l'ordre des éléments ne compte pas.`,
    r`**Étape 1 — Identifier une combinaison.**
Un comité de 2 élèves parmi 10 est une partie de cardinal 2 : l'ordre des deux élèves n'intervient pas. Le nombre de comités est donc $\binom{10}{2}$.

**Étape 2 — Calculer.**
On a $\binom{10}{2}=\frac{10\times9}{2}=\frac{90}{2}=45$. On peut vérifier que $A_{10}^2=10\times9=90$ et que l'on divise par $2!=2$ pour ne plus tenir compte de l'ordre.

**Étape 3 — Conclure.**
La valeur cherchée est 45.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom62=\frac{6!}{2!\,4!}$. En simplifiant par $4!$, il reste $\binom62=\frac{6\times5}{2!}$.

**Étape 2 — Calculer et comparer.**
On obtient $\frac{30}{2}=15$, ce qui correspond à la proposition D. La proposition A vaut $30=6\times5$, la proposition B vaut $12=2\times6$ et la proposition C vaut $20=\binom63$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $15$ ».`,
    r`**Étape 1 — Identifier une combinaison.**
Un comité de 3 élèves parmi 8 est une partie de cardinal 3 : l'ordre des membres ne compte pas. Le nombre de comités est donc $\binom83$.

**Étape 2 — Calculer.**
On a $\binom83=\frac{8\times7\times6}{3!}=\frac{336}{6}=56$. On peut vérifier que $A_8^3=8\times7\times6=336$, et que la division par $3!=6$ donne bien 56.

**Étape 3 — Conclure.**
La valeur cherchée est 56.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom73=\frac{7!}{3!\,4!}$. En simplifiant par $4!$, il reste $\binom73=\frac{7\times6\times5}{3!}$.

**Étape 2 — Calculer et comparer.**
On obtient $\frac{210}{6}=35$, ce qui correspond à la proposition B. La proposition A vaut $21=\binom72$, la proposition C vaut $42=7\times6$ et la proposition D vaut $210=A_7^3$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $35$ ».`,
    r`**Étape 1 — Relier arrangements et combinaisons.**
Les arrangements de $k$ éléments parmi $n$ sont les listes ordonnées de $k$ éléments distincts : il y en a $A_n^k$.

**Étape 2 — Diviser par les ordres possibles.**
Chaque partie de cardinal $k$ peut être ordonnée de $k!$ façons pour donner $k!$ arrangements distincts. Donc $A_n^k=\binom nk\times k!$, et en divisant par $k!$ on obtient $\binom nk=\frac{A_n^k}{k!}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $0\le k\le n$, on a $\binom nk=\frac{A_n^k}{k!}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule des coefficients binomiaux, $\binom nk=\frac{n!}{k!(n-k)!}$. B est vraie : chaque partie de cardinal $k$ donne $k!$ arrangements, donc $A_n^k=k!\binom nk$, soit $\binom nk=\frac{A_n^k}{k!}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : par définition, $\binom nk$ est le nombre de parties de cardinal $k$ d'un ensemble à $n$ éléments. D est fausse : dès que $k\ge2$, on a $\binom nk=\frac{A_n^k}{k!}\ne A_n^k$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom nk=\frac{n!}{k!(n-k)!}$ », la proposition B : « $\binom nk=\frac{A_n^k}{k!}$ » et la proposition C : « $\binom nk$ compte les parties de cardinal $k$ d'un ensemble à $n$ éléments ».`,
    r`**Étape 1 — Identifier une combinaison.**
Une main de 2 cartes dans un jeu de 12 cartes est une partie de cardinal 2 : l'ordre dans lequel les cartes sont reçues n'importe pas. Le nombre de mains est donc $\binom{12}{2}$.

**Étape 2 — Calculer.**
On a $\binom{12}{2}=\frac{12\times11}{2}=\frac{132}{2}=66$, ce qui correspond à la proposition C. La proposition A vaut $24=2\times12$, la proposition B vaut $132=12\times11$ et la proposition D vaut $144=12^2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $66$ ».`,
    r`**Étape 1 — Identifier une combinaison.**
Un comité de 3 élèves parmi 12 est une partie de cardinal 3 : l'ordre des membres ne compte pas. Le nombre de comités est donc $\binom{12}{3}$.

**Étape 2 — Calculer.**
On a $\binom{12}{3}=\frac{12\times11\times10}{3!}=\frac{1320}{6}=220$. On peut vérifier que $A_{12}^3=12\times11\times10=1320$, et que la division par $3!=6$ donne bien 220.

**Étape 3 — Conclure.**
La valeur cherchée est 220.

> **Conclusion.** La valeur cherchée est $\boxed{220}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{10}{3}=\frac{10!}{3!\,7!}$. En simplifiant par $7!$, il reste $\binom{10}{3}=\frac{10\times9\times8}{3!}$.

**Étape 2 — Calculer et comparer.**
On obtient $\frac{720}{6}=120$, ce qui correspond à la proposition C. La proposition A vaut $720=A_{10}^3$, la proposition B vaut $240=2\times120$ et la proposition D vaut $360=\frac{720}{2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $120$ ».`,
    r`**Étape 1 — Identifier la nature du choix.**
Choisir un comité de 2 élèves parmi 30, sans attribuer de rôle, revient à choisir une partie de cardinal 2 dans un ensemble de 30 élèves. L'ordre des deux élèves n'intervient pas.

**Étape 2 — Relier à une combinaison.**
Le nombre de comités est donc $\binom{30}{2}=\frac{30\times29}{2}=435$. Si l'on attribuait un rôle de délégué et un rôle d'adjoint, l'ordre compterait et l'on utiliserait un arrangement $A_{30}^2=870$.

**Étape 3 — Conclure.**
Le choix relève bien d'une combinaison, la réponse est positive.

> **Conclusion.** La réponse est « oui » : choisir un comité de $2$ élèves parmi $30$, sans rôle, relève d'une combinaison.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : un comité de 3 élèves parmi 30 est une partie de cardinal 3, donc une combinaison, de nombre $\binom{30}{3}=4060$. B est vraie : une main de 5 cartes dans un jeu de 32 cartes est une partie de cardinal 5, donc une combinaison.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : choisir un délégué et son adjoint tient compte de l'ordre des rôles, c'est un arrangement $A_{30}^2=30\times29=870$. D est vraie : choisir 2 délégués sans rôle donne une partie de cardinal 2, soit $\binom{30}{2}=435$.

**Étape 3 — Conclure.**
Les situations A, B et D sont modélisées par une combinaison, C non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « choisir un comité de $3$ élèves parmi $30$ », la proposition B : « choisir une main de $5$ cartes dans un jeu de $32$ cartes » et la proposition D : « choisir $2$ délégués sans rôle parmi $30$ élèves ».`,
    r`**Étape 1 — Identifier une combinaison.**
Une main de 5 cartes dans un jeu de 32 cartes est une partie de cardinal 5 : l'ordre des cartes n'intervient pas. Le nombre de mains est $\binom{32}{5}$.

**Étape 2 — Calculer.**
On a $\binom{32}{5}=\frac{32\times31\times30\times29\times28}{5!}$. Le numérateur vaut $24\,165\,120$ et $5!=120$, donc $\binom{32}{5}=\frac{24\,165\,120}{120}=201\,376$.

**Étape 3 — Conclure.**
La valeur cherchée est 201376.

> **Conclusion.** La valeur cherchée est $\boxed{201376}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{10}{5}=\frac{10!}{5!\,5!}$. En simplifiant par $5!$, il reste $\binom{10}{5}=\frac{10\times9\times8\times7\times6}{5!}$.

**Étape 2 — Calculer.**
Le numérateur vaut $10\times9\times8\times7\times6=30\,240$ et $5!=120$. On obtient donc $\binom{10}{5}=\frac{30\,240}{120}=252$.

**Étape 3 — Conclure.**
La valeur cherchée est 252. On peut vérifier que le numérateur est bien égal à $6$ fois le nombre $\binom{10}{5}$.

> **Conclusion.** La valeur cherchée est $\boxed{252}$.`,
    r`**Étape 1 — Identifier une combinaison.**
Choisir 2 délégués parmi 8 élèves, sans rôle distinct, revient à choisir une partie de cardinal 2. Le nombre de choix est $\binom82$.

**Étape 2 — Calculer et comparer.**
On obtient $\binom82=\frac{8\times7}{2}=28$, ce qui correspond à la proposition A. La proposition B vaut $56=A_8^2$ et tient compte de l'ordre, la proposition C vaut $16=8+8$ et la proposition D vaut $64=8^2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $28$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour $n\ge0$, le coefficient binomial $\binom n0$ vaut $\frac{n!}{0!\,(n-0)!}=\frac{n!}{1\times n!}$, puisque $0!=1$.

**Étape 2 — Interpréter le résultat.**
On obtient $\binom n0=1$, ce qui correspond au fait qu'il n'existe qu'une seule partie de cardinal 0 dans un ensemble à $n$ éléments : l'ensemble vide. De même, $\binom nn=1$ correspond à l'unique partie de cardinal $n$, l'ensemble tout entier.

**Étape 3 — Conclure.**
L'égalité $\binom n0=1$ est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour tout $n\ge0$, on a $\binom n0=1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule des coefficients binomiaux. B est vraie : chaque partie de cardinal $k$ donne $k!$ arrangements, donc $A_n^k=k!\binom nk$, soit $\binom nk=\frac{A_n^k}{k!}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\binom{30}{2}=\frac{30\times29}{2}=435$. D est fausse : la relation correcte est $\binom nk=\frac{A_n^k}{k!}$ et non $\binom nk=k!\times A_n^k$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom nk=\frac{n!}{k!(n-k)!}$ pour $0\le k\le n$ », la proposition B : « $\binom nk=\frac{A_n^k}{k!}$ pour $0\le k\le n$ » et la proposition C : « $\binom{30}{2}=435$ ».`,
    r`**Étape 1 — Identifier une combinaison.**
Une main de 4 cartes dans un jeu de 32 cartes est une partie de cardinal 4 : l'ordre des cartes n'intervient pas. Le nombre de mains est $\binom{32}{4}$.

**Étape 2 — Calculer.**
On a $\binom{32}{4}=\frac{32\times31\times30\times29}{4!}$. Le numérateur vaut $863\,040$ et $4!=24$, donc $\binom{32}{4}=\frac{863\,040}{24}=35\,960$.

**Étape 3 — Conclure.**
La valeur cherchée est 35960.

> **Conclusion.** La valeur cherchée est $\boxed{35960}$.`,
  ],
  "tle-probabilites-p1-s6": [
    r`**Étape 1 — Identifier une combinaison.**
Choisir 1 élève parmi 15 revient à choisir une partie de cardinal 1 dans un ensemble de 15 élèves. Le nombre de choix est $\binom{15}{1}$.

**Étape 2 — Appliquer la formule.**
On a $\binom{15}{1}=\frac{15!}{1!\,14!}=15$, ce qui est cohérent avec la propriété $\binom n1=n$. Il y a bien 15 choix possibles, un pour chaque élève.

**Étape 3 — Conclure.**
La valeur cherchée est 15.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Écrire la formule.**
Pour $n\ge0$, on a $\binom n0=\frac{n!}{0!\,(n-0)!}=\frac{n!}{1\times n!}$, car $0!=1$.

**Étape 2 — Calculer et comparer.**
On obtient $\binom n0=1$, ce qui correspond à la proposition B. La proposition A est fausse car il existe toujours une partie de cardinal 0, l'ensemble vide. La proposition C vaut $n$ et correspond à $\binom n1$, la proposition D vaut $n!$ et correspond à $\binom nn$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Interpréter les deux coefficients.**
Choisir une partie de $k$ éléments parmi $n$, c'est aussi choisir les $n-k$ éléments qui n'en font pas partie. Donc $\binom nk=\binom{n}{n-k}$.

**Étape 2 — Vérifier sur la formule.**
On a $\binom{n}{n-k}=\frac{n!}{(n-k)!\,(n-(n-k))!}=\frac{n!}{(n-k)!\,k!}=\binom nk$. Par exemple, $\binom73=\binom74=35$. La ligne du triangle de Pascal est donc symétrique.

**Étape 3 — Conclure.**
L'égalité de symétrie est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $0\le k\le n$, on a $\binom nk=\binom{n}{n-k}$.`,
    r`**Étape 1 — Identifier une combinaison.**
Un comité de 2 élèves parmi 15 est une partie de cardinal 2 : l'ordre des membres ne compte pas. Le nombre de comités est donc $\binom{15}{2}$.

**Étape 2 — Appliquer la propriété pour $k=2$.**
Pour $k=2$, on a $\binom n2=\frac{n(n-1)}{2}$. Avec $n=15$, cela donne $\binom{15}{2}=\frac{15\times14}{2}=\frac{210}{2}=105$.

**Étape 3 — Conclure.**
La valeur cherchée est 105. On peut vérifier que l'on divise bien par 2 pour ne pas tenir compte de l'ordre.

> **Conclusion.** La valeur cherchée est $\boxed{105}$.`,
    r`**Étape 1 — Calculer chaque coefficient de la ligne.**
Pour $n=5$, on a $\binom50=1$, $\binom51=5$, $\binom52=10$, $\binom53=10$, $\binom54=5$ et $\binom55=1$.

**Étape 2 — Utiliser la symétrie.**
La ligne est symétrique puisque $\binom5k=\binom5{5-k}$. La liste complète est donc $1,5,10,10,5,1$, ce qui correspond à la proposition A. La proposition C est la ligne $n=4$, la proposition D est la ligne $n=6$ et la proposition B est incomplète.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1,5,10,10,5,1$ ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Pour $0\le k\le n$, on a $\binom nk=\binom{n}{n-k}$. Ici $n=8$ et $k=6$, donc $\binom86=\binom8{8-6}=\binom82$.

**Étape 2 — Calculer.**
On obtient $\binom82=\frac{8\times7}{2}=\frac{56}{2}=28$. On peut vérifier que $\binom86=\frac{8\times7\times6\times5\times4\times3}{6!}=28$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
La valeur cherchée est 28.

> **Conclusion.** La valeur cherchée est $\boxed{28}$.`,
    r`**Étape 1 — Utiliser la symétrie.**
On a $\binom{100}{98}=\binom{100}{100-98}=\binom{100}{2}$, ce qui évite de calculer une factorielle jusqu'à 98.

**Étape 2 — Calculer et comparer.**
On obtient $\binom{100}{2}=\frac{100\times99}{2}=\frac{9900}{2}=4950$, ce qui correspond à la proposition C. La proposition A vaut $100=\binom{100}{1}$, la proposition B vaut $9900=100\times99$ et la proposition D vaut $98$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4950$ ».`,
    r`**Étape 1 — Interpréter le coefficient binomial.**
Le coefficient $\binom nk$ compte les parties de cardinal $k$ d'un ensemble à $n$ éléments. C'est donc un nombre de parties, donc un entier naturel.

**Étape 2 — Vérifier sur la formule.**
La formule $\binom nk=\frac{n!}{k!(n-k)!}$ s'écrit aussi $\binom nk=\frac{A_n^k}{k!}$. Comme chaque partie de cardinal $k$ donne $k!$ arrangements, le quotient est bien un entier. Par exemple, $\binom{10}{3}=\frac{720}{6}=120$.

**Étape 3 — Conclure.**
Le coefficient binomial est toujours un entier, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $0\le k\le n$, le coefficient binomial $\binom nk$ est toujours un entier.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\binom n0=1$ correspond à l'unique partie vide. B est vraie : $\binom nn=1$ correspond à l'unique partie de cardinal $n$, l'ensemble tout entier.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est la propriété de symétrie, car choisir $k$ éléments revient à choisir les $n-k$ éléments exclus. D est fausse : la formule correcte est $\binom n2=\frac{n(n-1)}{2}$. Par exemple, pour $n=5$, $\binom52=10$ et non $5\times4=20$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom n0=1$ », la proposition B : « $\binom nn=1$ » et la proposition C : « $\binom nk=\binom{n}{n-k}$ ».`,
    r`**Étape 1 — Utiliser la formule pour $k=2$.**
Pour tout $n\ge2$, on a $\binom n2=\frac{n(n-1)}{2}$. Avec $n=10$, cela donne $\binom{10}{2}=\frac{10\times9}{2}$.

**Étape 2 — Calculer et comparer.**
On obtient $\frac{90}{2}=45$, ce qui correspond à la proposition D. La proposition A vaut $20$, la proposition B vaut $90=10\times9=A_{10}^2$ et la proposition C vaut $100=10^2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $45$ ».`,
    r`**Étape 1 — Identifier une combinaison.**
Un comité de 3 élèves parmi 30 est une partie de cardinal 3 : l'ordre des membres ne compte pas. Le nombre de comités est donc $\binom{30}{3}$.

**Étape 2 — Calculer.**
On a $\binom{30}{3}=\frac{30\times29\times28}{3!}$. On calcule $30\times29=870$, puis $870\times28=24\,360$, et enfin $\frac{24\,360}{6}=4060$.

**Étape 3 — Conclure.**
La valeur cherchée est 4060. On peut vérifier que ce nombre est bien un entier, comme attendu pour un coefficient binomial.

> **Conclusion.** La valeur cherchée est $\boxed{4060}$.`,
    r`**Étape 1 — Utiliser la symétrie.**
On a $\binom{20}{17}=\binom{20}{20-17}=\binom{20}{3}$, ce qui ramène le calcul à un coefficient plus simple.

**Étape 2 — Calculer et comparer.**
On obtient $\binom{20}{3}=\frac{20\times19\times18}{6}=\frac{6840}{6}=1140$, ce qui correspond à la proposition C. La proposition D vaut $6840=20\times19\times18=A_{20}^3$, la proposition A vaut $20$ et la proposition B vaut $17$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1140$ ».`,
    r`**Étape 1 — Rappeler la convention.**
Par convention, $\binom nk=0$ lorsque $k<0$ ou lorsque $k>n$. Ici $n=5$ et $k=7$, donc $k>n$.

**Étape 2 — Interpréter le résultat.**
Il n'existe aucune partie de cardinal 7 dans un ensemble qui ne contient que 5 éléments : le nombre de telles parties est donc 0. On ne peut pas choisir 7 éléments distincts parmi 5. Ainsi $\binom57=0$.

**Étape 3 — Conclure.**
L'égalité $\binom57=0$ est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : comme $7>5$, on a $\binom57=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\binom n0=1$ et $\binom nn=1$ sont les deux coefficients extrêmes de la ligne $n$. B est vraie : $\binom n1=n$, car choisir un élément parmi $n$ donne $n$ possibilités.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : par convention, $\binom nk=0$ si $k>n$, car aucune partie de cardinal $k$ n'existe. D est fausse : $\binom{10}{4}=210$ tandis que $\binom{10}{5}=252$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom n0=\binom nn=1$ », la proposition B : « $\binom n1=n$ » et la proposition C : « $\binom nk=0$ si $k>n$ ».`,
    r`**Étape 1 — Traiter le premier chiffre.**
Un nombre à 4 chiffres distincts ne peut pas commencer par 0. Le premier chiffre est donc choisi parmi les 9 chiffres de 1 à 9 : il y a 9 choix.

**Étape 2 — Choisir les trois autres chiffres.**
Pour le deuxième chiffre, on peut choisir 0 ou un chiffre de 1 à 9, sauf le premier : il y a 9 choix. Il en reste 8 pour le troisième, puis 7 pour le quatrième.

**Étape 3 — Multiplier et conclure.**
Le nombre de nombres est $9\times9\times8\times7$. On calcule $9\times9=81$, $81\times8=648$, puis $648\times7=4536$. La valeur cherchée est 4536.

> **Conclusion.** La valeur cherchée est $\boxed{4536}$.`,
    r`**Étape 1 — Choisir l'as.**
Une main contenant exactement un as comporte un as et quatre cartes qui ne sont pas des as. Il y a 4 as dans le jeu, donc $\binom41=4$ façons de choisir l'as.

**Étape 2 — Choisir les quatre autres cartes.**
Le jeu comporte 28 cartes qui ne sont pas des as. On choisit 4 de ces cartes : il y a $\binom{28}{4}=\frac{28\times27\times26\times25}{24}=20\,475$ possibilités.

**Étape 3 — Multiplier et conclure.**
Par le principe multiplicatif, le nombre de mains est $\binom41\times\binom{28}{4}=4\times20\,475=81\,900$. La valeur cherchée est 81900.

> **Conclusion.** La valeur cherchée est $\boxed{81900}$.`,
    r`**Étape 1 — Utiliser la formule pour $k=2$.**
Pour $n\ge2$, on a $\binom n2=\frac{n(n-1)}{2}$. Avec $n=7$, cela donne $\binom72=\frac{7\times6}{2}$.

**Étape 2 — Calculer et comparer.**
On obtient $\frac{42}{2}=21$, ce qui correspond à la proposition A. La proposition B vaut $42=7\times6=A_7^2$, la proposition C vaut $14=2\times7$ et la proposition D vaut $49=7^2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $21$ ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Pour $0\le k\le n$, on a $\binom nk=\binom{n}{n-k}$. Avec $n=10$ et $k=4$, on obtient $\binom{10}{4}=\binom{10}{10-4}=\binom{10}{6}$.

**Étape 2 — Vérifier par le calcul.**
On a $\binom{10}{4}=\frac{10\times9\times8\times7}{24}=210$ et $\binom{10}{6}=\frac{10\times9\times8\times7\times6\times5}{720}=210$. Les deux coefficients sont bien égaux, car choisir 4 éléments revient à choisir les 6 éléments exclus.

**Étape 3 — Conclure.**
L'égalité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\binom{10}{4}=\binom{10}{6}=210$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $k=2$, $\binom n2=\frac{n(n-1)}{2}$. B est vraie : dans un jeu de 32 cartes, le nombre de mains de 5 cartes contenant au moins un as est $\binom{32}{5}-\binom{28}{5}=201\,376-98\,280=103\,096$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\binom{10}{3}=120$ et $\binom{10}{7}=\binom{10}{3}=120$ par symétrie. D est fausse : $\binom n0=1$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom n2=\frac{n(n-1)}{2}$ », la proposition B : « $\binom{32}{5}-\binom{28}{5}=103096$ » et la proposition C : « $\binom{10}{3}=\binom{10}{7}$ ».`,
    r`**Étape 1 — Compter toutes les mains.**
Dans un jeu de 32 cartes, le nombre total de mains de 5 cartes est $\binom{32}{5}=201\,376$.

**Étape 2 — Compter les mains sans as.**
Une main sans aucun as est formée de 5 cartes choisies parmi les 28 cartes qui ne sont pas des as : il y en a $\binom{28}{5}=98\,280$.

**Étape 3 — Passer au complémentaire.**
Le nombre de mains contenant au moins un as est la différence $201\,376-98\,280=103\,096$. La valeur cherchée est 103096.

> **Conclusion.** La valeur cherchée est $\boxed{103096}$.`,
  ],
  "tle-probabilites-p1-s7": [
    r`**Étape 1 — Compter toutes les mains.**
Le nombre total de mains de 2 cartes dans un jeu de 6 cartes est $\binom62=\frac{6\times5}{2}=15$.

**Étape 2 — Passer par le complémentaire.**
Une main qui ne contient aucune carte rouge est formée de 2 cartes noires choisies parmi 4 : il y en a $\binom42=\frac{4\times3}{2}=6$. Le nombre de mains contenant au moins une carte rouge est donc $15-6=9$.

**Étape 3 — Conclure.**
La valeur cherchée est 9. On peut vérifier en comptant directement : une seule rouge donne $2\times4=8$ mains et deux rouges donnent $\binom22=1$ main, soit $8+1=9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Comprendre la difficulté.**
Pour un événement du type « au moins un », les cas favorables sont souvent nombreux et difficiles à séparer. En revanche, l'événement contraire « aucun » est souvent plus simple à compter.

**Étape 2 — Identifier la bonne stratégie.**
On compte le total des issues, on retire le nombre d'issues ne vérifiant pas la condition, et on obtient le nombre d'issues vérifiant « au moins un ». On écrit ainsi $\operatorname{Card}(A)=\operatorname{Card}(E)-\operatorname{Card}(\overline A)$. Cette méthode correspond à la proposition B. Les propositions A, C et D ne constituent pas des stratégies générales fiables.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « passer par l'événement complémentaire « aucun » ».`,
    r`**Étape 1 — Énoncer le principe du complémentaire.**
Dans un ensemble fini $E$, si $A$ est une partie de $E$, alors $\operatorname{Card}(A)=\operatorname{Card}(E)-\operatorname{Card}(\overline A)$. L'événement « au moins un » et l'événement « aucun » sont complémentaires.

**Étape 2 — Appliquer au dénombrement.**
Pour compter les issues vérifiant « au moins un », on compte toutes les issues, puis on retire celles qui ne vérifient pas la condition. Par exemple, pour les mains de 5 cartes d'un jeu de 32 contenant au moins un as, on calcule $\binom{32}{5}-\binom{28}{5}$.

**Étape 3 — Conclure.**
On peut bien passer par le complémentaire, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour compter les issues vérifiant « au moins un », on peut passer par le complémentaire « aucun ».`,
    r`**Étape 1 — Compter tous les nombres à deux chiffres.**
Les nombres de 10 à 99 sont au nombre de $99-10+1=90$. On peut aussi écrire $9\times10=90$, avec 9 choix pour les dizaines et 10 pour les unités.

**Étape 2 — Compter ceux qui ne contiennent aucun 7.**
Sans le chiffre 7, il y a 8 choix pour les dizaines (de 1 à 9 sauf 7) et 9 choix pour les unités (de 0 à 9 sauf 7), soit $8\times9=72$ nombres.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de nombres contenant au moins un chiffre 7 est $90-72=18$. La valeur cherchée est 18.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom{20}{3}=\frac{20!}{3!\,17!}$. En simplifiant par $17!$, il reste $\binom{20}{3}=\frac{20\times19\times18}{3!}$.

**Étape 2 — Calculer et comparer.**
Le numérateur vaut $20\times19\times18=6840$ et $3!=6$, donc $\binom{20}{3}=\frac{6840}{6}=1140$, ce qui correspond à la proposition A. La proposition B vaut $6840=A_{20}^3$, la proposition C vaut $8000=20^3$ et la proposition D vaut $60$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1140$ ».`,
    r`**Étape 1 — Compter toutes les mains de trois cartes.**
Le jeu comporte 10 cartes, donc le nombre total de mains de 3 cartes est $\binom{10}{3}=\frac{10\times9\times8}{6}=120$.

**Étape 2 — Compter les mains sans carte rouge.**
Une main sans carte rouge est formée de 3 cartes noires choisies parmi les 7 cartes noires : il y en a $\binom73=\frac{7\times6\times5}{6}=35$.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de mains contenant au moins une carte rouge est $120-35=85$. La valeur cherchée est 85.

> **Conclusion.** La valeur cherchée est $\boxed{85}$.`,
    r`**Étape 1 — Identifier un arrangement.**
Le produit $20\times19\times18$ correspond au choix de trois éléments parmi 20 avec un ordre précis et sans répétition : 20 choix pour le premier, 19 pour le deuxième et 18 pour le troisième.

**Étape 2 — Reconnaître la notation.**
Il s'agit donc de $A_{20}^3$, ce qui correspond à la proposition B. La proposition A vaut $\binom{20}{3}=1140$, la proposition C vaut $\binom{20}{18}=\binom{20}{2}=190$ et la proposition D vaut $\frac{20!}{3!}$, qui n'est pas un coefficient binomial.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $A_{20}^3$ ».`,
    r`**Étape 1 — Justifier la partition.**
Lorsqu'on partitionne les issues en plusieurs cas pour appliquer le principe additif, chaque issue doit être comptée exactement une fois. Les cas doivent donc être deux à deux disjoints, de sorte que $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$ lorsque $A\cap B=\varnothing$.

**Étape 2 — Vérifier sur un exemple.**
Pour compter les nombres à quatre chiffres distincts, on sépare le cas où le premier chiffre est 0 (cas interdits) et le cas où il ne l'est pas. Ces deux cas sont disjoints, et leur réunion donne tous les arrangements de 4 chiffres distincts parmi 10. On peut alors additionner leurs cardinaux.

**Étape 3 — Conclure.**
Les cas d'une partition doivent être disjoints, la réponse est positive.

> **Conclusion.** La réponse est « oui » : deux cas d'une partition utilisée pour un dénombrement doivent être disjoints.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour compter les issues vérifiant « au moins un », on peut passer par le complémentaire « aucun », plus simple à dénombrer. B est vraie : $\binom{20}{3}=\frac{20\times19\times18}{6}=1140$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $20\times19\times18=6840$, ce qui correspond à $A_{20}^3$. D est fausse : $\binom{20}{3}=1140$ et non $6840$, car une combinaison ne tient pas compte de l'ordre.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour compter un événement du type « au moins un », on peut passer par le complémentaire « aucun » », la proposition B : « $\binom{20}{3}=1140$ » et la proposition C : « $20\times19\times18=6840$ ».`,
    r`**Étape 1 — Compter toutes les mains.**
Le nombre total de mains de 5 cartes dans un jeu de 32 cartes est $\binom{32}{5}=\frac{32\times31\times30\times29\times28}{120}=201\,376$.

**Étape 2 — Compter les mains sans as.**
Une main sans as est formée de 5 cartes choisies parmi les 28 cartes qui ne sont pas des as : il y en a $\binom{28}{5}=98\,280$.

**Étape 3 — Passer au complémentaire.**
Le nombre de mains contenant au moins un as est $201\,376-98\,280=103\,096$, ce qui correspond à la proposition B. La proposition D vaut $81\,900$ et compte les mains contenant exactement un as.

> **Conclusion.** La bonne réponse est la proposition B : « $103096$ ».`,
    r`**Étape 1 — Compter tous les codes.**
Un code de 3 chiffres est une $3$-liste de l'ensemble des 10 chiffres : il y a $10^3=1000$ codes de 000 à 999.

**Étape 2 — Compter les codes sans zéro.**
Un code sans le chiffre 0 est une $3$-liste formée avec les 9 autres chiffres : il y en a $9^3=729$.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de codes contenant au moins une fois le chiffre 0 est $1000-729=271$. La valeur cherchée est 271.

> **Conclusion.** La valeur cherchée est $\boxed{271}$.`,
    r`**Étape 1 — Compter toutes les mains de deux cartes.**
Le jeu comporte 8 cartes, donc le nombre total de mains de 2 cartes est $\binom82=\frac{8\times7}{2}=28$.

**Étape 2 — Compter les mains sans as.**
Une main sans as est formée de 2 cartes choisies parmi les 6 cartes qui ne sont pas des as : il y en a $\binom62=\frac{6\times5}{2}=15$. La proposition A correspond à ce nombre.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de mains contenant au moins un as est $28-15=13$, ce qui correspond à la proposition C. La proposition D vaut $12=2\times6$ et compte les mains contenant exactement un as.

> **Conclusion.** La bonne réponse est la proposition C : « $13$ ».`,
    r`**Étape 1 — Traduire l'événement contraire.**
La négation de « au moins un » est « aucun ». Par exemple, pour les mains de cartes, « la main contient au moins un as » a pour contraire « la main ne contient aucun as ».

**Étape 2 — Utiliser le complémentaire.**
Les issues vérifiant « au moins un » et celles vérifiant « aucun » sont complémentaires dans l'ensemble des issues. On peut donc écrire $\operatorname{Card}(\text{au moins un})=\operatorname{Card}(E)-\operatorname{Card}(\text{aucun})$. C'est cette stratégie qui permet de simplifier le calcul.

**Étape 3 — Conclure.**
Le complémentaire est bien du type « aucun », la réponse est positive.

> **Conclusion.** La réponse est « oui » : le complémentaire d'un événement du type « au moins un » est du type « aucun ».`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : les mains contenant au moins un as sont le complémentaire des mains sans as, donc leur nombre est $\binom{32}{5}-\binom{28}{5}$. B est vraie : pour un ensemble compliqué, on peut le partitionner en cas disjoints et additionner les cardinaux, par exemple selon le premier chiffre.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\binom{20}{3}=1140$ et $20\times19\times18=6840=A_{20}^3$, ces deux nombres étant bien différents. D est fausse : passer par le complémentaire évite justement d'additionner tous les cas un par un.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour compter les mains contenant au moins un as, on peut retirer les mains sans as du total », la proposition B : « pour un ensemble compliqué, on peut le partitionner en cas disjoints » et la proposition C : « $\binom{20}{3}=1140$ et $20\times19\times18=6840$ ».`,
    r`**Étape 1 — Compter tous les nombres à trois chiffres.**
Les nombres de 100 à 999 sont au nombre de $999-100+1=900$. On peut aussi écrire $9\times10\times10=900$ : 9 choix pour les centaines, 10 pour les dizaines et 10 pour les unités.

**Étape 2 — Compter ceux qui ne contiennent aucun 0.**
Sans le chiffre 0, il y a 9 choix pour les centaines (de 1 à 9), 9 choix pour les dizaines et 9 choix pour les unités, soit $9^3=729$ nombres.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de nombres contenant au moins un chiffre 0 est $900-729=171$. La valeur cherchée est 171.

> **Conclusion.** La valeur cherchée est $\boxed{171}$.`,
    r`**Étape 1 — Compter tous les nombres à quatre chiffres.**
Les nombres de 1000 à 9999 sont au nombre de $9999-1000+1=9000$. On peut aussi écrire $9\times10\times10\times10=9000$.

**Étape 2 — Compter ceux qui ne contiennent aucun 0.**
Sans le chiffre 0, il y a 9 choix pour chacun des quatre chiffres, le premier devant être non nul, soit $9^4=6561$ nombres.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre de nombres contenant au moins un chiffre 0 est $9000-6561=2439$. La valeur cherchée est 2439.

> **Conclusion.** La valeur cherchée est $\boxed{2439}$.`,
    r`**Étape 1 — Séparer selon le premier chiffre.**
Pour former un nombre à 4 chiffres distincts, le premier chiffre ne peut pas être 0 : il y a 9 choix pour le premier chiffre, parmi 1 à 9.

**Étape 2 — Choisir les trois autres chiffres.**
Pour le deuxième chiffre, on peut prendre 0 ou l'un des chiffres de 1 à 9 sauf le premier : il y a 9 choix. Il reste ensuite 8 choix pour le troisième chiffre et 7 pour le quatrième. On obtient $9\times9\times8\times7=4536$, ce qui correspond à la proposition D. La proposition A vaut $5040=10\times9\times8\times7$, qui autorise le 0 en tête.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $4536$ ».`,
    r`**Étape 1 — Partitionner en fonction du premier chiffre.**
Pour compter les nombres à quatre chiffres distincts, on sépare les arrangements de 4 chiffres distincts parmi 10 selon que le premier chiffre est 0 ou non. Ces deux cas sont disjoints et leur réunion donne tous les arrangements.

**Étape 2 — Retirer les cas interdits.**
Le cas où le premier chiffre est 0 ne donne pas un nombre à quatre chiffres : on l'écarte. Il reste alors les cas où le premier chiffre est choisi parmi 1 à 9, qui donnent $9\times9\times8\times7=4536$ nombres. Le total sans contrainte aurait été $A_{10}^4=5040$.

**Étape 3 — Conclure.**
On sépare bien le cas où le premier chiffre est 0, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour compter les nombres à quatre chiffres distincts, on sépare le cas où le premier chiffre est $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : les mains contenant au moins un as sont le complémentaire des mains sans as, donc leur nombre est $\binom{32}{5}-\binom{28}{5}=201\,376-98\,280=103\,096$. B est vraie : on choisit l'as parmi 4 puis les 4 autres cartes parmi les 28 cartes qui ne sont pas des as, soit $\binom41\binom{28}{4}=4\times20\,475=81\,900$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : les nombres à quatre chiffres distincts ne peuvent pas commencer par 0, on écarte donc ce cas. D est fausse : $\binom{32}{5}-\binom{28}{5}=103\,096$ alors que $\binom{28}{5}=98\,280$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre de mains de $5$ cartes d'un jeu de $32$ contenant au moins un as est $\binom{32}{5}-\binom{28}{5}$ », la proposition B : « le nombre de mains de $5$ cartes d'un jeu de $32$ contenant exactement un as est $\binom41\binom{28}{4}$ » et la proposition C : « pour compter les nombres à quatre chiffres distincts, on peut écarter les cas où le premier chiffre est $0$ ».`,
    r`**Étape 1 — Choisir l'as.**
Une main contenant exactement un as comporte un as et quatre cartes qui ne sont pas des as. Il y a 4 as dans le jeu, donc $\binom41=4$ façons de choisir l'as.

**Étape 2 — Choisir les quatre autres cartes.**
Il y a 28 cartes qui ne sont pas des as. On choisit 4 de ces cartes : il y a $\binom{28}{4}=\frac{28\times27\times26\times25}{24}=20\,475$ choix.

**Étape 3 — Multiplier et conclure.**
Par le principe multiplicatif, le nombre de mains est $4\times20\,475=81\,900$. La valeur cherchée est 81900.

> **Conclusion.** La valeur cherchée est $\boxed{81900}$.`,
  ],
  "tle-probabilites-p2-s0": [
    r`**Étape 1 — Rappeler la relation de Pascal.**
Pour tous entiers $n\ge 1$ et $1\le k\le n-1$, on a $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$. Ici $n=7$ et $k=3$, donc $\binom{7}{3}=\binom{6}{3}+\binom{6}{2}$ : c'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B additionne deux fois $\binom{6}{3}$ au lieu de $\binom{6}{3}$ et $\binom{6}{2}$. La proposition C utilise deux coefficients de la même ligne $7$, ce qui ne correspond pas à la relation. La proposition D fait intervenir $\binom{6}{2}$ et $\binom{6}{1}$, qui donnent $\binom{7}{2}$ et non $\binom{7}{3}$.

**Étape 3 — Vérifier numériquement.**
$\binom{6}{3}=20$ et $\binom{6}{2}=15$, donc $\binom{6}{3}+\binom{6}{2}=35$. Or $\binom{7}{3}=\frac{7\times6\times5}{3\times2\times1}=35$ : l'égalité de la proposition A est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{7}{3}=\binom{6}{3}+\binom{6}{2}$ ».`,
    r`**Étape 1 — Reconnaître la relation de Pascal.**
La relation de Pascal s'écrit $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$. En prenant $n=7$ et $k=3$, on obtient $\binom{7}{3}=\binom{6}{3}+\binom{6}{2}$.

**Étape 2 — Calculer la somme demandée.**
La somme $\binom{6}{2}+\binom{6}{3}$ est donc égale à $\binom{7}{3}$. On calcule $\binom{7}{3}=\frac{7\times6\times5}{3\times2\times1}=\frac{210}{6}=35$.

**Étape 3 — Vérifier par le calcul direct.**
$\binom{6}{2}=\frac{6\times5}{2}=15$ et $\binom{6}{3}=\frac{6\times5\times4}{6}=20$, donc $\binom{6}{2}+\binom{6}{3}=15+20=35$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{35}$.`,
    r`**Étape 1 — Appliquer la relation de Pascal au cas $k=n$.**
Pour $n\ge 1$, la relation $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$ avec $k=n$ donne $\binom{n}{n}=\binom{n-1}{n}+\binom{n-1}{n-1}$. Avec la convention $\binom{n-1}{n}=0$ hors des bornes, il reste $\binom{n}{n}=\binom{n-1}{n-1}=1$. C'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse : $\binom{n-1}{n}=0$ et non $\binom{n}{n}$. La proposition B additionne $\binom{n-1}{n-1}$ et $\binom{n-1}{n}$, ce qui donne $1+0=1$ et non $2$. La proposition D est fausse : $\binom{n}{n}=1$ et non $n$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, $\binom{4}{4}=1$ et $\binom{3}{3}=1$ : l'égalité $\binom{4}{4}=\binom{3}{3}=1$ est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n}{n}=\binom{n-1}{n-1}=1$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
La relation de Pascal est $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$. Pour A : $n=8$, $k=3$, donc $\binom{8}{3}=\binom{7}{3}+\binom{7}{2}$ : A est vraie. Pour B : $n=5$, $k=2$, donc $\binom{5}{2}=\binom{4}{2}+\binom{4}{1}$ : B est vraie. Pour C : $n=9$, $k=4$, donc $\binom{9}{4}=\binom{8}{4}+\binom{8}{3}$ : C est vraie.

**Étape 2 — Éliminer D.**
Pour $n=6$ et $k=2$, la relation donnerait $\binom{6}{2}=\binom{5}{2}+\binom{5}{1}$. La proposition D remplace $\binom{5}{1}$ par $\binom{5}{3}$. Or $\binom{5}{2}+\binom{5}{3}=10+10=20\ne15=\binom{6}{2}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{8}{3}=\binom{7}{3}+\binom{7}{2}$ », B : « $\binom{5}{2}=\binom{4}{2}+\binom{4}{1}$ » et C : « $\binom{9}{4}=\binom{8}{4}+\binom{8}{3}$ ».`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour $n=9$ et $k=4$, la relation de Pascal donne $\binom{9}{4}=\binom{8}{4}+\binom{8}{3}$.

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $\binom{8}{4}=70$ et $\binom{8}{3}=56$, donc $\binom{9}{4}=70+56=126$.

**Étape 3 — Vérifier par le calcul direct.**
$\binom{9}{4}=\frac{9\times8\times7\times6}{4\times3\times2\times1}=\frac{3024}{24}=126$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{126}$.`,
    r`**Étape 1 — Analyser la démonstration combinatoire.**
On fixe $a\in E$ et on compte les parties $S$ de $E$ à $k$ éléments. Si $a\in S$, alors $S\setminus\{a\}$ est une partie de $E\setminus\{a\}$ à $k-1$ éléments. L'ensemble $E\setminus\{a\}$ possède $n-1$ éléments, donc il y a $\binom{n-1}{k-1}$ possibilités : c'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A, $\binom{n-1}{k}$, compte les parties de $E\setminus\{a\}$ à $k$ éléments, c'est-à-dire les parties $S$ qui ne contiennent pas $a$. La proposition C, $\binom{n}{k-1}$, compte les parties de $E$ à $k-1$ éléments, pas celles qui contiennent $a$. La proposition D, $\binom{n-1}{k+1}$, ne correspond à aucun des deux cas.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, $k=2$ et $E=\{a;b;c;d\}$, les parties à $2$ éléments contenant $a$ sont $\{a;b\}$, $\{a;c\}$, $\{a;d\}$ : il y en a $3=\binom{3}{1}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{n-1}{k-1}$ ».`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour $n=10$ et $k=4$, on a $\binom{10}{4}=\binom{9}{4}+\binom{9}{3}$.

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $\binom{9}{4}=126$ et $\binom{9}{3}=84$, donc $\binom{10}{4}=126+84=210$.

**Étape 3 — Vérifier par le calcul direct.**
$\binom{10}{4}=\frac{10\times9\times8\times7}{4\times3\times2\times1}=\frac{5040}{24}=210$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{210}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\binom{6}{2}+\binom{6}{1}=15+6=21=\binom{7}{2}$, donc l'égalité est vraie (relation de Pascal avec $n=7$, $k=2$). B : $\binom{7}{5}+\binom{7}{4}=21+35=56=\binom{8}{5}$, donc B est vraie (Pascal avec $n=8$, $k=5$). C : $\binom{5}{3}+\binom{5}{2}=10+10=20=\binom{6}{3}$, donc C est vraie (Pascal avec $n=6$, $k=3$).

**Étape 2 — Éliminer D.**
D : $\binom{8}{2}+\binom{8}{2}=28+28=56$, alors que $\binom{9}{2}=36$. La relation correcte serait $\binom{9}{2}=\binom{8}{2}+\binom{8}{1}=28+8=36$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{7}{2}=\binom{6}{2}+\binom{6}{1}$ », B : « $\binom{8}{5}=\binom{7}{5}+\binom{7}{4}$ » et C : « $\binom{6}{3}=\binom{5}{3}+\binom{5}{2}$ ».`,
    r`**Étape 1 — Comparer avec la relation de Pascal.**
La relation de Pascal s'écrit $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$. En prenant $n=12$ et $k=5$, on obtient $\binom{12}{5}=\binom{11}{5}+\binom{11}{4}$.

**Étape 2 — Identifier $k$.**
En comparant avec l'égalité de l'énoncé $\binom{12}{5}=\binom{11}{5}+\binom{11}{k}$, on lit $k=4$.

**Étape 3 — Vérifier.**
$\binom{11}{4}=330$ et $\binom{11}{5}=462$, donc $\binom{11}{5}+\binom{11}{4}=462+330=792=\binom{12}{5}$. L'indice $k=4$ convient bien.

> **Conclusion.** L'entier cherché est $\boxed{4}$.`,
    r`**Étape 1 — Identifier l'ensemble privé de $a$.**
L'ensemble $E$ possède $n$ éléments et $a$ est l'un d'eux. L'ensemble $E\setminus\{a\}$ est formé de tous les éléments de $E$ sauf $a$.

**Étape 2 — Compter les éléments.**
On retire un seul élément de $E$, donc $E\setminus\{a\}$ possède $n-1$ éléments.

**Étape 3 — Relier à la démonstration.**
C'est précisément parce que $E\setminus\{a\}$ a $n-1$ éléments que les parties à $k$ éléments qui ne contiennent pas $a$ sont au nombre de $\binom{n-1}{k}$, et celles qui contiennent $a$ au nombre de $\binom{n-1}{k-1}$. La réponse est « $n-1$ ».

> **Conclusion.** La réponse est « $n-1$ ».`,
    r`**Étape 1 — Analyser le cas $a\notin S$.**
Si $S$ est une partie de $E$ à $k$ éléments qui ne contient pas $a$, alors $S$ est entièrement contenue dans $E\setminus\{a\}$. Comme $E\setminus\{a\}$ possède $n-1$ éléments, il y a $\binom{n-1}{k}$ telles parties : la proposition A est vraie.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est fausse : les parties contenant $a$ sont au nombre de $\binom{n-1}{k-1}$, pas $\binom{n-1}{k}$. La proposition C est fausse : $\binom{n}{k-1}$ compte les parties de $E$ à $k-1$ éléments. La proposition D est fausse : $\binom{n-1}{k-1}$ compte les parties de $E\setminus\{a\}$ à $k-1$ éléments, pas à $k$ éléments.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=5$, $k=2$ et $E=\{a;b;c;d;e\}$, les parties à $2$ éléments ne contenant pas $a$ sont $\{b;c\}$, $\{b;d\}$, $\{b;e\}$, $\{c;d\}$, $\{c;e\}$, $\{d;e\}$ : il y en a $6=\binom{4}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « Les parties de $E$ à $k$ éléments qui ne contiennent pas $a$ sont au nombre de $\binom{n-1}{k}$ ».`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour $n=11$ et $k=5$, on a $\binom{11}{5}=\binom{10}{5}+\binom{10}{4}$.

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $\binom{10}{5}=252$ et $\binom{10}{4}=210$, donc $\binom{11}{5}=252+210=462$.

**Étape 3 — Vérifier par le calcul direct.**
$\binom{11}{5}=\frac{11\times10\times9\times8\times7}{5\times4\times3\times2\times1}=\frac{55440}{120}=462$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{462}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : avec $k=0$, la relation de Pascal donne $\binom{n}{0}=\binom{n-1}{0}+\binom{n-1}{-1}$. Or $\binom{n-1}{-1}=0$ hors des bornes et $\binom{n-1}{0}=1$, donc $\binom{n}{0}=1$ : A est vraie. B : avec $k=n$, on obtient $\binom{n}{n}=\binom{n-1}{n}+\binom{n-1}{n-1}=0+1=1$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
C : avec $k=1$, $\binom{n}{1}=\binom{n-1}{1}+\binom{n-1}{0}=(n-1)+1=n$ : C est vraie. D : $\binom{n}{n}=1$ et non $0$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{n}{0}=\binom{n-1}{0}=1$ », B : « $\binom{n}{n}=\binom{n-1}{n-1}=1$ » et C : « $\binom{n}{1}=\binom{n-1}{1}+\binom{n-1}{0}$ ».`,
    r`**Étape 1 — Reconnaître la relation de Pascal.**
La relation de Pascal donne $\binom{n+1}{2}=\binom{n}{2}+\binom{n}{1}$. L'équation $\binom{n}{2}+\binom{n}{1}=15$ équivaut donc à $\binom{n+1}{2}=15$.

**Étape 2 — Résoudre l'équation.**
On a $\binom{n+1}{2}=\frac{(n+1)n}{2}=15$, soit $n(n+1)=30$. Pour $n\ge 2$, la solution est $n=5$, car $5\times6=30$.

**Étape 3 — Vérifier.**
$\binom{5}{2}=10$ et $\binom{5}{1}=5$, donc $\binom{5}{2}+\binom{5}{1}=10+5=15$. La valeur $n=5$ convient.

> **Conclusion.** L'entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la relation de Pascal.**
Pour $n\ge 1$ et $1\le k\le n-1$, la relation de Pascal s'écrit $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$. Le coefficient $\binom{n}{k}$ est donc la somme de deux coefficients de la ligne $n-1$.

**Étape 2 — Identifier ces deux coefficients.**
Le premier est $\binom{n-1}{k}$, de même indice $k$ ; le second est $\binom{n-1}{k-1}$, d'indice $k-1$. Ce sont deux coefficients voisins de la ligne $n-1$.

**Étape 3 — Conclure.**
La relation exprime bien $\binom{n}{k}$ à l'aide de deux coefficients de la ligne précédente. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Compter les parties contenant $a$ ou $b$.**
Notons $A$ l'ensemble des parties de $E$ à $k$ éléments contenant $a$ et $B$ celles contenant $b$. On a $|A|=|B|=\binom{n-1}{k-1}$, car on choisit les $k-1$ autres éléments dans $E\setminus\{a\}$ (resp. $E\setminus\{b\}$). Les parties contenant à la fois $a$ et $b$ sont au nombre de $\binom{n-2}{k-2}$. Ainsi $|A\cup B|=|A|+|B|-|A\cap B|=2\binom{n-1}{k-1}-\binom{n-2}{k-2}$ : c'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A oublie que les parties contenant à la fois $a$ et $b$ sont comptées deux fois. La proposition B ne compte que les parties contenant $a$. La proposition C compte deux fois toutes les parties contenant $a$ ou $b$, sans retrancher l'intersection.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, $k=2$ et $E=\{a;b;c;d\}$, les parties à $2$ éléments contenant $a$ ou $b$ sont $\{a;b\}$, $\{a;c\}$, $\{a;d\}$, $\{b;c\}$, $\{b;d\}$ : il y en a $5$. La formule D donne $2\binom{3}{1}-\binom{2}{0}=2\times3-1=5$.

> **Conclusion.** La bonne réponse est la proposition D : « $2\binom{n-1}{k-1}-\binom{n-2}{k-2}$ ».`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour $n=13$ et $k=6$, on a $\binom{13}{6}=\binom{12}{6}+\binom{12}{5}$.

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $\binom{12}{6}=924$ et $\binom{12}{5}=792$, donc $\binom{13}{6}=924+792=1716$.

**Étape 3 — Vérifier par le calcul direct.**
$\binom{13}{6}=\frac{13\times12\times11\times10\times9\times8}{6\times5\times4\times3\times2\times1}=\frac{1235520}{720}=1716$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{1716}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\binom{n-1}{2}+\binom{n-1}{1}=\frac{(n-1)(n-2)}{2}+(n-1)=\frac{(n-1)n}{2}=\binom{n}{2}$ : A est vraie. B : $\binom{n-1}{n-1}+\binom{n-1}{n-2}=1+(n-1)=n=\binom{n}{n-1}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
C : c'est la relation de Pascal avec $k=n-2$, valable pour $1\le n-2\le n-1$, donc pour $n\ge 3$ : C est vraie. D : $2\binom{n-1}{2}=(n-1)(n-2)$, alors que $\binom{n}{2}=\frac{n(n-1)}{2}$. Pour $n=5$, on obtient $12\ne10$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{n}{2}=\binom{n-1}{2}+\binom{n-1}{1}$ », B : « $\binom{n}{n-1}=\binom{n-1}{n-1}+\binom{n-1}{n-2}$ » et C : « $\binom{n}{n-2}=\binom{n-1}{n-2}+\binom{n-1}{n-3}$ ».`,
    r`**Étape 1 — Reconnaître la relation de Pascal.**
La relation de Pascal donne $\binom{n+1}{2}=\binom{n}{2}+\binom{n}{1}$. L'équation $\binom{n}{2}+\binom{n}{1}=28$ équivaut donc à $\binom{n+1}{2}=28$.

**Étape 2 — Résoudre l'équation.**
On a $\binom{n+1}{2}=\frac{(n+1)n}{2}=28$, soit $n(n+1)=56$. Pour $n\ge 2$, la solution est $n=7$, car $7\times8=56$.

**Étape 3 — Vérifier.**
$\binom{7}{2}=21$ et $\binom{7}{1}=7$, donc $\binom{7}{2}+\binom{7}{1}=21+7=28$. La valeur $n=7$ convient.

> **Conclusion.** L'entier cherché est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer la relation de Pascal avec $k=n$.**
Pour $n\ge 1$, la relation $\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}$ avec $k=n$ donne $\binom{n}{n}=\binom{n-1}{n}+\binom{n-1}{n-1}$.

**Étape 2 — Utiliser la convention hors des bornes.**
Comme $n>n-1$, on a $\binom{n-1}{n}=0$. Il reste $\binom{n}{n}=\binom{n-1}{n-1}$. En répétant, on arrive à $\binom{1}{1}=1$, donc $\binom{n}{n}=1$.

**Étape 3 — Vérifier.**
Pour $n=5$, $\binom{5}{5}=1$ : une partie à $5$ éléments d'un ensemble à $5$ éléments est l'ensemble tout entier, il n'y en a qu'une. La réponse est « 1 ».

> **Conclusion.** La réponse est « 1 ».`,
  ],
  "tle-probabilites-p2-s1": [
    r`**Étape 1 — Rappeler la formule d'itération.**
Pour $1\le k\le n$, la formule d'itération est $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B inverse le quotient en $\frac{k}{n}$. La proposition C utilise $\binom{n-1}{k}$ au lieu de $\binom{n-1}{k-1}$. La proposition D oublie la division par $k$ et écrit $n\binom{n-1}{k-1}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=5$ et $k=2$ : $\frac{5}{2}\binom{4}{1}=\frac{5}{2}\times4=10=\binom{5}{2}$. La formule de la proposition A est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=8$ et $k=3$, on a $\binom{8}{3}=\frac{8}{3}\binom{7}{2}$.

**Étape 2 — Calculer $\binom{7}{2}$.**
$\binom{7}{2}=\frac{7\times6}{2}=21$.

**Étape 3 — Conclure.**
$\binom{8}{3}=\frac{8}{3}\times21=8\times7=56$.

**Étape 4 — Vérifier.**
$\binom{8}{3}=\frac{8\times7\times6}{3\times2\times1}=56$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{56}$.`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=9$ et $k=2$, on a $\binom{9}{2}=\frac{9}{2}\binom{8}{1}$.

**Étape 2 — Calculer.**
Comme $\binom{8}{1}=8$, on obtient $\binom{9}{2}=\frac{9}{2}\times8=9\times4=36$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $18$, correspond à $\frac{9}{2}\times4$ et non à $\frac{9}{2}\times8$. La proposition B, $32$, correspond à $4\times8$. La proposition D, $72$, correspond à $9\times8$, sans la division par $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $36$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\frac{7}{3}\binom{6}{2}=\frac{7}{3}\times15=35=\binom{7}{3}$ : A est vraie. B : $\frac{9}{4}\binom{8}{3}=\frac{9}{4}\times56=126=\binom{9}{4}$ : B est vraie. C : $\frac{6}{2}\binom{5}{1}=3\times5=15=\binom{6}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
D : $\frac{3}{8}\binom{7}{2}=\frac{3}{8}\times21=\frac{63}{8}\ne56=\binom{8}{3}$. La formule correcte est $\binom{8}{3}=\frac{8}{3}\binom{7}{2}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{7}{3}=\frac{7}{3}\binom{6}{2}$ », B : « $\binom{9}{4}=\frac{9}{4}\binom{8}{3}$ » et C : « $\binom{6}{2}=\frac{6}{2}\binom{5}{1}$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=12$ et $k=5$, on a $\binom{12}{5}=\frac{12}{5}\binom{11}{4}$.

**Étape 2 — Remplacer par la valeur connue.**
Comme $\binom{11}{4}=330$, on obtient $\binom{12}{5}=\frac{12}{5}\times330=12\times66=792$.

**Étape 3 — Vérifier.**
$\binom{12}{5}=\frac{12\times11\times10\times9\times8}{5\times4\times3\times2\times1}=\frac{95040}{120}=792$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{792}$.`,
    r`**Étape 1 — Identifier les bornes de validité.**
La formule d'itération $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ fait intervenir le quotient $\frac{n}{k}$ et le coefficient $\binom{n-1}{k-1}$. Elle est valable pour $1\le k\le n$ : c'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A inclut $k=0$, pour lequel $\binom{n-1}{k-1}=\binom{n-1}{-1}$ n'a pas de sens dans la formule. La proposition C exclut le cas $k=n$, où la formule reste vraie : $\binom{n}{n}=\frac{n}{n}\binom{n-1}{n-1}=1$. La proposition D est fausse pour $k>n$.

**Étape 3 — Vérifier le cas $k=n$.**
Pour $k=n$, $\frac{n}{n}\binom{n-1}{n-1}=1\times1=1=\binom{n}{n}$. Le cas $k=n$ est donc bien couvert par $1\le k\le n$.

> **Conclusion.** La bonne réponse est la proposition B : « $1\le k\le n$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $k=3$, la formule d'itération donne $\binom{n}{3}=\frac{n}{3}\binom{n-1}{2}$.

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $\binom{n}{3}=35$ et $\binom{n-1}{2}=15$, donc $35=\frac{n}{3}\times15=5n$.

**Étape 3 — Résoudre.**
$5n=35$, donc $n=7$.

**Étape 4 — Vérifier.**
Pour $n=7$, $\binom{7}{3}=35$ et $\binom{6}{2}=15$ : la formule donne bien $\frac{7}{3}\times15=35$.

> **Conclusion.** L'entier cherché est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : par symétrie, $\binom{10}{7}=\binom{10}{3}$ : A est vraie. B : $\frac{10}{3}\binom{9}{2}=\frac{10}{3}\times36=120=\binom{10}{3}$ : B est vraie. C : $\frac{10}{7}\binom{9}{6}=\frac{10}{7}\times84=120=\binom{10}{7}$ : C est vraie.

**Étape 2 — Éliminer D.**
D : $\frac{7}{10}\binom{9}{6}=\frac{7}{10}\times84=58{,}8$, qui n'est pas un entier et ne vaut pas $\binom{10}{7}=120$. La formule correcte est $\binom{10}{7}=\frac{10}{7}\binom{9}{6}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{10}{7}=\binom{10}{3}$ », B : « $\binom{10}{3}=\frac{10}{3}\binom{9}{2}$ » et C : « $\binom{10}{7}=\frac{10}{7}\binom{9}{6}$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=15$ et $k=14$, on a $\binom{15}{14}=\frac{15}{14}\binom{14}{13}$.

**Étape 2 — Calculer $\binom{14}{13}$.**
Par symétrie, $\binom{14}{13}=\binom{14}{1}=14$ : choisir $13$ éléments parmi $14$ revient à choisir le seul élément exclu.

**Étape 3 — Conclure.**
$\binom{15}{14}=\frac{15}{14}\times14=15$.

**Étape 4 — Vérifier.**
$\binom{15}{14}=\binom{15}{1}=15$. Le résultat est confirmé : choisir $14$ éléments parmi $15$ revient à choisir l'unique élément exclu, il y a donc $15$ possibilités.

> **Conclusion.** Le coefficient cherché est $\boxed{15}$.`,
    r`**Étape 1 — Examiner la formule d'itération.**
La formule d'itération s'écrit $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ pour $1\le k\le n$. Le quotient $\frac{n}{k}$ n'a pas de sens pour $k=0$.

**Étape 2 — Vérifier directement le cas $k=0$.**
Pour $k=0$, on sait que $\binom{n}{0}=1$ et $\binom{n-1}{-1}=0$ avec la convention hors des bornes. La formule donnerait une division par $0$, ce qui est impossible.

**Étape 3 — Conclure.**
La formule d'itération n'est pas valable pour $k=0$ ; le cas $k=0$ se traite à part. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=20$ et $k=18$, on a $\binom{20}{18}=\frac{20}{18}\binom{19}{17}=\frac{10}{9}\binom{19}{17}$.

**Étape 2 — Calculer $\binom{19}{17}$.**
$\binom{19}{17}=\binom{19}{2}=\frac{19\times18}{2}=171$. Donc $\binom{20}{18}=\frac{10}{9}\times171=10\times19=190$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $171$, est la valeur de $\binom{19}{17}$ et non celle de $\binom{20}{18}$. La proposition B, $1140$, correspond à $20\times57$ et non au quotient par $18$. La proposition C, $380$, est le double de $190$.

**Étape 4 — Vérifier.**
$\binom{20}{18}=\binom{20}{2}=\frac{20\times19}{2}=190$. Le résultat est confirmé.

> **Conclusion.** La bonne réponse est la proposition D : « $190$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $n=16$ et $k=14$, on a $\binom{16}{14}=\frac{16}{14}\binom{15}{13}=\frac{8}{7}\binom{15}{13}$.

**Étape 2 — Calculer $\binom{15}{13}$.**
$\binom{15}{13}=\binom{15}{2}=\frac{15\times14}{2}=105$.

**Étape 3 — Conclure.**
$\binom{16}{14}=\frac{8}{7}\times105=8\times15=120$.

**Étape 4 — Vérifier.**
$\binom{16}{14}=\binom{16}{2}=\frac{16\times15}{2}=120$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{120}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\frac{12}{5}\binom{11}{4}=\frac{12}{5}\times330=12\times66=792=\binom{12}{5}$ : A est vraie. B : par symétrie, $\binom{12}{7}=\binom{12}{5}$ : B est vraie. C : $\frac{12}{7}\binom{11}{6}=\frac{12}{7}\times462=12\times66=792=\binom{12}{7}$ : C est vraie.

**Étape 2 — Éliminer D.**
D : $\frac{7}{12}\binom{11}{6}=\frac{7}{12}\times462=269{,}5\ne792$. La formule correcte est $\binom{12}{7}=\frac{12}{7}\binom{11}{6}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{12}{5}=\frac{12}{5}\binom{11}{4}$ », B : « $\binom{12}{7}=\binom{12}{5}$ » et C : « $\binom{12}{7}=\frac{12}{7}\binom{11}{6}$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $k=2$, on a $\binom{n}{2}=\frac{n}{2}\binom{n-1}{1}=\frac{n(n-1)}{2}$.

**Étape 2 — Résoudre l'équation.**
L'équation $\binom{n}{2}=45$ devient $\frac{n(n-1)}{2}=45$, soit $n(n-1)=90$. Pour $n\ge 2$, la solution est $n=10$, car $10\times9=90$.

**Étape 3 — Vérifier.**
$\binom{10}{2}=\frac{10\times9}{2}=45$. La valeur $n=10$ convient.

> **Conclusion.** L'entier cherché est $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la formule d'itération.**
Pour $1\le k\le n$, la formule d'itération est $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$.

**Étape 2 — Identifier les données.**
Cette égalité exprime bien $\binom{n}{k}$ en fonction de $\binom{n-1}{k-1}$ : il suffit de connaître ce coefficient de la ligne précédente et de multiplier par $\frac{n}{k}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=6$ et $k=2$ : $\binom{6}{2}=\frac{6}{2}\binom{5}{1}=3\times5=15$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la formule d'itération une première fois.**
Pour $2\le k\le n$, on a $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$.

**Étape 2 — Appliquer la formule une deuxième fois.**
Comme $1\le k-1\le n-1$, on peut écrire $\binom{n-1}{k-1}=\frac{n-1}{k-1}\binom{n-2}{k-2}$. En remplaçant, on obtient $\binom{n}{k}=\frac{n}{k}\times\frac{n-1}{k-1}\binom{n-2}{k-2}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$ : c'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B utilise $\binom{n-2}{k-1}$ au lieu de $\binom{n-2}{k-2}$. La proposition C oublie le facteur $n-1$ au numérateur. La proposition D remplace $k(k-1)$ par $k^2$ au dénominateur.

**Étape 4 — Vérifier sur un exemple.**
Pour $n=6$ et $k=3$ : $\frac{6\times5}{3\times2}\binom{4}{1}=5\times4=20=\binom{6}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération une première fois.**
Pour $n=10$ et $k=3$, on a $\binom{10}{3}=\frac{10}{3}\binom{9}{2}$.

**Étape 2 — Appliquer la formule une deuxième fois.**
Pour $n=9$ et $k=2$, on a $\binom{9}{2}=\frac{9}{2}\binom{8}{1}$. Ainsi $\binom{10}{3}=\frac{10}{3}\times\frac{9}{2}\binom{8}{1}$.

**Étape 3 — Calculer.**
Comme $\binom{8}{1}=8$, on obtient $\binom{10}{3}=\frac{10}{3}\times\frac{9}{2}\times8=10\times3\times4=120$.

**Étape 4 — Vérifier.**
$\binom{10}{3}=\frac{10\times9\times8}{3\times2\times1}=120$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{120}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est la formule d'itération elle-même, valable pour $1\le k\le n$ : A est vraie. B : en multipliant les deux membres de la formule d'itération par $k$, on obtient $k\binom{n}{k}=n\binom{n-1}{k-1}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
C : en appliquant la formule d'itération deux fois (possible pour $k\ge 2$), on obtient $\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$ : C est vraie. D : le quotient correct est $\frac{n}{k}$ et non $\frac{k}{n}$ ; pour $n=5$, $k=2$, $\frac{2}{5}\binom{4}{1}=\frac{8}{5}\ne10$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ », B : « $k\binom{n}{k}=n\binom{n-1}{k-1}$ » et C : « $\binom{n}{k}=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}$ pour $k\ge 2$ ».`,
    r`**Étape 1 — Appliquer la formule d'itération.**
Pour $k=3$, on a $\binom{n}{3}=\frac{n}{3}\binom{n-1}{2}$.

**Étape 2 — Remplacer dans l'équation.**
L'équation $\binom{n}{3}=4\binom{n-1}{2}$ devient $\frac{n}{3}\binom{n-1}{2}=4\binom{n-1}{2}$. Comme $\binom{n-1}{2}\ne0$ pour $n\ge 3$, on peut diviser par $\binom{n-1}{2}$.

**Étape 3 — Résoudre.**
On obtient $\frac{n}{3}=4$, donc $n=12$.

**Étape 4 — Vérifier.**
$\binom{12}{3}=220$ et $4\binom{11}{2}=4\times55=220$. L'égalité est bien vérifiée pour $n=12$.

> **Conclusion.** L'entier cherché est $\boxed{12}$.`,
    r`**Étape 1 — Appliquer la formule d'itération avec $k=n$.**
Pour $n\ge 1$, la formule $\binom{n}{k}=\frac{n}{k}\binom{n-1}{k-1}$ avec $k=n$ donne $\binom{n}{n}=\frac{n}{n}\binom{n-1}{n-1}$.

**Étape 2 — Simplifier.**
On a $\frac{n}{n}=1$, donc $\binom{n}{n}=\binom{n-1}{n-1}$. En répétant, on arrive à $\binom{1}{1}=1$, donc $\binom{n}{n}=1$.

**Étape 3 — Vérifier.**
Pour $n=4$, $\binom{4}{4}=1$ : une partie à $4$ éléments d'un ensemble à $4$ éléments est l'ensemble tout entier. La réponse est « 1 ».

> **Conclusion.** La réponse est « 1 ».`,
  ],
  "tle-probabilites-p2-s2": [
    r`**Étape 1 — Construire la ligne 4 à partir de la ligne 3.**
La ligne 3 est $1 \quad 3 \quad 3 \quad 1$. Chaque terme de la ligne 4 est la somme de deux termes voisins de la ligne 3 : $1$, $1+3=4$, $3+3=6$, $3+1=4$, $1$. La ligne 4 est donc $1 \quad 4 \quad 6 \quad 4 \quad 1$ : c'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B, $1 \quad 4 \quad 4 \quad 4 \quad 1$, est fausse car le terme central vaut $3+3=6$ et non $4$. La proposition C est la ligne 3 elle-même. La proposition D est la ligne 5.

**Étape 3 — Vérifier.**
Les termes de la ligne 4 sont $\binom{4}{0}=1$, $\binom{4}{1}=4$, $\binom{4}{2}=6$, $\binom{4}{3}=4$, $\binom{4}{4}=1$ : la ligne est bien $1 \quad 4 \quad 6 \quad 4 \quad 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $1 \quad 4 \quad 6 \quad 4 \quad 1$ ».`,
    r`**Étape 1 — Écrire la ligne 5.**
En partant de la ligne 4, $1 \quad 4 \quad 6 \quad 4 \quad 1$, on additionne deux à deux les termes voisins : $1$, $1+4=5$, $4+6=10$, $6+4=10$, $4+1=5$, $1$. La ligne 5 est donc $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$.

**Étape 2 — Additionner les termes.**
$1+5+10+10+5+1=32$.

**Étape 3 — Vérifier.**
La somme des termes de la ligne $n$ vaut $2^n$ : ici $2^5=32$. Le résultat est confirmé.

> **Conclusion.** La somme des termes de la ligne 5 est $\boxed{32}$.`,
    r`**Étape 1 — Lire la ligne 6 du triangle de Pascal.**
La ligne 6 est $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$. Les termes correspondent dans l'ordre à $\binom{6}{0}$, $\binom{6}{1}$, $\binom{6}{2}$, $\binom{6}{3}$, $\binom{6}{4}$, $\binom{6}{5}$, $\binom{6}{6}$.

**Étape 2 — Identifier $\binom{6}{3}$.**
Le terme d'indice $3$ de la ligne 6 est le quatrième : $\binom{6}{3}=20$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$15=\binom{6}{2}=\binom{6}{4}$, $6=\binom{6}{1}=\binom{6}{5}$ et $10$ n'apparaît pas dans la ligne 6 (c'est $\binom{5}{2}$). Seul $20$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $20$ ».`,
    r`**Étape 1 — Écrire la ligne 5.**
La ligne 5 du triangle de Pascal est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$.

**Étape 2 — Vérifier A, B et C.**
Les nombres $10$, $5$ et $1$ figurent bien dans cette ligne : A, B et C sont vraies.

**Étape 3 — Éliminer D.**
Le nombre $15$ n'apparaît pas dans la ligne 5 : il apparaît dans la ligne 6, où $\binom{6}{2}=15$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $10$ », B : « $5$ » et C : « $1$ ».`,
    r`**Étape 1 — Écrire la ligne 6.**
En partant de la ligne 5, $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$, on additionne deux à deux les termes voisins : $1$, $1+5=6$, $5+10=15$, $10+10=20$, $10+5=15$, $5+1=6$, $1$. La ligne 6 est donc $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$.

**Étape 2 — Repérer $\binom{6}{2}$.**
Les indices commencent à $0$ : le terme $\binom{6}{2}$ est le troisième terme de la ligne 6 (indice $2$) : c'est $15$.

**Étape 3 — Vérifier.**
$\binom{6}{2}=\frac{6\times5}{2}=15$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer la règle du triangle de Pascal.**
Dans le triangle de Pascal, chaque terme est la somme des deux termes situés juste au-dessus de lui dans la ligne précédente. Pour obtenir $\binom{7}{3}$, on additionne donc $\binom{6}{3}$ et $\binom{6}{2}$ : c'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
La proposition A additionne $\binom{6}{2}$ et $\binom{6}{1}$, ce qui donne $\binom{7}{2}$. La proposition B additionne $\binom{6}{3}$ et $\binom{6}{4}$, qui sont deux termes de la même ligne 6 : cela ne correspond pas à la règle. La proposition D additionne deux fois le même terme $\binom{6}{3}$.

**Étape 3 — Vérifier.**
$\binom{6}{3}=20$ et $\binom{6}{2}=15$, donc $\binom{6}{3}+\binom{6}{2}=35=\binom{7}{3}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{6}{3}$ et $\binom{6}{2}$ ».`,
    r`**Étape 1 — Construire la ligne 7.**
La ligne 6 est $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$. En additionnant deux à deux les termes voisins, on obtient la ligne 7 : $1 \quad 7 \quad 21 \quad 35 \quad 35 \quad 21 \quad 7 \quad 1$.

**Étape 2 — Repérer $\binom{7}{4}$.**
Le terme $\binom{7}{4}$ est le cinquième terme de la ligne 7 (indice $4$) : c'est $35$.

**Étape 3 — Vérifier.**
$\binom{7}{4}=\frac{7\times6\times5}{4\times3\times2}=35$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{35}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\binom{5}{2}+\binom{5}{1}=10+5=15=\binom{6}{2}$ : A est vraie. B : $\binom{5}{4}+\binom{5}{3}=5+10=15=\binom{6}{4}$ : B est vraie. C : $\binom{4}{2}+\binom{4}{1}=6+4=10=\binom{5}{2}$ : C est vraie.

**Étape 2 — Éliminer D.**
D : $\binom{5}{3}+\binom{5}{4}=10+5=15$, alors que $\binom{6}{3}=20$. La relation correcte serait $\binom{6}{3}=\binom{5}{3}+\binom{5}{2}=10+10=20$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{6}{2}=\binom{5}{2}+\binom{5}{1}$ », B : « $\binom{6}{4}=\binom{5}{4}+\binom{5}{3}$ » et C : « $\binom{5}{2}=\binom{4}{2}+\binom{4}{1}$ ».`,
    r`**Étape 1 — Additionner les termes de la ligne 6.**
On additionne pas à pas : $1+6=7$, $7+15=22$, $22+20=42$, $42+15=57$, $57+6=63$ et $63+1=64$. La somme vaut donc $64$.

**Étape 2 — Vérifier par la formule de la somme.**
La somme des termes de la ligne $n$ vaut $2^n$. Pour $n=6$, $2^6=64$.

**Étape 3 — Contrôler par symétrie.**
Les termes se regroupent en $2\times(1+6+15)+20=2\times22+20=64$. Le résultat est confirmé.

> **Conclusion.** La somme des termes de la ligne 6 est $\boxed{64}$.`,
    r`**Étape 1 — Observer les premières lignes.**
Ligne 0 : $1$. Ligne 1 : $1 \quad 1$. Ligne 2 : $1 \quad 2 \quad 1$. Ligne 3 : $1 \quad 3 \quad 3 \quad 1$. Chaque ligne commence par le nombre $1$.

**Étape 2 — Justifier.**
Le premier terme de la ligne $n$ est $\binom{n}{0}=1$ : il y a une seule partie à $0$ élément dans un ensemble à $n$ éléments, la partie vide.

**Étape 3 — Conclure.**
Le premier terme de chaque ligne est donc $1$. La réponse est « 1 ».

> **Conclusion.** La réponse est « 1 ».`,
    r`**Étape 1 — Interpréter la symétrie.**
Dans le triangle de Pascal, la ligne $n$ se lit de façon symétrique : le terme $\binom{n}{k}$ est égal au terme $\binom{n}{n-k}$. Par exemple, la ligne 5 est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est la relation de Pascal, qui explique la construction du triangle, pas sa symétrie. La proposition B est la formule d'itération. La proposition C est fausse en général : pour $n=5$ et $k=3$, $3\binom{5}{2}=30\ne10=\binom{5}{3}$.

**Étape 3 — Vérifier.**
$\binom{5}{1}=5=\binom{5}{4}$ et $\binom{5}{2}=10=\binom{5}{3}$ : la ligne 5 est bien symétrique.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{n}{k}=\binom{n}{n-k}$ ».`,
    r`**Étape 1 — Construire la ligne 8.**
La ligne 7 est $1 \quad 7 \quad 21 \quad 35 \quad 35 \quad 21 \quad 7 \quad 1$. En additionnant deux à deux les termes voisins, on obtient la ligne 8 : $1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1$.

**Étape 2 — Repérer $\binom{8}{3}$.**
Le terme $\binom{8}{3}$ est le quatrième terme de la ligne 8 (indice $3$) : c'est $56$.

**Étape 3 — Vérifier.**
$\binom{8}{3}=\frac{8\times7\times6}{3\times2\times1}=56$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{56}$.`,
    r`**Étape 1 — Vérifier A et B.**
Chaque ligne commence et se termine par $1$ : ce sont $\binom{n}{0}=1$ et $\binom{n}{n}=1$. A est vraie. Par construction, chaque terme est la somme des deux termes situés juste au-dessus de lui dans la ligne précédente : c'est la relation de Pascal. B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La ligne $n$ contient les coefficients $\binom{n}{0}$, $\binom{n}{1}$, ..., $\binom{n}{n}$, soit $n+1$ termes : C est vraie. La ligne $n$ ne contient donc pas $n$ termes, sauf cas particulier : D est fausse. Par exemple, la ligne 4 contient $5$ termes.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Chaque ligne commence et se termine par $1$ », B : « Chaque terme est la somme des deux termes situés juste au-dessus de lui dans la ligne précédente » et C : « La ligne $n$ contient $n+1$ termes ».`,
    r`**Étape 1 — Compter les termes de la ligne $n$.**
La ligne $n$ du triangle de Pascal contient les coefficients $\binom{n}{0}$, $\binom{n}{1}$, ..., $\binom{n}{n}$.

**Étape 2 — Appliquer à $n=10$.**
Les indices vont de $0$ à $10$, soit $10-0+1=11$ termes.

**Étape 3 — Vérifier sur un exemple.**
La ligne 4 contient $1 \quad 4 \quad 6 \quad 4 \quad 1$, soit $5=4+1$ termes. Pour $n=10$, on obtient bien $11$ termes.

> **Conclusion.** La ligne 10 compte $\boxed{11}$ termes.`,
    r`**Étape 1 — Écrire la ligne 4.**
La ligne 4 du triangle de Pascal est $1 \quad 4 \quad 6 \quad 4 \quad 1$. Elle contient $5$ termes, numérotés de l'indice $0$ à l'indice $4$.

**Étape 2 — Repérer le terme central.**
Le terme central est le troisième terme, situé au milieu des cinq termes : c'est $6=\binom{4}{2}$. Les deux termes qui l'encadrent sont $4$ et $4$, égaux par symétrie.

**Étape 3 — Conclure.**
Le nombre $6$ est bien le terme central de la ligne 4. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Exprimer $L_n$ à l'aide de la ligne précédente.**
La ligne $n$ s'obtient en additionnant deux à deux les termes de la ligne $n-1$. Chaque terme de la ligne $n-1$ est donc compté deux fois dans la somme $L_n$ (une fois dans la somme avec son voisin de droite, une fois avec son voisin de gauche). Ainsi $L_n=2L_{n-1}$ : c'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B donnerait $L_2=L_1+1=3$ alors que la ligne 2 vaut $1+2+1=4$. La proposition C donnerait $L_3=L_2^2=16$ alors que la ligne 3 vaut $8$. La proposition D donnerait $L_3=L_2+3=7$ alors que la ligne 3 vaut $8$.

**Étape 3 — Vérifier.**
$L_0=1$, $L_1=2$, $L_2=4$, $L_3=8$ : on a bien $L_n=2L_{n-1}$ à chaque fois, et $L_n=2^n$.

> **Conclusion.** La bonne réponse est la proposition A : « $L_n=2L_{n-1}$ ».`,
    r`**Étape 1 — Construire la ligne 8.**
La ligne 7 est $1 \quad 7 \quad 21 \quad 35 \quad 35 \quad 21 \quad 7 \quad 1$. En additionnant deux à deux les termes voisins, on obtient la ligne 8 : $1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1$.

**Étape 2 — Repérer $\binom{8}{4}$.**
Le terme $\binom{8}{4}$ est le cinquième terme de la ligne 8 (indice $4$) : c'est $70$.

**Étape 3 — Vérifier.**
$\binom{8}{4}=\frac{8\times7\times6\times5}{4\times3\times2\times1}=70$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{70}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\binom{6}{2}+\binom{6}{1}=15+6=21=\binom{7}{2}$ : A est vraie. B : $\binom{7}{4}+\binom{7}{3}=35+35=70=\binom{8}{4}$ : B est vraie. C : $\binom{6}{5}+\binom{6}{4}=6+15=21=\binom{7}{5}$ : C est vraie.

**Étape 2 — Éliminer D.**
D : $\binom{7}{3}+\binom{7}{4}=35+35=70$, alors que $\binom{8}{3}=56$. La relation correcte serait $\binom{8}{3}=\binom{7}{3}+\binom{7}{2}=35+21=56$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{7}{2}=\binom{6}{2}+\binom{6}{1}$ », B : « $\binom{8}{4}=\binom{7}{4}+\binom{7}{3}$ » et C : « $\binom{7}{5}=\binom{6}{5}+\binom{6}{4}$ ».`,
    r`**Étape 1 — Construire la ligne 9.**
La ligne 8 est $1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1$. En additionnant deux à deux les termes voisins, on obtient la ligne 9 : $1 \quad 9 \quad 36 \quad 84 \quad 126 \quad 126 \quad 84 \quad 36 \quad 9 \quad 1$.

**Étape 2 — Repérer le quatrième terme.**
Le quatrième terme de la ligne 9 est $\binom{9}{3}=84$.

**Étape 3 — Vérifier.**
$\binom{9}{3}=\frac{9\times8\times7}{3\times2\times1}=84$. Le résultat est confirmé.

> **Conclusion.** Le quatrième terme de la ligne 9 est $\boxed{84}$.`,
    r`**Étape 1 — Écrire la ligne 5.**
La ligne 5 du triangle de Pascal est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$.

**Étape 2 — Chercher le nombre $12$.**
Les nombres présents sont $1$, $5$ et $10$ : le nombre $12$ n'y figure pas. Le nombre $12$ n'apparaît d'ailleurs dans aucune ligne avant la ligne 12, où $\binom{12}{1}=12$.

**Étape 3 — Conclure.**
La ligne 5 ne contient pas le nombre $12$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "tle-probabilites-p2-s3": [
    r`**Étape 1 — Énoncer la formule du binôme de Newton.**
Pour tout entier $n\ge 0$ et tous réels $a$, $b$, on a $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B écrit $a^k b^k$ : les exposants ne totalisent pas $n$. La proposition C écrit $a^{n-k}b^{n-k}$ : les exposants totalisent $2n-2k$, qui n'est pas toujours $n$. La proposition D utilise $\binom{k}{n}$ au lieu de $\binom{n}{k}$, ce qui n'a pas de sens pour $k<n$.

**Étape 3 — Vérifier pour $n=2$.**
La formule donne $(a+b)^2=\binom{2}{0}b^2+\binom{2}{1}ab+\binom{2}{2}a^2=b^2+2ab+a^2$. Le développement est correct.

> **Conclusion.** La bonne réponse est la proposition A : « $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=3$, $a=1$ et $b=x$, la formule du binôme donne $(1+x)^3=\sum_{k=0}^{3}\binom{3}{k}1^{3-k}x^k=\sum_{k=0}^{3}\binom{3}{k}x^k$.

**Étape 2 — Identifier le terme en $x^2$.**
Le terme en $x^2$ correspond à $k=2$ : son coefficient est $\binom{3}{2}=3$.

**Étape 3 — Vérifier par le développement.**
$(1+x)^3=1+3x+3x^2+x^3$. Le coefficient de $x^2$ est bien $3$.

> **Conclusion.** Le coefficient cherché est $\boxed{3}$.`,
    r`**Étape 1 — Écrire le terme général.**
Dans le développement de $(a+b)^5$, le terme correspondant à l'indice $k$ est $\binom{5}{k}a^k b^{5-k}$.

**Étape 2 — Identifier $k$.**
Pour le terme $a^2b^3$, on a $k=2$ et $5-k=3$. Son coefficient est donc $\binom{5}{2}=10$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
$5=\binom{5}{1}=\binom{5}{4}$ est le coefficient de $a^4b$ et de $ab^4$. $20$ n'apparaît pas dans la ligne 5. $15$ n'apparaît pas non plus dans la ligne 5 (c'est $\binom{6}{2}$). Seul $10$ convient.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Développer $(a+b)^4$.**
La formule du binôme donne $(a+b)^4=\sum_{k=0}^{4}\binom{4}{k}a^k b^{4-k}$, soit les coefficients $\binom{4}{0}=1$, $\binom{4}{1}=4$, $\binom{4}{2}=6$, $\binom{4}{3}=4$, $\binom{4}{4}=1$.

**Étape 2 — Vérifier A, B et C.**
Les nombres $4$, $6$ et $1$ figurent bien parmi ces coefficients : A, B et C sont vraies.

**Étape 3 — Éliminer D.**
Le nombre $8$ n'apparaît pas dans le développement de $(a+b)^4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $4$ », B : « $6$ » et C : « $1$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=6$, le terme d'indice $k$ dans le développement de $(a+b)^6$ est $\binom{6}{k}a^k b^{6-k}$.

**Étape 2 — Identifier $k$.**
Le terme $c\,a^3b^3$ correspond à $k=3$ : son coefficient est $c=\binom{6}{3}$.

**Étape 3 — Calculer.**
$\binom{6}{3}=\frac{6\times5\times4}{3\times2\times1}=20$.

**Étape 4 — Vérifier.**
La ligne 6 du triangle de Pascal est $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$ : le terme central est bien $20$.

> **Conclusion.** Le coefficient cherché est $\boxed{20}$.`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=5$, $a=1$ et $b=x$, on a $(1+x)^5=\sum_{k=0}^{5}\binom{5}{k}x^k$. Le terme en $x^2$ correspond à $k=2$.

**Étape 2 — Calculer le coefficient.**
Le coefficient de $x^2$ est $\binom{5}{2}=\frac{5\times4}{2}=10$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$5=\binom{5}{1}$ est le coefficient de $x$. $20$ n'apparaît pas dans la ligne 5. $15$ est $\binom{6}{2}$ et n'apparaît pas dans la ligne 5. Seul $10$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=3$, $a=2x$ et $b=1$, la formule du binôme donne $(2x+1)^3=\sum_{k=0}^{3}\binom{3}{k}(2x)^k$.

**Étape 2 — Identifier le terme en $x^2$.**
Le terme en $x^2$ correspond à $k=2$ : son coefficient est $\binom{3}{2}\times2^2=3\times4=12$.

**Étape 3 — Vérifier par le développement.**
$(2x+1)^3=(2x)^3+3(2x)^2+3(2x)+1=8x^3+12x^2+6x+1$. Le coefficient de $x^2$ est bien $12$.

> **Conclusion.** Le coefficient cherché est $\boxed{12}$.`,
    r`**Étape 1 — Écrire le terme général.**
Dans le développement de $(a+b)^5$, le terme d'indice $k$ est $\binom{5}{k}a^k b^{5-k}$.

**Étape 2 — Vérifier A, B et C.**
A : pour $k=5$, le coefficient de $a^5$ est $\binom{5}{5}=1$ : A est vraie. B : pour $k=3$, le coefficient de $a^3b^2$ est $\binom{5}{3}=10$ : B est vraie. C : pour $k=2$, le coefficient de $a^2b^3$ est $\binom{5}{2}=10$ : C est vraie.

**Étape 3 — Éliminer D.**
D : pour $k=4$, le coefficient de $a^4b$ est $\binom{5}{4}=5$ et non $4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le coefficient de $a^5$ est $1$ », B : « Le coefficient de $a^3b^2$ est $10$ » et C : « Le coefficient de $a^2b^3$ est $10$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=5$, $a=x$ et $b=2$, on a $(x+2)^5=\sum_{k=0}^{5}\binom{5}{k}x^k 2^{5-k}$.

**Étape 2 — Identifier le terme en $x^3$.**
Le terme en $x^3$ correspond à $k=3$ : son coefficient est $\binom{5}{3}\times2^{5-3}=\binom{5}{3}\times2^2$.

**Étape 3 — Calculer.**
$\binom{5}{3}=10$ et $2^2=4$, donc le coefficient vaut $10\times4=40$.

**Étape 4 — Vérifier.**
Le terme correspondant est $40x^3$ : en développant, on retrouve bien $x^5+10x^4+40x^3+80x^2+80x+32$.

> **Conclusion.** Le coefficient cherché est $\boxed{40}$.`,
    r`**Étape 1 — Compter les valeurs de $k$.**
Dans la formule $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, l'indice $k$ prend toutes les valeurs entières de $0$ à $n$.

**Étape 2 — Compter les termes.**
Il y a donc $n-0+1=n+1$ valeurs de $k$, donc $n+1$ termes avant simplification.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=2$, $(a+b)^2=a^2+2ab+b^2$ contient $3=2+1$ termes. La réponse est « $n+1$ ».

> **Conclusion.** La réponse est « $n+1$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=5$, $a=2x$ et $b=-1$, on a $(2x-1)^5=\sum_{k=0}^{5}\binom{5}{k}(2x)^k(-1)^{5-k}$.

**Étape 2 — Calculer le coefficient de $x^2$.**
Le terme en $x^2$ correspond à $k=2$ : son coefficient est $\binom{5}{2}\times2^2\times(-1)^{5-2}=10\times4\times(-1)^3=-40$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
$40$ est le coefficient sans le signe. $80$ correspond à $10\times8$ et $-80$ à $-10\times8$ : ces valeurs ne tiennent pas compte de $2^2=4$. Seul $-40$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-40$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=6$, $a=x$ et $b=\frac{1}{x}$, on a $(x+\frac{1}{x})^6=\sum_{k=0}^{6}\binom{6}{k}x^k(\frac{1}{x})^{6-k}=\sum_{k=0}^{6}\binom{6}{k}x^{2k-6}$.

**Étape 2 — Identifier $k$.**
L'exposant de $x$ vaut $2$ lorsque $2k-6=2$, soit $2k=8$, donc $k=4$.

**Étape 3 — Calculer le coefficient.**
Le coefficient de $x^2$ est $\binom{6}{4}=\binom{6}{2}=15$.

**Étape 4 — Vérifier.**
Pour $k=4$, le terme est $\binom{6}{4}x^4\times\frac{1}{x^2}=15x^2$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{15}$.`,
    r`**Étape 1 — Développer $(x+1)^4$.**
La formule du binôme donne $(x+1)^4=\sum_{k=0}^{4}\binom{4}{k}x^k=\binom{4}{0}+\binom{4}{1}x+\binom{4}{2}x^2+\binom{4}{3}x^3+\binom{4}{4}x^4=x^4+4x^3+6x^2+4x+1$. A est vraie et le coefficient de $x^2$ est $6$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La somme des coefficients vaut $1+4+6+4+1=16=2^4$ : C est vraie. Le coefficient de $x^3$ est $4$ et non $3$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(x+1)^4=x^4+4x^3+6x^2+4x+1$ », B : « Le coefficient de $x^2$ est $6$ » et C : « La somme des coefficients vaut $16$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=4$, $a=2x$ et $b=3$, on a $(2x+3)^4=\sum_{k=0}^{4}\binom{4}{k}(2x)^k 3^{4-k}$.

**Étape 2 — Identifier le terme en $x^3$.**
Le terme en $x^3$ correspond à $k=3$ : son coefficient est $\binom{4}{3}\times2^3\times3^{4-3}$.

**Étape 3 — Calculer.**
$\binom{4}{3}=4$, $2^3=8$ et $3^1=3$, donc le coefficient vaut $4\times8\times3=96$.

**Étape 4 — Vérifier.**
Le terme correspondant est $96x^3$. En développant, on obtient $16x^4+96x^3+216x^2+216x+81$ : le coefficient de $x^3$ est bien $96$.

> **Conclusion.** Le coefficient cherché est $\boxed{96}$.`,
    r`**Étape 1 — Écrire le terme général.**
Dans le développement de $(a+b)^n$, le terme d'indice $k$ est $\binom{n}{k}a^k b^{n-k}$.

**Étape 2 — Remplacer $k$ par $n$.**
Pour $k=n$, le terme est $\binom{n}{n}a^n b^{n-n}=\binom{n}{n}a^n\times b^0=a^n$, car $\binom{n}{n}=1$ et $b^0=1$.

**Étape 3 — Lire l'exposant de $a$.**
Dans ce terme $a^n$, l'exposant de $a$ est donc $n$. On vérifie que la somme des exposants vaut bien $n+0=n$.

**Étape 4 — Vérifier sur un exemple.**
Pour $n=3$, le dernier terme de $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ est bien $a^3$ : l'exposant de $a$ vaut $3=n$. La réponse est « $n$ ».

> **Conclusion.** La réponse est « $n$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=6$, $a=x^2$ et $b=\frac{1}{x}$, on a $(x^2+\frac{1}{x})^6=\sum_{k=0}^{6}\binom{6}{k}(x^2)^k(\frac{1}{x})^{6-k}=\sum_{k=0}^{6}\binom{6}{k}x^{3k-6}$.

**Étape 2 — Identifier $k$.**
L'exposant de $x$ vaut $3$ lorsque $3k-6=3$, soit $3k=9$, donc $k=3$.

**Étape 3 — Calculer le coefficient.**
Le coefficient de $x^3$ est $\binom{6}{3}=20$. C'est la proposition A.

**Étape 4 — Éliminer les autres propositions.**
$15=\binom{6}{2}=\binom{6}{4}$ correspondrait à $k=2$ ou $k=4$, donc à $x^0$ ou $x^6$. $6=\binom{6}{1}$ et $30$ ne correspondent pas à $k=3$. Seul $20$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $20$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=5$, $a=x^2$ et $b=2$, on a $(x^2+2)^5=\sum_{k=0}^{5}\binom{5}{k}(x^2)^k 2^{5-k}=\sum_{k=0}^{5}\binom{5}{k}2^{5-k}x^{2k}$.

**Étape 2 — Identifier $k$.**
L'exposant de $x$ vaut $4$ lorsque $2k=4$, donc $k=2$.

**Étape 3 — Calculer le coefficient.**
Le coefficient de $x^4$ est $\binom{5}{2}\times2^{5-2}=10\times2^3=10\times8=80$.

**Étape 4 — Vérifier.**
Pour $k=2$, le terme est $\binom{5}{2}(x^2)^2\times2^3=10\times8\times x^4=80x^4$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{80}$.`,
    r`**Étape 1 — Écrire le terme général.**
Dans le développement de $(1+x)^6$, le coefficient de $x^k$ est $\binom{6}{k}$.

**Étape 2 — Vérifier A, B et C.**
A : le coefficient de $x^2$ est $\binom{6}{2}=15$ : A est vraie. B : le coefficient de $x^3$ est $\binom{6}{3}=20$ : B est vraie. C : le coefficient de $x^4$ est $\binom{6}{4}=\binom{6}{2}=15$ : C est vraie.

**Étape 3 — Éliminer D.**
D : le coefficient de $x^5$ est $\binom{6}{5}=\binom{6}{1}=6$ et non $5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le coefficient de $x^2$ dans $(1+x)^6$ est $15$ », B : « Le coefficient de $x^3$ dans $(1+x)^6$ est $20$ » et C : « Le coefficient de $x^4$ dans $(1+x)^6$ est $15$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=6$, $a=x$ et $b=\frac{2}{x}$, on a $(x+\frac{2}{x})^6=\sum_{k=0}^{6}\binom{6}{k}x^k(\frac{2}{x})^{6-k}=\sum_{k=0}^{6}\binom{6}{k}2^{6-k}x^{2k-6}$.

**Étape 2 — Identifier $k$.**
L'exposant de $x$ vaut $2$ lorsque $2k-6=2$, soit $2k=8$, donc $k=4$.

**Étape 3 — Calculer le coefficient.**
Le coefficient de $x^2$ est $\binom{6}{4}\times2^{6-4}=15\times2^2=15\times4=60$.

**Étape 4 — Vérifier.**
Pour $k=4$, le terme est $\binom{6}{4}x^4\times(\frac{2}{x})^2=15\times4\times x^2=60x^2$. Le résultat est confirmé.

> **Conclusion.** Le coefficient cherché est $\boxed{60}$.`,
    r`**Étape 1 — Écrire les coefficients binomiaux.**
Dans le développement de $(a+b)^n$, les coefficients sont $\binom{n}{0}$, $\binom{n}{1}$, ..., $\binom{n}{n}$.

**Étape 2 — Utiliser la symétrie.**
Pour tout $k$ tel que $0\le k\le n$, on a $\binom{n}{k}=\binom{n}{n-k}$ : choisir $k$ éléments parmi $n$ revient à choisir les $n-k$ éléments exclus.

**Étape 3 — Conclure.**
Les coefficients binomiaux sont bien symétriques. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
  ],
  "tle-probabilites-p2-s4": [
    r`**Étape 1 — Utiliser la formule du binôme avec $a=b=1$.**
En prenant $a=1$ et $b=1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on obtient $(1+1)^n=\sum_{k=0}^{n}\binom{n}{k}1^k 1^{n-k}$, soit $\sum_{k=0}^{n}\binom{n}{k}=2^n$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B, $2^{n-1}$, est la moitié de la somme : c'est le nombre de parties de cardinal pair (ou impair), pas le total. La proposition C, $n^2$, est fausse pour $n=3$ : la somme vaut $8$ alors que $3^2=9$. La proposition D, $2n$, est fausse pour $n=3$ : $2\times3=6\ne8$.

**Étape 3 — Vérifier pour $n=3$.**
$\binom{3}{0}+\binom{3}{1}+\binom{3}{2}+\binom{3}{3}=1+3+3+1=8=2^3$.

> **Conclusion.** La bonne réponse est la proposition A : « $2^n$ ».`,
    r`**Étape 1 — Reconnaître la somme des coefficients binomiaux.**
Pour tout $n\ge 0$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$ (formule du binôme avec $a=b=1$).

**Étape 2 — Appliquer à $n=5$.**
$\sum_{k=0}^{5}\binom{5}{k}=2^5=32$.

**Étape 3 — Vérifier par le triangle de Pascal.**
La ligne 5 est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$, et $1+5+10+10+5+1=32$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{32}$.`,
    r`**Étape 1 — Utiliser la formule du binôme avec $a=1$ et $b=-1$.**
En prenant $a=1$ et $b=-1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on obtient $(1-1)^n=\sum_{k=0}^{n}\binom{n}{k}1^k(-1)^{n-k}$. En posant $j=n-k$, cela s'écrit $\sum_{j=0}^{n}(-1)^j\binom{n}{j}$. Pour $n\ge 1$, $(1-1)^n=0^n=0$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A, $2^n$, est la somme sans le signe alterné. La proposition C, $1$, est la valeur pour $n=0$ seulement. La proposition D, $2^{n-1}$, est le nombre de parties de cardinal pair.

**Étape 3 — Vérifier pour $n=3$.**
$\binom{3}{0}-\binom{3}{1}+\binom{3}{2}-\binom{3}{3}=1-3+3-1=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en prenant $a=b=1$ dans la formule du binôme, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$ : A est vraie. B : en prenant $a=1$ et $b=-1$, on obtient $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0$ pour $n\ge 1$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
C : pour $k\ge 1$, $k\binom{n}{k}=n\binom{n-1}{k-1}$, donc $\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}$ : C est vraie. D : pour $n=3$, la somme vaut $8$ alors que $3^2=9$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sum_{k=0}^{n}\binom{n}{k}=2^n$ », B : « $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ » et C : « $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$ ».`,
    r`**Étape 1 — Utiliser la formule $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$.**
Pour $n\ge 1$, on a $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$.

**Étape 2 — Appliquer à $n=5$.**
$\sum_{k=0}^{5}k\binom{5}{k}=5\times2^{5-1}=5\times2^4=5\times16=80$.

**Étape 3 — Vérifier par le calcul direct.**
La ligne 5 est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$. On calcule $0\times1+1\times5+2\times10+3\times10+4\times5+5\times1=0+5+20+30+20+5=80$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{80}$.`,
    r`**Étape 1 — Relier les parties de cardinal pair à une somme.**
Le nombre de parties de cardinal pair est $\binom{n}{0}+\binom{n}{2}+\binom{n}{4}+\cdots$. Le nombre de parties de cardinal impair est $\binom{n}{1}+\binom{n}{3}+\binom{n}{5}+\cdots$.

**Étape 2 — Utiliser la somme alternée.**
Pour $n\ge 1$, $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$, donc la somme des termes d'indice pair est égale à la somme des termes d'indice impair. Comme leur somme totale vaut $2^n$, chacune vaut $\frac{2^n}{2}=2^{n-1}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions et vérifier.**
$2^n$ est le nombre total de parties. $2^{n-2}$ est faux : pour $n=2$, il y a $2$ parties de cardinal pair ($\emptyset$ et $\{a;b\}$), alors que $2^0=1$. $n$ est faux pour $n=3$ : les parties de cardinal pair sont $\emptyset$, $\{a;b\}$, $\{a;c\}$, $\{b;c\}$, soit $4=2^2$ parties.

> **Conclusion.** La bonne réponse est la proposition C : « $2^{n-1}$ ».`,
    r`**Étape 1 — Reconnaître la somme des termes d'indice pair.**
La somme $\binom{8}{0}+\binom{8}{2}+\binom{8}{4}+\binom{8}{6}+\binom{8}{8}$ est la somme des coefficients binomiaux de la ligne 8 d'indice pair.

**Étape 2 — Utiliser la conséquence du binôme.**
Pour $n\ge 1$, la somme des termes d'indice pair vaut $2^{n-1}$. Ici $n=8$, donc la somme vaut $2^7=128$.

**Étape 3 — Vérifier par le triangle de Pascal.**
La ligne 8 est $1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1$. Les termes d'indice pair donnent $1+28+70+28+1=128$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{128}$.`,
    r`**Étape 1 — Vérifier A et B.**
La somme alternée $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ pour $n\ge 1$ signifie que la somme des termes d'indice pair égale celle des termes d'indice impair : il y a donc autant de parties de cardinal pair que de cardinal impair. A est vraie. Leur somme totale vaut $2^n$, donc chacune vaut $\frac{2^n}{2}=2^{n-1}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Le nombre total de parties d'un ensemble à $n$ éléments est $\sum_{k=0}^{n}\binom{n}{k}=2^n$ : C est vraie. Le nombre de parties de cardinal impair vaut $2^{n-1}$ et non $2^n$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il y a autant de parties de cardinal pair que de cardinal impair », B : « Le nombre de parties de cardinal pair est $2^{n-1}$ » et C : « Le nombre total de parties est $2^n$ ».`,
    r`**Étape 1 — Reconnaître la somme alternée.**
Pour $n\ge 1$, la formule du binôme avec $a=1$ et $b=-1$ donne $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0$.

**Étape 2 — Appliquer à $n=6$.**
Comme $6\ge 1$, on obtient $\sum_{k=0}^{6}(-1)^k\binom{6}{k}=0$.

**Étape 3 — Vérifier par le calcul direct.**
La ligne 6 est $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$. En alternant les signes : $1-6+15-20+15-6+1=0$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la formule du binôme.**
En prenant $a=1$ et $b=-1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on obtient $\sum_{k=0}^{n}(-1)^{n-k}\binom{n}{k}=(1-1)^n=0$ pour $n\ge 1$.

**Étape 2 — Changer d'indice.**
En posant $j=n-k$, la somme devient $\sum_{j=0}^{n}(-1)^j\binom{n}{j}$, qui vaut donc $0$ pour $n\ge 1$.

**Étape 3 — Conclure.**
Pour $n\ge 1$, la somme alternée est nulle. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Utiliser la formule $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Pour $k\ge 1$, on a $k\binom{n}{k}=n\binom{n-1}{k-1}$. En sommant pour $k$ de $1$ à $n$ : $\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A, $n\,2^n$, est le double du résultat. La proposition B, $2^{n-1}$, oublie le facteur $n$. La proposition C, $n^2\,2^{n-1}$, est fausse : pour $n=2$, la somme vaut $0\times1+1\times2+2\times1=4=2\times2^1$, alors que $n^2\,2^{n-1}=4\times2=8$.

**Étape 3 — Vérifier pour $n=3$.**
$0\times1+1\times3+2\times3+3\times1=0+3+6+3=12=3\times2^2$.

> **Conclusion.** La bonne réponse est la proposition D : « $n\,2^{n-1}$ ».`,
    r`**Étape 1 — Utiliser la formule $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$.**
Pour $n\ge 1$, on a $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$.

**Étape 2 — Appliquer à $n=10$.**
$\sum_{k=0}^{10}k\binom{10}{k}=10\times2^{10-1}=10\times2^9=10\times512=5120$.

**Étape 3 — Contrôler l'ordre de grandeur.**
La somme des coefficients vaut $2^{10}=1024$ et le cardinal moyen d'une partie est $\frac{10}{2}=5$, donc la somme des $k\binom{10}{k}$ vaut $5\times1024=5120$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{5120}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la somme des coefficients de la ligne 10 d'indice pair vaut $2^{10-1}=2^9=512$ : A est vraie. B : la somme des coefficients d'indice impair vaut elle aussi $2^9=512$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
C : la somme de tous les coefficients de la ligne 10 vaut $2^{10}=1024$ : C est vraie. D : par symétrie $\binom{10}{10-k}=\binom{10}{k}$, donc $\sum_{k=0}^{10}k\binom{10}{10-k}=\sum_{k=0}^{10}k\binom{10}{k}=10\times2^9=5120$, et non $10\times2^{10}=10240$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\binom{10}{0}+\binom{10}{2}+\cdots+\binom{10}{10}=512$ », B : « $\binom{10}{1}+\binom{10}{3}+\cdots+\binom{10}{9}=512$ » et C : « $\sum_{k=0}^{10}\binom{10}{k}=1024$ ».`,
    r`**Étape 1 — Utiliser la somme des coefficients binomiaux.**
Pour tout $n\ge 0$, $\sum_{k=0}^{n}\binom{n}{k}=2^n$. L'équation devient donc $2^n=64$.

**Étape 2 — Résoudre.**
On sait que $2^6=64$, donc $n=6$.

**Étape 3 — Vérifier.**
La ligne 6 est $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$ et sa somme vaut $1+6+15+20+15+6+1=64$. La valeur $n=6$ convient.

> **Conclusion.** L'entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $n\ge 1$, le nombre de parties de cardinal pair d'un ensemble à $n$ éléments est $2^{n-1}$.

**Étape 2 — Appliquer à $n=5$.**
On obtient $2^{5-1}=2^4=16$.

**Étape 3 — Vérifier par le triangle de Pascal.**
La ligne 5 est $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$. Les termes d'indice pair donnent $\binom{5}{0}+\binom{5}{2}+\binom{5}{4}=1+10+5=16$. La réponse est « 16 ».

> **Conclusion.** La réponse est « 16 ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=10$, $a=x$ et $b=\frac{1}{x}$, on a $(x+\frac{1}{x})^{10}=\sum_{k=0}^{10}\binom{10}{k}x^k(\frac{1}{x})^{10-k}=\sum_{k=0}^{10}\binom{10}{k}x^{2k-10}$.

**Étape 2 — Identifier $k$.**
L'exposant de $x$ vaut $2$ lorsque $2k-10=2$, soit $2k=12$, donc $k=6$.

**Étape 3 — Calculer le coefficient.**
Le coefficient de $x^2$ est $\binom{10}{6}=\binom{10}{4}=210$. C'est la proposition A.

**Étape 4 — Éliminer les autres propositions.**
$120=\binom{10}{3}=\binom{10}{7}$ correspondrait à $k=3$ ou $k=7$, donc à $x^{-4}$ ou $x^4$. $252=\binom{10}{5}$ correspond à $k=5$, donc au terme constant. $45=\binom{10}{2}$ correspond à $k=2$, donc à $x^{-6}$. Seul $210$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $210$ ».`,
    r`**Étape 1 — Écrire le terme général.**
Pour $n=4$, $a=3x$ et $b=1$, on a $(3x+1)^4=\sum_{k=0}^{4}\binom{4}{k}(3x)^k$.

**Étape 2 — Identifier le terme en $x^2$.**
Le terme en $x^2$ correspond à $k=2$ : son coefficient est $\binom{4}{2}\times3^2=6\times9=54$.

**Étape 3 — Vérifier par le développement.**
$(3x+1)^4=(3x)^4+4(3x)^3+6(3x)^2+4(3x)+1=81x^4+108x^3+54x^2+12x+1$. Le coefficient de $x^2$ est bien $54$.

> **Conclusion.** Le coefficient cherché est $\boxed{54}$.`,
    r`**Étape 1 — Vérifier A.**
On choisit d'abord $x\in E$ : $n$ possibilités. Puis on choisit une partie $S$ contenant $x$ : cela revient à choisir les autres éléments de $S$ parmi les $n-1$ éléments de $E\setminus\{x\}$, soit $2^{n-1}$ possibilités. On obtient donc $n\,2^{n-1}$ couples. A est vraie.

**Étape 2 — Vérifier B et C.**
Si $S$ est de cardinal $k$, il y a $\binom{n}{k}$ choix pour $S$ et $k$ choix pour $x\in S$, soit $k\binom{n}{k}$ couples. En sommant sur $k$ de $0$ à $n$, on obtient $\sum_{k=0}^{n}k\binom{n}{k}$ couples : B est vraie. En comparant les deux comptages, $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$ : C est vraie.

**Étape 3 — Éliminer D.**
D affirme $\sum_{k=0}^{n}k\binom{n}{k}=2^n$, ce qui contredit le résultat précédent : pour $n=3$, la somme vaut $12$ alors que $2^3=8$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En choisissant d'abord $x$ ($n$ choix) puis une partie de $E\setminus\{x\}$ ($2^{n-1}$ choix), on obtient $n\,2^{n-1}$ couples », B : « En choisissant d'abord le cardinal $k$ de $S$, on obtient $\sum_{k=0}^{n}k\binom{n}{k}$ couples » et C : « On en déduit $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$ ».`,
    r`**Étape 1 — Utiliser la formule $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$.**
Pour $n\ge 1$, on a $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$. Le terme $k=0$ est nul, donc $\sum_{k=1}^{n}k\binom{n}{k}=n\,2^{n-1}$.

**Étape 2 — Appliquer à $n=8$.**
$\sum_{k=1}^{8}k\binom{8}{k}=8\times2^{8-1}=8\times2^7=8\times128=1024$.

**Étape 3 — Contrôler.**
La somme des coefficients vaut $2^8=256$ et le cardinal moyen d'une partie est $4$, donc la somme des $k\binom{8}{k}$ vaut $4\times256=1024$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $\boxed{1024}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $n\ge 1$, la formule $\sum_{k=0}^{n}k\binom{n}{k}=n\,2^{n-1}$ se démontre en écrivant $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $k\ge 1$.

**Étape 2 — Détail du calcul.**
En sommant : $\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}$.

**Étape 3 — Conclure.**
L'égalité est donc vraie pour $n\ge 1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
  ],
  "tle-combinatoire-methodes-s0": [
    r`**Étape 1 — Identifier le modèle.**
Un code de $4$ chiffres est une liste ordonnée de $4$ éléments choisis parmi $10$ chiffres, et les répétitions sont autorisées : un même chiffre peut apparaître plusieurs fois.
**Étape 2 — Dénombrer.**
Chaque position offre $10$ possibilités, indépendamment des autres : il y a donc $10\times10\times10\times10=10^4=10\,000$ codes.
**Étape 3 — Écarter les distracteurs.**
La proposition B compte les listes sans répétition ($10\times9\times8\times7$) ; la proposition C compte les ensembles non ordonnés ; la proposition D inverse le rôle de la base et de l'exposant. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $10^4$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un podium est une liste ordonnée de $3$ coureurs distincts choisis parmi $10$ : l'ordre compte et il n'y a pas de répétition.
**Étape 2 — Dénombrer.**
Il y a $10$ choix pour le vainqueur, puis $9$ pour le deuxième, puis $8$ pour le troisième, soit $10\times9\times8=720$ podiums.
**Étape 3 — Contrôler.**
On peut aussi écrire $10\times9\times8=\dfrac{10!}{7!}=720$. Le nombre de podiums est bien inférieur à $10^3=1\,000$, le nombre de triplets avec répétition.

> **Conclusion.** On peut former $\boxed{720}$ podiums.`,
    r`**Étape 1 — Identifier le modèle.**
Une main de $2$ cartes est un ensemble non ordonné (l'ordre de tirage n'importe pas) et sans répétition (on ne tire pas deux fois la même carte).
**Étape 2 — Calculer la combinaison.**
Le nombre de mains vaut $\binom{5}{2}=\dfrac{5\times4}{2!}=\dfrac{20}{2}=10$.
**Étape 3 — Vérifier en listant.**
Avec $5$ cartes notées $1,2,3,4,5$, les paires sont $12,13,14,15,23,24,25,34,35,45$, soit bien $10$ mains. Attention à ne pas compter $12$ et $21$ deux fois.

> **Conclusion.** On peut tirer $\boxed{10}$ mains, donc la réponse est « 10 ».`,
    r`**Étape 1 — Identifier le modèle.**
Un code est une liste ordonnée de $3$ chiffres choisis parmi $x$ chiffres, et les répétitions sont autorisées.
**Étape 2 — Dénombrer.**
Chacune des $3$ roues offre $x$ possibilités, donc le nombre total de codes est $x\times x\times x=x^3$.
**Étape 3 — Contrôler.**
Pour $x=10$, on retrouve $10^3=1\,000$ codes de $3$ chiffres. Pour $x=2$, il y a $8$ codes : $000$, $001$, $010$, $011$, $100$, $101$, $110$ et $111$.

> **Conclusion.** On obtient $N(x)=\boxed{x^3}$, soit [code]x^3[/code].`,
    r`**Étape 1 — Identifier le modèle.**
Une main de $5$ cartes est un ensemble non ordonné de $5$ cartes distinctes choisies parmi $32$ : c'est une combinaison.
**Étape 2 — Écrire la formule.**
Le nombre de mains vaut $\binom{32}{5}=\dfrac{32\times31\times30\times29\times28}{5!}$.
**Étape 3 — Reconnaître la proposition et écarter les distracteurs.**
La proposition A omet la division par $5!$ car elle compte des listes ordonnées ; la proposition B a des paramètres inversés et n'a pas de sens ici ; la proposition D est l'arrangement $32\times31\times30\times29\times28$. La proposition C est correcte, avec $\binom{32}{5}=201\,376$.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{32}{5}$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Une liste ordonnée de $3$ éléments distincts choisis parmi $8$ est un arrangement (liste ordonnée sans répétition).
**Étape 2 — Dénombrer.**
Il y a $8$ choix pour le premier élément, $7$ pour le deuxième et $6$ pour le troisième, soit $8\times7\times6=336$ listes.
**Étape 3 — Contrôler.**
On peut aussi écrire $8\times7\times6=\dfrac{8!}{5!}=336$, et comparer avec $\binom{8}{3}=56$ : chaque combinaison de $3$ éléments donne $3!=6$ listes ordonnées, et $56\times6=336$.

> **Conclusion.** On peut former $\boxed{336}$ listes ordonnées.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : une main de $5$ cartes parmi $32$ est non ordonnée et sans répétition, donc il y en a $\binom{32}{5}$ : A est vraie. Pour B : un code de $4$ chiffres est une liste ordonnée avec répétition et $10$ choix par position donnent $10^4$ codes : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un podium est ordonné (premier, deuxième, troisième sont distincts) et sans répétition : il y en a $10\times9\times8=720$, et non $\binom{10}{3}=120$. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Choisir $3$ boules de glace parmi $8$ parfums, avec répétitions et sans ordre, revient à placer $3$ étoiles et $7$ barres, soit $\binom{3+8-1}{3}=\binom{10}{3}=120$ choix : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Construire les parties élément par élément.**
Pour chaque élément de $E$, il y a deux choix : le faire figurer dans la partie ou l'exclure. Ces choix sont indépendants pour les $x$ éléments.
**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de parties est donc $\underbrace{2\times2\times\cdots\times2}_{x\text{ facteurs}}=2^x$.
**Étape 3 — Contrôler.**
Pour $x=3$, les parties de $\{a,b,c\}$ sont $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a,b\}$, $\{a,c\}$, $\{b,c\}$ et $\{a,b,c\}$, soit $8=2^3$ parties. On retrouve aussi $\sum_{k=0}^{x}\binom{x}{k}=2^x$.

> **Conclusion.** On obtient $N(x)=\boxed{2^x}$, soit [code]2^x[/code].`,
    r`**Étape 1 — Identifier le modèle.**
On tire $3$ boules successivement et sans remise parmi $10$, en tenant compte de l'ordre : c'est une liste ordonnée sans répétition (arrangement).
**Étape 2 — Dénombrer.**
Il y a $10$ choix pour le premier tirage, $9$ pour le deuxième et $8$ pour le troisième, soit $10\times9\times8=720$ résultats.
**Étape 3 — Écarter les distracteurs.**
La proposition A compte les tirages avec remise ; la proposition C compte les tirages où l'ordre est ignoré ; la proposition D ajoute un quatrième tirage. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $10\times9\times8$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un mot de $4$ lettres est une liste ordonnée de $4$ éléments choisis parmi $26$, les répétitions étant autorisées.
**Étape 2 — Dénombrer.**
Chaque lettre offre $26$ possibilités, indépendamment des autres : le nombre de mots est $26^4$.
**Étape 3 — Calculer.**
$26^2=676$, donc $26^4=676^2$. Or $676^2=(600+76)^2=360\,000+91\,200+5\,776=456\,976$.

> **Conclusion.** On peut former $\boxed{456976}$ mots de $4$ lettres.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{32}{5}=201\,376$ et une main est non ordonnée sans répétition : A est vraie. Pour B : un podium est une liste ordonnée sans répétition de $3$ coureurs parmi $10$, donc $10\times9\times8=720$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un code de $4$ chiffres est une liste ordonnée avec répétition : $10$ choix pour chacun des $4$ chiffres donnent $10^4=10\,000$ codes : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\binom{8}{3}=56$ compte les choix sans répétition. Avec répétitions et sans ordre, il faut la formule $\binom{8+3-1}{3}=\binom{10}{3}=120$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier le modèle.**
Un mot de $4$ lettres distinctes est une liste ordonnée sans répétition de $4$ lettres choisies parmi $26$ : c'est un arrangement.
**Étape 2 — Dénombrer.**
Il y a $26$ choix pour la première lettre, $25$ pour la deuxième, $24$ pour la troisième et $23$ pour la quatrième, soit $26\times25\times24\times23$.
**Étape 3 — Écarter les distracteurs.**
La proposition A compte les mots avec répétitions ; la proposition C compte les ensembles non ordonnés ; la proposition D ajoute une cinquième lettre. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $26\times25\times24\times23$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un bureau est un triplet ordonné (président, trésorier, secrétaire) de personnes distinctes choisies parmi $12$ : c'est un arrangement de $3$ éléments parmi $12$.
**Étape 2 — Dénombrer.**
Il y a $12$ choix pour le président, $11$ pour le trésorier et $10$ pour le secrétaire, soit $12\times11\times10=1\,320$ bureaux.
**Étape 3 — Contrôler.**
On peut aussi écrire $12\times11\times10=\dfrac{12!}{9!}=1\,320$. Si l'on ignorait l'ordre des rôles, il n'y aurait que $\binom{12}{3}=220$ équipes de $3$ personnes.

> **Conclusion.** Le club peut former $\boxed{1320}$ bureaux.`,
    r`**Étape 1 — Identifier la situation.**
Le premier élément se choisit parmi $x$ éléments, le deuxième parmi les $x-1$ restants, le troisième parmi les $x-2$ restants : on construit une liste ordonnée sans répétition.
**Étape 2 — Appliquer le principe multiplicatif.**
$A(x)=x\times(x-1)\times(x-2)$.
**Étape 3 — Contrôler.**
Pour $x=4$, on obtient $4\times3\times2=24$ listes, ce qui correspond à $\dfrac{4!}{(4-3)!}=24$. Pour $x=3$, $A(3)=3\times2\times1=6$, soit les $3!=6$ permutations des trois éléments.

> **Conclusion.** On obtient $A(x)=\boxed{x(x-1)(x-2)}$, soit [code]x*(x-1)*(x-2)[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{10}{3}=\dfrac{10\times9\times8}{3!}=\dfrac{720}{6}=120$ : A est vraie. Pour B : $10\times9\times8=720$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\binom{n}{k}$ compte les ensembles non ordonnés de $k$ éléments distincts parmi $n$. Les listes ordonnées de $k$ éléments distincts sont comptées par $n(n-1)\cdots(n-k+1)=\binom{n}{k}\times k!$. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Pour chaque élément d'un ensemble à $n$ éléments, on choisit de le prendre ou de l'exclure : il y a donc $2^n$ parties. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Décomposer le choix d'une main.**
Une main de $5$ cartes contenant exactement un roi se construit en deux étapes : choisir le roi parmi les $4$ rois du jeu, puis choisir les $4$ autres cartes parmi les $28$ cartes qui ne sont pas des rois.
**Étape 2 — Dénombrer chaque étape.**
Il y a $4$ choix pour le roi et $\binom{28}{4}$ choix pour les $4$ autres cartes. Par le principe multiplicatif, le nombre de mains est $4\binom{28}{4}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le choix du roi ; la proposition C compte toutes les mains de $5$ cartes ; la proposition D multiplie par $4$ le nombre total de mains. Seule la proposition B convient, avec $4\binom{28}{4}=81\,900$.

> **Conclusion.** La bonne réponse est la proposition B : « $4\binom{28}{4}$ ».`,
    r`**Étape 1 — Compter tous les mots de passe possibles.**
Un mot de passe de $4$ caractères choisis parmi $36$ caractères (les $26$ lettres et les $10$ chiffres), avec répétitions, est une $4$-liste d'un ensemble à $36$ éléments : il y en a $36^4$.
**Étape 2 — Compter ceux qui n'ont aucun chiffre.**
Un mot de passe sans chiffre est formé uniquement de lettres : il y en a $26^4$.
**Étape 3 — Soustraire et calculer.**
Le nombre cherché est $36^4-26^4=1\,679\,616-456\,976=1\,222\,640$. On a utilisé le principe additif sous forme de complémentaire : total $=$ sans chiffre $+$ avec au moins un chiffre.

> **Conclusion.** Il y a $\boxed{1222640}$ mots de passe contenant au moins un chiffre.`,
    r`**Étape 1 — Coder un trajet par un mot.**
Un trajet de $(0\,;\,0)$ à $(4\,;\,2)$ comporte $4+2=6$ déplacements : $4$ pas vers la droite et $2$ pas vers le haut. Il est entièrement déterminé par la position des $2$ pas vers le haut parmi les $6$ déplacements.
**Étape 2 — Dénombrer.**
Le nombre de trajets vaut $\binom{6}{2}=\dfrac{6\times5}{2}=15$.
**Étape 3 — Contrôler avec le principe additif.**
Si le premier pas est vers la droite, il reste à parcourir $(3\,;\,2)$ : $\binom{5}{2}=10$ trajets. S'il est vers le haut, il reste $(4\,;\,1)$ : $\binom{5}{1}=5$ trajets. Total : $10+5=15$.

> **Conclusion.** Il y a $\boxed{15}$ trajets, donc la réponse est « 15 ».`,
    r`**Étape 1 — Décomposer la formation du bureau.**
On choisit d'abord le président ($10$ possibilités), puis le vice-président parmi les $9$ personnes restantes, puis les $3$ autres membres parmi les $8$ personnes restantes.
**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de bureaux est $10\times9\times\binom{8}{3}=90\times\dfrac{8\times7\times6}{6}=90\times56=5\,040$.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie que président et vice-président ont des rôles distincts ; la proposition B compte des listes ordonnées de $5$ personnes ; la proposition C compte les ensembles de $5$ personnes sans rôle. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $10\times9\times\binom{8}{3}$ ».`,
    r`**Étape 1 — Choisir d'abord l'élément.**
On choisit d'abord l'élément $a$ de $A$ : il y a $x$ possibilités. Il faut ensuite choisir une partie $A$ contenant $a$, c'est-à-dire compléter $\{a\}$ par une partie quelconque des $x-1$ autres éléments de $E$.
**Étape 2 — Dénombrer les compléments.**
Les $x-1$ autres éléments peuvent être choisis ou non indépendamment : il y a $2^{x-1}$ parties $A$ contenant $a$. Par le principe multiplicatif, le nombre total de choix est $x\times2^{x-1}$.
**Étape 3 — Contrôler.**
Pour $x=2$, $E=\{a,b\}$ : les choix sont $(A=\{a\},a)$, $(A=\{b\},b)$, $(A=\{a,b\},a)$ et $(A=\{a,b\},b)$, soit $4=2\times2^{1}$ choix, ce qui correspond à $x2^{x-1}$.

> **Conclusion.** On obtient $N(x)=\boxed{x2^{x-1}}$, soit [code]x*2^(x-1)[/code].`,
  ],
  "tle-combinatoire-methodes-s1": [
    r`**Étape 1 — Décomposer le choix en étapes.**
Un menu complet se compose en trois étapes successives : choisir l'entrée, puis le plat, puis le dessert.
**Étape 2 — Appliquer le principe multiplicatif.**
Il y a $4$ choix pour l'entrée, $5$ pour le plat et $3$ pour le dessert. Le nombre de menus est donc $4\times5\times3=60$.
**Étape 3 — Contrôler.**
On peut représenter la situation par un arbre : $4$ branches au premier niveau, $5$ sous chacune et $3$ sous chacune des nouvelles branches, soit $4\times5\times3=60$ feuilles.

> **Conclusion.** Le restaurant peut composer $\boxed{60}$ menus complets.`,
    r`**Étape 1 — Décrire les trajets.**
Un trajet de $(0\,;\,0)$ à $(2\,;\,1)$ se fait en $2$ déplacements vers la droite et $1$ déplacement vers le haut, soit $3$ déplacements au total.
**Étape 2 — Dénombrer.**
Un trajet est entièrement déterminé par la position du seul pas vers le haut parmi les $3$ déplacements : il y a $\binom{3}{1}=3$ trajets.
**Étape 3 — Vérifier en listant.**
En notant $D$ un pas vers la droite et $H$ un pas vers le haut, les trajets sont $DDH$, $DHD$ et $HDD$, ce qui fait bien $3$.

> **Conclusion.** Il y a $\boxed{3}$ trajets, donc la réponse est « 3 ».`,
    r`**Étape 1 — Identifier les étapes.**
Un menu complet est un choix successif : une entrée parmi $3$, un plat parmi $4$, un dessert parmi $2$.
**Étape 2 — Multiplier.**
Le principe multiplicatif donne $3\times4\times2=24$ menus.
**Étape 3 — Écarter les distracteurs.**
La proposition A additionne les nombres de choix ($3+4+2=9$) ; la proposition C oublie le dessert ($3\times4=12$) ; la proposition D double le résultat. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $24$ ».`,
    r`**Étape 1 — Modéliser l'arbre.**
L'arbre a $x$ branches au premier niveau, et sous chacune de ces branches il y a $x+1$ branches qui aboutissent chacune à une feuille.
**Étape 2 — Appliquer le principe multiplicatif.**
Chaque branche du premier niveau porte $x+1$ feuilles, et il y a $x$ branches : le nombre de feuilles est donc $x(x+1)$.
**Étape 3 — Contrôler.**
Pour $x=2$, l'arbre a $2$ branches au premier niveau et $3$ sous chacune, soit $2\times3=6$ feuilles ; or $x(x+1)=2\times3=6$. Pour $x=3$, on obtient $3\times4=12$ feuilles.

> **Conclusion.** On obtient $N(x)=\boxed{x(x+1)}$, soit [code]x*(x+1)[/code].`,
    r`**Étape 1 — Compter les déplacements.**
Un trajet de $(0\,;\,0)$ à $(3\,;\,2)$ comporte $3$ pas vers la droite et $2$ pas vers le haut, soit $5$ déplacements.
**Étape 2 — Dénombrer.**
Il est déterminé par le choix des $2$ positions des pas vers le haut parmi les $5$ déplacements : il y a $\binom{5}{2}=10$ trajets.
**Étape 3 — Écarter les distracteurs.**
La proposition B ne compte que les pas vers le haut ; la proposition C est le produit $5\times4$ ; la proposition D est $2^5$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Coder un trajet par un mot.**
Un trajet de $(0\,;\,0)$ à $(4\,;\,3)$ comporte $4+3=7$ déplacements : $4$ pas vers la droite et $3$ pas vers le haut.
**Étape 2 — Dénombrer.**
Il suffit de choisir les $3$ positions des pas vers le haut parmi les $7$ déplacements : le nombre de trajets est $\binom{7}{3}=\dfrac{7\times6\times5}{6}=35$.
**Étape 3 — Contrôler.**
On peut aussi choisir les $4$ positions des pas vers la droite : $\binom{7}{4}=35$, ce qui donne le même résultat.

> **Conclusion.** Il y a $\boxed{35}$ trajets.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : si un choix se fait en $k$ étapes avec $n_i$ possibilités à l'étape $i$, le principe multiplicatif donne bien $n_1n_2\cdots n_k$ issues : A est vraie. Pour B : le principe additif s'applique à des cas disjoints et additionne leurs nombres de possibilités : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un arbre ayant $m$ branches au premier niveau et $n$ sous chacune a $m\times n$ feuilles et non $m+n$ : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Pour chaque élément, on choisit de le prendre ou de l'exclure : $2$ possibilités par élément, donc $2^n$ parties. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Compter les déplacements.**
Un trajet de $(0\,;\,0)$ à $(x\,;\,2)$ comporte $x$ pas vers la droite et $2$ pas vers le haut, soit $x+2$ déplacements.
**Étape 2 — Dénombrer.**
Un trajet est déterminé par les $2$ positions des pas vers le haut parmi les $x+2$ déplacements : $T(x)=\binom{x+2}{2}=\dfrac{(x+2)(x+1)}{2}$.
**Étape 3 — Contrôler.**
Pour $x=1$, on obtient $\dfrac{3\times2}{2}=3$ : en effet, de $(0\,;\,0)$ à $(1\,;\,2)$, il y a $3$ trajets ($HHD$, $HDH$, $DHH$). Pour $x=2$, $T(2)=\dfrac{4\times3}{2}=6$.

> **Conclusion.** On obtient $T(x)=\boxed{\dfrac{(x+2)(x+1)}{2}}$, soit [code](x+2)*(x+1)/2[/code].`,
    r`**Étape 1 — Séparer en deux cas disjoints.**
Un menu contient soit une entrée et un plat (sans dessert), soit un plat et un dessert (sans entrée). Ces deux cas sont disjoints.
**Étape 2 — Dénombrer chaque cas.**
Entrée et plat : $3\times4=12$ menus. Plat et dessert : $4\times2=8$ menus.
**Étape 3 — Additionner.**
Par le principe additif, le nombre total de menus est $12+8=20$. On vérifie qu'il s'agit bien des menus complets $3\times4\times2=24$ diminués des $4$ menus plat seul : $24-4=20$.

> **Conclusion.** Le restaurant peut composer $\boxed{20}$ menus.`,
    r`**Étape 1 — Compter toutes les parties.**
Un ensemble à $6$ éléments possède $2^6=64$ parties.
**Étape 2 — Utiliser une bijection.**
Fixons un élément $a$ de l'ensemble. L'application qui associe à une partie $A$ la partie $A\triangle\{a\}$ (on échange la présence de $a$) transforme une partie de cardinal pair en une partie de cardinal impair, et réciproquement. C'est une bijection entre les deux familles.
**Étape 3 — Conclure.**
Les parties de cardinal pair sont donc la moitié des $64$ parties, soit $32$. On vérifie : $\binom{6}{0}+\binom{6}{2}+\binom{6}{4}+\binom{6}{6}=1+15+15+1=32$.

> **Conclusion.** L'ensemble possède $\boxed{32}$ parties de cardinal pair, donc la réponse est « 32 ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Un trajet de $(0\,;\,0)$ à $(3\,;\,2)$ comporte $3$ pas vers la droite et $2$ vers le haut, soit $5$ déplacements : A est vraie.
**Étape 2 — Vérifier la proposition B.**
Il y a $\binom{5}{2}=10$ trajets : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
Si le premier pas est vers la droite, il reste $2$ pas vers la droite et $2$ vers le haut à faire, soit $\binom{4}{2}=6$ trajets. S'il est vers le haut, il reste $3$ pas vers la droite et $1$ vers le haut, soit $\binom{4}{1}=4$ trajets. Comme $6+4=10$, C est vraie. Les deux cas sont disjoints (le premier pas est soit à droite, soit en haut), donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Compter les déplacements.**
Un trajet de $(0\,;\,0)$ à $(4\,;\,2)$ comporte $4$ pas vers la droite et $2$ pas vers le haut, soit $6$ déplacements.
**Étape 2 — Dénombrer.**
Il est déterminé par les $2$ positions des pas vers le haut parmi les $6$ déplacements : il y a $\binom{6}{2}=\dfrac{6\times5}{2}=15$ trajets.
**Étape 3 — Écarter les distracteurs.**
La proposition A omet les pas vers le haut ; la proposition B compte des mots de $6$ déplacements avec $3$ pas de chaque sorte ; la proposition D compte tous les mots de $6$ déplacements. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{6}{2}=15$ ».`,
    r`**Étape 1 — Choisir la position et le chiffre pair.**
Parmi les chiffres de $1$ à $9$, il y a $4$ chiffres pairs et $5$ chiffres impairs. Pour un code contenant exactement un chiffre pair : on choisit la position du chiffre pair ($4$ façons), puis le chiffre pair ($4$ façons).
**Étape 2 — Compléter avec les chiffres impairs.**
Les $3$ autres positions sont remplies par $3$ chiffres impairs distincts choisis parmi $5$, dans l'ordre : $5\times4\times3=60$ façons.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de codes est $4\times4\times60=960$, proposition D. La proposition B est la moitié du résultat, la proposition A le quart, la proposition C est $3/2$ fois trop grand.

> **Conclusion.** La bonne réponse est la proposition D : « $960$ ».`,
    r`**Étape 1 — Regrouper les deux livres.**
On considère les deux livres précis comme un seul bloc. On range alors ce bloc et les $3$ autres livres, soit $4$ objets distincts : il y a $4!=24$ rangements.
**Étape 2 — Tenir compte des deux ordres.**
À l'intérieur du bloc, les deux livres précis peuvent être placés dans $2$ ordres différents.
**Étape 3 — Multiplier.**
Le nombre de rangements est $24\times2=48$. On vérifie que ce nombre est bien inférieur au nombre total de rangements des $5$ livres, $5!=120$, et correspond à $2\times4\times3!=48$.

> **Conclusion.** Il y a $\boxed{48}$ façons de ranger les livres.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : on choisit la voyelle initiale ($6$ façons), la consonne finale ($20$ façons), puis les deux lettres centrales parmi les $24$ lettres restantes, dans l'ordre ($24$ puis $23$ façons), soit $6\times20\times24\times23=66\,240$ mots : A est vraie. Pour B : en regroupant les deux livres précis en un bloc, on range $4$ objets ($4!$ façons) et on multiplie par les $2$ ordres internes, soit $2\times4!=48$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Une partie contenant $a$ est obtenue en choisissant librement les autres éléments parmi les $n-1$ restants : il y en a $2^{n-1}$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
Le principe additif exige des cas disjoints pour éviter de compter deux fois les mêmes issues : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Fixer l'élément a.**
Une partie de $E$ contenant $a$ est entièrement déterminée par les autres éléments qu'elle contient, choisis parmi les $x-1$ éléments de $E\setminus\{a\}$.
**Étape 2 — Dénombrer les choix.**
Chacun des $x-1$ autres éléments est pris ou écarté : il y a $2$ choix par élément, donc $2^{x-1}$ parties.
**Étape 3 — Contrôler.**
Pour $x=3$, avec $E=\{a,b,c\}$, les parties contenant $a$ sont $\{a\}$, $\{a,b\}$, $\{a,c\}$ et $\{a,b,c\}$, soit $4=2^{3-1}$. Pour $x=1$, $2^{0}=1$ : seule la partie $\{a\}$ convient.

> **Conclusion.** On obtient $N(x)=\boxed{2^{x-1}}$, soit [code]2^(x-1)[/code].`,
    r`**Étape 1 — Compter tous les trajets.**
De $(0\,;\,0)$ à $(4\,;\,4)$, il faut $4$ pas vers la droite et $4$ pas vers le haut, soit $8$ déplacements. Le nombre total de trajets est $\binom{8}{4}=\dfrac{8\times7\times6\times5}{24}=70$.
**Étape 2 — Compter les trajets passant par (2 ; 2).**
Un trajet passant par $(2\,;\,2)$ se décompose en un trajet de $(0\,;\,0)$ à $(2\,;\,2)$, soit $\binom{4}{2}=6$ possibilités, puis un trajet de $(2\,;\,2)$ à $(4\,;\,4)$, soit $\binom{4}{2}=6$ possibilités. Par le principe multiplicatif, $6\times6=36$ trajets passent par $(2\,;\,2)$.
**Étape 3 — Soustraire.**
Le nombre de trajets évitant $(2\,;\,2)$ est $70-36=34$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $34$ ».`,
    r`**Étape 1 — Observer la parité des parties.**
Un ensemble à $8$ éléments possède $2^8=256$ parties. Fixons un élément $a$ : échanger la présence de $a$ dans une partie associe à toute partie de cardinal pair une partie de cardinal impair, et réciproquement.
**Étape 2 — En déduire la répartition.**
Cette transformation est une bijection entre les parties de cardinal pair et celles de cardinal impair : il y a donc autant des unes que des autres.
**Étape 3 — Calculer.**
Le nombre de parties de cardinal impair est la moitié de $256$, soit $128$. On peut vérifier avec la somme $\binom{8}{1}+\binom{8}{3}+\binom{8}{5}+\binom{8}{7}=8+56+56+8=128$.

> **Conclusion.** L'ensemble possède $\boxed{128}$ parties de cardinal impair.`,
    r`**Étape 1 — Choisir les lettres des extrémités.**
Le mot commence par une voyelle ($6$ choix) et finit par une consonne ($20$ choix) : cela donne $6\times20=120$ choix pour les extrémités.
**Étape 2 — Choisir les deux lettres centrales.**
Les lettres doivent être toutes distinctes : il reste $26-2=24$ lettres disponibles pour la deuxième lettre, puis $23$ pour la troisième, dans l'ordre.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de mots est $6\times20\times24\times23=66\,240$, proposition A. La proposition B réutilise les lettres des extrémités ; la proposition C autorise la répétition au centre ; la proposition D oublie une lettre disponible. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $6\times20\times24\times23$ ».`,
    r`**Étape 1 — Décomposer le trajet en deux parties.**
Un trajet passant par $(1\,;\,1)$ se compose d'un trajet de $(0\,;\,0)$ à $(1\,;\,1)$, puis d'un trajet de $(1\,;\,1)$ à $(x\,;\,2)$.
**Étape 2 — Dénombrer chaque partie.**
De $(0\,;\,0)$ à $(1\,;\,1)$ : $1$ pas vers la droite et $1$ vers le haut, soit $\binom{2}{1}=2$ trajets. De $(1\,;\,1)$ à $(x\,;\,2)$ : $x-1$ pas vers la droite et $1$ pas vers le haut, soit $x$ déplacements, et le pas vers le haut peut occuper n'importe laquelle de ces $x$ positions : il y a $x$ trajets.
**Étape 3 — Appliquer le principe multiplicatif.**
Le nombre de trajets passant par $(1\,;\,1)$ est donc $T(x)=2\times x=2x$. Pour $x=2$, on obtient $4$ trajets, ce qui correspond aux $4$ trajets de $(0\,;\,0)$ à $(2\,;\,2)$ passant par $(1\,;\,1)$.

> **Conclusion.** On obtient $T(x)=\boxed{2x}$, soit [code]2*x[/code].`,
  ],
  "tle-combinatoire-methodes-s2": [
    r`**Étape 1 — Utiliser la symétrie des coefficients binomiaux.**
Choisir $98$ éléments parmi $100$ revient à choisir ceux que l'on écarte, c'est-à-dire $2$ éléments parmi $100$ : $\binom{100}{98}=\binom{100}{2}$.
**Étape 2 — Calculer.**
$\binom{100}{2}=\dfrac{100\times99}{2}=50\times99=4\,950$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B oublie la division par $2$ ($100\times99=9\,900$) ; la proposition C est le nombre d'éléments écartés ; la proposition D est le résultat diminué de $99$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $4\,950$ ».`,
    r`**Étape 1 — Changer de point de vue.**
Choisir $13$ éléments parmi $15$ revient à choisir les $2$ éléments écartés : $\binom{15}{13}=\binom{15}{2}$.
**Étape 2 — Calculer.**
$\binom{15}{2}=\dfrac{15\times14}{2}=15\times7=105$.
**Étape 3 — Contrôler.**
On peut vérifier avec la formule directe : $\binom{15}{13}=\dfrac{15\times14}{2\times1}=105$. Le résultat est bien un entier, comme toujours pour un coefficient binomial.

> **Conclusion.** On obtient $\binom{15}{13}=\boxed{105}$.`,
    r`**Étape 1 — Écarter plutôt que choisir.**
$\binom{12}{10}$ compte les parties de cardinal $10$ d'un ensemble à $12$ éléments. Par symétrie, il est égal au nombre de parties de cardinal $2$, soit $\binom{12}{2}$.
**Étape 2 — Calculer.**
$\binom{12}{2}=\dfrac{12\times11}{2}=6\times11=66$.
**Étape 3 — Vérifier.**
En appliquant directement la formule $\binom{12}{10}=\dfrac{12!}{10!\,2!}=\dfrac{12\times11}{2}=66$, on retrouve le même résultat.

> **Conclusion.** On obtient $\binom{12}{10}=\boxed{66}$, donc la réponse est « 66 ».`,
    r`**Étape 1 — Développer le coefficient binomial.**
$\binom{x+1}{2}$ compte les paires choisies dans un ensemble à $x+1$ éléments : $\binom{x+1}{2}=\dfrac{(x+1)\times x}{2}$.
**Étape 2 — Simplifier.**
On obtient $\dfrac{x(x+1)}{2}$.
**Étape 3 — Contrôler.**
Pour $x=2$, $\binom{3}{2}=3$ et $\dfrac{2\times3}{2}=3$. Pour $x=3$, $\binom{4}{2}=6$ et $\dfrac{3\times4}{2}=6$. La formule est cohérente.

> **Conclusion.** On obtient $\binom{x+1}{2}=\boxed{\dfrac{x(x+1)}{2}}$, soit [code]x*(x+1)/2[/code].`,
    r`**Étape 1 — Passer au complément.**
Compter les commissions contenant au moins un délégué est long ; on compte plutôt celles qui n'en contiennent aucun, puis on soustrait du nombre total de commissions.
**Étape 2 — Calculer chaque terme.**
Nombre total de commissions de $5$ élèves parmi $30$ : $\binom{30}{5}=142\,506$. Nombre de commissions sans délégué, choisies parmi les $28$ autres élèves : $\binom{28}{5}=98\,280$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$142\,506-98\,280=44\,226$, proposition C. La proposition A correspond à exactement un délégué, la proposition B à exactement deux délégués et la proposition D au total. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $44\,226$ ».`,
    r`**Étape 1 — Compter le complément.**
Une commission de $4$ élèves parmi $20$ contient au moins un délégué si elle n'est pas choisie uniquement parmi les $18$ élèves qui ne sont pas délégués.
**Étape 2 — Calculer.**
Le nombre total de commissions est $\binom{20}{4}=\dfrac{20\times19\times18\times17}{24}=4\,845$. Celles sans délégué sont $\binom{18}{4}=\dfrac{18\times17\times16\times15}{24}=3\,060$.
**Étape 3 — Soustraire.**
Le nombre cherché vaut $4\,845-3\,060=1\,785$. On peut contrôler par l'autre méthode : exactement un délégué donne $2\binom{18}{3}=2\times816=1\,632$ et exactement deux donnent $\binom{18}{2}=153$, soit $1\,632+153=1\,785$.

> **Conclusion.** On peut former $\boxed{1785}$ commissions.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : choisir $k$ éléments parmi $n$ revient à choisir les $n-k$ éléments écartés, d'où $\binom{n}{k}=\binom{n}{n-k}$ : A est vraie. Pour B : $\binom{100}{98}=\binom{100}{2}=\dfrac{100\times99}{2}=4\,950$ : B est vraie. Pour C : chaque combinaison de $k$ éléments donne $k!$ listes ordonnées distinctes, donc $A_n^k=k!\binom{n}{k}$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Le complément est utile lorsque les cas favorables sont très nombreux et les cas contraires rares : compter directement les cas favorables est alors long. La proposition D inverse les rôles et est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Relier listes ordonnées et combinaisons.**
Une liste ordonnée de $2$ éléments distincts parmi $x$ est un arrangement de $2$ éléments parmi $x$.
**Étape 2 — Dénombrer directement.**
Il y a $x$ choix pour le premier élément, puis $x-1$ choix pour le second : $A(x)=x(x-1)$.
**Étape 3 — Contrôler avec les combinaisons.**
On peut aussi choisir la paire non ordonnée ($\binom{x}{2}$ façons) puis l'ordonner ($2!$ façons) : $A(x)=2\binom{x}{2}=2\times\dfrac{x(x-1)}{2}=x(x-1)$. Pour $x=3$, on obtient $6$, les $6$ listes de $2$ éléments distincts parmi $3$.

> **Conclusion.** On obtient $A(x)=\boxed{x(x-1)}$, soit [code]x*(x-1)[/code].`,
    r`**Étape 1 — Passer au complément.**
Une main de $5$ cartes contient au moins un roi si elle n'est pas formée uniquement de cartes qui ne sont pas des rois.
**Étape 2 — Identifier les deux nombres.**
Le nombre total de mains de $5$ cartes parmi $32$ est $\binom{32}{5}$. Les mains sans roi sont choisies parmi les $28$ cartes restantes : il y en a $\binom{28}{5}$.
**Étape 3 — Conclure et écarter les distracteurs.**
Le nombre cherché est $\binom{32}{5}-\binom{28}{5}$, proposition D. La proposition A retire les mains faites de $5$ rois (impossible avec $4$ rois) ; la proposition B choisit $4$ cartes parmi $28$ ; la proposition C compte les mains sans roi. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{32}{5}-\binom{28}{5}$ ».`,
    r`**Étape 1 — Compter le complément.**
Un tirage contient au moins une boule rouge s'il n'est pas composé uniquement des $7$ boules qui ne sont pas rouges.
**Étape 2 — Calculer.**
Nombre total de tirages de $4$ boules parmi $10$ : $\binom{10}{4}=210$. Tirages sans boule rouge, parmi les $7$ autres boules : $\binom{7}{4}=35$.
**Étape 3 — Soustraire.**
Le nombre cherché est $210-35=175$. On peut contrôler : exactement une rouge donne $\binom{3}{1}\binom{7}{3}=3\times35=105$, exactement deux donnent $\binom{3}{2}\binom{7}{2}=3\times21=63$, exactement trois donnent $\binom{3}{3}\binom{7}{1}=7$, et $105+63+7=175$.

> **Conclusion.** Il y a $\boxed{175}$ tirages contenant au moins une boule rouge.`,
    r`**Étape 1 — Changer de point de vue.**
Choisir $6$ éléments parmi $8$ revient à choisir les $2$ éléments écartés : $\binom{8}{6}=\binom{8}{2}$.
**Étape 2 — Calculer.**
$\binom{8}{2}=\dfrac{8\times7}{2}=4\times7=28$.
**Étape 3 — Contrôler.**
En listant par le complément, chaque paire écartée détermine une unique partie de cardinal $6$. Il y a donc autant de parties de cardinal $6$ que de paires, soit $28$.

> **Conclusion.** L'ensemble possède $\boxed{28}$ parties de cardinal $6$, donc la réponse est « 28 ».`,
    r`**Étape 1 — Interpréter la somme.**
La somme $\binom{n}{0}+\binom{n}{1}+\cdots+\binom{n}{n}$ compte toutes les parties d'un ensemble à $n$ éléments, classées par leur cardinal.
**Étape 2 — Dénombrer par le principe multiplicatif.**
Pour former une partie, chaque élément est pris ou écarté : $2$ choix par élément, donc $2^n$ parties.
**Étape 3 — Conclure et écarter les distracteurs.**
La somme vaut donc $2^n$, proposition A. La proposition B est le nombre de permutations, la proposition C est $n^2$ et la proposition D est le nombre de parties de cardinal $n$ parmi $2n$ éléments. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2^n$ ».`,
    r`**Étape 1 — Choisir les rois.**
Une main de $5$ cartes contenant exactement $2$ rois se construit en choisissant les $2$ rois parmi les $4$ rois du jeu : $\binom{4}{2}=6$ façons.
**Étape 2 — Choisir les autres cartes.**
Les $3$ autres cartes sont choisies parmi les $28$ cartes qui ne sont pas des rois : $\binom{28}{3}=\dfrac{28\times27\times26}{6}=3\,276$ façons.
**Étape 3 — Multiplier.**
Par le principe multiplicatif, le nombre de mains est $\binom{4}{2}\binom{28}{3}=6\times3\,276=19\,656$. Ce nombre est bien inférieur au total $\binom{32}{5}=201\,376$.

> **Conclusion.** Il y a $\boxed{19656}$ mains contenant exactement $2$ rois.`,
    r`**Étape 1 — Exprimer par les combinaisons.**
Une partie de cardinal $2$ d'un ensemble à $x$ éléments est une combinaison de $2$ éléments parmi $x$ : $B(x)=\binom{x}{2}$.
**Étape 2 — Calculer.**
$B(x)=\dfrac{x(x-1)}{2}$.
**Étape 3 — Contrôler.**
Pour $x=4$, $B(4)=\binom{4}{2}=6$ et $\dfrac{4\times3}{2}=6$. Pour $x=5$, $B(5)=10$ et $\dfrac{5\times4}{2}=10$. Le résultat est un entier pour tout $x\ge 2$.

> **Conclusion.** On obtient $B(x)=\boxed{\dfrac{x(x-1)}{2}}$, soit [code]x*(x-1)/2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{100}{98}=\binom{100}{2}=\dfrac{100\times99}{2}=4\,950$ : A est vraie. Pour B : $A_{10}^{3}=10\times9\times8=720$ et $3!\binom{10}{3}=6\times120=720$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\binom{8}{4}=\dfrac{8\times7\times6\times5}{24}=\dfrac{1\,680}{24}=70$, et non $60$ : C est fausse.
**Étape 3 — Vérifier la proposition D.**
$\binom{n}{k}=\dfrac{n!}{k!(n-k)!}$ est le quotient de deux entiers et compte un nombre de parties : c'est donc toujours un entier pour $0\le k\le n$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Compter le complément.**
Une délégation contient au moins une fille si elle n'est pas composée uniquement de garçons.
**Étape 2 — Calculer les deux nombres.**
Nombre total de délégations de $4$ élèves parmi $25$ : $\binom{25}{4}=\dfrac{25\times24\times23\times22}{24}=12\,650$. Délégations sans fille, choisies parmi les $15$ garçons : $\binom{15}{4}=\dfrac{15\times14\times13\times12}{24}=1\,365$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$12\,650-1\,365=11\,285$, proposition B. La proposition A est le total, la proposition C le nombre de délégations sans fille, la proposition D une valeur trop grande. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $11\,285$ ».`,
    r`**Étape 1 — Traduire la condition par un complément.**
Une main contient au moins un roi ou au moins une dame si elle n'est formée ni de rois ni de dames, c'est-à-dire si toutes ses cartes sont choisies parmi les $32-4-4=24$ autres cartes.
**Étape 2 — Calculer.**
Nombre total de mains de $4$ cartes : $\binom{32}{4}=\dfrac{32\times31\times30\times29}{24}=35\,960$. Mains sans roi ni dame : $\binom{24}{4}=\dfrac{24\times23\times22\times21}{24}=10\,626$.
**Étape 3 — Soustraire.**
Le nombre cherché vaut $35\,960-10\,626=25\,334$. On peut aussi additionner les cas : au moins un roi sans dame, au moins une dame sans roi, et les deux à la fois, ce qui redonne le même total.

> **Conclusion.** Il y a $\boxed{25334}$ mains contenant au moins un roi ou au moins une dame.`,
    r`**Étape 1 — Choisir la méthode.**
Il y a beaucoup plus de commissions comprenant au moins $2$ femmes que de commissions n'en comprenant pas : on passe par le complément à partir de toutes les commissions de $4$ personnes parmi $11$.
**Étape 2 — Compter les commissions écartées.**
Nombre total : $\binom{11}{4}=330$. Commissions sans femme (4 hommes) : $\binom{6}{4}=15$. Commissions avec exactement une femme : $\binom{5}{1}\binom{6}{3}=5\times20=100$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$330-15-100=215$, proposition C. La proposition B est le total, la proposition D la somme des cas écartés ($15+100=115$), la proposition A est une valeur approchée. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $215$ ».`,
    r`**Étape 1 — Interpréter $S(x)$.**
$S(x)=\binom{x}{0}+\binom{x}{1}+\cdots+\binom{x}{x}$ compte toutes les parties d'un ensemble à $x$ éléments, classées par cardinal.
**Étape 2 — Dénombrer par le principe multiplicatif.**
Pour construire une partie, chaque élément de l'ensemble est pris ou écarté : $2$ choix indépendants par élément, donc $2^x$ parties.
**Étape 3 — Contrôler.**
Pour $x=3$, $S(3)=\binom{3}{0}+\binom{3}{1}+\binom{3}{2}+\binom{3}{3}=1+3+3+1=8=2^3$. Pour $x=4$, on obtient $1+4+6+4+1=16=2^4$.

> **Conclusion.** On obtient $S(x)=\boxed{2^x}$, soit [code]2^x[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{30}{5}=142\,506$, $\binom{28}{5}=98\,280$ et $142\,506-98\,280=44\,226$ : A est vraie. Pour B : $\binom{32}{5}=201\,376$, $\binom{28}{5}=98\,280$ et $201\,376-98\,280=103\,096$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
On a $\binom{11}{4}=330$, $\binom{6}{4}=15$ et $\binom{5}{1}\binom{6}{3}=5\times20=100$. Donc $\binom{11}{4}-\binom{6}{4}-\binom{5}{1}\binom{6}{3}=330-15-100=215\ne115$ : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Choisir $k$ éléments parmi $n$ revient à choisir les $n-k$ éléments écartés : $\binom{n}{k}=\binom{n}{n-k}$ pour $0\le k\le n$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
  ],
  "tle-combinatoire-methodes-s3": [
    r`**Étape 1 — Question 1 : que compte-t-on ?**
On compte des mots de $3$ lettres distinctes, c'est-à-dire des listes ordonnées sans répétition.
**Étape 2 — Question 2 : décomposer en étapes.**
La première lettre est une consonne : $20$ choix. La deuxième lettre se choisit parmi les $25$ lettres restantes, puis la troisième parmi les $24$ restantes.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de mots est $20\times25\times24$, proposition B. La proposition A oublie que la première lettre est déjà utilisée ; la proposition C autorise une répétition ; la proposition D autorise les répétitions et les consonnes initiales quelconques.

> **Conclusion.** La bonne réponse est la proposition B : « $20\times25\times24$ ».`,
    r`**Étape 1 — Identifier les étapes.**
Un menu complet se compose d'une entrée parmi $5$, d'un plat parmi $6$ et d'un dessert parmi $4$.
**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre de menus est $5\times6\times4=120$.
**Étape 3 — Contrôler.**
On peut représenter la situation par un arbre à trois niveaux : $5$ branches, puis $6$ sous chacune, puis $4$ sous chacune, soit $5\times6\times4=120$ feuilles.

> **Conclusion.** Le restaurant peut composer $\boxed{120}$ menus complets.`,
    r`**Étape 1 — Décrire un trajet.**
Un trajet de $(0\,;\,0)$ à $(3\,;\,1)$ comporte $3$ pas vers la droite et $1$ pas vers le haut, soit $4$ déplacements.
**Étape 2 — Dénombrer.**
Le trajet est déterminé par la position de l'unique pas vers le haut parmi les $4$ déplacements : il y a $\binom{4}{1}=4$ trajets.
**Étape 3 — Vérifier en listant.**
En notant $D$ un pas vers la droite et $H$ un pas vers le haut, les trajets sont $HDDD$, $DHDD$, $DDHD$ et $DDDH$, soit bien $4$.

> **Conclusion.** Il y a $\boxed{4}$ trajets, donc la réponse est « 4 ».`,
    r`**Étape 1 — Choisir successivement les trois éléments.**
Le premier élément se choisit parmi $x$, le deuxième parmi les $x-1$ restants et le troisième parmi les $x-2$ restants.
**Étape 2 — Appliquer le principe multiplicatif.**
On obtient $L(x)=x(x-1)(x-2)$.
**Étape 3 — Contrôler.**
Pour $x=3$, $L(3)=3\times2\times1=6$, les $3!=6$ permutations des trois éléments. Pour $x=4$, $L(4)=4\times3\times2=24$, ce qui correspond à $4\times3\times2$ arrangements.

> **Conclusion.** On obtient $L(x)=\boxed{x(x-1)(x-2)}$, soit [code]x*(x-1)*(x-2)[/code].`,
    r`**Étape 1 — Compter le complément.**
Un tirage contient au moins une boule noire s'il n'est pas formé uniquement des $7$ boules qui ne sont pas noires.
**Étape 2 — Calculer.**
Nombre total de tirages de $3$ boules parmi $10$ : $\binom{10}{3}=120$. Tirages sans boule noire, parmi les $7$ autres boules : $\binom{7}{3}=35$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$120-35=85$, proposition C. La proposition A est le nombre de tirages sans noire, la proposition B le total, la proposition D une valeur arbitraire. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $85$ ».`,
    r`**Étape 1 — Choisir la première lettre.**
Un mot de $3$ lettres distinctes est une liste ordonnée sans répétition : il y a $26$ choix pour la première lettre.
**Étape 2 — Choisir les deux autres lettres.**
La deuxième lettre se choisit parmi les $25$ lettres restantes, la troisième parmi les $24$ restantes.
**Étape 3 — Multiplier.**
Le nombre de mots est $26\times25\times24=26\times600=15\,600$. On vérifie que ce nombre est bien inférieur à $26^3=17\,576$, le nombre de mots avec répétitions autorisées.

> **Conclusion.** On peut former $\boxed{15600}$ mots de $3$ lettres distinctes.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : un tirage simultané de $k$ boules parmi $n$ ignore l'ordre et ne répète pas les boules : c'est bien une combinaison, au nombre de $\binom{n}{k}$, A est vraie. Pour B : un tirage successif avec remise tient compte de l'ordre et autorise la répétition : c'est une $k$-liste d'un ensemble à $n$ éléments, au nombre de $n^k$, B est vraie.
**Étape 2 — Vérifier la proposition C.**
Si deux cas se recoupent, additionner leurs nombres de possibilités compte deux fois les issues communes : le principe additif exige des cas disjoints. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Pour une contrainte « au moins », on compte le complément (aucun) puis on soustrait du total : par exemple $\binom{10}{3}-\binom{7}{3}=85$ tirages contenant au moins une boule noire. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Compter les déplacements.**
Un trajet de $(0\,;\,0)$ à $(x\,;\,1)$ comporte $x$ pas vers la droite et $1$ pas vers le haut, soit $x+1$ déplacements.
**Étape 2 — Dénombrer.**
Le trajet est déterminé par la position de l'unique pas vers le haut parmi les $x+1$ déplacements : $T(x)=\binom{x+1}{1}=x+1$.
**Étape 3 — Contrôler.**
Pour $x=1$, il y a $2$ trajets ($DH$ et $HD$) et $x+1=2$. Pour $x=3$, il y a $4$ trajets et $x+1=4$.

> **Conclusion.** On obtient $T(x)=\boxed{x+1}$, soit [code]x+1[/code].`,
    r`**Étape 1 — Identifier le modèle.**
Un drapeau est un triplet ordonné de $3$ couleurs distinctes choisies parmi $5$ : c'est une liste ordonnée sans répétition.
**Étape 2 — Dénombrer.**
Il y a $5$ choix pour la première bande, $4$ pour la deuxième et $3$ pour la troisième, soit $5\times4\times3=60$ drapeaux.
**Étape 3 — Écarter les distracteurs.**
La proposition A autorise les répétitions ($5^3=125$) ; la proposition C compte les ensembles de $3$ couleurs ($\binom{5}{3}=10$) ; la proposition D est $5\times3=15$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $60$ ».`,
    r`**Étape 1 — Fixer la voyelle initiale.**
La première lettre est une voyelle : $6$ choix.
**Étape 2 — Compléter avec trois lettres distinctes.**
Les trois autres lettres sont distinctes et différentes de la voyelle initiale : $25$ choix pour la deuxième lettre, $24$ pour la troisième et $23$ pour la quatrième.
**Étape 3 — Multiplier.**
Le nombre de mots est $6\times25\times24\times23$. Or $25\times24\times23=600\times23=13\,800$, donc le total vaut $6\times13\,800=82\,800$.

> **Conclusion.** On peut former $\boxed{82800}$ mots.`,
    r`**Étape 1 — Changer de point de vue.**
Choisir $3$ éléments parmi $5$ revient à choisir les $2$ éléments écartés : $\binom{5}{3}=\binom{5}{2}$.
**Étape 2 — Calculer.**
$\binom{5}{2}=\dfrac{5\times4}{2}=10$.
**Étape 3 — Vérifier.**
En listant les parties de cardinal $3$ d'un ensemble $\{a,b,c,d,e\}$ : il y en a autant que de paires écartées, soit $10$.

> **Conclusion.** L'ensemble possède $\boxed{10}$ parties de cardinal $3$, donc la réponse est « 10 ».`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Pour A : $3$ bandes distinctes parmi $5$ couleurs donnent $5\times4\times3=60$ drapeaux : A est vraie. Pour D : $\binom{5}{3}=\dfrac{5\times4}{2}=10$ parties de cardinal $3$ : D est vraie.
**Étape 2 — Vérifier la proposition B.**
$\binom{10}{3}=120$, $\binom{7}{3}=35$ et $120-35=85$ : B est vraie.
**Étape 3 — Vérifier la proposition C.**
$26^3$ compte les mots de $3$ lettres avec répétitions autorisées. Sans répétition, il faut $26\times25\times24=15\,600\ne26^3$. C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Choisir la voyelle initiale et la consonne finale.**
La voyelle initiale se choisit parmi $6$ voyelles et la consonne finale parmi $20$ consonnes : $6\times20=120$ choix pour les extrémités.
**Étape 2 — Choisir les deux lettres centrales.**
Les lettres doivent être toutes distinctes : il reste $26-2=24$ lettres possibles pour la deuxième lettre, puis $23$ pour la troisième, dans l'ordre.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de mots est $6\times20\times24\times23=66\,240$, proposition D. La proposition A réutilise les lettres des extrémités ; la proposition B autorise la répétition ; la proposition C oublie une lettre disponible.

> **Conclusion.** La bonne réponse est la proposition D : « $6\times20\times24\times23$ ».`,
    r`**Étape 1 — Passer au complément.**
Un bureau contient au moins une femme s'il n'est pas composé uniquement d'hommes.
**Étape 2 — Calculer les deux nombres.**
Nombre total de bureaux de $4$ personnes parmi $10$ : $\binom{10}{4}=210$. Bureaux formés uniquement d'hommes, choisis parmi les $6$ hommes : $\binom{6}{4}=15$.
**Étape 3 — Soustraire.**
Le nombre cherché est $210-15=195$. On peut contrôler : une femme exactement donne $\binom{4}{1}\binom{6}{3}=4\times20=80$, deux femmes donnent $\binom{4}{2}\binom{6}{2}=6\times15=90$, trois femmes donnent $\binom{4}{3}\binom{6}{1}=4\times6=24$ et quatre femmes donnent $1$, soit $80+90+24+1=195$.

> **Conclusion.** On peut former $\boxed{195}$ bureaux contenant au moins une femme.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $6\times20=120$ choix pour les extrémités, puis $24$ et $23$ pour les lettres centrales, soit $120\times552=66\,240$ mots : A est vraie. Pour B : $\binom{10}{4}-\binom{6}{4}=210-15=195$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Avec des bandes distinctes, il y a $6\times5\times4=120$ drapeaux, et non $6^3=216$ qui autorise les répétitions : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Un trajet de $(0\,;\,0)$ à $(4\,;\,2)$ comporte $4$ pas vers la droite et $2$ vers le haut, soit $6$ déplacements : il y en a $\binom{6}{2}=15$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Compter les déplacements.**
Un trajet de $(0\,;\,0)$ à $(x\,;\,3)$ comporte $x$ pas vers la droite et $3$ pas vers le haut, soit $x+3$ déplacements.
**Étape 2 — Dénombrer.**
Un trajet est déterminé par les $3$ positions des pas vers le haut parmi les $x+3$ déplacements : $T(x)=\binom{x+3}{3}=\dfrac{(x+3)(x+2)(x+1)}{3!}$.
**Étape 3 — Simplifier et contrôler.**
Comme $3!=6$, $T(x)=\dfrac{(x+3)(x+2)(x+1)}{6}$. Pour $x=0$, on obtient $\dfrac{3\times2\times1}{6}=1$, un seul trajet (trois pas vers le haut). Pour $x=1$, on obtient $\dfrac{4\times3\times2}{6}=4$, ce qui correspond à $\binom{4}{3}=4$.

> **Conclusion.** On obtient $T(x)=\boxed{\dfrac{(x+3)(x+2)(x+1)}{6}}$, soit [code](x+3)*(x+2)*(x+1)/6[/code].`,
    r`**Étape 1 — Choisir la position et la voyelle.**
Le mot contient exactement une voyelle : on choisit sa position parmi les $4$ lettres ($4$ façons), puis la voyelle parmi les $6$ voyelles ($6$ façons).
**Étape 2 — Choisir les trois consonnes.**
Les trois autres positions sont occupées par $3$ consonnes distinctes choisies parmi $20$, dans l'ordre : $20\times19\times18$ façons.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de mots est $4\times6\times20\times19\times18$, proposition A. La proposition B oublie le choix de la position de la voyelle ; la proposition C autorise la répétition des consonnes ; la proposition D ne place que deux consonnes. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $4\times6\times20\times19\times18$ ».`,
    r`**Étape 1 — Choisir les rois et la dame.**
On choisit $2$ rois parmi $4$ : $\binom{4}{2}=6$ façons, puis $1$ dame parmi $4$ : $4$ façons.
**Étape 2 — Choisir les deux autres cartes.**
Il reste $32-4-4=24$ cartes qui ne sont ni rois ni dames ; on en choisit $2$ : $\binom{24}{2}=\dfrac{24\times23}{2}=276$ façons.
**Étape 3 — Multiplier.**
Le nombre de mains est $6\times4\times276=24\times276=6\,624$. On vérifie que ce nombre est bien inférieur au total $\binom{32}{5}=201\,376$.

> **Conclusion.** Il y a $\boxed{6624}$ mains contenant exactement $2$ rois et $1$ dame.`,
    r`**Étape 1 — Passer au complément.**
Un tirage contient au moins une boule de chaque couleur s'il n'est pas monochrome, c'est-à-dire s'il n'est ni entièrement rouge, ni entièrement blanc.
**Étape 2 — Compter les tirages monochromes.**
Nombre total de tirages de $3$ boules parmi $8$ : $\binom{8}{3}=56$. Tirages tout rouges : $\binom{5}{3}=10$. Tirages tout blancs : $\binom{3}{3}=1$.
**Étape 3 — Soustraire et écarter les distracteurs.**
Comme les deux cas monochromes sont disjoints, le nombre cherché est $56-10-1=45$, proposition C. La proposition A est la somme des cas écartés, la proposition B le total, la proposition D oublie la boule blanche. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $45$ ».`,
    r`**Étape 1 — Compter les parties de cardinal pair.**
Pour $x=1$, un ensemble à $1$ élément a une partie de cardinal pair ($\varnothing$) et une de cardinal impair : $E(1)=1=2^{0}$.
**Étape 2 — Utiliser une bijection.**
Fixons un élément $a$ de l'ensemble. L'application qui échange la présence de $a$ dans une partie associe à toute partie de cardinal pair une partie de cardinal impair, et réciproquement. C'est une bijection entre les deux familles, qui ont donc le même cardinal.
**Étape 3 — Conclure.**
La moitié des $2^x$ parties est de cardinal pair : $E(x)=\dfrac{2^x}{2}=2^{x-1}$. Pour $x=3$, $E(3)=1+3=4=2^{2}$ ; pour $x=4$, $E(4)=1+6+1=8=2^{3}$.

> **Conclusion.** On obtient $E(x)=\boxed{2^{x-1}}$, soit [code]2^(x-1)[/code].`,
  ],
  "tle-combinatoire-pieges-s0": [
    r`**Étape 1 — Identifier le modèle.**
Un tirage simultané ne tient pas compte de l'ordre et ne répète pas les boules : c'est une combinaison de $3$ éléments parmi $10$.
**Étape 2 — Calculer.**
$\binom{10}{3}=\dfrac{10\times9\times8}{3!}=\dfrac{720}{6}=120$.
**Étape 3 — Écarter les distracteurs.**
La proposition B est le nombre de tirages successifs sans remise ($10\times9\times8=720$) ; la proposition C autorise les répétitions ($10^3=1\,000$) ; la proposition D est le double du résultat. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $120$ ».`,
    r`**Étape 1 — Identifier le modèle.**
On tire successivement et sans remise, en notant l'ordre : c'est un arrangement de $2$ éléments parmi $8$.
**Étape 2 — Dénombrer.**
Il y a $8$ choix pour la première boule, puis $7$ choix pour la seconde, soit $8\times7=56$ résultats.
**Étape 3 — Contrôler.**
Chaque paire non ordonnée ($\binom{8}{2}=28$ paires) donne $2$ tirages ordonnés, et $28\times2=56$. On vérifie aussi que $56=8^2-8$, ce qui exclut les tirages avec la même boule deux fois.

> **Conclusion.** Il y a $\boxed{56}$ résultats possibles.`,
    r`**Étape 1 — Identifier le modèle.**
Un ensemble de $3$ lettres ne tient pas compte de l'ordre et ne répète pas les lettres : c'est une combinaison de $3$ éléments parmi $26$.
**Étape 2 — Calculer.**
$\binom{26}{3}=\dfrac{26\times25\times24}{6}=26\times25\times4=2\,600$.
**Étape 3 — Contrôler.**
Le nombre de mots de $3$ lettres distinctes (ordre comptant) est $26\times25\times24=15\,600$ ; chaque ensemble donne $3!=6$ mots et $15\,600/6=2\,600$.

> **Conclusion.** On peut former $\boxed{2600}$ ensembles de $3$ lettres, donc la réponse est « 2600 ».`,
    r`**Étape 1 — Identifier le modèle.**
Un mot de $2$ lettres distinctes est une liste ordonnée sans répétition : c'est un arrangement de $2$ éléments parmi $x$.
**Étape 2 — Dénombrer.**
Il y a $x$ choix pour la première lettre et $x-1$ pour la seconde, donc $M(x)=x(x-1)$.
**Étape 3 — Contrôler.**
Pour $x=5$, on obtient $5\times4=20$ mots de $2$ lettres distinctes ; on peut aussi écrire $M(x)=2\binom{x}{2}$, soit $2\times10=20$. Pour $x=2$, $M(2)=2$, les mots $AB$ et $BA$.

> **Conclusion.** On obtient $M(x)=\boxed{x(x-1)}$, soit [code]x*(x-1)[/code].`,
    r`**Étape 1 — Identifier le modèle.**
Un mot de $3$ lettres distinctes dont l'ordre compte est une liste ordonnée sans répétition : un arrangement de $3$ éléments parmi $26$.
**Étape 2 — Calculer.**
Il y a $26$ choix pour la première lettre, $25$ pour la deuxième et $24$ pour la troisième, soit $26\times25\times24=15\,600$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est le nombre d'ensembles de $3$ lettres ($\binom{26}{3}=2\,600$) ; la proposition B autorise les répétitions ($26^3$) ; la proposition D est $26\times3$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $15\,600$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Une main de $5$ cartes est un ensemble non ordonné de $5$ cartes distinctes choisies parmi $32$ : c'est une combinaison.
**Étape 2 — Calculer.**
$\binom{32}{5}=\dfrac{32\times31\times30\times29\times28}{5!}=\dfrac{24\,165\,120}{120}=201\,376$.
**Étape 3 — Contrôler.**
Le nombre de listes ordonnées de $5$ cartes distinctes serait $32\times31\times30\times29\times28=24\,165\,120$, soit $5!=120$ fois plus. Le quotient par $120$ redonne bien $201\,376$.

> **Conclusion.** On peut tirer $\boxed{201376}$ mains de $5$ cartes.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : un choix de $k$ éléments dans un ensemble à $n$ avec répétition et ordre donne $n^k$ listes : A est vraie. Pour B : sans répétition, il y a $n$ choix puis $n-1$, etc., soit $n(n-1)\cdots(n-k+1)$ arrangements : B est vraie. Pour C : chaque combinaison de $k$ éléments engendre $k!$ arrangements, donc $A_n^k=k!\binom{n}{k}$, soit $\binom{n}{k}=\dfrac{A_n^k}{k!}$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Un tirage simultané de $3$ boules parmi $10$ donne $\binom{10}{3}=120$ résultats, et non $720$ qui est le nombre de tirages successifs sans remise. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la formule des combinaisons.**
Le nombre de combinaisons de $2$ éléments parmi $x$ est $\binom{x}{2}=\dfrac{x(x-1)}{2}$.
**Étape 2 — Justifier par les arrangements.**
Les arrangements de $2$ éléments parmi $x$ sont au nombre de $x(x-1)$. Chaque combinaison donne $2!=2$ arrangements, donc on divise par $2$ : $C(x)=\dfrac{x(x-1)}{2}$.
**Étape 3 — Contrôler.**
Pour $x=4$, $\binom{4}{2}=6$ et $\dfrac{4\times3}{2}=6$. Pour $x=5$, $\binom{5}{2}=10$ et $\dfrac{5\times4}{2}=10$.

> **Conclusion.** On obtient $C(x)=\boxed{\dfrac{x(x-1)}{2}}$, soit [code]x*(x-1)/2[/code].`,
    r`**Étape 1 — Comparer les deux comptages.**
Un tirage successif sans remise de $3$ boules parmi $10$ donne $10\times9\times8=720$ résultats ordonnés.
**Étape 2 — Regrouper par ensemble.**
Un ensemble donné de $3$ boules peut sortir dans n'importe quel ordre : il y a $3!=6$ ordres possibles, donc chaque ensemble est compté $6$ fois.
**Étape 3 — Retrouver le nombre de tirages simultanés.**
En divisant $720$ par $6$, on obtient $120=\binom{10}{3}$, proposition B. La proposition A oublie que les $3$ boules sont distinctes ; la proposition C est le nombre de tirages simultanés ; la proposition D est le nombre de tirages ordonnés.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un ensemble de $4$ lettres ne tient pas compte de l'ordre et ne répète pas les lettres : c'est une combinaison de $4$ éléments parmi $26$.
**Étape 2 — Calculer.**
$\binom{26}{4}=\dfrac{26\times25\times24\times23}{4!}=\dfrac{26\times25\times24\times23}{24}=26\times25\times23$.
**Étape 3 — Terminer le calcul.**
$26\times25=650$ et $650\times23=14\,950$. On vérifie que ce nombre est bien le sixième de $A_{26}^4$ : $26\times25\times24\times23=358\,800$ et $358\,800/24=14\,950$.

> **Conclusion.** On peut former $\boxed{14950}$ ensembles de $4$ lettres.`,
    r`**Étape 1 — Identifier le modèle.**
Un tirage simultané de $2$ boules parmi $6$ est une combinaison de $2$ éléments parmi $6$.
**Étape 2 — Calculer.**
$\binom{6}{2}=\dfrac{6\times5}{2}=15$.
**Étape 3 — Contrôler.**
Les tirages ordonnés sont au nombre de $6\times5=30$ et chaque paire est comptée $2$ fois : $30/2=15$. En listant les paires d'un ensemble à $6$ éléments, on en trouve bien $15$.

> **Conclusion.** Il y a $\boxed{15}$ résultats distincts, donc la réponse est « 15 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{10}{3}=\dfrac{10\times9\times8}{6}=120$ : A est vraie. Pour B : un tirage successif sans remise de $3$ boules parmi $10$ donne $10\times9\times8=720$ résultats : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un ensemble de $3$ boules peut sortir dans $3!=6$ ordres différents : il est donc compté $6$ fois, et non $3$ fois. C est fausse.
**Étape 3 — Vérifier la proposition D.**
$A_{10}^3=10\times9\times8=720$ et $6\binom{10}{3}=6\times120=720$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Choisir l'as.**
Une main de $5$ cartes contenant exactement un as se construit en choisissant cet as parmi les $4$ as du jeu : $4$ façons.
**Étape 2 — Choisir les autres cartes.**
Les $4$ autres cartes sont choisies parmi les $28$ cartes qui ne sont pas des as : $\binom{28}{4}=20\,475$ façons.
**Étape 3 — Multiplier et écarter les distracteurs.**
Le nombre de mains est $4\times20\,475=81\,900$, proposition B. La proposition A oublie le choix de l'as ; la proposition C est le nombre total de mains ; la proposition D est le nombre de mains sans as ($\binom{28}{5}$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $81\,900$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un mot de $5$ lettres distinctes dont l'ordre compte est un arrangement de $5$ éléments parmi $26$.
**Étape 2 — Écrire le produit.**
Le nombre de mots est $26\times25\times24\times23\times22$.
**Étape 3 — Calculer par étapes.**
$26\times25=650$ ; $650\times24=15\,600$ ; $15\,600\times23=358\,800$ ; $358\,800\times22=7\,893\,600$. On vérifie que ce nombre vaut $5!\binom{26}{5}=120\times65\,780=7\,893\,600$.

> **Conclusion.** On peut former $\boxed{7893600}$ mots de $5$ lettres distinctes.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $A_{26}^3=26\times25\times24=15\,600$ : A est vraie. Pour B : $\binom{26}{3}=\dfrac{26\times25\times24}{6}=2\,600$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Chaque ensemble de $3$ lettres donne $3!=6$ mots, donc $A_{26}^3=3!\binom{26}{3}=6\times2\,600=15\,600$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$26\times25\times24$ est le nombre d'arrangements $A_{26}^3$, pas le nombre de combinaisons : $\binom{26}{3}=2\,600\ne15\,600$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire le coefficient binomial.**
$\binom{x}{3}$ compte les ensembles de $3$ éléments parmi $x$ : $\binom{x}{3}=\dfrac{x(x-1)(x-2)}{3!}$.
**Étape 2 — Simplifier.**
Comme $3!=6$, on obtient $\dfrac{x(x-1)(x-2)}{6}$.
**Étape 3 — Contrôler.**
Pour $x=4$, $\binom{4}{3}=4$ et $\dfrac{4\times3\times2}{6}=4$. Pour $x=5$, $\binom{5}{3}=10$ et $\dfrac{5\times4\times3}{6}=10$. Pour $x=3$, on obtient $1$.

> **Conclusion.** On obtient $\binom{x}{3}=\boxed{\dfrac{x(x-1)(x-2)}{6}}$, soit [code]x*(x-1)*(x-2)/6[/code].`,
    r`**Étape 1 — Identifier le modèle.**
On tire $4$ boules simultanément parmi $12$ : c'est une combinaison de $4$ éléments parmi $12$.
**Étape 2 — Calculer.**
$\binom{12}{4}=\dfrac{12\times11\times10\times9}{4!}=\dfrac{11\,880}{24}=495$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est le nombre d'arrangements $A_{12}^4=12\times11\times10\times9=11\,880$ ; la proposition B est $495\times4$ ; la proposition C autorise les répétitions ($12^4$). Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $495$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Un ensemble de $5$ lettres parmi $26$ est une combinaison de $5$ éléments parmi $26$.
**Étape 2 — Calculer.**
$\binom{26}{5}=\dfrac{26\times25\times24\times23\times22}{5!}=\dfrac{7\,893\,600}{120}=65\,780$.
**Étape 3 — Contrôler.**
On peut aussi écrire $\binom{26}{5}=\dfrac{26\times25\times24\times23\times22}{120}$ et simplifier par $24$ : $\dfrac{26\times25\times23\times22}{5}=\dfrac{328\,900}{5}=65\,780$.

> **Conclusion.** On peut former $\boxed{65780}$ ensembles de $5$ lettres.`,
    r`**Étape 1 — Fixer le plus grand numéro.**
Pour que le plus grand numéro tiré soit $6$, il faut que la boule $6$ fasse partie du tirage et que les $2$ autres boules soient choisies parmi les boules $1$, $2$, $3$, $4$ et $5$.
**Étape 2 — Dénombrer.**
Le choix des $2$ autres boules se fait parmi $5$ boules : $\binom{5}{2}=10$ tirages.
**Étape 3 — Écarter les distracteurs.**
La proposition A compte $\binom{7}{2}=21$ choix (on oublie d'exclure les boules $7$ et $8$) ; la proposition B est le nombre total de tirages $\binom{8}{3}=56$ ; la proposition D double le résultat. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Compter les mots avec répétitions.**
Avec $x$ lettres, un mot de $2$ lettres avec répétitions autorisées est une $2$-liste : $G(x)=x^2$.
**Étape 2 — Compter les mots sans répétition.**
Un mot de $2$ lettres distinctes est un arrangement de $2$ éléments parmi $x$ : $H(x)=x(x-1)$.
**Étape 3 — Calculer la différence.**
$G(x)-H(x)=x^2-x(x-1)=x^2-x^2+x=x$. On vérifie pour $x=3$ : $G(3)=9$ mots ($AA,AB,AC,BA,BB,BC,CA,CB,CC$) et $H(3)=6$ mots sans répétition, la différence $3$ correspond aux mots $AA$, $BB$ et $CC$.

> **Conclusion.** On obtient $G(x)-H(x)=\boxed{x}$, soit [code]x[/code].`,
  ],
  "tle-combinatoire-pieges-s1": [
    r`**Étape 1 — Vérifier que les lettres sont distinctes.**
Le mot LOUP comporte $4$ lettres toutes différentes : chaque anagramme correspond à une permutation de ces $4$ lettres.
**Étape 2 — Calculer.**
Le nombre d'anagrammes est $4!=4\times3\times2\times1=24$.
**Étape 3 — Contrôler.**
Chaque anagramme est unique car aucune lettre n'est répétée : aucune division n'est nécessaire. On peut construire le mot lettre à lettre : $4$ choix pour la première, $3$ pour la deuxième, $2$ pour la troisième et $1$ pour la dernière, soit $4\times3\times2\times1=24$.

> **Conclusion.** Le mot LOUP possède $\boxed{24}$ anagrammes.`,
    r`**Étape 1 — Repérer la lettre répétée.**
Le mot ANNE comporte $4$ lettres dont deux N identiques. En permutant les $4$ lettres, on obtient $4!=24$ listes, mais chaque anagramme est comptée deux fois, en échangeant les deux N.
**Étape 2 — Diviser par le nombre de permutations des lettres identiques.**
Le nombre d'anagrammes est $\dfrac{4!}{2!}=\dfrac{24}{2}=12$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $4!$ sans division ; la proposition C est $3!$ ; la proposition D est le nombre de lettres. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Identifier les lettres répétées.**
Le mot ELLE comporte $4$ lettres : deux E identiques et deux L identiques.
**Étape 2 — Diviser par les permutations des lettres identiques.**
En permutant les $4$ lettres, on obtient $4!=24$ listes. Chaque anagramme est comptée $2!$ fois pour les E et $2!$ fois pour les L, soit $2\times2=4$ fois.
**Étape 3 — Calculer.**
Le nombre d'anagrammes est $\dfrac{4!}{2!\times2!}=\dfrac{24}{4}=6$ : EELL, ELEL, ELLE, LEEL, LELE et LLEE. On vérifie qu'il y en a bien $6$.

> **Conclusion.** Le mot ELLE possède $\boxed{6}$ anagrammes, donc la réponse est « 6 ».`,
    r`**Étape 1 — Choisir les trois lettres.**
Le nombre de façons de choisir $3$ lettres parmi $x$ est $\binom{x}{3}$.
**Étape 2 — Ordonner les trois lettres.**
Pour chaque choix, les $3$ lettres peuvent être ordonnées de $3!=6$ façons : $R(x)=3!\binom{x}{3}$.
**Étape 3 — Simplifier et contrôler.**
$R(x)=6\times\dfrac{x(x-1)(x-2)}{6}=x(x-1)(x-2)$. Pour $x=4$, on obtient $4\times3\times2=24$, ce qui correspond à $A_4^3=24$. Pour $x=3$, $R(3)=6$.

> **Conclusion.** On obtient $R(x)=\boxed{x(x-1)(x-2)}$, soit [code]x*(x-1)*(x-2)[/code].`,
    r`**Étape 1 — Repérer les lettres répétées.**
Le mot BANANE comporte $6$ lettres : deux A identiques, deux N identiques, un B et un E.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Les $6$ lettres donnent $6!=720$ permutations. Chaque anagramme est obtenue $2!$ fois en échangeant les A et $2!$ fois en échangeant les N, soit $2!\times2!=4$ fois.
**Étape 3 — Calculer et écarter les distracteurs.**
$\dfrac{6!}{2!\times2!}=\dfrac{720}{4}=180$, proposition C. La proposition A oublie la division, la proposition B divise par $2$ seulement, la proposition D divise par $8$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $180$ ».`,
    r`**Étape 1 — Identifier les lettres répétées.**
Le mot BALLE comporte $5$ lettres : deux L identiques, un B, un A et un E.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Sans tenir compte des répétitions, il y a $5!=120$ permutations. Chaque anagramme est comptée $2!$ fois en échangeant les deux L.
**Étape 3 — Calculer.**
Le nombre d'anagrammes est $\dfrac{5!}{2!}=\dfrac{120}{2}=60$. On vérifie en listant la position des deux L parmi les $5$ places : $\binom{5}{2}=10$ choix, puis $3!=6$ ordres pour B, A et E, soit $10\times6=60$.

> **Conclusion.** Le mot BALLE possède $\boxed{60}$ anagrammes.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : BANANE a $6$ lettres avec deux A et deux N, donc $\dfrac{6!}{2!\times2!}=\dfrac{720}{4}=180$ anagrammes : A est vraie. Pour B : un comité de $3$ personnes parmi $8$ se choisit de $\binom{8}{3}=56$ façons ; attribuer $3$ rôles distincts revient à ordonner ces $3$ personnes, $3!=6$ façons, soit $56\times6=336=A_8^3$ bureaux : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Diviser par $k!$ ne se justifie que si chaque objet a été compté exactement $k!$ fois. Avec des éléments identiques, le nombre de permutations distinctes n'est plus $k!$. C est fausse.
**Étape 3 — Vérifier la proposition D.**
C'est la formule des permutations avec répétitions : $k!$ permutations, divisées par les $m_1!m_2!\cdots$ échanges de lettres identiques. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Interpréter le produit.**
$\binom{x}{2}$ compte les ensembles de $2$ éléments parmi $x$ ; les multiplier par $2=2!$ revient à ordonner chaque paire.
**Étape 2 — Calculer.**
$\binom{x}{2}\times2=\dfrac{x(x-1)}{2}\times2=x(x-1)$.
**Étape 3 — Contrôler.**
Pour $x=4$, on obtient $\binom{4}{2}\times2=6\times2=12$ et $x(x-1)=4\times3=12$. On retrouve $A_4^2=4\times3=12$ listes ordonnées de $2$ éléments distincts parmi $4$.

> **Conclusion.** On obtient $\binom{x}{2}\times2=\boxed{x(x-1)}$, soit [code]x*(x-1)[/code].`,
    r`**Étape 1 — Vérifier que les lettres sont distinctes.**
Le mot MATHS comporte $5$ lettres toutes différentes.
**Étape 2 — Calculer.**
Chaque anagramme est une permutation des $5$ lettres : il y en a $5!=5\times4\times3\times2\times1=120$.
**Étape 3 — Écarter les distracteurs.**
La proposition A est le nombre de lettres ; la proposition B est $4!$ ; la proposition C est $5\times4\times3=60$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $120$ ».`,
    r`**Étape 1 — Repérer la lettre répétée.**
Le mot VOULOIR comporte $7$ lettres dont deux O identiques ; les autres lettres V, U, L, I, R sont distinctes.
**Étape 2 — Diviser par les permutations des lettres identiques.**
En permutant les $7$ lettres, on obtient $7!=5\,040$ listes. Chaque anagramme est comptée $2!$ fois à cause de l'échange des deux O.
**Étape 3 — Calculer.**
Le nombre d'anagrammes est $\dfrac{7!}{2!}=\dfrac{5\,040}{2}=2\,520$. On vérifie que ce nombre est bien la moitié de $7!$, ni plus ni moins.

> **Conclusion.** Le mot VOULOIR possède $\boxed{2520}$ anagrammes.`,
    r`**Étape 1 — Choisir le bureau ou les membres ?**
L'ordre des rôles compte : un bureau est un triplet ordonné (président, trésorier, secrétaire) de $3$ personnes distinctes parmi $8$.
**Étape 2 — Dénombrer par étapes.**
Il y a $8$ choix pour le président, $7$ pour le trésorier et $6$ pour le secrétaire, soit $8\times7\times6=336$ bureaux.
**Étape 3 — Contrôler par les combinaisons.**
On peut aussi choisir le comité de $3$ membres ($\binom{8}{3}=56$ façons) puis répartir les $3$ rôles ($3!=6$ façons) : $56\times6=336$. Le nombre de bureaux est bien $6$ fois le nombre de comités.

> **Conclusion.** L'association peut former $\boxed{336}$ bureaux, donc la réponse est « 336 ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : $\binom{8}{3}=\dfrac{8\times7\times6}{6}=56$ : A est vraie. Pour B : attribuer $3$ rôles distincts à $3$ personnes est une permutation de ces $3$ personnes : $3!=6$ répartitions, B est vraie. Pour C : $56\times6=336$ bureaux, ce qui correspond à $A_8^3=8\times7\times6=336$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Le mot BALLE a $5$ lettres dont deux L identiques : il a $\dfrac{5!}{2!}=60$ anagrammes, et non $5!=120$ qui compte deux fois chaque anagramme. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Compter les lettres de chaque sorte.**
Le mot MISSISSIPPI comporte $11$ lettres : un M, quatre I, quatre S et deux P.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Sur les $11!$ permutations, chaque anagramme est comptée $4!$ fois pour les I, $4!$ fois pour les S et $2!$ fois pour les P.
**Étape 3 — Calculer et écarter les distracteurs.**
$\dfrac{11!}{4!\,4!\,2!}=\dfrac{39\,916\,800}{24\times24\times2}=\dfrac{39\,916\,800}{1\,152}=34\,650$, proposition C. La proposition A oublie la division par $2!$ des P ; la proposition B est le double ; la proposition D ne divise pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $34\,650$ ».`,
    r`**Étape 1 — Repérer les lettres identiques.**
Le mot comporte $8$ lettres : trois A identiques et cinq lettres distinctes entre elles et différentes de A.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Les $8$ lettres donnent $8!=40\,320$ permutations ; chaque anagramme est comptée $3!$ fois en permutant les trois A.
**Étape 3 — Calculer.**
Le nombre d'anagrammes est $\dfrac{8!}{3!}=\dfrac{40\,320}{6}=6\,720$. On peut contrôler en choisissant les $3$ positions des A parmi $8$ ($\binom{8}{3}=56$), puis en plaçant les $5$ autres lettres ($5!=120$), soit $56\times120=6\,720$.

> **Conclusion.** Ce mot possède $\boxed{6720}$ anagrammes.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : BANANE a deux A et deux N, donc $\dfrac{6!}{2!\times2!}=\dfrac{720}{4}=180$ anagrammes : A est vraie. Pour B : MISSISSIPPI a $11$ lettres avec quatre I, quatre S et deux P, donc $\dfrac{11!}{4!\,4!\,2!}=\dfrac{39\,916\,800}{1\,152}=34\,650$ anagrammes : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un mot de $8$ lettres avec trois lettres identiques et cinq lettres distinctes a $\dfrac{8!}{3!}=\dfrac{40\,320}{6}=6\,720$ anagrammes : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$A_8^3=8\times7\times6=336$, tandis que $56=\binom{8}{3}$ est le nombre de combinaisons. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Exprimer chaque terme.**
$A_x^2=x(x-1)$ compte les listes ordonnées de $2$ éléments distincts parmi $x$, et $\binom{x}{2}=\dfrac{x(x-1)}{2}$ compte les paires non ordonnées.
**Étape 2 — Calculer la différence.**
$A_x^2-\binom{x}{2}=x(x-1)-\dfrac{x(x-1)}{2}=\dfrac{x(x-1)}{2}$.
**Étape 3 — Interpréter et contrôler.**
La différence entre les listes ordonnées et les paires est égale au nombre de paires, car $A_x^2=2\binom{x}{2}$. Pour $x=5$, $A_5^2=20$, $\binom{5}{2}=10$ et $20-10=10=\dfrac{5\times4}{2}$.

> **Conclusion.** On obtient $A_x^2-\binom{x}{2}=\boxed{\dfrac{x(x-1)}{2}}$, soit [code]x*(x-1)/2[/code].`,
    r`**Étape 1 — Compter les lettres de chaque sorte.**
Le mot ABRACADABRA comporte $11$ lettres : cinq A, deux B, deux R, un C et un D.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Chaque anagramme est comptée $5!$ fois pour les A, $2!$ fois pour les B et $2!$ fois pour les R.
**Étape 3 — Calculer et écarter les distracteurs.**
$\dfrac{11!}{5!\,2!\,2!}=\dfrac{39\,916\,800}{120\times2\times2}=\dfrac{39\,916\,800}{480}=83\,160$, proposition A. La proposition B est la moitié du résultat ; la proposition C oublie la division par $2!$ des R (elle vaut $166\,320$) ; la proposition D ne divise pas. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $83\,160$ ».`,
    r`**Étape 1 — Compter les lettres identiques.**
On a $9$ lettres au total : trois A identiques, deux B identiques et quatre lettres distinctes.
**Étape 2 — Diviser par les permutations des lettres identiques.**
Les $9!$ permutations comptent chaque mot $3!$ fois pour les A et $2!$ fois pour les B, soit $12$ fois.
**Étape 3 — Calculer.**
Le nombre de mots est $\dfrac{9!}{3!\,2!}=\dfrac{362\,880}{12}=30\,240$. On peut contrôler en choisissant les positions des A ($\binom{9}{3}=84$), puis celles des B ($\binom{6}{2}=15$), puis en plaçant les $4$ autres lettres ($4!=24$) : $84\times15\times24=30\,240$.

> **Conclusion.** On peut former $\boxed{30240}$ mots de $9$ lettres.`,
    r`**Étape 1 — Compter les chiffres répétés.**
Les $7$ chiffres comportent trois $1$, deux $2$ et deux $3$.
**Étape 2 — Diviser par les permutations des chiffres identiques.**
Sur les $7!$ permutations, chaque nombre est compté $3!$ fois pour les $1$, $2!$ fois pour les $2$ et $2!$ fois pour les $3$.
**Étape 3 — Calculer et écarter les distracteurs.**
$\dfrac{7!}{3!\,2!\,2!}=\dfrac{5\,040}{6\times2\times2}=\dfrac{5\,040}{24}=210$, proposition B. La proposition A est $7!$ ; la proposition C est le double ; la proposition D est le tiers. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $210$ ».`,
    r`**Étape 1 — Identifier le modèle.**
Une liste ordonnée de $4$ personnes distinctes parmi $x$ est un arrangement de $4$ éléments parmi $x$.
**Étape 2 — Dénombrer par étapes.**
Il y a $x$ choix pour le président, $x-1$ pour le vice-président, $x-2$ pour le trésorier et $x-3$ pour le secrétaire, soit $P(x)=x(x-1)(x-2)(x-3)$.
**Étape 3 — Contrôler avec les combinaisons.**
On peut aussi choisir le comité de $4$ personnes ($\binom{x}{4}$ façons) puis répartir les $4$ rôles ($4!=24$ façons) : $P(x)=24\binom{x}{4}=24\times\dfrac{x(x-1)(x-2)(x-3)}{24}=x(x-1)(x-2)(x-3)$. Pour $x=5$, $P(5)=5\times4\times3\times2=120$.

> **Conclusion.** On obtient $P(x)=\boxed{x(x-1)(x-2)(x-3)}$, soit [code]x*(x-1)*(x-2)*(x-3)[/code].`,
  ],
  "tle-combinatoire-pieges-s2": [
    r`**Étape 1 — Passer au complément.**
Un comité de $3$ personnes contient au moins une fille s'il n'est pas composé uniquement de garçons.
**Étape 2 — Calculer.**
Nombre total de comités de $3$ parmi $9$ personnes : $\binom{9}{3}=84$. Comités uniquement masculins, choisis parmi les $4$ garçons : $\binom{4}{3}=4$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$84-4=80$, proposition B. La proposition A est le résultat du raisonnement fautif qui choisit une fille puis $2$ personnes parmi les $8$ restantes ($5\times28=140$) ; la proposition C est le total ; la proposition D compte les comités avec exactement une fille. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $80$ ».`,
    r`**Étape 1 — Compter le complément.**
Un comité de $3$ personnes parmi $9$ contient au moins une fille si et seulement s'il n'est pas formé uniquement de garçons.
**Étape 2 — Calculer.**
Nombre total de comités : $\binom{9}{3}=84$. Comités de $3$ garçons parmi $5$ : $\binom{5}{3}=10$.
**Étape 3 — Soustraire et contrôler.**
$84-10=74$. Vérification directe : une fille exactement donne $4\times\binom{5}{2}=4\times10=40$ comités, deux filles donnent $\binom{4}{2}\times5=6\times5=30$ comités, trois filles donnent $\binom{4}{3}=4$ comités, soit $40+30+4=74$.

> **Conclusion.** On peut former $\boxed{74}$ comités contenant au moins une fille.`,
    r`**Étape 1 — Identifier le modèle.**
Un comité uniquement masculin de $3$ personnes est un ensemble de $3$ garçons choisis parmi les $4$ garçons du groupe : c'est une combinaison.
**Étape 2 — Calculer.**
$\binom{4}{3}=\dfrac{4\times3\times2}{6}=4$.
**Étape 3 — Contrôler.**
Les $4$ comités sont obtenus en écartant un garçon à chaque fois : il y en a bien $4$. C'est aussi le nombre de comités sans fille, qui sert de complément pour compter les comités contenant au moins une fille : $\binom{9}{3}-4=84-4=80$.

> **Conclusion.** On peut former $\boxed{4}$ comités de garçons, donc la réponse est « 4 ».`,
    r`**Étape 1 — Identifier le modèle.**
Choisir un président puis un vice-président, c'est choisir une liste ordonnée de $2$ personnes distinctes parmi $x$ : un arrangement.
**Étape 2 — Dénombrer.**
Il y a $x$ choix pour le président et $x-1$ choix pour le vice-président, donc $D(x)=x(x-1)$.
**Étape 3 — Contrôler.**
Pour $x=5$, on obtient $5\times4=20$ bureaux. On peut aussi choisir la paire non ordonnée ($\binom{5}{2}=10$) puis attribuer les $2$ rôles ($2$ façons) : $10\times2=20$.

> **Conclusion.** On obtient $D(x)=\boxed{x(x-1)}$, soit [code]x*(x-1)[/code].`,
    r`**Étape 1 — Passer au complément.**
Un comité de $3$ personnes parmi $11$ contient au moins une fille s'il n'est pas formé uniquement de garçons.
**Étape 2 — Calculer.**
Nombre total de comités : $\binom{11}{3}=\dfrac{11\times10\times9}{6}=165$. Comités de $3$ garçons parmi $5$ : $\binom{5}{3}=10$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$165-10=155$, proposition C. La proposition A est le total ; la proposition B est le nombre de comités sans fille ; la proposition D est le résultat du raisonnement fautif $6\times\binom{10}{2}=6\times45=270$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $155$ ».`,
    r`**Étape 1 — Compter le complément.**
Un comité de $4$ personnes parmi $10$ contient au moins une fille s'il n'est pas formé uniquement de garçons.
**Étape 2 — Calculer.**
Nombre total de comités : $\binom{10}{4}=210$. Il n'y a qu'un seul comité de $4$ garçons, puisque le groupe en compte exactement $4$ : $\binom{4}{4}=1$.
**Étape 3 — Soustraire.**
Le nombre cherché est $210-1=209$. On vérifie que ce nombre est bien inférieur au total $210$ et positif : la quasi-totalité des comités contient au moins une fille, car il n'y a que $4$ garçons.

> **Conclusion.** On peut former $\boxed{209}$ comités contenant au moins une fille.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : le principe additif additionne les nombres de possibilités de cas disjoints, sinon les issues communes seraient comptées deux fois : A est vraie. Pour B : imposer d'abord la personne puis compléter le reste compte plusieurs fois le même comité, par exemple $5\times\binom{8}{2}=140$ au lieu de $80$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Un nombre de cas favorables est une partie du total : il ne peut jamais dépasser le nombre total d'objets à compter. Si c'est le cas, le procédé de comptage compte plusieurs fois certains objets. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Le contraire de « au moins une fille » est « aucune fille » : le complément se compte donc en choisissant uniquement des garçons. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier le modèle.**
Un comité de $3$ personnes parmi $x$ est un ensemble non ordonné de $3$ éléments distincts : c'est une combinaison.
**Étape 2 — Écrire la formule.**
$C(x)=\binom{x}{3}=\dfrac{x(x-1)(x-2)}{3!}=\dfrac{x(x-1)(x-2)}{6}$.
**Étape 3 — Contrôler.**
Pour $x=4$, $C(4)=\dfrac{4\times3\times2}{6}=4$ ; or un ensemble à $4$ éléments a bien $4$ parties de cardinal $3$. Pour $x=5$, $C(5)=\dfrac{5\times4\times3}{6}=10$.

> **Conclusion.** On obtient $C(x)=\boxed{\dfrac{x(x-1)(x-2)}{6}}$, soit [code]x*(x-1)*(x-2)/6[/code].`,
    r`**Étape 1 — Choisir la fille puis les garçons.**
Un comité de $3$ avec exactement une fille se construit en choisissant la fille parmi $7$ ($7$ façons), puis $2$ garçons parmi $5$ ($\binom{5}{2}=10$ façons).
**Étape 2 — Multiplier.**
Le nombre de comités est $7\times\binom{5}{2}=7\times10=70$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $\binom{7}{2}$ ; la proposition B est le nombre de comités avec exactement deux filles ($\binom{7}{2}\times5=105$) ; la proposition C est $7\times5$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $70$ ».`,
    r`**Étape 1 — Passer au complément.**
Un comité de $3$ parmi $12$ personnes contient au moins une fille s'il n'est pas formé uniquement de garçons.
**Étape 2 — Calculer.**
Nombre total de comités : $\binom{12}{3}=\dfrac{12\times11\times10}{6}=220$. Comités de $3$ garçons parmi $5$ : $\binom{5}{3}=10$.
**Étape 3 — Soustraire et contrôler.**
$220-10=210$. Vérification par les cas disjoints : exactement une fille donne $7\times\binom{5}{2}=70$, exactement deux filles donnent $\binom{7}{2}\times5=105$, exactement trois filles donnent $\binom{7}{3}=35$, et $70+105+35=210$.

> **Conclusion.** On peut former $\boxed{210}$ comités contenant au moins une fille.`,
    r`**Étape 1 — Choisir les deux filles.**
Pour un comité de $3$ avec exactement deux filles, on choisit les $2$ filles parmi $7$ : $\binom{7}{2}=21$ façons.
**Étape 2 — Choisir le garçon.**
Le troisième membre est un garçon choisi parmi $5$ : $5$ façons.
**Étape 3 — Multiplier.**
Le nombre de comités est $\binom{7}{2}\times5=21\times5=105$. On peut vérifier que le total des comités contenant au moins une fille est $210$ et que $70+105+35=210$ avec les comités à une, deux et trois filles.

> **Conclusion.** On peut former $\boxed{105}$ comités, donc la réponse est « 105 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\binom{9}{3}=84$, $\binom{4}{3}=4$ et $84-4=80$ : A est vraie. Pour B : le raisonnement donne $5\times\binom{8}{2}=5\times28=140$, or $140>84=\binom{9}{3}$ : c'est impossible, donc ce raisonnement compte des comités plusieurs fois. B est vraie.
**Étape 2 — Vérifier la proposition C.**
Choisir une fille ($5$ façons) et $2$ garçons parmi $4$ ($\binom{4}{2}=6$ façons) donne $5\times6=30$ comités avec exactement une fille : C est vraie.
**Étape 3 — Vérifier la proposition D.**
Un comité de $3$ filles est compté $3$ fois par le raisonnement fautif : on peut choisir n'importe laquelle des $3$ filles comme « fille imposée ». D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Passer au complément.**
Un comité de $4$ personnes contient au moins deux filles s'il ne contient ni zéro fille ni exactement une fille.
**Étape 2 — Compter les cas écartés.**
Nombre total de comités : $\binom{14}{4}=1\,001$. Comités sans fille (4 garçons parmi 6) : $\binom{6}{4}=15$. Comités avec exactement une fille : $\binom{8}{1}\binom{6}{3}=8\times20=160$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$1\,001-15-160=826$, proposition A. La proposition B est $1\,001-15$ (on oublie les comités à une fille) ; la proposition C est le nombre de comités à exactement une fille ; la proposition D est $826+15$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $826$ ».`,
    r`**Étape 1 — Séparer en cas disjoints.**
Une main de $4$ cartes contenant au moins deux rois contient exactement $2$, exactement $3$ ou exactement $4$ rois : ces trois cas sont disjoints.
**Étape 2 — Dénombrer chaque cas.**
Exactement $2$ rois : $\binom{4}{2}\binom{28}{2}=6\times378=2\,268$. Exactement $3$ rois : $\binom{4}{3}\binom{28}{1}=4\times28=112$. Exactement $4$ rois : $\binom{4}{4}=1$.
**Étape 3 — Additionner.**
Le nombre de mains est $2\,268+112+1=2\,381$. On peut contrôler que ce nombre est inférieur au total $\binom{32}{4}=35\,960$.

> **Conclusion.** Il y a $\boxed{2381}$ mains contenant au moins deux rois.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : on a $\binom{14}{4}-\binom{6}{4}-\binom{8}{1}\binom{6}{3}=1\,001-15-160=826$ : A est vraie. Pour B : $\binom{4}{2}\binom{28}{2}+\binom{4}{3}\binom{28}{1}+1=2\,268+112+1=2\,381$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Les cas favorables forment une partie des objets comptés : leur nombre ne peut jamais dépasser le total. Si un comptage donne plus que le total, c'est qu'il compte des objets plusieurs fois. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Le contraire de « au moins deux » est « strictement moins de deux », c'est-à-dire « au plus un ». D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Compter toutes les parties.**
Un ensemble à $x$ éléments possède $2^x$ parties.
**Étape 2 — Retirer la partie vide.**
La seule partie qui n'est pas non vide est l'ensemble vide : il y en a $1$. Le nombre de parties non vides est donc $S(x)=2^x-1$.
**Étape 3 — Contrôler.**
Pour $x=3$, les parties non vides sont les $7$ parties autres que $\varnothing$, et $2^3-1=7$. Pour $x=1$, il n'y a qu'une partie non vide, $\{a\}$, et $2^1-1=1$.

> **Conclusion.** On obtient $S(x)=\boxed{2^x-1}$, soit [code]2^x-1[/code].`,
    r`**Étape 1 — Passer au complément.**
Un comité de $5$ personnes parmi $18$ ne convient pas s'il n'a aucune fille, s'il n'a qu'une fille, ou s'il n'a aucun garçon (il est alors formé de $5$ filles). Ces trois cas sont disjoints.
**Étape 2 — Calculer les cas écartés.**
Total : $\binom{18}{5}=8\,568$. Aucune fille : $\binom{8}{5}=56$. Une fille exactement : $\binom{10}{1}\binom{8}{4}=10\times70=700$. Aucun garçon : $\binom{10}{5}=252$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$8\,568-56-700-252=7\,560$, proposition C. La proposition A est le total ; la proposition B oublie les comités sans garçon ($8\,568-56-700=7\,812$) ; la proposition D est une valeur arbitraire. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $7\,560$ ».`,
    r`**Étape 1 — Passer au complément.**
Un comité de $4$ personnes parmi $11$ ne comprend pas à la fois au moins une fille et au moins un garçon s'il est entièrement masculin ou entièrement féminin.
**Étape 2 — Compter les cas écartés.**
Nombre total de comités : $\binom{11}{4}=330$. Comités de $4$ garçons : $\binom{5}{4}=5$. Comités de $4$ filles : $\binom{6}{4}=15$.
**Étape 3 — Soustraire.**
Les deux cas écartés sont disjoints, donc le nombre cherché est $330-5-15=310$. On vérifie qu'il est bien inférieur au total $330$ et positif.

> **Conclusion.** On peut former $\boxed{310}$ comités comprenant au moins une fille et au moins un garçon.`,
    r`**Étape 1 — Utiliser le principe d'inclusion-exclusion.**
Notons $R$ l'ensemble des mains sans roi et $D$ l'ensemble des mains sans dame. Les mains cherchées sont celles qui ne sont ni dans $R$ ni dans $D$.
**Étape 2 — Calculer chaque terme.**
Total : $\binom{32}{5}=201\,376$. Mains sans roi : $\binom{28}{5}=98\,280$. Mains sans dame : $\binom{28}{5}=98\,280$. Mains sans roi ni dame : $\binom{24}{5}=42\,504$.
**Étape 3 — Appliquer la formule et écarter les distracteurs.**
$201\,376-98\,280-98\,280+42\,504=47\,320$, proposition A. La proposition B est le nombre de mains contenant au moins un roi sans condition sur les dames ; la proposition C est le résultat du calcul $201\,376-98\,280-98\,280$ où l'on a oublié de rajouter les mains sans roi ni dame ; la proposition D est le nombre total de mains. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $47\,320$ ».`,
    r`**Étape 1 — Déterminer les éléments disponibles.**
Une partie ne contenant pas l'élément fixé $a$ est une partie de l'ensemble privé de $a$, qui contient $x-1$ éléments : il y en a $2^{x-1}$.
**Étape 2 — Retirer la partie vide.**
Parmi ces $2^{x-1}$ parties, une seule est vide ; les parties non vides ne contenant pas $a$ sont donc au nombre de $2^{x-1}-1$.
**Étape 3 — Contrôler.**
Pour $x=3$, avec $E=\{a,b,c\}$, les parties non vides ne contenant pas $a$ sont $\{b\}$, $\{c\}$ et $\{b,c\}$, soit $3=2^{2}-1$. Pour $x=1$, il n'y en a aucune et $2^{0}-1=0$.

> **Conclusion.** On obtient $N(x)=\boxed{2^{x-1}-1}$, soit [code]2^(x-1)-1[/code].`,
  ],
  "tle-combinatoire-pieges-s3": [
    r`**Étape 1 — Traduire la condition.**
Une partie possède au moins deux éléments si elle n'a ni zéro ni un élément. Le complément de « au moins deux » est donc « au plus un ».
**Étape 2 — Compter le complément.**
Un ensemble à $10$ éléments possède $2^{10}=1\,024$ parties. Celles qui ont zéro ou un élément sont au nombre de $\binom{10}{0}+\binom{10}{1}=1+10=11$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$1\,024-11=1\,013$, proposition C. La proposition A est le total, la proposition B le complément, la proposition D oublie la partie vide. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1\,013$ ».`,
    r`**Étape 1 — Compter le total.**
Un ensemble à $8$ éléments possède $2^8=256$ parties.
**Étape 2 — Compter les parties de cardinal au plus un.**
Il y a la partie vide ($\binom{8}{0}=1$) et les parties réduites à un élément ($\binom{8}{1}=8$), soit $1+8=9$ parties.
**Étape 3 — Soustraire.**
Le nombre de parties possédant au moins deux éléments est $256-9=247$. On vérifie que ce nombre est bien compris entre $0$ et $256$.

> **Conclusion.** Il y a $\boxed{247}$ parties possédant au moins deux éléments.`,
    r`**Étape 1 — Traduire « au plus un ».**
Une partie possède au plus un élément si elle est vide ou réduite à un seul élément.
**Étape 2 — Additionner les cas disjoints.**
Parties vides : $\binom{6}{0}=1$. Parties à un élément : $\binom{6}{1}=6$. Ces deux cas sont disjoints.
**Étape 3 — Conclure.**
Le nombre cherché est $1+6=7$. On peut vérifier que le complément, les parties possédant au moins deux éléments, vaut $2^6-7=64-7=57$.

> **Conclusion.** Il y a $\boxed{7}$ parties possédant au plus un élément, donc la réponse est « 7 ».`,
    r`**Étape 1 — Séparer selon le cardinal.**
Une partie possédant au plus un élément est soit vide, soit réduite à un élément.
**Étape 2 — Dénombrer chaque cas.**
Il y a $\binom{x}{0}=1$ partie vide et $\binom{x}{1}=x$ parties à un élément.
**Étape 3 — Additionner et contrôler.**
$A(x)=1+x=x+1$. Pour $x=6$, on obtient $7$ parties (la partie vide et les $6$ singletons), ce qui correspond bien à $\binom{6}{0}+\binom{6}{1}=1+6=7$.

> **Conclusion.** On obtient $A(x)=\boxed{x+1}$, soit [code]x+1[/code].`,
    r`**Étape 1 — Passer au complément.**
Une main de $5$ cartes contient au moins un as si elle n'est pas formée uniquement de cartes qui ne sont pas des as.
**Étape 2 — Calculer les deux nombres.**
Nombre total de mains de $5$ cartes parmi $52$ : $\binom{52}{5}=2\,598\,960$. Mains sans as, choisies parmi les $48$ autres cartes : $\binom{48}{5}=1\,712\,304$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$2\,598\,960-1\,712\,304=886\,656$, proposition B. La proposition A est le nombre de mains sans as ; la proposition C est le total ; la proposition D est le nombre de mains avec exactement un as ($4\times\binom{48}{4}=778\,320$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $886\,656$ ».`,
    r`**Étape 1 — Compter le total.**
Un ensemble à $9$ éléments possède $2^9=512$ parties.
**Étape 2 — Compter les parties de cardinal au plus un.**
Partie vide : $\binom{9}{0}=1$. Parties à un élément : $\binom{9}{1}=9$. Total : $10$.
**Étape 3 — Soustraire.**
Le nombre de parties possédant au moins deux éléments est $512-10=502$. On vérifie que ce nombre est bien inférieur à $512$.

> **Conclusion.** Il y a $\boxed{502}$ parties possédant au moins deux éléments.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : « au moins deux » se traduit par $k\ge 2$, dont le contraire est $k\le 1$, soit « au plus un » : A est vraie. Pour B : la convention $\binom{n}{k}=0$ pour $k<0$ ou $k>n$ permet d'écrire les sommes sans exception : B est vraie. Pour C : $2^{10}=1\,024$ et $\binom{10}{0}+\binom{10}{1}=11$, donc $1\,024-11=1\,013$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
Les multiples de $2$ et ceux de $3$ se recoupent : les multiples de $6$ sont comptés deux fois. Il y en a $\lfloor 100/6\rfloor=16$, donc le nombre cherché est $50+33-16=67\ne83$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Compter toutes les parties.**
Un ensemble à $x$ éléments possède $2^x$ parties.
**Étape 2 — Retirer les deux parties interdites.**
La partie vide et l'ensemble tout entier sont les deux seules parties exclues : il y en a $2$.
**Étape 3 — Conclure et contrôler.**
$Q(x)=2^x-2$. Pour $x=3$, les parties ni vides ni égales à l'ensemble sont les $6$ parties de cardinal $1$ ou $2$, et $2^3-2=6$. Pour $x=1$, il n'y en a aucune et $2^1-2=0$.

> **Conclusion.** On obtient $Q(x)=\boxed{2^x-2}$, soit [code]2^x-2[/code].`,
    r`**Étape 1 — Passer au complément.**
Une main de $5$ cartes contient au moins deux as si elle n'en contient ni zéro ni exactement un.
**Étape 2 — Compter les cas écartés.**
Total : $\binom{52}{5}=2\,598\,960$. Aucun as : $\binom{48}{5}=1\,712\,304$. Exactement un as : $\binom{4}{1}\binom{48}{4}=4\times194\,580=778\,320$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$2\,598\,960-1\,712\,304-778\,320=108\,336$, proposition D. La proposition A est le nombre de mains avec au moins un as ; la proposition B le nombre de mains avec exactement un as ; la proposition C est le nombre de mains avec exactement deux as ($\binom{4}{2}\binom{48}{3}=103\,776$). Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $108\,336$ ».`,
    r`**Étape 1 — Séparer en cas disjoints.**
Une main de $5$ cartes contient au plus un roi si elle contient exactement $0$ roi ou exactement $1$ roi.
**Étape 2 — Dénombrer chaque cas.**
Aucun roi : $\binom{28}{5}=98\,280$. Exactement un roi : $\binom{4}{1}\binom{28}{4}=4\times20\,475=81\,900$.
**Étape 3 — Additionner.**
Le nombre de mains est $98\,280+81\,900=180\,180$. On peut contrôler par le complément : les mains avec au moins deux rois sont au nombre de $\binom{4}{2}\binom{28}{3}+\binom{4}{3}\binom{28}{2}+\binom{4}{4}\binom{28}{1}=19\,656+1\,512+28=21\,196$, et $201\,376-21\,196=180\,180$.

> **Conclusion.** Il y a $\boxed{180180}$ mains contenant au plus un roi.`,
    r`**Étape 1 — Traduire la condition.**
Une partie possède au moins $6$ éléments si elle a $6$ éléments ou $7$ éléments (le maximum possible).
**Étape 2 — Dénombrer chaque cas.**
Parties de cardinal $6$ : $\binom{7}{6}=7$ (on choisit l'élément écarté). Parties de cardinal $7$ : $\binom{7}{7}=1$ (l'ensemble tout entier).
**Étape 3 — Additionner.**
$7+1=8$. Par symétrie, ce sont aussi les parties possédant au plus un élément, dont le nombre est $1+7=8$.

> **Conclusion.** Il y a $\boxed{8}$ parties possédant au moins $6$ éléments, donc la réponse est « 8 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $2^{10}=1\,024$, $\binom{10}{0}+\binom{10}{1}=1+10=11$ et $1\,024-11=1\,013$ : A est vraie. Pour B : $\binom{52}{5}=2\,598\,960$, $\binom{48}{5}=1\,712\,304$ et la différence vaut $886\,656$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Le contraire de « au moins deux » est « strictement moins de deux », c'est-à-dire « au plus un », et non « au moins un ». C est fausse.
**Étape 3 — Vérifier la proposition D.**
Les multiples de $2$ sont $50$, ceux de $3$ sont $33$ ; les multiples de $6$, au nombre de $16$, sont comptés deux fois : $50+33-16=67$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Traduire la condition par un complément.**
Notons $R$ les mains sans roi et $C$ les mains sans cœur. Une main contient au moins un roi et au moins un cœur si elle n'appartient ni à $R$ ni à $C$.
**Étape 2 — Calculer chaque terme.**
Total : $\binom{52}{5}=2\,598\,960$. Mains sans roi : $\binom{48}{5}=1\,712\,304$. Mains sans cœur : $\binom{39}{5}=575\,757$. Mains sans roi ni cœur : il reste $52-13-4+1=36$ cartes (le roi de cœur est compté une seule fois), soit $\binom{36}{5}=376\,992$.
**Étape 3 — Appliquer la formule et écarter les distracteurs.**
$2\,598\,960-1\,712\,304-575\,757+376\,992=687\,891$, proposition B. La proposition A est le nombre de mains avec au moins un roi ; la proposition C le nombre de mains sans cœur ; la proposition D est une valeur intermédiaire ($886\,656-575\,757$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $687\,891$ ».`,
    r`**Étape 1 — Passer au complément.**
Une main de $5$ cartes contient au plus deux rois si elle n'en contient ni trois ni quatre.
**Étape 2 — Compter les cas écartés.**
Total : $\binom{32}{5}=201\,376$. Exactement trois rois : $\binom{4}{3}\binom{28}{2}=4\times378=1\,512$. Exactement quatre rois : $\binom{4}{4}\binom{28}{1}=28$.
**Étape 3 — Soustraire et contrôler.**
$201\,376-1\,512-28=199\,836$. Vérification directe : $0$ roi donne $\binom{28}{5}=98\,280$, $1$ roi donne $4\times\binom{28}{4}=81\,900$, $2$ rois donnent $6\times\binom{28}{3}=19\,656$, et la somme $98\,280+81\,900+19\,656=199\,836$.

> **Conclusion.** Il y a $\boxed{199836}$ mains contenant au plus deux rois.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : par symétrie, $\binom{12}{10}+\binom{12}{11}+\binom{12}{12}=\binom{12}{2}+\binom{12}{1}+\binom{12}{0}=66+12+1=79$ : A est vraie. Pour B : $\binom{32}{5}=201\,376$ et les mains avec au moins trois rois sont au nombre de $1\,512+28=1\,540$, donc $201\,376-1\,540=199\,836$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$2^{10}-10=1\,024-10=1\,014$, mais il faut aussi retirer la partie vide : $1\,024-1-10=1\,013$. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Par inclusion-exclusion, le nombre de mains contenant au moins un roi et au moins un cœur vaut $2\,598\,960-1\,712\,304-575\,757+376\,992=687\,891$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Additionner les trois cardinaux possibles.**
Une partie possédant au plus deux éléments est vide, ou a $1$ élément, ou a $2$ éléments : $H(x)=\binom{x}{0}+\binom{x}{1}+\binom{x}{2}$.
**Étape 2 — Calculer.**
$H(x)=1+x+\dfrac{x(x-1)}{2}=\dfrac{2+2x+x^2-x}{2}=\dfrac{x^2+x+2}{2}=\dfrac{x^2}{2}+\dfrac{x}{2}+1$.
**Étape 3 — Contrôler.**
Pour $x=4$, on obtient $H(4)=1+4+6=11$ et $\dfrac{16}{2}+\dfrac{4}{2}+1=8+2+1=11$. Pour $x=2$, $H(2)=1+2+1=4$ et $2+1+1=4$.

> **Conclusion.** On obtient $H(x)=\boxed{\dfrac{x^2}{2}+\dfrac{x}{2}+1}$, soit [code]x^2/2+x/2+1[/code].`,
    r`**Étape 1 — Passer au complément.**
Les parties interdites sont celles qui ont $0$, $1$ ou $2$ éléments, et celles qui ont $8$, $9$ ou $10$ éléments. Par symétrie, ces deux familles ont le même nombre d'éléments.
**Étape 2 — Calculer les cas écartés.**
Total : $2^{10}=1\,024$. Parties de cardinal $0$, $1$ ou $2$ : $\binom{10}{0}+\binom{10}{1}+\binom{10}{2}=1+10+45=56$. De même, il y a $56$ parties de cardinal $8$, $9$ ou $10$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$1\,024-56-56=912$, proposition A. La proposition B est le total ; la proposition C oublie de retirer les grandes parties ($1\,024-56=968$) ; la proposition D est le nombre de parties possédant au moins deux éléments. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $912$ ».`,
    r`**Étape 1 — Se restreindre aux cartes qui ne sont pas des dames.**
Une main sans dame est une main de $5$ cartes choisie parmi les $28$ cartes qui ne sont pas des dames (les $4$ rois et les $24$ autres cartes).
**Étape 2 — Retirer les mains sans roi.**
Parmi ces $28$ cartes, les mains contenant au moins un roi sont celles qui ne sont pas choisies uniquement parmi les $24$ cartes sans roi : il y en a $\binom{28}{5}-\binom{24}{5}$.
**Étape 3 — Calculer.**
$\binom{28}{5}=98\,280$ et $\binom{24}{5}=42\,504$, donc le nombre cherché est $98\,280-42\,504=55\,776$. On vérifie que ce nombre est inférieur au total de mains sans dame, $98\,280$.

> **Conclusion.** Il y a $\boxed{55776}$ mains contenant au moins un roi et aucune dame.`,
    r`**Étape 1 — Utiliser l'inclusion-exclusion sur trois ensembles.**
Notons $R$, $D$, $V$ les ensembles de mains ne contenant respectivement aucun roi, aucune dame, aucun valet. Les mains cherchées sont hors de $R\cup D\cup V$.
**Étape 2 — Calculer les intersections.**
Total : $\binom{32}{5}=201\,376$. Sans roi (ou sans dame, ou sans valet) : $\binom{28}{5}=98\,280$. Sans roi ni dame (ou toute autre paire) : il reste $24$ cartes, soit $\binom{24}{5}=42\,504$. Sans roi, ni dame, ni valet : il reste $20$ cartes, soit $\binom{20}{5}=15\,504$.
**Étape 3 — Appliquer la formule.**
$201\,376-3\times98\,280+3\times42\,504-15\,504=201\,376-294\,840+127\,512-15\,504=18\,544$, proposition C. La proposition B est le nombre de mains avec au moins un roi et au moins une dame (sans condition sur les valets), la proposition D les mains sans les trois figures. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $18\,544$ ».`,
    r`**Étape 1 — Passer au complément.**
Une partie possède au moins deux éléments si elle n'est ni vide, ni réduite à un seul élément.
**Étape 2 — Compter les parties écartées.**
Un ensemble à $x$ éléments possède $2^x$ parties. Les parties de cardinal $0$ ou $1$ sont au nombre de $\binom{x}{0}+\binom{x}{1}=1+x$.
**Étape 3 — Soustraire et contrôler.**
$F(x)=2^x-(1+x)=2^x-1-x$. Pour $x=1$, $F(1)=2-1-1=0$ : aucune partie d'un singleton n'a au moins deux éléments. Pour $x=3$, $F(3)=8-1-3=4$ : les $3$ paires et l'ensemble. Pour $x=4$, $F(4)=16-1-4=11$.

> **Conclusion.** On obtient $F(x)=\boxed{2^x-1-x}$, soit [code]2^x-1-x[/code].`,
  ],
  "tle-probabilites-p10-s0": [
    r`**Étape 1 — Traduire une application par une liste.**
Une application $f$ de $\{1;2;3\}$ dans $E$ est entièrement déterminée par le triplet $(f(1);f(2);f(3))$ d'éléments de $E$. Chaque image peut être choisie librement, sans contrainte de distinctivité.

**Étape 2 — Appliquer le principe multiplicatif.**
Il y a 5 choix pour $f(1)$, 5 choix pour $f(2)$ et 5 choix pour $f(3)$, soit $5^3=5\times5\times5=125$ applications.

**Étape 3 — Conclure.**
La valeur cherchée est 125.

> **Conclusion.** La valeur cherchée est $\boxed{125}$.`,
    r`**Étape 1 — Compter les choix successifs.**
Pour une injection $f$ de $\{1;\dots;k\}$ dans $E$, l'image $f(1)$ a $n$ choix. Puis $f(2)$ doit être différent de $f(1)$ : il y a $n-1$ choix. Ensuite $f(3)$ a $n-2$ choix, et ainsi de suite jusqu'à $f(k)$, qui a $n-k+1$ choix.

**Étape 2 — Multiplier et reconnaître la formule.**
Le principe multiplicatif donne $n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$, ce qui correspond à la proposition B. La proposition A compte toutes les applications, la proposition C omet les choix restreints et la proposition D est constante.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{n!}{(n-k)!}$ ».`,
    r`**Étape 1 — Rappeler la définition d'une injection.**
Une application $f$ de $\{1;\dots;k\}$ dans $E$ est injective lorsque deux éléments distincts de l'ensemble de départ ont des images distinctes. Autrement dit, $f(i)=f(j)$ implique $i=j$.

**Étape 2 — Vérifier avec la formule de comptage.**
Pour compter les injections, on choisit $f(1)$ parmi $n$ éléments, puis $f(2)$ parmi les $n-1$ éléments restants, et ainsi de suite : il y a $A_n^k$ injections. Cette méthode n'a de sens que parce que les images doivent être distinctes.

**Étape 3 — Conclure.**
La caractérisation proposée est exacte, la réponse est positive.

> **Conclusion.** La réponse est « oui » : une injection vérifie $f(i)=f(j)$ implique $i=j$.`,
    r`**Étape 1 — Relier bijection et permutation.**
Une bijection de $E$ sur lui-même associe à chaque élément de $E$ un élément distinct de $E$, et tout élément de $E$ possède exactement un antécédent. C'est donc une permutation des éléments de $E$.

**Étape 2 — Compter les permutations.**
Le nombre de bijections de $E$ sur lui-même est donc le nombre de permutations de $4$ éléments, c'est-à-dire $4!=4\times3\times2\times1=24$. On peut aussi écrire $A_4^4=\frac{4!}{0!}=24$.

**Étape 3 — Conclure.**
La valeur cherchée est 24.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Relier parties et arrangements.**
Une partie $S$ de cardinal $k$ de $E$ peut être ordonnée de $k!$ façons pour donner un arrangement de $k$ éléments parmi $n$. Il y a $A_n^k$ arrangements au total.

**Étape 2 — Diviser par les ordres possibles.**
On a donc $A_n^k=k!\binom nk$, et en divisant par $k!$ on obtient $\binom nk=\frac{A_n^k}{k!}=\frac{n!}{k!(n-k)!}$. Cela correspond à la proposition C. La proposition A compte les $k$-listes avec répétitions, la proposition B les arrangements et la proposition D les permutations de $k$ éléments.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom nk$ ».`,
    r`**Étape 1 — Compter les choix successifs.**
Une injection d'un ensemble à 3 éléments dans un ensemble à 6 éléments est déterminée par les images distinctes des trois éléments : 6 choix pour le premier, 5 pour le deuxième et 4 pour le troisième.

**Étape 2 — Appliquer le principe multiplicatif.**
Le nombre d'injections est donc $A_6^3=6\times5\times4$. On calcule $6\times5=30$, puis $30\times4=120$. On peut aussi écrire $A_6^3=\frac{6!}{3!}=\frac{720}{6}=120$.

**Étape 3 — Conclure.**
La valeur cherchée est 120.

> **Conclusion.** La valeur cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Interpréter une application.**
Une application de $\{1;2;3;4\}$ dans $\{0;1\}$ est une liste de 4 valeurs, chacune valant 0 ou 1. Il y a 2 choix pour l'image de 1, 2 pour l'image de 2, 2 pour l'image de 3 et 2 pour l'image de 4.

**Étape 2 — Calculer et comparer.**
Le nombre d'applications est donc $2^4=16$, ce qui correspond à la proposition D. La proposition A vaut $4=2+2$, la proposition B vaut $8=2^3$ et la proposition C vaut $24=4!$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Comparer les deux notions.**
Une bijection d'un ensemble fini $E$ sur lui-même est une application injective et surjective de $E$ dans $E$ : chaque élément a exactement une image et exactement un antécédent.

**Étape 2 — Faire le lien avec les permutations.**
Or une permutation de $E$ est un arrangement des éléments de $E$, c'est-à-dire une liste ordonnée qui utilise chaque élément exactement une fois. C'est la même notion que celle de bijection de $E$ sur lui-même. Il y en a $n!$ si $E$ a $n$ éléments.

**Étape 3 — Conclure.**
Une bijection de $E$ sur lui-même est bien une permutation, la réponse est positive.

> **Conclusion.** La réponse est « oui » : une bijection d'un ensemble fini $E$ sur lui-même est une permutation de $E$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : une application de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est entièrement déterminée par la liste de ses $k$ images, soit $n^k$ applications. B est vraie : pour $k\le n$, une injection se choisit en prenant $n$ images distinctes, soit $A_n^k=\frac{n!}{(n-k)!}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : une bijection d'un ensemble à $n$ éléments sur lui-même est une permutation, il y en a $n!$. D est fausse : $A_n^k$ compte les parties de cardinal $k$ ordonnées ; une partie non ordonnée est comptée par $\binom nk=\frac{A_n^k}{k!}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$ », la proposition B : « pour $k\le n$, le nombre d'injections de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $A_n^k$ » et la proposition C : « le nombre de bijections d'un ensemble à $n$ éléments sur lui-même est $n!$ ».`,
    r`**Étape 1 — Identifier une partie non ordonnée.**
Une partie de cardinal 2 de $E$ est un sous-ensemble de 2 éléments : l'ordre n'intervient pas. Le nombre de telles parties est $\binom52$.

**Étape 2 — Calculer et comparer.**
On obtient $\binom52=\frac{5\times4}{2}=10$, ce qui correspond à la proposition A. La proposition B vaut $20=A_5^2$ et tient compte de l'ordre, la proposition C vaut $25=5^2$ et la proposition D vaut $16=2^4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Compter toutes les applications.**
Le nombre total d'applications de $\{1;2;3\}$ dans $\{a;b\}$ est $2^3=8$.

**Étape 2 — Retirer les applications non surjectives.**
Une application de $\{1;2;3\}$ dans $\{a;b\}$ n'est pas surjective si elle ne prend pas la valeur $a$ ou si elle ne prend pas la valeur $b$. Il n'y a que 2 applications constantes : celle qui vaut toujours $a$ et celle qui vaut toujours $b$.

**Étape 3 — Conclure.**
Le nombre d'applications surjectives est $8-2=6$. On peut vérifier qu'il y a bien 6 applications qui prennent les deux valeurs $a$ et $b$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la formule des injections.**
Pour $k\le n$, le nombre d'injections de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $A_n^k=\frac{n!}{(n-k)!}$. Ici $k=4$ et $n=3$, donc $k>n$.

**Étape 2 — Raisonner par le principe des tiroirs.**
Une injection de l'ensemble à 4 éléments dans l'ensemble à 3 éléments exigerait 4 images distinctes dans un ensemble qui ne contient que 3 éléments : c'est impossible. Par convention, $A_3^4=0$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Utiliser la formule des injections.**
Le nombre d'injections d'un ensemble à $k$ éléments dans un ensemble à $n$ éléments est $A_n^k=\frac{n!}{(n-k)!}$ si $k\le n$, et $0$ si $k>n$.

**Étape 2 — Appliquer au cas proposé.**
Ici $k=5$ et $n=4$, donc $k>n$. Par le principe des tiroirs, deux des 5 éléments auraient nécessairement la même image dans un ensemble à 4 éléments : aucune injection n'existe.

**Étape 3 — Conclure.**
Une telle injection n'existe pas, la réponse est négative.

> **Conclusion.** La réponse est « non » : il n'existe aucune injection d'un ensemble à $5$ éléments dans un ensemble à $4$ éléments.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : si $k>n$, deux éléments de $\{1;\dots;k\}$ auraient la même image par le principe des tiroirs, donc il n'existe aucune injection. B est vraie : pour former une partie de $E$, chaque élément est choisi ou non, ce qui donne $2^n$ parties.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : une application est une liste de $k$ images libres dans $E$, soit $n^k$. D est fausse : le nombre d'injections est $A_n^k=n(n-1)\cdots(n-k+1)$ et non $k^n$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $k>n$, il n'existe aucune injection de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments », la proposition B : « le nombre total de parties d'un ensemble à $n$ éléments est $2^n$ » et la proposition C : « le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$ ».`,
    r`**Étape 1 — Relier fonction croissante et partie.**
Une fonction strictement croissante $f$ de $\{1;2;3\}$ dans $\{1;\dots;7\}$ est déterminée par ses trois valeurs $f(1)<f(2)<f(3)$. L'ensemble $\{f(1);f(2);f(3)\}$ est une partie de cardinal 3 de $\{1;\dots;7\}$.

**Étape 2 — Compter les parties.**
Réciproquement, à toute partie de cardinal 3, on associe une unique fonction strictement croissante en rangeant ses éléments dans l'ordre croissant. Le nombre cherché est donc $\binom73=\frac{7\times6\times5}{6}=35$.

**Étape 3 — Conclure.**
La valeur cherchée est 35. On ne compte pas $A_7^3=210$, car une injection quelconque n'est pas nécessairement croissante.

> **Conclusion.** La valeur cherchée est $\boxed{35}$.`,
    r`**Étape 1 — Compter toutes les applications.**
Le nombre total d'applications de $\{1;2;3;4;5\}$ dans $\{a;b;c\}$ est $3^5=243$.

**Étape 2 — Retirer les applications non surjectives.**
Notons $A_a$ l'ensemble des applications qui ne prennent jamais la valeur $a$, et de même $A_b$ et $A_c$. Une application qui évite $a$ arrive dans $\{b;c\}$ : il y en a $2^5=32$. Une application qui évite $a$ et $b$ arrive dans $\{c\}$ : il y en a $1^5=1$. Une application qui évite les trois valeurs n'existe pas.

**Étape 3 — Appliquer l'inclusion-exclusion et conclure.**
On a $|A_a\cup A_b\cup A_c|=3\times32-3\times1+0=96-3=93$. Le nombre d'applications surjectives est donc $243-93=150$.

> **Conclusion.** La valeur cherchée est $\boxed{150}$.`,
    r`**Étape 1 — Relier fonction croissante et partie.**
Une fonction strictement croissante $f$ de $\{1;2;3;4\}$ dans $\{1;\dots;8\}$ est déterminée par ses quatre valeurs $f(1)<f(2)<f(3)<f(4)$, qui forment une partie de cardinal 4 de $\{1;\dots;8\}$.

**Étape 2 — Compter les parties.**
Réciproquement, à toute partie de cardinal 4 correspond une unique fonction strictement croissante. Le nombre cherché est donc $\binom84=\frac{8\times7\times6\times5}{24}=70$, ce qui correspond à la proposition A. La proposition B vaut $1680=A_8^4$, la proposition C vaut $4096=8^4$ et la proposition D vaut $56=\binom83$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $70$ ».`,
    r`**Étape 1 — Montrer l'unicité.**
Si $f$ est strictement croissante de $\{1;\dots;k\}$ dans $\{1;\dots;n\}$, alors $f(1)<f(2)<\cdots<f(k)$. L'ensemble des valeurs $\{f(1);\dots;f(k)\}$ est donc une partie de cardinal $k$ de $\{1;\dots;n\}$, et ses éléments rangés dans l'ordre croissant donnent les valeurs successives de $f$.

**Étape 2 — Montrer la réciproque.**
À toute partie de cardinal $k$ de $\{1;\dots;n\}$, on associe une unique fonction strictement croissante en attribuant ses éléments dans l'ordre croissant à $1;2;\dots;k$. Il y a donc autant de fonctions strictement croissantes que de parties de cardinal $k$, soit $\binom nk$.

**Étape 3 — Conclure.**
La fonction est bien entièrement déterminée par l'ensemble de ses valeurs, la réponse est positive.

> **Conclusion.** La réponse est « oui » : une fonction strictement croissante de $\{1;\dots;k\}$ dans $\{1;\dots;n\}$ est déterminée par l'ensemble de ses valeurs.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : chaque élément d'un ensemble à $n$ éléments est choisi ou non dans une partie, ce qui donne $2^n$ parties. B est vraie : une application de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est une liste de $k$ images libres, soit $n^k$ applications.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : une injection d'un ensemble à $n$ éléments dans lui-même est une bijection, c'est-à-dire une permutation, et il y en a $n!$. D est fausse : l'application constante qui envoie tous les éléments sur un même élément n'est pas bijective dès que $n\ge2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre total de parties d'un ensemble à $n$ éléments est $2^n$ », la proposition B : « le nombre d'applications de $\{1;\dots;k\}$ dans un ensemble à $n$ éléments est $n^k$ » et la proposition C : « le nombre d'injections d'un ensemble à $n$ éléments dans lui-même est $n!$ ».`,
    r`**Étape 1 — Compter par le premier élément $x$.**
Fixons un élément $x$ de $E$. Une partie $A$ contenant $x$ est entièrement déterminée par les éléments de $E\setminus\{x\}$ qu'elle contient : chacun des 5 autres éléments est choisi ou non. Il y a donc $2^5=32$ parties contenant $x$.

**Étape 2 — Multiplier par le nombre de choix de $x$.**
L'ensemble $E$ comporte 6 éléments, chacun appartenant à 32 parties. Le nombre de couples $(x;A)$ avec $x\in A$ est donc $6\times32=192$.

**Étape 3 — Conclure.**
La valeur cherchée est 192. On obtient le même résultat par le double comptage $\sum_{k=1}^6 k\binom6k=6\times2^5=192$.

> **Conclusion.** La valeur cherchée est $\boxed{192}$.`,
  ],
  "tle-probabilites-p10-s1": [
    r`**Étape 1 — Se ramener aux parties du reste de $E$.**
Une partie $A$ de $E$ contenant $x$ est entièrement déterminée par les éléments de $E\setminus\{x\}$ qu'elle contient : pour chacun des 5 autres éléments, on choisit de le mettre dans $A$ ou non.

**Étape 2 — Compter les choix.**
Il y a donc $2^5=32$ parties de $E$ contenant $x$. On peut aussi écrire $2^{6-1}=2^5=32$.

**Étape 3 — Conclure.**
La valeur cherchée est 32.

> **Conclusion.** La valeur cherchée est $\boxed{32}$.`,
    r`**Étape 1 — Partager selon le statut de chaque élément.**
Pour un couple $(A;B)$ avec $A\subset B$, chaque élément de $E$ se trouve dans exactement une des trois situations exclusives suivantes : il est dans $A$ (donc aussi dans $B$), il est dans $B$ mais pas dans $A$, ou il n'est ni dans $A$ ni dans $B$.

**Étape 2 — Appliquer le principe multiplicatif.**
Il y a 3 choix pour chacun des $n$ éléments, donc $3^n$ couples $(A;B)$ avec $A\subset B$, ce qui correspond à la proposition B. La proposition A compte les parties seules, la proposition C les couples quelconques et la proposition D n'a pas de rapport.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3^n$ ».`,
    r`**Étape 1 — Énoncer le principe.**
Si l'on dénombre un même ensemble fini de deux façons différentes, on obtient nécessairement le même nombre. C'est le principe du double comptage.

**Étape 2 — Illustrer par un exemple.**
Pour les poignées de main entre $n$ personnes, on peut compter les paires de personnes : il y en a $\binom n2=\frac{n(n-1)}{2}$. On peut aussi additionner les poignées de main de chaque personne, soit $n(n-1)$ au total, puis diviser par 2 car chaque poignée de main est comptée deux fois : on retrouve $\frac{n(n-1)}{2}$.

**Étape 3 — Conclure.**
Les deux comptages donnent la même valeur, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un même ensemble fini compté de deux façons différentes donne la même valeur.`,
    r`**Étape 1 — Compter les paires de personnes.**
Une poignée de main correspond à une paire de personnes, sans ordre. Le nombre de paires parmi 10 personnes est $\binom{10}{2}$.

**Étape 2 — Calculer.**
On obtient $\binom{10}{2}=\frac{10\times9}{2}=45$. On peut vérifier par double comptage : chaque personne serre 9 mains, soit $10\times9=90$ comptages, mais chaque poignée de main est comptée deux fois, donc $90\div2=45$.

**Étape 3 — Conclure.**
La valeur cherchée est 45.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Analyser le statut de chaque élément.**
Pour un couple quelconque $(A;B)$ de parties de $E$, chaque élément se trouve dans exactement une des quatre situations exclusives : dans $A$ et $B$, dans $A$ seulement, dans $B$ seulement, ou dans ni l'un ni l'autre.

**Étape 2 — Appliquer le principe multiplicatif.**
Il y a 4 choix pour chacun des $n$ éléments, donc $4^n$ couples $(A;B)$ au total, ce qui correspond à la proposition C. La proposition A compte les parties seules, la proposition B les couples emboîtés ou disjoints, la proposition D n'a pas de rapport.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4^n$ ».`,
    r`**Étape 1 — Compter les poignées de main par personne.**
Dans un groupe de 7 personnes, chaque personne serre la main aux 6 autres. La somme des nombres de poignées de main de chaque personne est donc $7\times6=42$.

**Étape 2 — Vérifier par double comptage.**
Le nombre de poignées de main échangées est $\binom72=\frac{7\times6}{2}=21$. Chaque poignée de main est comptée deux fois dans la somme précédente, donc celle-ci vaut $2\times21=42$.

**Étape 3 — Conclure.**
La valeur cherchée est 42.

> **Conclusion.** La valeur cherchée est $\boxed{42}$.`,
    r`**Étape 1 — Compter par personne.**
Dans un groupe de $n$ personnes, chacune serre la main à $n-1$ autres personnes. La somme des nombres de poignées de main de chaque personne vaut donc $n(n-1)$.

**Étape 2 — Comparer avec le nombre de poignées de main.**
Le nombre de poignées de main est $\binom n2=\frac{n(n-1)}{2}$. La somme précédente est le double de ce nombre, ce qui correspond à la proposition B. La proposition A donne le nombre de poignées de main et non la somme par personne, les propositions C et D sont fausses.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $n(n-1)$ ».`,
    r`**Étape 1 — Justifier le double comptage.**
Dans un graphe simple, chaque arête possède deux extrémités. En additionnant les degrés de tous les sommets, chaque arête est donc comptée deux fois, une fois à chacune de ses extrémités.

**Étape 2 — En déduire la formule.**
On a donc $\sum_{s}\deg(s)=2\times(\text{nombre d'arêtes})$. Par exemple, dans un graphe à 7 sommets où tout le monde est relié à tout le monde, la somme des degrés vaut $42$ et le nombre d'arêtes vaut $21=42\div2$.

**Étape 3 — Conclure.**
La somme des degrés est le double du nombre d'arêtes, pas le nombre d'arêtes : la réponse est négative.

> **Conclusion.** La réponse est « non » : la somme des degrés d'un graphe simple est égale au double du nombre d'arêtes.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour un couple $(A;B)$ avec $A\subset B$, chaque élément est dans $A$, dans $B\setminus A$ ou hors de $B$, ce qui donne $3^n$ couples. B est vraie : pour deux parties disjointes, chaque élément est dans $A$ seulement, dans $B$ seulement ou dans aucune des deux, soit encore $3^n$ couples.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour un couple quelconque, chaque élément a 4 possibilités, soit $4^n$ couples. D est fausse : le nombre de poignées de main est $\binom n2=\frac{n(n-1)}{2}$ et non $n(n-1)$, qui compte les paires ordonnées.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre de couples $(A;B)$ de parties telles que $A\subset B$ est $3^n$ », la proposition B : « le nombre de couples $(A;B)$ de parties disjointes est $3^n$ » et la proposition C : « le nombre de couples $(A;B)$ de parties quelconques est $4^n$ ».`,
    r`**Étape 1 — Se ramener aux parties de $E\setminus\{x\}$.**
Une partie $A$ de $E$ contenant $x$ est entièrement déterminée par le choix des éléments de $E\setminus\{x\}$ qui appartiennent aussi à $A$. Or $E\setminus\{x\}$ contient $n-1$ éléments.

**Étape 2 — Compter et comparer.**
Chacun des $n-1$ éléments est choisi ou non, ce qui donne $2^{n-1}$ parties contenant $x$, soit la proposition D. La proposition A compte toutes les parties de $E$, la proposition B compte les choix de $x$ et la proposition C vaut $2n$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2^{n-1}$ ».`,
    r`**Étape 1 — Compter d'abord par l'élément $x$.**
Fixons un élément $x$ de $E$ : il y a $2^{8-1}=2^7=128$ parties $A$ qui contiennent $x$. Comme $E$ comporte 8 éléments, le nombre de couples $(x;A)$ avec $x\in A$ est $8\times128=1024$.

**Étape 2 — Retrouver le résultat par la taille de $A$.**
On peut aussi choisir la partie $A$ de cardinal $k$ de $\binom8k$ façons, puis l'élément $x\in A$ de $k$ façons. On obtient $\sum_{k=0}^{8} k\binom8k$. Par double comptage, cette somme vaut $8\times2^7=1024$.

**Étape 3 — Conclure.**
La valeur cherchée est 1024.

> **Conclusion.** La valeur cherchée est $\boxed{1024}$.`,
    r`**Étape 1 — Choisir le comité.**
Le nombre de comités de 3 personnes parmi 10 est $\binom{10}{3}=\frac{10\times9\times8}{6}=120$.

**Étape 2 — Choisir ensuite le président.**
Pour chaque comité, il y a 3 choix pour le président. Le nombre de façons est donc $120\times3=360$, ce qui correspond à la proposition D. On peut vérifier par un autre comptage : on choisit d'abord le président parmi 10, puis les 2 autres membres parmi les 9 restants, soit $10\times\binom92=10\times36=360$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $360$ ».`,
    r`**Étape 1 — Compter d'abord par la partie $A$.**
Si l'on choisit d'abord la partie $A$ de cardinal $k$, il y a $\binom nk$ choix pour $A$, puis $k$ choix pour l'élément $x\in A$. On obtient $\sum_{k=0}^{n} k\binom nk$ couples.

**Étape 2 — Compter d'abord par l'élément $x$.**
Si l'on choisit d'abord $x$, il y a $n$ choix, puis $2^{n-1}$ parties $A$ contenant $x$. On obtient $n2^{n-1}$ couples. Comme il s'agit du même ensemble de couples, les deux méthodes sont valables et donnent le même résultat.

**Étape 3 — Conclure.**
On peut compter dans les deux ordres, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour compter les couples $(x;A)$ avec $x\in A\subset E$, on peut commencer par $A$ ou par $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : en comptant les couples $(x;A)$ avec $x\in A\subset E$ par la taille de $A$, on obtient $\sum_{k=0}^{n}k\binom nk$ ; en comptant par $x$, on obtient $n2^{n-1}$. B est vraie : c'est le même double comptage, chaque élément $x$ appartenant à $2^{n-1}$ parties.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : chaque élément a 3 statuts exclusifs (dans $A$, dans $B\setminus A$, hors de $B$), d'où $3^n$. D est fausse : $\sum_{k=0}^{n}\binom nk=2^n$, mais la somme pondérée par $k$ vaut $n2^{n-1}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n} k\binom nk=n2^{n-1}$ », la proposition B : « le nombre de couples $(x;A)$ avec $x\in A\subset E$ et $|E|=n$ est $n2^{n-1}$ » et la proposition C : « le nombre de couples $(A;B)$ de parties de $E$ telles que $A\subset B$ est $3^n$ ».`,
    r`**Étape 1 — Traduire un chemin par un mot.**
Pour aller de $(0;0)$ à $(4;3)$ en 7 pas, il faut faire 4 déplacements horizontaux et 3 déplacements verticaux. Un chemin est donc déterminé par le mot de 7 lettres formé de 4 H et de 3 V.

**Étape 2 — Choisir les positions des déplacements horizontaux.**
Il suffit de choisir les 4 positions des H parmi les 7 positions du mot : il y a $\binom74=\frac{7\times6\times5\times4}{24}=35$ chemins.

**Étape 3 — Conclure.**
La valeur cherchée est 35.

> **Conclusion.** La valeur cherchée est $\boxed{35}$.`,
    r`**Étape 1 — Choisir la partie $A$.**
La partie $A$ doit avoir exactement 2 éléments parmi les 5 de $E$ : il y a $\binom52=\frac{5\times4}{2}=10$ choix.

**Étape 2 — Choisir la partie $B$ contenant $A$.**
Une partie $B$ vérifiant $A\subset B\subset E$ est obtenue en ajoutant à $A$ une partie quelconque des 3 éléments restants de $E\setminus A$. Il y a donc $2^3=8$ choix pour $B$ pour chaque $A$ fixée.

**Étape 3 — Multiplier et conclure.**
Le nombre de couples est $10\times8=80$. La valeur cherchée est 80.

> **Conclusion.** La valeur cherchée est $\boxed{80}$.`,
    r`**Étape 1 — Identifier les données d'un rectangle.**
Un rectangle dont les côtés suivent les lignes du quadrillage est entièrement déterminé par le choix de 2 lignes horizontales parmi 4 et de 2 lignes verticales parmi 5.

**Étape 2 — Compter les choix.**
Il y a $\binom42=6$ choix pour les lignes horizontales et $\binom52=10$ choix pour les lignes verticales. Par le principe multiplicatif, le nombre de rectangles est $6\times10=60$, ce qui correspond à la proposition A. La proposition B vaut $4\times5=20$ et ne correspond pas au choix de deux lignes de chaque sorte.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $60$ ».`,
    r`**Étape 1 — Décrire un chemin le plus court.**
Un chemin le plus court de $(0;0)$ à $(m;n)$ comporte exactement $m$ déplacements horizontaux et $n$ déplacements verticaux, dans un ordre quelconque. Il est donc entièrement décrit par le mot de $m+n$ lettres formé de $m$ H et de $n$ V.

**Étape 2 — Compter les mots.**
Le nombre de tels chemins est le nombre de mots de $m+n$ lettres contenant $m$ fois H et $n$ fois V, c'est-à-dire $\binom{m+n}{m}$. On peut vérifier que pour $m=4$ et $n=3$, on retrouve $\binom74=35$.

**Étape 3 — Conclure.**
Chaque chemin le plus court correspond bien à un tel mot, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un chemin le plus court de $(0;0)$ à $(m;n)$ correspond à un mot de $m$ déplacements horizontaux et $n$ déplacements verticaux.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : un chemin le plus court de $(0;0)$ à $(m;n)$ correspond à un mot de $m$ H et $n$ V, obtenu en choisissant les positions des H parmi $m+n$, soit $\binom{m+n}{m}$. B est vraie : un rectangle est déterminé par 2 lignes horizontales parmi $p$ et 2 lignes verticales parmi $q$, soit $\binom p2\binom q2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : on choisit le comité de 3 parmi 10 puis le président parmi 3, soit $3\binom{10}{3}=3\times120=360$ possibilités. D est fausse : $m+n$ est le nombre de pas d'un chemin, pas le nombre de chemins.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre de chemins les plus courts de $(0;0)$ à $(m;n)$ est $\binom{m+n}{m}$ », la proposition B : « le nombre de rectangles d'un quadrillage à $p$ lignes horizontales et $q$ lignes verticales est $\binom p2\binom q2$ » et la proposition C : « un comité de $3$ personnes parmi $10$ avec un président choisi parmi elles donne $3\binom{10}{3}=360$ possibilités ».`,
    r`**Étape 1 — Compter tous les couples avec $A\subset B$.**
Pour un couple $(A;B)$ vérifiant $A\subset B$, chaque élément de $E$ est dans $A$, dans $B\setminus A$ ou hors de $B$. Il y a donc $3^4=81$ couples avec $A\subset B$.

**Étape 2 — Retirer les couples avec $A=B$.**
Le cas $A=B$ se produit lorsque $B\setminus A$ est vide. Il y a alors autant de couples que de parties $A$ de $E$, soit $2^4=16$ couples exclus.

**Étape 3 — Conclure.**
Le nombre de couples strictement emboîtés est $81-16=65$. La valeur cherchée est 65.

> **Conclusion.** La valeur cherchée est $\boxed{65}$.`,
  ],
  "tle-probabilites-p10-s2": [
    r`**Étape 1 — Écrire la formule de la réunion.**
Pour deux événements ou parties $A$ et $B$, on a $|A\cup B|=|A|+|B|-|A\cap B|$.

**Étape 2 — Remplacer par les données.**
Ici $|A|=18$, $|B|=12$ et $|A\cap B|=5$, donc $|A\cup B|=18+12-5=30-5=25$.

**Étape 3 — Vérifier par le complémentaire.**
Parmi les 30 élèves, ceux qui n'étudient aucune des deux langues sont au nombre de $30-25=5$. On peut aussi compter directement les élèves qui étudient seulement l'anglais ($18-5=13$) et seulement l'espagnol ($12-5=7$), puis additionner $13+7+5=25$.

**Étape 4 — Conclure.**
La valeur cherchée est 25.

> **Conclusion.** La valeur cherchée est $\boxed{25}$.`,
    r`**Étape 1 — Justifier le retrait de l'intersection.**
En additionnant $|A|$ et $|B|$, les éléments de $A\cap B$ sont comptés deux fois. Pour obtenir le nombre d'éléments de la réunion, il faut donc retirer une fois les éléments communs.

**Étape 2 — Identifier la proposition.**
On obtient $|A\cup B|=|A|+|B|-|A\cap B|$, ce qui correspond à la proposition B. La proposition A oublie le double comptage, la proposition C ajoute l'intersection au lieu de la retirer et la proposition D donne le cardinal du produit cartésien.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $|A|+|B|-|A\cap B|$ ».`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour toutes parties finies $A$ et $B$, on a $|A\cup B|=|A|+|B|-|A\cap B|$. Si $A$ et $B$ sont disjointes, alors $A\cap B=\varnothing$ et $|A\cap B|=0$.

**Étape 2 — Simplifier l'égalité.**
La formule devient alors $|A\cup B|=|A|+|B|-0=|A|+|B|$. On retrouve le principe additif pour des ensembles disjoints. Donc l'égalité proposée est vraie dans ce cas.

**Étape 3 — Conclure.**
L'égalité est vraie pour des parties disjointes, la réponse est positive.

> **Conclusion.** La réponse est « oui » : si $A$ et $B$ sont disjointes, on a $|A\cup B|=|A|+|B|-|A\cap B|=|A|+|B|$.`,
    r`**Étape 1 — Compter les multiples de 2 et de 5.**
Entre 1 et 100, il y a $\frac{100}{2}=50$ multiples de 2 et $\frac{100}{5}=20$ multiples de 5.

**Étape 2 — Retirer les multiples communs.**
Les multiples communs de 2 et de 5 sont les multiples de 10 : il y en a $\frac{100}{10}=10$. Par inclusion-exclusion, le nombre cherché est $50+20-10=60$.

**Étape 3 — Conclure.**
La valeur cherchée est 60.

> **Conclusion.** La valeur cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Listér les permutations sans point fixe.**
Un dérangement de $\{1;2;3\}$ est une permutation telle que $1$ n'ait pas pour image $1$, $2$ n'ait pas pour image $2$ et $3$ n'ait pas pour image $3$.

**Étape 2 — Vérifier par la formule.**
Les deux seuls dérangements sont les cycles $(1\mapsto2;2\mapsto3;3\mapsto1)$ et $(1\mapsto3;2\mapsto1;3\mapsto2)$. Par inclusion-exclusion, $D_3=3!-3\times2!+3\times1!-1=6-6+3-1=2$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Compter les multiples de 2 et de 3.**
Entre 1 et 100, il y a $50$ multiples de 2 et $\left\lfloor\frac{100}{3}\right\rfloor=33$ multiples de 3.

**Étape 2 — Retirer les multiples communs.**
Les multiples communs de 2 et de 3 sont les multiples de 6 : il y en a $\left\lfloor\frac{100}{6}\right\rfloor=16$. Par inclusion-exclusion, le nombre cherché est $50+33-16=83-16=67$.

**Étape 3 — Conclure.**
La valeur cherchée est 67.

> **Conclusion.** La valeur cherchée est $\boxed{67}$.`,
    r`**Étape 1 — Additionner les trois ensembles.**
En formant $|A|+|B|+|C|$, chaque élément appartenant à un seul ensemble est compté une fois, chaque élément appartenant à deux ensembles est compté deux fois, et chaque élément appartenant aux trois est compté trois fois.

**Étape 2 — Corriger les multiplicités.**
On retire alors les intersections deux à deux, puis on rajoute l'intersection triple, qui a été retirée trois fois puis doit être comptée une fois. On obtient $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$ ».`,
    r`**Étape 1 — Comprendre le double comptage.**
Dans la somme $|A|+|B|+|C|$, les éléments appartenant à la fois à $A$ et à $B$ sont comptés deux fois. Il faut donc retirer une fois chacun de ces éléments, c'est-à-dire retirer le terme $|A\cap B|$.

**Étape 2 — Vérifier la formule complète.**
On retire de même $|A\cap C|$ et $|B\cap C|$, puis on rajoute $|A\cap B\cap C|$ : en effet, les éléments communs aux trois ensembles ont été retirés une fois de trop. La formule est donc $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$.

**Étape 3 — Conclure.**
On retire bien les termes $|A\cap B|$, $|A\cap C|$ et $|B\cap C|$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : dans la formule d'inclusion-exclusion à trois parties, on retire les termes $|A\cap B|$, $|A\cap C|$ et $|B\cap C|$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule d'inclusion-exclusion pour deux parties. B est vraie : c'est la formule d'inclusion-exclusion pour trois parties, avec les termes deux à deux soustraits et le terme triple ajouté.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : le nombre de dérangements est donné par $D_n=n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$, obtenu par inclusion-exclusion sur les événements « le chapeau $i$ est à sa place ». D est fausse : $D_3=6-6+3-1=2$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|A\cup B|=|A|+|B|-|A\cap B|$ », la proposition B : « $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$ » et la proposition C : « le nombre de dérangements de $n$ éléments est $n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$ ».`,
    r`**Étape 1 — Appliquer la formule d'inclusion-exclusion.**
Pour $n=4$, on a $D_4=4!-\binom41 3!+\binom42 2!-\binom43 1!+\binom44 0!$.

**Étape 2 — Calculer.**
On obtient $D_4=24-4\times6+6\times2-4\times1+1=24-24+12-4+1=9$, ce qui correspond à la proposition B. La proposition A vaut $24=4!$, la proposition C vaut $12$ et la proposition D vaut $6$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Écrire la formule d'inclusion-exclusion.**
Pour $n=5$, le nombre de dérangements est $D_5=5!-\binom51 4!+\binom52 3!-\binom53 2!+\binom54 1!-\binom55 0!$.

**Étape 2 — Calculer terme à terme.**
On obtient $D_5=120-5\times24+10\times6-10\times2+5\times1-1$. Ainsi $D_5=120-120+60-20+5-1=44$. On peut vérifier par la récurrence $D_5=5D_4+(-1)^5=5\times9-1=44$.

**Étape 3 — Conclure.**
La valeur cherchée est 44.

> **Conclusion.** La valeur cherchée est $\boxed{44}$.`,
    r`**Étape 1 — Utiliser la récurrence des dérangements.**
On sait que $D_n=nD_{n-1}+(-1)^n$. Pour $n=6$, on a donc $D_6=6D_5+(-1)^6=6D_5+1$.

**Étape 2 — Calculer.**
Comme $D_5=44$, on obtient $D_6=6\times44+1=264+1=265$, ce qui correspond à la proposition C. La proposition A vaut $720=6!$, la proposition B vaut $264=6\times44$ et la proposition D vaut $120=5!$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $265$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Un dérangement de $n$ éléments est une permutation $\sigma$ de $\{1;\dots;n\}$ telle que $\sigma(i)\ne i$ pour tout $i$. Autrement dit, c'est une permutation sans aucun point fixe.

**Étape 2 — Relier au problème des chapeaux.**
Dans le problème des chapeaux, un dérangement correspond à un rangement des $n$ chapeaux sur les $n$ porte-manteaux numérotés tel qu'aucun chapeau ne soit à sa place. Le nombre de tels rangements est $D_n$. Pour $n=4$, on obtient par exemple $D_4=9$.

**Étape 3 — Conclure.**
La définition proposée est exacte, la réponse est positive.

> **Conclusion.** La réponse est « oui » : un dérangement de $n$ éléments est une permutation de $\{1;\dots;n\}$ sans point fixe.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $D_4=24-24+12-4+1=9$. B est vraie : $D_5=120-120+60-20+5-1=44$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est la formule fermée $D_n=n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$, obtenue par inclusion-exclusion. D est fausse : $D_4=9$ est impair, donc $D_n$ n'est pas toujours pair pour $n\ge2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D_4=9$ », la proposition B : « $D_5=44$ » et la proposition C : « $D_n=n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$ ».`,
    r`**Étape 1 — Compter toutes les applications.**
Le nombre total d'applications de $\{1;2;3;4\}$ dans $\{a;b;c\}$ est $3^4=81$.

**Étape 2 — Retirer les applications non surjectives.**
Notons $A_a$ l'ensemble des applications qui ne prennent jamais la valeur $a$, et de même $A_b$ et $A_c$. Une application qui évite $a$ arrive dans $\{b;c\}$ : il y en a $2^4=16$. Une application qui évite $a$ et $b$ arrive dans $\{c\}$ : il y en a $1$. Une application qui évite les trois valeurs n'existe pas.

**Étape 3 — Appliquer l'inclusion-exclusion et conclure.**
On a $|A_a\cup A_b\cup A_c|=3\times16-3\times1+0=48-3=45$. Le nombre d'applications surjectives est donc $81-45=36$.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
    r`**Étape 1 — Compter les multiples de 2, 3 et 5 jusqu'à 1000.**
Jusqu'à 1000, il y a $500$ multiples de 2, $333$ multiples de 3 et $200$ multiples de 5. Les intersections deux à deux donnent les multiples de 6 ($166$), de 10 ($100$) et de 15 ($66$). L'intersection triple donne les multiples de 30 : il y en a $33$.

**Étape 2 — Appliquer l'inclusion-exclusion.**
Le nombre d'entiers divisibles par 2, 3 ou 5 est $500+333+200-166-100-66+33=734$.

**Étape 3 — Passer au complémentaire et conclure.**
Le nombre d'entiers qui ne sont divisibles ni par 2, ni par 3, ni par 5 est $1000-734=266$.

> **Conclusion.** La valeur cherchée est $\boxed{266}$.`,
    r`**Étape 1 — Compter les multiples jusqu'à 100.**
Jusqu'à 100, il y a $50$ multiples de 2, $33$ multiples de 3 et $20$ multiples de 5. Les intersections deux à deux donnent les multiples de 6 ($16$), de 10 ($10$) et de 15 ($6$). L'intersection triple donne les multiples de 30 : il y en a $3$.

**Étape 2 — Appliquer l'inclusion-exclusion.**
Le nombre d'entiers divisibles par 2, 3 ou 5 est $50+33+20-16-10-6+3=103-32+3=74$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $74$ ».`,
    r`**Étape 1 — Écrire la formule de $D_4$.**
Par inclusion-exclusion sur les événements « l'élément $i$ est un point fixe », on a $D_4=4!-\binom41 3!+\binom42 2!-\binom43 1!+\binom44 0!$.

**Étape 2 — Calculer.**
On obtient $D_4=24-4\times6+6\times2-4\times1+1$. Or $24-24=0$, $6\times2=12$, puis $12-4+1=9$. L'expression $24-24+12-4+1$ est donc bien égale à $D_4=9$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $D_4=24-24+12-4+1=9$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $D_3=3!-3\times2!+3\times1!-1=6-6+3-1=2$. B est vraie : en appliquant l'inclusion-exclusion aux multiples de 2, 3 et 5 jusqu'à 100, on obtient $50+33+20-16-10-6+3=74$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : le nombre de surjections de $\{1;2;3;4\}$ dans $\{a;b;c\}$ est $3^4-3\times2^4+3\times1^4=81-48+3=36$. D est fausse : $D_5=44$ et non $120=5!$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le nombre de dérangements de $3$ éléments est $2$ », la proposition B : « le nombre d'entiers de $1$ à $100$ divisibles par $2$, $3$ ou $5$ est $74$ » et la proposition C : « le nombre d'applications surjectives de $\{1;2;3;4\}$ dans $\{a;b;c\}$ est $36$ ».`,
    r`**Étape 1 — Utiliser la récurrence des dérangements.**
On sait que $D_n=nD_{n-1}+(-1)^n$. Pour $n=7$, on a donc $D_7=7D_6+(-1)^7=7D_6-1$.

**Étape 2 — Calculer.**
Comme $D_6=265$, on obtient $D_7=7\times265-1=1855-1=1854$. On peut vérifier par la somme $5040-5040+2520-840+210-42+7-1=1854$.

**Étape 3 — Vérifier par la somme d'inclusion-exclusion.**
La formule $D_7=7!\sum_{j=0}^{7}\frac{(-1)^j}{j!}$ donne $5040-5040+2520-840+210-42+7-1$. En détaillant, $5040-5040=0$, puis $2520-840=1680$, $1680+210=1890$, $1890-42=1848$ et $1848+7-1=1854$, ce qui confirme le résultat.

**Étape 4 — Conclure.**
La valeur cherchée est 1854.

> **Conclusion.** La valeur cherchée est $\boxed{1854}$.`,
  ],
  "tle-probabilites-p10-s3": [
    r`**Étape 1 — Écrire la formule du coefficient binomial.**
On a $\binom62=\frac{6!}{2!\,4!}$. En simplifiant par $4!$, il reste $\binom62=\frac{6\times5}{2!}$.

**Étape 2 — Calculer.**
Le numérateur vaut $6\times5=30$ et $2!=2$, donc $\binom62=\frac{30}{2}=15$. On peut vérifier sur la ligne 6 du triangle de Pascal : $1;6;15;20;15;6;1$.

**Étape 3 — Conclure.**
La valeur cherchée est 15.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom73=\frac{7!}{3!\,4!}$. En simplifiant par $4!$, on obtient $\binom73=\frac{7\times6\times5}{3!}$.

**Étape 2 — Calculer et comparer.**
Le numérateur vaut $7\times6\times5=210$ et $3!=6$, donc $\binom73=\frac{210}{6}=35$, ce qui correspond à la proposition A. La proposition B vaut $21=\binom72$, la proposition C vaut $28=\binom82$ et la proposition D vaut $42=7\times6$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $35$ ».`,
    r`**Étape 1 — Utiliser la formule factorielle.**
Pour $0\le k\le n$, on a $\binom nk=\frac{n!}{k!(n-k)!}$. En remplaçant $k$ par $n-k$, on obtient $\binom{n}{n-k}=\frac{n!}{(n-k)!\,k!}$.

**Étape 2 — Comparer les deux expressions.**
Les dénominateurs $k!(n-k)!$ et $(n-k)!\,k!$ sont égaux, donc $\binom nk=\binom{n}{n-k}$. Par exemple, $\binom73=35$ et $\binom74=35$. Dans le triangle de Pascal, cela signifie que chaque ligne est symétrique.

**Étape 3 — Conclure.**
L'égalité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\binom nk=\binom{n}{n-k}$ pour tout $0\le k\le n$.`,
    r`**Étape 1 — Appliquer la formule du binôme.**
En développant $(1+1)^5$, on obtient $\sum_{k=0}^{5}\binom5k 1^k 1^{5-k}=\sum_{k=0}^{5}\binom5k$. Donc cette somme vaut $(1+1)^5=2^5$.

**Étape 2 — Calculer et vérifier.**
On a $2^5=32$. La ligne 5 du triangle de Pascal est $1;5;10;10;5;1$, et la somme vaut $1+5+10+10+5+1=32$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
La valeur cherchée est 32.

> **Conclusion.** La valeur cherchée est $\boxed{32}$.`,
    r`**Étape 1 — Construire la ligne 4.**
La ligne $0$ est $1$. La ligne $1$ est $1;1$, la ligne $2$ est $1;2;1$ et la ligne $3$ est $1;3;3;1$. En appliquant la relation de Pascal, la ligne $4$ est $1;4;6;4;1$.

**Étape 2 — Comparer avec les propositions.**
La ligne $1;4;6;4;1$ correspond à la proposition B. La proposition A est la ligne 3, la proposition C est incomplète et la proposition D est la ligne 5.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1;4;6;4;1$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom83=\frac{8!}{3!\,5!}$. En simplifiant par $5!$, il reste $\binom83=\frac{8\times7\times6}{3!}$.

**Étape 2 — Calculer.**
Le numérateur vaut $8\times7\times6=336$ et $3!=6$, donc $\binom83=\frac{336}{6}=56$. On peut vérifier que $\binom84=70$ et que la ligne 8 du triangle contient bien $56$ en quatrième position.

**Étape 3 — Conclure.**
La valeur cherchée est 56.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Rappeler la relation de Pascal.**
Pour $1\le k\le n-1$, la relation de Pascal s'écrit $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$. Elle traduit le fait qu'une partie de cardinal $k$ contient ou ne contient pas un élément fixé.

**Étape 2 — Identifier la proposition.**
Cette relation correspond à la proposition C. La proposition A est fausse car elle mélange $n-1$ et $n$, la proposition B est fausse pour la même raison et la proposition D ne respecte pas la relation de Pascal. On vérifie sur $n=4$ et $k=2$ : $\binom42=6$ et $\binom31+\binom32=3+3=6$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$ ».`,
    r`**Étape 1 — Utiliser la formule factorielle.**
Pour $0\le k\le n$, on a $\binom nk=\frac{n!}{k!(n-k)!}$ et $\binom{n}{n-k}=\frac{n!}{(n-k)!\,k!}$. Les deux expressions sont identiques.

**Étape 2 — Interpréter dans le triangle de Pascal.**
Cela signifie que les coefficients de la ligne $n$ se lisent de façon symétrique : le coefficient de rang $k$ est égal à celui de rang $n-k$. Par exemple, la ligne 7 est $1;7;21;35;35;21;7;1$, qui est bien symétrique.

**Étape 3 — Conclure.**
La ligne est symétrique, la réponse est positive.

> **Conclusion.** La réponse est « oui » : la ligne $n$ du triangle de Pascal vérifie $\binom nk=\binom{n}{n-k}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la formule du binôme avec $a=b=1$, qui donne $\sum_{k=0}^{n}\binom nk=2^n$. B est vraie : avec $a=1$ et $b=-1$, on obtient $\sum_{k=0}^{n}(-1)^k\binom nk=(1-1)^n=0$ pour $n\ge1$. C est vraie : en dérivant $(1+x)^n$ ou par double comptage, on obtient $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$.

**Étape 2 — Réfuter D.**
D est fausse : la relation de Pascal contient un signe plus, $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$, et non un signe moins.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom nk=2^n$ », la proposition B : « $\sum_{k=0}^{n}(-1)^k\binom nk=0$ pour $n\ge1$ » et la proposition C : « $\sum_{k=0}^{n} k\binom nk=n2^{n-1}$ ».`,
    r`**Étape 1 — Écrire la formule.**
On a $\binom94=\frac{9!}{4!\,5!}$. En simplifiant par $5!$, on obtient $\binom94=\frac{9\times8\times7\times6}{4!}$.

**Étape 2 — Calculer et comparer.**
Le numérateur vaut $9\times8\times7\times6=3024$ et $4!=24$, donc $\binom94=\frac{3024}{24}=126$, ce qui correspond à la proposition D. La proposition A vaut $84=\binom93$, la proposition B vaut $252=\binom{10}{5}$ et la proposition C vaut $3024$, le numérateur avant division par $4!$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $126$ ».`,
    r`**Étape 1 — Utiliser l'identité de la somme pondérée.**
Pour tout $n\ge1$, on a $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$. Cette identité s'obtient en dérivant $(1+x)^n$ puis en prenant $x=1$, ou par double comptage des couples $(x;A)$ avec $x\in A$.

**Étape 2 — Appliquer avec $n=10$.**
On obtient $\sum_{k=0}^{10}k\binom{10}{k}=10\times2^9$. Or $2^9=512$, donc la somme vaut $10\times512=5120$.

**Étape 3 — Conclure.**
La valeur cherchée est 5120.

> **Conclusion.** La valeur cherchée est $\boxed{5120}$.`,
    r`**Étape 1 — Reconnaître la somme alternée.**
La formule du binôme avec $a=1$ et $b=-1$ donne $\sum_{k=0}^{n}(-1)^k\binom nk=(1-1)^n$. Ici $n=8$, donc cette somme vaut $(1-1)^8=0^8$.

**Étape 2 — Calculer et comparer.**
On obtient $0$, ce qui correspond à la proposition A. La proposition B vaut $256=2^8$, la somme sans signe alterné ; la proposition C vaut $128=2^7$ et la proposition D vaut $1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser l'identité générale.**
Pour tout $n\ge1$, on a $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$. Ici $n=5$, donc la somme vaut $5\times2^{5-1}=5\times2^4=5\times16=80$.

**Étape 2 — Vérifier directement sur la ligne 5.**
La ligne 5 du triangle de Pascal est $1;5;10;10;5;1$. En pondérant par $k$, on obtient $0\times1+1\times5+2\times10+3\times10+4\times5+5\times1=5+20+30+20+5=80$.

**Étape 3 — Conclure.**
Les deux membres valent 80, l'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=0}^{5}k\binom5k=5\times2^4=80$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est l'identité de Vandermonde $\sum_{k=0}^{n}\binom nk\binom n{n-k}=\binom{2n}{n}$, avec $\binom n{n-k}=\binom nk$. B est vraie : $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$. C est vraie : en comptant les couples $(x;y;A)$ avec $x\ne y$ éléments de $A$, on obtient $\sum_{k=0}^{n}k(k-1)\binom nk=n(n-1)2^{n-2}$.

**Étape 2 — Réfuter D.**
D est fausse : la somme de tous les coefficients binomiaux de la ligne $n$ vaut $2^n$, et non $2^{n-1}$. Pour $n=1$, on a $\binom10+\binom11=2$ alors que $2^{0}=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$ », la proposition B : « $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$ » et la proposition C : « $\sum_{k=0}^{n}k(k-1)\binom nk=n(n-1)2^{n-2}$ ».`,
    r`**Étape 1 — Utiliser l'identité des moments factoriels.**
Pour tout $n\ge2$, on a $\sum_{k=0}^{n}k(k-1)\binom nk=n(n-1)2^{n-2}$. On l'obtient en dérivant deux fois $(1+x)^n$ puis en prenant $x=1$.

**Étape 2 — Appliquer avec $n=6$.**
On obtient $\sum_{k=0}^{6}k(k-1)\binom6k=6\times5\times2^{6-2}=30\times2^4$. Comme $2^4=16$, cette somme vaut $30\times16=480$.

**Étape 3 — Conclure.**
La valeur cherchée est 480.

> **Conclusion.** La valeur cherchée est $\boxed{480}$.`,
    r`**Étape 1 — Relier la somme aux parties d'un ensemble.**
Soit $E$ un ensemble à $10$ éléments partagé en deux parties disjointes $E_1$ et $E_2$ de cardinal $5$. Une partie de $E$ à $5$ éléments contient $k$ éléments de $E_1$ et $5-k$ éléments de $E_2$, avec $0\le k\le5$.

**Étape 2 — Compter de deux façons.**
Le nombre de telles parties est $\binom{10}{5}=252$. En choisissant $k$, on obtient $\sum_{k=0}^{5}\binom5k\binom{5}{5-k}=\sum_{k=0}^{5}\binom5k^2$. On peut vérifier directement : $1+25+100+100+25+1=252$.

**Étape 3 — Conclure.**
La valeur cherchée est 252.

> **Conclusion.** La valeur cherchée est $\boxed{252}$.`,
    r`**Étape 1 — Décomposer $k^2$.**
Pour tout entier $k$, on a $k^2=k(k-1)+k$. En multipliant par $\binom4k$ et en sommant, on obtient $\sum_{k=0}^{4}k^2\binom4k=\sum_{k=0}^{4}k(k-1)\binom4k+\sum_{k=0}^{4}k\binom4k$.

**Étape 2 — Calculer les deux sommes.**
La première vaut $4\times3\times2^{2}=12\times4=48$ et la seconde vaut $4\times2^3=4\times8=32$. Leur somme est $48+32=80$, ce qui correspond à la proposition B. La proposition A vaut $48$, la proposition C vaut $64$ et la proposition D vaut $96$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $80$ ».`,
    r`**Étape 1 — Interpréter le membre de gauche.**
Soient $E$ et $F$ deux ensembles disjoints de cardinal $n$. Pour former une partie de $E\cup F$ à $n$ éléments, on choisit $k$ éléments dans $E$ et $n-k$ éléments dans $F$, où $0\le k\le n$.

**Étape 2 — Compter de deux façons.**
Le nombre de ces parties est $\binom{2n}{n}$. En sommant sur $k$, on obtient $\sum_{k=0}^{n}\binom nk\binom n{n-k}$. Or $\binom n{n-k}=\binom nk$, donc $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$. Pour $n=2$, on vérifie $1+4+1=6=\binom42$.

**Étape 3 — Conclure.**
L'identité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$ pour tout $n\ge0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $\sum_{k=0}^{4}\binom4k=2^4=16$. B est vraie : $\sum_{k=0}^{4}\binom4k^2=\binom84=70$, ce qui donne $1+16+36+16+1=70$. C est vraie : $\sum_{k=0}^{4}k\binom4k=4\times2^3=32$.

**Étape 2 — Réfuter D.**
D est fausse : la somme alternée vaut $(1-1)^4=0$ et non $16$. En effet, $1-4+6-4+1=0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{4}\binom4k=16$ », la proposition B : « $\sum_{k=0}^{4}\binom4k^2=\binom84=70$ » et la proposition C : « $\sum_{k=0}^{4}k\binom4k=32$ ».`,
    r`**Étape 1 — Utiliser l'identité des moments factoriels d'ordre trois.**
Pour tout $n\ge3$, on a $\sum_{k=0}^{n}k(k-1)(k-2)\binom nk=n(n-1)(n-2)2^{n-3}$. On l'obtient en dérivant trois fois $(1+x)^n$ puis en prenant $x=1$.

**Étape 2 — Appliquer avec $n=5$.**
On obtient $5\times4\times3\times2^{5-3}=60\times2^2=60\times4=240$. On peut vérifier directement : seuls $k=3$, $k=4$ et $k=5$ contribuent, soit $6\times10+24\times5+60\times1=60+120+60=240$.

**Étape 3 — Conclure.**
La valeur cherchée est 240.

> **Conclusion.** La valeur cherchée est $\boxed{240}$.`,
  ],
  "tle-probabilites-p10-s4": [
    r`**Étape 1 — Appliquer l'identité de la crosse de hockey.**
Pour $0\le k\le n$, on a $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$. Ici $k=2$ et $n=5$, donc la somme vaut $\binom{6}{3}$.

**Étape 2 — Calculer et vérifier.**
On a $\binom63=\frac{6\times5\times4}{6}=20$. Directement, $\binom22+\binom32+\binom42+\binom52=1+3+6+10=20$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
La valeur cherchée est 20.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Écrire la relation de Pascal.**
Pour tout $j\ge k$, la relation de Pascal donne $\binom{j+1}{k+1}=\binom jk+\binom{j}{k+1}$, donc $\binom jk=\binom{j+1}{k+1}-\binom{j}{k+1}$. En sommant pour $j=k$ à $n$, les termes se telescopent et il reste $\binom{n+1}{k+1}-\binom{k}{k+1}$.

**Étape 2 — Simplifier et identifier la proposition.**
Or $\binom{k}{k+1}=0$, donc $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$, ce qui correspond à la proposition C. Les propositions A, B et D sont fausses : elles ne donnent pas la bonne borne supérieure.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n+1}{k+1}$ ».`,
    r`**Étape 1 — Simplifier les termes.**
Pour tout entier $j\ge0$, on a $\binom j0=1$. La somme $\sum_{j=0}^{n}\binom j0$ est donc la somme de $n+1$ termes égaux à $1$.

**Étape 2 — Comparer avec la crosse de hockey.**
La somme vaut $n+1$. La formule de la crosse de hockey avec $k=0$ donne $\sum_{j=0}^{n}\binom j0=\binom{n+1}{1}=n+1$. Les deux membres sont donc égaux pour tout $n\ge0$.

**Étape 3 — Conclure.**
L'égalité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{j=0}^{n}\binom j0=n+1$.`,
    r`**Étape 1 — Appliquer la crosse de hockey.**
Ici $k=1$ et $n=4$. La formule $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ donne $\sum_{j=1}^{4}\binom j1=\binom52$.

**Étape 2 — Calculer et vérifier.**
On a $\binom52=\frac{5\times4}{2}=10$. Directement, $\binom11+\binom21+\binom31+\binom41=1+2+3+4=10$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
La valeur cherchée est 10.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer l'identité.**
Pour $k=3$ et $n=6$, la crosse de hockey donne $\sum_{j=3}^{6}\binom j3=\binom{7}{4}$.

**Étape 2 — Calculer et comparer.**
On a $\binom74=\frac{7\times6\times5}{24}=35$, ce qui correspond à la proposition B. La proposition A vaut $20=\binom63$, la proposition C vaut $56=\binom83$ et la proposition D vaut $15=\binom62$. On peut vérifier directement : $1+4+10+20=35$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $35$ ».`,
    r`**Étape 1 — Appliquer l'identité.**
Pour $k=2$ et $n=7$, la crosse de hockey donne $\sum_{j=2}^{7}\binom j2=\binom{8}{3}$.

**Étape 2 — Calculer.**
On a $\binom83=\frac{8\times7\times6}{6}=56$. On peut vérifier terme à terme : $\binom22+\binom32+\binom42+\binom52+\binom62+\binom72=1+3+6+10+15+21=56$. On peut aussi utiliser le cas $n=5$ déjà calculé et lui ajouter le terme $\binom72=21$, soit $35+21=56$.

**Étape 3 — Conclure.**
La valeur cherchée est 56.

> **Conclusion.** La valeur cherchée est $\boxed{56}$.`,
    r`**Étape 1 — Appliquer l'identité.**
Pour $k=1$ et $n=5$, la crosse de hockey donne $\sum_{j=1}^{5}\binom j1=\binom{6}{2}$.

**Étape 2 — Calculer et comparer.**
On obtient $\binom62=15$, ce qui correspond à la proposition D. La proposition A vaut $10$, la somme arrêtée à $j=4$ ; la proposition B vaut $21=\binom72$ et la proposition C vaut $20$. Directement, $1+2+3+4+5=15$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $15$ ».`,
    r`**Étape 1 — Réduire la somme à un seul terme.**
Lorsque $k=n$, la somme $\sum_{j=n}^{n}\binom jn$ ne comporte qu'un seul terme : $\binom nn=1$.

**Étape 2 — Comparer avec le membre de droite.**
Le membre de droite vaut $\binom{n+1}{n+1}=1$. Les deux membres sont donc égaux. C'est le cas de base de la démonstration de la crosse de hockey par récurrence sur $n$.

**Étape 3 — Conclure.**
L'égalité est vraie au rang $n$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $k=n$, on a $\sum_{j=n}^{n}\binom jn=\binom{n+1}{n+1}=1$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est l'identité de la crosse de hockey. B est vraie : pour $k=3$ et $n=7$, la somme vaut $\binom84=70$. C est vraie : comme $\binom j0=1$, la somme vaut $n+1$.

**Étape 2 — Réfuter D.**
D est fausse : la crosse de hockey donne $\binom{n+1}{k+1}$ et non $\binom{n}{k+1}$. Par exemple, pour $k=0$ et $n=2$, la somme vaut $1+1+1=3$ alors que $\binom21=2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ », la proposition B : « $\sum_{j=3}^{7}\binom j3=\binom84$ » et la proposition C : « $\sum_{j=0}^{n}\binom j0=n+1$ ».`,
    r`**Étape 1 — Appliquer l'identité.**
Pour $k=4$ et $n=8$, la crosse de hockey donne $\sum_{j=4}^{8}\binom j4=\binom{9}{5}$.

**Étape 2 — Calculer et comparer.**
On a $\binom95=\frac{9\times8\times7\times6\times5}{120}=126$, ce qui correspond à la proposition A. La proposition B vaut $70=\binom84$, la proposition C vaut $56=\binom83$ et la proposition D vaut $84=\binom93$. Directement, $1+5+15+35+70=126$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $126$ ».`,
    r`**Étape 1 — Traiter le premier terme.**
Pour $j=1$, le terme $\binom12$ est nul. La somme $\sum_{j=1}^{10}\binom j2$ est donc égale à $\sum_{j=2}^{10}\binom j2$.

**Étape 2 — Appliquer la crosse de hockey.**
On obtient $\sum_{j=2}^{10}\binom j2=\binom{11}{3}$. Or $\binom{11}{3}=\frac{11\times10\times9}{6}=165$.

**Étape 3 — Conclure.**
La valeur cherchée est 165.

> **Conclusion.** La valeur cherchée est $\boxed{165}$.`,
    r`**Étape 1 — Changer d'indice.**
Posons $i=j+1$. Quand $j$ varie de $k+1$ à $n$, l'entier $i$ varie de $k+2$ à $n+1$. La somme devient $\sum_{i=k+2}^{n+1}\binom{i}{k+1}$.

**Étape 2 — Appliquer la crosse de hockey.**
On sait que $\sum_{i=k+1}^{n+1}\binom{i}{k+1}=\binom{n+2}{k+2}$. Il manque le terme $i=k+1$, qui vaut $\binom{k+1}{k+1}=1$. La somme cherchée vaut donc $\binom{n+2}{k+2}-1$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{n+2}{k+2}-1$ ».`,
    r`**Étape 1 — Changer d'indice.**
En posant $i=j+1$, la somme $\sum_{j=k+1}^{n}\binom{j+1}{k+1}$ devient $\sum_{i=k+2}^{n+1}\binom{i}{k+1}$.

**Étape 2 — Utiliser la crosse de hockey.**
La somme complète $\sum_{i=k+1}^{n+1}\binom{i}{k+1}$ vaut $\binom{n+2}{k+2}$. En retirant le terme $i=k+1$, qui vaut $\binom{k+1}{k+1}=1$, on obtient $\binom{n+2}{k+2}-1$. L'égalité proposée est donc vraie.

**Étape 3 — Conclure.**
L'égalité est vérifiée, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{j=k+1}^{n}\binom{j+1}{k+1}=\binom{n+2}{k+2}-1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'identité de la crosse de hockey. B est vraie : le changement d'indice $i=j+1$ donne $\sum_{i=k+2}^{n+1}\binom{i}{k+1}=\binom{n+2}{k+2}-1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\binom j0=1$, donc la somme vaut $n+1$. D est fausse : la crosse de hockey donne $\binom{n+1}{k+1}$ et non $\binom{n+1}{k}$ ; pour $k=0$ et $n=1$, la somme vaut $2$ alors que $\binom11=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ », la proposition B : « $\sum_{j=k+1}^{n}\binom{j+1}{k+1}=\binom{n+2}{k+2}-1$ » et la proposition C : « $\sum_{j=0}^{n}\binom j0=n+1$ ».`,
    r`**Étape 1 — Transformer le terme général.**
Pour $j\ge3$, on a $(j-2)\binom j2=(j-2)\frac{j(j-1)}2=3\times\frac{j(j-1)(j-2)}6=3\binom j3$. Pour $j=2$, les deux membres sont nuls.

**Étape 2 — Sommer avec la crosse de hockey.**
On obtient $\sum_{j=2}^{8}(j-2)\binom j2=3\sum_{j=3}^{8}\binom j3=3\binom94$. Or $\binom94=126$, donc la somme vaut $3\times126=378$.

**Étape 3 — Conclure.**
La valeur cherchée est 378.

> **Conclusion.** La valeur cherchée est $\boxed{378}$.`,
    r`**Étape 1 — Interpréter le facteur $9-j$.**
Pour $j$ fixé entre $2$ et $8$, l'entier $9-j$ compte le nombre d'entiers $r$ tels que $j\le r\le8$. On peut donc écrire $\sum_{j=2}^{8}(9-j)\binom j2=\sum_{r=2}^{8}\sum_{j=2}^{r}\binom j2$.

**Étape 2 — Appliquer deux fois la crosse de hockey.**
La somme intérieure vaut $\binom{r+1}{3}$. Ainsi la somme cherchée est $\sum_{r=2}^{8}\binom{r+1}{3}$. En posant $i=r+1$, elle devient $\sum_{i=3}^{9}\binom i3=\binom{10}{4}=210$.

**Étape 3 — Conclure.**
La valeur cherchée est 210.

> **Conclusion.** La valeur cherchée est $\boxed{210}$.`,
    r`**Étape 1 — Transformer le terme général.**
Pour $j\ge k$, on a $(j-k)\binom jk=(k+1)\binom{j}{k+1}$. Cette identité se vérifie en développant les coefficients binomiaux ou en remarquant que $(j-k)\frac{j!}{k!(j-k)!}=(k+1)\frac{j!}{(k+1)!(j-k-1)!}$.

**Étape 2 — Sommer et appliquer la crosse de hockey.**
On obtient $\sum_{j=k}^{n}(j-k)\binom jk=(k+1)\sum_{j=k}^{n}\binom{j}{k+1}$. Le terme $j=k$ est nul, et la crosse de hockey donne $\sum_{j=k+1}^{n}\binom{j}{k+1}=\binom{n+1}{k+2}$. Le résultat est donc $(k+1)\binom{n+1}{k+2}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(k+1)\binom{n+1}{k+2}$ ».`,
    r`**Étape 1 — Écrire le facteur comme une somme.**
Pour $j$ fixé entre $k$ et $n$, l'entier $n+1-j$ compte le nombre d'entiers $r$ tels que $j\le r\le n$. Ainsi $\sum_{j=k}^{n}(n+1-j)\binom jk=\sum_{r=k}^{n}\sum_{j=k}^{r}\binom jk$.

**Étape 2 — Appliquer deux fois la crosse de hockey.**
La somme intérieure vaut $\binom{r+1}{k+1}$. La somme cherchée est donc $\sum_{r=k}^{n}\binom{r+1}{k+1}$. En posant $i=r+1$, elle devient $\sum_{i=k+1}^{n+1}\binom{i}{k+1}=\binom{n+2}{k+2}$. L'égalité proposée est vraie.

**Étape 3 — Conclure.**
L'identité est vérifiée, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{j=k}^{n}(n+1-j)\binom jk=\binom{n+2}{k+2}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est l'identité de la crosse de hockey. B est vraie : on a $(j-k)\binom jk=(k+1)\binom{j}{k+1}$, donc la somme vaut $(k+1)\binom{n+1}{k+2}$. C est vraie : c'est l'identité de la double crosse de hockey, obtenue en écrivant $n+1-j=\sum_{r=j}^{n}1$ et en intervertissant les sommes.

**Étape 2 — Réfuter D.**
D est fausse : il manque le facteur $(k+1)$. Par exemple, pour $k=0$ et $n=2$, le membre de gauche vaut $0\times1+1\times1+2\times1=3$ alors que $\binom32=3$ coïncide ici, mais pour $k=1$ et $n=2$ il vaut $0\times2+1\times2=2$ alors que $\binom33=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ », la proposition B : « $\sum_{j=k}^{n}(j-k)\binom jk=(k+1)\binom{n+1}{k+2}$ » et la proposition C : « $\sum_{j=k}^{n}(n+1-j)\binom jk=\binom{n+2}{k+2}$ ».`,
    r`**Étape 1 — Décomposer $j$.**
On écrit $j=2+(j-2)$. En utilisant l'identité de l'exercice précédent, $(j-2)\binom j2=3\binom j3$. Donc $j\binom j2=2\binom j2+3\binom j3$.

**Étape 2 — Sommer avec la crosse de hockey.**
On obtient $\sum_{j=2}^{8}j\binom j2=2\sum_{j=2}^{8}\binom j2+3\sum_{j=2}^{8}\binom j3$. La première somme vaut $\binom93=84$ et la seconde vaut $\binom94=126$. Le total est donc $2\times84+3\times126=168+378=546$.

**Étape 3 — Conclure.**
La valeur cherchée est 546.

> **Conclusion.** La valeur cherchée est $\boxed{546}$.`,
  ],
  "tle-probabilites-p10-s5": [
    r`**Étape 1 — Appliquer la formule de Vandermonde.**
Pour $r=4$, $s=5$ et $n=2$, on a $\sum_{k=0}^{2}\binom4k\binom5{2-k}=\binom{4+5}{2}=\binom92$.

**Étape 2 — Calculer et vérifier.**
On a $\binom92=\frac{9\times8}{2}=36$. Directement, les termes sont $1\times10=10$, $4\times5=20$ et $6\times1=6$, dont la somme vaut $10+20+6=36$.

**Étape 3 — Conclure.**
La valeur cherchée est 36.

> **Conclusion.** La valeur cherchée est $\boxed{36}$.`,
    r`**Étape 1 — Interpréter la somme.**
Soient $E$ et $F$ deux ensembles disjoints de cardinaux respectifs $r$ et $s$. Une partie de $E\cup F$ à $n$ éléments contient $k$ éléments de $E$ et $n-k$ éléments de $F$, pour un unique $k$ compris entre $0$ et $n$.

**Étape 2 — Compter de deux façons.**
Le nombre total de parties à $n$ éléments de $E\cup F$ est $\binom{r+s}{n}$. En choisissant $k$, on obtient $\sum_{k=0}^{n}\binom rk\binom{s}{n-k}$. Donc cette somme vaut $\binom{r+s}{n}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{r+s}{n}$ ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
Pour $r=s=2$ et $n=1$, on a $\sum_{k=0}^{1}\binom2k\binom2{1-k}=\binom20\binom21+\binom21\binom20$. Or $\binom20=1$ et $\binom21=2$, donc la somme vaut $1\times2+2\times1=4$.

**Étape 2 — Comparer au membre de droite.**
Le membre de droite vaut $\binom41=4$. Les deux membres sont donc égaux, ce qui est aussi le cas particulier $r=s=2$ et $n=1$ de la formule de Vandermonde.

**Étape 3 — Conclure.**
L'égalité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=0}^{1}\binom2k\binom2{1-k}=\binom41=4$.`,
    r`**Étape 1 — Appliquer la formule de Vandermonde.**
Pour $r=5$, $s=4$ et $n=3$, on a $\sum_{k=0}^{3}\binom5k\binom4{3-k}=\binom{5+4}{3}=\binom93$.

**Étape 2 — Calculer et vérifier.**
On a $\binom93=\frac{9\times8\times7}{6}=84$. Directement, les termes valent $1\times4=4$, $5\times6=30$, $10\times4=40$ et $10\times1=10$, dont la somme vaut $4+30+40+10=84$.

**Étape 3 — Conclure.**
La valeur cherchée est 84.

> **Conclusion.** La valeur cherchée est $\boxed{84}$.`,
    r`**Étape 1 — Appliquer la formule de Vandermonde.**
Pour $r=s=3$ et $n=2$, on a $\sum_{k=0}^{2}\binom3k\binom3{2-k}=\binom{3+3}{2}=\binom62$.

**Étape 2 — Calculer et comparer.**
On a $\binom62=\frac{6\times5}{2}=15$, ce qui correspond à la proposition C. Directement, $\binom30\binom32+\binom31\binom31+\binom32\binom30=1\times3+3\times3+3\times1=3+9+3=15$. Les propositions A, B et D valent respectivement $9$, $12$ et $18$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $15$ ».`,
    r`**Étape 1 — Appliquer la formule de Vandermonde.**
Pour $r=6$, $s=5$ et $n=4$, on a $\sum_{k=0}^{4}\binom6k\binom5{4-k}=\binom{6+5}{4}=\binom{11}{4}$.

**Étape 2 — Calculer.**
On obtient $\binom{11}{4}=\frac{11\times10\times9\times8}{24}=330$. On peut vérifier que $\binom{11}{4}=\binom{11}{7}$, ce qui est cohérent avec la symétrie des coefficients binomiaux.

**Étape 3 — Conclure.**
La valeur cherchée est 330.

> **Conclusion.** La valeur cherchée est $\boxed{330}$.`,
    r`**Étape 1 — Particulariser Vandermonde.**
En prenant $r=s=n$ dans la formule de Vandermonde, on obtient $\sum_{k=0}^{n}\binom nk\binom n{n-k}=\binom{2n}{n}$.

**Étape 2 — Utiliser la symétrie.**
Or $\binom n{n-k}=\binom nk$, donc la somme devient $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$, ce qui correspond à la proposition A. La proposition B est décalée d'un rang, la proposition C est fausse et la proposition D vaut $2^n=\sum_{k=0}^{n}\binom nk$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{2n}{n}$ ».`,
    r`**Étape 1 — Appliquer Vandermonde.**
Pour $r=s=4$ et $n=3$, la formule donne $\sum_{k=0}^{3}\binom4k\binom4{3-k}=\binom{4+4}{3}=\binom83$.

**Étape 2 — Vérifier par le calcul.**
Le membre de gauche vaut $\binom40\binom43+\binom41\binom42+\binom42\binom41+\binom43\binom40=1\times4+4\times6+6\times4+4\times1=4+24+24+4=56$. Le membre de droite vaut $\binom83=\frac{8\times7\times6}{6}=56$. Les deux membres sont égaux.

**Étape 3 — Conclure.**
L'égalité est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=0}^{3}\binom4k\binom4{3-k}=\binom83=56$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule de Vandermonde. B est vraie : pour $r=s=n$, elle donne $\sum_{k=0}^{n}\binom nk\binom n{n-k}=\binom{2n}{n}$, et la symétrie donne $\binom n{n-k}=\binom nk$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : comme $\binom rk=\binom r{r-k}$, Vandermonde avec $r$ et $n$ donne $\sum_{k=0}^{n}\binom nk\binom r{r-k}=\binom{n+r}{r}=\binom{n+r}{n}$. D est fausse : la bonne valeur est $\binom{2n}{n}$ et non $\binom{2n}{n-1}$. Pour $n=2$, on a $1+4+1=6$ alors que $\binom43=4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom rk\binom{s}{n-k}=\binom{r+s}{n}$ », la proposition B : « $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$ » et la proposition C : « $\sum_{k=0}^{n}\binom nk\binom rk=\binom{n+r}{n}$ ».`,
    r`**Étape 1 — Appliquer Vandermonde.**
Pour $r=7$, $s=6$ et $n=3$, on a $\sum_{k=0}^{3}\binom7k\binom6{3-k}=\binom{13}{3}$.

**Étape 2 — Calculer et vérifier.**
On a $\binom{13}{3}=\frac{13\times12\times11}{6}=286$, ce qui correspond à la proposition D. Directement, les termes valent $20$, $105$, $126$ et $35$, de somme $20+105+126+35=286$. Les propositions A, B et C valent $220$, $252$ et $260$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $286$ ».`,
    r`**Étape 1 — Appliquer Vandermonde.**
Pour $r=s=10$ et $n=5$, on a $\sum_{k=0}^{5}\binom{10}{k}\binom{10}{5-k}=\binom{20}{5}$.

**Étape 2 — Calculer.**
On obtient $\binom{20}{5}=\frac{20\times19\times18\times17\times16}{120}=15\,504$. On peut vérifier par la relation de Pascal que $\binom{20}{5}=\binom{19}{4}+\binom{19}{5}=3\,876+11\,628=15\,504$.

**Étape 3 — Conclure.**
La valeur cherchée est 15504.

> **Conclusion.** La valeur cherchée est $\boxed{15504}$.`,
    r`**Étape 1 — Utiliser l'identité des carrés.**
Pour tout $n\ge0$, Vandermonde avec $r=s=n$ donne $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$. Ici $n=6$, donc la somme vaut $\binom{12}{6}$.

**Étape 2 — Calculer et comparer.**
On a $\binom{12}{6}=\frac{12\times11\times10\times9\times8\times7}{720}=924$, ce qui correspond à la proposition B. Directement, $1+36+225+400+225+36+1=924$. La proposition A vaut $462=\binom{11}{5}$, la proposition C vaut $792=\binom{12}{5}$ et la proposition D vaut $1716=\binom{13}{6}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $924$ ».`,
    r`**Étape 1 — Utiliser la symétrie.**
On a $\binom nk=\binom n{n-k}$. Donc $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\sum_{k=0}^{n}\binom n{n-k}\binom{2n}{k}$.

**Étape 2 — Appliquer Vandermonde.**
Cette somme est de la forme $\sum_{k=0}^{n}\binom n{n-k}\binom{2n}{k}$, avec $r=n$, $s=2n$ et $n$ comme ordre total. Vandermonde donne $\binom{n+2n}{n}=\binom{3n}{n}$. L'égalité proposée est donc vraie. Pour $n=1$, on vérifie $1\times1+1\times2=3=\binom31$.

**Étape 3 — Conclure.**
L'égalité est vérifiée, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'identité de Vandermonde pour $r=s=n$. B est vraie : en utilisant $\binom nk=\binom n{n-k}$, Vandermonde avec $r=n$ et $s=2n$ donne $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est la formule de Vandermonde. D est fausse : la bonne valeur est $\binom{2n}{n}$, pas $\binom{2n}{n+1}$. Pour $n=2$, on a $\sum_{k=0}^{2}\binom2k^2=1+4+1=6$ alors que $\binom43=4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$ », la proposition B : « $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$ » et la proposition C : « $\sum_{k=0}^{n}\binom rk\binom{s}{n-k}=\binom{r+s}{n}$ ».`,
    r`**Étape 1 — Appliquer Vandermonde.**
Pour $r=8$, $s=7$ et $n=4$, on a $\sum_{k=0}^{4}\binom8k\binom7{4-k}=\binom{15}{4}$.

**Étape 2 — Calculer et vérifier.**
On obtient $\binom{15}{4}=\frac{15\times14\times13\times12}{24}=1\,365$. Directement, les termes valent $35$, $280$, $588$, $392$ et $70$, dont la somme est $35+280+588+392+70=1\,365$.

**Étape 3 — Conclure.**
La valeur cherchée est 1365.

> **Conclusion.** La valeur cherchée est $\boxed{1365}$.`,
    r`**Étape 1 — Utiliser l'identité $k\binom rk=r\binom{r-1}{k-1}$.**
Pour $k\ge1$, on a $k\binom8k=8\binom7{k-1}$. En multipliant par $\binom6{4-k}$ et en sommant, on obtient $\sum_{k=0}^{4}k\binom8k\binom6{4-k}=8\sum_{k=1}^{4}\binom7{k-1}\binom6{4-k}$.

**Étape 2 — Appliquer Vandermonde.**
En posant $j=k-1$, la somme devient $8\sum_{j=0}^{3}\binom7j\binom6{3-j}=8\binom{13}{3}$. Or $\binom{13}{3}=286$, donc le résultat est $8\times286=2\,288$.

**Étape 3 — Conclure.**
La valeur cherchée est 2288.

> **Conclusion.** La valeur cherchée est $\boxed{2288}$.`,
    r`**Étape 1 — Isoler le facteur $r$.**
Pour $k\ge1$, on a $k\binom rk=r\binom{r-1}{k-1}$. Le terme $k=0$ est nul, donc $\sum_{k=0}^{n}k\binom rk\binom{s}{n-k}=r\sum_{k=1}^{n}\binom{r-1}{k-1}\binom{s}{n-k}$.

**Étape 2 — Appliquer Vandermonde.**
En posant $j=k-1$, on obtient $r\sum_{j=0}^{n-1}\binom{r-1}{j}\binom{s}{n-1-j}=r\binom{r+s-1}{n-1}$. Ce résultat correspond à la proposition C. La proposition A remplace $r$ par $n$, la proposition B utilise un mauvais ordre supérieur et la proposition D remplace $r$ par $s$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $r\binom{r+s-1}{n-1}$ ».`,
    r`**Étape 1 — Reconnaître un coefficient dans un produit.**
Considérons le coefficient de $x^n$ dans $(1+x)^n(1-x)^n$. D'une part, $(1+x)^n(1-x)^n=(1-x^2)^n$, dont le coefficient de $x^n$ est nul lorsque $n$ est impair, car seules les puissances paires de $x$ apparaissent.

**Étape 2 — Développer autrement.**
D'autre part, le coefficient de $x^n$ dans $(1+x)^n(1-x)^n$ vaut $\sum_{k=0}^{n}(-1)^k\binom nk\binom n{n-k}$. Or $\binom n{n-k}=\binom nk$, donc ce coefficient est $\sum_{k=0}^{n}(-1)^k\binom nk^2$. Pour $n$ impair, cette somme est donc nulle. Pour $n=5$, on vérifie $1-25+100-100+25-1=0$.

**Étape 3 — Conclure.**
L'égalité est vraie pour $n$ impair, la réponse est positive.

> **Conclusion.** La réponse est « oui » : lorsque $n$ est impair, on a $\sum_{k=0}^{n}(-1)^k\binom nk^2=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : en écrivant $k\binom rk=r\binom{r-1}{k-1}$, la somme devient $r\binom{r+s-1}{n-1}$ par Vandermonde. B est vraie : la symétrie $\binom nk=\binom n{n-k}$ et Vandermonde donnent $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le coefficient de $x^n$ dans $(1-x^2)^n$, nul lorsque $n$ est impair. D est fausse : le bon facteur est $r$ et non $n$. Par exemple, pour $r=1$, $s=2$ et $n=2$, le membre de gauche vaut $2$ alors que $n\binom{2}{1}=4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}k\binom rk\binom{s}{n-k}=r\binom{r+s-1}{n-1}$ », la proposition B : « $\sum_{k=0}^{n}\binom nk\binom{2n}{k}=\binom{3n}{n}$ » et la proposition C : « $\sum_{k=0}^{n}(-1)^k\binom nk^2=0$ lorsque $n$ est impair ».`,
    r`**Étape 1 — Reconnaître le coefficient d'un produit.**
La somme $\sum_{k=0}^{8}(-1)^k\binom8k^2$ est le coefficient de $x^8$ dans $(1+x)^8(1-x)^8$. En effet, le coefficient de $x^8$ dans ce produit vaut $\sum_{k=0}^{8}(-1)^k\binom8k\binom8{8-k}$, et $\binom8{8-k}=\binom8k$.

**Étape 2 — Calculer le coefficient.**
Or $(1+x)^8(1-x)^8=(1-x^2)^8$. Le coefficient de $x^8$ dans $(1-x^2)^8$ est obtenu pour le terme $(-x^2)^4$ : il vaut $\binom84\times(-1)^4=\binom84=70$. On peut vérifier directement que $1-64+784-3\,136+4\,900-3\,136+784-64+1=70$.

**Étape 3 — Conclure.**
La valeur cherchée est 70.

> **Conclusion.** La valeur cherchée est $\boxed{70}$.`,
  ],
  "tle-probabilites-p10-s6": [
    r`**Étape 1 — Utiliser l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$.**
Pour $n\ge1$ et $k\ge1$,
$$k\binom{n}{k}=n\binom{n-1}{k-1}.$$
En sommant pour $k$ allant de $1$ à $n$, le terme $k=0$ est nul :
$$\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}.$$

**Étape 2 — Reconnaître la somme des coefficients binomiaux.**
La formule du binôme donne $\sum_{j=0}^{n-1}\binom{n-1}{j}=(1+1)^{n-1}=2^{n-1}$. On obtient donc
$$\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le facteur $n$. La proposition B majore d'un facteur $2$ : elle donnerait $n2^n$. La proposition D correspond à la somme des $k(k-1)\binom{n}{k}$, qui fait intervenir $n(n-1)2^{n-2}$ et non $n2^{n-1}$.

> **Conclusion.** La bonne réponse est la proposition C : « $n2^{n-1}$ ».`,
    r`**Étape 1 — Appliquer la formule du cours.**
Pour $n\ge1$, on sait que
$$\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}.$$
Ici $n=6$, donc la somme cherchée vaut $6\times2^{6-1}=6\times2^5$.

**Étape 2 — Calculer la puissance de $2$.**
On a $2^5=32$, d'où
$$\sum_{k=0}^{6}k\binom{6}{k}=6\times32=192.$$

**Étape 3 — Vérifier sur un calcul direct.**
Le calcul direct donne $1\binom61+2\binom62+3\binom63+4\binom64+5\binom65+6\binom66=6+30+60+60+30+6=192$, ce qui confirme le résultat obtenu par l'identité.

> **Conclusion.** On obtient $\boxed{192}$.`,
    r`**Étape 1 — Transformer chaque terme.**
Pour $1\le k\le n$, la relation demandée donne
$$k\binom{n}{k}=n\binom{n-1}{k-1}.$$
Le terme correspondant à $k=0$ est nul, donc
$$\sum_{k=0}^{n}k\binom{n}{k}=n\sum_{k=1}^{n}\binom{n-1}{k-1}.$$

**Étape 2 — Somme des coefficients binomiaux.**
En posant $j=k-1$, on obtient
$$\sum_{k=1}^{n}\binom{n-1}{k-1}=\sum_{j=0}^{n-1}\binom{n-1}{j}=(1+1)^{n-1}=2^{n-1}.$$
Ainsi $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$.

**Étape 3 — Conclure.**
La démonstration proposée est exacte : elle utilise la relation de Pascal généralisée $k\binom{n}{k}=n\binom{n-1}{k-1}$, puis la formule du binôme au rang $n-1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule des $k(k-1)\binom{n}{k}$.**
Pour $n\ge2$, on a
$$k(k-1)\binom{n}{k}=n(n-1)\binom{n-2}{k-2}.$$
Les termes $k=0$ et $k=1$ sont nuls, donc
$$\sum_{k=0}^{n}k(k-1)\binom{n}{k}=n(n-1)\sum_{k=2}^{n}\binom{n-2}{k-2}.$$

**Étape 2 — Calculer la somme restante.**
En posant $j=k-2$, on trouve
$$\sum_{k=2}^{n}\binom{n-2}{k-2}=\sum_{j=0}^{n-2}\binom{n-2}{j}=2^{n-2}.$$
Ainsi la somme vaut $n(n-1)2^{n-2}$.

**Étape 3 — Application à $n=5$.**
Pour $n=5$, on obtient
$$\sum_{k=0}^{5}k(k-1)\binom{5}{k}=5\times4\times2^{3}=20\times8=160.$$

> **Conclusion.** On obtient $\boxed{160}$.`,
    r`**Étape 1 — Établir la formule générale.**
Pour $k\ge2$, on écrit
$$k(k-1)\binom{n}{k}=n(n-1)\binom{n-2}{k-2}.$$
Comme les termes $k=0$ et $k=1$ sont nuls,
$$\sum_{k=0}^{n}k(k-1)\binom{n}{k}=n(n-1)\sum_{k=2}^{n}\binom{n-2}{k-2}.$$

**Étape 2 — Sommer les coefficients binomiaux.**
Le changement d'indice $j=k-2$ donne
$$\sum_{k=2}^{n}\binom{n-2}{k-2}=\sum_{j=0}^{n-2}\binom{n-2}{j}=2^{n-2}.$$
La somme cherchée vaut donc $n(n-1)2^{n-2}$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est deux fois trop grande. La proposition C utilise $n^2$ au lieu de $n(n-1)$. La proposition D donne l'expression de la somme des $k^2\binom{n}{k}$, obtenue en ajoutant $n2^{n-1}$ à $n(n-1)2^{n-2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $n(n-1)2^{n-2}$ ».`,
    r`**Étape 1 — Décomposer $k^2$.**
On écrit $k^2=k(k-1)+k$, donc
$$\sum_{k=0}^{n}k^2\binom{n}{k}=\sum_{k=0}^{n}k(k-1)\binom{n}{k}+\sum_{k=0}^{n}k\binom{n}{k}.$$
Or $\sum_{k=0}^{n}k(k-1)\binom{n}{k}=n(n-1)2^{n-2}$ et $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$.

**Étape 2 — Factoriser par $n2^{n-2}$.**
On a $n2^{n-1}=2n2^{n-2}$, d'où
$$\sum_{k=0}^{n}k^2\binom{n}{k}=n(n-1)2^{n-2}+2n2^{n-2}=n(n+1)2^{n-2}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est la somme des $k(k-1)\binom{n}{k}$ seulement. La proposition C, $n^2 2^{n-2}$, oublie d'ajouter le terme $n2^{n-1}$ et ne correspond pas au calcul. La proposition D est deux fois trop grande.

> **Conclusion.** La bonne réponse est la proposition B : « $n(n+1)2^{n-2}$ ».`,
    r`**Étape 1 — Appliquer la formule établie.**
Pour $n\ge2$,
$$\sum_{k=0}^{n}k^2\binom{n}{k}=n(n+1)2^{n-2}.$$
Avec $n=4$, on obtient $4\times5\times2^{4-2}=4\times5\times2^2$.

**Étape 2 — Calculer.**
On a $2^2=4$, donc
$$\sum_{k=0}^{4}k^2\binom{4}{k}=4\times5\times4=80.$$

**Étape 3 — Vérifier directement.**
Le calcul terme à terme donne $0+1\binom41+4\binom42+9\binom43+16\binom44=4+24+36+16=80$, ce qui confirme le résultat.

> **Conclusion.** On obtient $\boxed{80}$.`,
    r`**Étape 1 — Utiliser la décomposition de $k^2$.**
Pour tout entier $k$, on a $k^2=k(k-1)+k$. En multipliant par $\binom{n}{k}$ et en sommant de $0$ à $n$, on obtient
$$\sum_{k=0}^{n}k^2\binom{n}{k}=\sum_{k=0}^{n}k(k-1)\binom{n}{k}+\sum_{k=0}^{n}k\binom{n}{k}.$$

**Étape 2 — Interpréter les deux sommes.**
La première somme vaut $n(n-1)2^{n-2}$ et la seconde vaut $n2^{n-1}$. Leur somme donne $n(n+1)2^{n-2}$, ce qui est bien l'identité du cours.

**Étape 3 — Conclure.**
L'égalité écrite dans l'énoncé est exactement la décomposition de $k^2$ en $k(k-1)+k$, sommée avec les coefficients binomiaux. Elle est vraie pour tout $n\ge2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'identité du cours.**
Pour $n\ge2$,
$$\sum_{k=0}^{n}k(k-1)\binom{n}{k}=n(n-1)2^{n-2}.$$
Ici $n=10$, donc la somme vaut $10\times9\times2^{10-2}=90\times2^8$.

**Étape 2 — Calculer $2^8$.**
On a $2^8=256$, d'où
$$90\times256=23040.$$

**Étape 3 — Contrôler l'ordre de grandeur.**
La somme totale des coefficients vaut $2^{10}=1024$, et les termes sont pondérés par $k(k-1)$ dont la moyenne sous la loi binomiale $\mathcal B(10\,;\,1/2)$ vaut $n(n-1)/4=22{,}5$ ; on retrouve $22{,}5\times1024=23040$.

> **Conclusion.** On obtient $\boxed{23040}$.`,
    r`**Étape 1 — Calculer la somme des coefficients.**
Pour $n=4$, $\sum_{k=0}^{4}\binom{4}{k}=2^4=16$ : la proposition A est vraie.

**Étape 2 — Utiliser les identités en $k$ et $k(k-1)$.**
On a $\sum_{k=0}^{4}k\binom{4}{k}=4\times2^3=32$ : la proposition B est vraie. De même,
$$\sum_{k=0}^{4}k(k-1)\binom{4}{k}=4\times3\times2^2=48,$$
donc la proposition D est vraie.

**Étape 3 — Écarter la proposition C.**
La somme des $k^2\binom{4}{k}$ vaut $4\times5\times2^2=80$, et non $64$. On peut aussi la retrouver par $48+32=80$. La proposition C est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{4}\binom{4}{k}=16$ », la proposition B : « $\sum_{k=0}^{4}k\binom{4}{k}=32$ » et la proposition D : « $\sum_{k=0}^{4}k(k-1)\binom{4}{k}=48$ ».`,
    r`**Étape 1 — Transformer $k\binom{n}{k}$.**
Pour $1\le k\le n$, on a $k\binom{n}{k}=n\binom{n-1}{k-1}$. En multipliant par $\binom{n}{k}$ et en sommant,
$$\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\sum_{k=1}^{n}\binom{n-1}{k-1}\binom{n}{k}.$$

**Étape 2 — Appliquer la formule de Vandermonde.**
On réécrit $\binom{n}{k}=\binom{n}{n-k}$ et on pose $i=k-1$. Alors $\binom{n-1}{k-1}\binom{n}{n-k}$ fait intervenir les deux indices $i$ et $n-1-i$ dans des ensembles de tailles $n-1$ et $n$, dont la somme des tailles vaut $2n-1$. La formule de Vandermonde donne
$$\sum_{k=1}^{n}\binom{n-1}{k-1}\binom{n}{n-k}=\binom{2n-1}{n-1}.$$
Ainsi la somme cherchée vaut $n\binom{2n-1}{n-1}$ : c'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B utilise $\binom{2n}{n}$ au lieu de $\binom{2n-1}{n-1}$. La proposition C oublie le facteur $n$. La proposition D double le résultat. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\binom{2n-1}{n-1}$ ».`,
    r`**Étape 1 — Appliquer l'identité fine.**
Pour $n\ge1$, l'identité du cours donne
$$\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\binom{2n-1}{n-1}.$$
Avec $n=5$, on obtient $5\binom{9}{4}$.

**Étape 2 — Calculer le coefficient binômial.**
On a
$$\binom{9}{4}=\frac{9\times8\times7\times6}{4\times3\times2\times1}=126.$$
Donc la somme vaut $5\times126=630$.

**Étape 3 — Vérifier directement.**
Le calcul terme à terme donne $1\times25+2\times100+3\times100+4\times25+5\times1=25+200+300+100+5=630$, ce qui confirme le résultat.

> **Conclusion.** On obtient $\boxed{630}$.`,
    r`**Étape 1 — Calculer les termes de la somme.**
Pour $n=2$, la somme s'écrit
$$\sum_{k=0}^{2}k\binom{2}{k}^{2}=0\times1^2+1\times2^2+2\times1^2=0+4+2=6.$$

**Étape 2 — Vérifier avec l'identité générale.**
L'identité $\sum_{k=0}^{n}k\binom{n}{k}^{2}=n\binom{2n-1}{n-1}$ donne pour $n=2$ :
$$2\binom{3}{1}=2\times3=6.$$
Les deux calculs concordent.

**Étape 3 — Conclure.**
L'égalité $\sum_{k=0}^{2}k\binom{2}{k}^{2}=6$ est donc exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer la somme en fonction de $n$.**
On utilise $k(n-k)=nk-k^2$. Pour $n\ge1$,
$$\sum_{k=0}^{n}k(n-k)\binom{n}{k}=n\sum_{k=0}^{n}k\binom{n}{k}-\sum_{k=0}^{n}k^2\binom{n}{k}.$$
Or les deux sommes du membre de droite valent respectivement $n2^{n-1}$ et $n(n+1)2^{n-2}$.

**Étape 2 — Simplifier.**
On obtient
$$n^2 2^{n-1}-n(n+1)2^{n-2}=2n^2 2^{n-2}-n(n+1)2^{n-2}=n(n-1)2^{n-2}.$$
Pour $n=5$, cela donne $5\times4\times2^3=20\times8=160$.

**Étape 3 — Vérifier directement.**
Les termes non nuls sont $k=1$ à $4$ : $1\times4\times5+2\times3\times10+3\times2\times10+4\times1\times5=20+60+60+20=160$.

> **Conclusion.** On obtient $\boxed{160}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $n=3$, la somme vaut $\sum_{k=0}^{3}k\binom{3}{k}^{2}=1\times9+2\times9+3\times1=9+18+3=30$, et non $15$. La proposition A est fausse.

**Étape 2 — Tester la proposition B.**
Pour $n=3$, $\sum_{k=0}^{3}k^2\binom{3}{k}=3\times4\times2^{3-2}=3\times4\times2=24$, et non $48$. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
On a $\sum_{k=0}^{3}k\binom{3}{k}=3\times2^{2}=12$ : la proposition C est vraie. De plus,
$$\sum_{k=0}^{3}k(k-1)\binom{3}{k}=3\times2\times2^{3-2}=3\times2\times2=12 :$$
la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $\sum_{k=0}^{3}k\binom{3}{k}=12$ » et la proposition D : « $\sum_{k=0}^{3}k(k-1)\binom{3}{k}=12$ ».`,
    r`**Étape 1 — Développer le carré.**
On développe
$$(2k-n)^2=4k^2-4nk+n^2.$$
En multipliant par $\binom{n}{k}$ et en sommant de $0$ à $n$, on obtient
$$\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}=4\sum_{k=0}^{n}k^2\binom{n}{k}-4n\sum_{k=0}^{n}k\binom{n}{k}+n^2\sum_{k=0}^{n}\binom{n}{k}.$$

**Étape 2 — Remplacer par les identités connues.**
On sait que $\sum k^2\binom{n}{k}=n(n+1)2^{n-2}$, $\sum k\binom{n}{k}=n2^{n-1}$ et $\sum\binom{n}{k}=2^n$. Donc la somme vaut
$$4n(n+1)2^{n-2}-4n^2 2^{n-1}+n^2 2^n.$$

**Étape 3 — Simplifier.**
En mettant $n2^{n-2}$ en facteur :
$$n2^{n-2}\bigl(4(n+1)-8n+4n\bigr)=n2^{n-2}\times4=n2^n.$$
C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n2^{n}$ ».`,
    r`**Étape 1 — Utiliser l'identité générale.**
Pour $n\ge1$,
$$\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}=n2^n.$$
Avec $n=6$, la somme cherchée vaut $6\times2^6$.

**Étape 2 — Calculer.**
On a $2^6=64$, donc
$$\sum_{k=0}^{6}(2k-6)^2\binom{6}{k}=6\times64=384.$$

**Étape 3 — Vérifier par symétrie.**
Les termes sont symétriques : pour $k$ et $6-k$, $(2k-6)^2$ est le même. Le calcul direct donne $2\bigl(36\binom60+16\binom61+4\binom62\bigr)=2(36+96+60)=384$, ce qui confirme le résultat.

> **Conclusion.** On obtient $\boxed{384}$.`,
    r`**Étape 1 — Développer $(2k-n)^2$.**
On a $(2k-n)^2=4k^2-4nk+n^2$. En sommant contre $\binom{n}{k}$,
$$\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}=4\sum_{k=0}^{n}k^2\binom{n}{k}-4n\sum_{k=0}^{n}k\binom{n}{k}+n^2\sum_{k=0}^{n}\binom{n}{k}.$$

**Étape 2 — Utiliser les sommes connues.**
On remplace par $n(n+1)2^{n-2}$, $n2^{n-1}$ et $2^n$ :
$$4n(n+1)2^{n-2}-4n^2 2^{n-1}+n^2 2^n.$$
En factorisant par $n2^{n-2}$, cela devient $n2^{n-2}(4n+4-8n+4n)=n2^{n-2}\times4=n2^n$.

**Étape 3 — Conclure.**
L'égalité $\sum_{k=0}^{n}(2k-n)^2\binom{n}{k}=n2^n$ est donc vraie pour tout $n\ge1$. C'est une réécriture de l'identité des $k^2\binom{n}{k}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser les deux facteurs binomiaux.**
Pour $1\le k\le n-1$, on a
$$k\binom{n}{k}=n\binom{n-1}{k-1},\qquad (n-k)\binom{n}{k}=n\binom{n-1}{k}.$$
En multipliant par $\binom{n}{k}$,
$$k(n-k)\binom{n}{k}^{2}=n^2\binom{n-1}{k-1}\binom{n-1}{k}.$$

**Étape 2 — Sommer par Vandermonde.**
Les termes $k=0$ et $k=n$ sont nuls, donc
$$\sum_{k=0}^{n}k(n-k)\binom{n}{k}^{2}=n^2\sum_{k=1}^{n-1}\binom{n-1}{k-1}\binom{n-1}{k}.$$
En réécrivant $\binom{n-1}{k}=\binom{n-1}{n-1-k}$, la formule de Vandermonde donne
$$\sum_{k=1}^{n-1}\binom{n-1}{k-1}\binom{n-1}{n-1-k}=\binom{2n-2}{n-2}.$$
Ainsi la somme vaut $n^2\binom{2n-2}{n-2}$.

**Étape 3 — Application à $n=4$.**
On obtient $4^2\binom{6}{2}=16\times15=240$.

> **Conclusion.** On obtient $\boxed{240}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On a
$$\sum_{k=0}^{5}(k+1)\binom{5}{k}=\sum_{k=0}^{5}k\binom{5}{k}+\sum_{k=0}^{5}\binom{5}{k}=5\times2^4+2^5=80+32=112.$$
La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $n=5$, $\sum_{k=0}^{5}k^2\binom{5}{k}=5\times6\times2^3=240$, et non $480$ : la proposition B est fausse. En revanche, l'identité des écarts au centre donne
$$\sum_{k=0}^{5}(2k-5)^2\binom{5}{k}=5\times2^5=160 :$$
la proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
L'identité fine donne
$$\sum_{k=0}^{5}k\binom{5}{k}^{2}=5\binom{9}{4}=5\times126=630.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{5}(k+1)\binom{5}{k}=112$ », la proposition C : « $\sum_{k=0}^{5}(2k-5)^2\binom{5}{k}=160$ » et la proposition D : « $\sum_{k=0}^{5}k\binom{5}{k}^{2}=630$ ».`,
  ],
  "tle-probabilites-p10-s7": [
    r`**Étape 1 — Traduire le choix en une partie.**
Dans chacun des $n$ facteurs $(a+b)$, on choisit soit $a$, soit $b$. Pour obtenir le terme $a^k b^{n-k}$, il faut choisir $a$ dans exactement $k$ facteurs. L'ensemble $I$ des facteurs où l'on choisit $a$ est donc une partie de $\{1,\dots,n\}$ de cardinal $k$.

**Étape 2 — Compter les parties de cardinal $k$.**
Le nombre de parties de cardinal $k$ dans un ensemble à $n$ éléments est $\binom{n}{k}$. Chaque partie $I$ donne une et une seule contribution $a^k b^{n-k}$, donc le terme $a^k b^{n-k}$ apparaît $\binom{n}{k}$ fois.

**Étape 3 — Écarter les autres propositions.**
La proposition B, $n^k$, compte des listes ordonnées avec répétition. La proposition C, $k!$, compte les permutations de $k$ objets. La proposition D, $2^k$, compte les parties d'un ensemble à $k$ éléments et ne fait pas intervenir $n$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{n}{k}$ ».`,
    r`**Étape 1 — Compter les choix possibles.**
Dans le produit $(a+b)^7$, il y a $7$ facteurs et, dans chacun, deux choix : prendre $a$ ou prendre $b$. Une contribution est déterminée par la partie $I\subset\{1,\dots,7\}$ des facteurs où l'on prend $a$.

**Étape 2 — Dénombrer les parties.**
Il y a autant de contributions que de parties de $\{1,\dots,7\}$, c'est-à-dire $2^7$. Le nombre de contributions est donc
$$2^7=128.$$

**Étape 3 — Contrôler avec la formule du binôme.**
La formule donne $(a+b)^7=\sum_{k=0}^{7}\binom{7}{k}a^k b^{7-k}$, soit $8$ termes regroupés, mais le nombre de contributions avant regroupement est bien $\sum_{k=0}^{7}\binom{7}{k}=2^7=128$.

> **Conclusion.** On obtient $\boxed{128}$.`,
    r`**Étape 1 — Associer le coefficient à un comptage.**
Dans le développement de $(a+b)^n$, chaque contribution correspond à une partie $I\subset\{1,\dots,n\}$ : on prend $a$ dans les facteurs de $I$ et $b$ dans les autres. Si $|I|=k$, la contribution est $a^k b^{n-k}$.

**Étape 2 — Compter les parties de cardinal $k$.**
Le nombre de parties $I$ de cardinal $k$ est $\binom{n}{k}$. En regroupant les contributions égales, le coefficient de $a^k b^{n-k}$ est donc exactement $\binom{n}{k}$.

**Étape 3 — Conclure.**
L'affirmation correspond à la formule $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$ obtenue par comptage. Elle est vraie pour tout $n\ge1$ et tout entier $k$ compris entre $0$ et $n$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le terme dans la formule.**
Dans $(a+b)^8=\sum_{k=0}^{8}\binom{8}{k}a^k b^{8-k}$, le terme $a^3b^5$ correspond à $k=3$ et $8-k=5$. Son coefficient est donc $\binom{8}{3}$.

**Étape 2 — Calculer le coefficient binôme.**
On développe
$$\binom{8}{3}=\frac{8\times7\times6}{3\times2\times1}=56.$$

**Étape 3 — Interpréter le résultat.**
Il faut choisir les $3$ facteurs parmi $8$ où l'on prend $a$, les $5$ autres fournissant $b$. Il y a bien $\binom{8}{3}=56$ façons de le faire, donc $56$ contributions égales à $a^3b^5$.

> **Conclusion.** On obtient $\boxed{56}$.`,
    r`**Étape 1 — Décrire le développement.**
On écrit $(a+b)^n$ comme le produit de $n$ facteurs $(a+b)$. En développant, on choisit $a$ ou $b$ dans chaque facteur. Les facteurs étant distingués par leur position, le choix des $k$ facteurs où l'on prend $a$ revient à choisir une partie de $\{1,\dots,n\}$ de cardinal $k$.

**Étape 2 — Justifier l'absence d'ordre.**
Deux choix des mêmes $k$ facteurs, effectués dans un ordre différent, donnent la même contribution $a^k b^{n-k}$ : l'ordre de sélection n'intervient pas. Il s'agit donc bien d'une partie, et non d'une liste ordonnée ou d'un arrangement.

**Étape 3 — Écarter les autres propositions.**
La proposition A compte des arrangements, sensibles à l'ordre. La proposition B décrit aussi des listes ordonnées. La proposition D concerne une permutation de tous les facteurs, sans lien avec le choix de $k$ facteurs. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « à une partie de $\{1,\dots,n\}$ de cardinal $k$ ».`,
    r`**Étape 1 — Spécialiser $a$ et $b$.**
La formule obtenue par comptage est
$$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}.$$
En posant $a=1$ et $b=1$, le membre de gauche vaut $(1+1)^n=2^n$ et le terme d'indice $k$ du membre de droite vaut $\binom{n}{k}$.

**Étape 2 — Conclure l'égalité.**
On obtient donc $\sum_{k=0}^{n}\binom{n}{k}=2^n$, ce qui est la proposition B. Cette égalité exprime que le nombre total de parties d'un ensemble à $n$ éléments vaut $2^n$.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $n!$, compte les permutations des $n$ éléments. La proposition C, $2^{n-1}$, est la moitié du résultat et ne correspond qu'à la somme des coefficients de rang pair pour $n\ge1$. La proposition D, $n^2$, n'a pas de lien avec la somme des coefficients binomiaux.

> **Conclusion.** La bonne réponse est la proposition B : « $2^n$ ».`,
    r`**Étape 1 — Utiliser la spécialisation $a=b=1$.**
Pour $n=6$, la formule du binôme donne
$$(1+1)^6=\sum_{k=0}^{6}\binom{6}{k}1^k 1^{6-k}=\sum_{k=0}^{6}\binom{6}{k}.$$

**Étape 2 — Calculer.**
On a $(1+1)^6=2^6=64$. Donc
$$\sum_{k=0}^{6}\binom{6}{k}=64.$$

**Étape 3 — Vérifier avec les coefficients.**
Les coefficients de la ligne $6$ du triangle de Pascal sont $1,6,15,20,15,6,1$ ; leur somme vaut $64$, ce qui confirme le résultat.

> **Conclusion.** On obtient $\boxed{64}$.`,
    r`**Étape 1 — Remplacer $a$ et $b$ par $1$.**
Dans l'identité $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, valable pour tout réel $a$, $b$ et tout entier $n\ge1$, on pose $a=b=1$.

**Étape 2 — Calculer les deux membres.**
Le membre de gauche vaut $(1+1)^n=2^n$. Dans le membre de droite, $1^k 1^{n-k}=1$ pour tout $k$, donc chaque terme vaut $\binom{n}{k}$. On obtient bien
$$\sum_{k=0}^{n}\binom{n}{k}=2^n.$$

**Étape 3 — Conclure.**
L'égalité proposée est exactement celle que l'on vient d'établir par spécialisation de la formule du binôme. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer la puissance de $x$.**
Dans $(2+x)^7=\sum_{k=0}^{7}\binom{7}{k}2^k x^{7-k}$, le terme en $x^4$ correspond à $7-k=4$, donc à $k=3$. Son coefficient est $\binom{7}{3}2^3$.

**Étape 2 — Calculer le coefficient.**
On a $\binom{7}{3}=35$ et $2^3=8$, d'où
$$\binom{7}{3}2^3=35\times8=280.$$

**Étape 3 — Interpréter le calcul.**
Il faut choisir les $4$ facteurs fournissant $x$ parmi les $7$ facteurs, puis prendre $2$ dans les $3$ facteurs restants : le coefficient vaut $\binom{7}{4}2^3=\binom{7}{3}2^3=280$.

> **Conclusion.** On obtient $\boxed{280}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $n=5$, la somme de tous les coefficients binomiaux vaut $2^5=32$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B et vérifier la proposition C.**
La proposition B affirme $\sum_{k=0}^{5}\binom{5}{k}=2^6=64$, ce qui est faux puisque la somme vaut $32$. Pour la proposition C, on calcule séparément $\binom{5}{2}=10$ et $\binom{5}{3}=10$, donc leur somme vaut $20$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $n=4$, la somme des coefficients binomiaux vaut $2^4=16$, et non $8$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{5}\binom{5}{k}=32$ » et la proposition C : « $\binom{5}{2}+\binom{5}{3}=20$ ».`,
    r`**Étape 1 — Définir la contribution associée à $I$.**
On développe le produit de $n$ facteurs $(a+b)$. Pour chaque indice $i$ de $1$ à $n$, on choisit $a$ si $i\in I$, et $b$ sinon. La contribution correspondante est le produit des $n$ choix effectués.

**Étape 2 — Expliciter le produit.**
Les facteurs de $I$ fournissent $a$, et il y en a $|I|$ ; les facteurs qui ne sont pas dans $I$ fournissent $b$, et il y en a $n-|I|$. La contribution vaut donc $a^{|I|}b^{n-|I|}$.

**Étape 3 — Écarter les autres propositions.**
La proposition A échange les rôles de $a$ et de $b$ dans les exposants. La proposition B, $(ab)^{|I|}$, omet le fait que les facteurs hors de $I$ donnent $b$. La proposition C est une somme et non un produit. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $a^{|I|}b^{n-|I|}$ ».`,
    r`**Étape 1 — Identifier la forme du terme.**
Dans $(1+x)^{10}=\sum_{k=0}^{10}\binom{10}{k}1^{10-k}x^k$, le terme contenant $x^5$ correspond à $k=5$. Son coefficient est $\binom{10}{5}$.

**Étape 2 — Calculer.**
On développe
$$\binom{10}{5}=\frac{10\times9\times8\times7\times6}{5\times4\times3\times2\times1}=252.$$

**Étape 3 — Vérifier par un autre calcul.**
En simplifiant directement, $\binom{10}{5}=\frac{10\times9\times8\times7\times6}{120}=252$. Le coefficient de $x^5$ est donc bien $252$.

> **Conclusion.** On obtient $\boxed{252}$.`,
    r`**Étape 1 — Repérer le terme $a^n$.**
Dans la formule $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, le terme $a^n$ correspond à $k=n$, donc au terme $\binom{n}{n}a^n b^0$.

**Étape 2 — Calculer le coefficient.**
On a $b^0=1$ et $\binom{n}{n}=1$. Le terme $a^n$ s'écrit donc $1\times a^n\times1=a^n$, de coefficient $1$.

**Étape 3 — Interpréter.**
Pour obtenir $a^n$, il faut choisir $a$ dans les $n$ facteurs, ce qui ne laisse qu'une seule possibilité. Le coefficient $1$ est cohérent avec ce comptage.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la formule du binôme.**
La formule du binôme s'écrit
$$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}.$$
En choisissant $a=2$ et $b=1$, le terme d'indice $k$ devient $\binom{n}{k}2^k$, donc $\sum_{k=0}^{n}\binom{n}{k}2^k=(2+1)^n=3^n$.

**Étape 2 — Appliquer à $n=8$.**
Pour $n=8$, la somme demandée vaut
$$\sum_{k=0}^{8}\binom{8}{k}2^k=(2+1)^8=3^8.$$

**Étape 3 — Calculer la puissance.**
On a $3^2=9$, $3^4=81$ et $3^8=81^2$. Or $81^2=6561$, donc la somme vaut $6561$.

> **Conclusion.** On obtient $\boxed{6561}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans $(a+b)^4$, le coefficient de $a^2b^2$ est $\binom{4}{2}$, qui vaut $\frac{4\times3}{2}=6$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B et écarter la proposition C.**
La somme des coefficients de $(a+b)^4$ s'obtient en posant $a=b=1$, ce qui donne $2^4=16$. La proposition B est vraie. Le terme $a^4$ correspond à $k=4$ et a pour coefficient $\binom{4}{4}=1$, et non $4$ : la proposition C est fausse.

**Étape 3 — Écarter la proposition D.**
Le coefficient de $a^3b$ est $\binom{4}{3}=4$, et non $3$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient de $a^2b^2$ dans $(a+b)^4$ vaut $6$. » et la proposition B : « La somme des coefficients de $(a+b)^4$ vaut $16$. ».`,
    r`**Étape 1 — Spécialiser $a$ et $b$ avec un signe.**
Dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on pose $a=-1$ et $b=1$. Le membre de gauche vaut alors $(-1+1)^n=0^n=0$ car $n\ge1$.

**Étape 2 — Expliciter le membre de droite.**
Le terme d'indice $k$ vaut $\binom{n}{k}(-1)^k 1^{n-k}=(-1)^k\binom{n}{k}$. On obtient donc
$$\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0.$$

**Étape 3 — Écarter les autres propositions.**
La proposition A, $2^n$, est la somme sans signe alterné. La proposition B, $2^{n-1}$, est la somme des coefficients de rang pair. La proposition D, $(-1)^n$, ne coïncide avec la somme que dans des cas particuliers. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Écrire le développement.**
On pose $a=2x$ et $b=-1$ dans la formule du binôme :
$$(2x-1)^5=\sum_{k=0}^{5}\binom{5}{k}(2x)^k(-1)^{5-k}.$$
Le terme de degré $3$ correspond à $k=3$.

**Étape 2 — Calculer le coefficient de $x^3$.**
Pour $k=3$, le terme vaut $\binom{5}{3}(2x)^3(-1)^2=10\times8x^3\times1=80x^3$. Le coefficient de $x^3$ est donc $80$.

**Étape 3 — Contrôler le signe.**
L'exposant de $-1$ est $5-3=2$, qui est pair, donc le coefficient est positif. On a bien $\binom{5}{3}2^3=10\times8=80$.

> **Conclusion.** On obtient $\boxed{80}$.`,
    r`**Étape 1 — Séparer les rangs pairs et impairs.**
Posons $S_0=\sum_{k\text{ pair}}\binom{n}{k}$ et $S_1=\sum_{k\text{ impair}}\binom{n}{k}$. En posant $a=b=1$ dans la formule du binôme, on obtient $S_0+S_1=2^n$.

**Étape 2 — Utiliser la somme alternée.**
En posant $a=-1$ et $b=1$, on obtient $S_0-S_1=(1-1)^n=0$ pour $n\ge1$. Ainsi $S_0=S_1$.

**Étape 3 — Résoudre.**
En remplaçant $S_1$ par $S_0$ dans $S_0+S_1=2^n$, on trouve $2S_0=2^n$, donc $S_0=2^{n-1}$. La somme des coefficients binomiaux de rang pair vaut bien $2^{n-1}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Développer le binôme à deux termes.**
On écrit $(x^2+x^{-1})^6=\sum_{k=0}^{6}\binom{6}{k}(x^2)^k(x^{-1})^{6-k}$. Le terme d'indice $k$ vaut
$$\binom{6}{k}x^{2k}x^{-(6-k)}=\binom{6}{k}x^{3k-6}.$$

**Étape 2 — Déterminer l'indice donnant $x^3$.**
On résout $3k-6=3$, soit $3k=9$, d'où $k=3$. La contribution correspondante est $\binom{6}{3}x^3$.

**Étape 3 — Calculer le coefficient.**
On a $\binom{6}{3}=\frac{6\times5\times4}{3\times2\times1}=20$. Le coefficient de $x^3$ dans le développement est donc $20$.

> **Conclusion.** On obtient $\boxed{20}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
En posant $a=2$ et $b=1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$, on obtient $\sum_{k=0}^{n}\binom{n}{k}2^k=(2+1)^n=3^n$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
En posant $a=-1$ et $b=1$, on obtient $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(-1+1)^n=0$ pour $n\ge1$ : la proposition B est vraie. En posant $a=b=1$, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$, et non $2^{n-1}$ : la proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
En posant $a=-2$ et $b=1$, on obtient
$$\sum_{k=0}^{n}\binom{n}{k}(-2)^k 1^{n-k}=(-2+1)^n=(-1)^n.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_{k=0}^{n}\binom{n}{k}2^k=3^n$ », la proposition B : « $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$ » et la proposition D : « $\sum_{k=0}^{n}\binom{n}{k}(-2)^k=(-1)^n$ ».`,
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
  "tle-probabilites-p11-s0": [
    r`**Étape 1 — Reconnaître des parties disjointes.** L'hypothèse $A\cap B=\varnothing$ permet d'appliquer le principe additif : $\operatorname{Card}(A\cup B)=\operatorname{Card}(A)+\operatorname{Card}(B)$.

**Étape 2 — Effectuer l'addition.** On obtient $\operatorname{Card}(A\cup B)=12+7=19$.

**Étape 3 — Vérifier le raisonnement.** Les éléments de $A$ et ceux de $B$ sont tous distincts puisque les parties sont disjointes ; les compter séparément puis additionner ne crée aucun doublon.

> **Conclusion.** La valeur cherchée est $\boxed{19}$.`,
    r`**Étape 1 — Identifier le principe utilisé.** L'expérience se déroule en $3$ étapes successives, avec respectivement $2$, $4$ et $3$ possibilités. Le principe multiplicatif donne le nombre total d'issues en multipliant ces nombres.

**Étape 2 — Calculer le produit.** On a $2\times 4\times 3=8\times 3=24$ issues possibles.

**Étape 3 — Écarter les distracteurs.** La somme $2+4+3=9$ ne convient pas : elle correspondrait à un choix unique parmi des catégories, pas à une expérience en étapes. Les valeurs $12$ et $48$ ne correspondent à aucun produit correct des trois nombres donnés.

> **Conclusion.** La bonne réponse est la proposition C : « $24$ ».`,
    r`**Étape 1 — Relier les $k$-listes au principe multiplicatif.** Une $k$-liste d'un ensemble à $n$ éléments est une suite ordonnée de $k$ éléments, chacun choisi parmi les $n$ éléments, avec répétitions autorisées.

**Étape 2 — Compter position par position.** Pour chacune des $k$ positions, il y a $n$ choix possibles, indépendamment des autres. Le principe multiplicatif donne donc $n\times n\times\cdots\times n=n^k$ listes.

**Étape 3 — Conclure.** La formule $n^k$ est exactement celle du cours pour les $k$-listes. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : le nombre de $k$-listes d'un ensemble à $n$ éléments est $n^k$.`,
    r`**Étape 1 — Valider A.** Un arrangement de $k$ éléments parmi $n$ est un choix ordonné sans répétition : il y a $n$ choix pour le premier, $n-1$ pour le second, jusqu'à $n-k+1$. D'où $A_n^k=\frac{n!}{(n-k)!}$ : A est vraie.

**Étape 2 — Valider B et C.** Une combinaison est un sous-ensemble non ordonné : chaque combinaison donne $k!$ arrangements, donc $\binom nk=\frac{A_n^k}{k!}$ : B est vraie. Par convention, $0!=1$ : C est vraie.

**Étape 3 — Réfuter D.** La relation correcte est $A_n^k=k!\binom nk$, et non $A_n^k=\frac{\binom nk}{k!}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_n^k=\dfrac{n!}{(n-k)!}$ », la proposition B : « $\binom nk=\dfrac{A_n^k}{k!}$ » et la proposition C : « $0!=1$ ».`,
    r`**Étape 1 — Identifier une permutation.** Ranger $5$ livres distincts sur une étagère revient à les ordonner tous les cinq : c'est une permutation de $5$ objets, dont le nombre est $5!$.

**Étape 2 — Calculer la factorielle.** On développe $5!=5\times 4\times 3\times 2\times 1=20\times 6=120$.

**Étape 3 — Vérifier.** On peut aussi écrire $5!=5\times 4!$, avec $4!=24$, et $5\times 24=120$. Le nombre de rangements est bien $120$.

> **Conclusion.** La valeur cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Modéliser le choix.** On choisit successivement le président parmi $8$ candidats, le secrétaire parmi les $7$ restants, puis le trésorier parmi les $6$ restants. L'ordre compte et il n'y a pas de répétition : c'est un arrangement de $3$ éléments parmi $8$.

**Étape 2 — Calculer $A_8^3$.** On a $A_8^3=8\times 7\times 6=56\times 6=336$.

**Étape 3 — Vérifier par la formule.** On retrouve $A_8^3=\frac{8!}{(8-3)!}=\frac{40320}{120}=336$. Le nombre de choix est donc $336$.

> **Conclusion.** La valeur cherchée est $\boxed{336}$.`,
    r`**Étape 1 — Reconnaître une combinaison.** Une poignée de main fait intervenir deux personnes sans ordre : l'ensemble des deux personnes suffit. Le nombre de poignées de main est donc $\binom 62$, et non $A_6^2$.

**Étape 2 — Calculer.** On a $\binom 62=\frac{6\times 5}{2\times 1}=\frac{30}{2}=15$.

**Étape 3 — Écarter les distracteurs.** La valeur $30=A_6^2$ compterait chaque paire deux fois, une fois dans chaque ordre. Les valeurs $36$ et $12$ ne correspondent pas au nombre de paires de $6$ personnes.

> **Conclusion.** La bonne réponse est la proposition A : « $15$ ».`,
    r`**Étape 1 — Distinguer arrangements et combinaisons.** Un arrangement de $3$ éléments parmi $10$ tient compte de l'ordre des $3$ éléments choisis, tandis qu'une combinaison ne le tient pas.

**Étape 2 — Relier les deux nombres.** Pour chaque combinaison de $3$ éléments, il y a $3!=6$ façons de les ordonner. Ainsi $A_{10}^3=3!\binom{10}{3}$, donc $\binom{10}{3}=\frac{A_{10}^3}{3!}$.

**Étape 3 — Conclure.** Comme $3!\ne 1$, les nombres $\binom{10}{3}$ et $A_{10}^3$ ne sont pas égaux : $\binom{10}{3}=120$ alors que $A_{10}^3=720$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $\binom{10}{3}\ne A_{10}^3$.`,
    r`**Étape 1 — Vérifier A et B.** On calcule $\binom 62=\frac{6\times 5}{2}=15$ : A est vraie. De même $\binom 52=\frac{5\times 4}{2}=10$ : B est vraie.

**Étape 2 — Vérifier C.** En développant $\binom 63=\frac{6\times 5\times 4}{3\times 2\times 1}=\frac{120}{6}=20$ : C est vraie.

**Étape 3 — Réfuter D.** La valeur $30$ est celle de $A_6^2=6\times 5$, pas celle de $\binom 62$, qui vaut $15$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{6}{2}=15$ », la proposition B : « $\binom{5}{2}=10$ » et la proposition C : « $\binom{6}{3}=20$ ».`,
    r`**Étape 1 — Reconnaître des $k$-listes.** Un code de $4$ chiffres est une suite ordonnée de $4$ éléments choisis parmi $10$ chiffres, avec répétitions autorisées. C'est une $4$-liste d'un ensemble à $10$ éléments.

**Étape 2 — Appliquer la formule.** Le nombre de codes est $n^k=10^4=10\times 10\times 10\times 10=10000$.

**Étape 3 — Vérifier.** Les codes vont de $0000$ à $9999$ : il y en a bien $10000$. Chaque position offre $10$ choix indépendants des autres.

> **Conclusion.** La valeur cherchée est $\boxed{10000}$.`,
    r`**Étape 1 — Compter chaque bloc.** Les $2$ lettres forment une $2$-liste d'un ensemble à $26$ éléments : il y a $26^2=676$ possibilités. Les $3$ chiffres forment une $3$-liste d'un ensemble à $10$ éléments : il y a $10^3=1000$ possibilités.

**Étape 2 — Appliquer le principe multiplicatif.** Une plaque est obtenue en choisissant un bloc de lettres puis un bloc de chiffres, indépendamment. Le nombre de plaques est donc $26^2\times 10^3$.

**Étape 3 — Calculer et vérifier.** On obtient $676\times 1000=676000$. Les répétitions étant autorisées dans chaque bloc, les formules des $k$-listes s'appliquent bien.

> **Conclusion.** La valeur cherchée est $\boxed{676000}$.`,
    r`**Étape 1 — Séparer les deux cas.** Un sous-ensemble de taille $2$ ou de taille $3$ relève de deux cas distincts. Le principe additif donne le nombre total : $\binom 52+\binom 53$.

**Étape 2 — Calculer chaque terme.** On a $\binom 52=\frac{5\times 4}{2}=10$ et $\binom 53=\frac{5\times 4\times 3}{3\times 2\times 1}=10$.

**Étape 3 — Additionner.** Le nombre cherché est $10+10=20$. La valeur $10$ n'en compte qu'un seul cas, et $40$ ou $25$ ne correspondent pas à cette somme. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $20$ ».`,
    r`**Étape 1 — Écrire les deux coefficients.** Par définition, $\binom nk=\frac{n!}{k!(n-k)!}$ et $\binom{n}{n-k}=\frac{n!}{(n-k)!\,k!}$.

**Étape 2 — Comparer les expressions.** Les deux quotients ont le même numérateur $n!$ et le même dénominateur $k!(n-k)!$, à l'ordre des facteurs près. Ils sont donc égaux pour tout $0\le k\le n$.

**Étape 3 — Interpréter et conclure.** Choisir $k$ éléments revient à choisir les $n-k$ éléments laissés de côté : le nombre de choix est le même. L'égalité de symétrie est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout $0\le k\le n$, $\binom nk=\binom{n}{n-k}$.`,
    r`**Étape 1 — Vérifier A, B et C.** On a $\binom 73=\frac{7\times 6\times 5}{3\times 2\times 1}=35$ : A est vraie. Puis $A_7^3=7\times 6\times 5=210$ : B est vraie. Enfin $\binom 70=1$ : C est vraie.

**Étape 2 — Calculer le coefficient de D.** On a $\binom 72=\frac{7\times 6}{2}=21$, et non $42$.

**Étape 3 — Identifier la confusion.** La valeur $42$ est celle de $A_7^2=7\times 6$, qui tient compte de l'ordre. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom{7}{3}=35$ », la proposition B : « $A_7^3=210$ » et la proposition C : « $\binom{7}{0}=1$ ».`,
    r`**Étape 1 — Reconnaître un arrangement.** Le délégué et le suppléant jouent des rôles distincts : le choix est ordonné et sans répétition. Il s'agit d'un arrangement de $2$ éléments parmi $12$.

**Étape 2 — Calculer $A_{12}^2$.** On a $A_{12}^2=12\times 11=132$.

**Étape 3 — Vérifier.** On choisit d'abord le délégué ($12$ possibilités), puis le suppléant parmi les $11$ élèves restants : $12\times 11=132$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{132}$.`,
    r`**Étape 1 — Modéliser un mot.** Un mot de $5$ lettres toutes distinctes formé avec les $5$ lettres de MATHS utilise donc chacune des $5$ lettres exactement une fois. C'est une permutation de ces $5$ lettres.

**Étape 2 — Calculer le nombre de permutations.** Le nombre de mots est $5!=5\times 4\times 3\times 2\times 1=120$.

**Étape 3 — Écarter les distracteurs.** La valeur $60$ correspondrait à $5!/2$, $20$ à un choix de $3$ lettres et $240$ à $2\times 5!$. Aucune ne correspond au nombre de permutations des $5$ lettres. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $120$ ».`,
    r`**Étape 1 — Choisir les filles puis les garçons.** Un comité de $4$ membres avec exactement $2$ filles et $2$ garçons est formé en choisissant $2$ filles parmi $6$ et $2$ garçons parmi $4$, sans ordre. Le principe multiplicatif donne $\binom 62\times\binom 42$.

**Étape 2 — Calculer chaque coefficient.** On a $\binom 62=\frac{6\times 5}{2}=15$ et $\binom 42=\frac{4\times 3}{2}=6$.

**Étape 3 — Multiplier.** Le nombre de comités est $15\times 6=90$. La valeur $15$ ne compte que les filles, $24$ vaut $4!$ et $45$ ne correspond pas au produit. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $90$ ».`,
    r`**Étape 1 — Relier arrangements et combinaisons.** À partir d'une combinaison de $k$ éléments parmi $n$, on obtient $k!$ arrangements en ordonnant ces $k$ éléments. Comme chaque arrangement provient d'une unique combinaison, $A_n^k=k!\binom nk$.

**Étape 2 — Vérifier par les formules.** On a $k!\binom nk=k!\times\frac{n!}{k!(n-k)!}=\frac{n!}{(n-k)!}=A_n^k$.

**Étape 3 — Conclure.** L'égalité est vraie pour tout $0\le k\le n$. Elle traduit le fait que $A_n^k$ est obtenu en multipliant $\binom nk$ par le nombre d'ordres $k!$.

> **Conclusion.** La réponse est « vrai » : pour tout $0\le k\le n$, $A_n^k=k!\binom nk$.`,
    r`**Étape 1 — Valider A et B.** Un arrangement de $2$ éléments parmi $n$ est un choix ordonné sans répétition : $A_n^2=n(n-1)$ : A est vraie. Une combinaison de $2$ éléments est un sous-ensemble non ordonné, donc $\binom n2=\frac{A_n^2}{2!}=\frac{n(n-1)}{2}$ : B est vraie.

**Étape 2 — Valider C.** Pour $1$ élément, choisir sans ordre ou avec ordre revient au même : $A_n^1=n$ et $\binom n1=n$. C est vraie.

**Étape 3 — Réfuter D.** Pour $n\ge 2$, $\binom n2=\frac{n(n-1)}{2}$ et $A_n^2=n(n-1)$ sont différents : le second est le double du premier. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_n^2=n(n-1)$ », la proposition B : « $\binom n2=\dfrac{n(n-1)}{2}$ » et la proposition C : « $A_n^1=\binom n1$ ».`,
    r`**Étape 1 — Compter tous les segments entre sommets.** Un polygone convexe à $10$ sommets détermine un segment pour chaque paire de sommets. Il y a $\binom{10}{2}$ paires de sommets.

**Étape 2 — Séparer côtés et diagonales.** Chaque paire de sommets adjacents donne un côté du polygone : il y a $10$ côtés. Les autres paires donnent les diagonales. Donc le nombre de diagonales est $\binom{10}{2}-10$.

**Étape 3 — Calculer et vérifier.** On a $\binom{10}{2}=\frac{10\times 9}{2}=45$, d'où $45-10=35$. Autre contrôle : de chaque sommet partent $7$ diagonales, et $10\times 7/2=35$.

> **Conclusion.** La valeur cherchée est $\boxed{35}$.`,
  ],
  "tle-probabilites-p11-s1": [
    r`**Étape 1 — Appliquer la relation de Pascal.** Pour $n=7$ et $k=3$, la relation $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$ donne
$$\binom73=\binom62+\binom63.$$

**Étape 2 — Remplacer par les valeurs connues.** On a $\binom62=15$ et $\binom63=20$, donc $\binom73=15+20=35$.

**Étape 3 — Vérifier.** En calculant directement, $\binom73=\frac{7\times 6\times 5}{3\times 2\times 1}=\frac{210}{6}=35$. Le résultat est confirmé.

> **Conclusion.** La valeur cherchée est $\boxed{35}$.`,
    r`**Étape 1 — Énoncer la relation de Pascal.** Pour $1\le k\le n-1$, le coefficient $\binom nk$ se décompose en la somme des deux coefficients situés juste au-dessus de lui dans le triangle de Pascal : $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$.

**Étape 2 — Choisir la proposition.** Cette formule correspond exactement à la proposition A. On peut la retrouver en écrivant $\binom nk=\frac{n!}{k!(n-k)!}$ et en regroupant les deux termes du second membre.

**Étape 3 — Écarter les autres.** La proposition B mélange les indices ; la proposition C fait apparaître $\binom n{k-1}$ et $\binom n{k+1}$, qui appartiennent à la même ligne et non à la ligne précédente ; la proposition D utilise une différence au lieu d'une somme.

> **Conclusion.** La bonne réponse est la proposition A : « $\binom{n-1}{k-1}+\binom{n-1}{k}$ ».`,
    r`**Étape 1 — Revenir aux factorielles.** On a $\binom{n-1}{k-1}=\frac{(n-1)!}{(k-1)!(n-k)!}$ et $\binom{n-1}{k}=\frac{(n-1)!}{k!(n-k-1)!}$.

**Étape 2 — Mettre au même dénominateur.** En prenant $k!(n-k)!$ pour dénominateur commun, la somme devient $\frac{(n-1)!\,k+(n-1)!\,(n-k)}{k!(n-k)!}=\frac{(n-1)!\,n}{k!(n-k)!}$.

**Étape 3 — Reconnaître $\binom nk$.** Le résultat vaut $\frac{n!}{k!(n-k)!}=\binom nk$. La relation de Pascal est donc vraie pour $1\le k\le n-1$.

> **Conclusion.** La réponse est « vrai » : pour $1\le k\le n-1$, $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$.`,
    r`**Étape 1 — Valider A, B et C.** Par convention et définition, $\binom n0=1$ et $\binom nn=1$ : A et B sont vraies. Pour un seul élément choisi, $\binom n1=n$ : C est vraie.

**Étape 2 — Calculer les deux membres de D.** On a $\binom52=\frac{5\times 4}{2}=10$. Par ailleurs $\binom41=4$ et $\binom43=4$, donc $\binom41+\binom43=8$.

**Étape 3 — Réfuter D.** Comme $10\ne 8$, l'égalité D est fausse. La relation correcte serait $\binom52=\binom41+\binom42=4+6=10$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom n0=1$ », la proposition B : « $\binom nn=1$ » et la proposition C : « $\binom n1=n$ ».`,
    r`**Étape 1 — Isoler le terme en $x^3$.** Dans le développement de $(x+1)^6$ par la formule du binôme, le terme contenant $x^3$ correspond à $k=3$ : c'est $\binom63 x^3\times 1^3$.

**Étape 2 — Calculer le coefficient.** On a $\binom63=\frac{6\times 5\times 4}{3\times 2\times 1}=\frac{120}{6}=20$.

**Étape 3 — Vérifier.** Le terme est donc $20x^3$, et le coefficient demandé est bien $20$. Les autres termes ont des degrés différents et n'influent pas sur ce coefficient.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Repérer le terme en $x^3$.** Dans le développement de $(x+2)^5$, le terme de degré $3$ s'obtient pour $k=3$ dans la formule du binôme : $\binom53 x^3\times 2^{5-3}$.

**Étape 2 — Calculer les facteurs.** On a $\binom53=\binom52=\frac{5\times 4}{2}=10$ et $2^{5-3}=2^2=4$.

**Étape 3 — Multiplier.** Le coefficient de $x^3$ vaut donc $10\times 4=40$. Le terme correspondant est $40x^3$.

> **Conclusion.** La valeur cherchée est $\boxed{40}$.`,
    r`**Étape 1 — Reconnaître la somme des coefficients.** En appliquant la formule du binôme à $(a+b)^n$ avec $a=b=1$, on obtient $\sum_{k=0}^{n}\binom nk 1^k1^{n-k}=\sum_{k=0}^{n}\binom nk=(1+1)^n$.

**Étape 2 — Calculer pour $n=6$.** La somme vaut donc $2^6=64$.

**Étape 3 — Écarter les distracteurs.** La valeur $32=2^5$ serait la somme de la ligne précédente, $128=2^7$ celle de la ligne suivante, et $63=64-1$ omet le terme $\binom60=1$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $64$ ».`,
    r`**Étape 1 — Utiliser la formule du binôme.** Pour $n\ge 1$, en prenant $a=b=1$ dans $(a+b)^n=\sum_{k=0}^{n}\binom nk a^k b^{n-k}$, on obtient $\sum_{k=0}^{n}\binom nk=(1+1)^n=2^n$.

**Étape 2 — Comparer avec l'énoncé.** L'énoncé propose $2^{n-1}$, qui est la moitié de $2^n$. Pour $n=1$, la somme vaut $\binom10+\binom11=2$, alors que $2^{1-1}=1$.

**Étape 3 — Conclure.** La somme des coefficients binomiaux de la ligne $n$ vaut $2^n$ et non $2^{n-1}$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux » : $\sum_{k=0}^{n}\binom nk=2^n$ pour tout $n\ge 1$.`,
    r`**Étape 1 — Calculer les coefficients un par un.** Sur la ligne $4$ du triangle de Pascal, on a $\binom40=1$, $\binom41=4$, $\binom42=\frac{4\times 3}{2}=6$ et $\binom43=4$.

**Étape 2 — Valider A, B et C.** Les égalités $\binom40=1$, $\binom41=4$ et $\binom42=6$ sont exactes : A, B et C sont vraies.

**Étape 3 — Réfuter D.** On a $\binom43=4$ et non $6$. La valeur $6$ est celle de $\binom42$ ; la ligne $4$ est $1\ 4\ 6\ 4\ 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom40=1$ », la proposition B : « $\binom41=4$ » et la proposition C : « $\binom42=6$ ».`,
    r`**Étape 1 — Appliquer la formule de la somme pondérée.** Pour $n\ge 1$, on sait que $\sum_{k=0}^{n}k\binom nk=n\,2^{n-1}$. Avec $n=5$, la somme vaut $5\times 2^{5-1}=5\times 2^4$.

**Étape 2 — Calculer.** On a $2^4=16$, donc $5\times 16=80$.

**Étape 3 — Vérifier directement.** La ligne $5$ est $1\ 5\ 10\ 10\ 5\ 1$. En pondérant par $k$ : $0\times 1+1\times 5+2\times 10+3\times 10+4\times 5+5\times 1=0+5+20+30+20+5=80$.

> **Conclusion.** La valeur cherchée est $\boxed{80}$.`,
    r`**Étape 1 — Écrire la relation d'itération.** Pour $1\le k\le n$, on a $\binom nk=\frac nk\binom{n-1}{k-1}$. En prenant $n=11$ et $k=3$, on obtient $\binom{11}{3}=\frac{11}{3}\binom{10}{2}$.

**Étape 2 — Remplacer par la valeur donnée.** Comme $\binom{10}{2}=45$, il vient $\binom{11}{3}=\frac{11}{3}\times 45=11\times 15=165$.

**Étape 3 — Vérifier par la définition.** On calcule $\binom{11}{3}=\frac{11\times 10\times 9}{3\times 2\times 1}=\frac{990}{6}=165$. Le résultat est confirmé.

> **Conclusion.** La valeur cherchée est $\boxed{165}$.`,
    r`**Étape 1 — Reconnaître la formule du binôme.** En prenant $a=1$ et $b=-1$ dans $(a+b)^n$, on obtient $\sum_{k=0}^{n}\binom nk 1^k(-1)^{n-k}=(1-1)^n$. En réindexant, cela donne $\sum_{k=0}^{n}(-1)^k\binom nk=(1-1)^n$.

**Étape 2 — Calculer pour $n\ge 1$.** Comme $1-1=0$ et $n\ge 1$, on a $(1-1)^n=0$. La somme cherchée vaut donc $0$.

**Étape 3 — Écarter les distracteurs.** La valeur $2^n$ est la somme sans le signe alterné, tandis que $1$ et $-1$ ne correspondent qu'au premier terme $\binom n0=1$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Utiliser une identité sur les coefficients.** Pour $1\le k\le n$, on a $k\binom nk=n\binom{n-1}{k-1}$ : en effet, $k\frac{n!}{k!(n-k)!}=\frac{n!}{(k-1)!(n-k)!}=n\frac{(n-1)!}{(k-1)!(n-k)!}$.

**Étape 2 — Sommer.** En séparant le cas $k=0$, qui est nul, on obtient
$$\sum_{k=0}^{n}k\binom nk=n\sum_{k=1}^{n}\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}{j}=n\,2^{n-1}.$$

**Étape 3 — Conclure.** La formule annoncée est donc vraie pour tout $n\ge 1$. On peut aussi l'obtenir en dérivant $(1+x)^n$ en $x=1$.

> **Conclusion.** La réponse est « vrai » : pour tout $n\ge 1$, $\sum_{k=0}^{n}k\binom nk=n\,2^{n-1}$.`,
    r`**Étape 1 — Valider A.** La somme de tous les coefficients de la ligne $4$ vaut $2^4=16$ : A est vraie.

**Étape 2 — Valider B et C.** La somme alternée vaut $(1-1)^4=0$ : B est vraie. La somme pondérée par $k$ vaut $n\,2^{n-1}=4\times 2^3=4\times 8=32$ : C est vraie.

**Étape 3 — Réfuter D.** La somme $\sum_{k=0}^{4}\binom 4k$ vaut $2^4=16$, et non $8$. La valeur $8$ est $2^3$ ou la somme de la ligne $3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\sum_{k=0}^{4}\binom 4k=16$ », la proposition B : « $\displaystyle\sum_{k=0}^{4}(-1)^k\binom 4k=0$ » et la proposition C : « $\displaystyle\sum_{k=0}^{4}k\binom 4k=32$ ».`,
    r`**Étape 1 — Écrire le terme général.** On développe $(x-3)^5$ avec la formule du binôme : le terme de rang $k$ est $\binom5k x^k(-3)^{5-k}$. Pour obtenir $x^2$, on prend $k=2$.

**Étape 2 — Calculer le coefficient.** Le terme est $\binom52 x^2(-3)^3$. Or $\binom52=10$ et $(-3)^3=-27$, donc le coefficient vaut $10\times(-27)=-270$.

**Étape 3 — Vérifier le signe.** Comme l'exposant $5-2=3$ est impair, le facteur $(-3)^3$ est négatif ; le coefficient de $x^2$ est bien négatif. Le terme correspondant est $-270x^2$.

> **Conclusion.** La valeur cherchée est $\boxed{-270}$.`,
    r`**Étape 1 — Repérer le terme en $x^3$.** Dans $(2x+1)^5$, le terme de degré $3$ correspond à $k=3$ : il vaut $\binom53(2x)^3\times 1^{5-3}$.

**Étape 2 — Calculer.** On a $\binom53=\frac{5\times 4}{2}=10$ et $(2x)^3=8x^3$, donc le terme est $10\times 8x^3=80x^3$.

**Étape 3 — Écarter les distracteurs.** La valeur $40$ oublierait un facteur $2$ dans $(2x)^3$, $10$ serait le coefficient binômial seul et $160$ doublerait le résultat. Le coefficient est bien $80$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $80$ ».`,
    r`**Étape 1 — Appliquer la formule générale.** Pour $n\ge 1$, la somme pondérée vaut $\sum_{k=0}^{n}k\binom nk=n\,2^{n-1}$. Avec $n=6$, on obtient $6\times 2^{6-1}$.

**Étape 2 — Calculer.** On a $2^{6-1}=2^5=32$, donc la somme vaut $6\times 32=192$.

**Étape 3 — Écarter les distracteurs.** La valeur $64=2^6$ est la somme des coefficients sans pondération, $96=6\times 16$ utilise $2^4$ et $384=2\times 192$ double le résultat. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $192$ ».`,
    r`**Étape 1 — Développer le membre de droite.** Pour $1\le k\le n$, on écrit $\frac nk\binom{n-1}{k-1}=\frac nk\times\frac{(n-1)!}{(k-1)!(n-k)!}$.

**Étape 2 — Simplifier.** En utilisant $k! = k\times(k-1)!$ et $n! = n\times(n-1)!$, on obtient
$$\frac nk\binom{n-1}{k-1}=\frac{n!}{k!(n-k)!}=\binom nk.$$

**Étape 3 — Conclure.** L'égalité d'itération est donc vraie pour tout $n\ge 1$ et tout $k$ tel que $1\le k\le n$. Elle permet de calculer une ligne du triangle à partir de la précédente.

> **Conclusion.** La réponse est « vrai » : pour $1\le k\le n$, $\binom nk=\dfrac nk\binom{n-1}{k-1}$.`,
    r`**Étape 1 — Valider A.** La relation de Pascal donne $\binom62=\binom51+\binom52=5+10=15$. A est vraie.

**Étape 2 — Valider B et C.** La relation d'itération donne $\binom62=\frac62\binom51=3\times 5=15$ : B est vraie. La symétrie donne $\binom62=\binom{6}{6-2}=\binom64=\binom62$, et $\binom64=15$ : C est vraie.

**Étape 3 — Réfuter D.** On calcule $\binom51+\binom42=5+6=11\ne 15$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\binom62=\binom51+\binom52$ », la proposition B : « $\binom62=\dfrac62\binom51$ » et la proposition C : « $\binom62=\binom64$ ».`,
    r`**Étape 1 — Séparer degrés pairs et impairs.** Notons $E$ la somme des coefficients des termes de degré pair dans $(1+x)^7$ et $O$ celle des termes de degré impair.

**Étape 2 — Écrire deux équations.** La somme de tous les coefficients vaut $E+O=(1+1)^7=2^7=128$. La somme alternée vaut $E-O=(1-1)^7=0$.

**Étape 3 — Résoudre.** Les deux équations donnent $E=O$ et $2E=128$, donc $E=64$. La somme des coefficients de degré pair vaut donc $64$.

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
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
};
