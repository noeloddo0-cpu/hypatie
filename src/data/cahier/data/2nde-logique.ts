import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-logique (Logique, ensembles et raisonnement). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-logique-p0-s0": [
    { title: r`Traduire « il existe » en symboles`, prompt: r`On considère l'énoncé : « Il existe au moins un réel $x$ tel que $x^2 = 2$. » Quelle écriture symbolique traduit exactement cet énoncé ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 = 2$`, r`$\exists x \in \mathbb{R},\ x^2 = 2$`, r`$\exists x \in \mathbb{R},\ x^2 \neq 2$`, r`$\forall x \in \mathbb{R},\ x^2 \neq 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nommer le quantificateur de « pour tout »`, prompt: r`Dans l'énoncé « Pour tout réel $x$, on a $x^2 \ge 0$ », quel est le nom du quantificateur utilisé ? (On attend un seul mot.)`, type: "short", answer: { type: "short", accepted: ["universel", "quantificateur universel"] }, difficulty: 1 },
    { title: r`Reconnaître une implication`, prompt: r`Parmi les quatre énoncés suivants, lequel est une implication ?`, type: "qcm", options: [r`$x = 3$`, r`$x^2 = 9$ et $x > 0$`, r`Si $x = 3$, alors $x^2 = 9$`, r`$x^2 = 9$ si et seulement si $x = 3$ ou $x = -3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre une équation du premier degré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3x - 7 = 2x + 5$. Donner la valeur de $x$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Repérer les énoncés quantifiés`, prompt: r`Parmi les quatre énoncés suivants, lesquels contiennent un quantificateur (c'est-à-dire « pour tout », « pour chaque », « il existe »...) ?`, type: "multi", options: [r`Pour tout réel $x$, $x^2 + 1 > 0$.`, r`$3 + 5 = 8$.`, r`Il existe un entier relatif $n$ tel que $n^2 = n$.`, r`$\sqrt{2} > 1$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Dire si une implication est vraie`, prompt: r`Parmi les quatre implications suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`Si $x \ge 2$, alors $x^2 \ge 4$.`, r`Si $x^2 \ge 4$, alors $x \ge 2$.`, r`Si $x = 3$, alors $x^2 = 9$.`, r`Si $x^2 = 9$, alors $x = 3$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Inéquation du premier degré et plus grand entier`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $5 - 2x \ge 3$. Quel est le plus grand entier relatif solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Repérer hypothèse et conclusion`, prompt: r`On considère l'implication : « Si $x \ge 2$, alors $x^2 \ge 4$. » Comment appelle-t-on la partie « $x \ge 2$ » ? (On attend un mot.)`, type: "short", answer: { type: "short", accepted: ["hypothese", "l'hypothese"] }, difficulty: 2 },
    { title: r`Compter les entiers d'un intervalle`, prompt: r`Quel est le nombre d'entiers relatifs appartenant à l'intervalle $]-3\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Développer pour démontrer une égalité`, prompt: r`On veut démontrer que, pour tout réel $x$, $(x+3)^2 - (x+3)(x-3) = 6x + 18$. Développer et réduire l'expression $(x+3)^2 - (x+3)(x-3)$.`, type: "expression", answer: { type: "expression", expected: "6*x+18", variable: "x" }, difficulty: 2 },
    { title: r`Trouver un contre-exemple`, prompt: r`Un élève affirme : « Pour tout réel $x$, on a $x^2 \ge x$. » Pour prouver que cette affirmation est fausse, il suffit d'exhiber un contre-exemple. Parmi les nombres suivants, lequel est un contre-exemple ?`, type: "qcm", options: [r`$2$`, r`$\dfrac{1}{2}$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Comparer l'ordre des quantificateurs`, prompt: r`Parmi les quatre énoncés suivants, lesquels sont vrais dans $\mathbb{R}$ ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y = 0$`, r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ x + y = 0$`, r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ xy = 1$`, r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y = y$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Traduire « fonction croissante » avec des quantificateurs`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Quelle écriture symbolique traduit exactement l'affirmation « $f$ est croissante sur $I$ » ?`, type: "qcm", options: [r`$\forall a, b \in I,\ a \le b \Rightarrow f(a) \le f(b)$`, r`$\forall a, b \in I,\ f(a) \le f(b) \Rightarrow a \le b$`, r`$\exists a, b \in I,\ a \le b \text{ et } f(a) \le f(b)$`, r`$\forall x \in I,\ f(x) \ge 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Droites parallèles et coefficient directeur`, prompt: r`Dans un repère du plan, on considère les droites $d_1 : y = (m-1)x + 2$ et $d_2 : y = 3x - 5$, où $m$ est un réel. Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. Quelle valeur de $m$ rend $d_1$ et $d_2$ parallèles ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Comprendre la consigne « En déduire »`, prompt: r`Dans un exercice en plusieurs questions, la question 2 commence par : « En déduire que, pour tout réel $x$, $f(x) \ge 1$. » Que signifie cette consigne ?`, type: "qcm", options: [r`Il faut utiliser le résultat de la question précédente pour établir la nouvelle inégalité.`, r`Il faut vérifier l'inégalité sur un seul exemple numérique bien choisi.`, r`Il faut recommencer la démonstration depuis le début, sans utiliser les questions précédentes.`, r`La nouvelle inégalité est une hypothèse à admettre, sans démonstration.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Astuce de calcul avec une différence de carrés`, prompt: r`On rappelle l'identité $a^2 - b^2 = (a-b)(a+b)$, valable pour tous réels $a$ et $b$. En écrivant $103 \times 97 = (100+3)(100-3)$, calculer $103 \times 97$ sans poser la multiplication.`, type: "numeric", answer: { type: "numeric", value: 9991 }, difficulty: 4 },
    { title: r`Signe constant d'un trinôme`, prompt: r`On considère l'expression $A(x) = (x+1)(x-3) + 4$. Montrer que, pour tout réel $x$, $A(x) \ge 0$. Pour quelle valeur de $x$ cette expression s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Les éléments d'une démonstration rigoureuse`, prompt: r`Pour rédiger rigoureusement la démonstration d'une propriété qui commence par « Pour tout réel $x$... », quels éléments doivent figurer dans la copie ?`, type: "multi", options: [r`Écrire le quantificateur (« pour tout » ou « pour tout réel $x$ ») au début de la propriété démontrée.`, r`Citer les hypothèses utilisées dans le raisonnement.`, r`Remplacer la démonstration générale par un exemple numérique.`, r`Écrire explicitement la conclusion à la fin du raisonnement.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Un paramètre pour un trinôme toujours positif`, prompt: r`On cherche les entiers relatifs $m$ tels que la propriété « pour tout réel $x$, $x^2 + mx + 1 > 0$ » soit vraie. On pourra utiliser l'écriture $x^2 + mx + 1 = \left(x + \dfrac{m}{2}\right)^2 + 1 - \dfrac{m^2}{4}$. Combien d'entiers relatifs $m$ conviennent ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Analyser une rédaction de démonstration`, prompt: r`Un élève doit démontrer que, pour tout réel $x$, $x^2 - 4x + 5 \ge 1$. Il rédige : « $x^2 - 4x + 5 = (x-2)^2 + 1$. Or $(x-2)^2 \ge 0$ pour tout réel $x$, donc $x^2 - 4x + 5 \ge 1$ pour tout réel $x$. » Que peut-on dire de cette rédaction ?`, type: "qcm", options: [r`Elle est incorrecte, car il faudrait vérifier l'inégalité pour au moins trois valeurs de $x$.`, r`Elle est incorrecte, car $(x-2)^2 \ge 0$ n'est vrai que pour $x \ge 2$.`, r`Elle est incorrecte, car elle utilise une égalité là où il faudrait une implication.`, r`Elle est rigoureuse : elle transforme l'expression, utilise une propriété vraie pour tout réel $x$ et conclut explicitement.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "2nde-logique-p1-s0": [
    { title: r`Appartenance d'un nombre à un ensemble usuel`, prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$-3 \in \mathbb{N}$`, r`$\frac{1}{3} \in \mathbb{D}$`, r`$\sqrt{2} \in \mathbb{Q}$`, r`$\frac{3}{4} \in \mathbb{D}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Nom de l'ensemble sans élément`, prompt: r`Comment appelle-t-on l'ensemble $\varnothing$, qui ne contient aucun élément ? Donner le mot ou l'expression attendue.`, type: "short", answer: { type: "short", accepted: ["vide", "ensemble vide", "l'ensemble vide"] }, difficulty: 1 },
    { title: r`Nombre de parties d'un ensemble de cinq éléments`, prompt: r`Soit $E = \{1\,;\,3\,;\,5\,;\,7\,;\,9\}$. Combien de parties (c'est-à-dire de sous-ensembles) possède l'ensemble $E$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Éléments d'un ensemble défini en compréhension`, prompt: r`On considère l'ensemble $E = \{2k \mid k \in \mathbb{N}\}$. Cocher tous les nombres qui appartiennent à $E$.`, type: "multi", options: [r`$0$`, r`$7$`, r`$12$`, r`$-4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Passer de la compréhension à l'extension`, prompt: r`Quelle est l'écriture en extension de l'ensemble $F = \{n \in \mathbb{N} \mid n \le 3\}$ ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,3\}$`, r`$\{0\,;\,1\,;\,2\,;\,3\}$`, r`$\{0\,;\,1\,;\,2\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître deux ensembles égaux`, prompt: r`Parmi les couples d'ensembles suivants, lequel est formé de deux ensembles égaux ?`, type: "qcm", options: [r`$\{1\,;\,2\}$ et $\{1\,;\,2\,;\,3\}$`, r`$\{0\,;\,1\}$ et $\{1\,;\,0\}$`, r`$\{1\}$ et $\{\{1\}\}$`, r`$\varnothing$ et $\{0\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Appartenance de quotients et de racines`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\frac{7}{2} \in \mathbb{D}$`, r`$\sqrt{9} \in \mathbb{Z}$`, r`$\frac{5}{3} \in \mathbb{D}$`, r`$-\frac{4}{2} \in \mathbb{N}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Parties d'un ensemble d'entiers compris entre 1 et 6`, prompt: r`Soit $E = \{n \in \mathbb{N} \mid 1 \le n \le 6\}$. Combien de parties l'ensemble $E$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 2 },
    { title: r`Écrire en extension les entiers pairs jusqu'à 8`, prompt: r`Écrire en extension l'ensemble $E$ des entiers naturels pairs inférieurs ou égaux à $8$, sous la forme $\{a\,;\,b\,;\,\ldots\}$.`, type: "short", answer: { type: "short", accepted: ["{0;2;4;6;8}"] }, difficulty: 2 },
    { title: r`Décimal non entier parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lequel appartient à $\mathbb{D}$ mais n'appartient pas à $\mathbb{Z}$ ?`, type: "qcm", options: [r`$-\frac{6}{3}$`, r`$\frac{9}{4}$`, r`$\frac{1}{3}$`, r`$\sqrt{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Parties contenant un élément imposé`, prompt: r`Soit $E = \{a\,;\,b\}$. Combien de parties de $E$ contiennent l'élément $a$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nature de quatre nombres`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\sqrt{2} \in \mathbb{Q}$`, r`$\frac{10}{4} \in \mathbb{D}$`, r`$\frac{10}{4} \in \mathbb{Q}$`, r`$-\sqrt{16} \in \mathbb{N}$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Parties non vides d'un ensemble de cinq entiers`, prompt: r`Soit $E = \{n \in \mathbb{N} \mid n \le 4\}$. Combien de parties non vides l'ensemble $E$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 3 },
    { title: r`Deux descriptions d'ensembles sont-elles équivalentes ?`, prompt: r`Soit $A = \{n \in \mathbb{N} \mid n \le 5\}$ et $B = \{2k \mid k \in \mathbb{N},\ k \le 2\}$. Les ensembles $A$ et $B$ sont-ils égaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Repérer un ensemble vide`, prompt: r`Parmi les ensembles suivants, lequel est vide ?`, type: "qcm", options: [r`$\{x \in \mathbb{R} \mid x^2 = -1\}$`, r`$\{x \in \mathbb{R} \mid x^2 = 0\}$`, r`$\{n \in \mathbb{Z} \mid n^2 = 4\}$`, r`$\{n \in \mathbb{N} \mid n \le 0\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Compter les parties de cardinal 2`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Combien de parties de $E$ ont exactement deux éléments ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Ensemble usuel contenant la moitié de racine de 2`, prompt: r`On pose $x = \frac{\sqrt{2}}{2}$. Parmi les ensembles suivants, lequel contient le nombre $x$ ?`, type: "qcm", options: [r`$\mathbb{Q}$`, r`$\mathbb{D}$`, r`$\mathbb{Z}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vraies affirmations sur des rationnels et des irrationnels`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\frac{22}{7} \in \mathbb{Q}$`, r`$\sqrt{2} \times \sqrt{2} \in \mathbb{Q}$`, r`$\frac{\sqrt{2}}{2} \in \mathbb{D}$`, r`$\pi \in \mathbb{D}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Parties ne contenant pas un élément donné`, prompt: r`Soit $E$ un ensemble de $8$ éléments et $a$ un élément de $E$. Combien de parties de $E$ ne contiennent pas l'élément $a$ ?`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 4 },
    { title: r`Cardinal d'un ensemble contenant un ensemble`, prompt: r`Soit $E = \{0\,;\,1\,;\,\{0\,;\,1\}\}$. Combien d'éléments l'ensemble $E$ possède-t-il ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p1-s1": [
    { title: r`Traduire l'inclusion en langage courant`, prompt: r`Dire que $A \subset B$ signifie :`, type: "qcm", options: [r`tout élément de $A$ appartient à $B$`, r`tout élément de $B$ appartient à $A$`, r`$A$ et $B$ n'ont aucun élément en commun`, r`$A$ contient $B$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inclusion de l'ensemble vide dans tout ensemble`, prompt: r`Pour tout ensemble $E$, a-t-on $\varnothing \subset E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître une inclusion entre deux ensembles finis`, prompt: r`Soit $A = \{1\,;\,2\}$ et $B = \{1\,;\,2\,;\,3\}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$B \subset A$`, r`$A \in B$`, r`$A \subset B$`, r`$B \in A$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Inclusions vraies entre ensembles de nombres`, prompt: r`Cocher toutes les inclusions vraies.`, type: "multi", options: [r`$\mathbb{N} \subset \mathbb{Z}$`, r`$\mathbb{Z} \subset \mathbb{N}$`, r`$\mathbb{D} \subset \mathbb{Q}$`, r`$\mathbb{Q} \subset \mathbb{D}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Compter les parties d'un ensemble à trois éléments`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\}$. Combien de parties $A$ de $E$ vérifient $A \subset E$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Choisir le couple d'ensembles vérifiant l'inclusion`, prompt: r`Parmi les couples d'ensembles suivants, lequel vérifie $A \subset B$ ?`, type: "qcm", options: [r`$A = \{1\,;\,2\}$ et $B = \{2\,;\,3\}$`, r`$A = \{0\,;\,1\}$ et $B = \{0\,;\,1\,;\,2\}$`, r`$A = \{1\,;\,2\,;\,3\}$ et $B = \{1\,;\,2\}$`, r`$A = \{0\}$ et $B = \varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Repérer les parties d'un ensemble de quatre éléments`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\,;\,4\}$. Cocher tous les ensembles $B$ qui vérifient $B \subset A$.`, type: "multi", options: [r`$\{1\,;\,3\}$`, r`$\{0\,;\,1\,;\,2\}$`, r`$\varnothing$`, r`$\{2\,;\,4\,;\,5\}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Inclusion entre deux ensembles d'entiers définis par un seuil`, prompt: r`Soit $A = \{n \in \mathbb{N} \mid n \le 4\}$ et $B = \{n \in \mathbb{N} \mid n \le 6\}$. A-t-on $B \subset A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Distinguer appartenance et inclusion`, prompt: r`Soit $A = \{1\,;\,2\}$. Parmi les écritures suivantes, laquelle est correcte ?`, type: "qcm", options: [r`$1 \subset A$`, r`$A \in \{1\,;\,2\}$`, r`$\{1\} \subset A$`, r`$\{1\} \in A$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Parties contenant un élément imposé`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\}$. Combien de parties $A$ de $E$ vérifient $\{1\} \subset A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Ce qu'il reste à démontrer pour une égalité`, prompt: r`Pour montrer que deux ensembles $A$ et $B$ sont égaux, on a déjà démontré que tout élément de $A$ appartient à $B$. Que reste-t-il à démontrer ?`, type: "qcm", options: [r`que tout élément de $B$ appartient à $A$`, r`que $A$ est vide`, r`que $B$ est vide`, r`rien, c'est suffisant`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reconnaître des paires d'ensembles égaux`, prompt: r`Cocher toutes les paires d'ensembles égaux.`, type: "multi", options: [r`$\{1\,;\,2\,;\,3\}$ et $\{3\,;\,2\,;\,1\}$`, r`$\{1\,;\,2\}$ et $\{1\,;\,2\,;\,3\}$`, r`$\{n \in \mathbb{N} \mid n \le 2\}$ et $\{0\,;\,1\,;\,2\}$`, r`$\{1\,;\,2\}$ et $\{1\,;\,\{2\}\}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Égalité de deux ensembles d'entiers pairs`, prompt: r`Soit $A = \{2k \mid k \in \mathbb{N},\ k \le 3\}$ et $B = \{0\,;\,2\,;\,4\,;\,6\}$. Les ensembles $A$ et $B$ sont-ils égaux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Deux ensembles dont aucun n'est inclus dans l'autre`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\}$ et $B = \{2\,;\,3\,;\,4\}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A \subset B$`, r`$B \subset A$`, r`$A \not\subset B$ et $B \not\subset A$`, r`$A = B$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parties contenant deux éléments imposés`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Combien de parties $A$ de $E$ vérifient $\{1\,;\,2\} \subset A$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Inclusion fausse entre l'ensemble vide et ses parties`, prompt: r`Parmi les affirmations suivantes, laquelle est fausse ?`, type: "qcm", options: [r`$\varnothing \subset \varnothing$`, r`$\varnothing \subset \{\varnothing\}$`, r`$\{\varnothing\} \subset \varnothing$`, r`$\varnothing \subset \{0\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Inclusions vraies dans la chaîne des ensembles de nombres`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\mathbb{Q} \subset \mathbb{R}$`, r`$\mathbb{R} \subset \mathbb{Q}$`, r`$\mathbb{N} \subset \mathbb{D}$`, r`$\mathbb{Z} \subset \mathbb{D}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Comparer deux ensembles définis par des inégalités`, prompt: r`Soit $A = \{x \in \mathbb{R} \mid x^2 \le 4\}$ et $B = \{x \in \mathbb{R} \mid -2 \le x \le 2\}$. Que peut-on dire ?`, type: "qcm", options: [r`$A \subset B$ seulement`, r`$B \subset A$ seulement`, r`$A = B$`, r`$A$ et $B$ ne sont pas comparables`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Parties d'un ensemble excluant un élément`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Combien de parties $A$ de $E$ vérifient $A \subset E$ et $1 \notin A$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Parties simultanément incluses dans $A$ et contenant $A$`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\}$. Combien de parties $B$ de $A$ vérifient à la fois $B \subset A$ et $A \subset B$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p1-s2": [
    { title: r`Traduire une double inégalité en intervalle`, prompt: r`L'ensemble des réels $x$ tels que $-1 \le x \le 3$ est :`, type: "qcm", options: [r`$]-1\,;\,3[$`, r`$[-1\,;\,3]$`, r`$]-1\,;\,3]$`, r`$[-1\,;\,3[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appartenance d'un nombre à un intervalle semi-ouvert`, prompt: r`Le nombre $5$ appartient-il à l'intervalle $[2\,;\,5[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Plus petit entier d'un intervalle`, prompt: r`Quel est le plus petit entier appartenant à l'intervalle $]1{,}5\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Nombres appartenant à un intervalle ouvert`, prompt: r`Cocher tous les nombres qui appartiennent à l'intervalle $]-2\,;\,3[$.`, type: "multi", options: [r`$-2$`, r`$0$`, r`$3$`, r`$\frac{5}{2}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 1 },
    { title: r`Traduire une inégalité stricte en intervalle non borné`, prompt: r`L'ensemble des réels $x$ tels que $x > 2$ est :`, type: "qcm", options: [r`$[2\,;\,+\infty[$`, r`$]-\infty\,;\,2[$`, r`$]2\,;\,+\infty[$`, r`$]-\infty\,;\,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire les bornes d'un intervalle`, prompt: r`L'intervalle $]-3\,;\,2]$ est l'ensemble des réels $x$ tels que :`, type: "qcm", options: [r`$-3 \le x \le 2$`, r`$-3 < x < 2$`, r`$-3 < x \le 2$`, r`$-3 \le x < 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intervalles contenant le nombre zéro`, prompt: r`Cocher tous les intervalles qui contiennent le nombre $0$.`, type: "multi", options: [r`$[-1\,;\,1]$`, r`$]0\,;\,+\infty[$`, r`$]-2\,;\,0]$`, r`$]-\infty\,;\,-1]$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compter les entiers d'un intervalle fermé`, prompt: r`Combien d'entiers relatifs appartiennent à l'intervalle $[-2\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Traduire une inégalité large en intervalle non borné`, prompt: r`L'intervalle $]-\infty\,;\,3]$ est l'ensemble des réels $x$ tels que :`, type: "qcm", options: [r`$x \ge 3$`, r`$x > 3$`, r`$x \le 3$`, r`$x < 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus grand entier d'un intervalle ouvert`, prompt: r`Quel est le plus grand entier relatif appartenant à l'intervalle $]-4\,;\,2[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Intersection de deux intervalles`, prompt: r`L'intersection des intervalles $[-2\,;\,4]$ et $]1\,;\,6]$ est :`, type: "qcm", options: [r`$]1\,;\,4]$`, r`$[1\,;\,4]$`, r`$[-2\,;\,6]$`, r`$]1\,;\,4[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Appartenir simultanément à deux intervalles`, prompt: r`Cocher tous les réels qui appartiennent à la fois à $[0\,;\,5[$ et à $]2\,;\,+\infty[$.`, type: "multi", options: [r`$1$`, r`$2{,}5$`, r`$4$`, r`$5$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Entiers d'un intervalle à bornes fractionnaires`, prompt: r`Combien d'entiers relatifs appartiennent à l'intervalle $]-\frac{7}{2}\,;\,\frac{11}{3}]$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Réunion de deux intervalles non bornés`, prompt: r`La réunion des intervalles $]-\infty\,;\,2]$ et $[3\,;\,+\infty[$ est :`, type: "qcm", options: [r`$]-\infty\,;\,+\infty[$`, r`$[2\,;\,3]$`, r`$]-\infty\,;\,2] \cup [3\,;\,+\infty[$`, r`$\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Image d'un intervalle par une fonction affine`, prompt: r`Sachant que $-1 < x < 4$, à quel intervalle appartient le réel $2x-1$ ?`, type: "qcm", options: [r`$]-3\,;\,7[$`, r`$]-2\,;\,8[$`, r`$]-3\,;\,7]$`, r`$]-1\,;\,4[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résoudre un encadrement pour trouver un intervalle`, prompt: r`L'ensemble des réels $x$ tels que $1 \le \frac{2x+1}{3} < 5$ est :`, type: "qcm", options: [r`$[1\,;\,7[$`, r`$]1\,;\,7]$`, r`$[1\,;\,7]$`, r`$[2\,;\,14[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vraies affirmations d'appartenance à des intervalles`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$0 \in ]-\infty\,;\,0]$`, r`$0 \in ]0\,;\,+\infty[$`, r`$\sqrt{2} \in [1\,;\,2]$`, r`$\frac{1}{3} \in ]0\,;\,\frac{1}{2}[$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Compter les entiers entre deux fractions`, prompt: r`Combien d'entiers relatifs $n$ vérifient $-\frac{17}{4} < n < \frac{13}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Traduire une réunion d'inégalités en intervalles`, prompt: r`Soit $A = \{x \in \mathbb{R} \mid x < 2 \text{ ou } x \ge 5\}$. Quelle est l'écriture de $A$ sous forme d'intervalle(s) ?`, type: "qcm", options: [r`$]-\infty\,;\,2[ \cup [5\,;\,+\infty[$`, r`$]2\,;\,5]$`, r`$]-\infty\,;\,2] \cup ]5\,;\,+\infty[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de valeurs entières d'un paramètre`, prompt: r`Pour combien de valeurs entières de $m$ comprises entre $-3$ et $3$ l'intervalle $]m\,;\,m+2[$ contient-il exactement un entier ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
  ],
  "2nde-logique-p1-s3": [
    { title: r`Écrire en extension un produit cartésien`, prompt: r`Soit $A = \{1\,;\,2\}$ et $B = \{3\,;\,4\}$. L'ensemble $A \times B$ est :`, type: "qcm", options: [r`$\{1\,;\,2\,;\,3\,;\,4\}$`, r`$\{(1\,;\,3)\,;\,(1\,;\,4)\,;\,(2\,;\,3)\,;\,(2\,;\,4)\}$`, r`$\{(3\,;\,1)\,;\,(4\,;\,1)\,;\,(3\,;\,2)\,;\,(4\,;\,2)\}$`, r`$\{(1\,;\,2)\,;\,(3\,;\,4)\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appartenance d'un couple à un produit cartésien`, prompt: r`Le couple $(2\,;\,5)$ appartient-il à l'ensemble $\{1\,;\,2\} \times \{5\,;\,6\}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cardinal d'un produit cartésien`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\}$ et $B = \{4\,;\,5\}$. Combien d'éléments possède l'ensemble $A \times B$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Couples appartenant à un produit cartésien`, prompt: r`Soit $A = \{0\,;\,1\}$ et $B = \{2\,;\,3\}$. Cocher tous les couples qui appartiennent à $A \times B$.`, type: "multi", options: [r`$(0\,;\,2)$`, r`$(2\,;\,0)$`, r`$(1\,;\,3)$`, r`$(1\,;\,1)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Reconnaître une description du plan repéré`, prompt: r`Parmi les ensembles suivants, lequel n'est pas égal à $\mathbb{R}^2$ ?`, type: "qcm", options: [r`$\mathbb{R} \times \mathbb{R}$`, r`$\{(x\,;\,y) \mid x \in \mathbb{R},\ y \in \mathbb{R}\}$`, r`$\{(x\,;\,x) \mid x \in \mathbb{R}\}$`, r`l'ensemble des points du plan repéré`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordre des facteurs dans un produit cartésien`, prompt: r`Soit $A = \{1\,;\,2\}$ et $B = \{3\,;\,4\}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A \times B = B \times A$`, r`$(3\,;\,1) \in A \times B$`, r`$(1\,;\,3) \in A \times B$`, r`$A \times B$ contient $2$ couples`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vraies affirmations sur les couples et le produit vide`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$(1\,;\,2) \in \{1\,;\,2\} \times \{1\,;\,2\}$`, r`$(1\,;\,2) = (2\,;\,1)$`, r`$\{1\,;\,2\} \times \{3\} = \{(1\,;\,3)\,;\,(2\,;\,3)\}$`, r`$\varnothing \times \{1\} = \varnothing$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Cardinal d'un produit cartésien de tailles 4 et 5`, prompt: r`Soit $A$ un ensemble de $4$ éléments et $B$ un ensemble de $5$ éléments. Combien d'éléments possède l'ensemble $A \times B$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Couples diagonaux d'un produit cartésien`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\}$. Combien de couples de la forme $(x\,;\,x)$ appartiennent à $A \times A$ ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$9$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Couples d'un produit cartésien ayant deux coordonnées égales`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{1\,;\,2\}$. Combien de couples $(a\,;\,b)$ de $A \times B$ vérifient $a = b$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Traduire l'appartenance à un produit cartésien`, prompt: r`Soit $A = \{0\,;\,1\}$ et $B = \{2\,;\,3\}$. Le couple $(x\,;\,y)$ appartient à $A \times B$ si et seulement si :`, type: "qcm", options: [r`$x \in B$ et $y \in A$`, r`$x \in A$ et $y \in B$`, r`$x \in A$ ou $y \in B$`, r`$x \in A \cap B$ et $y \in A \cap B$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Couples d'un produit d'intervalles`, prompt: r`Cocher tous les couples qui appartiennent à l'ensemble $[0\,;\,2] \times ]1\,;\,3[$.`, type: "multi", options: [r`$(0\,;\,1)$`, r`$(2\,;\,2)$`, r`$(1\,;\,3)$`, r`$(0{,}5\,;\,1{,}5)$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Cardinal d'un produit cartésien d'ensembles définis en compréhension`, prompt: r`Soit $A = \{n \in \mathbb{N} \mid n \le 3\}$ et $B = \{n \in \mathbb{Z} \mid -1 \le n \le 1\}$. Combien d'éléments possède l'ensemble $A \times B$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Interprétation géométrique d'un produit fini`, prompt: r`Dans le plan repéré, l'ensemble $\{1\,;\,2\} \times \{3\}$ représente :`, type: "qcm", options: [r`deux points`, r`un segment`, r`un seul point`, r`trois points`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Couples d'un carré cartésien vérifiant une inégalité`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\}$. Combien de couples $(a\,;\,b)$ de $A \times A$ vérifient $a < b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Condition d'égalité entre $A \times B$ et $B \times A$`, prompt: r`Soit $A$ et $B$ deux ensembles non vides. À quelle condition a-t-on $A \times B = B \times A$ ?`, type: "qcm", options: [r`$A = B$`, r`$A \subset B$`, r`$B \subset A$`, r`$A \cap B = \varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vraies affirmations sur $\mathbb{R}^2$ et $\mathbb{N}^2$`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$`, r`$(2\,;\,-3) \in \mathbb{R}^2$`, r`$\mathbb{R} \subset \mathbb{R}^2$`, r`$(0\,;\,0) \in \mathbb{N}^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Couples d'un carré cartésien de somme imposée`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\,;\,4\}$. Combien de couples $(a\,;\,b)$ de $A \times A$ vérifient $a + b = 5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Produit cartésien par l'ensemble vide`, prompt: r`Soit $A$ un ensemble non vide. À quoi est égal l'ensemble $A \times \varnothing$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$A$`, r`$\{(\varnothing\,;\,\varnothing)\}$`, r`$\{a \in A\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Couples d'un carré cartésien ayant deux coordonnées distinctes`, prompt: r`Soit $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Combien de couples $(a\,;\,b)$ de $A \times A$ vérifient $a \neq b$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
  ],
  "2nde-logique-p2-s0": [
    { title: r`Lire une intersection`, prompt: r`On considère $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$, $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$A \subset B$`, r`$A \cap B = \{1\,;\,2\}$`, r`$A \cap B = \{3\,;\,4\}$`, r`$A \cup B = E$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cardinal d'une différence`, prompt: r`Soit $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$. Combien d'éléments contient l'ensemble $A \setminus B$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Complémentaire d'une partie`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, on pose $A = \{3\,;\,6\,;\,9\,;\,12\}$. Quelle proposition donne exactement le complémentaire $\overline{A}$ de $A$ dans $E$ ?`, type: "qcm", options: [r`$\{3\,;\,6\,;\,9\,;\,12\}$`, r`$\{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\,;\,11\}$`, r`$\{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\}$`, r`$\{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\,;\,11\,;\,12\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Traduire une inclusion par une réunion`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$. On suppose que $A \subset B$. Vrai ou faux : l'égalité $A \cup B = B$ est alors toujours vraie ? Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Compter les éléments du complémentaire`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,15\}$, on note $A$ l'ensemble des multiples de $4$ appartenant à $E$. Combien d'éléments contient $\overline{A}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Différence entre nombres pairs et multiples de trois`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, $A$ est l'ensemble des nombres pairs de $E$ et $B$ l'ensemble des multiples de $3$ de $E$. Quelle proposition donne l'ensemble $A \setminus B$ ?`, type: "qcm", options: [r`$\{6\}$`, r`$\{2\,;\,4\,;\,6\,;\,8\,;\,10\}$`, r`$\{3\,;\,9\}$`, r`$\{2\,;\,4\,;\,8\,;\,10\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reconnaître les vraies égalités ensemblistes`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$. Parmi les quatre propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A \cap B = \{4\,;\,5\,;\,6\}$`, r`$A \subset B$`, r`$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$`, r`$\overline{B} \subset \overline{A}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Tester l'égalité entre une différence et un ensemble`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B = \{2\,;\,3\,;\,4\}$. L'égalité $A \setminus B = A$ est-elle vraie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Nombres pairs privés des multiples de quatre`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,20\}$, on pose $A = \{n \in E \mid n \text{ est multiple de } 4\}$ et $B = \{n \in E \mid n \text{ est pair}\}$. Combien d'éléments contient l'ensemble $B \setminus A$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Traduire une différence avec le complémentaire`, prompt: r`Pour toutes parties $A$ et $B$ d'un ensemble $E$, quelle égalité traduit correctement la définition de la différence $A \setminus B$ ?`, type: "qcm", options: [r`$A \setminus B = A \cap \overline{B}$`, r`$A \setminus B = A \cap B$`, r`$A \setminus B = \overline{A} \cap B$`, r`$A \setminus B = A \cup \overline{B}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Repérer l'équivalence fausse`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$. Laquelle des quatre équivalences suivantes est fausse ?`, type: "qcm", options: [r`$A \subset B \iff A \cap B = A$`, r`$A \subset B \iff A \cup B = B$`, r`$A \subset B \iff \overline{A} \subset \overline{B}$`, r`$A \subset B \iff \overline{B} \subset \overline{A}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Étudiants ayant validé maths sans physique`, prompt: r`Dans un groupe de $12$ étudiants numérotés de $1$ à $12$, $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ est l'ensemble de ceux qui ont validé le module de maths et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$ celui de ceux qui ont validé le module de physique. Combien d'étudiants ont validé le module de maths sans valider celui de physique ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Déduire une intersection vide d'une égalité`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$ telles que $A \setminus B = A$. Que peut-on en déduire pour l'ensemble $A \cap B$ ? Répondre par « vide » si cet ensemble est vide, ou par « non vide » dans le cas contraire.`, type: "short", answer: { type: "short", accepted: ["vide", "ensemble vide"] }, difficulty: 3 },
    { title: r`Trouver le plus grand entier pour une inclusion`, prompt: r`Soit $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$ et $B = \{1\,;\,2\,;\,3\,;\,4\}$. Pour un entier $m$ compris entre $0$ et $10$, on pose $A_m = \{x \in E \mid 1 \le x \le m\}$ (avec $A_0 = \varnothing$). Quel est le plus grand entier $m$ tel que $A_m \subset B$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Chaîne de deux inclusions`, prompt: r`Soit $A$, $B$ et $C$ trois parties d'un ensemble $E$ telles que $A \subset B$ et $B \subset C$. Parmi les quatre propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A \subset C$`, r`$A \cup C = C$`, r`$A \cap C = A$`, r`$\overline{A} \subset \overline{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence d'une intersection et d'un ensemble de multiples`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, $B = \{2\,;\,4\,;\,6\,;\,8\,;\,10\,;\,12\}$ et $C = \{3\,;\,6\,;\,9\,;\,12\}$. Combien d'éléments contient l'ensemble $(A \cap B) \setminus C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Compter les parties contenant un ensemble donné`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\,;\,4\}$ et $A = \{1\,;\,2\}$. Combien de parties $B$ de $E$ vérifient $A \subset B$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Inclusion dépendant d'un paramètre entier`, prompt: r`Pour un entier $n \ge 1$, on pose $E_n = \{1\,;\,2\,;\,\ldots\,;\,2n\}$, $A_n = \{1\,;\,2\,;\,\ldots\,;\,n\}$ et $B_n = \{n\,;\,n+1\,;\,\ldots\,;\,2n\}$. Combien d'entiers $n \ge 1$ vérifient $A_n \subset B_n$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Inclusions et opérations : généralisation`, prompt: r`Soit $A$, $B$, $C$ et $D$ quatre parties d'un ensemble $E$ telles que $A \subset B$ et $C \subset D$. Parmi les propositions suivantes, lesquelles sont toujours vraies ?`, type: "multi", options: [r`$A \cup C \subset B \cup D$`, r`$A \cap C \subset B \cap D$`, r`$\overline{B} \subset \overline{A}$`, r`$\overline{B} \subset \overline{C}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre minimal d'éléments à retirer d'une réunion`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,9\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$. On note $C = A \cup B$. Quel est le nombre minimal d'éléments qu'il faut retirer de $C$ pour obtenir une partie $D \subset C$ telle que $D \subset A \cap B$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "2nde-logique-p2-s1": [
    { title: r`Complémentaire d'une intersection`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$, on pose $A = \{1\,;\,2\,;\,3\}$ et $B = \{2\,;\,3\,;\,4\,;\,5\}$. Quel ensemble est égal à $\overline{A \cap B}$ ?`, type: "qcm", options: [r`$\{6\,;\,7\,;\,8\}$`, r`$\{1\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$`, r`$\{2\,;\,3\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cardinal d'une intersection de complémentaires`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. Combien d'éléments contient l'ensemble $\overline{A} \cap \overline{B}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Compléter une loi de De Morgan`, prompt: r`Dans l'égalité $\overline{A \cup B} = \overline{A} \ldots \overline{B}$, faut-il compléter par une intersection ou par une réunion ? Répondre par « intersection » ou par « réunion ».`, type: "short", answer: { type: "short", accepted: ["intersection"] }, difficulty: 1 },
    { title: r`Reconnaître une loi de De Morgan`, prompt: r`Pour toutes parties $A$ et $B$ d'un ensemble $E$, quelle égalité est toujours vraie ?`, type: "qcm", options: [r`$\overline{A \cap B} = \overline{A} \cap \overline{B}$`, r`$\overline{A \cup B} = \overline{A} \cup \overline{B}$`, r`$\overline{A \cap B} = \overline{A} \cup \overline{B}$`, r`$A \cap B = \overline{A} \cup \overline{B}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cardinal d'une réunion de complémentaires`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,9\}$, on pose $A = \{1\,;\,2\,;\,3\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. Combien d'éléments contient l'ensemble $\overline{A} \cup \overline{B}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Simplifier un complémentaire de réunion`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$. À quel ensemble est égal $\overline{\overline{A} \cup B}$ ?`, type: "qcm", options: [r`$A \cup \overline{B}$`, r`$\overline{A} \cap B$`, r`$A \cap B$`, r`$A \cap \overline{B}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier les deux lois sur un exemple`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{2\,;\,3\,;\,4\,;\,5\}$. Parmi les quatre égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overline{A \cap B} = \{1\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$`, r`$\overline{A \cup B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$`, r`$\overline{A} \cup \overline{B} = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$`, r`$\overline{A} \cap \overline{B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Tester l'appartenance d'un élément`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. L'élément $7$ appartient-il à l'ensemble $\overline{A} \cup \overline{B}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Nombres ni pairs ni multiples de trois`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,15\}$, $A$ est l'ensemble des nombres pairs de $E$ et $B$ l'ensemble des multiples de $3$ de $E$. Combien d'éléments contient l'ensemble $\overline{A} \cap \overline{B}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Nier une conjonction`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$ et $x$ un élément de $E$. Quelle proposition est la négation de « $x \in A$ et $x \in B$ » ?`, type: "qcm", options: [r`$x \notin A$ et $x \notin B$`, r`$x \in A$ ou $x \in B$`, r`$x \notin A$ ou $x \notin B$`, r`$x \in A$ et $x \notin B$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Critiquer une négation erronée`, prompt: r`Un élève affirme : « Si $x \notin A \cap B$, alors $x \notin A$ et $x \notin B$. » Quelle proposition critique correctement cette affirmation ?`, type: "qcm", options: [r`L'affirmation est correcte : il faut que $x$ n'appartienne à aucun des deux ensembles.`, r`Elle est fausse : $x \notin A \cap B$ signifie $x \notin A$ ou $x \notin B$.`, r`Elle est fausse : $x \notin A \cap B$ signifie $x \in A \setminus B$.`, r`Elle est fausse : $x \notin A \cap B$ signifie $x \notin A \cup B$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Livres ni en français ni disponibles`, prompt: r`Une bibliothèque possède $12$ livres numérotés de $1$ à $12$. L'ensemble $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ est celui des livres écrits en français et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$ celui des livres actuellement disponibles. Combien de livres ne sont ni en français ni disponibles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Conséquence de $A \cup B = E$`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$ telles que $A \cup B = E$. Que peut-on dire de l'ensemble $\overline{A} \cap \overline{B}$ ? Répondre par « vide » si cet ensemble est vide, ou par « non vide » dans le cas contraire.`, type: "short", answer: { type: "short", accepted: ["vide", "ensemble vide"] }, difficulty: 3 },
    { title: r`Compter après une double application de De Morgan`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Combien d'éléments contient l'ensemble $\overline{\overline{A} \cup B}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Calculer un complémentaire d'intersection de complémentaires`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. Quel ensemble est égal à $\overline{\overline{A} \cap \overline{B}}$ ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$`, r`$\{3\,;\,4\}$`, r`$\{1\,;\,2\,;\,5\,;\,6\}$`, r`$\{7\,;\,8\,;\,9\,;\,10\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Justifier une implication de la démonstration de De Morgan`, prompt: r`On veut démontrer l'égalité $\overline{A \cap B} = \overline{A} \cup \overline{B}$ par double inclusion. Quelle justification prouve correctement que si $x \in \overline{A \cap B}$, alors $x \in \overline{A} \cup \overline{B}$ ?`, type: "qcm", options: [r`$x \in \overline{A \cap B}$ signifie $x \in A \cap B$, donc $x \in \overline{A} \cup \overline{B}$.`, r`$x \in \overline{A \cap B}$ signifie $x \notin A$ et $x \notin B$, donc $x \in \overline{A} \cup \overline{B}$.`, r`$x \in \overline{A \cap B}$ signifie $x \notin A \cap B$, donc $x \notin A$ ou $x \notin B$, c'est-à-dire $x \in \overline{A} \cup \overline{B}$.`, r`$x \in \overline{A \cap B}$ signifie $x \notin A \cup B$, donc $x \in \overline{A} \cap \overline{B}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Identités obtenues par De Morgan et double complémentaire`, prompt: r`Pour toutes parties $A$ et $B$ d'un ensemble $E$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overline{\overline{A} \cup \overline{B}} = A \cap B$`, r`$\overline{\overline{A} \cap \overline{B}} = A \cup B$`, r`$\overline{\overline{A} \cup B} = A \cap \overline{B}$`, r`$\overline{A \cup \overline{B}} = \overline{A} \cup B$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Compter les éléments d'une réunion de complémentaires`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,30\}$, $A$ est l'ensemble des multiples de $2$ de $E$ et $B$ l'ensemble des multiples de $3$ de $E$. Combien d'éléments contient l'ensemble $\overline{A} \cup \overline{B}$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Conséquence ensembliste d'une inclusion de complémentaire`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$ telles que $\overline{A} \subset B$. Que vaut alors $A \cup B$ ? Répondre par « E » si cette réunion est égale à $E$, ou par « A » ou par « B » dans les autres cas.`, type: "short", answer: { type: "short", accepted: ["E"] }, difficulty: 4 },
    { title: r`Double complémentaire d'une réunion de complémentaires`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,18\}$, on pose $A = \{1\,;\,2\,;\,\ldots\,;\,12\}$ et $B = \{8\,;\,9\,;\,\ldots\,;\,18\}$. Combien d'éléments contient l'ensemble $\overline{\overline{A} \cup \overline{B}}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "2nde-logique-p2-s2": [
    { title: r`Développer une intersection sur une réunion`, prompt: r`Pour toutes parties $A$, $B$ et $C$ d'un ensemble $E$, à quoi est égal l'ensemble $A \cap (B \cup C)$ ?`, type: "qcm", options: [r`$(A \cup B) \cap (A \cup C)$`, r`$(A \cap B) \cap (A \cap C)$`, r`$(A \cap B) \cup (A \cap C)$`, r`$(A \cup B) \cup (A \cup C)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cardinal d'une intersection avec une réunion`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,6\}$, on pose $A = \{1\,;\,2\,;\,3\}$, $B = \{2\,;\,3\,;\,4\}$ et $C = \{3\,;\,4\,;\,5\}$. Combien d'éléments contient l'ensemble $A \cap (B \cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Identifier la loi de distributivité`, prompt: r`L'égalité $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ exprime-t-elle la distributivité de la réunion sur l'intersection ou de l'intersection sur la réunion ? Répondre par « réunion » ou par « intersection ».`, type: "short", answer: { type: "short", accepted: ["réunion"] }, difficulty: 1 },
    { title: r`Traduire une condition logique avec « et » et « ou »`, prompt: r`Soit $x$ un élément d'un ensemble $E$ et $A$, $B$, $C$ trois parties de $E$. La condition « $x \in A$ et ($x \in B$ ou $x \in C$) » équivaut à :`, type: "qcm", options: [r`$x \in A \cap (B \cup C)$`, r`$x \in (A \cap B) \cup C$`, r`$x \in A \cup (B \cap C)$`, r`$x \in (A \cap B) \cap (A \cap C)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cardinal d'une réunion avec une intersection`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,7\}$, on pose $A = \{1\,;\,2\,;\,3\}$, $B = \{2\,;\,4\,;\,6\}$ et $C = \{4\,;\,5\}$. Combien d'éléments contient l'ensemble $A \cup (B \cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Calculer une intersection avec une réunion`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\}$, $B = \{3\,;\,4\,;\,5\}$ et $C = \{4\,;\,5\,;\,6\}$. Quel ensemble est égal à $A \cap (B \cup C)$ ?`, type: "qcm", options: [r`$\{3\,;\,4\,;\,5\}$`, r`$\{3\,;\,4\}$`, r`$\{4\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vérifier les deux lois sur un même exemple`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\}$, $B = \{2\,;\,3\,;\,5\,;\,6\}$ et $C = \{3\,;\,4\,;\,6\,;\,7\}$. Parmi les quatre égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A \cap (B \cup C) = \{2\,;\,3\,;\,4\}$`, r`$A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\,;\,6\}$`, r`$A \cap (B \cup C) = \{3\,;\,4\}$`, r`$(A \cup B) \cap (A \cup C) = \{1\,;\,2\,;\,3\,;\,4\}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Utiliser la distributivité à l'envers`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, $B = \{3\,;\,4\,;\,5\,;\,6\}$ et $C = \{5\,;\,6\,;\,7\,;\,8\}$. Combien d'éléments contient l'ensemble $(A \cup B) \cap (A \cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Factoriser une condition logique`, prompt: r`Soit $x$ un élément d'un ensemble $E$ et $A$, $B$, $C$ trois parties de $E$. La condition « ($x \in A$ et $x \in B$) ou ($x \in A$ et $x \in C$) » équivaut à :`, type: "qcm", options: [r`$x \in (A \cap B) \cup C$`, r`$x \in A \cup (B \cap C)$`, r`$x \in A \cap (B \cap C)$`, r`$x \in A \cap (B \cup C)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Repérer une fausse distributivité`, prompt: r`Vrai ou faux : pour toutes parties $A$, $B$ et $C$ d'un ensemble $E$, on a l'égalité $A \cup (B \cap C) = (A \cup B) \cap C$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Calculer une intersection de deux réunions`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, on donne $A = \{1\,;\,2\,;\,3\,;\,4\}$, $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $C = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Quel ensemble est égal à $(A \cup B) \cap (A \cup C)$ ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,3\,;\,4\}$`, r`$\{6\,;\,7\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,6\,;\,7\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compter avec des intervalles entiers`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,20\}$, on pose $A = \{1\,;\,2\,;\,\ldots\,;\,10\}$, $B = \{5\,;\,6\,;\,\ldots\,;\,15\}$ et $C = \{10\,;\,11\,;\,\ldots\,;\,20\}$. Combien d'éléments contient l'ensemble $(A \cap B) \cup (A \cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Échanger intersection et réunion`, prompt: r`Vrai ou faux : en échangeant les symboles $\cap$ et $\cup$ dans l'égalité $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$, on obtient encore une égalité vraie pour toutes parties $A$, $B$ et $C$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Compter un complémentaire d'intersection`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, on pose $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$ et $C = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Combien d'éléments contient l'ensemble $\overline{A \cap (B \cup C)}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Analyser une erreur de distributivité`, prompt: r`Un élève écrit : $A \cap (B \cup C) = (A \cap B) \cup C$. Quelle phrase explique correctement son erreur ?`, type: "qcm", options: [r`Il a appliqué la distributivité de la réunion sur l'intersection au lieu de celle de l'intersection sur la réunion, et il faut écrire $A \cap (B \cup C) = (A \cup B) \cap (A \cup C)$.`, r`Il a oublié de distribuer l'intersection sur $C$ : le second membre correct est $(A \cap B) \cup (A \cap C)$.`, r`Il n'y a aucune erreur : l'égalité est vraie pour toutes parties $A$, $B$ et $C$.`, r`Il a confondu la réunion avec le complémentaire : le second membre correct est $(A \cap B) \cup \overline{C}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Compter des nombres pairs divisibles par trois ou par cinq`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,30\}$, $A$ est l'ensemble des multiples de $2$ de $E$, $B$ l'ensemble des multiples de $3$ de $E$ et $C$ l'ensemble des multiples de $5$ de $E$. Combien d'éléments contient l'ensemble $A \cap (B \cup C)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Utiliser la distributivité et De Morgan`, prompt: r`Pour toutes parties $A$, $B$ et $C$ d'un ensemble $E$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$`, r`$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$`, r`$\overline{A \cap (B \cup C)} = \overline{A} \cup (\overline{B} \cap \overline{C})$`, r`$\overline{A \cap (B \cup C)} = \overline{A} \cap (\overline{B} \cup \overline{C})$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trouver le paramètre donnant cinq éléments`, prompt: r`Pour un entier $n$ tel que $3 \le n \le 9$, on pose $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, $A = \{1\,;\,2\,;\,\ldots\,;\,n\}$, $B = \{1\,;\,2\,;\,3\,;\,4\}$ et $C = \{4\,;\,5\,;\,6\}$. Pour quelle valeur de $n$ l'ensemble $A \cap (B \cup C)$ contient-il exactement $5$ éléments ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Compter avec un complémentaire de réunion`, prompt: r`Dans $E = \{1\,;\,2\,;\,\ldots\,;\,16\}$, on pose $A = \{1\,;\,2\,;\,\ldots\,;\,8\}$, $B$ l'ensemble des nombres pairs de $E$ et $C$ l'ensemble des multiples de $3$ de $E$. Combien d'éléments contient l'ensemble $A \cap \overline{B \cup C}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Caractériser une égalité avec un membre incomplet`, prompt: r`Soit $A$, $B$ et $C$ trois parties d'un ensemble $E$. On a l'égalité $A \cap (B \cup C) = (A \cap B) \cup C$ si et seulement si :`, type: "qcm", options: [r`$A \subset C$`, r`$B \subset A$`, r`$C \subset A$`, r`$A \cap B = \varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
  ],
  "2nde-logique-p3-s0": [
    { title: r`Reconnaître une proposition`, prompt: r`Parmi les phrases suivantes, laquelle est une proposition au sens logique, c'est-à-dire un énoncé qui est soit vrai, soit faux ?`, type: "qcm", options: [r`$x > 2$`, r`$5$ est premier`, r`$x$ est pair`, r`Soit $x$ un réel.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de vérité de « 7 est pair »`, prompt: r`La proposition « $7$ est pair » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 1 },
    { title: r`Disjonction avec une proposition fausse`, prompt: r`Soient $P$ et $Q$ deux propositions, avec $P$ vraie et $Q$ fausse. La proposition « $P$ ou $Q$ » est :`, type: "qcm", options: [r`Vraie`, r`Fausse`, r`Ni vraie ni fausse`, r`On ne peut pas savoir`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Règles de vérité des connecteurs`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ est fausse.`, r`« $P$ ou $Q$ » est vraie si et seulement si l'une au moins des deux propositions est vraie.`, r`« $P$ et $Q$ » est vraie dès qu'une des deux propositions est vraie.`, r`« $P \Leftrightarrow Q$ » est vraie lorsque $P$ et $Q$ ont la même valeur de vérité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Nombre de lignes d'une table de vérité`, prompt: r`Combien de lignes comporte la table de vérité d'une proposition construite à partir de deux propositions $P$ et $Q$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Implication entre deux énoncés arithmétiques`, prompt: r`On considère les propositions $P$ : « $12$ est divisible par $3$ » et $Q$ : « $12$ est divisible par $5$ ». Parmi les propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$P \Rightarrow Q$`, r`$Q \Rightarrow P$`, r`$P \Leftrightarrow Q$`, r`$\overline{P}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Implications et équivalences avec des inégalités`, prompt: r`Pour un réel $x$, on note $P$ : « $x > 2$ » et $Q$ : « $x > 5$ ». Parmi les propositions suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$P \Rightarrow Q$`, r`$Q \Rightarrow P$`, r`« $P$ et $Q$ » est équivalente à $Q$.`, r`« $P$ ou $Q$ » est équivalente à $P$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Disjonction de deux inégalités`, prompt: r`La proposition « $2 \le 3$ ou $3 \le 2$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 2 },
    { title: r`Lignes fausses d'une implication`, prompt: r`Combien de lignes de la table de vérité de $P \Rightarrow Q$ donnent la valeur fausse ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Toujours vrai ou toujours faux`, prompt: r`Soit $P$ une proposition. La proposition « $P$ ou $\overline{P}$ » est :`, type: "qcm", options: [r`Toujours vraie`, r`Toujours fausse`, r`Vraie seulement lorsque $P$ est vraie`, r`Équivalente à $P$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés générales de l'implication`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les affirmations suivantes, lesquelles sont vraies pour toutes propositions $P$ et $Q$ ?`, type: "multi", options: [r`Si $P$ est fausse, alors $P \Rightarrow Q$ est vraie.`, r`Si $Q$ est fausse, alors $P \Rightarrow Q$ est fausse.`, r`$P \Rightarrow Q$ est fausse si et seulement si $P$ est vraie et $Q$ est fausse.`, r`$P \Rightarrow Q$ et $Q \Rightarrow P$ ont toujours la même valeur de vérité.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Lancer de dé et conjonction`, prompt: r`On lance un dé cubique équilibré dont les faces sont numérotées de $1$ à $6$. On note $P$ : « le résultat est pair » et $Q$ : « le résultat est un multiple de $3$ ». Combien de résultats rendent la proposition « $P$ et $Q$ » vraie ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Repérer la situation qui rend une règle fausse`, prompt: r`Une règle affichée dans un lycée indique : « Si un élève a la moyenne, alors il est reçu. » Parmi les situations suivantes, laquelle rend cette règle fausse ?`, type: "qcm", options: [r`Un élève a la moyenne et il est reçu.`, r`Un élève n'a pas la moyenne et il est reçu.`, r`Un élève a la moyenne et il n'est pas reçu.`, r`Un élève n'a pas la moyenne et il n'est pas reçu.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parité de $n$ et de $n^2$`, prompt: r`Soit $n$ un entier naturel. On note $P$ : « $n$ est impair » et $Q$ : « $n^2$ est impair ». L'équivalence $P \Leftrightarrow Q$ est vraie :`, type: "qcm", options: [r`Pour aucun entier naturel $n$.`, r`Seulement pour $n = 1$.`, r`Seulement lorsque $n$ est pair.`, r`Pour tout entier naturel $n$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Implication fausse avec une proposition vraie`, prompt: r`On note $P$ : « $4$ est pair » et $Q$ : « $4$ est multiple de $3$ ». La proposition « $P \Rightarrow Q$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 3 },
    { title: r`Trois propositions et transitivité`, prompt: r`Soient $P$, $Q$ et $R$ trois propositions. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P$ est vraie, alors « $P$ ou $Q$ » est vraie.`, r`Si « $P$ ou $Q$ » est vraie, alors « $P$ et $Q$ » est vraie.`, r`Si $P \Rightarrow Q$ et $Q \Rightarrow R$ sont vraies, alors $P \Rightarrow R$ est vraie.`, r`Si $P \Rightarrow Q$ est vraie, alors $Q \Rightarrow P$ est vraie.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Table de vérité d'une implication composée`, prompt: r`Combien de lignes de la table de vérité de la proposition $(P \Rightarrow Q) \Rightarrow (P \text{ et } Q)$ donnent la valeur vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reconnaître une équivalence sous forme de double implication`, prompt: r`On considère la proposition $R$ : « $(P \Rightarrow Q)$ et $(Q \Rightarrow P)$ ». Laquelle des propositions suivantes est équivalente à $R$ ?`, type: "qcm", options: [r`$P \Rightarrow Q$`, r`$P$ et $Q$`, r`$P \Leftrightarrow Q$`, r`$\overline{P}$ ou $\overline{Q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les lignes fausses avec trois propositions`, prompt: r`Combien de lignes de la table de vérité de la proposition $P \Rightarrow (Q \text{ ou } R)$ donnent la valeur fausse ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Identifier le connecteur faussé dans un seul cas`, prompt: r`Parmi les quatre connecteurs « et », « ou », « $\Rightarrow$ » (implication) et « $\Leftrightarrow$ » (équivalence), lequel est le seul dont la proposition correspondante est fausse dans exactement un cas sur quatre ?`, type: "short", answer: { type: "short", accepted: ["implication", "l'implication"] }, difficulty: 4 },
  ],
  "2nde-logique-p3-s1": [
    { title: r`Traduire « pour tout réel » avec le symbole $\forall$`, prompt: r`Parmi les écritures suivantes, laquelle traduit la phrase « pour tout réel $x$, $x^2 \ge 0$ » ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 \ge 0$`, r`$\exists x \in \mathbb{R},\ x^2 \ge 0$`, r`$\forall x \in \mathbb{R},\ x^2 > 0$`, r`$\exists!\, x \in \mathbb{R},\ x^2 \ge 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Traduire le symbole $\exists$ en français`, prompt: r`Quel mot ou groupe de mots français correspond au symbole $\exists$ dans l'écriture $\exists x \in E,\ P(x)$ ?`, type: "short", answer: { type: "short", accepted: ["il existe", "existe"] }, difficulty: 1 },
    { title: r`Traduire « il existe un réel » en symboles`, prompt: r`La phrase « il existe un réel $x$ tel que $x^2 = 2$ » s'écrit :`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 = 2$`, r`$\exists!\, x \in \mathbb{R},\ x^2 = 2$`, r`$\exists x \in \mathbb{R},\ x^2 = 2$`, r`$\exists x \in \mathbb{R},\ x^2 \neq 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Signification des trois quantificateurs`, prompt: r`Soit $P(x)$ une propriété définie pour $x \in E$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in E,\ P(x)$ signifie que $P(x)$ est vraie pour chaque élément $x$ de $E$.`, r`$\exists x \in E,\ P(x)$ signifie qu'au moins un élément $x$ de $E$ vérifie $P(x)$.`, r`$\exists!\, x \in E,\ P(x)$ signifie qu'au moins deux éléments de $E$ vérifient $P(x)$.`, r`$\forall x \in E,\ P(x)$ est fausse dès qu'un seul élément de $E$ ne vérifie pas $P(x)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Existence d'un réel de carré négatif`, prompt: r`La proposition « $\exists x \in \mathbb{R},\ x^2 = -1$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 1 },
    { title: r`Valeur de vérité d'un énoncé universel`, prompt: r`La proposition « $\forall x \in \mathbb{R},\ x^2 \ge x$ » est :`, type: "qcm", options: [r`Vraie`, r`Fausse`, r`Vraie uniquement pour $x \ge 1$`, r`On ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les éléments qui vérifient une inégalité`, prompt: r`Pour $E = \{0\,;\,1\,;\,2\,;\,3\}$, combien d'éléments $x$ de $E$ vérifient $x^2 \le 4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Unicité pour l'équation $x^2 = 9$`, prompt: r`La proposition « $\exists!\, x \in \mathbb{R},\ x^2 = 9$ » est :`, type: "qcm", options: [r`Vraie`, r`Vraie seulement lorsque $x \ge 0$`, r`Fausse car aucun réel ne vérifie $x^2 = 9$`, r`Fausse car deux réels vérifient $x^2 = 9$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quantifications sur un ensemble fini`, prompt: r`Pour $E = \{1\,;\,2\,;\,3\,;\,4\}$, parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in E,\ x \le 4$`, r`$\exists x \in E,\ x = 5$`, r`$\exists!\, x \in E,\ x^2 = 4$`, r`$\forall x \in E,\ x \ge 2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Solutions de $x^2 = 4$ dans un ensemble donné`, prompt: r`Pour $E = \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$, combien d'éléments $x$ de $E$ vérifient $x^2 = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Justifier correctement un énoncé universel`, prompt: r`La proposition « $\forall x \in \mathbb{R},\ x^2 + 1 > 0$ » est vraie. Laquelle des justifications suivantes est correcte ?`, type: "qcm", options: [r`Il suffit de vérifier l'inégalité pour $x = 0$.`, r`Pour tout réel $x$, $x^2 \ge 0$ donc $x^2 + 1 \ge 1 > 0$.`, r`L'inégalité est vraie pour $x = 1$, donc pour tout réel $x$.`, r`Il existe un réel $x$ tel que $x^2 + 1 > 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propositions quantifiées sur les entiers naturels`, prompt: r`Soit $n$ un entier naturel. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\exists n \in \mathbb{N},\ n^2 = n$`, r`$\forall n \in \mathbb{N},\ n^2 \ge n$`, r`$\exists!\, n \in \mathbb{N},\ n^2 = n$`, r`$\forall n \in \mathbb{N},\ n^2 > n$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Unicité de la solution d'une équation du premier degré`, prompt: r`La proposition « $\exists!\, x \in \mathbb{R},\ 2x + 3 = 0$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 3 },
    { title: r`Reconnaître « il existe un unique élève »`, prompt: r`Un professeur annonce : « Il existe un unique élève de la classe qui a obtenu la note maximale. » Parmi les situations suivantes, laquelle rend cette annonce vraie ?`, type: "qcm", options: [r`Aucun élève n'a obtenu la note maximale.`, r`Tous les élèves ont obtenu la note maximale.`, r`Exactement un élève a obtenu la note maximale.`, r`Au moins deux élèves ont obtenu la note maximale.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Unicité de la solution dans $\mathbb{N}$`, prompt: r`Combien d'entiers naturels $n$ vérifient $n^2 = 16$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Étude quantifiée d'une équation du second degré`, prompt: r`Pour un réel $x$, on pose $P(x)$ : « $x^2 - 3x + 2 = 0$ ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\exists x \in \mathbb{R},\ P(x)$`, r`$\exists!\, x \in \mathbb{R},\ P(x)$`, r`$\forall x \in \mathbb{R},\ P(x)$`, r`Les réels $x$ tels que $P(x)$ sont exactement $1$ et $2$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Paramètre et existence unique`, prompt: r`On considère la proposition « $\exists!\, x \in \mathbb{R},\ ax + 1 = 0$ », où $a$ est un réel. Combien y a-t-il de valeurs de $a$ pour lesquelles cette proposition est fausse ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Existence unique des racines carrées`, prompt: r`Pour un réel $a$, on considère la proposition « $\exists!\, x \in \mathbb{R},\ x^2 = a$ ». Pour quelles valeurs de $a$ cette proposition est-elle vraie ?`, type: "qcm", options: [r`$a = 0$`, r`$a > 0$`, r`$a \ge 0$`, r`Pour tout réel $a$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Unicité dans $\mathbb{Z}$ et non dans $\mathbb{N}$`, prompt: r`La proposition « $\exists!\, n \in \mathbb{Z},\ n^2 = 25$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 4 },
    { title: r`Compter les solutions d'une équation bicarrée`, prompt: r`Combien de réels $x$ vérifient l'équation $x^4 - 5x^2 + 4 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "2nde-logique-p3-s2": [
    { title: r`Nier un énoncé universel sur les carrés`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ x^2 \ge 0$ » est :`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x^2 < 0$`, r`$\forall x \in \mathbb{R},\ x^2 < 0$`, r`$\exists x \in \mathbb{R},\ x^2 \le 0$`, r`$\forall x \in \mathbb{R},\ x^2 > 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quantificateur obtenu en niant une existence`, prompt: r`Compléter : la négation de la proposition « $\exists x \in E,\ P(x)$ » s'écrit « ... $x \in E$, $\overline{P(x)}$ ». Donner le groupe de mots français attendu.`, type: "short", answer: { type: "short", accepted: ["pour tout", "pour tous", "quel que soit"] }, difficulty: 1 },
    { title: r`Nier une existence avec une égalité`, prompt: r`La négation de la proposition « $\exists x \in \mathbb{R},\ x^2 = -1$ » est :`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 = -1$`, r`$\forall x \in \mathbb{R},\ x^2 \neq -1$`, r`$\exists x \in \mathbb{R},\ x^2 \neq -1$`, r`$\forall x \in \mathbb{R},\ x^2 = 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plusieurs écritures d'une même négation`, prompt: r`Parmi les propositions suivantes, lesquelles sont la négation de « $\exists x \in \mathbb{R},\ x > 3$ » ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ x \le 3$`, r`$\forall x \in \mathbb{R},\ x < 3$`, r`$\forall x \in \mathbb{R},\ \text{non}(x > 3)$`, r`$\exists x \in \mathbb{R},\ x \le 3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Valeur de vérité de la négation de $x^2 \ge 1$`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ x^2 \ge 1$ » est « il existe un réel $x$ tel que $x^2 < 1$ ». Cette négation est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 1 },
    { title: r`Nier une inégalité stricte universelle`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ x + 1 > 0$ » est :`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x + 1 \le 0$`, r`$\exists x \in \mathbb{R},\ x + 1 < 0$`, r`$\exists x \in \mathbb{R},\ x + 1 \le 0$`, r`$\exists x \in \mathbb{R},\ x + 1 \ge 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Règles générales de négation des quantificateurs`, prompt: r`Soit $P(x)$ une propriété définie sur un ensemble $E$. Parmi les affirmations suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La négation de $\forall x \in E,\ P(x)$ est $\exists x \in E,\ \overline{P(x)}$.`, r`La négation de $\exists x \in E,\ P(x)$ est $\forall x \in E,\ \overline{P(x)}$.`, r`La négation de $\forall x \in E,\ P(x)$ est $\forall x \in E,\ \overline{P(x)}$.`, r`Nier une proposition quantifiée revient à échanger $\forall$ et $\exists$, puis à nier la propriété $P(x)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Contre-exemples sur un ensemble fini`, prompt: r`Soit $E = \{1\,;\,2\,;\,3\,;\,4\}$. Combien d'éléments $x$ de $E$ fournissent un contre-exemple à la proposition « $\forall x \in E,\ x^2 \le 9$ » ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Quelle proposition réfute un énoncé universel`, prompt: r`On considère la proposition « $\forall x \in \mathbb{R},\ x^2 > x$ ». Quelle proposition permet de prouver qu'elle est fausse ?`, type: "qcm", options: [r`Pour tout réel $x$, $x^2 \le x$.`, r`Il existe un réel $x$ tel que $x^2 > x$.`, r`Pour tout réel $x$, $x^2 = x$.`, r`Il existe un réel $x$ tel que $x^2 \le x$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur de vérité de la négation de $x^2 \neq 2$`, prompt: r`La proposition « $\forall x \in \mathbb{R},\ x^2 \neq 2$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 2 },
    { title: r`Nier une propriété de parité`, prompt: r`Soit $n$ un entier naturel. La négation de la proposition « $\forall n \in \mathbb{N},\ n^2 + n$ est pair » est :`, type: "qcm", options: [r`Pour tout entier naturel $n$, $n^2 + n$ est impair.`, r`Il existe un entier naturel $n$ tel que $n^2 + n$ est impair.`, r`Il existe un entier naturel $n$ tel que $n^2 + n$ est pair.`, r`Pour tout entier naturel $n$, $n^2 + n$ est pair.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vérifier des négations d'énoncés quantifiés`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de « $\forall x \in \mathbb{R},\ x \le x^2$ » est « $\exists x \in \mathbb{R},\ x > x^2$ ».`, r`La négation de « $\exists x \in \mathbb{R},\ x^2 < 0$ » est « $\forall x \in \mathbb{R},\ x^2 \ge 0$ ».`, r`La négation de « $\exists x \in \mathbb{R},\ x^2 = 2$ » est « $\exists x \in \mathbb{R},\ x^2 \neq 2$ ».`, r`La négation de « $\forall x \in \mathbb{R},\ x^2 \neq -1$ » est « $\exists x \in \mathbb{R},\ x^2 = -1$ ».`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur de vérité d'une négation avec un contre-exemple`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ x^2 \ge x$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 3 },
    { title: r`Nier une inégalité faisant intervenir une fonction`, prompt: r`Soit $f(x) = x^2 - 2x + 3$. La négation de la proposition « $\forall x \in \mathbb{R},\ f(x) \ge 2$ » est :`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ f(x) < 2$`, r`$\exists x \in \mathbb{R},\ f(x) \le 2$`, r`$\exists x \in \mathbb{R},\ f(x) < 2$`, r`$\forall x \in \mathbb{R},\ f(x) \ge 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les contre-exemples d'un énoncé universel`, prompt: r`On considère la proposition $R$ : « $\forall x \in \mathbb{R},\ x^2 - 4x + 5 > 0$ ». Combien de réels $x$ sont des contre-exemples à $R$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Manipuler négation et intervalle`, prompt: r`Soit $P(x)$ la propriété « $x^2 \le 4$ », pour $x \in \mathbb{R}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in [-2\,;\,2],\ P(x)$`, r`$\exists x \in \mathbb{R},\ \overline{P(x)}$`, r`$\forall x \in \mathbb{R},\ P(x)$`, r`La négation de $\exists x \in \mathbb{R},\ P(x)$ est $\exists x \in \mathbb{R},\ \overline{P(x)}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Négation d'une inégalité du second degré sur des entiers`, prompt: r`On note $P(x)$ : « $x^2 - 2x - 3 \le 0$ ». Parmi les entiers $x$ de l'ensemble $E = \{-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3\}$, combien vérifient $\overline{P(x)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nier deux quantificateurs successifs`, prompt: r`Laquelle des propositions suivantes est la négation de « $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y = 0$ » ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \neq 0$`, r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \neq 0$`, r`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \neq 0$`, r`$\exists x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de vérité de la négation de $x^2 = 4$`, prompt: r`La négation de la proposition « $\exists x \in \mathbb{R},\ x^2 = 4$ » est « $\forall x \in \mathbb{R},\ x^2 \neq 4$ ». Cette négation est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 4 },
    { title: r`Contre-exemples entiers à une inégalité`, prompt: r`Combien y a-t-il d'entiers $x$ de l'intervalle $[-4\,;\,4]$ qui sont des contre-exemples à la proposition « $\forall x \in [-4\,;\,4],\ x^2 \ge 2x$ » ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "2nde-logique-p3-s3": [
    { title: r`Négation d'une inégalité large`, prompt: r`La négation de la proposition « $x \le 3$ » est :`, type: "qcm", options: [r`$x < 3$`, r`$x > 3$`, r`$x \ge 3$`, r`$x \neq 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Négation d'une inégalité stricte`, prompt: r`La négation de la proposition « $x < 2$ » est « $x \ge 2$ ». Cette affirmation est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Nier une inégalité avec un nombre négatif`, prompt: r`La négation de la proposition « $x > -2$ » est :`, type: "qcm", options: [r`$x < -2$`, r`$x \ge -2$`, r`$x \le -2$`, r`$x = -2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lois de De Morgan pour la conjonction`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de « $P$ et $Q$ » ?`, type: "multi", options: [r`$\overline{P}$ ou $\overline{Q}$`, r`$\overline{P}$ et $\overline{Q}$`, r`$\overline{P \text{ ou } Q}$`, r`Au moins l'une des propositions $P$ ou $Q$ est fausse.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Compter les nombres qui vérifient une négation`, prompt: r`Parmi les nombres $-3\,;\,-1\,;\,0\,;\,2\,;\,4$, combien vérifient la négation de la proposition « $x > 0$ » ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Lois de De Morgan pour la disjonction`, prompt: r`La négation de la proposition « $P$ ou $Q$ » est :`, type: "qcm", options: [r`$\overline{P}$ et $\overline{Q}$`, r`$\overline{P}$ ou $\overline{Q}$`, r`$P$ et $Q$`, r`$\overline{P} \Rightarrow \overline{Q}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nier un encadrement strict à gauche`, prompt: r`Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de « $1 < x \le 4$ » ?`, type: "multi", options: [r`$x \le 1$ ou $x > 4$`, r`$x \le 1$ et $x > 4$`, r`$\text{non}(1 < x)$ ou $\text{non}(x \le 4)$`, r`$x < 1$ ou $x \ge 4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nier une disjonction de deux inégalités`, prompt: r`La négation de la proposition « $x \le 2$ ou $x > 5$ » est :`, type: "qcm", options: [r`$x > 2$ ou $x \le 5$`, r`$x > 2$ et $x \le 5$`, r`$x \ge 2$ et $x < 5$`, r`$x \le 2$ et $x > 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les entiers hors d'un intervalle`, prompt: r`Parmi les entiers de $1$ à $10$, combien vérifient la négation de la proposition « $3 \le x \le 7$ » ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Nier « tous les élèves ont réussi »`, prompt: r`On modélise « tous les élèves ont réussi » par « $\forall e \in E,\ R(e)$ », où $E$ est l'ensemble des élèves et $R(e)$ signifie « l'élève $e$ a réussi ». La négation de cette proposition est-elle « aucun élève n'a réussi » ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Nier une inégalité portant sur une fonction`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. La négation de la proposition « pour tout réel $x$, $f(x) \le 2$ » est :`, type: "qcm", options: [r`Pour tout réel $x$, $f(x) > 2$.`, r`Il existe un réel $x$ tel que $f(x) > 2$.`, r`Il existe un réel $x$ tel que $f(x) \ge 2$.`, r`Pour tout réel $x$, $f(x) \ge 2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Règles de négation des inégalités et des intervalles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La négation de « $x \le a$ » est « $x > a$ ».`, r`La négation de « $a < x < b$ » est « $x \le a$ ou $x \ge b$ ».`, r`La négation de « $x = y$ » est « $x \neq y$ ».`, r`La négation d'un intervalle est toujours un intervalle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Vérifier une négation sur un exemple`, prompt: r`La négation de la proposition « $2 \le x \le 5$ » est « $x < 2$ ou $x > 5$ ». Cette négation est-elle vérifiée par $x = 6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Nier un encadrement strict des deux côtés`, prompt: r`La négation de la proposition « $0 < x < 1$ » est :`, type: "qcm", options: [r`$0 \ge x \ge 1$`, r`$x < 0$ et $x > 1$`, r`$0 \le x \le 1$`, r`$x \le 0$ ou $x \ge 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Négation d'un encadrement de $x^2$`, prompt: r`On considère la proposition « $-1 < x^2 \le 4$ ». Parmi les entiers $x$ de $-5$ à $5$, combien vérifient la négation de cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`De Morgan et valeur de vérité d'une disjonction`, prompt: r`Soient $P$ et $Q$ deux propositions. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La négation de « $P$ ou $Q$ » est « $\overline{P}$ et $\overline{Q}$ ».`, r`La négation de « $P$ et $Q$ » est « $\overline{P}$ ou $\overline{Q}$ ».`, r`$\overline{P \text{ ou } Q}$ et $(\overline{P} \text{ ou } \overline{Q})$ sont équivalentes.`, r`Si $P$ et $Q$ sont toutes deux fausses, alors « $P$ ou $Q$ » est fausse.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nier un encadrement de valeur absolue`, prompt: r`Combien d'entiers $x$ de l'intervalle $[-6\,;\,6]$ vérifient la négation de la proposition « $1 \le \lvert x \rvert < 5$ » ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Négation d'une appartenance à un intervalle`, prompt: r`La négation de la proposition « $x \in [1\,;\,4]$ » est :`, type: "qcm", options: [r`$x \in ]-\infty\,;\,1[ \cup ]4\,;\,+\infty[$`, r`$x \in ]1\,;\,4[$`, r`$x \in ]-\infty\,;\,1] \cup [4\,;\,+\infty[$`, r`$x \in [1\,;\,4]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Repérer l'erreur sur la négation d'un $\forall$`, prompt: r`La négation de la proposition « $\forall x \in \mathbb{R},\ P(x)$ » est « $\forall x \in \mathbb{R},\ \text{non }P(x)$ ». Cette affirmation est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Négation d'un encadrement de $x^2 - 1$`, prompt: r`Soit $f(x) = x^2 - 1$. Combien d'entiers $x$ de l'intervalle $[-3\,;\,3]$ vérifient la négation de la proposition « $-1 \le f(x) \le 3$ » ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "2nde-logique-p4-s0": [
    { title: r`Repérer l'hypothèse d'une implication`, prompt: r`On considère l'implication : « Si $ABCD$ est un losange, alors ses diagonales sont perpendiculaires. » Quelle proposition est l'hypothèse de cette implication ?`, type: "qcm", options: [r`$ABCD$ a ses diagonales perpendiculaires`, r`$ABCD$ est un losange`, r`$ABCD$ n'est pas un losange`, r`$ABCD$ a ses diagonales de même longueur`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître une condition nécessaire`, prompt: r`Soit $P$ et $Q$ deux propositions. Dans l'implication $P \Rightarrow Q$, la proposition $Q$ est une condition ... pour $P$. Compléter par « nécessaire » ou « suffisante ».`, type: "short", answer: { type: "short", accepted: ["nécessaire"] }, difficulty: 1 },
    { title: r`Valeur de vérité d'une implication`, prompt: r`On sait que la proposition $P$ est vraie et que la proposition $Q$ est fausse. Que peut-on dire de l'implication $P \Rightarrow Q$ ?`, type: "qcm", options: [r`Elle est fausse`, r`Elle est vraie`, r`On ne peut pas déterminer sa valeur de vérité`, r`Elle est vraie puis fausse selon les cas`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Compter les cas où une implication est fausse`, prompt: r`Les propositions $P$ et $Q$ peuvent chacune être vraie ou fausse, ce qui donne quatre répartitions possibles. Pour combien de ces répartitions l'implication $P \Rightarrow Q$ est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Identifier hypothèse, conclusion et condition suffisante`, prompt: r`On considère l'implication : « Si un entier $n$ est divisible par $6$, alors $n$ est divisible par $3$. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'hypothèse de l'implication est « $n$ est divisible par $6$ »`, r`La conclusion de l'implication est « $n$ est divisible par $3$ »`, r`« $n$ est divisible par $3$ » est une condition suffisante pour que $n$ soit divisible par $6$`, r`« $n$ est divisible par $6$ » est une condition suffisante pour que $n$ soit divisible par $3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Tester une implication sur des valeurs`, prompt: r`On considère l'implication : « Si $x \le 2$, alors $x^2 \le 4$. » Pour quelle valeur de $x$ cette implication est-elle fausse ?`, type: "qcm", options: [r`$x = 0$`, r`$x = 3$`, r`$x = 2$`, r`$x = -3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Traduire « condition suffisante »`, prompt: r`L'affirmation « $P$ est une condition suffisante pour $Q$ » signifie que :`, type: "qcm", options: [r`il faut que $P$ soit vraie pour que $Q$ soit vraie`, r`il suffit que $P$ soit vraie pour que $Q$ soit vraie`, r`il suffit que $Q$ soit vraie pour que $P$ soit vraie`, r`$P$ et $Q$ sont nécessairement toutes les deux fausses`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Évaluer une implication quand l'hypothèse est fausse`, prompt: r`On sait que $P$ est fausse et que $Q$ est fausse. L'implication $P \Rightarrow Q$ est-elle vraie ? Répondre 1 si elle est vraie, 0 si elle est fausse.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Identifier les cas où l'implication est vraie`, prompt: r`Dans quels cas l'implication $P \Rightarrow Q$ est-elle vraie ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$P$ est vraie et $Q$ est vraie`, r`$P$ est vraie et $Q$ est fausse`, r`$P$ est fausse et $Q$ est vraie`, r`$P$ est fausse et $Q$ est fausse`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Reconnaître un contre-exemple à une affirmation`, prompt: r`Un élève affirme : « Si j'ai la moyenne à ce devoir, alors je serai félicité. » Pour montrer que cette affirmation est fausse, il faut trouver une situation où :`, type: "qcm", options: [r`l'élève a la moyenne et il est félicité`, r`l'élève n'a pas la moyenne et il est félicité`, r`l'élève a la moyenne et il n'est pas félicité`, r`l'élève n'a pas la moyenne et il n'est pas félicité`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Traduire une implication en conditions`, prompt: r`On considère l'implication : « Si $x = 2$, alors $x^2 = 4$. » Laquelle des phrases suivantes exprime la même chose que cette implication ?`, type: "qcm", options: [r`$x = 2$ est une condition nécessaire pour que $x^2 = 4$`, r`$x^2 = 4$ est une condition nécessaire pour que $x = 2$`, r`$x^2 = 4$ est une condition suffisante pour que $x = 2$`, r`$x = 2$ est une condition nécessaire et suffisante pour que $x^2 = 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Analyser les formulations d'une implication`, prompt: r`On considère l'implication : « Si un entier $n$ est divisible par $4$, alors $n$ est pair. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`« $n$ est pair » est une condition nécessaire pour que $n$ soit divisible par $4$`, r`« $n$ est divisible par $4$ » est une condition suffisante pour que $n$ soit pair`, r`Il suffit que $n$ soit pair pour que $n$ soit divisible par $4$`, r`Il est nécessaire que $n$ soit divisible par $4$ pour que $n$ soit pair`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Que déduire quand l'hypothèse est fausse ?`, prompt: r`On sait que l'implication $P \Rightarrow Q$ est vraie et que $P$ est fausse. Que peut-on dire de $Q$ ? Répondre 1 si $Q$ est certainement vraie, 2 si $Q$ est certainement fausse, 3 si on ne peut pas savoir.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Repérer la valeur de vérité d'une implication`, prompt: r`Un professeur écrit : « Si $x$ est un réel tel que $x^2 = 9$, alors $x = 3$. » Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'implication est vraie, car $3^2 = 9$`, r`L'implication est fausse, car $x = 3$ ne vérifie pas $x^2 = 9$`, r`L'implication est vraie, car l'équation $x^2 = 9$ admet une solution`, r`L'implication est fausse, car $x = -3$ vérifie $x^2 = 9$ sans vérifier $x = 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Traduire « il suffit » et « il faut »`, prompt: r`On considère l'énoncé : « Pour qu'un réel $x$ vérifie $x^2 > 4$, il suffit que $x > 2$. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`« $x > 2$ » est une condition suffisante pour que $x^2 > 4$`, r`« $x > 2$ » est une condition nécessaire pour que $x^2 > 4$`, r`« $x^2 > 4$ » est une condition nécessaire pour que $x > 2$`, r`« $x^2 > 4$ » est une condition suffisante pour que $x > 2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Déterminer un seuil pour qu'une implication soit toujours vraie`, prompt: r`On considère l'implication : « Si $x \ge m$, alors $x^2 \ge 16$. » Quelle est la plus petite valeur entière de $m$ pour laquelle cette implication est vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Étudier une implication composée`, prompt: r`Soit $P$ et $Q$ deux propositions. Dans lequel des cas suivants l'implication « Si ($P$ ou $Q$), alors $P$ » est-elle fausse ?`, type: "qcm", options: [r`$P$ est vraie et $Q$ est vraie`, r`$P$ est vraie et $Q$ est fausse`, r`$P$ est fausse et $Q$ est vraie`, r`$P$ est fausse et $Q$ est fausse`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vérifier quatre implications universelles`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $x^2 = 1$, alors $x = 1$`, r`Si $x \le -2$, alors $x^2 \ge 4$`, r`Si $1 \le x \le 2$, alors $1 \le x^2 \le 4$`, r`Si $x^2 \ge 9$, alors $x \ge 3$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Compter les contre-exemples à une implication`, prompt: r`Soit $n$ un entier naturel compris entre $1$ et $20$. On considère l'implication : « Si $n$ est un multiple de $3$, alors $n$ est un multiple de $9$. » Pour combien de valeurs de $n$ cette implication est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Comparer « il faut » et « il suffit »`, prompt: r`On considère les deux phrases suivantes : (1) « Pour qu'un entier soit divisible par $15$, il suffit qu'il soit divisible par $5$ et par $3$. » (2) « Pour qu'un entier soit divisible par $15$, il faut qu'il soit divisible par $5$ et par $3$. » Que peut-on dire ?`, type: "qcm", options: [r`La phrase (1) est vraie et la phrase (2) est fausse`, r`La phrase (1) est fausse et la phrase (2) est vraie`, r`Les deux phrases sont vraies`, r`Les deux phrases sont fausses`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
  ],
  "2nde-logique-p4-s1": [
    { title: r`Reconnaître la contraposée d'une implication`, prompt: r`On considère l'implication : « Si $n$ est un multiple de $12$, alors $n$ est un multiple de $4$. » Quelle est sa contraposée ?`, type: "qcm", options: [r`Si $n$ est un multiple de $4$, alors $n$ est un multiple de $12$`, r`Si $n$ n'est pas un multiple de $12$, alors $n$ n'est pas un multiple de $4$`, r`Si $n$ n'est pas un multiple de $4$, alors $n$ n'est pas un multiple de $12$`, r`$n$ n'est pas un multiple de $4$ ou $n$ est un multiple de $12$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écrire la contraposée d'une implication avec égalité`, prompt: r`La contraposée de l'implication « Si $x = 3$, alors $x^2 = 9$ » est :`, type: "qcm", options: [r`Si $x \neq 3$, alors $x^2 \neq 9$`, r`Si $x^2 = 9$, alors $x = 3$`, r`Si $x^2 = 9$, alors $x \neq 3$`, r`Si $x^2 \neq 9$, alors $x \neq 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Valeur de vérité de la contraposée`, prompt: r`L'implication $P \Rightarrow Q$ et sa contraposée $\overline{Q} \Rightarrow \overline{P}$ ont-elles toujours la même valeur de vérité ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Utiliser l'équivalence implication-contraposée`, prompt: r`L'implication $P \Rightarrow Q$ est fausse. Que peut-on dire de sa contraposée $\overline{Q} \Rightarrow \overline{P}$ ?`, type: "qcm", options: [r`Elle est vraie`, r`Elle est fausse`, r`Elle est parfois vraie, parfois fausse`, r`On ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminer un seuil dans une contraposée`, prompt: r`On considère l'implication : « Si $x > 7$, alors $x > 5$. » Sa contraposée s'écrit « Si $x \le a$, alors $x \le 7$. » Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Contraposée d'une implication avec inégalité stricte`, prompt: r`La contraposée de l'implication « Si $x \neq 2$, alors $x^2 \neq 4$ » est :`, type: "qcm", options: [r`Si $x^2 = 4$, alors $x = 2$`, r`Si $x = 2$, alors $x^2 = 4$`, r`Si $x^2 \neq 4$, alors $x \neq 2$`, r`Si $x = 2$, alors $x^2 \neq 4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Analyser la contraposée d'une implication connue`, prompt: r`On considère l'implication : « Si $x \ge 4$, alors $x^2 \ge 16$. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Sa contraposée est « si $x^2 < 16$, alors $x < 4$ »`, r`Sa contraposée est « si $x < 4$, alors $x^2 < 16$ »`, r`Sa contraposée a la même valeur de vérité que l'implication de départ`, r`L'implication de départ est fausse pour $x = -5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compléter une contraposée`, prompt: r`La contraposée de l'implication « Si $n$ est un multiple de $9$, alors $n$ est un multiple de $3$ » est « Si $n$ n'est pas un multiple de $3$, alors $n$ n'est pas un multiple de ... ». Par quel nombre faut-il compléter ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Conclusion d'un raisonnement par contraposée`, prompt: r`Pour démontrer que « si $n$ est pair, alors $n^2$ est pair » par contraposée, on suppose que $n^2$ est impair et on démontre que $n$ est ... . Compléter par « pair » ou « impair ».`, type: "short", answer: { type: "short", accepted: ["impair"] }, difficulty: 2 },
    { title: r`Réfuter une implication`, prompt: r`Pour réfuter l'implication « Si $x^2 = 4$, alors $x = 2$ », on peut exhiber :`, type: "qcm", options: [r`$x = 2$`, r`$x = -2$`, r`$x = 0$`, r`$x = 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Choisir la bonne contraposée pour démontrer`, prompt: r`On veut montrer que pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair. Par contraposée, il suffit de montrer que :`, type: "qcm", options: [r`si $n$ est pair, alors $n^2$ est pair`, r`si $n^2$ est impair, alors $n$ est impair`, r`si $n$ est impair, alors $n^2$ est impair`, r`si $n^2$ est pair, alors $n$ est impair`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reconnaître des contraposées correctes`, prompt: r`On considère l'implication : « Si $ABCD$ est un losange, alors ses diagonales sont perpendiculaires. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Sa contraposée est « si les diagonales de $ABCD$ ne sont pas perpendiculaires, alors $ABCD$ n'est pas un losange »`, r`La contraposée de « si $ABCD$ est un rectangle, alors ses diagonales ont la même longueur » est « si les diagonales de $ABCD$ n'ont pas la même longueur, alors $ABCD$ n'est pas un rectangle »`, r`La contraposée d'une implication fausse est toujours vraie`, r`La contraposée de « si $x \ge 3$, alors $x > 1$ » est « si $x \le 1$, alors $x < 3$ »`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Trouver un seuil pour une contraposée vraie`, prompt: r`Soit $m$ un réel. La contraposée de l'implication « Si $x \le 3$, alors $x \le m$ » est « Si $x > m$, alors $x > 3$ ». Quelle est la plus petite valeur de $m$ pour laquelle cette contraposée est vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Valeur de vérité d'une contraposée`, prompt: r`L'implication « Si $x^2 = 1$, alors $x = 1$ » est fausse. Que peut-on dire de sa contraposée « Si $x \neq 1$, alors $x^2 \neq 1$ » ?`, type: "qcm", options: [r`Elle est vraie`, r`Elle est fausse`, r`On ne peut pas déterminer sa valeur de vérité`, r`Elle est vraie uniquement pour $x = 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur de vérité de la contraposée d'une implication fausse`, prompt: r`Soit $P$ et $Q$ deux propositions. Si l'implication $P \Rightarrow Q$ est fausse, alors sa contraposée $\overline{Q} \Rightarrow \overline{P}$ est ... . Compléter par « vraie » ou « fausse ».`, type: "short", answer: { type: "short", accepted: ["fausse"] }, difficulty: 3 },
    { title: r`Compter les cas d'application d'une contraposée`, prompt: r`Soit $n$ un entier compris entre $1$ et $10$. On considère l'implication : « Si $n^2$ est impair, alors $n$ est impair. » Pour combien de valeurs de $n$ l'hypothèse de la contraposée de cette implication est-elle vérifiée ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reconnaître le raisonnement par contraposée`, prompt: r`On veut montrer que pour tout entier $n$, si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$. Par contraposée, il suffit de démontrer que :`, type: "qcm", options: [r`si $n$ est divisible par $3$, alors $n^2$ est divisible par $3$`, r`si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$`, r`si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$`, r`si $n^2$ n'est pas divisible par $3$, alors $n$ n'est pas divisible par $3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étudier implications et contraposées`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout entier naturel $n$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $n$ est multiple de $10$, alors $n$ est multiple de $5$`, r`Si $n$ est multiple de $5$, alors $n$ est multiple de $10$`, r`Si $n$ n'est pas multiple de $10$, alors $n$ n'est pas multiple de $5$`, r`Si $n$ n'est pas multiple de $5$, alors $n$ n'est pas multiple de $10$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Calculer dans une démonstration par contraposée`, prompt: r`On veut démontrer que pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair. On raisonne par contraposée : on suppose $n$ impair et on écrit $n = 2k + 1$. Alors $n^2 = 4k^2 + 4k + 1 = 2M + 1$ avec $M = 2k^2 + 2k$. Pour $k = 3$, quelle est la valeur de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Contraposée d'une implication du second degré`, prompt: r`On considère l'implication : « Si un réel $x$ vérifie $x^2 - 5x + 6 = 0$, alors $x \ge 1$. » Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'implication est fausse, car $x = 2$ vérifie $x^2 - 5x + 6 = 0$`, r`L'implication est vraie et sa contraposée est « si $x < 1$, alors $x^2 - 5x + 6 \neq 0$ »`, r`Sa contraposée est « si $x \ge 1$, alors $x^2 - 5x + 6 = 0$ »`, r`L'implication est fausse, car $x = 1$ ne vérifie pas $x^2 - 5x + 6 = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p4-s2": [
    { title: r`Reconnaître la réciproque d'une implication`, prompt: r`On considère l'implication : « Si $ABCD$ est un losange, alors $ABCD$ est un parallélogramme. » Quelle est sa réciproque ?`, type: "qcm", options: [r`Si $ABCD$ est un parallélogramme, alors $ABCD$ est un losange`, r`Si $ABCD$ n'est pas un parallélogramme, alors $ABCD$ n'est pas un losange`, r`Si $ABCD$ n'est pas un losange, alors $ABCD$ n'est pas un parallélogramme`, r`$ABCD$ est un parallélogramme et n'est pas un losange`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écrire la réciproque d'une implication avec égalité`, prompt: r`La réciproque de l'implication « Si $x = 2$, alors $x^2 = 4$ » est :`, type: "qcm", options: [r`Si $x^2 \neq 4$, alors $x \neq 2$`, r`Si $x^2 = 4$, alors $x = 2$`, r`Si $x \neq 2$, alors $x^2 \neq 4$`, r`Si $x = 2$, alors $x^2 \neq 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Une implication vraie a-t-elle une réciproque vraie ?`, prompt: r`Si une implication $P \Rightarrow Q$ est vraie, sa réciproque $Q \Rightarrow P$ est-elle toujours vraie ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Valeur de vérité d'une réciproque`, prompt: r`On considère l'implication : « Si $x = 5$, alors $x^2 = 25$. » Sa réciproque est-elle vraie ? Répondre 1 si elle est vraie, 0 si elle est fausse.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Reconnaître une réciproque en géométrie`, prompt: r`On considère l'implication : « Si $ABCD$ est un carré, alors ses diagonales sont perpendiculaires. » Quelle est sa réciproque ?`, type: "qcm", options: [r`Si $ABCD$ n'est pas un carré, alors ses diagonales ne sont pas perpendiculaires`, r`Si les diagonales de $ABCD$ ne sont pas perpendiculaires, alors $ABCD$ n'est pas un carré`, r`Si les diagonales de $ABCD$ sont perpendiculaires, alors $ABCD$ est un carré`, r`Si $ABCD$ est un carré, alors ses diagonales ne sont pas perpendiculaires`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Évaluer la réciproque d'une implication vraie`, prompt: r`On considère l'implication : « Si $x \ge 3$, alors $x^2 \ge 9$. » Quelle affirmation est vraie à propos de sa réciproque « Si $x^2 \ge 9$, alors $x \ge 3$ » ?`, type: "qcm", options: [r`Elle est vraie pour tout réel $x$`, r`Elle est fausse, car $x = -4$ vérifie $x^2 \ge 9$ sans vérifier $x \ge 3$`, r`Elle est fausse, car $x = 4$ vérifie $x^2 \ge 9$ sans vérifier $x \ge 3$`, r`On ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Réciproque d'une implication géométrique`, prompt: r`On considère l'implication : « Si $ABCD$ est un rectangle, alors ses diagonales ont la même longueur. » Quelle est sa réciproque ?`, type: "qcm", options: [r`Si les diagonales de $ABCD$ ont la même longueur, alors $ABCD$ est un rectangle`, r`Si les diagonales de $ABCD$ n'ont pas la même longueur, alors $ABCD$ n'est pas un rectangle`, r`Si $ABCD$ n'est pas un rectangle, alors ses diagonales n'ont pas la même longueur`, r`Si les diagonales de $ABCD$ ont la même longueur, alors $ABCD$ n'est pas un rectangle`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Analyser une implication et sa réciproque`, prompt: r`On considère l'implication : « Si $n$ est divisible par $6$, alors $n$ est divisible par $3$. » Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Sa réciproque est « si $n$ est divisible par $3$, alors $n$ est divisible par $6$ »`, r`Sa réciproque est fausse, car $n = 9$ est divisible par $3$ sans être divisible par $6$`, r`Sa réciproque est vraie, car tout multiple de $3$ est un multiple de $6$`, r`L'implication de départ est vraie`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Trouver un contre-exemple à une réciproque`, prompt: r`On considère l'implication : « Si $x \ge 3$, alors $x^2 \ge 9$. » Sa réciproque est fausse. Quel est le plus grand réel $x$ qui vérifie $x^2 \ge 9$ sans vérifier $x \ge 3$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Compléter la réciproque d'une implication`, prompt: r`La réciproque de l'implication « Si $n$ est pair, alors $n^2$ est pair » est « Si $n^2$ est pair, alors $n$ est ... ». Compléter par « pair » ou « impair ».`, type: "short", answer: { type: "short", accepted: ["pair"] }, difficulty: 2 },
    { title: r`Analyser la réciproque d'une implication vraie`, prompt: r`On considère l'implication : « Si un quadrilatère est un carré, alors c'est un losange. » Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Sa réciproque est vraie`, r`Sa réciproque est fausse : un losange qui n'est pas un carré est un contre-exemple`, r`Sa réciproque est « si ce n'est pas un losange, alors ce n'est pas un carré »`, r`Sa réciproque est fausse, car un carré n'est pas un losange`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trouver les implications dont la réciproque est vraie`, prompt: r`Parmi les implications suivantes, lesquelles ont une réciproque vraie pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $x = 1$, alors $x^2 = 1$`, r`Si $x \ge 4$, alors $2x \ge 8$`, r`Si $x = -2$, alors $x^2 + x - 2 = 0$`, r`Si $x \le -3$, alors $x + 5 \le 2$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Écrire la réciproque d'une implication avec intervalle`, prompt: r`On considère l'implication : « Si $x \in [1\,;\,3]$, alors $x^2 \in [1\,;\,9]$. » Quelle est sa réciproque ?`, type: "qcm", options: [r`Si $x \notin [1\,;\,3]$, alors $x^2 \notin [1\,;\,9]$`, r`Si $x^2 \notin [1\,;\,9]$, alors $x \notin [1\,;\,3]$`, r`Si $x^2 \in [1\,;\,9]$, alors $x \notin [1\,;\,3]$`, r`Si $x^2 \in [1\,;\,9]$, alors $x \in [1\,;\,3]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Réciproque vraie d'une implication`, prompt: r`La réciproque de l'implication « Si $x = 2$ ou $x = -2$, alors $x^2 = 4$ » est « Si $x^2 = 4$, alors $x = 2$ ou $x = -2$ ». Cette réciproque est-elle vraie ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Vérifier la réciproque d'une implication fausse`, prompt: r`On considère l'implication : « Si $x \ge -1$, alors $x^2 \le 1$. » Sa réciproque est « Si $x^2 \le 1$, alors $x \ge -1$ ». Cette réciproque est-elle vraie pour tout réel $x$ ? Répondre 1 si oui, 0 si non.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Compter les contre-exemples à une réciproque`, prompt: r`Soit $n$ un entier compris entre $1$ et $12$. On considère l'implication : « Si $n$ est premier, alors $n$ est impair. » Sa réciproque est « Si $n$ est impair, alors $n$ est premier ». Pour combien de valeurs de $n$ cette réciproque est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Analyser la réciproque d'une implication du second degré`, prompt: r`On considère l'implication : « Si $x = 3$, alors $x^2 - 2x = 3$. » Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Sa réciproque est vraie`, r`Sa réciproque est « si $x^2 - 2x = 3$, alors $x = 3$ » et elle est fausse, car $x = -1$ est un contre-exemple`, r`Sa réciproque est « si $x^2 - 2x \neq 3$, alors $x \neq 3$ »`, r`Sa réciproque est fausse, car $x = 3$ ne vérifie pas $x^2 - 2x = 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur réciproque et contraposée`, prompt: r`Soit $P$ et $Q$ deux propositions. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La réciproque d'une implication vraie peut être fausse`, r`La réciproque de la réciproque de $P \Rightarrow Q$ est $Q \Rightarrow P$`, r`La contraposée de la réciproque de $P \Rightarrow Q$ est $\overline{P} \Rightarrow \overline{Q}$`, r`Une implication et sa réciproque ont toujours la même valeur de vérité`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Compter les valeurs où la réciproque est fausse`, prompt: r`Soit $n$ un entier compris entre $1$ et $30$. On considère l'implication : « Si $n$ est divisible par $4$, alors $n$ est divisible par $6$ », et sa réciproque « Si $n$ est divisible par $6$, alors $n$ est divisible par $4$ ». Pour combien de valeurs de $n$ la réciproque est-elle fausse ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Comparer implication et réciproque`, prompt: r`On considère l'implication : « Si $x$ est un réel tel que $x^2 = 16$, alors $x = 4$. » Laquelle des affirmations suivantes est exacte ?`, type: "qcm", options: [r`L'implication est vraie et sa réciproque est vraie`, r`L'implication est fausse et sa réciproque est vraie`, r`L'implication est vraie et sa réciproque est fausse`, r`L'implication et sa réciproque sont toutes les deux fausses`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p4-s3": [
    { title: r`Reconnaître une équivalence vraie`, prompt: r`L'équivalence $P \Leftrightarrow Q$ est vraie lorsque :`, type: "qcm", options: [r`$P$ est vraie et $Q$ est fausse`, r`$P$ et $Q$ ont la même valeur de vérité`, r`$P$ et $Q$ sont toutes les deux fausses, et uniquement dans ce cas`, r`$P$ est fausse et $Q$ est vraie`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Méthode pour démontrer une équivalence`, prompt: r`Pour démontrer que deux propositions $P$ et $Q$ sont équivalentes, il suffit de démontrer :`, type: "qcm", options: [r`$P \Rightarrow Q$ seulement`, r`$Q \Rightarrow P$ seulement`, r`$P \Rightarrow Q$ et $Q \Rightarrow P$`, r`$\overline{P} \Rightarrow \overline{Q}$ seulement`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître une équivalence du second degré`, prompt: r`L'équivalence « $x^2 = 9$ » $\Leftrightarrow$ « $x = 3$ ou $x = -3$ » est :`, type: "qcm", options: [r`Vraie`, r`Fausse, car $x = -3$ ne vérifie pas $x^2 = 9$`, r`Fausse, car $x = 3$ ne vérifie pas $x^2 = 9$`, r`Fausse, car il faudrait aussi la solution $x = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vérifier une équivalence simple`, prompt: r`L'équivalence « $x^2 = 16 \Leftrightarrow x = 4$ ou $x = -4$ » est-elle vraie pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Compléter une équivalence`, prompt: r`On considère l'équivalence, vraie pour tout réel $x$ : « $x^2 = 49 \Leftrightarrow x = 7$ ou $x = a$ ». Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Repérer une fausse équivalence`, prompt: r`L'équivalence « $x^2 = 4$ » $\Leftrightarrow$ « $x = 2$ » est :`, type: "qcm", options: [r`Vraie`, r`Fausse, car $x = -2$ vérifie $x^2 = 4$ mais pas $x = 2$`, r`Fausse, car $x = 2$ ne vérifie pas $x^2 = 4$`, r`Vraie seulement pour $x \ge 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Identifier le contre-exemple à une équivalence`, prompt: r`L'équivalence « $x \ge 3$ » $\Leftrightarrow$ « $x^2 \ge 9$ » est fausse. Quel contre-exemple le montre ?`, type: "qcm", options: [r`$x = 4$ vérifie $x \ge 3$ mais pas $x^2 \ge 9$`, r`$x = -4$ vérifie $x^2 \ge 9$ mais pas $x \ge 3$`, r`$x = 0$ vérifie les deux`, r`$x = 3$ vérifie les deux`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reconnaître des équivalences vraies`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x^2 = 1 \Leftrightarrow x = 1$ ou $x = -1$`, r`$x^2 = 4 \Leftrightarrow x = 2$`, r`$x^2 \le 9 \Leftrightarrow -3 \le x \le 3$`, r`$x^2 = 0 \Leftrightarrow x = 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Tester une équivalence avec une constante`, prompt: r`L'équivalence « $x^2 + 1 = 0 \Leftrightarrow x = 1$ ou $x = -1$ » est-elle vraie pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Résoudre une équation par équivalences`, prompt: r`On considère l'équivalence, vraie pour tout réel $x$ : « $x^2 + 1 = 2x \Leftrightarrow (x - 1)^2 = 0$ ». Quelle est la solution réelle de l'équation $x^2 + 1 = 2x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Choisir une démarche pour démontrer une équivalence`, prompt: r`On veut montrer l'équivalence « $x^2 = 4 \Leftrightarrow x = 2$ ou $x = -2$ ». Laquelle des démarches suivantes est correcte ?`, type: "qcm", options: [r`Il suffit de montrer que si $x = 2$ ou $x = -2$, alors $x^2 = 4$`, r`Il suffit de montrer que si $x^2 = 4$, alors $x = 2$ ou $x = -2$`, r`Il faut montrer les deux implications : $x^2 = 4 \Rightarrow (x = 2$ ou $x = -2)$ et $(x = 2$ ou $x = -2) \Rightarrow x^2 = 4$`, r`Il suffit de donner une valeur de $x$ qui vérifie les deux membres`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Repérer les équivalences fausses`, prompt: r`Parmi les équivalences suivantes, lesquelles sont fausses pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x^2 = 16 \Leftrightarrow x = 4$`, r`$x^2 = 16 \Leftrightarrow x = 4$ ou $x = -4$`, r`$(x + 3)^2 = 0 \Leftrightarrow x = 3$`, r`$x^2 + 9 = 0 \Leftrightarrow x = 3$ ou $x = -3$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Résoudre une équation du second degré`, prompt: r`En utilisant l'équivalence $(x - 2)^2 = 9 \Leftrightarrow x - 2 = 3$ ou $x - 2 = -3$, résoudre dans $\mathbb{R}$ l'équation $(x - 2)^2 = 9$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Vérifier une équivalence avec une inégalité`, prompt: r`L'équivalence « $x^2 \le 16 \Leftrightarrow -4 \le x \le 4$ » est-elle vraie pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Analyser les deux implications d'une équivalence`, prompt: r`On considère les propositions $P :$ « $ABCD$ est un carré » et $Q :$ « $ABCD$ est un rectangle ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies, donc $P \Leftrightarrow Q$ est vraie`, r`$Q \Rightarrow P$ est vraie`, r`$P \Rightarrow Q$ est vraie, mais $Q \Rightarrow P$ est fausse : un rectangle qui n'est pas un carré le montre`, r`$P \Rightarrow Q$ est fausse`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les solutions sans diviser par $x$`, prompt: r`Quel est le nombre de solutions réelles distinctes de l'équation $x^2 = 5x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Justifier une équivalence par une chaîne d'équivalences`, prompt: r`On veut démontrer que pour tout réel $x$, $x^2 + 1 = 2x \Leftrightarrow x = 1$. Quelle démonstration est correcte ?`, type: "qcm", options: [r`On montre seulement que si $x = 1$, alors $x^2 + 1 = 2x$`, r`On montre seulement que si $x^2 + 1 = 2x$, alors $x = 1$`, r`On montre que $x^2 + 1 = 2x$ équivaut à $x^2 - 2x + 1 = 0$, soit $(x - 1)^2 = 0$, ce qui équivaut à $x = 1$ : on enchaîne des équivalences justifiées`, r`On vérifie l'égalité pour $x = 1$ et $x = 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Trouver les équivalences vraies pour tout réel`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x^2 = 9 \Leftrightarrow x = 3$ ou $x = -3$`, r`$(x - 1)^2 \le 4 \Leftrightarrow -1 \le x \le 3$`, r`$x^2 > 4 \Leftrightarrow x > 2$`, r`$x^2 = x \Leftrightarrow x = 1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Développer pour justifier une équivalence`, prompt: r`Pour démontrer l'équivalence $x^3 - x^2 - 3x + 2 = 0 \Leftrightarrow (x - 2)(x^2 + x - 1) = 0$, on peut développer le second membre. Donner l'expression développée et réduite de $(x^2 + x - 1)(x - 2)$.`, type: "expression", answer: { type: "expression", expected: "x^3-x^2-3*x+2", variable: "x" }, difficulty: 4 },
    { title: r`Déterminer un paramètre pour qu'une équivalence soit vraie`, prompt: r`L'équivalence « $x^2 + m = 0 \Leftrightarrow x = 2$ ou $x = -2$ » est vraie pour tout réel $x$ lorsque :`, type: "qcm", options: [r`$m = 4$`, r`$m = -4$`, r`$m = 2$`, r`$m = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p5-s0": [
    { title: r`Identité remarquable et différence`, prompt: r`Pour démontrer que, pour tout réel $x$, $(x+5)^2 \ge 20x$, on calcule la différence $(x+5)^2 - 20x$. Quelle expression obtient-on après développement et réduction ?`, type: "qcm", options: [r`$(x-5)^2$`, r`$(x+5)^2$`, r`$(x-4)^2$`, r`$(x+10)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Différence de deux carrés`, prompt: r`Pour tout réel $x$, on veut démontrer que $(x-3)(x+3) \le x^2$. Calculer $x^2 - (x-3)(x+3)$ et donner le nombre obtenu.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Point de départ d'une démonstration directe`, prompt: r`Dans une démonstration directe de l'implication « $P \Rightarrow Q$ », quelle proposition suppose-t-on vraie au départ ?`, type: "short", answer: { type: "short", accepted: ["P", "P vraie", "P est vraie", "on suppose P vraie"] }, difficulty: 1 },
    { title: r`Expressions positives pour tout réel`, prompt: r`Quelles expressions sont positives ou nulles pour tout réel $x$ ?`, type: "multi", options: [r`$(x-2)^2$`, r`$x^2+1$`, r`$(x+1)^2-1$`, r`$(3x-7)^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Réduction d'une différence de carrés`, prompt: r`Développer et réduire l'expression $(x+2)^2 - (x-3)^2$.`, type: "expression", answer: { type: "expression", expected: "10*x-5", variable: "x" }, difficulty: 1 },
    { title: r`Mettre un trinôme sous forme canonique`, prompt: r`Pour démontrer directement que $x^2-6x+10 > 0$ pour tout réel $x$, on cherche à l'écrire sous la forme $(x-a)^2+b$ avec $b>0$. Quelle écriture convient ?`, type: "qcm", options: [r`$(x-3)^2-1$`, r`$(x+3)^2+1$`, r`$(x-3)^2+1$`, r`$(x-6)^2+10$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient d'un multiple de $x$`, prompt: r`Pour tout réel $x$, on développe $(x+4)^2 - (x-4)^2$. Le résultat est de la forme $ax$. Donner la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Développement d'une différence`, prompt: r`Développer et réduire l'expression $(x+5)^2 - (x-1)(x+7)$.`, type: "expression", answer: { type: "expression", expected: "4*x+32", variable: "x" }, difficulty: 2 },
    { title: r`Inégalités vraies pour tout réel`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$(x-1)^2 \ge x$`, r`$(x+2)^2 \ge 0$`, r`$x^2+1 \ge 2x$`, r`$(x+3)^2 \ge 9$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Valeur d'égalité dans le cas du cours`, prompt: r`Dans la démonstration de $(x+1)^2 \ge 4x$ pour tout réel $x$, on écrit $(x+1)^2-4x=(x-1)^2$. Pour quelle valeur de $x$ a-t-on l'égalité $(x+1)^2=4x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Somme de deux entiers impairs`, prompt: r`Soient $n=2k+1$ et $m=2k'+1$ deux entiers impairs, avec $k,k' \in \mathbb{Z}$. Pour démontrer directement que $n+m$ est pair, quelle écriture obtient-on pour $n+m$ ?`, type: "qcm", options: [r`$2(k+k')$`, r`$2(k+k'+1)$`, r`$2(k+k')+1$`, r`$4kk'+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Minimum d'un trinôme`, prompt: r`Déterminer le plus petit réel $A$ tel que $x^2+2x+3 \ge A$ pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Trois inégalités à tester`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$(x+2)^2 \ge 4x+4$`, r`$(x-1)^2 \ge 2x-2$`, r`$(x+3)^2 \ge 6x+9$`, r`$x^2+4 \ge 4x$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produits de deux binômes`, prompt: r`Développer et réduire l'expression $(x+1)(x+2) - (x-2)(x-1)$.`, type: "expression", answer: { type: "expression", expected: "6*x", variable: "x" }, difficulty: 3 },
    { title: r`Comparaison d'aires`, prompt: r`Un carré a pour côté $x+3$ et un rectangle a pour dimensions $x+1$ et $x+5$, où $x$ est un réel strictement positif. Lequel de ces deux quadrilatères a la plus grande aire pour tout $x>0$ ? Répondre par « carré » ou « rectangle ».`, type: "short", answer: { type: "short", accepted: ["carre", "le carre"] }, difficulty: 3 },
    { title: r`Paramètre pour un trinôme positif`, prompt: r`Déterminer le plus petit réel $m$ tel que $x^2+6x+m \ge 0$ pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Meilleure constante devant $x$`, prompt: r`Déterminer le plus grand réel $k$ tel que $(x+1)^2 \ge kx$ pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Minimum d'un trinôme du second degré`, prompt: r`Déterminer le minimum sur $\mathbb{R}$ de la fonction $f(x)=x^2+3x+5$.`, type: "numeric", answer: { type: "numeric", value: 2.75 }, difficulty: 4 },
    { title: r`Inégalité $a^2+b^2 \ge 2ab$`, prompt: r`Pour tous réels $a$ et $b$, on veut démontrer que $a^2+b^2 \ge 2ab$. Quelle identité permet de conclure directement ?`, type: "qcm", options: [r`$a^2+b^2-2ab=(a+b)^2$`, r`$a^2+b^2=(a+b)^2-2ab$`, r`$a^2+b^2-2ab=(a-b)^2$`, r`$a^2+b^2-2ab=(a-b)^2+2ab$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Pourquoi un calcul vaut pour tout réel`, prompt: r`Pourquoi le calcul $(x+1)^2-4x=(x-1)^2 \ge 0$ démontre-t-il que $(x+1)^2 \ge 4x$ pour tout réel $x$ ?`, type: "qcm", options: [r`Parce que l'égalité $(x+1)^2=4x$ est vraie pour $x=1$.`, r`Parce que $(x-1)^2$ est positif ou nul pour tout réel $x$, donc la différence est positive ou nulle.`, r`Parce qu'on a vérifié l'inégalité pour plusieurs valeurs de $x$.`, r`Parce que $(x-1)^2$ est positif ou nul seulement lorsque $x \ge 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p5-s1": [
    { title: r`Contraposée d'une implication sur la parité`, prompt: r`Soit $n$ un entier. Quelle est la contraposée de l'implication « si $n$ est pair, alors $n^2$ est pair » ?`, type: "qcm", options: [r`Si $n^2$ est pair, alors $n$ est pair.`, r`Si $n^2$ est impair, alors $n$ est impair.`, r`Si $n$ est impair, alors $n^2$ est impair.`, r`Si $n$ est impair, alors $n^2$ est pair.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré d'un entier impair`, prompt: r`Soit $n=2k+1$ un entier impair, où $k$ est un entier. On écrit $n^2=2m+1$ avec $m$ entier. Pour $k=3$, donner la valeur de $m$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Valeur de vérité d'une contraposée`, prompt: r`La contraposée d'une implication $P \Rightarrow Q$ a-t-elle toujours la même valeur de vérité que cette implication ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Contraposée d'une inégalité`, prompt: r`Quelle est la contraposée de l'implication « si $x>1$, alors $x^2>1$ » ?`, type: "qcm", options: [r`Si $x^2>1$, alors $x>1$.`, r`Si $x \le 1$, alors $x^2 \le 1$.`, r`Si $x^2 \le 1$, alors $x \le 1$.`, r`Si $x^2<1$, alors $x<1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître des contraposées exactes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`La contraposée de « si $x=0$, alors $x^2=0$ » est « si $x^2 \neq 0$, alors $x \neq 0$ ».`, r`La contraposée de « si $x=0$, alors $x^2=0$ » est « si $x \neq 0$, alors $x^2 \neq 0$ ».`, r`La contraposée de « si $x \ge 2$, alors $x+1 \ge 3$ » est « si $x+1<3$, alors $x<2$ ».`, r`La contraposée de « si $x \ge 2$, alors $x+1 \ge 3$ » est « si $x+1 \le 3$, alors $x \le 2$ ».`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Hypothèse d'un raisonnement par contraposée`, prompt: r`On veut démontrer que, pour tout entier $n$, si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$. On raisonne par contraposée. Quelle hypothèse prend-on ?`, type: "qcm", options: [r`$n$ est divisible par $3$.`, r`$n^2$ est divisible par $3$.`, r`$n$ n'est pas divisible par $3$.`, r`$n^2$ n'est pas divisible par $3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inéquation dans une contraposée`, prompt: r`On veut montrer que pour tout réel $x$, si $x>2$, alors $x^2+1>5$. En raisonnant par contraposée, on suppose $x^2+1 \le 5$, ce qui équivaut à $x^2 \le a$. Donner la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Plus petite valeur possible`, prompt: r`On veut montrer que pour tout réel $x$, si $x<-1$, alors $x^2>1$. Par contraposée, on suppose $x^2 \le 1$. Quelle est la plus petite valeur réelle possible pour $x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Formulations équivalentes d'une implication`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Quelles affirmations sont équivalentes à l'implication « si $x \ge 3$, alors $f(x)>0$ » ?`, type: "multi", options: [r`Si $f(x) \le 0$, alors $x<3$.`, r`Si $x<3$, alors $f(x) \le 0$.`, r`Si $f(x)>0$, alors $x \ge 3$.`, r`Il est impossible d'avoir à la fois $f(x) \le 0$ et $x \ge 3$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Contraposée avec une inégalité stricte`, prompt: r`Quelle est la contraposée de l'implication « si $x \le -2$, alors $x^2 \ge 4$ » ?`, type: "qcm", options: [r`Si $x^2 \ge 4$, alors $x \le -2$.`, r`Si $x>-2$, alors $x^2>4$.`, r`Si $x^2 \le 4$, alors $x \ge -2$.`, r`Si $x^2<4$, alors $x>-2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rédaction d'une preuve par contraposée`, prompt: r`Pour tout entier $n$, on veut démontrer l'implication : si $n^2$ est impair, alors $n$ est impair. Quelle rédaction correspond à un raisonnement par contraposée ?`, type: "qcm", options: [r`On suppose $n$ impair, soit $n=2k+1$ : alors $n^2=4k^2+4k+1$ est impair.`, r`On suppose $n^2$ pair, soit $n^2=2k$ : alors $n$ est pair.`, r`On suppose $n$ pair, soit $n=2k$ : alors $n^2=4k^2=2(2k^2)$ est pair.`, r`On suppose $n^2$ impair, soit $n^2=2k+1$, puis on en déduit que $n$ est impair.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reste d'un carré impair modulo 4`, prompt: r`On veut montrer que pour tout entier $n$, si $n^2$ est divisible par $4$, alors $n$ est pair. Par contraposée, on suppose $n$ impair, soit $n=2k+1$. Alors $n^2=4k^2+4k+1$ et le reste de la division euclidienne de $n^2$ par $4$ est toujours le même. Donner ce reste.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Implications vraies pour tout entier`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tout entier $n$ ?`, type: "multi", options: [r`Si $n^2$ est divisible par $9$, alors $n$ est divisible par $3$.`, r`Si $n$ est divisible par $3$, alors $n^2$ est divisible par $9$.`, r`Si $n^2$ est divisible par $2$, alors $n$ est divisible par $4$.`, r`Si $n$ est divisible par $4$, alors $n^2$ est divisible par $16$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Divisibilité par 3 et carré`, prompt: r`Pour tout entier $n$, l'implication « si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$ » est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Reste modulo 5 d'un carré`, prompt: r`On veut montrer que pour tout entier $n$, si $n^2$ est divisible par $5$, alors $n$ est divisible par $5$. Par contraposée, on écrit $n=5k+r$ avec $r \in \{1;2;3;4\}$. Lorsque $r=2$, quel est le reste de la division euclidienne de $n^2$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste possible d'un carré modulo 4`, prompt: r`Lorsque $n$ parcourt l'ensemble des entiers, combien de valeurs différentes le reste de la division euclidienne de $n^2$ par $4$ peut-il prendre ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme d'entiers dont le carré est impair`, prompt: r`En utilisant le résultat « $n^2$ est impair si et seulement si $n$ est impair », calculer la somme des entiers $n$ tels que $1 \le n \le 20$ et $n^2$ soit impair.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 4 },
    { title: r`Contraposée avec « ou » et « et »`, prompt: r`Soient $a$ et $b$ deux réels. Quelle est la contraposée de l'implication « si $a=0$ ou $b=0$, alors $ab=0$ » ?`, type: "qcm", options: [r`Si $ab \neq 0$, alors $a \neq 0$ ou $b \neq 0$.`, r`Si $a \neq 0$ et $b \neq 0$, alors $ab \neq 0$.`, r`Si $a \neq 0$ ou $b \neq 0$, alors $ab \neq 0$.`, r`Si $ab=0$, alors $a \neq 0$ et $b \neq 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Carré d'un entier impair modulo 8`, prompt: r`Montrer que pour tout entier impair $n$, le reste de la division euclidienne de $n^2$ par $8$ est égal à $1$. Donner ce reste.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Vérité d'implications sur les carrés`, prompt: r`Pour tout entier $n$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $n^2$ est pair, alors $n$ est pair.`, r`Si $n^2$ est divisible par $4$, alors $n$ est pair.`, r`Si $n$ est impair, alors $n^2$ est divisible par $8$.`, r`Si $n^2$ est impair, alors $n$ est impair.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-logique-p5-s2": [
    { title: r`Principe du raisonnement par l'absurde`, prompt: r`Pour démontrer par l'absurde qu'une proposition $R$ est vraie, que fait-on ?`, type: "qcm", options: [r`On suppose $R$ vraie et on la démontre directement.`, r`On suppose $R$ fausse et on cherche à aboutir à une contradiction.`, r`On suppose $R$ fausse et on en déduit que $R$ est fausse.`, r`On démontre la contraposée de $R$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Hypothèses pour une implication par l'absurde`, prompt: r`Pour démontrer par l'absurde une implication « $P \Rightarrow Q$ », quelles hypothèses pose-t-on ?`, type: "qcm", options: [r`$P$ et $Q$ sont vraies.`, r`$P$ est fausse et $Q$ est vraie.`, r`$P$ et $Q$ sont fausses.`, r`$P$ est vraie et $Q$ est fausse.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Fraction irréductible`, prompt: r`Dans la démonstration par l'absurde de l'irrationalité de $\sqrt{2}$, on suppose que $\sqrt{2}=\frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et la fraction irréductible. Autrement dit, $p$ et $q$ ne sont pas tous les deux ... . Répondre par « pairs » ou « impairs ».`, type: "short", answer: { type: "short", accepted: ["pairs", "pair"] }, difficulty: 1 },
    { title: r`Hypothèses de la preuve d'irrationalité`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, quelles hypothèses pose-t-on au départ ?`, type: "multi", options: [r`$\sqrt{2}=\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$.`, r`La fraction $\frac{p}{q}$ est irréductible.`, r`$p$ et $q$ sont tous les deux pairs.`, r`$p$ et $q$ ne sont pas tous les deux pairs.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calcul de $p^2$ dans la preuve`, prompt: r`Dans la démonstration par l'absurde de l'irrationalité de $\sqrt{2}$, on obtient l'égalité $p^2=2q^2$. Pour $q=3$, quelle valeur prend $p^2$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 1 },
    { title: r`Après avoir écrit $p=2p'$`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, on a obtenu que $p$ est pair et on écrit $p=2p'$. En reportant dans $2q^2=p^2$, quelle égalité obtient-on après simplification par $2$ ?`, type: "qcm", options: [r`$q^2=2p'^2$`, r`$q^2=4p'^2$`, r`$p^2=2q^2$`, r`$q^2=p'^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Simplifier l'égalité par $2$`, prompt: r`Après avoir écrit $p=2p'$ dans l'égalité $2q^2=p^2$, on simplifie par $2$ et on obtient $q^2=c\,p'^2$. Donner la valeur de $c$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître une contradiction`, prompt: r`Parmi les situations suivantes, lesquelles constituent une contradiction, c'est-à-dire deux affirmations incompatibles ?`, type: "multi", options: [r`Un entier $n$ à la fois pair et impair.`, r`Un réel $x$ tel que $x^2=4$.`, r`Un entier $n$ tel que $n^2=2$.`, r`Un réel égal à $\sqrt{2}$ et appartenant à $\mathbb{Q}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Vocabulaire des nombres réels`, prompt: r`Comment appelle-t-on un nombre réel qui n'appartient pas à l'ensemble $\mathbb{Q}$ des nombres rationnels ?`, type: "short", answer: { type: "short", accepted: ["irrationnel", "irrationnelle", "un irrationnel"] }, difficulty: 2 },
    { title: r`Encadrer une racine de $2$`, prompt: r`Pour montrer par l'absurde que l'équation $n^2=2$ n'a pas de solution dans $\mathbb{Z}$, on étudie les entiers $n \ge 1$ : la fonction carré y est croissante. Quel est le plus grand entier $n$ tel que $n^2<2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Parité de $p^2$`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, on arrive à $p^2=2q^2$. Pourquoi $p^2$ est-il pair ?`, type: "qcm", options: [r`Parce que $p^2$ est le double de l'entier $q^2$.`, r`Parce que $p$ est déjà connu comme pair.`, r`Parce que $q$ est impair.`, r`Parce que $p^2$ est un carré parfait.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Solutions rationnelles de $x^2=2$`, prompt: r`On sait que $\sqrt{2}$ est irrationnel et que les solutions réelles de l'équation $x^2=2$ sont $\sqrt{2}$ et $-\sqrt{2}$. Combien de nombres rationnels $x$ vérifient $x^2=2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Étapes de la preuve d'irrationalité`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, quelles étapes sont effectivement utilisées ?`, type: "multi", options: [r`Élever au carré l'égalité $\sqrt{2}=\frac{p}{q}$.`, r`Supposer que $\sqrt{2}$ est irrationnel.`, r`Utiliser le fait que si $p^2$ est pair, alors $p$ est pair.`, r`Aboutir à $p$ et $q$ tous les deux pairs, ce qui contredit l'irréductibilité de la fraction.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Valeur de vérité de $\sqrt{2} \in \mathbb{Q}$`, prompt: r`La proposition « $\sqrt{2} \in \mathbb{Q}$ » est-elle vraie ou fausse ? Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Première étape pour $x^2+1 \neq 0$`, prompt: r`On veut démontrer par l'absurde que pour tout réel $x$, $x^2+1 \neq 0$. Quelle est la première étape du raisonnement ?`, type: "qcm", options: [r`Supposer que pour tout réel $x$, $x^2+1 \neq 0$.`, r`Calculer $x^2+1$ pour $x=0$.`, r`Supposer qu'il existe un réel $x$ tel que $x^2+1=0$.`, r`Supposer qu'il existe un réel $x$ tel que $x^2+1 \neq 0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Irrationalité de $1+\sqrt{2}$`, prompt: r`Pour démontrer par l'absurde que $1+\sqrt{2}$ est irrationnel, on suppose qu'il existe un nombre rationnel $r$ tel que $1+\sqrt{2}=r$. Exprimer $\sqrt{2}$ en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "r-1", variable: "r" }, difficulty: 4 },
    { title: r`Nouvelle égalité après $q=2q'$`, prompt: r`Dans la démonstration par l'absurde de l'irrationalité de $\sqrt{2}$, on écrit $p=2p'$ et $q=2q'$. En reportant dans $p^2=2q^2$, on obtient une égalité de la forme $p'^2=c\,q'^2$. Donner la valeur de $c$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Couples solutions de $p^2=2q^2$`, prompt: r`Combien de couples d'entiers $(p,q)$ vérifient $p^2=2q^2$ avec $1 \le q \le 10$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Absurde et implication sur la parité`, prompt: r`On veut démontrer par l'absurde l'implication : si $n$ est impair, alors $n^2$ est impair. Quelles hypothèses pose-t-on ?`, type: "qcm", options: [r`$n$ est impair et $n^2$ est impair.`, r`$n$ est impair et $n^2$ est pair.`, r`$n$ est pair et $n^2$ est impair.`, r`$n$ est pair et $n^2$ est pair.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur l'irrationalité de $\sqrt{2}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{2}$ est irrationnel.`, r`Il existe un entier $n$ tel que $n^2=2$.`, r`Pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair.`, r`Le nombre $1+\sqrt{2}$ est rationnel.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-logique-p5-s3": [
    { title: r`Partage en deux cas selon le signe`, prompt: r`Pour démontrer que pour tout réel $x$, $|x+1| \ge 0$, on partage les réels en deux cas selon le signe de $x+1$. Quels sont ces deux cas ?`, type: "qcm", options: [r`$x \ge -1$ et $x<-1$`, r`$x \ge 0$ et $x<0$`, r`$x \ge 1$ et $x<1$`, r`$x>-1$ et $x<-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur absolue d'une expression positive`, prompt: r`Lorsque $x \ge 3$, exprimer $|x-3|$ sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "x-3", variable: "x" }, difficulty: 1 },
    { title: r`Vocabulaire de la disjonction de cas`, prompt: r`Pour démontrer qu'une propriété $P(x)$ est vraie pour tout $x \in E$ par disjonction de cas, les cas étudiés doivent couvrir toutes les possibilités : on dit qu'ils sont ... . Répondre par un adjectif.`, type: "short", answer: { type: "short", accepted: ["exhaustifs", "exhaustif"] }, difficulty: 1 },
    { title: r`Nombre de solutions d'une équation`, prompt: r`Combien de solutions réelles l'équation $|x-2|=3$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Partages exhaustifs`, prompt: r`Parmi les partages en cas suivants, lesquels sont exhaustifs ?`, type: "multi", options: [r`Pour un réel $x$ : $x \ge 0$ ou $x<0$.`, r`Pour un réel $x$ : $x>0$ ou $x<0$.`, r`Pour un entier $n$ : $n$ pair ou $n$ impair.`, r`Pour un réel $x$ : $x \le 1$ ou $x \ge 1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Étude du signe de $2x-4$`, prompt: r`On veut montrer que pour tout réel $x$, $|2x-4| \ge 0$ par disjonction de cas. Quelle étude du signe de $2x-4$ est correcte ?`, type: "qcm", options: [r`$x \ge 4$ et $x<4$`, r`$x \ge 0$ et $x<0$`, r`$x \ge 2$ et $x<2$`, r`$x \ge -2$ et $x<-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur absolue d'une expression négative`, prompt: r`Lorsque $x<1$, exprimer $|x-1|$ sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "1-x", variable: "x" }, difficulty: 2 },
    { title: r`Calcul numérique avec deux valeurs absolues`, prompt: r`Pour $x=-3$, calculer $|x|+|x+5|$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Cas où $|x|=x$`, prompt: r`Parmi les nombres suivants, lesquels vérifient $|x|=x$ ?`, type: "multi", options: [r`$0$`, r`$-2$`, r`$5$`, r`$\frac12$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Signe de $x-2$`, prompt: r`Lorsque $x<2$, à quoi est égal $|x-2|$ ?`, type: "qcm", options: [r`$x-2$`, r`$x+2$`, r`$-x-2$`, r`$2-x$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Parité de $n^2+n$`, prompt: r`On veut montrer que pour tout entier $n$, $n^2+n$ est pair, en distinguant selon la parité de $n$. Pour $n=7$, donner la valeur de $\frac{n^2+n}{2}$.`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 3 },
    { title: r`Parité du carré d'un entier impair`, prompt: r`Soit $n$ un entier impair. L'entier $n^2$ est-il pair ou impair ?`, type: "short", answer: { type: "short", accepted: ["impair"] }, difficulty: 3 },
    { title: r`Expression d'une somme de valeurs absolues`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=|x|+|x-1|$. Pour $x \ge 1$, exprimer $f(x)$ sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "2*x-1", variable: "x" }, difficulty: 3 },
    { title: r`Égalité $|x-1|=1-x$`, prompt: r`Parmi les nombres suivants, lesquels vérifient $|x-1|=1-x$ ?`, type: "multi", options: [r`$x=0$`, r`$x=1$`, r`$x=2$`, r`$x=-3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Distance sur une droite graduée`, prompt: r`Sur une droite graduée, la distance entre les points d'abscisses $x$ et $3$ est $|x-3|$. Les points situés à une distance $5$ du point d'abscisse $3$ ont pour abscisses $3-5$ et $3+5$. Quelle est la plus grande de ces abscisses ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Minimum de $|x+1|+|x-2|$`, prompt: r`Déterminer la plus petite valeur de $|x+1|+|x-2|$ lorsque $x$ parcourt $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Ensemble de solutions d'une équation`, prompt: r`L'ensemble des solutions réelles de l'équation $|x-1|+|x-3|=2$ est :`, type: "qcm", options: [r`$\{2\}$`, r`$[1\,;\,3]$`, r`$\{1\,;\,3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum de trois valeurs absolues`, prompt: r`Déterminer la plus petite valeur de $|x-1|+|x-2|+|x-3|$ lorsque $x$ parcourt $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Diviseur universel de $n^3-n$`, prompt: r`Quel est le plus grand entier naturel qui divise $n^3-n$ pour tout entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Inégalités vraies pour tout réel`, prompt: r`Pour tout réel $x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$|x| \ge 0$`, r`$|x|=-x$`, r`$|x-1| \ge x-1$`, r`$|x|+|x-1| \ge 1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "2nde-logique-p5-s4": [
    { title: r`Réfuter un énoncé universel`, prompt: r`Pour prouver que l'énoncé « pour tout réel $x$, $x^2 \ge 3x$ » est faux, que suffit-il de faire ?`, type: "qcm", options: [r`Vérifier l'énoncé pour quelques valeurs de $x$.`, r`Exhiber un réel $x_0$ tel que $x_0^2<3x_0$.`, r`Démontrer que $x^2 \ge 3x$ pour tout réel $x$.`, r`Exhiber un réel $x_0$ tel que $x_0^2 \ge 3x_0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de la différence pour un contre-exemple`, prompt: r`Pour réfuter l'énoncé « pour tout réel $x$, $x^2 \ge 2x$ », on choisit $x=1$. Quelle valeur prend alors $x^2-2x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Un contre-exemple suffit-il ?`, prompt: r`Soit $P(x)$ une propriété définie pour tout $x$ d'un ensemble $E$. Un seul contre-exemple suffit-il pour prouver que l'énoncé « pour tout $x \in E$, $P(x)$ » est faux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombres qui réfutent une inégalité`, prompt: r`Parmi les nombres suivants, lesquels réfutent l'énoncé « pour tout réel $x$, $x^2 \ge 2x$ » ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$1$`, r`$\frac32$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 1 },
    { title: r`Plus petit contre-exemple entier`, prompt: r`Pour réfuter l'énoncé « pour tout entier naturel $n$, $n^2+n+1$ est pair », on choisit $n=1$. Quelle valeur obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Contre-exemple avec une valeur absolue`, prompt: r`L'énoncé « pour tout réel $x$, $|x+1|=|x|+1$ » est faux. Parmi les réels suivants, lequel est un contre-exemple ?`, type: "qcm", options: [r`$-2$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus petit entier réfutant une divisibilité`, prompt: r`Quel est le plus petit entier naturel qui réfute l'énoncé « pour tout entier naturel $n$, $n^2+n+3$ est divisible par $3$ » ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Exemples et démonstration universelle`, prompt: r`Soit $P(x)$ une propriété définie pour tout $x$ d'un ensemble $E$. Plusieurs exemples qui vérifient $P(x)$ pour différentes valeurs de $x$ suffisent-ils pour démontrer que $P(x)$ est vraie pour tout $x \in E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Contre-exemples d'une inégalité stricte`, prompt: r`Parmi les nombres suivants, lesquels sont des contre-exemples à l'énoncé « pour tout réel $x$, $2x+1>0$ » ?`, type: "multi", options: [r`$-2$`, r`$-\frac12$`, r`$0$`, r`$\frac12$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Entier qui dépasse le double de son carré`, prompt: r`Pour réfuter « pour tout entier naturel $n$, $n^2 \le 2n$ », on cherche un entier naturel $n$ tel que $n^2>2n$. Quel est le plus petit entier naturel qui convient ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Que conclure de trois exemples ?`, prompt: r`Un élève veut montrer que « pour tout réel $x$, $x^2+1 \ge 2x$ » est faux. Il calcule $x^2+1-2x$ pour $x=0$, $x=1$ et $x=2$ et trouve $1$, $0$ et $1$. Que peut-on conclure ?`, type: "qcm", options: [r`L'énoncé est faux, car il a trouvé $0$ pour $x=1$.`, r`L'énoncé est vrai, car les trois valeurs obtenues sont positives ou nulles.`, r`Ces trois exemples ne prouvent rien, ni la vérité ni la fausseté de l'énoncé.`, r`L'énoncé est faux, car il faudrait trouver une valeur négative.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Entiers réfutant une inégalité`, prompt: r`Combien d'entiers $x$ réfutent l'énoncé « pour tout entier $x$, $|x-2| \ge 1$ » ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Énoncés universels faux`, prompt: r`Parmi les énoncés suivants, lesquels sont faux ?`, type: "multi", options: [r`Pour tout réel $x$, $x^2 \ge 2x$.`, r`Pour tout réel $x$, $(x+1)^2 \ge 0$.`, r`Pour tout entier $n$, $n^2+n$ est pair.`, r`Pour tout réel $x$, $|x+1|=|x|+1$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Nombre de contre-exemples nécessaires`, prompt: r`Soit $P(x)$ une propriété définie pour $x \in E$. Combien de contre-exemples suffit-il de donner pour prouver que l'énoncé « pour tout $x \in E$, $P(x)$ » est faux ?`, type: "short", answer: { type: "short", accepted: ["1", "un", "un seul"] }, difficulty: 3 },
    { title: r`Égalité atteinte dans une inégalité stricte`, prompt: r`L'énoncé « pour tout réel $x>0$, $x+\frac{1}{x}>2$ » est faux : il existe un réel $x>0$ pour lequel $x+\frac{1}{x}=2$. Donner ce réel.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Le contre-exemple d'Euler`, prompt: r`On considère l'affirmation : « pour tout entier $n \ge 1$, le nombre $n^2+n+41$ est premier ». En calculant la valeur pour $n=40$, montrer que cette affirmation est fausse. Donner le plus petit entier $n \ge 1$ qui la réfute (on admet que les valeurs pour $1 \le n \le 39$ sont premières).`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 4 },
    { title: r`Erreur d'un raisonnement par exemples`, prompt: r`Un élève affirme : « J'ai vérifié que $x^2 \ge 2x$ pour $x=-2$, $x=2$, $x=3$ et $x=5$, donc $x^2 \ge 2x$ pour tout réel $x$. » Quelle est l'erreur de ce raisonnement ?`, type: "qcm", options: [r`Aucune : quatre exemples suffisent à démontrer un énoncé universel.`, r`Il a tort : des exemples ne démontrent jamais un énoncé universel, et $x=1$ est un contre-exemple.`, r`Il a tort : il faudrait vérifier au moins dix valeurs de $x$.`, r`Il a tort : $x=-2$ est en fait un contre-exemple.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Compter les entiers qui réfutent`, prompt: r`Combien d'entiers de l'intervalle $[-5\,;\,5]$ réfutent l'énoncé « pour tout réel $x$, $|x|=x$ » ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Énoncés réfutés par $x=2$`, prompt: r`Parmi les énoncés suivants, lesquels sont réfutés par la valeur $x=2$ ?`, type: "multi", options: [r`Pour tout réel $x$, $x^2 \le 2x$.`, r`Pour tout réel $x$, $x^2<2x$.`, r`Pour tout réel $x$, $x^2>2x$.`, r`Pour tout réel $x$, $x^2=2x$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Statut du contre-exemple et de l'exemple`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un seul contre-exemple suffit pour prouver qu'un énoncé universel est faux.`, r`Plusieurs exemples qui vérifient un énoncé universel le démontrent.`, r`Pour prouver que « pour tout $x \in E$, $P(x)$ » est faux, il faut trouver $x_0 \in E$ tel que $P(x_0)$ soit fausse.`, r`Si aucun contre-exemple n'a été trouvé, l'énoncé universel est vrai.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-logique-p6-s0": [
    { title: r`Annoncer la propriété à démontrer`, prompt: r`On veut démontrer que, pour tout réel $x$, $(x+1)^2 \ge 0$. Quelle phrase annonce correctement ce que l'on veut prouver ?`, type: "qcm", options: [r`Pour $x = 0$, on obtient $(0+1)^2 = 1 \ge 0$.`, r`Montrons que pour tout réel $x$, $(x+1)^2 \ge 0$.`, r`Il existe un réel $x$ tel que $(x+1)^2 \ge 0$.`, r`On a $(x+1)^2 \ge 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Le mot « Soit » dans une démonstration`, prompt: r`On lit au début d'une démonstration : « Soit $x$ un réel. » Le mot « Soit » introduit un réel ... . Quel adjectif complète correctement cette phrase ?`, type: "short", answer: { type: "short", accepted: ["quelconque", "arbitraire", "fixe"] }, difficulty: 1 },
    { title: r`Conclusions explicites d'une démonstration`, prompt: r`Une démonstration se termine par une phrase de conclusion explicite. Lesquelles de ces phrases peuvent conclure correctement la preuve de la propriété « pour tout réel $x$, $x^2 + 1 > 0$ » ?`, type: "multi", options: [r`Ainsi, pour tout réel $x$, $x^2 + 1 > 0$.`, r`Donc, pour tout réel $x$, $x^2 + 1 > 0$.`, r`Par conséquent, pour tout réel $x$, $x^2 + 1 > 0$.`, r`On a $x^2 + 1 > 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Le mot de liaison qui marque une conséquence`, prompt: r`Dans une démonstration, on écrit : « $x^2 \ge 0$, ...... $x^2 + 1 \ge 1$. » Quel mot de liaison de quatre lettres marque la conséquence et complète cette phrase ?`, type: "short", answer: { type: "short", accepted: ["donc"] }, difficulty: 1 },
    { title: r`Compléter la phrase d'annonce`, prompt: r`Pour commencer une démonstration, un élève écrit : « ...... que pour tout réel $x$, $x^2 \ge 0$. » Quel mot, à la première personne du pluriel, annonce ce qu'il veut prouver ?`, type: "short", answer: { type: "short", accepted: ["montrons", "montrons que"] }, difficulty: 1 },
    { title: r`Pourquoi trois exemples ne suffisent pas`, prompt: r`Un élève veut prouver que, pour tout réel $x$, $(x-1)^2 \ge 0$. Il écrit : « Pour $x = 0$, $x = 1$ et $x = 2$, l'inégalité est vraie, donc elle est vraie pour tout réel $x$. » Quel est le défaut de ce raisonnement ?`, type: "qcm", options: [r`Vérifier quelques exemples ne démontre pas une propriété valable pour tout réel $x$.`, r`Le calcul est faux pour $x = 0$.`, r`Il manque seulement la phrase d'annonce.`, r`Le raisonnement est correct, car trois exemples suffisent.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Introduire un réel quelconque`, prompt: r`Pour démontrer une propriété valable pour tout réel $x$, lesquelles de ces phrases introduisent correctement un réel $x$ quelconque ?`, type: "multi", options: [r`Soit $x$ un réel arbitraire.`, r`Fixons un réel $x$ quelconque.`, r`Soit $x \in \mathbb{R}$.`, r`Il existe un réel $x$ tel que $x \ge 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Justifier une égalité valable pour tout réel`, prompt: r`Pour démontrer que, pour tout réel $x$, $(2x-3)(x+1) = 2x^2 - x - 3$, quelle rédaction est rigoureuse ?`, type: "qcm", options: [r`On vérifie pour $x = 2$ : $(4-3)(3) = 3$ et $2 \times 4 - 2 - 3 = 3$, donc l'égalité est vraie pour tout réel $x$.`, r`On a $(2x-3)(x+1) = 2x^2 - x - 3$ pour $x = 0$, donc pour tout réel $x$.`, r`L'égalité est vraie pour $x = 0$, $x = 1$ et $x = 2$, donc pour tout réel $x$.`, r`Pour tout réel $x$, on développe : $(2x-3)(x+1) = 2x^2 + 2x - 3x - 3 = 2x^2 - x - 3$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Disjonction de cas selon la parité`, prompt: r`Pour démontrer que, pour tout entier naturel $n$, le produit $n(n+1)$ est pair, on raisonne par disjonction de cas selon la parité de $n$. Combien de cas faut-il distinguer ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Ordre des étapes d'une démonstration`, prompt: r`Parmi les quatre ordres proposés, lequel correspond à une démonstration rédigée dans les règles ?`, type: "qcm", options: [r`Conclure, puis annoncer ce que l'on veut prouver, puis poser les hypothèses, puis calculer.`, r`Annoncer ce que l'on veut prouver, poser les hypothèses, calculer en justifiant, puis conclure.`, r`Poser les hypothèses, conclure, annoncer ce que l'on veut prouver, puis calculer.`, r`Écrire les calculs, puis conclure, puis annoncer ce que l'on veut prouver et poser les hypothèses.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Développer pour prouver une égalité`, prompt: r`On veut démontrer que, pour tout réel $x$, $(x+3)^2 - (x-3)^2 = 12x$. En développant chaque carré, donner l'expression développée et réduite de $(x+3)^2 - (x-3)^2$.`, type: "expression", answer: { type: "expression", expected: "12*x", variable: "x" }, difficulty: 3 },
    { title: r`Preuve rigoureuse de $x^2 + 1 > 0$`, prompt: r`Parmi les quatre rédactions suivantes, laquelle démontre rigoureusement que, pour tout réel $x$, $x^2 + 1 > 0$ ?`, type: "qcm", options: [r`Pour $x = -1$, $x^2 + 1 = 2 > 0$, donc $x^2 + 1 > 0$ pour tout réel $x$.`, r`On a $x^2 + 1 > 0$ pour $x = 0$ et pour $x = 1$, donc c'est vrai pour tout réel $x$.`, r`Soit $x$ un réel. On sait que $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. Ainsi, pour tout réel $x$, $x^2 + 1 > 0$.`, r`Il existe un réel $x$ tel que $x^2 + 1 > 0$, donc pour tout réel $x$, $x^2 + 1 > 0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Analyser une démonstration rédigée`, prompt: r`On lit la démonstration suivante : « Montrons que pour tout réel $x$, $(x+1)^2 \ge 0$. Soit $x \in \mathbb{R}$. On a $(x+1)^2 \ge 0$ car un carré est positif ou nul. Donc, pour tout réel $x$, $(x+1)^2 \ge 0$. » Quelles affirmations sont vraies ?`, type: "multi", options: [r`La phrase « Montrons que… » annonce ce que l'on veut prouver.`, r`Le mot « Soit » introduit un réel $x$ quelconque.`, r`La dernière phrase est une conclusion explicite.`, r`La démonstration est fausse, car il faut vérifier l'inégalité pour $x = 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Disjonction de cas modulo 3`, prompt: r`Pour démontrer que, pour tout entier naturel $n$, le produit $n(n+1)(n+2)$ est divisible par $3$, on étudie les cas selon le reste de la division euclidienne de $n$ par $3$. Combien de cas distincts faut-il envisager ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Repérer l'erreur de rédaction`, prompt: r`Un élève rédige : « Pour $x = 2$, on a $(2-1)^2 = 1 \ge 0$, donc pour tout réel $x$, $(x-1)^2 \ge 0$. » Quelle critique est justifiée ?`, type: "qcm", options: [r`Il vérifie la propriété sur un seul exemple particulier au lieu de raisonner pour un réel $x$ quelconque.`, r`Le calcul pour $x = 2$ est faux.`, r`La conclusion est correctement démontrée.`, r`Il lui suffit d'ajouter la vérification pour $x = 3$ pour compléter la preuve.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplifier une expression sur son domaine`, prompt: r`Soit $f$ la fonction définie pour tout réel $x \neq 1$ par $f(x) = \dfrac{x^2 - 2x + 1}{x - 1}$. Pour démontrer que $f$ est une fonction affine, on commence par simplifier l'expression de $f(x)$ pour tout réel $x \neq 1$. Donner cette expression simplifiée.`, type: "expression", answer: { type: "expression", expected: "x-1", variable: "x" }, difficulty: 4 },
    { title: r`Preuve d'une inégalité stricte`, prompt: r`Pour démontrer que, pour tout réel $x$, $x^2 + 2x + 3 > 0$, laquelle de ces rédactions est rigoureuse et complète ?`, type: "qcm", options: [r`On teste $x = 0$, $x = -1$ et $x = 2$ : le résultat est strictement positif à chaque fois, donc la propriété est vraie pour tout réel $x$.`, r`Il existe un réel $x$ tel que $x^2 + 2x + 3 > 0$, donc la propriété est vraie pour tout réel $x$.`, r`On a $x^2 + 2x + 3 = (x+1)^2 + 2 \ge 2 > 0$ lorsque $x \ge 0$, ce qui suffit pour tout réel $x$.`, r`Soit $x$ un réel. On a $x^2 + 2x + 3 = (x+1)^2 + 2$. Or $(x+1)^2 \ge 0$, donc $(x+1)^2 + 2 \ge 2 > 0$. Ainsi, pour tout réel $x$, $x^2 + 2x + 3 > 0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Corriger une rédaction fautive`, prompt: r`Un élève écrit : « On a $(x+2)^2 = x^2 + 4$. En effet, pour $x = 0$, $(0+2)^2 = 4 = 0^2 + 4$. Donc, pour tout réel $x$, $(x+2)^2 = x^2 + 4$. » Quelles critiques sont justifiées ?`, type: "multi", options: [r`L'égalité annoncée est fausse : pour $x = 1$, $(1+2)^2 = 9$ alors que $1^2 + 4 = 5$.`, r`Vérifier l'égalité pour $x = 0$ ne démontre rien pour un réel $x$ quelconque.`, r`Il suffirait d'ajouter les vérifications pour $x = 1$ et $x = 2$ pour rendre l'égalité valable pour tout réel $x$.`, r`Pour un réel $x$ quelconque, le développement donne $(x+2)^2 = x^2 + 4x + 4$, différent de $x^2 + 4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Raisonner par contraposée`, prompt: r`On veut démontrer que, pour tout entier $n$, « si $n^2$ est impair, alors $n$ est impair ». En raisonnant par contraposée, quelle proposition suffit-il de démontrer ?`, type: "qcm", options: [r`Si $n$ est impair, alors $n^2$ est impair.`, r`Si $n^2$ est pair, alors $n$ est pair.`, r`Si $n$ est pair, alors $n^2$ est pair.`, r`Il existe un entier $n$ tel que $n^2$ soit impair et $n$ pair.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Coefficient dans une identité polynomiale`, prompt: r`Un élève veut démontrer que, pour tout réel $x$, $(x+1)^4 - (x-1)^4 = 8x(x^2 + 1)$. En développant les deux puissances quatrièmes pour un réel $x$ quelconque, quel est le coefficient de $x^3$ dans le membre de gauche développé et réduit ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "2nde-logique-p7-s0": [
    { title: r`Réciproque de « carré donc rectangle »`, prompt: r`On considère la proposition « Si $ABCD$ est un carré, alors $ABCD$ est un rectangle ». Quelle est la réciproque de cette proposition ?`, type: "qcm", options: [r`Si $ABCD$ est un rectangle, alors $ABCD$ est un carré.`, r`Si $ABCD$ n'est pas un rectangle, alors $ABCD$ n'est pas un carré.`, r`Si $ABCD$ n'est pas un carré, alors $ABCD$ n'est pas un rectangle.`, r`Si $ABCD$ est un carré, alors $ABCD$ est un rectangle.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Négation d'un énoncé universel`, prompt: r`Quelle est la négation de la proposition « $\forall x \in \mathbb{R},\ x^2 \ge 1$ » ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x^2 \le 1$`, r`$\forall x \in \mathbb{R},\ x^2 < 1$`, r`$\exists x \in \mathbb{R},\ x^2 < 1$`, r`$\exists x \in \mathbb{R},\ x^2 \le 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Négation de l'inégalité $x \ge 2$`, prompt: r`Quelle est la négation de l'inégalité « $x \ge 2$ » ?`, type: "qcm", options: [r`$x \le 2$`, r`$x < 2$`, r`$x > 2$`, r`$x \neq 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appartenance ou inclusion dans un intervalle`, prompt: r`Parmi les écritures suivantes concernant l'intervalle $[1\,;\,3]$, lesquelles sont correctes ?`, type: "multi", options: [r`$2 \in [1\,;\,3]$`, r`$\{2\} \subset [1\,;\,3]$`, r`$2 \subset [1\,;\,3]$`, r`$\{2\} \in [1\,;\,3]$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Nombre de contre-exemples pour réfuter un universel`, prompt: r`Pour prouver que la proposition « $\forall x \in E,\ P(x)$ » est fausse, combien de contre-exemples suffit-il de donner ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inverser deux quantificateurs dans $\mathbb{R}$`, prompt: r`Dans $\mathbb{R}$, on considère les deux propositions $P$ : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » et $Q$ : « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ ». Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$P$ est vraie et $Q$ est vraie.`, r`$P$ est vraie et $Q$ est fausse.`, r`$P$ est fausse et $Q$ est vraie.`, r`$P$ est fausse et $Q$ est fausse.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Négation d'un encadrement $1 \le x \le 5$`, prompt: r`Soit $x$ un réel. Parmi les propositions suivantes, lesquelles sont équivalentes à la négation de « $1 \le x \le 5$ » ?`, type: "multi", options: [r`$x < 1$ ou $x > 5$`, r`$x < 1$ et $x > 5$`, r`$x \notin [1\,;\,5]$`, r`$x \le 1$ ou $x \ge 5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Chercher un contre-exemple à une propriété de nombres premiers`, prompt: r`On considère la proposition « Pour tout entier naturel $n$, le nombre $n^2 + n + 11$ est premier ». Quel est le plus petit entier naturel $n$ qui fournit un contre-exemple à cette proposition ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Double inclusion pour prouver que deux ensembles sont égaux`, prompt: r`Soient $A$ et $B$ deux ensembles. Pour démontrer que $A = B$, il faut et il suffit de démontrer :`, type: "qcm", options: [r`$A \subset B$`, r`$B \subset A$`, r`$A \cap B = \varnothing$`, r`$A \subset B$ et $B \subset A$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution perdue en divisant par $x$`, prompt: r`Un élève résout dans $\mathbb{R}$ l'équation $x^2 = 3x$ en divisant les deux membres par $x$ ; il obtient $x = 3$ et conclut que l'ensemble des solutions est $\{3\}$. Quelle solution de l'équation a-t-il oubliée ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Repérer une implication utilisée à l'envers dans une résolution`, prompt: r`Un élève résout dans $\mathbb{R}$ l'équation $\sqrt{2x+3} = x$ et écrit les quatre lignes suivantes :
(1) $\sqrt{2x+3} = x \Rightarrow 2x+3 = x^2$ ;
(2) $x^2 - 2x - 3 = 0$ ;
(3) $(x-3)(x+1) = 0 \iff x = 3$ ou $x = -1$ ;
(4) donc l'ensemble des solutions est $\{3\,;\,-1\}$.
À quelle ligne se trouve l'erreur ?`, type: "qcm", options: [r`À la ligne (1) : l'égalité $2x+3 = x^2$ est fausse.`, r`À la ligne (2) : l'équation obtenue devrait être $x^2 + 2x + 3 = 0$.`, r`À la ligne (3) : la factorisation $(x-3)(x+1)$ est incorrecte.`, r`À la ligne (4) : la ligne (1) n'est qu'une implication, et $x = -1$ ne vérifie pas l'équation de départ.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Négation, contre-exemple et valeur de vérité`, prompt: r`Soit $P$ la proposition « $\forall x \in \mathbb{R},\ x^2 + 2x \ge 0$ ». Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ est vraie.`, r`La négation de $P$ est $\exists x \in \mathbb{R},\ x^2 + 2x < 0$.`, r`La négation de $P$ est $\forall x \in \mathbb{R},\ x^2 + 2x < 0$.`, r`Le réel $-1$ est un contre-exemple de $P$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Valeur interdite oubliée dans une simplification`, prompt: r`Un élève affirme : « Pour tout réel $x$, on a $\dfrac{x^2 - 1}{x - 1} = x + 1$. » Cette affirmation est fausse pour une seule valeur de $x$. Quelle est cette valeur ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Appartenance et inclusion entre un intervalle et un ensemble fini`, prompt: r`On considère les ensembles $A = [0\,;\,2]$ et $B = \{0\,;\,1\,;\,2\}$. Parmi les écritures suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$1 \in A$`, r`$A \subset B$`, r`$\{1\,;\,2\} \subset A$`, r`$B \in A$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Inclusion manquante dans une preuve d'égalité d'ensembles`, prompt: r`On pose $A = \{2k : k \in \mathbb{Z}\}$ l'ensemble des entiers pairs et $B = \{n \in \mathbb{Z} : n^2 \text{ est pair}\}$. Un élève écrit : « Si $n \in A$, alors $n = 2k$ avec $k \in \mathbb{Z}$, donc $n^2 = 4k^2 = 2(2k^2)$ est pair, donc $n \in B$. Ainsi $A = B$. » Qu'a réellement démontré cet élève ?`, type: "qcm", options: [r`Il a démontré $B \subset A$ ; il manque $A \subset B$.`, r`Il a démontré $A \subset B$ ; il manque $B \subset A$.`, r`Il a démontré les deux inclusions, donc $A = B$.`, r`Il n'a rien démontré, car un exemple ne prouve jamais une inclusion.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cas isolé oublié dans une inéquation produit`, prompt: r`Parmi les nombres entiers compris entre $-5$ et $5$, combien sont solutions de l'inéquation $(x - 2)^2(x + 3) \le 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Vrai ou faux pour quatre propositions quantifiées`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y^2 = x$`, r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ xy = 0$`, r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y = 1$`, r`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ (x+y)^2 = x^2 + y^2$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Inclusion d'intervalles dépendant d'un paramètre`, prompt: r`Pour chaque réel $m$, on pose $A_m = [m\,;\,m+2]$ et $B = [0\,;\,3]$. Combien de valeurs entières de $m$ vérifient $A_m \subset B$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Valeur de vérité d'une proposition à deux quantificateurs`, prompt: r`La proposition « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ (x+y)^2 = x^2 + y^2$ » est-elle vraie ou fausse ?`, type: "short", answer: { type: "short", accepted: ["vraie", "vrai"] }, difficulty: 4 },
    { title: r`Équivalence entre « $n^2$ impair » et « $n$ impair »`, prompt: r`Soit $n$ un entier relatif. La proposition « $n^2$ est impair si et seulement si $n$ est impair » est-elle vraie pour tout entier relatif $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
  ],
  "2nde-logique-p8-s0": [
    { title: r`Négation de la définition de la convergence`, prompt: r`La définition de la convergence d'une suite $(u_n)$ vers un réel $\ell$ est : $\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert \le \varepsilon$. Quelle est sa négation ?`, type: "qcm", options: [r`$\exists \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$`, r`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$`, r`$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$`, r`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert < \varepsilon$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rang à partir duquel $u_n \le \varepsilon$`, prompt: r`Soit $(u_n)$ la suite définie pour $n \ge 1$ par $u_n = \frac{3}{n}$. Pour $\varepsilon = 0{,}01$, quel est le plus petit entier $N$ tel que, pour tout $n \ge N$, $\lvert u_n \rvert \le \varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 1 },
    { title: r`Quantificateur sur $\varepsilon$ dans la négation`, prompt: r`Dans la négation de la définition de la convergence d'une suite, quel quantificateur porte sur $\varepsilon$ ? Répondre par « pour tout » ou par « il existe ».`, type: "short", answer: { type: "short", accepted: ["il existe", "existe"] }, difficulty: 1 },
    { title: r`Négation d'un « il existe »`, prompt: r`Quelle est la négation de l'affirmation « il existe un réel $x$ tel que $x^2 = 2$ » ?`, type: "qcm", options: [r`Il existe un réel $x$ tel que $x^2 \neq 2$.`, r`Pour tout réel $x$, $x^2 = 2$.`, r`Pour tout réel $x$, $x^2 \neq 2$.`, r`Il existe un réel $x$ tel que $x^2 \le 2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vrai ou faux pour des formules quantifiées`, prompt: r`Parmi les formules suivantes, lesquelles sont vraies dans $\mathbb{R}$ ?`, type: "multi", options: [r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$`, r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$`, r`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y = y + x$`, r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ xy = 1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Négation d'une formule à deux quantificateurs`, prompt: r`Quelle est la négation de la formule « pour tout réel $x$, il existe un réel $y$ tel que $y > x^2$ » ?`, type: "qcm", options: [r`Il existe un réel $x$ tel que, pour tout réel $y$, $y \le x^2$.`, r`Pour tout réel $x$, il existe un réel $y$ tel que $y \le x^2$.`, r`Il existe un réel $x$ et il existe un réel $y$ tels que $y \le x^2$.`, r`Pour tout réel $x$, pour tout réel $y$, $y > x^2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Seuil d'une suite homographique`, prompt: r`Soit $(u_n)$ la suite définie pour $n \in \mathbb{N}$ par $u_n = \frac{2n}{n+1}$. Pour $\varepsilon = 0{,}1$, quel est le plus petit entier $N$ tel que, pour tout $n \ge N$, $\lvert u_n - 2 \rvert \le \varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 2 },
    { title: r`Formulations équivalentes de la négation`, prompt: r`Soit $(u_n)$ une suite et $\ell$ un réel. Parmi les affirmations suivantes, lesquelles sont équivalentes à la négation de « $(u_n)$ converge vers $\ell$ » ?`, type: "multi", options: [r`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$`, r`Il existe $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, on trouve $n \ge N$ avec $\lvert u_n - \ell \rvert > \varepsilon$.`, r`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert \ge \varepsilon$`, r`$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nier « la suite est majorée »`, prompt: r`Dire que la suite $(u_n)$ est majorée signifie : il existe un réel $M$ tel que, pour tout entier $n$, $u_n \le M$. Quelle affirmation traduit que $(u_n)$ n'est pas majorée ?`, type: "qcm", options: [r`Pour tout réel $M$, pour tout entier $n$, $u_n \le M$.`, r`Il existe un réel $M$ tel que, pour tout entier $n$, $u_n > M$.`, r`Il existe un réel $M$ et il existe un entier $n$ tels que $u_n > M$.`, r`Pour tout réel $M$, il existe un entier $n$ tel que $u_n > M$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Négation d'une inégalité entre fonctions`, prompt: r`Soit $f$ et $g$ deux fonctions définies sur $\mathbb{R}$. La négation de « pour tout réel $x$, $f(x) \le g(x)$ » s'écrit « il existe un réel $x$ tel que $f(x)$ ... $g(x)$ ». Compléter par l'une des expressions : inférieur ou égal, strictement inférieur, supérieur ou égal, strictement supérieur.`, type: "short", answer: { type: "short", accepted: ["strictement superieur"] }, difficulty: 2 },
    { title: r`Contre-exemple $\varepsilon$ pour une suite alternée`, prompt: r`Soit $(u_n)$ définie par $u_n = 1$ si $n$ est pair et $u_n = 0$ si $n$ est impair. Pour montrer que $(u_n)$ ne converge pas vers $\ell = \frac{1}{2}$, on veut choisir $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, il existe $n \ge N$ avec $\lvert u_n - \frac{1}{2} \rvert > \varepsilon$. Quel choix de $\varepsilon$ convient ?`, type: "qcm", options: [r`$\varepsilon = \frac{1}{2}$`, r`$\varepsilon = \frac{3}{4}$`, r`$\varepsilon = 1$`, r`$\varepsilon = \frac{1}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compter les rangs qui contredisent la convergence`, prompt: r`Soit $(u_n)$ la suite définie pour $n \ge 1$ par $u_n = 2 + (-1)^n + \frac{1}{n}$ et $\ell = 2$. Pour $\varepsilon = 1$, la propriété « pour tout $N \in \mathbb{N}$, il existe $n \ge N$ tel que $\lvert u_n - \ell \rvert > \varepsilon$ » est vraie. Parmi les entiers $n$ tels que $10 \le n \le 20$, combien vérifient $\lvert u_n - 2 \rvert > 1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Nier une implication quantifiée`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. Quelle est la négation de « pour tout réel $x$, si $f(x) = 0$ alors $x = 0$ » ?`, type: "qcm", options: [r`Pour tout réel $x$, $f(x) = 0$ et $x \neq 0$.`, r`Il existe un réel $x$ tel que $f(x) = 0$ et $x \neq 0$.`, r`Il existe un réel $x$ tel que $f(x) \neq 0$ et $x = 0$.`, r`Pour tout réel $x$, si $f(x) \neq 0$ alors $x \neq 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nier la croissance d'une suite`, prompt: r`Une suite $(u_n)$ est dite croissante lorsque, pour tout $n \in \mathbb{N}$, $u_n \le u_{n+1}$. Parmi les affirmations suivantes, lesquelles sont équivalentes à « la suite $(u_n)$ n'est pas croissante » ?`, type: "multi", options: [r`$\exists n \in \mathbb{N},\ u_n > u_{n+1}$`, r`$\forall n \in \mathbb{N},\ u_n > u_{n+1}$`, r`Il existe un rang $n$ tel que $u_n > u_{n+1}$.`, r`$\exists n \in \mathbb{N},\ u_n \ge u_{n+1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Seuil strict dans un ensemble de fractions`, prompt: r`Soit $A = \{ \frac{1}{n} \,;\, n \in \mathbb{N}^* \}$. Pour $\varepsilon = 0{,}04$, quel est le plus petit entier $n \ge 1$ tel que $\frac{1}{n} < \varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Rang explicite pour une fraction rationnelle`, prompt: r`Soit $(u_n)$ la suite définie pour $n \in \mathbb{N}$ par $u_n = \frac{3n+5}{n+2}$. Pour $\varepsilon = 0{,}01$, quel est le plus petit entier $N$ tel que, pour tout $n \ge N$, $\lvert u_n - 3 \rvert \le \varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 98 }, difficulty: 4 },
    { title: r`Propriétés vraies pour toute suite convergente`, prompt: r`Soit $(u_n)$ une suite réelle et $\ell$ un réel. Parmi les implications suivantes, lesquelles sont vraies pour toute suite $(u_n)$ et tout réel $\ell$ ?`, type: "multi", options: [r`Si $(u_n)$ converge vers $\ell$, alors pour tout $\varepsilon > 0$, il existe un rang $n$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$.`, r`Si pour tout $\varepsilon > 0$, il existe un rang $n$ tel que $\lvert u_n - \ell \rvert < \varepsilon$, alors $(u_n)$ converge vers $\ell$.`, r`Si $(u_n)$ ne converge pas vers $\ell$, alors il existe $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, il existe $n \ge N$ avec $\lvert u_n - \ell \rvert > \varepsilon$.`, r`Si $(u_n)$ converge vers $\ell$, alors pour tout $\varepsilon > 0$ et pour tout $n \in \mathbb{N}$, $\lvert u_n - \ell \rvert \le \varepsilon$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Seuil avec un carré au dénominateur`, prompt: r`Soit $(u_n)$ la suite définie pour $n \in \mathbb{N}$ par $u_n = 1 - \frac{1}{(n+1)^2}$. Pour $\varepsilon = \frac{1}{50}$, quel est le plus petit entier $N$ tel que, pour tout $n \ge N$, $\lvert u_n - 1 \rvert \le \varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Nier « la suite n'est pas majorée »`, prompt: r`Une suite $(u_n)$ est dite non majorée lorsque : pour tout réel $M$, il existe un entier $n$ tel que $u_n > M$. Quelle est la négation de cette propriété, c'est-à-dire la définition de « $(u_n)$ est majorée » ?`, type: "qcm", options: [r`Pour tout réel $M$, il existe un entier $n$ tel que $u_n \le M$.`, r`Il existe un réel $M$ tel que, pour tout entier $n$, $u_n < M$.`, r`Il existe un réel $M$ tel que, pour tout entier $n$, $u_n \le M$.`, r`Il existe un réel $M$ et un entier $n$ tels que $u_n \le M$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vérifier la négation sur une suite alternée`, prompt: r`Soit $(u_n)$ la suite définie pour $n \in \mathbb{N}$ par $u_n = (-1)^n$. Répondre par oui ou non : la suite $(u_n)$ vérifie-t-elle la formule $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - 1 \rvert > \varepsilon$ ?`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
  ],
  "2nde-logique-p8-s1": [
    { title: r`Les deux étapes du principe de récurrence`, prompt: r`Que doit-on faire dans une démonstration par récurrence pour prouver que $P(n)$ est vraie pour tout $n \ge n_0$ ?`, type: "qcm", options: [r`Vérifier $P(n_0)$, puis supposer $P(n)$ vraie pour un $n \ge n_0$ fixé et démontrer $P(n+1)$.`, r`Supposer $P(n)$ vraie pour tout $n \ge n_0$ et en déduire $P(n+1)$.`, r`Vérifier $P(n)$ pour $n = n_0$, $n = n_0+1$ et $n = n_0+2$, puis conclure.`, r`Supposer $P(n)$ fausse et aboutir à une contradiction.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des entiers impairs jusqu'à 19`, prompt: r`En utilisant l'identité $1 + 3 + 5 + \cdots + (2n-1) = n^2$, démontrée par récurrence pour tout $n \ge 1$, calculer la somme $1 + 3 + 5 + \cdots + 19$.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Nommer l'étape de l'hérédité`, prompt: r`Comment appelle-t-on l'étape d'une démonstration par récurrence où l'on suppose $P(n)$ vraie pour un certain $n \ge n_0$ fixé et où l'on démontre $P(n+1)$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["hérédité"] }, difficulty: 1 },
    { title: r`Ce qu'il faut démontrer au rang $n+1$`, prompt: r`On veut démontrer par récurrence que, pour tout $n \ge 1$, $2^n \ge n+1$. Dans l'hérédité, on suppose que $2^n \ge n+1$ pour un certain $n \ge 1$. Quelle inégalité faut-il alors démontrer pour le rang $n+1$ ?`, type: "qcm", options: [r`$2^{n+1} \ge n+1$`, r`$2^{n+1} \ge n+2$`, r`$2^{n+1} \ge n+3$`, r`$2^n \ge n+2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vrai ou faux sur le principe de récurrence`, prompt: r`À propos du principe de récurrence, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'initialisation consiste à vérifier que $P(n_0)$ est vraie.`, r`L'hérédité consiste à supposer $P(n)$ vraie pour un certain $n \ge n_0$ et à démontrer $P(n+1)$.`, r`L'hérédité seule suffit à prouver que $P(n)$ est vraie pour tout $n \ge n_0$.`, r`Le rang de départ $n_0$ peut être $0$, $1$, $2$ ou tout autre entier.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Somme des puissances de 2 jusqu'à $2^8$`, prompt: r`On admet que, pour tout $n \ge 1$, $1 + 2 + 4 + \cdots + 2^{n-1} = 2^n - 1$. Quelle est la valeur de la somme $1 + 2 + 4 + \cdots + 256$ ?`, type: "numeric", answer: { type: "numeric", value: 511 }, difficulty: 2 },
    { title: r`Hérédité d'une divisibilité par 3`, prompt: r`On veut montrer par récurrence que, pour tout $n \ge 1$, $4^n - 1$ est divisible par $3$. Dans l'hérédité, on suppose que $4^n - 1$ est divisible par $3$. Quelle égalité permet de démontrer que $4^{n+1} - 1$ est divisible par $3$ ?`, type: "qcm", options: [r`$4^{n+1} - 1 = 4(4^n - 1) + 1$`, r`$4^{n+1} - 1 = 4(4^n - 1)$`, r`$4^{n+1} - 1 = 4(4^n - 1) + 3$`, r`$4^{n+1} - 1 = 3(4^n - 1) + 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des $n$ premiers entiers`, prompt: r`Montrer par récurrence que, pour tout $n \ge 1$, $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$. Donner l'expression de cette somme en fonction de $n$ (écrite avec la variable $n$).`, type: "expression", answer: { type: "expression", expected: "n*(n+1)/2", variable: "n" }, difficulty: 2 },
    { title: r`Rang de départ pour $2^n \ge n^3$`, prompt: r`Quel est le plus petit entier $n_0$ tel que l'inégalité $2^n \ge n^3$ soit vraie pour tout $n \ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Analyser la propriété $2^n \ge n^2$`, prompt: r`On considère la propriété $P(n)$ : « $2^n \ge n^2$ », définie pour tout entier $n \ge 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(3)$ est fausse, car $2^3 = 8$ est strictement inférieur à $3^2 = 9$.`, r`$P(0)$, $P(1)$, $P(2)$ et $P(4)$ sont vraies.`, r`L'hérédité seule, à partir du rang $4$, permet de conclure que $P(n)$ est vraie pour tout $n \ge 4$.`, r`$P(n)$ est vraie pour tout $n \ge 4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme des carrés des dix premiers entiers`, prompt: r`On a démontré par récurrence que, pour tout $n \ge 1$, $1^2 + 2^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}$. Calculer la somme $1^2 + 2^2 + \cdots + 10^2$.`, type: "numeric", answer: { type: "numeric", value: 385 }, difficulty: 3 },
    { title: r`Accroissement d'une somme télescopique`, prompt: r`Pour $n \ge 1$, on pose $S_n = \frac{1}{1 \times 2} + \frac{1}{2 \times 3} + \cdots + \frac{1}{n(n+1)}$. On veut montrer par récurrence que $S_n = \frac{n}{n+1}$. Exprimer $S_{n+1} - S_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/((n+1)*(n+2))", variable: "n" }, difficulty: 3 },
    { title: r`Repérer la faille d'une récurrence sur les âges`, prompt: r`On prétend montrer que, dans toute assemblée de $n$ personnes, toutes les personnes ont le même âge. Initialisation : pour $n = 1$, c'est évident. Hérédité : supposons la propriété vraie au rang $n$. Dans une assemblée de $n+1$ personnes, retirons la première : les $n$ restantes ont le même âge ; retirons la dernière : les $n$ premières ont le même âge ; par transitivité, les $n+1$ personnes ont le même âge. Où ce raisonnement échoue-t-il ?`, type: "qcm", options: [r`À l'initialisation, car pour $n = 1$ la propriété n'a pas de sens.`, r`Dans l'hérédité, pour tout $n \ge 2$, car retirer une personne change l'âge des autres.`, r`Nulle part : la propriété est vraie pour tout $n \ge 1$.`, r`Dans l'hérédité, au passage de $n = 1$ à $n = 2$, car les deux sous-ensembles de $n$ personnes n'ont aucune personne en commun.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Terme d'une suite définie par récurrence`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = 2u_n + 1$. On démontre par récurrence que $u_n = 2^{n+1} - 1$. Calculer $u_5$.`, type: "numeric", answer: { type: "numeric", value: 63 }, difficulty: 3 },
    { title: r`Situations qui permettent de conclure par récurrence`, prompt: r`Soit $n_0$ un entier et $P(n)$ une propriété définie pour tout entier $n \ge n_0$. Parmi les situations suivantes, lesquelles permettent de conclure que $P(n)$ est vraie pour tout $n \ge n_0$ ?`, type: "multi", options: [r`$P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n)$ implique $P(n+1)$.`, r`$P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n+1)$ implique $P(n)$.`, r`$P(n_0)$ et $P(n_0+1)$ sont vraies et, pour tout $n \ge n_0$, $P(n)$ implique $P(n+1)$.`, r`$P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n)$ implique $P(n+2)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme des produits de deux entiers consécutifs`, prompt: r`On a démontré par récurrence que, pour tout $n \ge 1$, $1 \times 2 + 2 \times 3 + \cdots + n(n+1) = \frac{n(n+1)(n+2)}{3}$. Calculer la somme $1 \times 2 + 2 \times 3 + \cdots + 10 \times 11$.`, type: "numeric", answer: { type: "numeric", value: 440 }, difficulty: 4 },
    { title: r`Rang de départ pour $2^n \ge 3n^2$`, prompt: r`Quel est le plus petit entier $n_0$ tel que l'inégalité $2^n \ge 3n^2$ soit vraie pour tout $n \ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Hérédité d'une divisibilité par 8`, prompt: r`On veut montrer par récurrence que, pour tout $n \ge 1$, $3^{2n} - 1$ est divisible par $8$. Dans l'hérédité, on suppose que $3^{2n} - 1$ est divisible par $8$. Quelle égalité permet de démontrer que $3^{2(n+1)} - 1$ est divisible par $8$ ?`, type: "qcm", options: [r`$3^{2(n+1)} - 1 = 9(3^{2n} - 1) + 8$`, r`$3^{2(n+1)} - 1 = 3(3^{2n} - 1) + 2$`, r`$3^{2(n+1)} - 1 = 9(3^{2n} - 1) + 1$`, r`$3^{2(n+1)} - 1 = 9(3^{2n} - 1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme pondérée par les puissances de 2`, prompt: r`On a démontré par récurrence que, pour tout $n \ge 1$, $1 + 2 \times 2 + 3 \times 2^2 + \cdots + n \times 2^{n-1} = 1 + (n-1)2^n$. Calculer la somme $1 + 2 \times 2 + 3 \times 2^2 + \cdots + 10 \times 2^9$.`, type: "numeric", answer: { type: "numeric", value: 9217 }, difficulty: 4 },
    { title: r`Vérifications finies et démonstration`, prompt: r`Un élève vérifie qu'une propriété $P(n)$ est vraie pour $n = 1, 2, \ldots, 1000$ et conclut qu'elle est vraie pour tout $n \ge 1$. Répondre par oui ou non : ce raisonnement est-il une démonstration par récurrence valable ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "2nde-logique-p8-s2": [
    { title: r`Quinze chaussettes dans sept tiroirs`, prompt: r`On range $15$ chaussettes dans $7$ tiroirs. Quelle affirmation est nécessairement vraie ?`, type: "qcm", options: [r`Au moins un tiroir contient au moins $3$ chaussettes.`, r`Au moins un tiroir contient au moins $4$ chaussettes.`, r`Chaque tiroir contient au moins $2$ chaussettes.`, r`Il existe un tiroir contenant exactement $3$ chaussettes.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deux personnes nées le même jour de la semaine`, prompt: r`La semaine compte $7$ jours. Combien de personnes faut-il réunir au minimum pour être certain que deux d'entre elles soient nées le même jour de la semaine ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Dix objets dans dix tiroirs`, prompt: r`Vrai ou faux : si l'on range $10$ objets dans $10$ tiroirs, alors nécessairement un tiroir contient au moins deux objets. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Reconnaître les tiroirs et les objets`, prompt: r`Pour montrer que parmi $37$ personnes, deux au moins sont nées le même mois, on applique le principe des tiroirs. Quels sont les tiroirs et les objets ?`, type: "qcm", options: [r`Tiroirs : les $37$ personnes ; objets : les $12$ mois.`, r`Tiroirs : les $12$ mois ; objets : les $37$ personnes.`, r`Tiroirs : les $31$ jours du mois ; objets : les $37$ personnes.`, r`Tiroirs : les $37$ personnes ; objets : les $7$ jours de la semaine.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vrai ou faux sur le rangement en tiroirs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si l'on range $13$ objets dans $12$ tiroirs, au moins un tiroir contient au moins $2$ objets.`, r`Si l'on range $12$ objets dans $12$ tiroirs, au moins un tiroir est vide.`, r`Si l'on range $25$ objets dans $12$ tiroirs, au moins un tiroir contient au moins $3$ objets.`, r`Si l'on range $24$ objets dans $12$ tiroirs, au moins un tiroir contient au moins $3$ objets.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Billes de cinq couleurs`, prompt: r`Un sac contient un grand nombre de billes de $5$ couleurs différentes. Combien faut-il tirer de billes au minimum, sans regarder, pour être certain d'en avoir au moins deux de la même couleur ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Trente-deux élèves et les douze mois`, prompt: r`Dans une classe de $32$ élèves, au moins combien d'élèves sont nés le même mois ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Six entiers et leur différence`, prompt: r`On choisit six entiers deux à deux distincts. Quel entier divise nécessairement la différence de deux d'entre eux ?`, type: "qcm", options: [r`$4$`, r`$7$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Tiroirs bien remplis`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`En rangeant $100$ objets dans $15$ tiroirs, au moins un tiroir contient au moins $7$ objets.`, r`En rangeant $100$ objets dans $15$ tiroirs, au moins un tiroir contient au moins $8$ objets.`, r`En rangeant $20$ objets dans $6$ tiroirs, au moins un tiroir contient au moins $4$ objets.`, r`En rangeant $20$ objets dans $6$ tiroirs, au moins un tiroir contient au moins $5$ objets.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Même reste modulo 4`, prompt: r`Combien faut-il choisir de nombres au minimum parmi les entiers de $1$ à $20$ pour être sûr que deux d'entre eux aient le même reste dans la division euclidienne par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Cinq points dans un carré de côté 2`, prompt: r`Combien faut-il placer de points au minimum dans un carré de côté $2$ pour être certain que deux d'entre eux soient à une distance au plus $\sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Différence, somme, produit et reste`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Parmi $7$ entiers, il y en a toujours deux dont la différence est divisible par $6$.`, r`Parmi $5$ entiers, il y en a toujours deux dont la somme est paire.`, r`Parmi $4$ entiers, il y en a toujours deux dont le produit est pair.`, r`Parmi $4$ entiers, il y en a toujours deux dont la somme est divisible par $3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Trois personnes nées le même mois ?`, prompt: r`Dans un groupe de $24$ personnes, peut-on être certain que trois d'entre elles au moins sont nées le même mois ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Cinq personnes nées le même mois`, prompt: r`L'année compte $12$ mois. Combien de personnes faut-il réunir au minimum pour être certain que cinq d'entre elles au moins soient nées le même mois ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 3 },
    { title: r`Sept cartes de la même couleur`, prompt: r`On tire des cartes d'un jeu classique de $52$ cartes (sans joker), réparties en $4$ couleurs de $13$ cartes. Combien faut-il tirer de cartes au minimum pour être certain d'avoir au moins $7$ cartes de la même couleur ?`, type: "qcm", options: [r`$24$`, r`$25$`, r`$28$`, r`$49$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dix points dans un carré de côté 3`, prompt: r`Combien faut-il placer de points au minimum dans un carré de côté $3$ pour être certain que deux d'entre eux soient à une distance au plus $\sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Deux nombres dont l'un divise l'autre`, prompt: r`Combien faut-il choisir de nombres au minimum parmi les entiers de $1$ à $20$ pour être certain que deux d'entre eux vérifient : l'un est divisible par l'autre ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Nombre d'amis dans un groupe de huit personnes`, prompt: r`Dans un groupe de $8$ personnes, on note pour chacune le nombre de ses amis parmi les $7$ autres personnes. Quel est le nombre maximal de valeurs différentes que peuvent prendre ces $8$ nombres ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Deux nombres de somme 101`, prompt: r`Combien faut-il choisir de nombres au minimum parmi les entiers de $1$ à $100$ pour être certain que deux d'entre eux au moins aient une somme égale à $101$ ?`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 4 },
    { title: r`Trois amis ou trois inconnus`, prompt: r`Dans un groupe de $6$ personnes, deux personnes sont dites amies si elles se connaissent (la relation est symétrique). Quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`Il existe toujours $3$ personnes qui se connaissent deux à deux.`, r`Il existe toujours $3$ personnes qui ne se connaissent aucune deux à deux.`, r`Il existe toujours $4$ personnes qui se connaissent deux à deux.`, r`Il existe toujours soit $3$ personnes qui se connaissent deux à deux, soit $3$ personnes qui ne se connaissent aucune deux à deux.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "2nde-logique-p8-s3": [
    { title: r`Reste de la division de $N$ par $p_i$`, prompt: r`Dans la démonstration d'Euclide, on suppose que les seuls nombres premiers sont $p_1, p_2, \ldots, p_k$ et on pose $N = p_1 p_2 \cdots p_k + 1$. Quel est le reste de la division euclidienne de $N$ par $p_i$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$p_i$`, r`$p_i + 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $2 \times 3 \times 5 + 1$`, prompt: r`En posant $N = 2 \times 3 \times 5 + 1$, que vaut $N$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 1 },
    { title: r`Le nombre $N$ est-il toujours premier ?`, prompt: r`Vrai ou faux : dans la démonstration d'Euclide, le nombre $N = p_1 p_2 \cdots p_k + 1$ est nécessairement un nombre premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Pourquoi $N$ possède-t-il un diviseur premier ?`, prompt: r`Dans la démonstration d'Euclide, pourquoi le nombre $N = p_1 p_2 \cdots p_k + 1$ possède-t-il un diviseur premier $q$ ?`, type: "qcm", options: [r`Parce que $N$ est impair.`, r`Parce que $N$ est premier.`, r`Parce que tout entier strictement supérieur à $1$ possède au moins un diviseur premier.`, r`Parce que $p_1 = 2$ divise $N$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ce que dit vraiment la preuve d'Euclide`, prompt: r`Dans la démonstration d'Euclide, quelles affirmations sont vraies ?`, type: "multi", options: [r`On suppose par l'absurde qu'il n'existe qu'un nombre fini de nombres premiers.`, r`On note $p_1, p_2, \ldots, p_k$ la liste de tous les nombres premiers.`, r`Le nombre $N = p_1 p_2 \cdots p_k + 1$ est nécessairement premier.`, r`Le diviseur premier $q$ de $N$ est différent de chacun des $p_i$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Jusqu'où tester la divisibilité de 211`, prompt: r`Pour montrer que $211$ est un nombre premier, il suffit de tester sa divisibilité par les nombres premiers $p$ tels que $p^2 \le 211$. Quel est le plus grand nombre premier à tester ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Pourquoi $q$ diffère-t-il des $p_i$ ?`, prompt: r`Dans la démonstration d'Euclide, pourquoi le diviseur premier $q$ de $N = p_1 p_2 \cdots p_k + 1$ ne peut-il être égal à l'un des $p_i$ ?`, type: "qcm", options: [r`Parce que $q$ est strictement plus grand que chacun des $p_i$.`, r`Parce que $N$ est impair.`, r`Parce que $q$ s'écrit avec deux chiffres.`, r`Parce que la division de $N$ par $p_i$ donne pour reste $1$, donc $p_i$ ne divise pas $N$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit des six premiers nombres premiers`, prompt: r`Calculer $N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$.`, type: "numeric", answer: { type: "numeric", value: 30031 }, difficulty: 2 },
    { title: r`30031 est-il premier ?`, prompt: r`Le nombre $30031 = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$ est-il un nombre premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître des nombres premiers`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$91$`, r`$97$`, r`$111$`, r`$113$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Diviseur premier de 30031 supérieur à 13`, prompt: r`On considère $N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031$. On admet que $30031 = 59 \times 509$. Quel est le plus petit nombre premier strictement supérieur à $13$ qui divise $N$ ?`, type: "numeric", answer: { type: "numeric", value: 59 }, difficulty: 3 },
    { title: r`Nombres premiers autour de 220`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$211$`, r`$221$`, r`$223$`, r`$231$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Choisir un début de rédaction correct`, prompt: r`Voici quatre débuts de rédaction pour la démonstration d'Euclide. Lequel est correct ?`, type: "qcm", options: [r`Supposons qu'il n'existe qu'un nombre fini de nombres premiers $p_1, \ldots, p_k$, et posons $N = p_1 \cdots p_k + 1$.`, r`Supposons qu'il existe une infinité de nombres premiers $p_1, \ldots, p_k$, et posons $N = p_1 \cdots p_k + 1$.`, r`Supposons qu'il n'existe qu'un nombre fini de nombres premiers $p_1, \ldots, p_k$, et posons $N = p_1 \cdots p_k - 1$.`, r`Pour tout entier $N$, posons $N = p_1 \cdots p_k + 1$ et concluons que $N$ est premier.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petit diviseur premier de $6! + 1$`, prompt: r`On considère $N = 6! + 1 = 720 + 1 = 721$. Quel est le plus petit diviseur premier de $721$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Premier produit augmenté de 1 qui n'est pas premier`, prompt: r`Pour $k \ge 1$, on note $E_k = p_1 p_2 \cdots p_k + 1$, où $p_1, \ldots, p_k$ sont les $k$ plus petits nombres premiers. On admet que $E_1 = 3$, $E_2 = 7$, $E_3 = 31$, $E_4 = 211$ et $E_5 = 2311$ sont premiers. Quel est le plus petit entier $k$ tel que $E_k$ ne soit pas premier ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Des premiers de la forme $4k+3$`, prompt: r`Pour montrer qu'il existe une infinité de nombres premiers de la forme $4k+3$, on raisonne par l'absurde : on suppose que ce sont exactement $p_1, \ldots, p_k$ et on pose $N = 4p_1 p_2 \cdots p_k - 1$. Avec $p_1 = 3$ et $p_2 = 7$, que vaut $N$ ?`, type: "numeric", answer: { type: "numeric", value: 83 }, difficulty: 4 },
    { title: r`Trois nombres premiers espacés de 2`, prompt: r`Combien de nombres premiers $p$ sont tels que $p$, $p+2$ et $p+4$ soient tous les trois des nombres premiers ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Plus petit diviseur premier de $a_5$`, prompt: r`On définit la suite $(a_n)$ par $a_1 = 2$ et, pour tout $n \ge 1$, $a_{n+1} = a_1 a_2 \cdots a_n + 1$. On a $a_2 = 3$, $a_3 = 7$ et $a_4 = 43$. Calculer $a_5$, puis donner son plus petit diviseur premier.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Synthèse sur la preuve d'Euclide`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p_1, \ldots, p_k$ étaient les seuls nombres premiers, alors $N = p_1 \cdots p_k + 1$ ne serait divisible par aucun nombre premier.`, r`Le produit de nombres premiers tous congrus à $1$ modulo $4$ est congru à $1$ modulo $4$.`, r`Le nombre $30031 = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$ est premier.`, r`Le nombre $30031$ est divisible par $59$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Ce que la preuve d'Euclide permet de conclure`, prompt: r`Vrai ou faux : la démonstration d'Euclide, qui construit $N = p_1 p_2 \cdots p_k + 1$, fournit une liste explicite contenant tous les nombres premiers. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
  ],
  "2nde-logique-p8-s4": [
    { title: r`Méthode rigoureuse pour prouver $A = B$`, prompt: r`Pour démontrer rigoureusement que deux ensembles $A$ et $B$ sont égaux, quelle méthode faut-il utiliser ?`, type: "qcm", options: [r`Dessiner le diagramme de Venn de $A$ et $B$ et vérifier que les deux zones coïncident.`, r`Montrer que $A \subset B$.`, r`Montrer que $A \subset B$ et que $B \subset A$.`, r`Vérifier que $A$ et $B$ ont le même nombre d'éléments.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nommer la méthode de preuve d'une égalité`, prompt: r`Compléter : pour démontrer que deux ensembles $A$ et $B$ sont égaux, on démontre la double ... . Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["inclusion"] }, difficulty: 1 },
    { title: r`Compter les éléments de $(A \cap B) \cup (A \cap C)$`, prompt: r`On considère $A = \{1,2,3,4\}$, $B = \{2,3,5\}$ et $C = \{3,4,6\}$. Combien d'éléments possède l'ensemble $(A \cap B) \cup (A \cap C)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Traduire $x \in A \cap (B \cup C)$`, prompt: r`Soit $x$ un élément. Quelle affirmation est équivalente à « $x \in A \cap (B \cup C)$ » ?`, type: "qcm", options: [r`$x \in A$ ou ($x \in B$ et $x \in C$)`, r`$x \in A$ et ($x \in B$ ou $x \in C$)`, r`($x \in A$ et $x \in B$) ou $x \in C$`, r`$x \in A$ et $x \in B$ et $x \in C$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Identités vraies pour tous ensembles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous ensembles $A$, $B$, $C$ ?`, type: "multi", options: [r`$A \cap B \subset A$`, r`$A \subset A \cup B$`, r`$A \cap (B \cup C) = (A \cap B) \cup C$`, r`$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Latin et grec dans un lycée`, prompt: r`Dans un lycée de $120$ élèves, $70$ étudiants le latin, $50$ étudiants le grec et $30$ étudient les deux langues. Combien d'élèves n'étudient ni le latin ni le grec ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 2 },
    { title: r`Nommer la propriété logique utilisée`, prompt: r`Dans la démonstration de $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ par double inclusion, l'argument repose sur la propriété logique « si $P$ et ($Q$ ou $R$), alors ($P$ et $Q$) ou ($P$ et $R$) ». Comment appelle-t-on cette propriété de « et » sur « ou » ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["distributivité"] }, difficulty: 2 },
    { title: r`Que déduire de $x \in (A \cap B) \cup (A \cap C)$ ?`, prompt: r`Soit $x$ un élément de $(A \cap B) \cup (A \cap C)$. Quelles sont les deux possibilités pour $x$ ?`, type: "qcm", options: [r`$x \in A \cup B$ et $x \in C$`, r`$x \in B \cap C$`, r`$x \in A$ et $x \in B \cup C$`, r`$x \in A$ et $x \in B \cap C$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reconnaître $A \cap (B \cup C)$ sous d'autres formes`, prompt: r`Parmi les ensembles suivants, lesquels sont égaux à $A \cap (B \cup C)$ pour tous ensembles $A$, $B$ et $C$ ?`, type: "multi", options: [r`$(A \cap B) \cup (A \cap C)$`, r`$(A \cup B) \cap (A \cup C)$`, r`$(A \cap B) \cup C$`, r`$A \cap (C \cup B)$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Caractériser $A \subset B$ par une égalité`, prompt: r`Soit $A$ et $B$ deux ensembles. Laquelle des égalités suivantes est équivalente à $A \subset B$ ?`, type: "qcm", options: [r`$A \cap B = A$`, r`$A \cup B = A$`, r`$A \cap B = B$`, r`$A \cup B = \varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Traduire $A \subset B$ avec un quantificateur`, prompt: r`Quelle formule quantifiée traduit « $A \subset B$ » ?`, type: "qcm", options: [r`$\forall x,\ x \in B \Rightarrow x \in A$`, r`$\forall x,\ x \in A \Rightarrow x \in B$`, r`$\exists x,\ x \in A \text{ et } x \in B$`, r`$\forall x,\ x \in A \text{ et } x \in B$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trois sports dans une classe de 32 élèves`, prompt: r`Dans une classe de $32$ élèves, chacun pratique au moins un sport parmi le football, le basket et la natation. $18$ élèves font du football, $15$ du basket, $12$ de la natation ; $7$ font du football et du basket, $5$ du basket et de la natation, $6$ du football et de la natation. Combien d'élèves pratiquent les trois sports ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Négation de $A \subset B$`, prompt: r`Soit $A$ et $B$ deux ensembles. Quelle est la négation de « $A \subset B$ » ?`, type: "qcm", options: [r`$\forall x,\ x \in A \text{ et } x \notin B$`, r`$\forall x,\ x \in A \Rightarrow x \notin B$`, r`$\exists x,\ x \notin A \text{ et } x \in B$`, r`$\exists x,\ x \in A \text{ et } x \notin B$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Lois de De Morgan et différence`, prompt: r`Soit $A$ et $B$ deux parties d'un ensemble $E$, et $\overline{A}$ le complémentaire de $A$ dans $E$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\overline{A \cap B} = \overline{A} \cup \overline{B}$`, r`$\overline{A \cup B} = \overline{A} \cup \overline{B}$`, r`$A \setminus B = A \cap \overline{B}$`, r`$\overline{A \cap B} = \overline{A} \cap \overline{B}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Multiples de 3 ou de 5 jusqu'à 100`, prompt: r`Parmi les entiers de $1$ à $100$, combien sont multiples de $3$ ou de $5$ ?`, type: "numeric", answer: { type: "numeric", value: 47 }, difficulty: 3 },
    { title: r`Trois langues dans une classe de 36 élèves`, prompt: r`Dans une classe de $36$ élèves, chacun étudie au moins une langue parmi l'anglais, l'espagnol et l'allemand. $22$ élèves étudient l'anglais, $18$ l'espagnol, $15$ l'allemand ; $10$ étudient l'anglais et l'espagnol, $8$ l'anglais et l'allemand, $6$ l'espagnol et l'allemand. Combien d'élèves étudient les trois langues ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Ce que vaut vraiment un diagramme de Venn`, prompt: r`Un élève affirme : « Sur mon diagramme de Venn, les zones qui représentent $A \cap (B \cup C)$ et $(A \cap B) \cup (A \cap C)$ se superposent exactement, donc ces ensembles sont égaux. » Que penser de cette affirmation ?`, type: "qcm", options: [r`Elle est correcte : un diagramme bien dessiné constitue une démonstration.`, r`Elle est incorrecte : un diagramme de Venn n'est qu'un cas de figure ; il aide à conjecturer, mais la preuve exige un raisonnement logique valable pour tous les ensembles.`, r`Elle est incorrecte : les deux ensembles ne sont jamais égaux.`, r`Elle est correcte à condition de dessiner le diagramme à l'échelle.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Grandes identités ensemblistes`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous ensembles $A$, $B$, $C$ ?`, type: "multi", options: [r`$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$`, r`$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$`, r`$A \cap (B \cap C) = (A \cap B) \cap C$`, r`$A \cup (B \cap C) = (A \cup B) \cap C$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Contraposée d'une implication d'appartenance`, prompt: r`Soit $A$ et $B$ deux ensembles et $x$ un élément. La contraposée de l'implication « si $x \in A$, alors $x \in B$ » est « si $x \notin B$, alors $x$ ... $A$ ». Compléter par « appartient » ou « n'appartient pas ».`, type: "short", answer: { type: "short", accepted: ["n'appartient pas"] }, difficulty: 4 },
    { title: r`Ni multiples de 2, ni de 3, ni de 5`, prompt: r`Parmi les entiers de $1$ à $200$, combien ne sont multiples ni de $2$, ni de $3$, ni de $5$ ?`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 4 },
  ],
  "2nde-logique-p9-s0": [
    { title: r`Nombre de parties d'un ensemble à 5 éléments`, prompt: r`Soit $E$ un ensemble de $5$ éléments. Combien de parties (sous-ensembles) possède $E$ ?`, type: "qcm", options: [r`$5$`, r`$10$`, r`$25$`, r`$32$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Dénombrer les parties d'un ensemble à 3 éléments`, prompt: r`Combien de parties possède un ensemble à $3$ éléments ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Inclusion des entiers naturels dans les entiers relatifs`, prompt: r`L'ensemble $\mathbb{N}$ est-il inclus dans $\mathbb{Z}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Inclusions vraies dans la chaîne des nombres`, prompt: r`Parmi les inclusions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathbb{N} \subset \mathbb{Z}$`, r`$\mathbb{Z} \subset \mathbb{D}$`, r`$\mathbb{Q} \subset \mathbb{D}$`, r`$\mathbb{R} \subset \mathbb{Q}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Vide, élément et partie d'un ensemble`, prompt: r`Soit $E=\{1\,;\,2\,;\,3\}$. Parmi les assertions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$1 \subset E$`, r`$\{1\,;\,4\} \subset E$`, r`$\varnothing \subset E$`, r`$\{1\} \in E$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Équivalence caractéristique de l'inclusion`, prompt: r`Pour deux ensembles $A$ et $B$, laquelle des équivalences suivantes est vraie ?`, type: "qcm", options: [r`$A \subset B \iff A \cup B = A$`, r`$A \subset B \iff A \cup B = B$`, r`$A \subset B \iff A \cap B = B$`, r`$A \subset B \iff A \cap B = \varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Assertions équivalentes à une inclusion`, prompt: r`Soient $A$ et $B$ deux ensembles. Quelles assertions sont équivalentes à $A \subset B$ ?`, type: "multi", options: [r`$A \cap B = A$`, r`$A \cup B = B$`, r`$A \cap B = B$`, r`$A \cup B = A$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Tester une inclusion avec un contre-exemple`, prompt: r`On donne $A=\{1\,;\,2\}$ et $B=\{2\,;\,3\}$. A-t-on $A \subset B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 2 },
    { title: r`Retrouver le cardinal à partir du nombre de parties`, prompt: r`Un ensemble $E$ possède exactement $32$ parties. Combien d'éléments $E$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Comparer deux ensembles emboîtés`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\}$ et $B=\{1\,;\,2\,;\,3\,;\,4\}$. Parmi les assertions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$A \subset B$ et $A \neq B$`, r`$B \subset A$`, r`$A \not\subset B$`, r`$A = B$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Lire une union égale à un ensemble`, prompt: r`On sait que $A \cup B = B$. Que peut-on conclure ?`, type: "qcm", options: [r`$B \subset A$`, r`$A = B$`, r`$A \subset B$`, r`$A \cap B = B$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parties contenant un élément imposé`, prompt: r`Un ensemble $E$ contient $4$ éléments, dont un élément noté $a$. Combien de parties de $E$ contiennent $a$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Égalité d'ensembles écrits différemment`, prompt: r`On considère $A=\{1\,;\,2\,;\,3\}$, $B=\{3\,;\,2\,;\,1\}$, $C=\{1\,;\,2\,;\,2\,;\,3\}$ et $D=\{1\,;\,2\}$. Quelles assertions sont vraies ?`, type: "multi", options: [r`$A = B$`, r`$A = C$`, r`$A = D$`, r`$B \subset D$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Vérifier qu'une réunion redonne l'ensemble total`, prompt: r`Soient $E=\{1\,;\,2\,;\,3\,;\,4\}$, $A=\{1\,;\,2\}$ et $B=\{2\,;\,3\,;\,4\}$. A-t-on $A \cup B = E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Formule du nombre de parties contenant a`, prompt: r`Soit $E$ un ensemble de $n$ éléments ($n \ge 1$) et $a$ un élément fixé de $E$. Exprimer, en fonction de $n$, le nombre de parties de $E$ qui contiennent $a$.`, type: "expression", answer: { type: "expression", expected: "2^(n-1)", variable: "n" }, difficulty: 3 },
    { title: r`Reconnaître la seule inclusion vraie`, prompt: r`Parmi les inclusions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\mathbb{Q} \subset \mathbb{D}$`, r`$\mathbb{D} \subset \mathbb{Z}$`, r`$\mathbb{Z} \subset \mathbb{D}$`, r`$\mathbb{R} \subset \mathbb{Q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les parties d'au moins deux éléments`, prompt: r`Un ensemble $E$ possède $7$ éléments. Combien de parties de $E$ contiennent au moins deux éléments ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 4 },
    { title: r`Implications toujours vraies avec l'inclusion`, prompt: r`Soient $A$ et $B$ deux ensembles. Quelles implications sont toujours vraies ?`, type: "multi", options: [r`$A \subset B \Rightarrow A \cap B = A$`, r`$A \cap B = A \Rightarrow A \subset B$`, r`$A \cup B = A \Rightarrow A \subset B$`, r`$A = B \Rightarrow A \subset B$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nombre de parties d'un ensemble dont les éléments sont des ensembles`, prompt: r`Soit $E=\{\varnothing\,;\,\{1\}\,;\,\{1\,;\,2\}\}$. Combien de parties possède l'ensemble $E$ ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$8$`, r`$9$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Parties autres que le vide et l'ensemble tout entier`, prompt: r`Soit $E$ un ensemble de $n$ éléments ($n \ge 1$). Exprimer, en fonction de $n$, le nombre de parties de $E$ différentes de $\varnothing$ et de $E$.`, type: "expression", answer: { type: "expression", expected: "2^n-2", variable: "n" }, difficulty: 4 },
  ],
  "2nde-logique-p9-s1": [
    { title: r`Intersection de deux ensembles finis`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\}$ et $B=\{2\,;\,3\,;\,4\}$. Quel est l'ensemble $A \cap B$ ?`, type: "qcm", options: [r`$\{2\,;\,3\}$`, r`$\{1\,;\,4\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cardinal d'une réunion`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{3\,;\,4\,;\,5\,;\,6\,;\,7\}$. Combien d'éléments possède l'ensemble $A \cup B$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Traduire le « ou » ensembliste`, prompt: r`L'ensemble $\{x \mid x \in A \text{ ou } x \in B\}$ est égal à laquelle des expressions suivantes ?`, type: "qcm", options: [r`$A \cap B$`, r`$A \cup B$`, r`$\overline{A} \cap \overline{B}$`, r`$\overline{A} \cup \overline{B}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître un complémentaire dans E`, prompt: r`Soient $E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $A=\{2\,;\,4\}$. L'ensemble $\{1\,;\,3\,;\,5\}$ est-il le complémentaire de $A$ dans $E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Éléments appartenant à une réunion`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\}$ et $B=\{3\,;\,4\,;\,5\}$. Quels nombres appartiennent à l'ensemble $A \cup B$ ?`, type: "multi", options: [r`$1$`, r`$2$`, r`$6$`, r`$5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Première loi de De Morgan`, prompt: r`Pour deux ensembles $A$ et $B$, à quoi est égal $\overline{A \cap B}$ ?`, type: "qcm", options: [r`$\overline{A} \cap \overline{B}$`, r`$A \cup B$`, r`$\overline{A} \cup \overline{B}$`, r`$\overline{A \cup B}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Distributivité de l'union et de l'intersection`, prompt: r`Quelles égalités sont vraies pour tous ensembles $A$, $B$ et $C$ ?`, type: "multi", options: [r`$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$`, r`$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$`, r`$A \cap (B \cup C) = (A \cap B) \cup C$`, r`$A \cup (B \cap C) = (A \cup B) \cap C$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Complémentaire d'une réunion finie`, prompt: r`Soient $E=\{1\,;\,2\,;\,3\,;\,4\}$, $A=\{1\,;\,2\}$ et $B=\{2\,;\,3\}$. Le complémentaire de $A \cup B$ dans $E$ est-il égal à $\{4\}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Compter le complémentaire d'une réunion`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,10\}$, $A=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B=\{4\,;\,5\,;\,6\,;\,7\}$. Combien d'éléments possède le complémentaire de $A \cup B$ dans $E$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Intersection avec une réunion`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\}$, $B=\{2\,;\,3\,;\,4\}$ et $C=\{3\,;\,4\,;\,5\}$. Quel ensemble est égal à $A \cap (B \cup C)$ ?`, type: "qcm", options: [r`$\{3\}$`, r`$\{2\,;\,3\}$`, r`$\{2\,;\,3\,;\,4\}$`, r`$\{1\,;\,2\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Complémentaire d'une réunion dans E`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,8\}$, $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{3\,;\,4\,;\,5\,;\,6\}$. Quel est le complémentaire de $A \cup B$ dans $E$ ?`, type: "qcm", options: [r`$\{1\,;\,2\,;\,5\,;\,6\}$`, r`$\{3\,;\,4\}$`, r`$\{5\,;\,6\,;\,7\,;\,8\}$`, r`$\{7\,;\,8\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Tester les deux lois de De Morgan`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,8\}$, $A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{3\,;\,4\,;\,5\,;\,6\}$. Quelles assertions sont vraies ?`, type: "multi", options: [r`$\overline{A \cup B} = \{7\,;\,8\}$`, r`$\overline{A} \cap \overline{B} = \{7\,;\,8\}$`, r`$\overline{A} \cup \overline{B} = \{7\,;\,8\}$`, r`$\overline{A \cap B} = \{1\,;\,2\,;\,5\,;\,6\,;\,7\,;\,8\}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Deux ensembles complémentaires ou non`, prompt: r`Soient $E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, $A=\{1\,;\,2\}$ et $B=\{3\,;\,4\}$. Les ensembles $A$ et $B$ sont-ils complémentaires dans $E$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 3 },
    { title: r`Cardinal d'un complémentaire de réunion`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,12\}$, $A=\{1\,;\,2\,;\,\ldots\,;\,6\}$ et $B=\{5\,;\,6\,;\,7\,;\,8\}$. Combien d'éléments possède le complémentaire de $A \cup B$ dans $E$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Repérer l'égalité fausse`, prompt: r`Pour des ensembles $A$, $B$ et $C$, parmi les égalités suivantes, laquelle est fausse ?`, type: "qcm", options: [r`$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$`, r`$\overline{A \cap B} = \overline{A} \cap \overline{B}$`, r`$\overline{A \cup B} = \overline{A} \cap \overline{B}$`, r`$A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Simplifier un complémentaire composé`, prompt: r`Soient $A$, $B$ et $C$ trois ensembles. À quoi est égal l'ensemble $\overline{A} \cup \overline{B \cap C}$ ?`, type: "qcm", options: [r`$\overline{A \cup (B \cap C)}$`, r`$\overline{A} \cap (\overline{B} \cup \overline{C})$`, r`$\overline{A \cup B} \cap C$`, r`$\overline{A \cap B \cap C}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vérifier plusieurs égalités ensemblistes`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,10\}$, $A=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B=\{4\,;\,5\,;\,6\,;\,7\,;\,8\}$. Quelles assertions sont vraies ?`, type: "multi", options: [r`$A \cap B = \{4\,;\,5\}$`, r`$\overline{A \cup B} = \{9\,;\,10\}$`, r`$\overline{A} \cup \overline{B} = \{9\,;\,10\}$`, r`$\overline{A \cap B} = \{1\,;\,2\,;\,3\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Compter avec un complémentaire et une intersection`, prompt: r`Soient $E=\{1\,;\,2\,;\,\ldots\,;\,12\}$, $A=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$, $B=\{5\,;\,6\,;\,7\,;\,8\,;\,9\}$ et $C=\{7\,;\,8\,;\,9\,;\,10\}$. Combien d'éléments possède l'ensemble $\overline{A} \cap \overline{B \cup C}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Tester une égalité avec une intersection`, prompt: r`Soient $A=\{1\,;\,2\,;\,3\}$, $B=\{3\,;\,4\,;\,5\}$ et $C=\{1\,;\,5\,;\,6\}$. L'ensemble $A \cap (B \cup C)$ est-il égal à $\{1\,;\,3\,;\,5\}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
    { title: r`Simplifier une union de complémentaires`, prompt: r`Soient $E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, $A=\{1\,;\,2\,;\,3\}$ et $B=\{1\,;\,2\,;\,3\,;\,4\}$. Quel ensemble est égal à $\overline{A} \cup \overline{B}$ ?`, type: "qcm", options: [r`$\{4\,;\,5\,;\,6\}$`, r`$\{5\,;\,6\}$`, r`$\{1\,;\,2\,;\,3\}$`, r`$\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "2nde-logique-p9-s2": [
    { title: r`Unique cas où une implication est fausse`, prompt: r`L'implication $P \Rightarrow Q$ est fausse dans lequel de ces cas uniquement ?`, type: "qcm", options: [r`$P$ vraie et $Q$ vraie`, r`$P$ vraie et $Q$ fausse`, r`$P$ fausse et $Q$ vraie`, r`$P$ fausse et $Q$ fausse`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de vérité d'une implication`, prompt: r`Si $P$ est vraie et $Q$ est fausse, l'implication $P \Rightarrow Q$ est-elle vraie ou fausse ? Répondre par vraie ou fausse.`, type: "short", answer: { type: "short", accepted: ["fausse", "faux"] }, difficulty: 1 },
    { title: r`Compter les combinaisons qui falsifient une implication`, prompt: r`Parmi les $4$ combinaisons de valeurs de vérité de $(P,Q)$, combien rendent l'implication $P \Rightarrow Q$ fausse ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Raisonnements valides à partir de P implique Q`, prompt: r`On suppose que $P \Rightarrow Q$ est vraie. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $P$ est vraie, alors $Q$ est vraie`, r`Si $Q$ est fausse, alors $P$ est fausse`, r`Si $Q$ est vraie, alors $P$ est vraie`, r`Si $P$ est fausse, alors $Q$ est fausse`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Reconnaître les cas de vérité d'une équivalence`, prompt: r`L'équivalence $P \Leftrightarrow Q$ est vraie exactement quand :`, type: "qcm", options: [r`$P$ et $Q$ ont la même valeur de vérité`, r`$P$ est vraie et $Q$ est fausse`, r`$P$ et $Q$ sont toutes les deux fausses uniquement`, r`$P \Rightarrow Q$ est vraie et $Q \Rightarrow P$ est fausse`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Négation d'une conjonction`, prompt: r`La négation de la proposition « $P$ et $Q$ » est :`, type: "qcm", options: [r`$\overline{P}$ et $\overline{Q}$`, r`$\overline{P}$ ou $\overline{Q}$`, r`$P$ ou $Q$`, r`$\overline{P} \Rightarrow \overline{Q}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Négation d'une disjonction`, prompt: r`La négation de la proposition « $P$ ou $Q$ » est :`, type: "qcm", options: [r`$\overline{P}$ ou $\overline{Q}$`, r`$\overline{P}$ ou $Q$`, r`$\overline{P}$ et $\overline{Q}$`, r`$P$ et $\overline{Q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Contraposée et valeur de vérité`, prompt: r`La proposition « $\overline{Q} \Rightarrow \overline{P}$ » a-t-elle toujours la même valeur de vérité que « $P \Rightarrow Q$ » ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Compter les cas de vérité d'une équivalence`, prompt: r`Parmi les $4$ combinaisons de valeurs de vérité de $(P,Q)$, combien rendent l'équivalence $P \Leftrightarrow Q$ vraie ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Contraposée d'une implication sur les entiers`, prompt: r`La proposition « si $n$ est multiple de $4$, alors $n$ est pair » est vraie pour tout entier $n$. Quelle est sa contraposée ?`, type: "qcm", options: [r`Si $n$ est impair, alors $n$ n'est pas multiple de $4$`, r`Si $n$ est pair, alors $n$ est multiple de $4$`, r`Si $n$ n'est pas multiple de $4$, alors $n$ est impair`, r`Si $n$ est multiple de $4$, alors $n$ est impair`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Exploiter une implication avec un complémentaire`, prompt: r`On sait que pour tout $x$, « $x \in A \Rightarrow x \in B$ ». Si $x \notin B$, que peut-on conclure ?`, type: "qcm", options: [r`$x \notin A$`, r`$x \in B$`, r`$x \in A$`, r`$x \notin B$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérifier les deux lois de De Morgan`, prompt: r`Quelles équivalences logiques sont vraies pour toutes propositions $P$ et $Q$ ?`, type: "multi", options: [r`$\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}$`, r`$\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}$`, r`$\overline{P \text{ et } Q} \iff \overline{P} \text{ et } \overline{Q}$`, r`$\overline{P \text{ ou } Q} \iff \overline{P} \text{ ou } \overline{Q}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Conclusion par contraposée sur les réels`, prompt: r`Pour tout réel $x$, on sait que « $x \neq 0 \Rightarrow x^2 > 0$ ». Que peut-on dire de $x$ si $x^2 \le 0$ ? Répondre par $x=0$ ou $x \neq 0$.`, type: "short", answer: { type: "short", accepted: ["x=0"] }, difficulty: 3 },
    { title: r`Contraposée d'une implication sur les carrés`, prompt: r`La proposition « si $n$ est pair, alors $n^2$ est pair » est vraie pour tout entier $n$. Quelle est sa contraposée ?`, type: "qcm", options: [r`Si $n$ est impair, alors $n^2$ est impair`, r`Si $n^2$ est pair, alors $n$ est pair`, r`Si $n^2$ est impair, alors $n$ est impair`, r`Si $n$ est pair, alors $n^2$ est impair`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nier une conjonction d'inégalités`, prompt: r`Quelle est la négation de la proposition « $x > 0$ et $y > 0$ » ?`, type: "qcm", options: [r`$x \le 0$ et $y \le 0$`, r`$x \le 0$ ou $y \le 0$`, r`$x < 0$ ou $y < 0$`, r`$x \le 0$ ou $y < 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Statut de la contraposée`, prompt: r`La proposition $(P \Rightarrow Q) \Leftrightarrow (\overline{Q} \Rightarrow \overline{P})$ est-elle toujours vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Synthèse sur implication, contraposée et équivalence`, prompt: r`Parmi les assertions suivantes, lesquelles sont vraies pour toutes propositions $P$ et $Q$ ?`, type: "multi", options: [r`$\overline{P \Rightarrow Q} \iff (P \text{ et } \overline{Q})$`, r`$(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$`, r`$(P \Leftrightarrow Q) \iff ((P \Rightarrow Q) \text{ et } (Q \Rightarrow P))$`, r`$\overline{P \Rightarrow Q} \iff (\overline{P} \text{ et } Q)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Comparer une implication et sa réciproque`, prompt: r`Parmi les $4$ combinaisons de valeurs de vérité de $(P,Q)$, combien donnent à $P \Rightarrow Q$ et à $Q \Rightarrow P$ des valeurs différentes ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équivalence entre implication et réciproque`, prompt: r`Les propositions « $P \Rightarrow Q$ » et « $Q \Rightarrow P$ » sont-elles toujours équivalentes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
    { title: r`Reconnaître une contraposée avec un « ou »`, prompt: r`Parmi les implications suivantes, laquelle est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`Si $x^2 \neq 9$, alors $x = 3$`, r`Si $x \neq 3$ et $x \neq -3$, alors $x^2 \neq 9$`, r`Si $x \neq 3$ ou $x \neq -3$, alors $x^2 \neq 9$`, r`Si $x^2 = 9$, alors $x = 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "2nde-logique-p9-s3": [
    { title: r`Négation d'un énoncé universel`, prompt: r`Quelle est la négation de l'énoncé « $\forall x \in \mathbb{R},\ x^2 \ge 0$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x^2 < 0$`, r`$\exists x \in \mathbb{R},\ x^2 \le 0$`, r`$\forall x \in \mathbb{R},\ x^2 < 0$`, r`$\forall x \in \mathbb{R},\ x^2 \le 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Négation d'une inégalité large`, prompt: r`La négation de l'inégalité « $x \ge 2$ » est « $x < 2$ ». Est-ce correct ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Négation d'un énoncé existentiel`, prompt: r`Quelle est la négation de « $\exists x \in E,\ P(x)$ » ?`, type: "qcm", options: [r`$\exists x \in E,\ \overline{P(x)}$`, r`$\forall x \in E,\ P(x)$`, r`$\forall x \in E,\ \overline{P(x)}$`, r`$\exists x \in E,\ P(x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Négation d'un encadrement strict`, prompt: r`Quelle est la négation de « $2 < x < 5$ » ?`, type: "qcm", options: [r`$x \le 2$ et $x \ge 5$`, r`$x \le 2$ ou $x \ge 5$`, r`$2 \le x \le 5$`, r`$x < 2$ ou $x > 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître des négations d'inégalités correctes`, prompt: r`Parmi les négations suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La négation de « $x \le 3$ » est « $x > 3$ »`, r`La négation de « $x \ge 3$ » est « $x < 3$ »`, r`La négation de « $x \le 3$ » est « $x < 3$ »`, r`La négation de « $x \ge 3$ » est « $x > 3$ »`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Négation d'une propriété universelle de fonction`, prompt: r`Quelle est la négation de « $\forall x \in \mathbb{R},\ f(x) > 1$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ f(x) < 1$`, r`$\forall x \in \mathbb{R},\ f(x) \le 1$`, r`$\exists x \in \mathbb{R},\ f(x) \ge 1$`, r`$\exists x \in \mathbb{R},\ f(x) \le 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Négation d'une existence d'antécédent`, prompt: r`Quelle est la négation de « $\exists x \in \mathbb{R},\ 2x+1 = 0$ » ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ 2x+1 \neq 0$`, r`$\exists x \in \mathbb{R},\ 2x+1 \neq 0$`, r`$\forall x \in \mathbb{R},\ 2x+1 = 0$`, r`$\forall x \in \mathbb{R},\ 2x+1 > 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quantificateur de la négation d'un « pour tout »`, prompt: r`La négation d'un énoncé commençant par « $\forall x \in E$ » commence par quel quantificateur ? Répondre par « pour tout » ou « il existe ».`, type: "short", answer: { type: "short", accepted: ["il existe", "existe"] }, difficulty: 2 },
    { title: r`Compter les éléments vérifiant une négation`, prompt: r`Soit $E=\{1\,;\,2\,;\,3\}$. Combien d'éléments $x$ de $E$ vérifient la négation de « $1 < x < 3$ » ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Négation d'un encadrement sous un « pour tout »`, prompt: r`Quelle est la négation de « $\forall x \in \mathbb{R},\ 2 < x < 5$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x \le 2 \text{ et } x \ge 5$`, r`$\exists x \in \mathbb{R},\ x \le 2 \text{ ou } x \ge 5$`, r`$\forall x \in \mathbb{R},\ x \le 2 \text{ ou } x \ge 5$`, r`$\exists x \in \mathbb{R},\ 2 \le x \le 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Négation sur un domaine restreint`, prompt: r`Quelle est la négation de « $\forall x > 0,\ \frac{1}{x} > 0$ » ?`, type: "qcm", options: [r`$\forall x > 0,\ \frac{1}{x} \le 0$`, r`$\exists x > 0,\ \frac{1}{x} < 0$`, r`$\exists x > 0,\ \frac{1}{x} \le 0$`, r`$\exists x \le 0,\ \frac{1}{x} > 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vrai ou faux sur des réécritures de négations`, prompt: r`Parmi les énoncés suivants, lesquels sont vrais ?`, type: "multi", options: [r`$\overline{\forall x \in \mathbb{R},\ x^2 \ge 0}$ s'écrit $\exists x \in \mathbb{R},\ x^2 < 0$`, r`$\overline{\exists x \in \mathbb{R},\ x^2 = 2}$ s'écrit $\forall x \in \mathbb{R},\ x^2 \neq 2$`, r`La négation de « $\forall x \in \mathbb{R},\ x \le 3$ » est « $\forall x \in \mathbb{R},\ x \ge 3$ »`, r`La négation de « $\exists x \in \mathbb{R},\ x > 1$ » est « $\exists x \in \mathbb{R},\ x \le 1$ »`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Valeur de vérité de la négation d'une propriété`, prompt: r`Soit $P$ l'énoncé « $\forall x \in \mathbb{R},\ x^2+1 > 0$ ». La négation de $P$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 3 },
    { title: r`Négation d'une implication universelle`, prompt: r`Quelle est la négation de « $\forall x \in \mathbb{R},\ (x^2 = 1 \Rightarrow x = 1)$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x^2 = 1 \text{ et } x \neq 1$`, r`$\exists x \in \mathbb{R},\ x^2 \neq 1 \text{ et } x \neq 1$`, r`$\forall x \in \mathbb{R},\ x^2 = 1 \text{ et } x \neq 1$`, r`$\exists x \in \mathbb{R},\ x^2 \neq 1 \text{ ou } x = 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Négation d'une existence impossible`, prompt: r`L'énoncé « $\exists x \in \mathbb{R},\ x^2 = -1$ » a pour négation « $\forall x \in \mathbb{R},\ x^2 \neq -1$ ». Cette négation est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Négation d'une implication sous « pour tout »`, prompt: r`Quelle est la négation de « $\forall x \in \mathbb{R},\ (x \ge 2 \Rightarrow x^2 \ge 4)$ » ?`, type: "qcm", options: [r`$\exists x \in \mathbb{R},\ x \ge 2 \text{ et } x^2 < 4$`, r`$\exists x \in \mathbb{R},\ x < 2 \text{ et } x^2 < 4$`, r`$\forall x \in \mathbb{R},\ x \ge 2 \text{ et } x^2 < 4$`, r`$\exists x \in \mathbb{R},\ x \ge 2 \text{ ou } x^2 < 4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trier des négations exactes et inexactes`, prompt: r`Parmi les négations suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`La négation de « $\forall x \in [0\,;\,1],\ 0 \le x \le 1$ » est « $\exists x \in [0\,;\,1],\ x < 0 \text{ ou } x > 1$ »`, r`La négation de « $\exists x \in \mathbb{R},\ x^2 = 2$ » est « $\forall x \in \mathbb{R},\ x^2 \neq 2$ »`, r`La négation de « $\forall x \in \mathbb{R},\ x \le 5$ » est « $\exists x \in \mathbb{R},\ x < 5$ »`, r`La négation de « $\exists x \in \mathbb{R},\ x > 3$ » est « $\forall x \in \mathbb{R},\ x \ge 3$ »`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Compter les contre-exemples dans un ensemble fini`, prompt: r`Soit $E=\{0\,;\,1\,;\,2\,;\,3\,;\,4\}$. Combien d'éléments $x$ de $E$ vérifient la négation de « $1 \le x \le 3$ » ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Négation d'une existence avec conjonction`, prompt: r`Quelle est la négation de « $\exists x \in \mathbb{R},\ (x > 0 \text{ et } x^2 \le x)$ » ?`, type: "qcm", options: [r`$\forall x \in \mathbb{R},\ x \le 0 \text{ et } x^2 > x$`, r`$\forall x \in \mathbb{R},\ x \le 0 \text{ ou } x^2 > x$`, r`$\exists x \in \mathbb{R},\ x \le 0 \text{ ou } x^2 > x$`, r`$\forall x \in \mathbb{R},\ x < 0 \text{ ou } x^2 \ge x$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Valeur de vérité d'une négation par témoin`, prompt: r`La négation de « $\forall x \in \mathbb{R},\ x^2 > x$ » est « $\exists x \in \mathbb{R},\ x^2 \le x$ ». Cette négation est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
  ],
  "2nde-logique-p9-s4": [
    { title: r`Réfuter un énoncé universel`, prompt: r`Pour démontrer qu'une proposition universelle « $\forall x \in E,\ P(x)$ » est fausse, quel procédé suffit-il ?`, type: "qcm", options: [r`Donner un exemple où $P(x)$ est vraie`, r`Utiliser une démonstration par récurrence`, r`Supposer $P(x)$ vraie pour tout $x$`, r`Donner un contre-exemple : un $x \in E$ tel que $P(x)$ soit fausse`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Nommer la méthode directe`, prompt: r`Quelle méthode consiste à supposer $P$ vraie et à en déduire $Q$ pour démontrer « $P \Rightarrow Q$ » ? Répondre par directe, contraposée, absurde ou contre-exemple.`, type: "short", answer: { type: "short", accepted: ["directe", "démonstration directe"] }, difficulty: 1 },
    { title: r`Principe de la démonstration par contraposée`, prompt: r`En quoi consiste une démonstration par contraposée de « $P \Rightarrow Q$ » ?`, type: "qcm", options: [r`Supposer $P$ vraie et déduire $Q$`, r`Supposer $P$ vraie et $Q$ fausse pour obtenir une contradiction`, r`Supposer $\overline{Q}$ vraie et déduire $\overline{P}$`, r`Donner un exemple où $Q$ est fausse`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Hypothèses du raisonnement par l'absurde`, prompt: r`Pour démontrer « $P \Rightarrow Q$ » par l'absurde, que suppose-t-on au départ ?`, type: "qcm", options: [r`$P$ vraie et $Q$ fausse`, r`$\overline{P}$ vraie et $Q$ fausse`, r`$P$ fausse et $Q$ vraie`, r`$P$ vraie et $Q$ vraie`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rôle du contre-exemple`, prompt: r`Un seul exemple où un énoncé universel du type $\forall x \in E,\ P(x)$ est faux suffit-il à le réfuter ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Reconnaître une contraposée en action`, prompt: r`Pour démontrer que, pour tout entier $n$, « $n^2$ impair $\Rightarrow n$ impair », on suppose $n$ pair et on montre que $n^2$ est pair. Quelle méthode est utilisée ?`, type: "qcm", options: [r`La méthode directe`, r`La contraposée`, r`Le raisonnement par l'absurde`, r`La disjonction de cas`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Méthodes valables pour une implication`, prompt: r`Quelles méthodes permettent de démontrer une implication « $P \Rightarrow Q$ » ?`, type: "multi", options: [r`La méthode directe : supposer $P$ et déduire $Q$`, r`La contraposée : supposer $\overline{Q}$ et déduire $\overline{P}$`, r`Le raisonnement par l'absurde : supposer $P$ et $\overline{Q}$, puis obtenir une contradiction`, r`Le contre-exemple : exhiber un cas où $Q$ est fausse`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nommer la disjonction de cas`, prompt: r`Quelle méthode consiste à traiter plusieurs cas dont la réunion couvre tout l'ensemble $E$ des possibles ? Donner son nom.`, type: "short", answer: { type: "short", accepted: ["disjonction de cas", "disjonction des cas"] }, difficulty: 2 },
    { title: r`Plus petit contre-exemple sur les carrés`, prompt: r`Quel est le plus petit entier naturel $n$ qui réfute l'énoncé « pour tout entier naturel $n$, $n^2$ est pair » ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Identifier une démonstration directe`, prompt: r`Pour montrer que pour tout réel $x$, $x^2+1 > 0$, on utilise $x^2 \ge 0$ puis $x^2+1 \ge 1 > 0$. Quelle méthode est employée ?`, type: "qcm", options: [r`Un contre-exemple`, r`Un raisonnement par l'absurde`, r`Une démonstration directe`, r`Une disjonction de cas`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identifier une disjonction de cas`, prompt: r`Pour montrer que pour tout réel $x$, $x^2 \ge 0$, on traite le cas $x \ge 0$ puis le cas $x < 0$. Quelle méthode est employée ?`, type: "qcm", options: [r`Un contre-exemple`, r`Une disjonction de cas`, r`Une contraposée`, r`Un raisonnement par l'absurde`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Repérer des raisonnements par l'absurde`, prompt: r`Parmi les situations suivantes, lesquelles correspondent à un raisonnement par l'absurde ?`, type: "multi", options: [r`Supposer qu'un entier est à la fois pair et impair, puis obtenir une contradiction`, r`Supposer $P$ vraie et $Q$ fausse pour démontrer $P \Rightarrow Q$, puis aboutir à une contradiction`, r`Donner un exemple vérifiant la propriété pour prouver qu'elle est vraie pour tout $x$`, r`Supposer $\overline{Q}$ vraie et en déduire $\overline{P}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Nommer le raisonnement par contradiction`, prompt: r`Quelle méthode consiste à supposer le contraire d'une proposition $R$ pour aboutir à une contradiction ? Donner son nom.`, type: "short", answer: { type: "short", accepted: ["absurde", "raisonnement par l'absurde", "par l'absurde"] }, difficulty: 3 },
    { title: r`Exhaustivité d'une disjonction de cas`, prompt: r`Pour montrer que pour tout entier $n$, $n(n+1)$ est pair, on sépare les cas $n$ pair et $n$ impair. Pourquoi cette disjonction de cas est-elle valable ?`, type: "qcm", options: [r`Parce que tout entier est pair ou impair : les deux cas couvrent tout le domaine`, r`Parce qu'il suffit de traiter le cas $n$ pair`, r`Parce que la propriété est vraie seulement dans un cas`, r`Parce que les deux cas donnent des conclusions différentes`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Chercher le premier contre-exemple à une inégalité`, prompt: r`L'énoncé « pour tout entier naturel $n$, $n^2 \le 2^n$ » est faux. Quel est le plus petit entier naturel $n$ qui le réfute ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Méthode employée pour l'irrationalité de racine de 2`, prompt: r`Pour montrer que $\sqrt{2}$ n'est pas rationnel, on suppose qu'il s'écrit $p/q$ avec $p$ et $q$ premiers entre eux, et on aboutit à $p$ et $q$ tous les deux pairs. Quelle méthode est utilisée ?`, type: "qcm", options: [r`Un contre-exemple`, r`Une disjonction de cas`, r`Un raisonnement par l'absurde`, r`Une démonstration directe`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les méthodes de démonstration`, prompt: r`Quelles affirmations sur les méthodes de démonstration sont vraies ?`, type: "multi", options: [r`Un contre-exemple suffit à réfuter un énoncé commençant par « pour tout »`, r`Un exemple suffit à démontrer un énoncé commençant par « pour tout »`, r`La contraposée de « $P \Rightarrow Q$ » est « $\overline{Q} \Rightarrow \overline{P}$ »`, r`Pour démontrer « $P \Rightarrow Q$ » par l'absurde, on suppose $\overline{P}$ vraie et $Q$ vraie`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Premier contre-exemple à une primalité`, prompt: r`L'énoncé « pour tout entier $n \ge 2$, $2^n-1$ est un nombre premier » est faux. Quel est le plus petit entier $n \ge 2$ qui le réfute ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Reconnaître une contraposée avec « ou »`, prompt: r`Pour démontrer que pour tout réel $x$, « $x^2 > 1 \Rightarrow x > 1$ ou $x < -1$ », on suppose $x \le 1$ et $x \ge -1$, donc $-1 \le x \le 1$, et on en déduit $x^2 \le 1$. Quelle méthode est utilisée ?`, type: "qcm", options: [r`La contraposée`, r`Le raisonnement par l'absurde`, r`La méthode directe`, r`Le contre-exemple`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Preuve d'une existence par témoin`, prompt: r`Un énoncé de la forme « il existe $x \in E$ tel que $P(x)$ » peut-il être démontré en donnant un seul exemple ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
  ],
  "2nde-logique-p9-s5": [
    { title: r`Rôle de l'initialisation dans une récurrence`, prompt: r`Dans un raisonnement par récurrence pour démontrer une propriété $P(n)$ pour tout $n \ge n_0$, que fait-on lors de l'initialisation ?`, type: "qcm", options: [r`On vérifie que $P(n_0)$ est vraie`, r`On suppose $P(n)$ vraie pour un certain $n \ge n_0$`, r`On démontre que $P(n+1)$ est vraie`, r`On vérifie que $P(0)$ est vraie dans tous les cas`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nommer l'étape de passage de n à n+1`, prompt: r`Comment appelle-t-on l'étape où l'on suppose la propriété $P(n)$ vraie pour un certain $n \ge n_0$ et où l'on démontre que $P(n+1)$ est vraie ? Répondre par initialisation, hérédité ou conclusion.`, type: "short", answer: { type: "short", accepted: ["hérédité"] }, difficulty: 1 },
    { title: r`Rang initial d'une inégalité sur les puissances`, prompt: r`Soit $P(n)$ la propriété « $2^n \ge n+1$ ». Quel est le plus petit entier $n_0 \ge 0$ tel que $P(n)$ soit vraie pour tout $n \ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Initialisation pour un énoncé valable à partir de n=2`, prompt: r`Pour démontrer par récurrence que $P(n)$ est vraie pour tout $n \ge 2$, quelle est l'initialisation correcte ?`, type: "qcm", options: [r`Vérifier $P(0)$ et $P(1)$`, r`Vérifier $P(2)$`, r`Vérifier $P(n)$ pour un $n$ quelconque`, r`Vérifier $P(n+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Étapes indispensables d'une démonstration par récurrence`, prompt: r`Quelles étapes sont indispensables dans un raisonnement par récurrence ?`, type: "multi", options: [r`L'initialisation : vérifier $P(n_0)$`, r`L'hérédité : montrer que $P(n) \Rightarrow P(n+1)$ pour tout $n \ge n_0$`, r`La conclusion : $P(n)$ est vraie pour tout $n \ge n_0$`, r`La vérification de $P(n)$ pour deux valeurs de $n$ puis l'arrêt`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calculer les premiers termes d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$ pour tout $n \ge 0$. Calculer $u_3$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Validité du principe de récurrence`, prompt: r`Si l'initialisation est vraie pour $n_0 = 0$ et si l'hérédité est vraie pour tout $n \ge 0$, peut-on conclure que $P(n)$ est vraie pour tout $n \ge 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Écrire correctement l'hérédité d'une somme`, prompt: r`On veut démontrer par récurrence que $1+2+\cdots+n = \frac{n(n+1)}{2}$ pour tout $n \ge 1$. Quelle est l'écriture correcte de l'hérédité ?`, type: "qcm", options: [r`On suppose $1+2+\cdots+n = \frac{n(n+1)}{2}$ et on montre $1+2+\cdots+(n+1) = \frac{(n+1)(n+2)}{2}$`, r`On suppose $1+2+\cdots+(n+1) = \frac{(n+1)(n+2)}{2}$ et on montre $1+2+\cdots+n = \frac{n(n+1)}{2}$`, r`On vérifie que $1 = \frac{1 \times 2}{2}$`, r`On suppose la propriété vraie pour tout $n \ge 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Situations permettant de conclure par récurrence`, prompt: r`Soit $P(n)$ une propriété et $n_0$ un entier naturel. Quelles situations permettent de conclure que $P(n)$ est vraie pour tout $n \ge n_0$ ?`, type: "multi", options: [r`$P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n) \Rightarrow P(n+1)$`, r`$P(n_0)$ est vraie et, pour tout $n \ge 0$, $P(n) \Rightarrow P(n+1)$, avec $n_0 \ge 0$`, r`$P(n_0)$ et $P(n_0+1)$ sont vraies`, r`Pour tout $n \ge n_0$, $P(n) \Rightarrow P(n+1)$, sans vérifier $P(n_0)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Vérifier l'initialisation d'une somme de nombres impairs`, prompt: r`On veut démontrer par récurrence que, pour tout $n \ge 1$, $1+3+5+\cdots+(2n-1) = n^2$. Quelle valeur obtient-on pour chacun des deux membres lorsque $n = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Choisir le rang initial pour 2^n strictement supérieur à n carré`, prompt: r`On veut démontrer par récurrence que $2^n > n^2$ pour tout entier $n \ge n_0$. En testant les premières valeurs, quel est le plus petit entier $n_0$ qui convient ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Une inégalité fausse pour certaines valeurs`, prompt: r`Peut-on démontrer par récurrence que $2^n > n^2$ pour tout entier $n \ge 1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 3 },
    { title: r`Rang initial d'une inégalité large`, prompt: r`Quel est le plus petit entier $n_0$ tel que l'inégalité $2^n \ge n^2$ soit vraie pour tout $n \ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Repérer des erreurs qui invalident une récurrence`, prompt: r`Quelles erreurs rendent une démonstration par récurrence invalide ?`, type: "multi", options: [r`Vérifier l'initialisation seulement au rang $0$ alors que l'énoncé porte sur $n \ge 2$`, r`Ne démontrer l'hérédité que pour le rang $n = 5$ au lieu de tout $n \ge n_0$`, r`Supposer $P(n)$ vraie pour tout $n \ge n_0$ pour démontrer l'hérédité`, r`Vérifier $P(n_0)$ puis démontrer $P(n) \Rightarrow P(n+1)$ pour tout $n \ge n_0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Utilité de l'écriture 4 puissance n+1 moins 1`, prompt: r`Pour démontrer par récurrence que $4^n-1$ est divisible par $3$ pour tout $n \ge 1$, on écrit $4^{n+1}-1 = 4(4^n-1)+3$. Pourquoi cette écriture est-elle utile ?`, type: "qcm", options: [r`Parce que $4^n-1 = 0$ pour tout $n$`, r`Parce que $3$ divise $4$`, r`Parce que $4(4^n-1)$ et $3$ sont divisibles par $3$, donc leur somme aussi`, r`Parce que $4^{n+1}-1$ est un nombre premier`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Exprimer la somme des 2n premiers entiers`, prompt: r`On pose $S_n = 1+2+\cdots+n$. En utilisant la formule $S_n = \frac{n(n+1)}{2}$ démontrée par récurrence, exprimer $S_{2n}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(2*n+1)", variable: "n" }, difficulty: 4 },
    { title: r`Rang initial d'une inégalité avec un cube`, prompt: r`Quel est le plus petit entier $n_0$ tel que l'inégalité $2^n > n^3$ soit vraie pour tout $n \ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Affirmations vraies sur le principe de récurrence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si l'initialisation est vraie au rang $n_0$ et l'hérédité vraie pour tout $n \ge n_0$, alors $P(n)$ est vraie pour tout $n \ge n_0$`, r`L'hérédité consiste à supposer $P(n)$ vraie pour un certain $n \ge n_0$ et à démontrer $P(n+1)$`, r`Si $P(n_0)$ et $P(n_0+1)$ sont vraies, alors $P(n)$ est vraie pour tout $n \ge n_0$`, r`Une démonstration initialisée à $n_0 = 2$ permet de conclure que $P(n)$ est vraie pour tout $n \in \mathbb{N}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Écriture de l'hérédité pour la somme des carrés`, prompt: r`On veut démontrer par récurrence que, pour tout $n \ge 1$, $1^2+2^2+\cdots+n^2 = \frac{n(n+1)(2n+1)}{6}$. Dans l'étape d'hérédité, quelle égalité doit-on démontrer après avoir ajouté $(n+1)^2$ ?`, type: "qcm", options: [r`$\frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{(n+1)(n+2)(2n+3)}{6}$`, r`$\frac{n(n+1)(2n+1)}{6} + n^2 = \frac{(n+1)(n+2)(2n+3)}{6}$`, r`$\frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(n+2)(2n+3)}{6}$`, r`$\frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{n(n+1)(2n+1)}{6}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Portée de la conclusion d'une récurrence`, prompt: r`Une démonstration par récurrence initialisée au rang $n_0 = 2$ permet-elle de conclure que la propriété est vraie pour tout $n \ge 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-logique-p0-s0": [
    r`**Étape 1 — Identifier le quantificateur et la condition.**
L'énoncé commence par « il existe au moins un réel $x$ tel que » : il affirme qu'au moins un réel vérifie une condition, sans dire que tous la vérifient. Le quantificateur est donc le quantificateur existentiel $\exists$, et le domaine est $\mathbb{R}$. La condition qui suit « tel que » est $x^2 = 2$.

**Étape 2 — Traduire en symboles.**
On écrit d'abord le quantificateur, puis le domaine, puis la condition :
$$\exists x \in \mathbb{R},\ x^2 = 2.$$
Cette phrase est vraie : par exemple $x = \sqrt{2}$ convient, car $(\sqrt{2})^2 = 2$.

**Étape 3 — Éliminer les autres propositions.**
A utilise le quantificateur universel $\forall$ : « pour tout réel $x$, $x^2 = 2$ » est faux, car $x = 0$ donne $0^2 = 0 \neq 2$. C garde bien $\exists$ mais remplace $=$ par $\neq$ : ce n'est plus la même condition. D cumule les deux erreurs ($\forall$ et $\neq$).

> **Conclusion.** La bonne réponse est la proposition B : « $\exists x \in \mathbb{R},\ x^2 = 2$ ».`,
    r`**Étape 1 — Repérer le mot qui quantifie.**
L'énoncé « Pour tout réel $x$, on a $x^2 \ge 0$ » commence par « Pour tout ». Ce groupe de mots indique que la propriété $x^2 \ge 0$ est affirmée pour chaque réel $x$, sans aucune exception. Son symbole est $\forall$.

**Étape 2 — Nommer le quantificateur.**
Le quantificateur « pour tout » s'appelle le quantificateur universel. Il s'oppose au quantificateur existentiel $\exists$ (« il existe au moins un »), qui n'exige qu'un seul exemple. Ici, l'énoncé affirme bien que tous les réels vérifient $x^2 \ge 0$, et non pas seulement certains d'entre eux.

**Étape 3 — Vérifier sur des exemples.**
Pour $x = -3$, on a $(-3)^2 = 9 \ge 0$ ; pour $x = 0$, $0^2 = 0 \ge 0$. La propriété vaut bien pour tous les réels, ce qui confirme l'usage du quantificateur universel.

> **Conclusion.** Le quantificateur utilisé est le quantificateur universel (symbole $\forall$).`,
    r`**Étape 1 — Rappeler les formes logiques.**
Une implication s'écrit « si $P$, alors $Q$ » (ou $P \Rightarrow Q$) : on suppose $P$ et on en déduit $Q$. Une équivalence s'écrit « $P$ si et seulement si $Q$ » ($P \Leftrightarrow Q$) : les deux propositions sont vraies en même temps ou fausses en même temps. Une affirmation simple n'a ni « si… alors » ni « si et seulement si ».

**Étape 2 — Reconnaître la forme de chaque énoncé.**
C commence par « Si $x = 3$, alors $x^2 = 9$ » : c'est exactement la forme « si $P$, alors $Q$ » avec $P : x = 3$ et $Q : x^2 = 9$. C'est donc une implication.

**Étape 3 — Éliminer les autres propositions.**
A est une simple affirmation qui fixe $x$ ; ce n'est pas un énoncé conditionnel. B est une conjonction : il faut que $x^2 = 9$ et $x > 0$ soient vrais simultanément. D contient « si et seulement si » : c'est une équivalence, et non une implication. Au passage, D est vraie, mais la question porte sur la forme logique.

> **Conclusion.** La bonne réponse est la proposition C : « Si $x = 3$, alors $x^2 = 9$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On retranche $2x$ aux deux membres de $3x - 7 = 2x + 5$ :
$$3x - 2x - 7 = 5, \qquad\text{soit}\qquad x - 7 = 5.$$

**Étape 2 — Isoler $x$.**
On ajoute $7$ aux deux membres :
$$x = 5 + 7 = 12.$$
L'équation du premier degré admet donc une unique solution, $x = 12$.

**Étape 3 — Vérifier dans l'équation de départ.**
Pour $x = 12$, le membre de gauche vaut $3 \times 12 - 7 = 36 - 7 = 29$ et le membre de droite vaut $2 \times 12 + 5 = 24 + 5 = 29$. Les deux membres sont égaux : la solution est correcte.

> **Conclusion.** La solution de l'équation est $\boxed{12}$.`,
    r`**Étape 1 — Rappeler ce qu'est un quantificateur.**
Un quantificateur est un mot ou un symbole qui précise pour quels objets une propriété est affirmée : « pour tout » ($\forall$), « pour chaque », « il existe » ($\exists$), « il existe au moins un »... Un énoncé qui ne contient ni variable quantifiée ni l'un de ces mots n'est pas un énoncé quantifié.

**Étape 2 — Examiner chaque proposition.**
A commence par « Pour tout réel $x$ » : c'est le quantificateur universel $\forall$ appliqué à la propriété $x^2 + 1 > 0$. A est donc un énoncé quantifié.
C commence par « Il existe un entier relatif $n$ tel que » : c'est le quantificateur existentiel $\exists$ appliqué à $n^2 = n$. C est donc un énoncé quantifié.

**Étape 3 — Éliminer les deux autres propositions.**
B, $3 + 5 = 8$, est une égalité numérique sans variable : il n'y a rien à quantifier. D, $\sqrt{2} > 1$, est une inégalité entre deux nombres fixés : elle non plus ne contient aucun quantificateur.

**Étape 4 — Remarque sur la vérité des énoncés.**
A est vraie car $x^2 \ge 0$ donc $x^2 + 1 \ge 1 > 0$ ; C est vraie car $n = 0$ (ou $n = 1$) vérifie $n^2 = n$. Mais la question portait sur la présence d'un quantificateur, pas sur la vérité.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $x^2 + 1 > 0$. » et la proposition C : « Il existe un entier relatif $n$ tel que $n^2 = n$. ».`,
    r`**Étape 1 — Savoir quand une implication universelle est vraie ou fausse.**
Une implication « si $P$, alors $Q$ » est fausse dès qu'il existe un cas où $P$ est vrai et $Q$ est faux : un tel cas est un contre-exemple. Pour montrer qu'elle est vraie pour tout réel $x$, il faut un raisonnement général, pas quelques exemples.

**Étape 2 — Étudier les propositions A et C.**
A : si $x \ge 2$, alors $x - 2 \ge 0$ et $x + 2 \ge 4 > 0$, donc $(x-2)(x+2) \ge 0$, c'est-à-dire $x^2 - 4 \ge 0$, soit $x^2 \ge 4$. A est vraie.
C : si $x = 3$, alors $x^2 = 3^2 = 9$. C est vraie.

**Étape 3 — Réfuter les propositions B et D.**
B : pour $x = -3$, on a $x^2 = 9 \ge 4$ mais $-3 < 2$. L'hypothèse est vraie et la conclusion fausse : B est fausse.
D : pour $x = -3$, on a $x^2 = 9$ mais $-3 \neq 3$. D est fausse.

**Étape 4 — Conclure.**
Seules A et C sont vraies pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $x \ge 2$, alors $x^2 \ge 4$. » et la proposition C : « Si $x = 3$, alors $x^2 = 9$. ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $5$ aux deux membres de $5 - 2x \ge 3$ :
$$-2x \ge 3 - 5, \qquad\text{soit}\qquad -2x \ge -2.$$

**Étape 2 — Diviser par un nombre strictement négatif.**
En divisant les deux membres par $-2$, on doit changer le sens de l'inégalité :
$$x \le \frac{-2}{-2} = 1.$$
L'ensemble des solutions est donc l'intervalle $]-\infty\,;\,1]$.

**Étape 3 — Chercher le plus grand entier solution.**
Les entiers relatifs solutions sont tous les entiers inférieurs ou égaux à $1$. Le plus grand d'entre eux est $1$. Vérifions : pour $x = 1$, $5 - 2 \times 1 = 3 \ge 3$ ; pour $x = 2$, $5 - 2 \times 2 = 1 < 3$, donc $2$ n'est pas solution.

> **Conclusion.** Le plus grand entier relatif solution est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la structure « si… alors ».**
L'énoncé « Si $x \ge 2$, alors $x^2 \ge 4$ » est une implication, de la forme « si $P$, alors $Q$ ». La proposition $P$ placée après « si » est la condition que l'on suppose vraie au départ : c'est l'hypothèse. La proposition $Q$ placée après « alors » est ce que l'on veut obtenir : c'est la conclusion.

**Étape 2 — Identifier la partie demandée.**
Ici $P$ est « $x \ge 2$ » et $Q$ est « $x^2 \ge 4$ ». La partie « $x \ge 2$ » est donc l'hypothèse de l'implication. Dans une démonstration rigoureuse, il faut la citer explicitement : on écrit par exemple « supposons $x \ge 2$ ».

**Étape 3 — Vérifier le vocabulaire.**
On ne confondra pas avec la conclusion « $x^2 \ge 4$ », ni avec le quantificateur : l'implication est ici énoncée pour un réel $x$ quelconque vérifiant l'hypothèse.

> **Conclusion.** La partie « $x \ge 2$ » est l'hypothèse de l'implication.`,
    r`**Étape 1 — Lire précisément les bornes de l'intervalle.**
L'intervalle $]-3\,;\,2]$ contient les réels $x$ tels que $-3 < x \le 2$. Le crochet ouvert à gauche signifie que $-3$ est exclu ; le crochet fermé à droite signifie que $2$ est inclus.

**Étape 2 — Lister les entiers relatifs concernés.**
Les entiers situés strictement entre $-3$ et $2$, ou égaux à $2$, sont :
$$-2, \quad -1, \quad 0, \quad 1, \quad 2.$$
L'entier $-3$ ne convient pas, car $-3$ n'est pas strictement supérieur à $-3$.

**Étape 3 — Compter.**
Il y a cinq entiers dans cette liste. On peut vérifier que chaque nombre cité vérifie bien $-3 < x \le 2$ et que $-4$ ou $3$ ne le vérifient pas.

> **Conclusion.** L'intervalle $]-3\,;\,2]$ contient $\boxed{5}$ entiers relatifs.`,
    r`**Étape 1 — Développer le carré.**
On utilise l'identité $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 3$ :
$$(x+3)^2 = x^2 + 6x + 9.$$

**Étape 2 — Développer le produit.**
On utilise $(a+b)(a-b) = a^2 - b^2$ avec $a = x$ et $b = 3$ :
$$(x+3)(x-3) = x^2 - 9.$$

**Étape 3 — Soustraire et réduire.**
$$(x+3)^2 - (x+3)(x-3) = (x^2 + 6x + 9) - (x^2 - 9) = x^2 + 6x + 9 - x^2 + 9 = 6x + 18.$$
Les termes en $x^2$ s'annulent et les constantes s'ajoutent : $9 + 9 = 18$. On a bien obtenu l'expression $6x + 18$ annoncée dans l'énoncé, pour tout réel $x$.

**Étape 4 — Vérifier sur une valeur.**
Pour $x = 1$ : $(1+3)^2 - (1+3)(1-3) = 16 - (-8) = 24$ et $6 \times 1 + 18 = 24$. Les deux expressions coïncident.

> **Conclusion.** L'expression développée et réduite est $\boxed{6x+18}$.`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
L'affirmation « pour tout réel $x$, $x^2 \ge x$ » est un énoncé universel. Pour prouver qu'il est faux, il suffit de trouver un seul réel $x$ pour lequel il est faux, c'est-à-dire un réel tel que $x^2 < x$ : c'est un contre-exemple.

**Étape 2 — Tester chaque nombre.**
A : pour $x = 2$, $x^2 = 4 \ge 2$, l'inégalité est vraie.
B : pour $x = \dfrac{1}{2}$, $x^2 = \dfrac{1}{4}$ et $\dfrac{1}{4} < \dfrac{1}{2}$, donc l'inégalité $x^2 \ge x$ est fausse. C'est un contre-exemple.
C : pour $x = 0$, $0^2 = 0 \ge 0$, l'inégalité est vraie.
D : pour $x = -1$, $(-1)^2 = 1 \ge -1$, l'inégalité est vraie.

**Étape 3 — Conclure.**
Un seul contre-exemple suffit pour réfuter un énoncé « pour tout ». Ici, $x = \dfrac{1}{2}$ montre que l'affirmation de l'élève est fausse. (En fait, $x^2 \ge x$ équivaut à $x(x-1) \ge 0$, vrai pour $x \le 0$ ou $x \ge 1$, faux pour $0 < x < 1$.)

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Comprendre l'ordre des quantificateurs.**
Dans $\forall x\, \exists y$, le réel $y$ peut être choisi en fonction de $x$ : à chaque $x$, on peut donner un $y$ différent. Dans $\exists y\, \forall x$, il faut trouver un seul $y$, fixé une fois pour toutes, qui fonctionne pour tous les $x$. L'ordre change tout.

**Étape 2 — Étudier les propositions A et B.**
A : pour chaque réel $x$, on peut choisir $y = -x$, qui vérifie $x + y = x - x = 0$. A est vraie.
B : il faudrait un réel $y$ tel que $x + y = 0$ pour tout $x$. Avec $x = 0$ on obtient $y = 0$, puis avec $x = 1$ on obtient $1 + 0 = 0$, ce qui est faux. B est fausse.

**Étape 3 — Étudier les propositions C et D.**
C : pour $x = 0$, l'équation $xy = 1$ devient $0 = 1$, impossible : aucun $y$ ne convient. C est fausse.
D : en choisissant $x = 0$, on a $x + y = 0 + y = y$ pour tout réel $y$. D est vraie.

**Étape 4 — Conclure.**
Les seuls énoncés vrais sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y = 0$ » et la proposition D : « $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y = y$ ».`,
    r`**Étape 1 — Retrouver la définition.**
Dire que $f$ est croissante sur un intervalle $I$ signifie que lorsque $x$ augmente sur $I$, $f(x)$ ne diminue pas. Autrement dit, pour tous réels $a$ et $b$ de $I$ : si $a \le b$, alors $f(a) \le f(b)$. On reconnaît un énoncé universel ($\forall$) suivi d'une implication.

**Étape 2 — Traduire en symboles.**
La définition s'écrit :
$$\forall a, b \in I,\ a \le b \Rightarrow f(a) \le f(b).$$
C'est exactement la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B inverse l'hypothèse et la conclusion : c'est la réciproque, qui n'exprime pas la croissance. C se contente d'affirmer qu'il existe un couple $a, b$ vérifiant l'inégalité : un seul couple ne suffit pas à prouver que $f$ est croissante sur $I$. D affirme que $f(x) \ge 0$ pour tout $x$, c'est-à-dire que $f$ est positive, ce qui est une propriété de signe sans rapport avec le sens de variation.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall a, b \in I,\ a \le b \Rightarrow f(a) \le f(b)$ ».`,
    r`**Étape 1 — Identifier les coefficients directeurs.**
Les deux droites sont données sous la forme $y = ax + b$, où $a$ est le coefficient directeur. Pour $d_1 : y = (m-1)x + 2$, le coefficient directeur est $m - 1$. Pour $d_2 : y = 3x - 5$, le coefficient directeur est $3$.

**Étape 2 — Utiliser l'équivalence sur les droites parallèles.**
L'énoncé rappelle que deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. Ici, $d_1$ et $d_2$ sont non verticales, donc :
$$d_1 \parallel d_2 \iff m - 1 = 3 \iff m = 4.$$

**Étape 3 — Vérifier.**
Pour $m = 4$, $d_1$ a pour équation $y = 3x + 2$ et $d_2$ a pour équation $y = 3x - 5$. Elles ont bien le même coefficient directeur $3$. Leurs ordonnées à l'origine sont différentes ($2 \neq -5$), donc elles sont parallèles et distinctes.

> **Conclusion.** Les droites $d_1$ et $d_2$ sont parallèles pour $\boxed{4}$.`,
    r`**Étape 1 — Identifier le sens de « En déduire ».**
L'expression « En déduire que… » demande de démontrer une nouvelle propriété en s'appuyant sur un résultat déjà établi, le plus souvent celui de la question précédente. Ce n'est ni une invitation à tester un exemple, ni l'annonce d'une hypothèse.

**Étape 2 — Reconnaître la bonne proposition.**
La proposition A explique qu'il faut utiliser le résultat de la question précédente pour établir la nouvelle inégalité : c'est exactement le sens de « En déduire ».

**Étape 3 — Éliminer les autres propositions.**
B est fausse : un exemple numérique illustre mais ne démontre pas une propriété « pour tout réel $x$ ». C est fausse : « en déduire » ne demande pas de tout recommencer, au contraire. D est fausse : une hypothèse est une donnée du début de l'énoncé, alors qu'une question « En déduire que… » demande justement de démontrer la propriété.

**Étape 4 — Illustrer le mécanisme.**
Si une question précédente a établi que $f(x) = (x-1)^2 + 1$, alors on en déduit que $f(x) \ge 1$ pour tout réel $x$, car $(x-1)^2 \ge 0$. Le résultat de la question précédente sert de point de départ.

> **Conclusion.** La bonne réponse est la proposition A : « Il faut utiliser le résultat de la question précédente pour établir la nouvelle inégalité. ».`,
    r`**Étape 1 — Reconnaître l'identité.**
On a $103 \times 97 = (100 + 3)(100 - 3)$. En posant $a = 100$ et $b = 3$, cette expression est de la forme $(a+b)(a-b)$, que l'on sait développer en $a^2 - b^2$. L'identité $a^2 - b^2 = (a-b)(a+b)$ est vraie pour tous réels $a$ et $b$.

**Étape 2 — Effectuer le calcul.**
$$103 \times 97 = (100+3)(100-3) = 100^2 - 3^2 = 10\,000 - 9 = 9\,991.$$

**Étape 3 — Vérifier par un autre calcul.**
En distribuant directement : $103 \times 97 = 103 \times (100 - 3) = 10\,300 - 309 = 9\,991$. Les deux calculs donnent le même résultat. L'astuce remplace une multiplication à deux chiffres par deux carrés faciles à connaître.

> **Conclusion.** On obtient $103 \times 97 = \boxed{9991}$.`,
    r`**Étape 1 — Développer le produit.**
On développe $(x+1)(x-3) = x^2 - 3x + x - 3 = x^2 - 2x - 3$. En ajoutant $4$ :
$$A(x) = x^2 - 2x - 3 + 4 = x^2 - 2x + 1.$$

**Étape 2 — Reconnaître un carré.**
On reconnaît l'identité remarquable $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 1$ :
$$A(x) = x^2 - 2x + 1 = (x-1)^2.$$

**Étape 3 — Justifier le signe pour tout réel $x$.**
Un carré est toujours positif ou nul : pour tout réel $x$, $(x-1)^2 \ge 0$. Donc $A(x) \ge 0$ pour tout réel $x$. C'est le cas d'un trinôme qui garde un signe constant sur $\mathbb{R}$.

**Étape 4 — Chercher quand $A(x)$ s'annule.**
On a $A(x) = 0 \iff (x-1)^2 = 0 \iff x - 1 = 0 \iff x = 1$. Vérification : $A(1) = (1+1)(1-3) + 4 = 2 \times (-2) + 4 = 0$.

> **Conclusion.** L'expression $A(x)$ s'annule pour $\boxed{1}$.`,
    r`**Étape 1 — Se référer aux exigences de rédaction.**
Le cours insiste sur trois points qui font la différence entre une réponse approximative et une démonstration rigoureuse : les quantificateurs sont écrits, les hypothèses utilisées sont citées et la conclusion est explicite. Nous allons confronter chaque proposition à ces exigences.

**Étape 2 — Valider les propositions A, B et D.**
A est nécessaire : pour une propriété « pour tout réel $x$ », il faut écrire le quantificateur, sinon on ne sait pas si l'on parle de tous les réels ou de quelques-uns. B est nécessaire : une démonstration part des hypothèses, qu'il faut nommer pour que le lecteur sache ce qui est supposé. D est nécessaire : la dernière phrase doit annoncer clairement ce qui a été démontré.

**Étape 3 — Écarter la proposition C.**
C est fausse. Un exemple numérique peut illustrer une propriété, mais il ne prouve jamais un énoncé « pour tout réel $x$ » : il faudrait vérifier une infinité de réels. Seul un contre-exemple permet de réfuter un énoncé universel ; pour le démontrer, il faut un raisonnement général.

**Étape 4 — Conclure.**
Les éléments qui doivent figurer dans la copie sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Écrire le quantificateur (« pour tout » ou « pour tout réel $x$ ») au début de la propriété démontrée. », la proposition B : « Citer les hypothèses utilisées dans le raisonnement. » et la proposition D : « Écrire explicitement la conclusion à la fin du raisonnement. ».`,
    r`**Étape 1 — Analyser la forme canonique donnée.**
Pour tout réel $x$, on a :
$$x^2 + mx + 1 = \left(x + \dfrac{m}{2}\right)^2 + 1 - \dfrac{m^2}{4}.$$
Le terme $\left(x + \dfrac{m}{2}\right)^2$ est un carré, donc il est toujours supérieur ou égal à $0$, et il s'annule pour $x = -\dfrac{m}{2}$. Ainsi, la plus petite valeur de $x^2 + mx + 1$ est $1 - \dfrac{m^2}{4}$, atteinte en $x = -\dfrac{m}{2}$.

**Étape 2 — Traduire la condition « strictement positif pour tout $x$ ».**
La propriété « pour tout réel $x$, $x^2 + mx + 1 > 0$ » est vraie si et seulement si la valeur minimale est strictement positive :
$$1 - \frac{m^2}{4} > 0.$$
En effet, si $1 - \dfrac{m^2}{4} \le 0$, alors pour $x = -\dfrac{m}{2}$ l'expression vaut $1 - \dfrac{m^2}{4} \le 0$, donc la propriété échoue.

**Étape 3 — Résoudre l'inégalité.**
$$1 - \frac{m^2}{4} > 0 \iff \frac{m^2}{4} < 1 \iff m^2 < 4 \iff -2 < m < 2.$$

**Étape 4 — Lister les entiers relatifs.**
Les entiers relatifs compris strictement entre $-2$ et $2$ sont $-1$, $0$ et $1$, soit $3$ valeurs. Vérification : pour $m = 1$, $x^2 + x + 1 = \left(x + \dfrac{1}{2}\right)^2 + \dfrac{3}{4} > 0$ ; pour $m = 2$, $x^2 + 2x + 1 = (x+1)^2$ s'annule en $x = -1$ et ne convient pas.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs $m$ qui conviennent.`,
    r`**Étape 1 — Vérifier le calcul de l'élève.**
En développant $(x-2)^2 = x^2 - 4x + 4$, on obtient bien $(x-2)^2 + 1 = x^2 - 4x + 5$. L'égalité écrite par l'élève est donc correcte pour tout réel $x$.

**Étape 2 — Vérifier le raisonnement.**
L'élève utilise ensuite $(x-2)^2 \ge 0$ pour tout réel $x$ : c'est vrai, car le carré d'un réel est toujours positif ou nul, même lorsque $x - 2$ est négatif. En ajoutant $1$ aux deux membres de cette inégalité, on obtient $(x-2)^2 + 1 \ge 1$, soit $x^2 - 4x + 5 \ge 1$. Le raisonnement est valable pour tout réel $x$ et la conclusion est écrite explicitement : la rédaction est rigoureuse. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : vérifier trois valeurs, ou même mille, ne démontre pas une propriété valable pour tous les réels. B est fausse : $(x-2)^2 \ge 0$ pour tout réel $x$ ; par exemple $x = 0$ donne $(-2)^2 = 4 \ge 0$. C est fausse : l'égalité est légitimement utilisée pour transformer l'expression, puis l'inégalité $(x-2)^2 \ge 0$ fournit l'implication finale.

> **Conclusion.** La bonne réponse est la proposition D : « Elle est rigoureuse : elle transforme l'expression, utilise une propriété vraie pour tout réel $x$ et conclut explicitement. ».`,
  ],
  "2nde-logique-p1-s0": [
    r`**Étape 1 — Tester chaque proposition.**
- A : $-3$ est un entier négatif, donc $-3 \notin \mathbb{N}$ (les entiers naturels sont $0\,;\,1\,;\,2\,;\,\ldots$).
- B : $\frac{1}{3} = 0{,}333\ldots$ n'a pas d'écriture décimale finie, donc $\frac{1}{3} \notin \mathbb{D}$.
- C : $\sqrt{2}$ n'est pas un quotient de deux entiers, donc $\sqrt{2} \notin \mathbb{Q}$.
- D : $\frac{3}{4} = 0{,}75 = \frac{75}{100}$, donc $\frac{3}{4} \in \mathbb{D}$.

**Étape 2 — Conclure.**
Une seule affirmation est vraie : $\frac{3}{4} \in \mathbb{D}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{3}{4} \in \mathbb{D}$ ».`,
    r`**Étape 1 — Relire la définition d'un ensemble.**
Un ensemble est une collection d'éléments. L'ensemble qui ne possède aucun élément est appelé l'ensemble vide, noté $\varnothing$.

**Étape 2 — Vérifier avec des exemples.**
L'ensemble $\{0\}$ n'est pas vide : il contient l'élément $0$. De même, $\{\varnothing\}$ contient un élément, à savoir $\varnothing$. Seul $\varnothing$ ne contient rien.

**Étape 3 — Conclure.**
Le mot attendu est « vide » (on dit aussi « ensemble vide »).

> **Conclusion.** La réponse est « vide ».`,
    r`**Étape 1 — Compter les éléments de $E$.**
L'ensemble $E = \{1\,;\,3\,;\,5\,;\,7\,;\,9\}$ contient $n = 5$ éléments.

**Étape 2 — Appliquer la formule du cours.**
Pour construire une partie de $E$, chaque élément est soit choisi, soit non choisi : il y a $2$ choix par élément, donc $2^n$ parties au total.
$$2^5 = 32.$$

**Étape 3 — Vérifier sur les petites tailles.**
Pour $1$ élément, il y a $2$ parties ($\varnothing$ et l'ensemble lui-même) ; pour $2$ éléments, $4$ parties ; on double bien à chaque élément ajouté.

> **Conclusion.** L'ensemble $E$ possède $\boxed{32}$ parties.`,
    r`**Étape 1 — Décoder la description de $E$.**
$E = \{2k \mid k \in \mathbb{N}\}$ est l'ensemble des nombres de la forme $2k$ avec $k$ entier naturel : ce sont les entiers naturels pairs.

**Étape 2 — Tester chaque nombre.**
- $0 = 2 \times 0$ avec $0 \in \mathbb{N}$, donc $0 \in E$.
- $7$ est impair : il n'existe pas d'entier $k$ tel que $2k = 7$, donc $7 \notin E$.
- $12 = 2 \times 6$ avec $6 \in \mathbb{N}$, donc $12 \in E$.
- $-4 = 2 \times (-2)$, mais $-2 \notin \mathbb{N}$, donc $-4 \notin E$.

**Étape 3 — Conclure.**
Les nombres qui appartiennent à $E$ sont $0$ et $12$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ » et la proposition C : « $12$ ».`,
    r`**Étape 1 — Lister les entiers naturels inférieurs ou égaux à 3.**
Les entiers naturels sont $0\,;\,1\,;\,2\,;\,3\,;\,\ldots$. Ceux qui vérifient $n \le 3$ sont $0\,;\,1\,;\,2$ et $3$.
$$F = \{0\,;\,1\,;\,2\,;\,3\}.$$

**Étape 2 — Éliminer les autres propositions.**
A oublie $0$ ; C oublie $3$ ; D fait apparaître $4$, qui est strictement supérieur à $3$ et n'appartient donc pas à $F$.

**Étape 3 — Conclure.**
L'écriture en extension correcte est $\{0\,;\,1\,;\,2\,;\,3\}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,1\,;\,2\,;\,3\}$ ».`,
    r`**Étape 1 — Rappeler le critère d'égalité.**
Deux ensembles sont égaux lorsqu'ils ont exactement les mêmes éléments : l'ordre d'écriture et les répétitions ne comptent pas.

**Étape 2 — Examiner chaque couple.**
- A : $\{1\,;\,2\}$ n'a pas l'élément $3$, contrairement à $\{1\,;\,2\,;\,3\}$ : ils sont différents.
- B : $\{0\,;\,1\}$ et $\{1\,;\,0\}$ contiennent exactement les mêmes éléments $0$ et $1$ : ils sont égaux.
- C : $\{1\}$ contient le nombre $1$, tandis que $\{\{1\}\}$ contient l'ensemble $\{1\}$ : ces éléments sont de natures différentes.
- D : $\varnothing$ ne contient rien alors que $\{0\}$ contient $0$.

**Étape 3 — Conclure.**
Seul le couple B est formé de deux ensembles égaux.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,1\}$ et $\{1\,;\,0\}$ ».`,
    r`**Étape 1 — Étudier chaque nombre.**
- $\frac{7}{2} = 3{,}5$ : son écriture décimale est finie, donc $\frac{7}{2} \in \mathbb{D}$ : affirmation vraie.
- $\sqrt{9} = 3$, qui est un entier relatif, donc $\sqrt{9} \in \mathbb{Z}$ : affirmation vraie.
- $\frac{5}{3} = 1{,}666\ldots$ : l'écriture décimale ne s'arrête pas, donc $\frac{5}{3} \notin \mathbb{D}$ : affirmation fausse.
- $-\frac{4}{2} = -2$, qui est négatif, donc $-\frac{4}{2} \notin \mathbb{N}$ : affirmation fausse.

**Étape 2 — Conclure.**
Les deux seules affirmations vraies sont $\frac{7}{2} \in \mathbb{D}$ et $\sqrt{9} \in \mathbb{Z}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{7}{2} \in \mathbb{D}$ » et la proposition B : « $\sqrt{9} \in \mathbb{Z}$ ».`,
    r`**Étape 1 — Décrire $E$ en extension.**
Les entiers naturels compris entre $1$ et $6$ sont $1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6$.
$$E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\},$$
donc $E$ possède $n = 6$ éléments.

**Étape 2 — Calculer le nombre de parties.**
Un ensemble fini à $n$ éléments possède $2^n$ parties.
$$2^6 = 64.$$

**Étape 3 — Vérifier.**
$2^6 = 2^5 \times 2 = 32 \times 2 = 64$. Le nombre de parties est bien un entier, et il est cohérent qu'il soit plus grand que le nombre d'éléments.

> **Conclusion.** L'ensemble $E$ possède $\boxed{64}$ parties.`,
    r`**Étape 1 — Caractériser les éléments de $E$.**
Un entier naturel pair s'écrit $2k$ avec $k \in \mathbb{N}$. La condition « inférieur ou égal à $8$ » donne $2k \le 8$, soit $k \le 4$.

**Étape 2 — Lister les valeurs.**
Pour $k = 0\,;\,1\,;\,2\,;\,3\,;\,4$, on obtient $2k = 0\,;\,2\,;\,4\,;\,6\,;\,8$.
$$E = \{0\,;\,2\,;\,4\,;\,6\,;\,8\}.$$

**Étape 3 — Vérifier.**
$0$ est bien pair et $0 \le 8$ ; $8$ est pair et $8 \le 8$ ; le nombre pair suivant, $10$, dépasse $8$. La liste est complète.

> **Conclusion.** La réponse est $\{0\,;\,2\,;\,4\,;\,6\,;\,8\}$.`,
    r`**Étape 1 — Simplifier chaque nombre.**
- $-\frac{6}{3} = -2 \in \mathbb{Z}$ : il appartient à $\mathbb{Z}$, ce n'est pas le nombre cherché.
- $\frac{9}{4} = 2{,}25$ : c'est un décimal, et ce n'est pas un entier, donc $\frac{9}{4} \in \mathbb{D}$ et $\frac{9}{4} \notin \mathbb{Z}$.
- $\frac{1}{3} = 0{,}333\ldots \notin \mathbb{D}$.
- $\sqrt{4} = 2 \in \mathbb{Z}$.

**Étape 2 — Conclure.**
Le seul nombre qui est décimal sans être entier est $\frac{9}{4}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{9}{4}$ ».`,
    r`**Étape 1 — Lister toutes les parties de $E$.**
Avec $E = \{a\,;\,b\}$, les parties sont $\varnothing$, $\{a\}$, $\{b\}$ et $\{a\,;\,b\}$.

**Étape 2 — Sélectionner celles qui contiennent $a$.**
Parmi ces quatre parties, seules $\{a\}$ et $\{a\,;\,b\}$ contiennent l'élément $a$. Il y en a donc $2$.

**Étape 3 — Interpréter.**
Une partie qui contient $a$ est entièrement déterminée par le choix, pour l'autre élément $b$, de le mettre ou non dans la partie : $2$ possibilités, soit $2^{2-1} = 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Simplifier les nombres.**
- $\sqrt{2}$ est irrationnel : $\sqrt{2} \notin \mathbb{Q}$, donc A est fausse.
- $\frac{10}{4} = 2{,}5 = \frac{25}{10}$ : c'est un décimal, donc $\frac{10}{4} \in \mathbb{D}$ : B est vraie.
- $\frac{10}{4} = \frac{5}{2}$ est le quotient de deux entiers, donc $\frac{10}{4} \in \mathbb{Q}$ : C est vraie.
- $\sqrt{16} = 4$, donc $-\sqrt{16} = -4$, qui est négatif : $-\sqrt{16} \notin \mathbb{N}$, donc D est fausse.

**Étape 2 — Conclure.**
Les affirmations vraies sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\frac{10}{4} \in \mathbb{D}$ » et la proposition C : « $\frac{10}{4} \in \mathbb{Q}$ ».`,
    r`**Étape 1 — Décrire $E$ en extension.**
Les entiers naturels inférieurs ou égaux à $4$ sont $0\,;\,1\,;\,2\,;\,3\,;\,4$.
$$E = \{0\,;\,1\,;\,2\,;\,3\,;\,4\},$$
donc $E$ possède $n = 5$ éléments.

**Étape 2 — Compter toutes les parties.**
Un ensemble à $5$ éléments possède $2^5 = 32$ parties.

**Étape 3 — Retirer la partie vide.**
Parmi ces $32$ parties, une seule ne contient aucun élément : il s'agit de $\varnothing$. Le nombre de parties non vides est donc
$$32 - 1 = 31.$$

> **Conclusion.** L'ensemble $E$ possède $\boxed{31}$ parties non vides.`,
    r`**Étape 1 — Décrire $A$ en extension.**
$A = \{n \in \mathbb{N} \mid n \le 5\} = \{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\}$.

**Étape 2 — Décrire $B$ en extension.**
$B = \{2k \mid k \in \mathbb{N},\ k \le 2\}$. Pour $k = 0\,;\,1\,;\,2$, on obtient $2k = 0\,;\,2\,;\,4$.
$$B = \{0\,;\,2\,;\,4\}.$$

**Étape 3 — Comparer.**
L'élément $1$ appartient à $A$ mais n'appartient pas à $B$ (les éléments de $B$ sont tous pairs). Les deux ensembles n'ont donc pas exactement les mêmes éléments : ils ne sont pas égaux.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Résoudre l'équation de A.**
Pour tout réel $x$, $x^2 \ge 0$. L'équation $x^2 = -1$ n'a donc aucune solution réelle : $\{x \in \mathbb{R} \mid x^2 = -1\} = \varnothing$.

**Étape 2 — Étudier les autres ensembles.**
- B : $x^2 = 0$ équivaut à $x = 0$, donc l'ensemble est $\{0\}$, non vide.
- C : $n^2 = 4$ donne $n = -2$ ou $n = 2$, donc l'ensemble est $\{-2\,;\,2\}$, non vide.
- D : les entiers naturels $n \le 0$ se réduisent à $n = 0$, donc l'ensemble est $\{0\}$, non vide.

**Étape 3 — Conclure.**
Le seul ensemble vide est celui de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\{x \in \mathbb{R} \mid x^2 = -1\}$ ».`,
    r`**Étape 1 — Choisir deux éléments distincts.**
Une partie de $E$ à exactement deux éléments est une paire $\{a\,;\,b\}$ avec $a \neq b$. Il y a $6$ choix pour le premier élément, puis $5$ pour le second, soit $6 \times 5 = 30$ couples ordonnés.

**Étape 2 — Supprimer les doubles comptages.**
La paire $\{a\,;\,b\}$ est la même que $\{b\,;\,a\}$ : chaque partie à deux éléments a été comptée deux fois.
$$\frac{6 \times 5}{2} = \frac{30}{2} = 15.$$

**Étape 3 — Vérifier.**
On peut aussi lister les paires contenant $1$ : il y en a $5$ ; contenant $2$ sans $1$ : $4$ ; puis $3$, $2$ et $1$. Total : $5 + 4 + 3 + 2 + 1 = 15$.

> **Conclusion.** L'ensemble $E$ possède $\boxed{15}$ parties à deux éléments.`,
    r`**Étape 1 — Montrer que $x$ n'est pas rationnel.**
Supposons par l'absurde que $x = \frac{\sqrt{2}}{2} \in \mathbb{Q}$. Alors $\sqrt{2} = 2x$ serait aussi un rationnel (produit de deux rationnels), ce qui contredit le fait connu $\sqrt{2} \notin \mathbb{Q}$. Donc $x \notin \mathbb{Q}$.

**Étape 2 — Éliminer les autres ensembles.**
On a $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q}$. Puisque $x \notin \mathbb{Q}$, $x$ n'appartient ni à $\mathbb{Q}$, ni à $\mathbb{D}$, ni à $\mathbb{Z}$. En revanche, $x$ est un réel, donc $x \in \mathbb{R}$.

**Étape 3 — Conclure.**
Le seul ensemble proposé qui contient $x$ est $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Étudier chaque proposition.**
- A : $\frac{22}{7}$ est le quotient de deux entiers ($7 \neq 0$), donc $\frac{22}{7} \in \mathbb{Q}$ : vraie.
- B : $\sqrt{2} \times \sqrt{2} = 2 = \frac{2}{1}$, donc $\sqrt{2} \times \sqrt{2} \in \mathbb{Q}$ : vraie.
- C : $\frac{\sqrt{2}}{2}$ est irrationnel (sinon $\sqrt{2} = 2 \times \frac{\sqrt{2}}{2}$ serait rationnel), donc il n'est pas décimal : fausse.
- D : $\pi$ n'est pas un décimal (son écriture décimale est infinie non périodique) : fausse.

**Étape 2 — Conclure.**
Les seules propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{22}{7} \in \mathbb{Q}$ » et la proposition B : « $\sqrt{2} \times \sqrt{2} \in \mathbb{Q}$ ».`,
    r`**Étape 1 — Reformuler la condition.**
Une partie de $E$ ne contient pas $a$ si et seulement si elle est entièrement formée d'éléments de $E$ autres que $a$. Ces éléments sont au nombre de $8 - 1 = 7$.

**Étape 2 — Compter les parties.**
Une telle partie est donc une partie quelconque de l'ensemble $E \setminus \{a\}$, qui possède $7$ éléments. Il y en a
$$2^7 = 128.$$

**Étape 3 — Vérifier par un autre raisonnement.**
Sur les $2^8 = 256$ parties de $E$, exactement la moitié contiennent $a$ (on associe à chaque partie ne contenant pas $a$ la partie obtenue en ajoutant $a$). On retrouve $256 / 2 = 128$.

> **Conclusion.** Il y a $\boxed{128}$ parties de $E$ qui ne contiennent pas $a$.`,
    r`**Étape 1 — Identifier les éléments de $E$.**
L'ensemble $E = \{0\,;\,1\,;\,\{0\,;\,1\}\}$ est écrit entre accolades : ses éléments sont séparés par des points-virgules. On y trouve :
- le nombre $0$ ;
- le nombre $1$ ;
- l'ensemble $\{0\,;\,1\}$, qui est un élément à part entière.

**Étape 2 — Éviter le piège.**
L'ensemble $\{0\,;\,1\}$ placé entre les accolades de $E$ ne compte que pour un seul élément : il ne faut pas le compter comme deux éléments $0$ et $1$ supplémentaires. Ainsi $E$ possède $3$ éléments, et non $4$.

**Étape 3 — Vérifier.**
On a bien $0 \in E$, $1 \in E$ et $\{0\,;\,1\} \in E$, tandis que $2 \notin E$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
  ],
  "2nde-logique-p1-s1": [
    r`**Étape 1 — Rappeler la définition.**
$A \subset B$ signifie que tout élément de $A$ est aussi un élément de $B$ :
$$\forall x,\quad x \in A \Rightarrow x \in B.$$

**Étape 2 — Éliminer les autres propositions.**
- B décrit l'inclusion inverse $B \subset A$.
- C décrit deux ensembles disjoints, ce qui n'a rien à voir avec l'inclusion.
- D est une reformulation fausse : si $A \subset B$, c'est $B$ qui contient $A$, et non l'inverse.

**Étape 3 — Conclure.**
La proposition A traduit correctement l'inclusion.

> **Conclusion.** La bonne réponse est la proposition A : « tout élément de $A$ appartient à $B$ ».`,
    r`**Étape 1 — Raisonner par l'implication.**
Soit $E$ un ensemble quelconque. Pour montrer que $\varnothing \subset E$, il faut montrer que tout élément de $\varnothing$ appartient à $E$.

**Étape 2 — Utiliser le fait que $\varnothing$ n'a aucun élément.**
L'ensemble vide ne possède aucun élément. Il n'existe donc aucun $x$ tel que $x \in \varnothing$ : l'implication $x \in \varnothing \Rightarrow x \in E$ n'est jamais mise en défaut. Elle est vraie pour tout $x$.

**Étape 3 — Conclure.**
Ainsi $\varnothing \subset E$ pour tout ensemble $E$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Tester l'inclusion $A \subset B$.**
Les éléments de $A$ sont $1$ et $2$. Or $1 \in B$ et $2 \in B$. Tout élément de $A$ appartient donc à $B$ : $A \subset B$.

**Étape 2 — Éliminer les autres propositions.**
- A : $3 \in B$ mais $3 \notin A$, donc $B \not\subset A$.
- B : les éléments de $B$ sont des nombres ($1$, $2$, $3$), aucun n'est l'ensemble $A$ : $A \notin B$.
- D : $A$ n'est pas un élément de $B$ : $B \notin A$.

**Étape 3 — Conclure.**
La seule affirmation vraie est $A \subset B$.

> **Conclusion.** La bonne réponse est la proposition C : « $A \subset B$ ».`,
    r`**Étape 1 — Relire la chaîne des ensembles de nombres.**
On a $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$ : chaque ensemble est contenu dans le suivant.

**Étape 2 — Examiner chaque inclusion.**
- A : $\mathbb{N} \subset \mathbb{Z}$ est vraie (tout entier naturel est un entier relatif).
- B : $\mathbb{Z} \subset \mathbb{N}$ est fausse, car $-1 \in \mathbb{Z}$ mais $-1 \notin \mathbb{N}$.
- C : $\mathbb{D} \subset \mathbb{Q}$ est vraie (tout décimal est un quotient de deux entiers).
- D : $\mathbb{Q} \subset \mathbb{D}$ est fausse, car $\frac{1}{3} \in \mathbb{Q}$ mais $\frac{1}{3} \notin \mathbb{D}$.

**Étape 3 — Conclure.**
Les inclusions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{N} \subset \mathbb{Z}$ » et la proposition C : « $\mathbb{D} \subset \mathbb{Q}$ ».`,
    r`**Étape 1 — Comprendre la condition.**
$E = \{1\,;\,2\,;\,3\}$ possède $3$ éléments. Toute partie $A$ de $E$ vérifie par définition $A \subset E$ : il s'agit donc de compter toutes les parties de $E$.

**Étape 2 — Appliquer la formule.**
Un ensemble à $n$ éléments possède $2^n$ parties. Ici $n = 3$, donc
$$2^3 = 8.$$

**Étape 3 — Vérifier en listant.**
Les parties sont $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1\,;\,2\}$, $\{1\,;\,3\}$, $\{2\,;\,3\}$ et $\{1\,;\,2\,;\,3\}$ : on en compte bien $8$.

> **Conclusion.** Il y a $\boxed{8}$ parties $A$ de $E$ qui vérifient $A \subset E$.`,
    r`**Étape 1 — Tester chaque couple.**
Pour avoir $A \subset B$, chaque élément de $A$ doit appartenir à $B$.
- A : $1 \in A$ mais $1 \notin B$, donc $A \not\subset B$.
- B : $0 \in B$ et $1 \in B$, donc $\{0\,;\,1\} \subset \{0\,;\,1\,;\,2\}$ : c'est vrai.
- C : $3 \in A$ mais $3 \notin B$, donc $A \not\subset B$.
- D : $0 \in A$ mais $0 \notin \varnothing$, donc $A \not\subset B$.

**Étape 2 — Conclure.**
Seul le couple B vérifie l'inclusion.

> **Conclusion.** La bonne réponse est la proposition B : « $A = \{0\,;\,1\}$ et $B = \{0\,;\,1\,;\,2\}$ ».`,
    r`**Étape 1 — Rappeler le critère.**
$B \subset A$ signifie que tout élément de $B$ est un élément de $A$, c'est-à-dire que $B$ ne contient que des nombres parmi $1\,;\,2\,;\,3\,;\,4$.

**Étape 2 — Examiner chaque ensemble.**
- $\{1\,;\,3\}$ : ses éléments $1$ et $3$ sont dans $A$, donc $\{1\,;\,3\} \subset A$.
- $\{0\,;\,1\,;\,2\}$ : $0 \notin A$, donc cet ensemble n'est pas inclus dans $A$.
- $\varnothing$ : l'ensemble vide est inclus dans tout ensemble, donc $\varnothing \subset A$.
- $\{2\,;\,4\,;\,5\}$ : $5 \notin A$, donc cet ensemble n'est pas inclus dans $A$.

**Étape 3 — Conclure.**
Les ensembles inclus dans $A$ sont $\{1\,;\,3\}$ et $\varnothing$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\{1\,;\,3\}$ » et la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Décrire les deux ensembles.**
$A = \{n \in \mathbb{N} \mid n \le 4\} = \{0\,;\,1\,;\,2\,;\,3\,;\,4\}$ et $B = \{n \in \mathbb{N} \mid n \le 6\} = \{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$.

**Étape 2 — Chercher un contre-exemple à $B \subset A$.**
Pour que $B \subset A$, il faudrait que tout élément de $B$ appartienne à $A$. Or $5 \in B$ (car $5 \in \mathbb{N}$ et $5 \le 6$) mais $5 \notin A$ (car $5 > 4$). Donc $B \not\subset A$.

**Étape 3 — Remarque.**
En revanche, on a bien $A \subset B$ : l'inclusion va dans l'autre sens.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Distinguer les deux symboles.**
Le symbole $\in$ relie un objet à un ensemble ; le symbole $\subset$ relie deux ensembles. On ne peut donc pas écrire $1 \subset A$ (A est fausse) ni $\{1\} \in A$ (D est fausse, car les éléments de $A$ sont les nombres $1$ et $2$, pas l'ensemble $\{1\}$).

**Étape 2 — Vérifier les deux autres écritures.**
- B : $A = \{1\,;\,2\}$ est un ensemble, et les éléments de $\{1\,;\,2\}$ sont les nombres $1$ et $2$ ; $A$ n'est donc pas un élément de $\{1\,;\,2\}$ : B est fausse.
- C : l'ensemble $\{1\}$ a pour seul élément $1$, et $1 \in A$ ; donc $\{1\} \subset A$ : C est vraie.

**Étape 3 — Conclure.**
La seule écriture correcte est $\{1\} \subset A$.

> **Conclusion.** La bonne réponse est la proposition C : « $\{1\} \subset A$ ».`,
    r`**Étape 1 — Traduire la condition.**
$\{1\} \subset A$ signifie que l'élément $1$ appartient à $A$. La partie $A$ doit donc contenir $1$, et peut contenir ou non chacun des deux autres éléments $2$ et $3$.

**Étape 2 — Compter les possibilités.**
Pour $2$, deux choix (dans $A$ ou hors de $A$) ; pour $3$, deux choix également. Il y a donc
$$2 \times 2 = 4$$
parties possibles.

**Étape 3 — Vérifier en listant.**
Les parties contenant $1$ sont $\{1\}$, $\{1\,;\,2\}$, $\{1\,;\,3\}$ et $\{1\,;\,2\,;\,3\}$ : il y en a bien $4$.

> **Conclusion.** Il y a $\boxed{4}$ parties $A$ de $E$ qui vérifient $\{1\} \subset A$.`,
    r`**Étape 1 — Rappeler la méthode de la double inclusion.**
Pour démontrer que $A = B$, on démontre que $A \subset B$ et que $B \subset A$ : tout élément de l'un appartient à l'autre, donc les deux ensembles ont exactement les mêmes éléments.

**Étape 2 — Identifier ce qui manque.**
L'énoncé indique que $A \subset B$ est déjà démontré. Il reste donc à démontrer l'inclusion réciproque $B \subset A$, c'est-à-dire que tout élément de $B$ appartient à $A$.

**Étape 3 — Éliminer les autres réponses.**
Montrer que $A$ ou $B$ est vide ne prouve pas l'égalité en général, et une seule inclusion ne suffit pas : par exemple $\{1\} \subset \{1\,;\,2\}$ sans égalité.

> **Conclusion.** La bonne réponse est la proposition A : « que tout élément de $B$ appartient à $A$ ».`,
    r`**Étape 1 — Rappeler le critère d'égalité.**
Deux ensembles sont égaux lorsqu'ils ont exactement les mêmes éléments ; l'ordre et les répétitions dans l'écriture n'ont aucune importance.

**Étape 2 — Examiner chaque paire.**
- A : $\{1\,;\,2\,;\,3\}$ et $\{3\,;\,2\,;\,1\}$ contiennent les mêmes éléments $1$, $2$ et $3$ : ils sont égaux.
- B : $\{1\,;\,2\}$ n'a pas l'élément $3$, contrairement à $\{1\,;\,2\,;\,3\}$ : ils sont différents.
- C : les entiers naturels $n \le 2$ sont $0$, $1$ et $2$, donc $\{n \in \mathbb{N} \mid n \le 2\} = \{0\,;\,1\,;\,2\}$ : les deux ensembles sont égaux.
- D : $\{1\,;\,2\}$ contient le nombre $2$, tandis que $\{1\,;\,\{2\}\}$ contient l'ensemble $\{2\}$ : ils sont différents.

**Étape 3 — Conclure.**
Les paires égales sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\{1\,;\,2\,;\,3\}$ et $\{3\,;\,2\,;\,1\}$ » et la proposition C : « $\{n \in \mathbb{N} \mid n \le 2\}$ et $\{0\,;\,1\,;\,2\}$ ».`,
    r`**Étape 1 — Décrire $A$ en extension.**
$A = \{2k \mid k \in \mathbb{N},\ k \le 3\}$. Pour $k = 0\,;\,1\,;\,2\,;\,3$, on obtient $2k = 0\,;\,2\,;\,4\,;\,6$.
$$A = \{0\,;\,2\,;\,4\,;\,6\}.$$

**Étape 2 — Comparer avec $B$.**
L'énoncé donne $B = \{0\,;\,2\,;\,4\,;\,6\}$. Les deux ensembles ont exactement les mêmes éléments, donc $A = B$.

**Étape 3 — Vérifier par double inclusion.**
Tout élément de $A$ est un entier pair compris entre $0$ et $6$, donc appartient à $B$ : $A \subset B$. Réciproquement, $0 = 2 \times 0$, $2 = 2 \times 1$, $4 = 2 \times 2$ et $6 = 2 \times 3$ appartiennent à $A$ : $B \subset A$. D'où $A = B$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Tester $A \subset B$.**
$1 \in A$, mais $1 \notin B$ (les éléments de $B$ sont $2$, $3$ et $4$). Donc $A \not\subset B$.

**Étape 2 — Tester $B \subset A$.**
$4 \in B$, mais $4 \notin A$ (les éléments de $A$ sont $1$, $2$ et $3$). Donc $B \not\subset A$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont fausses d'après ce qui précède. D est fausse car $A$ et $B$ n'ont pas les mêmes éléments ($1 \in A$ mais $1 \notin B$). La proposition C est donc la seule vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $A \not\subset B$ et $B \not\subset A$ ».`,
    r`**Étape 1 — Traduire la condition.**
$\{1\,;\,2\} \subset A$ signifie que $1 \in A$ et $2 \in A$. La partie $A$ doit donc contenir $1$ et $2$ obligatoirement.

**Étape 2 — Choisir les autres éléments.**
Les éléments restants de $E$ sont $3\,;\,4\,;\,5\,;\,6$, soit $4$ éléments. Chacun peut être choisi ou non pour appartenir à $A$, ce qui donne
$$2^4 = 16$$
possibilités.

**Étape 3 — Vérifier.**
Chaque partie obtenue contient bien $1$ et $2$, donc vérifie $\{1\,;\,2\} \subset A$, et réciproquement toute partie contenant $1$ et $2$ est obtenue ainsi.

> **Conclusion.** Il y a $\boxed{16}$ parties $A$ de $E$ qui vérifient $\{1\,;\,2\} \subset A$.`,
    r`**Étape 1 — Comprendre la question.**
Il faut trouver l'affirmation fausse parmi quatre inclusions faisant intervenir $\varnothing$ et $\{\varnothing\}$.

**Étape 2 — Examiner chaque affirmation.**
- A : $\varnothing \subset \varnothing$ est vraie, car tout ensemble est inclus dans lui-même.
- B : $\varnothing \subset \{\varnothing\}$ est vraie, car l'ensemble vide est inclus dans tout ensemble.
- C : $\{\varnothing\} \subset \varnothing$ serait vraie si l'élément $\varnothing$ appartenait à $\varnothing$. Or $\varnothing$ ne contient aucun élément, donc $\varnothing \notin \varnothing$ et $\{\varnothing\} \not\subset \varnothing$ : cette affirmation est fausse.
- D : $\varnothing \subset \{0\}$ est vraie, comme toute inclusion de l'ensemble vide.

**Étape 3 — Conclure.**
La seule affirmation fausse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\{\varnothing\} \subset \varnothing$ ».`,
    r`**Étape 1 — Rappeler la chaîne des ensembles.**
$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

**Étape 2 — Examiner chaque proposition.**
- A : $\mathbb{Q} \subset \mathbb{R}$ est vraie (tout rationnel est un réel).
- B : $\mathbb{R} \subset \mathbb{Q}$ est fausse, car $\sqrt{2} \in \mathbb{R}$ mais $\sqrt{2} \notin \mathbb{Q}$.
- C : $\mathbb{N} \subset \mathbb{D}$ est vraie, car $\mathbb{N} \subset \mathbb{Z}$ et $\mathbb{Z} \subset \mathbb{D}$.
- D : $\mathbb{Z} \subset \mathbb{D}$ est vraie, car tout entier relatif $n$ s'écrit $n = \frac{n}{1}$, qui est un décimal.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{Q} \subset \mathbb{R}$ », la proposition C : « $\mathbb{N} \subset \mathbb{D}$ » et la proposition D : « $\mathbb{Z} \subset \mathbb{D}$ ».`,
    r`**Étape 1 — Résoudre $x^2 \le 4$.**
Pour tout réel $x$, $x^2 - 4 = (x-2)(x+2)$. Le tableau de signes montre que $(x-2)(x+2) \le 0$ lorsque $-2 \le x \le 2$. Donc
$$A = \{x \in \mathbb{R} \mid -2 \le x \le 2\} = B.$$

**Étape 2 — Le vérifier par double inclusion.**
Si $x \in A$, alors $x^2 \le 4$, donc $x^2 - 4 \le 0$, soit $(x-2)(x+2) \le 0$, ce qui impose $-2 \le x \le 2$ : ainsi $x \in B$ et $A \subset B$. Réciproquement, si $-2 \le x \le 2$, alors $x^2 \le 4$, donc $x \in A$ : $B \subset A$.

**Étape 3 — Conclure.**
Les deux inclusions donnent $A = B$.

> **Conclusion.** La bonne réponse est la proposition C : « $A = B$ ».`,
    r`**Étape 1 — Traduire la condition.**
$A \subset E$ est automatiquement vérifiée par toute partie $A$ de $E$. La condition $1 \notin A$ signifie que $A$ est une partie de $E \setminus \{1\} = \{2\,;\,3\,;\,4\,;\,5\,;\,6\}$.

**Étape 2 — Compter.**
L'ensemble $\{2\,;\,3\,;\,4\,;\,5\,;\,6\}$ possède $5$ éléments, donc il admet
$$2^5 = 32$$
parties.

**Étape 3 — Vérifier.**
Sur les $2^6 = 64$ parties de $E$, la moitié contiennent $1$ et la moitié ne le contiennent pas : $64 / 2 = 32$. On retrouve le même résultat.

> **Conclusion.** Il y a $\boxed{32}$ parties $A$ de $E$ qui vérifient $A \subset E$ et $1 \notin A$.`,
    r`**Étape 1 — Utiliser la double inclusion.**
Les deux conditions $B \subset A$ et $A \subset B$ équivalent à $A = B$. Il faut donc chercher les parties $B$ de $A$ qui sont égales à $A$.

**Étape 2 — Raisonner.**
Si $B = A$, alors $B = \{1\,;\,2\,;\,3\}$. Réciproquement, $B = A$ vérifie bien $B \subset A$ et $A \subset B$. Il n'y a donc qu'une seule partie qui convient.

**Étape 3 — Éliminer les autres propositions.**
$0$ est faux car $B = A$ convient ; $2$ et $8$ sont faux car toute autre partie de $A$ est strictement plus petite que $A$ et ne peut pas contenir $A$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
  ],
  "2nde-logique-p1-s2": [
    r`**Étape 1 — Traduire les inégalités.**
L'ensemble $\{x \in \mathbb{R} \mid -1 \le x \le 3\}$ est formé des réels compris entre $-1$ et $3$, bornes incluses.

**Étape 2 — Choisir les crochets.**
Comme les inégalités sont larges ($\le$), les bornes $-1$ et $3$ appartiennent à l'ensemble : les crochets sont fermés des deux côtés. On obtient $[-1\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
A exclut les deux bornes ; C exclut $-1$ ; D exclut $3$. Aucune ne convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,3]$ ».`,
    r`**Étape 1 — Décoder l'intervalle.**
$[2\,;\,5[$ est l'ensemble des réels $x$ tels que $2 \le x < 5$. Le crochet est fermé en $2$ et ouvert en $5$.

**Étape 2 — Tester le nombre 5.**
On a bien $5 \ge 2$, mais l'inégalité $x < 5$ est stricte : $5$ n'est pas strictement inférieur à $5$. Donc $5 \notin [2\,;\,5[$.

**Étape 3 — Conclure.**
Le nombre $5$ n'appartient pas à l'intervalle.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Décoder l'intervalle.**
$]1{,}5\,;\,4]$ est l'ensemble des réels $x$ tels que $1{,}5 < x \le 4$.

**Étape 2 — Chercher le plus petit entier.**
Les entiers supérieurs à $1{,}5$ sont $2\,;\,3\,;\,4\,;\,\ldots$. Le plus petit d'entre eux est $2$. Il vérifie bien $1{,}5 < 2 \le 4$, donc $2$ appartient à l'intervalle.

**Étape 3 — Vérifier.**
L'entier précédent, $1$, ne convient pas car $1 < 1{,}5$. Le plus petit entier cherché est donc $2$.

> **Conclusion.** Le plus petit entier appartenant à l'intervalle est $\boxed{2}$.`,
    r`**Étape 1 — Décoder l'intervalle.**
$]-2\,;\,3[$ est l'ensemble des réels $x$ tels que $-2 < x < 3$.

**Étape 2 — Tester chaque nombre.**
- $-2$ : l'inégalité $-2 < -2$ est fausse, donc $-2 \notin ]-2\,;\,3[$.
- $0$ : $-2 < 0 < 3$, donc $0 \in ]-2\,;\,3[$.
- $3$ : l'inégalité $3 < 3$ est fausse, donc $3 \notin ]-2\,;\,3[$.
- $\frac{5}{2} = 2{,}5$ : $-2 < 2{,}5 < 3$, donc $\frac{5}{2} \in ]-2\,;\,3[$.

**Étape 3 — Conclure.**
Les nombres qui appartiennent à l'intervalle sont $0$ et $\frac{5}{2}$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0$ » et la proposition D : « $\frac{5}{2}$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
L'ensemble $\{x \in \mathbb{R} \mid x > 2\}$ est formé des réels strictement supérieurs à $2$, sans borne supérieure : il s'étend vers $+\infty$.

**Étape 2 — Choisir les crochets.**
Comme $x > 2$ est strict, la borne $2$ n'appartient pas à l'ensemble : crochet ouvert en $2$. Le symbole $+\infty$ ne représente aucun réel, on ne peut jamais l'atteindre : le crochet est toujours ouvert en $+\infty$. On obtient $]2\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A contient $2$ à tort ; B et D décrivent des réels inférieurs à $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Lire le crochet de gauche.**
En $-3$, le crochet est ouvert : cela signifie que $-3$ est exclu, donc $-3 < x$.

**Étape 2 — Lire le crochet de droite.**
En $2$, le crochet est fermé : cela signifie que $2$ est inclus, donc $x \le 2$.

**Étape 3 — Rassembler les deux conditions.**
L'intervalle $]-3\,;\,2]$ est donc l'ensemble des réels $x$ tels que $-3 < x \le 2$. Les propositions A, B et D échangent l'ouverture et la fermeture des bornes.

> **Conclusion.** La bonne réponse est la proposition C : « $-3 < x \le 2$ ».`,
    r`**Étape 1 — Tester chaque intervalle.**
Un réel appartient à un intervalle lorsqu'il vérifie les inégalités correspondantes.
- $[-1\,;\,1]$ : $-1 \le 0 \le 1$, donc $0 \in [-1\,;\,1]$.
- $]0\,;\,+\infty[$ : $0$ est exclu (crochet ouvert), donc $0 \notin ]0\,;\,+\infty[$.
- $]-2\,;\,0]$ : $-2 < 0 \le 0$, donc $0 \in ]-2\,;\,0]$.
- $]-\infty\,;\,-1]$ : $0 > -1$, donc $0 \notin ]-\infty\,;\,-1]$.

**Étape 2 — Conclure.**
Les intervalles qui contiennent $0$ sont $[-1\,;\,1]$ et $]-2\,;\,0]$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $[-1\,;\,1]$ » et la proposition C : « $]-2\,;\,0]$ ».`,
    r`**Étape 1 — Décoder l'intervalle.**
$[-2\,;\,3]$ est l'ensemble des réels $x$ tels que $-2 \le x \le 3$. Les bornes sont incluses.

**Étape 2 — Lister les entiers.**
Les entiers relatifs compris entre $-2$ et $3$ sont
$$-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3.$$

**Étape 3 — Compter et vérifier.**
On en compte $6$. On peut aussi calculer $3 - (-2) + 1 = 6$. Les entiers $-3$ et $4$ sont hors de l'intervalle.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs dans l'intervalle $[-2\,;\,3]$.`,
    r`**Étape 1 — Lire la borne.**
L'intervalle $]-\infty\,;\,3]$ est formé des réels inférieurs ou égaux à $3$ : le crochet est fermé en $3$, donc $3$ est inclus.

**Étape 2 — Traduire par une inégalité.**
La condition est donc $x \le 3$. Les propositions A et B décrivent des réels supérieurs à $3$ ; D exclut $3$ à tort puisque le crochet est fermé.

**Étape 3 — Conclure.**
L'intervalle $]-\infty\,;\,3]$ correspond à $x \le 3$.

> **Conclusion.** La bonne réponse est la proposition C : « $x \le 3$ ».`,
    r`**Étape 1 — Décoder l'intervalle.**
$]-4\,;\,2[$ est l'ensemble des réels $x$ tels que $-4 < x < 2$. Les deux bornes sont exclues.

**Étape 2 — Chercher le plus grand entier.**
Les entiers qui vérifient $-4 < x < 2$ sont $-3\,;\,-2\,;\,-1\,;\,0\,;\,1$. Le plus grand d'entre eux est $1$.

**Étape 3 — Vérifier.**
L'entier $2$ est exclu car l'inégalité $x < 2$ est stricte. Le plus grand entier cherché est donc bien $1$.

> **Conclusion.** Le plus grand entier relatif appartenant à l'intervalle est $\boxed{1}$.`,
    r`**Étape 1 — Traduire chaque intervalle en inégalités.**
$[-2\,;\,4]$ : $-2 \le x \le 4$. Et $]1\,;\,6]$ : $1 < x \le 6$.

**Étape 2 — Prendre la condition la plus restrictive.**
Pour appartenir aux deux intervalles, $x$ doit vérifier à la fois $x \ge -2$ et $x > 1$ : la condition la plus forte est $x > 1$. De même, $x \le 4$ et $x \le 6$ donnent $x \le 4$.

**Étape 3 — Écrire l'intersection.**
L'ensemble cherché est donc $\{x \in \mathbb{R} \mid 1 < x \le 4\} = ]1\,;\,4]$. La borne $1$ est exclue (ouverte dans le second intervalle) et $4$ est incluse (fermée dans le premier).

> **Conclusion.** La bonne réponse est la proposition A : « $]1\,;\,4]$ ».`,
    r`**Étape 1 — Traduire les conditions.**
Appartenir à $[0\,;\,5[$ signifie $0 \le x < 5$. Appartenir à $]2\,;\,+\infty[$ signifie $x > 2$. Il faut donc $2 < x < 5$.

**Étape 2 — Tester chaque nombre.**
- $1$ : $1 \le 2$, donc $1 \notin ]2\,;\,+\infty[$.
- $2{,}5$ : $2 < 2{,}5 < 5$, donc $2{,}5$ convient.
- $4$ : $2 < 4 < 5$, donc $4$ convient.
- $5$ : $5$ est exclu de $[0\,;\,5[$ (crochet ouvert), donc $5$ ne convient pas.

**Étape 3 — Conclure.**
Les réels qui conviennent sont $2{,}5$ et $4$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $2{,}5$ » et la proposition C : « $4$ ».`,
    r`**Étape 1 — Encadrer les bornes.**
On a $-\frac{7}{2} = -3{,}5$ et $\frac{11}{3} = 3{,}666\ldots$. L'intervalle est donc $]-3{,}5\,;\,3{,}666\ldots]$.

**Étape 2 — Lister les entiers.**
Les entiers strictement supérieurs à $-3{,}5$ et inférieurs ou égaux à $3{,}666\ldots$ sont
$$-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3.$$

**Étape 3 — Compter et vérifier.**
On en compte $7$. Les entiers $-4$ et $4$ sont en dehors de l'intervalle : $-4 < -3{,}5$ et $4 > 3{,}666\ldots$.

> **Conclusion.** Il y a $\boxed{7}$ entiers relatifs dans l'intervalle $]-\frac{7}{2}\,;\,\frac{11}{3}]$.`,
    r`**Étape 1 — Traduire les intervalles.**
$]-\infty\,;\,2]$ est l'ensemble des réels $x \le 2$ et $[3\,;\,+\infty[$ est l'ensemble des réels $x \ge 3$.

**Étape 2 — Prendre la réunion.**
La réunion est l'ensemble des réels qui vérifient $x \le 2$ ou $x \ge 3$. Il manque les réels strictement compris entre $2$ et $3$ : par exemple $2{,}5$ n'appartient à aucun des deux intervalles. La réunion n'est donc pas $\mathbb{R}$ et ne peut pas s'écrire comme un intervalle unique.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $2{,}5$ manque ; B est fausse car $2{,}5 \in [2\,;\,3]$ n'appartient pas à la réunion ; D est fausse car la réunion n'est pas vide.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,2] \cup [3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Encadrer $2x$.**
On part de $-1 < x < 4$. En multipliant par $2 > 0$, l'ordre est conservé :
$$-2 < 2x < 8.$$

**Étape 2 — Retrancher 1.**
En retranchant $1$ à chaque membre, l'ordre est encore conservé :
$$-3 < 2x - 1 < 7.$$

**Étape 3 — Conclure.**
Le réel $2x-1$ décrit donc l'intervalle ouvert $]-3\,;\,7[$. Les bornes $-3$ et $7$ ne sont pas atteintes car les inégalités de départ sont strictes.

> **Conclusion.** La bonne réponse est la proposition A : « $]-3\,;\,7[$ ».`,
    r`**Étape 1 — Isoler $2x+1$.**
On a $1 \le \frac{2x+1}{3} < 5$. En multipliant par $3 > 0$, l'ordre est conservé :
$$3 \le 2x+1 < 15.$$

**Étape 2 — Isoler $2x$ puis $x$.**
En retranchant $1$ : $2 \le 2x < 14$. En divisant par $2 > 0$ :
$$1 \le x < 7.$$

**Étape 3 — Écrire l'intervalle.**
L'ensemble des réels $x$ tels que $1 \le x < 7$ est $[1\,;\,7[$. La borne $1$ est incluse et $7$ est exclue.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,7[$ ».`,
    r`**Étape 1 — Tester chaque affirmation.**
- A : $0 \in ]-\infty\,;\,0]$ car $0 \le 0$ (crochet fermé) : vraie.
- B : $0 \in ]0\,;\,+\infty[$ est faux car $0$ est exclu (crochet ouvert en $0$).
- C : $\sqrt{2} \approx 1{,}414$, donc $1 \le \sqrt{2} \le 2$ : $\sqrt{2} \in [1\,;\,2]$ : vraie.
- D : $\frac{1}{3} \approx 0{,}333$, donc $0 < \frac{1}{3} < \frac{1}{2}$ : $\frac{1}{3} \in ]0\,;\,\frac{1}{2}[$ : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0 \in ]-\infty\,;\,0]$ », la proposition C : « $\sqrt{2} \in [1\,;\,2]$ » et la proposition D : « $\frac{1}{3} \in ]0\,;\,\frac{1}{2}[$ ».`,
    r`**Étape 1 — Encadrer les bornes.**
On a $-\frac{17}{4} = -4{,}25$ et $\frac{13}{3} = 4{,}333\ldots$. La condition est donc $-4{,}25 < n < 4{,}333\ldots$.

**Étape 2 — Lister les entiers.**
Les entiers qui vérifient cet encadrement sont
$$-4\,;\,-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3\,;\,4.$$

**Étape 3 — Compter et vérifier.**
On en compte $9$. Les entiers $-5$ et $5$ ne conviennent pas : $-5 < -4{,}25$ et $5 > 4{,}333\ldots$.

> **Conclusion.** Il y a $\boxed{9}$ entiers relatifs $n$ qui vérifient l'encadrement.`,
    r`**Étape 1 — Traduire la première condition.**
$x < 2$ correspond à l'intervalle $]-\infty\,;\,2[$ : la borne $2$ est exclue car l'inégalité est stricte.

**Étape 2 — Traduire la seconde condition.**
$x \ge 5$ correspond à l'intervalle $[5\,;\,+\infty[$ : la borne $5$ est incluse car l'inégalité est large.

**Étape 3 — Prendre la réunion.**
Le « ou » correspond à la réunion des deux intervalles :
$$A = ]-\infty\,;\,2[ \cup [5\,;\,+\infty[.$$
Les propositions B et D décrivent l'intervalle complémentaire ou tout $\mathbb{R}$ ; C échange les crochets en $2$ et $5$.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,2[ \cup [5\,;\,+\infty[$ ».`,
    r`**Étape 1 — Étudier le cas où $m$ est entier.**
Si $m$ est un entier, les entiers strictement compris entre $m$ et $m+2$ se réduisent à $m+1$ : il y en a exactement $1$. Les entiers $m$ et $m+2$ sont exclus car les crochets sont ouverts.

**Étape 2 — Étudier le cas où $m$ n'est pas entier.**
Si $m$ n'est pas entier, écrivons $m = k + r$ avec $k$ entier et $0 < r < 1$. Alors $m+2 = k+2+r$, et les entiers compris entre $m$ et $m+2$ sont $k+1$ et $k+2$ : il y en a $2$, donc ce cas ne convient pas.

**Étape 3 — Compter les valeurs de $m$.**
Les valeurs entières de $m$ comprises entre $-3$ et $3$ sont $-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3$, soit $7$ valeurs. Pour chacune, l'intervalle contient exactement un entier.

> **Conclusion.** Il y a $\boxed{7}$ valeurs entières de $m$ qui conviennent.`,
  ],
  "2nde-logique-p1-s3": [
    r`**Étape 1 — Appliquer la définition.**
$A \times B = \{(a\,;\,b) \mid a \in A,\ b \in B\}$ : on forme tous les couples dont la première coordonnée est dans $A$ et la seconde dans $B$.

**Étape 2 — Lister les couples.**
Avec $a = 1$ : $(1\,;\,3)$ et $(1\,;\,4)$. Avec $a = 2$ : $(2\,;\,3)$ et $(2\,;\,4)$. Donc
$$A \times B = \{(1\,;\,3)\,;\,(1\,;\,4)\,;\,(2\,;\,3)\,;\,(2\,;\,4)\}.$$

**Étape 3 — Éliminer les autres propositions.**
A est la réunion $A \cup B$ ; C est $B \times A$ (l'ordre des coordonnées est inversé) ; D ne contient que deux couples au lieu de quatre.

> **Conclusion.** La bonne réponse est la proposition B : « $\{(1\,;\,3)\,;\,(1\,;\,4)\,;\,(2\,;\,3)\,;\,(2\,;\,4)\}$ ».`,
    r`**Étape 1 — Identifier les deux ensembles.**
On considère $A = \{1\,;\,2\}$ et $B = \{5\,;\,6\}$. Un couple $(a\,;\,b)$ appartient à $A \times B$ si $a \in A$ et $b \in B$.

**Étape 2 — Vérifier les coordonnées.**
Pour le couple $(2\,;\,5)$ : la première coordonnée $2$ appartient bien à $A = \{1\,;\,2\}$, et la seconde $5$ appartient bien à $B = \{5\,;\,6\}$. Les deux conditions sont réunies.

**Étape 3 — Conclure.**
Le couple $(2\,;\,5)$ appartient à $\{1\,;\,2\} \times \{5\,;\,6\}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Compter les choix.**
$A = \{1\,;\,2\,;\,3\}$ possède $3$ éléments et $B = \{4\,;\,5\}$ en possède $2$. Un couple de $A \times B$ est formé d'un élément de $A$ puis d'un élément de $B$.

**Étape 2 — Multiplier les possibilités.**
Il y a $3$ choix pour la première coordonnée et, pour chacun, $2$ choix pour la seconde :
$$3 \times 2 = 6.$$

**Étape 3 — Vérifier en listant.**
Les couples sont $(1\,;\,4)$, $(1\,;\,5)$, $(2\,;\,4)$, $(2\,;\,5)$, $(3\,;\,4)$ et $(3\,;\,5)$ : on en compte bien $6$.

> **Conclusion.** L'ensemble $A \times B$ possède $\boxed{6}$ éléments.`,
    r`**Étape 1 — Rappeler la condition d'appartenance.**
$(a\,;\,b) \in A \times B$ signifie $a \in A$ et $b \in B$, avec $A = \{0\,;\,1\}$ et $B = \{2\,;\,3\}$.

**Étape 2 — Tester chaque couple.**
- $(0\,;\,2)$ : $0 \in A$ et $2 \in B$, donc le couple appartient à $A \times B$.
- $(2\,;\,0)$ : $2 \notin A$, donc le couple n'appartient pas à $A \times B$ (c'est un élément de $B \times A$).
- $(1\,;\,3)$ : $1 \in A$ et $3 \in B$, donc le couple appartient à $A \times B$.
- $(1\,;\,1)$ : $1 \notin B$, donc le couple n'appartient pas à $A \times B$.

**Étape 3 — Conclure.**
Les couples qui appartiennent à $A \times B$ sont $(0\,;\,2)$ et $(1\,;\,3)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(0\,;\,2)$ » et la proposition C : « $(1\,;\,3)$ ».`,
    r`**Étape 1 — Rappeler la définition de $\mathbb{R}^2$.**
Le plan repéré est identifié à l'ensemble des couples de réels :
$$\mathbb{R}^2 = \mathbb{R} \times \mathbb{R} = \{(x\,;\,y) \mid x \in \mathbb{R},\ y \in \mathbb{R}\}.$$

**Étape 2 — Examiner chaque proposition.**
- A : $\mathbb{R} \times \mathbb{R}$ est bien $\mathbb{R}^2$.
- B : c'est la définition en compréhension de $\mathbb{R}^2$.
- C : $\{(x\,;\,x) \mid x \in \mathbb{R}\}$ ne contient que les couples dont les deux coordonnées sont égales, comme $(1\,;\,1)$ ou $(-2\,;\,-2)$. Le point $(1\,;\,2)$ n'y est pas, donc cet ensemble est strictement plus petit que $\mathbb{R}^2$.
- D : l'ensemble des points du plan repéré est précisément $\mathbb{R}^2$.

**Étape 3 — Conclure.**
Le seul ensemble qui n'est pas égal à $\mathbb{R}^2$ est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\{(x\,;\,x) \mid x \in \mathbb{R}\}$ ».`,
    r`**Étape 1 — Déterminer $A \times B$.**
$A \times B = \{(1\,;\,3)\,;\,(1\,;\,4)\,;\,(2\,;\,3)\,;\,(2\,;\,4)\}$ : il contient $2 \times 2 = 4$ couples, donc D est fausse.

**Étape 2 — Examiner les autres propositions.**
- A : $B \times A = \{(3\,;\,1)\,;\,(3\,;\,2)\,;\,(4\,;\,1)\,;\,(4\,;\,2)\}$, qui est différent de $A \times B$ : A est fausse.
- B : $(3\,;\,1)$ a pour première coordonnée $3 \notin A$, donc $(3\,;\,1) \notin A \times B$ : B est fausse.
- C : $1 \in A$ et $3 \in B$, donc $(1\,;\,3) \in A \times B$ : C est vraie.

**Étape 3 — Conclure.**
La seule affirmation vraie est C.

> **Conclusion.** La bonne réponse est la proposition C : « $(1\,;\,3) \in A \times B$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : $1 \in \{1\,;\,2\}$ et $2 \in \{1\,;\,2\}$, donc $(1\,;\,2)$ appartient au produit : vraie.
- B : deux couples sont égaux si et seulement si leurs premières coordonnées sont égales et leurs secondes coordonnées sont égales. Ici $1 \neq 2$, donc $(1\,;\,2) \neq (2\,;\,1)$ : fausse.
- C : les couples de $\{1\,;\,2\} \times \{3\}$ sont obtenus avec $a = 1$ ou $a = 2$ et $b = 3$ : c'est exactement $\{(1\,;\,3)\,;\,(2\,;\,3)\}$ : vraie.
- D : il n'existe aucun couple $(a\,;\,b)$ avec $a \in \varnothing$ et $b \in \{1\}$, donc $\varnothing \times \{1\} = \varnothing$ : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1\,;\,2) \in \{1\,;\,2\} \times \{1\,;\,2\}$ », la proposition C : « $\{1\,;\,2\} \times \{3\} = \{(1\,;\,3)\,;\,(2\,;\,3)\}$ » et la proposition D : « $\varnothing \times \{1\} = \varnothing$ ».`,
    r`**Étape 1 — Compter les choix.**
Un élément de $A \times B$ est un couple $(a\,;\,b)$ avec $a \in A$ et $b \in B$. Il y a $4$ choix pour $a$ et $5$ choix pour $b$.

**Étape 2 — Multiplier.**
Par le principe multiplicatif, le nombre de couples est
$$4 \times 5 = 20.$$

**Étape 3 — Vérifier.**
Pour chacun des $4$ éléments de $A$, on forme $5$ couples en faisant varier $b$ dans $B$ : $4$ paquets de $5$, soit $20$ couples. Le résultat est cohérent.

> **Conclusion.** L'ensemble $A \times B$ possède $\boxed{20}$ éléments.`,
    r`**Étape 1 — Comprendre la condition.**
Un couple $(x\,;\,x)$ appartient à $A \times A$ si et seulement si $x \in A$ (les deux coordonnées sont alors dans $A$).

**Étape 2 — Lister les couples.**
Avec $A = \{1\,;\,2\,;\,3\}$, les couples de la forme $(x\,;\,x)$ sont
$$(1\,;\,1),\quad (2\,;\,2),\quad (3\,;\,3).$$
Il y en a donc $3$.

**Étape 3 — Éliminer les autres propositions.**
$A \times A$ contient $3 \times 3 = 9$ couples au total, dont $6$ ont des coordonnées différentes ; seuls les $3$ couples « diagonaux » ont leurs deux coordonnées égales.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Traduire la condition.**
Un couple $(a\,;\,b)$ de $A \times B$ vérifie $a = b$ si et seulement si $a$ appartient à la fois à $A$ et à $B$, c'est-à-dire $a \in A \cap B$.

**Étape 2 — Calculer l'intersection.**
$A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{1\,;\,2\}$, donc $A \cap B = \{1\,;\,2\}$.

**Étape 3 — Lister les couples.**
Pour $a = b = 1$, on obtient $(1\,;\,1)$ ; pour $a = b = 2$, on obtient $(2\,;\,2)$. Il y a donc $2$ couples qui conviennent.

> **Conclusion.** Il y a $\boxed{2}$ couples $(a\,;\,b)$ de $A \times B$ qui vérifient $a = b$.`,
    r`**Étape 1 — Rappeler la définition.**
$A \times B = \{(a\,;\,b) \mid a \in A,\ b \in B\}$ : la première coordonnée vient de $A$, la seconde de $B$.

**Étape 2 — Traduire l'appartenance.**
$(x\,;\,y) \in A \times B$ équivaut donc à $x \in A$ et $y \in B$. Les propositions A, C et D inversent les rôles ou remplacent « et » par « ou ».

**Étape 3 — Vérifier sur un exemple.**
Avec $A = \{0\,;\,1\}$ et $B = \{2\,;\,3\}$, le couple $(0\,;\,2)$ vérifie bien $x = 0 \in A$ et $y = 2 \in B$, et il appartient à $A \times B$.

> **Conclusion.** La bonne réponse est la proposition B : « $x \in A$ et $y \in B$ ».`,
    r`**Étape 1 — Traduire l'appartenance au produit.**
$(x\,;\,y) \in [0\,;\,2] \times ]1\,;\,3[$ signifie $0 \le x \le 2$ et $1 < y < 3$.

**Étape 2 — Tester chaque couple.**
- $(0\,;\,1)$ : $y = 1$ ne vérifie pas $1 < y$, donc ce couple n'appartient pas à l'ensemble.
- $(2\,;\,2)$ : $0 \le 2 \le 2$ et $1 < 2 < 3$, donc ce couple appartient à l'ensemble.
- $(1\,;\,3)$ : $y = 3$ ne vérifie pas $y < 3$, donc ce couple n'appartient pas à l'ensemble.
- $(0{,}5\,;\,1{,}5)$ : $0 \le 0{,}5 \le 2$ et $1 < 1{,}5 < 3$, donc ce couple appartient à l'ensemble.

**Étape 3 — Conclure.**
Les couples qui conviennent sont $(2\,;\,2)$ et $(0{,}5\,;\,1{,}5)$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(2\,;\,2)$ » et la proposition D : « $(0{,}5\,;\,1{,}5)$ ».`,
    r`**Étape 1 — Décrire $A$ en extension.**
Les entiers naturels inférieurs ou égaux à $3$ sont $0\,;\,1\,;\,2\,;\,3$ :
$$A = \{0\,;\,1\,;\,2\,;\,3\},$$
donc $A$ possède $4$ éléments.

**Étape 2 — Décrire $B$ en extension.**
Les entiers relatifs compris entre $-1$ et $1$ sont $-1\,;\,0\,;\,1$ :
$$B = \{-1\,;\,0\,;\,1\},$$
donc $B$ possède $3$ éléments.

**Étape 3 — Calculer le cardinal du produit.**
Le nombre de couples de $A \times B$ est le produit des cardinaux :
$$4 \times 3 = 12.$$

> **Conclusion.** L'ensemble $A \times B$ possède $\boxed{12}$ éléments.`,
    r`**Étape 1 — Lister les éléments du produit.**
$\{1\,;\,2\} \times \{3\} = \{(1\,;\,3)\,;\,(2\,;\,3)\}$ : il y a $2 \times 1 = 2$ couples.

**Étape 2 — Interpréter géométriquement.**
Dans le plan repéré, un couple $(x\,;\,y)$ représente le point de coordonnées $x$ et $y$. Les deux couples $(1\,;\,3)$ et $(2\,;\,3)$ représentent donc deux points distincts situés sur la droite horizontale d'ordonnée $3$.

**Étape 3 — Éliminer les autres propositions.**
Ce n'est ni un segment (qui contient une infinité de points), ni un seul point, ni trois points : c'est bien un ensemble de deux points.

> **Conclusion.** La bonne réponse est la proposition A : « deux points ».`,
    r`**Étape 1 — Lister les couples de $A \times A$.**
$A = \{1\,;\,2\,;\,3\}$ possède $3 \times 3 = 9$ couples. On cherche ceux dont la première coordonnée est strictement inférieure à la seconde.

**Étape 2 — Compter par première coordonnée.**
- Si $a = 1$ : $b$ peut valoir $2$ ou $3$, soit $2$ couples : $(1\,;\,2)$ et $(1\,;\,3)$.
- Si $a = 2$ : $b$ peut valoir $3$, soit $1$ couple : $(2\,;\,3)$.
- Si $a = 3$ : aucun $b \in A$ n'est strictement supérieur à $3$.

**Étape 3 — Additionner.**
$$2 + 1 = 3.$$
Les couples cherchés sont $(1\,;\,2)$, $(1\,;\,3)$ et $(2\,;\,3)$.

> **Conclusion.** Il y a $\boxed{3}$ couples $(a\,;\,b)$ de $A \times A$ qui vérifient $a < b$.`,
    r`**Étape 1 — Montrer que $A = B$ convient.**
Si $A = B$, alors $A \times B = A \times A$ et $B \times A = A \times A$, donc $A \times B = B \times A$.

**Étape 2 — Montrer que c'est la seule possibilité.**
Supposons $A \times B = B \times A$, avec $A$ et $B$ non vides. Soit $a \in A$ et $b \in B$. Alors $(a\,;\,b) \in A \times B = B \times A$, donc $a \in B$ et $b \in A$. Ainsi $A \subset B$ et $B \subset A$, d'où $A = B$ par double inclusion.

**Étape 3 — Éliminer les autres propositions.**
Si $A \subset B$ sans égalité, par exemple $A = \{1\}$ et $B = \{1\,;\,2\}$, alors $(1\,;\,2) \in A \times B$ mais $(1\,;\,2) \notin B \times A$ : l'égalité est fausse. De même pour $B \subset A$ ou $A \cap B = \varnothing$.

> **Conclusion.** La bonne réponse est la proposition A : « $A = B$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ est la définition du plan repéré : vraie.
- B : $2 \in \mathbb{R}$ et $-3 \in \mathbb{R}$, donc $(2\,;\,-3) \in \mathbb{R}^2$ : vraie.
- C : les éléments de $\mathbb{R}$ sont des nombres, tandis que ceux de $\mathbb{R}^2$ sont des couples. Un nombre n'est pas un couple : $\mathbb{R} \not\subset \mathbb{R}^2$, donc C est fausse.
- D : $0 \in \mathbb{N}$, donc $(0\,;\,0) \in \mathbb{N} \times \mathbb{N} = \mathbb{N}^2$ : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ », la proposition B : « $(2\,;\,-3) \in \mathbb{R}^2$ » et la proposition D : « $(0\,;\,0) \in \mathbb{N}^2$ ».`,
    r`**Étape 1 — Fixer la première coordonnée.**
On cherche les couples $(a\,;\,b)$ de $A \times A$ avec $a + b = 5$, c'est-à-dire $b = 5 - a$, où $a$ et $b$ doivent appartenir à $A = \{1\,;\,2\,;\,3\,;\,4\}$.

**Étape 2 — Tester chaque valeur de $a$.**
- $a = 1$ donne $b = 4 \in A$ : $(1\,;\,4)$ convient.
- $a = 2$ donne $b = 3 \in A$ : $(2\,;\,3)$ convient.
- $a = 3$ donne $b = 2 \in A$ : $(3\,;\,2)$ convient.
- $a = 4$ donne $b = 1 \in A$ : $(4\,;\,1)$ convient.

**Étape 3 — Compter.**
Il y a donc $4$ couples solutions. Attention, $(1\,;\,4)$ et $(4\,;\,1)$ sont deux couples différents.

> **Conclusion.** Il y a $\boxed{4}$ couples $(a\,;\,b)$ de $A \times A$ qui vérifient $a + b = 5$.`,
    r`**Étape 1 — Revenir à la définition.**
$A \times \varnothing = \{(a\,;\,b) \mid a \in A,\ b \in \varnothing\}$. Un tel couple devrait avoir une seconde coordonnée $b$ appartenant à $\varnothing$.

**Étape 2 — Utiliser le fait que $\varnothing$ n'a aucun élément.**
Aucun réel $b$ ne vérifie $b \in \varnothing$. Il n'existe donc aucun couple $(a\,;\,b)$ avec $a \in A$ et $b \in \varnothing$ : l'ensemble $A \times \varnothing$ ne contient aucun élément.

**Étape 3 — Éliminer les autres propositions.**
B contient les éléments de $A$, qui ne sont pas des couples ; C contient un couple formé avec $\varnothing$, or $\varnothing \notin \varnothing$ ; D n'est pas un ensemble de couples. Seul $\varnothing$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\varnothing$ ».`,
    r`**Étape 1 — Compter tous les couples de $A \times A$.**
$A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ possède $6$ éléments, donc
$$A \times A \text{ contient } 6 \times 6 = 36 \text{ couples}.$$

**Étape 2 — Retirer les couples où $a = b$.**
Les couples de $A \times A$ qui ne vérifient pas $a \neq b$ sont ceux de la forme $(a\,;\,a)$ avec $a \in A$ : il y en a $6$, à savoir $(1\,;\,1)$, $(2\,;\,2)$, $\ldots$, $(6\,;\,6)$.

**Étape 3 — Calculer.**
$$36 - 6 = 30.$$
On peut aussi raisonner directement : $6$ choix pour $a$, puis $5$ choix pour $b$ différent de $a$, soit $6 \times 5 = 30$.

> **Conclusion.** Il y a $\boxed{30}$ couples $(a\,;\,b)$ de $A \times A$ qui vérifient $a \neq b$.`,
  ],
  "2nde-logique-p2-s0": [
    r`**Étape 1 — Appliquer la définition de l'intersection.**
L'intersection $A \cap B$ est formée des éléments qui appartiennent à la fois à $A$ et à $B$. Ici $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$. Les éléments communs sont $3$ et $4$, donc
$$A \cap B = \{3\,;\,4\}.$$

**Étape 2 — Éliminer les autres propositions.**
- A est faux : $1 \in A$ mais $1 \notin B$, donc $A$ n'est pas contenu dans $B$.
- B est faux : $1$ et $2$ ne sont pas dans $B$, donc $A \cap B \neq \{1\,;\,2\}$.
- D est faux : $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, qui est strictement plus petit que $E$ (il manque $7$ et $8$).

**Étape 3 — Vérifier.**
$3$ et $4$ appartiennent bien aux deux ensembles, et aucun autre élément n'est commun. La proposition C est donc la seule vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $A \cap B = \{3\,;\,4\}$ ».`,
    r`**Étape 1 — Revenir à la définition de la différence.**
L'ensemble $A \setminus B$ est formé des éléments qui appartiennent à $A$ et qui n'appartiennent pas à $B$. On garde donc les éléments de $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ en retirant ceux qui sont aussi dans $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$.

**Étape 2 — Calculer l'ensemble.**
Les éléments $3$, $4$ et $5$ sont dans $B$ : on les élimine. Les éléments $1$ et $2$ ne sont pas dans $B$ : on les conserve. Ainsi
$$A \setminus B = \{1\,;\,2\}.$$

**Étape 3 — Vérifier avec le complémentaire.**
Dans $E$, on a $\overline{B} = \{1\,;\,2\,;\,8\,;\,9\,;\,10\}$, donc $A \cap \overline{B} = \{1\,;\,2\}$, ce qui confirme que $A \setminus B = A \cap \overline{B}$. L'ensemble obtenu contient $2$ éléments.

> **Conclusion.** L'ensemble $A \setminus B$ contient $\boxed{2}$ éléments.`,
    r`**Étape 1 — Appliquer la définition du complémentaire.**
Le complémentaire $\overline{A}$ est l'ensemble des éléments de $E$ qui n'appartiennent pas à $A$. Ici $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$ et $A = \{3\,;\,6\,;\,9\,;\,12\}$.

**Étape 2 — Lister les éléments restants.**
On parcourt les entiers de $1$ à $12$ en écartant $3$, $6$, $9$ et $12$ :
$$\overline{A} = \{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\,;\,11\}.$$

**Étape 3 — Contrôler le nombre d'éléments.**
$A$ contient $4$ éléments et $E$ en contient $12$, donc $\overline{A}$ doit en contenir $12 - 4 = 8$. La liste obtenue comporte bien $8$ éléments : $1, 2, 4, 5, 7, 8, 10, 11$.

**Étape 4 — Éliminer les autres propositions.**
A est l'ensemble $A$ lui-même ; C oublie l'élément $11$ ; D contient $12$, qui appartient pourtant à $A$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\,;\,11\}$ ».`,
    r`**Étape 1 — Citer l'équivalence du cours.**
Pour deux parties $A$ et $B$ de $E$, le cours donne l'équivalence
$$A \subset B \iff A \cup B = B \iff A \cap B = A \iff \overline{B} \subset \overline{A}.$$
L'hypothèse $A \subset B$ entraîne donc directement $A \cup B = B$.

**Étape 2 — Le vérifier par double inclusion.**
On sait déjà que $B \subset A \cup B$. Réciproquement, si $x \in A \cup B$, alors $x \in A$ ou $x \in B$. Dans le premier cas, comme $A \subset B$, on a encore $x \in B$. Dans tous les cas $x \in B$, d'où $A \cup B \subset B$. Par double inclusion, $A \cup B = B$.

**Étape 3 — Conclure.**
L'égalité est vraie pour toutes parties $A$ et $B$ telles que $A \subset B$ : l'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer l'ensemble $A$.**
Les multiples de $4$ dans $E = \{1\,;\,2\,;\,\ldots\,;\,15\}$ sont $4$, $8$ et $12$ : en effet $16 > 15$. Donc
$$A = \{4\,;\,8\,;\,12\},$$
qui contient $3$ éléments.

**Étape 2 — Calculer le cardinal du complémentaire.**
Le complémentaire $\overline{A}$ est formé de tous les éléments de $E$ qui ne sont pas dans $A$. Comme $E$ contient $15$ éléments et que $A$ en contient $3$, on obtient
$$\lvert \overline{A} \rvert = 15 - 3 = 12.$$

**Étape 3 — Vérification.**
En listant, $\overline{A} = \{1\,;\,2\,;\,3\,;\,5\,;\,6\,;\,7\,;\,9\,;\,10\,;\,11\,;\,13\,;\,14\,;\,15\}$, qui compte bien $12$ éléments.

> **Conclusion.** L'ensemble $\overline{A}$ contient $\boxed{12}$ éléments.`,
    r`**Étape 1 — Décrire les ensembles $A$ et $B$.**
Les nombres pairs de $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$ sont $2, 4, 6, 8, 10$, donc $A = \{2\,;\,4\,;\,6\,;\,8\,;\,10\}$. Les multiples de $3$ de $E$ sont $3, 6, 9$, donc $B = \{3\,;\,6\,;\,9\}$.

**Étape 2 — Retirer de $A$ les éléments de $B$.**
L'ensemble $A \setminus B$ est formé des éléments de $A$ qui ne sont pas dans $B$. Le seul élément commun aux deux ensembles est $6$. En retirant $6$ de $A$, on obtient
$$A \setminus B = \{2\,;\,4\,;\,8\,;\,10\}.$$

**Étape 3 — Analyser les distracteurs.**
- A donne $\{6\}$, qui est l'intersection $A \cap B$ et non la différence.
- B est l'ensemble $A$ entier : on a oublié d'en retirer $6$.
- C donne $\{3\,;\,9\}$, qui est $B \setminus A$ et non $A \setminus B$.

> **Conclusion.** La bonne réponse est la proposition D : « $\{2\,;\,4\,;\,8\,;\,10\}$ ».`,
    r`**Étape 1 — Calculer l'intersection et la réunion.**
Les éléments communs à $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$ sont $4$, $5$ et $6$, donc $A \cap B = \{4\,;\,5\,;\,6\}$ : la proposition A est vraie. La réunion rassemble tous les éléments des deux ensembles, soit $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$ : la proposition C est vraie.

**Étape 2 — Étudier les inclusions.**
L'élément $1$ appartient à $A$ mais pas à $B$, donc $A \subset B$ est faux : la proposition B est fausse. D'après l'équivalence $A \subset B \iff \overline{B} \subset \overline{A}$, comme $A \subset B$ est faux, $\overline{B} \subset \overline{A}$ est faux. On peut aussi calculer $\overline{A} = \{7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\}$ et $\overline{B} = \{1\,;\,2\,;\,3\,;\,9\,;\,10\,;\,11\,;\,12\}$ : $1 \in \overline{B}$ mais $1 \notin \overline{A}$.

**Étape 3 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap B = \{4\,;\,5\,;\,6\}$ » et la proposition C : « $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$ ».`,
    r`**Étape 1 — Calculer la différence $A \setminus B$.**
Par définition, $A \setminus B$ contient les éléments de $A$ qui n'appartiennent pas à $B$. Ici $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B = \{2\,;\,3\,;\,4\}$. Les éléments $2$, $3$ et $4$ sont dans $B$ ; il reste $1$ et $5$. Donc
$$A \setminus B = \{1\,;\,5\}.$$

**Étape 2 — Comparer avec $A$.**
L'ensemble $\{1\,;\,5\}$ est strictement contenu dans $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ : il lui manque $2$, $3$ et $4$. L'égalité $A \setminus B = A$ est donc fausse.

**Étape 3 — Interpréter avec le cours.**
On sait que $A \setminus B = A \cap \overline{B}$. L'égalité $A \cap \overline{B} = A$ équivaudrait à $A \subset \overline{B}$, c'est-à-dire à $A \cap B = \varnothing$. Or ici $A \cap B = \{2\,;\,3\,;\,4\} \neq \varnothing$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Décrire les deux ensembles.**
Dans $E = \{1\,;\,2\,;\,\ldots\,;\,20\}$, les nombres pairs sont $2, 4, 6, 8, 10, 12, 14, 16, 18, 20$, donc
$$B = \{2\,;\,4\,;\,6\,;\,8\,;\,10\,;\,12\,;\,14\,;\,16\,;\,18\,;\,20\}.$$
Les multiples de $4$ sont $4, 8, 12, 16, 20$, donc $A = \{4\,;\,8\,;\,12\,;\,16\,;\,20\}$.

**Étape 2 — Former la différence $B \setminus A$.**
On garde les éléments de $B$ qui ne sont pas dans $A$. Il s'agit des nombres pairs qui ne sont pas multiples de $4$ :
$$B \setminus A = \{2\,;\,6\,;\,10\,;\,14\,;\,18\}.$$

**Étape 3 — Compter et vérifier.**
Cette liste comporte $5$ éléments. On peut contrôler le cardinal : $B$ en a $10$ et $A$ en a $5$, donc $B \setminus A$ en a $10 - 5 = 5$.

> **Conclusion.** L'ensemble $B \setminus A$ contient $\boxed{5}$ éléments.`,
    r`**Étape 1 — Revenir à la définition.**
Par définition, $A \setminus B = \{x \in E \mid x \in A \text{ et } x \notin B\}$.

**Étape 2 — Traduire l'appartenance au complémentaire.**
Pour $x \in E$, la condition $x \notin B$ signifie exactement $x \in \overline{B}$. Ainsi $x \in A \setminus B$ équivaut à $x \in A$ et $x \in \overline{B}$, c'est-à-dire à $x \in A \cap \overline{B}$. D'où
$$A \setminus B = A \cap \overline{B}.$$

**Étape 3 — Éliminer les autres propositions par un exemple.**
Prenons $E = \{1\,;\,2\,;\,3\}$, $A = \{1\,;\,2\}$ et $B = \{2\,;\,3\}$. Alors $A \setminus B = \{1\}$ et $\overline{B} = \{1\}$. On vérifie $A \cap \overline{B} = \{1\}$ (proposition A), tandis que $A \cap B = \{2\}$ (B), $\overline{A} \cap B = \{3\}$ (C) et $A \cup \overline{B} = \{1\,;\,2\}$ (D).

> **Conclusion.** La bonne réponse est la proposition A : « $A \setminus B = A \cap \overline{B}$ ».`,
    r`**Étape 1 — Rappeler les équivalences du cours.**
Pour des parties $A$ et $B$ de $E$, on sait que
$$A \subset B \iff A \cap B = A \iff A \cup B = B \iff \overline{B} \subset \overline{A}.$$
Les propositions A, B et D sont donc vraies.

**Étape 2 — Montrer que C est fausse.**
La proposition C affirme $A \subset B \iff \overline{A} \subset \overline{B}$. Or, quand $A \subset B$, le passage au complémentaire renverse l'inclusion : on a $\overline{B} \subset \overline{A}$, et non l'inverse. Un contre-exemple suffit : dans $E = \{1\,;\,2\}$, prenons $A = \{1\}$ et $B = \{1\,;\,2\}$. Alors $A \subset B$ est vrai, $\overline{A} = \{2\}$ et $\overline{B} = \varnothing$. Comme $2 \in \overline{A}$ et $2 \notin \overline{B}$, l'inclusion $\overline{A} \subset \overline{B}$ est fausse.

**Étape 3 — Vérifier que D est vraie.**
Si $x \in \overline{B}$, alors $x \notin B$ ; comme $A \subset B$, on ne peut pas avoir $x \in A$, donc $x \in \overline{A}$. Ainsi $\overline{B} \subset \overline{A}$.

> **Conclusion.** La proposition fausse est la proposition C : « $A \subset B \iff \overline{A} \subset \overline{B}$ ».`,
    r`**Étape 1 — Traduire la question.**
L'ensemble des étudiants ayant validé maths sans valider physique est la différence $A \setminus B = A \cap \overline{B}$ : on garde les éléments de $A$ et on retire ceux qui sont aussi dans $B$.

**Étape 2 — Calculer $A \setminus B$.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$. Les éléments $4$, $5$, $6$ et $7$ appartiennent à $B$ : on les retire de $A$. Les éléments $1$, $2$ et $3$ n'appartiennent pas à $B$ : on les conserve. Donc
$$A \setminus B = \{1\,;\,2\,;\,3\}.$$

**Étape 3 — Vérifier et compter.**
L'ensemble obtenu contient $3$ éléments. On peut aussi écrire $\overline{B} = \{1\,;\,2\,;\,3\,;\,10\,;\,11\,;\,12\}$, puis $A \cap \overline{B} = \{1\,;\,2\,;\,3\}$, ce qui confirme le résultat.

> **Conclusion.** $\boxed{3}$ étudiants ont validé le module de maths sans valider celui de physique.`,
    r`**Étape 1 — Réécrire l'hypothèse.**
On sait que $A \setminus B = A \cap \overline{B}$. L'hypothèse $A \setminus B = A$ devient donc
$$A \cap \overline{B} = A.$$
Or $A \cap \overline{B}$ est toujours contenu dans $A$ ; l'égalité signifie que tout élément de $A$ appartient à $\overline{B}$, autrement dit que $A \subset \overline{B}$.

**Étape 2 — En déduire $A \cap B$.**
Soit $x \in A$. D'après ce qui précède, $x \in \overline{B}$, donc $x \notin B$. Aucun élément de $A$ n'appartient à $B$ : l'intersection $A \cap B$ ne contient aucun élément.

**Étape 3 — Vérifier sur un exemple.**
Dans $E = \{1\,;\,2\,;\,3\}$, avec $A = \{1\}$ et $B = \{2\,;\,3\}$, on a $A \setminus B = \{1\} = A$ et $A \cap B = \varnothing$. L'ensemble $A \cap B$ est bien l'ensemble vide.

> **Conclusion.** La réponse est « vide » : $A \cap B = \varnothing$.`,
    r`**Étape 1 — Décrire les ensembles $A_m$.**
Pour $m$ entier compris entre $0$ et $10$, $A_m = \{x \in E \mid 1 \le x \le m\}$. Ainsi, pour $m \ge 1$,
$$A_m = \{1\,;\,2\,;\,\ldots\,;\,m\},$$
et $A_0 = \varnothing$.

**Étape 2 — Traduire la condition $A_m \subset B$.**
On a $B = \{1\,;\,2\,;\,3\,;\,4\}$. L'inclusion $A_m \subset B$ signifie que chaque élément de $A_m$ est dans $B$. Pour $m = 0$, c'est vrai car $\varnothing \subset B$. Pour $m \ge 1$, cela impose que tous les entiers de $1$ à $m$ soient inférieurs ou égaux à $4$, donc $m \le 4$.

**Étape 3 — Vérifier le plus grand $m$.**
Pour $m = 4$, $A_4 = \{1\,;\,2\,;\,3\,;\,4\} = B$, donc $A_4 \subset B$. Pour $m = 5$, $5 \in A_5$ mais $5 \notin B$, donc $A_5 \not\subset B$. Les entiers convenables sont $0, 1, 2, 3, 4$ ; le plus grand est $4$.

> **Conclusion.** Le plus grand entier $m$ tel que $A_m \subset B$ est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la transitivité de l'inclusion.**
Si $x \in A$, alors $x \in B$ puisque $A \subset B$, puis $x \in C$ puisque $B \subset C$. Donc $A \subset C$ : la proposition A est vraie.

**Étape 2 — Appliquer les équivalences du cours.**
Puisque $A \subset C$, l'équivalence du cours $A \subset C \iff A \cup C = C \iff A \cap C = A$ donne directement $A \cup C = C$ et $A \cap C = A$. Les propositions B et C sont donc vraies.

**Étape 3 — Étudier le complémentaire et éliminer D.**
De $A \subset C$, on déduit $\overline{C} \subset \overline{A}$ (et non $\overline{A} \subset \overline{C}$). Contre-exemple pour D : dans $E = \{1\,;\,2\}$, $A = \{1\}$, $B = C = \{1\,;\,2\}$. Alors $A \subset B \subset C$, mais $\overline{A} = \{2\}$ et $\overline{C} = \varnothing$, donc $\overline{A} \not\subset \overline{C}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \subset C$ », la proposition B : « $A \cup C = C$ » et la proposition C : « $A \cap C = A$ ».`,
    r`**Étape 1 — Calculer l'intersection $A \cap B$.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{2\,;\,4\,;\,6\,;\,8\,;\,10\,;\,12\}$. Les éléments communs sont les nombres pairs de $A$, soit
$$A \cap B = \{2\,;\,4\,;\,6\}.$$

**Étape 2 — Retirer les éléments de $C$.**
On a $C = \{3\,;\,6\,;\,9\,;\,12\}$. L'ensemble $(A \cap B) \setminus C$ est formé des éléments de $A \cap B$ qui ne sont pas dans $C$. Parmi $2$, $4$ et $6$, seul $6$ appartient à $C$ ; on le retire. Il reste
$$(A \cap B) \setminus C = \{2\,;\,4\}.$$

**Étape 3 — Vérifier et conclure.**
L'ensemble obtenu comporte $2$ éléments. On peut contrôler avec le complémentaire : $\overline{C} = \{1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\,;\,10\,;\,11\}$, et $A \cap B \cap \overline{C} = \{2\,;\,4\}$.

> **Conclusion.** L'ensemble $(A \cap B) \setminus C$ contient $\boxed{2}$ éléments.`,
    r`**Étape 1 — Analyser la condition $A \subset B$.**
Ici $B$ doit être une partie de $E = \{1\,;\,2\,;\,3\,;\,4\}$ contenant $A = \{1\,;\,2\}$. Les éléments $1$ et $2$ sont donc obligatoirement dans $B$.

**Étape 2 — Faire le choix pour les autres éléments.**
Pour chacun des éléments $3$ et $4$, qui n'appartiennent pas à $A$, il y a deux possibilités : le mettre dans $B$ ou ne pas le mettre. Ces choix sont indépendants, ce qui donne $2 \times 2 = 4$ possibilités.

**Étape 3 — Lister et vérifier.**
Les quatre parties obtenues sont
$$B = \{1\,;\,2\},\quad \{1\,;\,2\,;\,3\},\quad \{1\,;\,2\,;\,4\},\quad \{1\,;\,2\,;\,3\,;\,4\}.$$
Chacune contient bien $A$, et ce sont les seules. On peut aussi vérifier l'équivalence du cours : pour chacune, $A \cup B = B$ et $A \cap B = A$.

> **Conclusion.** Il existe $\boxed{4}$ parties $B$ de $E$ telles que $A \subset B$.`,
    r`**Étape 1 — Traduire l'inclusion $A_n \subset B_n$.**
On a $A_n = \{1\,;\,2\,;\,\ldots\,;\,n\}$ et $B_n = \{n\,;\,n+1\,;\,\ldots\,;\,2n\}$. L'inclusion $A_n \subset B_n$ signifie que tout élément de $A_n$ appartient à $B_n$.

**Étape 2 — Utiliser l'élément $1$.**
Pour tout entier $n \ge 1$, on a $1 \in A_n$. Par ailleurs, tous les éléments de $B_n$ sont supérieurs ou égaux à $n$. Si $n \ge 2$, alors $1 < n$, donc $1 \notin B_n$, et l'inclusion $A_n \subset B_n$ est fausse.

**Étape 3 — Traiter le cas $n = 1$.**
Pour $n = 1$, on a $E_1 = \{1\,;\,2\}$, $A_1 = \{1\}$ et $B_1 = \{1\,;\,2\}$. On a bien $A_1 \subset B_1$. Il n'y a donc qu'un seul entier $n \ge 1$ qui convient.

> **Conclusion.** Il existe $\boxed{1}$ entier $n \ge 1$ tel que $A_n \subset B_n$, à savoir $n = 1$.`,
    r`**Étape 1 — Montrer $A \cup C \subset B \cup D$.**
Soit $x \in A \cup C$. Alors $x \in A$ ou $x \in C$. Si $x \in A$, comme $A \subset B$, on a $x \in B \subset B \cup D$. Si $x \in C$, comme $C \subset D$, on a $x \in D \subset B \cup D$. Dans les deux cas $x \in B \cup D$. La proposition A est vraie.

**Étape 2 — Montrer $A \cap C \subset B \cap D$.**
Soit $x \in A \cap C$. Alors $x \in A$ et $x \in C$. Comme $A \subset B$ et $C \subset D$, on obtient $x \in B$ et $x \in D$, donc $x \in B \cap D$. La proposition B est vraie.

**Étape 3 — Étudier les complémentaires.**
De $A \subset B$, l'équivalence du cours donne $\overline{B} \subset \overline{A}$ : la proposition C est vraie. En revanche, D n'est pas toujours vraie : dans $E = \{1\,;\,2\}$, prenons $A = \varnothing$, $B = \{1\}$, $C = D = \{1\,;\,2\}$. On a bien $A \subset B$ et $C \subset D$, mais $\overline{B} = \{2\}$ n'est pas contenu dans $\overline{C} = \varnothing$.

> **Conclusion.** Les propositions toujours vraies sont la proposition A : « $A \cup C \subset B \cup D$ », la proposition B : « $A \cap C \subset B \cap D$ » et la proposition C : « $\overline{B} \subset \overline{A}$ ».`,
    r`**Étape 1 — Déterminer la réunion $C = A \cup B$.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$. En réunissant tous les éléments, on obtient
$$C = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}.$$

**Étape 2 — Déterminer l'intersection $A \cap B$.**
Les éléments communs à $A$ et $B$ sont $4$, $5$ et $6$, donc
$$A \cap B = \{4\,;\,5\,;\,6\}.$$

**Étape 3 — Identifier les éléments à retirer.**
On cherche une partie $D \subset C$ telle que $D \subset A \cap B$. Tout élément de $C$ qui n'appartient pas à $A \cap B$ ne peut pas figurer dans $D$ : il doit donc être retiré. Or
$$C \setminus (A \cap B) = \{1\,;\,2\,;\,3\,;\,7\,;\,8\},$$
qui comporte $5$ éléments. En retirant ces $5$ éléments, on obtient $D = \{4\,;\,5\,;\,6\} = A \cap B$, qui convient. On ne peut pas retirer moins d'éléments, car chacun des $5$ éléments indiqués rendrait l'inclusion $D \subset A \cap B$ fausse.

> **Conclusion.** Le nombre minimal d'éléments à retirer est $\boxed{5}$.`,
  ],
  "2nde-logique-p2-s1": [
    r`**Étape 1 — Calculer l'intersection.**
On a $A = \{1\,;\,2\,;\,3\}$ et $B = \{2\,;\,3\,;\,4\,;\,5\}$. Les éléments communs sont $2$ et $3$, donc
$$A \cap B = \{2\,;\,3\}.$$

**Étape 2 — Prendre le complémentaire dans $E$.**
Le complémentaire de $A \cap B$ est formé des éléments de $E = \{1\,;\,2\,;\,\ldots\,;\,8\}$ qui ne sont ni $2$ ni $3$ :
$$\overline{A \cap B} = \{1\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}.$$

**Étape 3 — Contrôler avec De Morgan et éliminer les distracteurs.**
On a $\overline{A} = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$ et $\overline{B} = \{1\,;\,6\,;\,7\,;\,8\}$, donc $\overline{A} \cup \overline{B} = \{1\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$, ce qui confirme le résultat. Le distracteur A est $\overline{A} \cap \overline{B}$, le C est $A \cap B$, et le D est $E$ entier.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$ ».`,
    r`**Étape 1 — Reconnaître la loi de De Morgan.**
Pour toutes parties $A$ et $B$ de $E$,
$$\overline{A} \cap \overline{B} = \overline{A \cup B}.$$
On peut donc calculer la réunion $A \cup B$ puis son complémentaire.

**Étape 2 — Calculer $A \cup B$ puis son complémentaire.**
On a $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$, le complémentaire est
$$\overline{A \cup B} = \{7\,;\,8\,;\,9\,;\,10\}.$$

**Étape 3 — Vérification directe.**
On a $\overline{A} = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ et $\overline{B} = \{1\,;\,2\,;\,7\,;\,8\,;\,9\,;\,10\}$. Leur intersection est bien $\{7\,;\,8\,;\,9\,;\,10\}$, qui contient $4$ éléments.

> **Conclusion.** L'ensemble $\overline{A} \cap \overline{B}$ contient $\boxed{4}$ éléments.`,
    r`**Étape 1 — Énoncer la loi de De Morgan concernant une réunion.**
Pour toutes parties $A$ et $B$ d'un ensemble $E$, le complémentaire d'une réunion est l'intersection des complémentaires :
$$\overline{A \cup B} = \overline{A} \cap \overline{B}.$$

**Étape 2 — Vérifier le sens de la formule.**
Dire que $x \notin A \cup B$ équivaut à dire que $x$ n'appartient ni à $A$ ni à $B$, c'est-à-dire que $x \in \overline{A}$ et $x \in \overline{B}$. La conjonction « et » se traduit par l'intersection $\cap$.

**Étape 3 — Conclure.**
Il faut donc compléter par une intersection, et non par une réunion : l'égalité $\overline{A \cup B} = \overline{A} \cup \overline{B}$ serait fausse en général.

> **Conclusion.** La réponse est « intersection ».`,
    r`**Étape 1 — rappeler les lois de De Morgan.**
Pour toutes parties $A$ et $B$ de $E$ :
$$\overline{A \cap B} = \overline{A} \cup \overline{B} \qquad\text{et}\qquad \overline{A \cup B} = \overline{A} \cap \overline{B}.$$

**Étape 2 — Éliminer les autres propositions.**
- A est fausse : elle remplace la réunion par une intersection dans le membre de droite.
- B est fausse : le complémentaire d'une réunion est l'intersection des complémentaires.
- D est fausse : $\overline{A} \cup \overline{B} = \overline{A \cap B}$, qui n'est pas égal à $A \cap B$ en général (prendre $A = \{1\}$, $B = \{2\}$ dans $E = \{1\,;\,2\}$).

**Étape 3 — Vérifier la bonne réponse sur un exemple.**
Dans $E = \{1\,;\,2\,;\,3\}$, avec $A = \{1\}$ et $B = \{2\}$, on a $A \cap B = \varnothing$, donc $\overline{A \cap B} = E$ ; d'autre part $\overline{A} = \{2\,;\,3\}$ et $\overline{B} = \{1\,;\,3\}$, dont la réunion est $E$.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{A \cap B} = \overline{A} \cup \overline{B}$ ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
Le complémentaire d'une intersection est la réunion des complémentaires :
$$\overline{A} \cup \overline{B} = \overline{A \cap B}.$$
On calcule donc d'abord $A \cap B$. Ici $A = \{1\,;\,2\,;\,3\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$, donc $A \cap B = \{3\}$.

**Étape 2 — Prendre le complémentaire dans $E$.**
Dans $E = \{1\,;\,2\,;\,\ldots\,;\,9\}$, le complémentaire de $\{3\}$ est
$$\overline{A \cap B} = \{1\,;\,2\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}.$$

**Étape 3 — Vérifier par le calcul direct.**
$\overline{A} = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$ et $\overline{B} = \{1\,;\,2\,;\,7\,;\,8\,;\,9\}$. Leur réunion contient bien $8$ éléments, tous sauf $3$.

> **Conclusion.** L'ensemble $\overline{A} \cup \overline{B}$ contient $\boxed{8}$ éléments.`,
    r`**Étape 1 — Appliquer De Morgan à la réunion $\overline{A} \cup B$.**
En posant $X = \overline{A}$ et $Y = B$, la loi $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$ donne
$$\overline{\overline{A} \cup B} = \overline{\overline{A}} \cap \overline{B} = A \cap \overline{B},$$
car le complémentaire du complémentaire de $A$ est $A$.

**Étape 2 — Éliminer les autres propositions.**
- A est faux : le complémentaire d'une réunion donne une intersection, pas une réunion.
- B et C sont faux : ils ne correspondent pas aux complémentaires des deux termes.
- D est exact : $A \cap \overline{B}$ est l'ensemble des éléments de $A$ qui ne sont pas dans $B$.

**Étape 3 — Vérifier sur un exemple.**
Dans $E = \{1\,;\,2\,;\,3\,;\,4\}$, avec $A = \{1\,;\,2\}$ et $B = \{2\,;\,3\}$, on a $\overline{A} \cup B = \{2\,;\,3\,;\,4\}$, donc son complémentaire est $\{1\}$. Or $A \cap \overline{B} = \{1\,;\,2\} \cap \{1\,;\,4\} = \{1\}$.

> **Conclusion.** La bonne réponse est la proposition D : « $A \cap \overline{B}$ ».`,
    r`**Étape 1 — Calculer les ensembles de départ.**
On a $A \cap B = \{2\,;\,3\,;\,4\}$ et $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$. Dans $E = \{1\,;\,2\,;\,\ldots\,;\,10\}$ :
$$\overline{A \cap B} = \{1\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}, \qquad \overline{A \cup B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}.$$
Les propositions A et B sont donc vraies.

**Étape 2 — Calculer les complémentaires de $A$ et de $B$.**
On a $\overline{A} = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ et $\overline{B} = \{1\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Ainsi
$$\overline{A} \cup \overline{B} = \{1\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}.$$
La proposition C, qui oublie l'élément $1$, est fausse. En revanche, $\overline{A} \cap \overline{B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$ : la proposition D est vraie.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{A \cap B} = \{1\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ », la proposition B : « $\overline{A \cup B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$ » et la proposition D : « $\overline{A} \cap \overline{B} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$ ».`,
    r`**Étape 1 — Simplifier l'ensemble avec De Morgan.**
D'après la loi $\overline{A} \cup \overline{B} = \overline{A \cap B}$, l'ensemble étudié est le complémentaire de $A \cap B$. Ici $A \cap B = \{3\,;\,4\}$, donc
$$\overline{A} \cup \overline{B} = E \setminus \{3\,;\,4\} = \{1\,;\,2\,;\,5\,;\,6\,;\,7\,;\,8\}.$$

**Étape 2 — Tester l'élément $7$.**
L'élément $7$ appartient à cette liste : $7 \in \overline{A} \cup \overline{B}$. On peut aussi le voir directement : $7 \notin A$, donc $7 \in \overline{A}$.

**Étape 3 — Vérifier.**
En calculant directement, $\overline{A} = \{5\,;\,6\,;\,7\,;\,8\}$ et $\overline{B} = \{1\,;\,2\,;\,7\,;\,8\}$ ; leur réunion contient bien $7$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
On a
$$\overline{A} \cap \overline{B} = \overline{A \cup B}.$$
Il suffit donc de déterminer les éléments de $E = \{1\,;\,2\,;\,\ldots\,;\,15\}$ qui ne sont ni pairs ni multiples de $3$.

**Étape 2 — Décrire $A \cup B$.**
Les nombres pairs de $E$ sont $2, 4, 6, 8, 10, 12, 14$ et les multiples de $3$ sont $3, 6, 9, 12, 15$. Ainsi
$$A \cup B = \{2\,;\,3\,;\,4\,;\,6\,;\,8\,;\,9\,;\,10\,;\,12\,;\,14\,;\,15\},$$
soit $10$ éléments.

**Étape 3 — Prendre le complémentaire.**
Il reste les entiers de $1$ à $15$ absents de cette liste :
$$\overline{A \cup B} = \{1\,;\,5\,;\,7\,;\,11\,;\,13\}.$$
Cet ensemble contient $5$ éléments, et l'on vérifie que $15 - 10 = 5$.

> **Conclusion.** L'ensemble $\overline{A} \cap \overline{B}$ contient $\boxed{5}$ éléments.`,
    r`**Étape 1 — Traduire la conjonction en terme ensembliste.**
La proposition « $x \in A$ et $x \in B$ » signifie exactement $x \in A \cap B$.

**Étape 2 — Nier la conjonction.**
La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ ». Ici, la négation de « $x \in A$ et $x \in B$ » est donc « $x \notin A$ ou $x \notin B$ ». Cela correspond aussi à $x \in \overline{A} \cup \overline{B}$, c'est-à-dire à $x \in \overline{A \cap B}$ par De Morgan.

**Étape 3 — Éliminer les autres propositions.**
- A est faux : c'est la négation d'une réunion, pas d'une intersection.
- B est faux : c'est l'énoncé de départ lui-même.
- D est faux : il manque le cas où $x \in B$ mais $x \notin A$.
- C est exactement « $x \notin A$ ou $x \notin B$ ».

> **Conclusion.** La bonne réponse est la proposition C : « $x \notin A$ ou $x \notin B$ ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
Dire que $x \notin A \cap B$, c'est dire que $x$ n'appartient pas à l'intersection de $A$ et de $B$, c'est-à-dire que la proposition « $x \in A$ et $x \in B$ » est fausse.

**Étape 2 — Nier la conjonction.**
La négation de « $x \in A$ et $x \in B$ » est « $x \notin A$ ou $x \notin B$ ». Ainsi $x \notin A \cap B$ n'impose pas que $x$ soit absent des deux ensembles : il suffit qu'il manque à l'un des deux. C'est précisément la loi de De Morgan
$$\overline{A \cap B} = \overline{A} \cup \overline{B}.$$

**Étape 3 — Éliminer les autres propositions par un contre-exemple.**
Dans $E = \{1\,;\,2\}$, prenons $A = \{1\}$ et $B = \varnothing$ : $x = 1$ vérifie $1 \notin A \cap B$, pourtant $1 \in A$. L'affirmation de l'élève est donc fausse. A est donc faux ; C confond avec $x \in A \setminus B$ ; D remplacerait $A \cap B$ par $A \cup B$.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est fausse : $x \notin A \cap B$ signifie $x \notin A$ ou $x \notin B$. »`,
    r`**Étape 1 — Traduire la condition.**
Un livre qui n'est ni en français ni disponible appartient à $\overline{A} \cap \overline{B}$. D'après la loi de De Morgan,
$$\overline{A} \cap \overline{B} = \overline{A \cup B}.$$
Il s'agit donc des livres de $E$ qui n'appartiennent pas à $A \cup B$.

**Étape 2 — Calculer $A \cup B$.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$. Leur réunion est
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}.$$

**Étape 3 — Prendre le complémentaire dans $E$.**
Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$, les livres restants sont
$$\overline{A \cup B} = \{10\,;\,11\,;\,12\}.$$
Il y en a donc $3$.

> **Conclusion.** $\boxed{3}$ livres ne sont ni en français ni disponibles.`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
Pour toutes parties $A$ et $B$ de $E$,
$$\overline{A} \cap \overline{B} = \overline{A \cup B}.$$

**Étape 2 — Utiliser l'hypothèse $A \cup B = E$.**
On a donc
$$\overline{A} \cap \overline{B} = \overline{E} = \varnothing,$$
puisque le complémentaire de l'ensemble de référence $E$ ne contient aucun élément.

**Étape 3 — Vérifier par les éléments.**
Si $x \in E$, comme $A \cup B = E$, on a $x \in A$ ou $x \in B$. Il ne peut donc pas appartenir simultanément à $\overline{A}$ et à $\overline{B}$. L'ensemble $\overline{A} \cap \overline{B}$ est bien vide.

> **Conclusion.** La réponse est « vide » : $\overline{A} \cap \overline{B} = \varnothing$.`,
    r`**Étape 1 — Appliquer De Morgan deux fois.**
En posant $X = \overline{A}$ et $Y = B$ :
$$\overline{\overline{A} \cup B} = \overline{\overline{A}} \cap \overline{B} = A \cap \overline{B}.$$

**Étape 2 — Calculer $A \cap \overline{B}$.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $B = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Dans $E = \{1\,;\,2\,;\,\ldots\,;\,12\}$,
$$\overline{B} = \{1\,;\,2\,;\,3\,;\,4\,;\,11\,;\,12\}.$$
L'intersection avec $A$ donne
$$A \cap \overline{B} = \{1\,;\,2\,;\,3\,;\,4\}.$$

**Étape 3 — Vérifier.**
$\overline{A} = \{7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\}$, donc $\overline{A} \cup B = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\}$. Son complémentaire dans $E$ est bien $\{1\,;\,2\,;\,3\,;\,4\}$, qui contient $4$ éléments.

> **Conclusion.** L'ensemble $\overline{\overline{A} \cup B}$ contient $\boxed{4}$ éléments.`,
    r`**Étape 1 — Appliquer De Morgan à $\overline{A} \cap \overline{B}$.**
Avec $X = \overline{A}$ et $Y = \overline{B}$, on a
$$\overline{\overline{A} \cap \overline{B}} = \overline{\overline{A}} \cup \overline{\overline{B}} = A \cup B.$$

**Étape 2 — Calculer $A \cup B$.**
Ici $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\}$, donc
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
$\overline{A} = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ et $\overline{B} = \{1\,;\,2\,;\,7\,;\,8\,;\,9\,;\,10\}$, d'où $\overline{A} \cap \overline{B} = \{7\,;\,8\,;\,9\,;\,10\}$, dont le complémentaire est bien $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Le distracteur B est $A \cap B = \{3\,;\,4\}$, le C est $\{1\,;\,2\,;\,5\,;\,6\}$ et le D est $\overline{A \cup B}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
$x \in \overline{A \cap B}$ signifie que $x$ n'appartient pas à $A \cap B$. Or $A \cap B$ est l'ensemble des éléments qui appartiennent à la fois à $A$ et à $B$. La négation de « $x \in A$ et $x \in B$ » est « $x \notin A$ ou $x \notin B$ ».

**Étape 2 — Reconnaître la réunion des complémentaires.**
« $x \notin A$ ou $x \notin B$ » signifie $x \in \overline{A}$ ou $x \in \overline{B}$, c'est-à-dire $x \in \overline{A} \cup \overline{B}$. On a donc bien montré l'implication voulue.

**Étape 3 — Éliminer les autres propositions.**
A traduit $x \in \overline{A \cap B}$ par $x \in A \cap B$, ce qui est faux. B remplace le « ou » par un « et » : c'est l'erreur classique que De Morgan corrige. D confond $A \cap B$ avec $A \cup B$ et conclut sur $\overline{A} \cap \overline{B}$.

> **Conclusion.** La bonne réponse est la proposition C : « $x \in \overline{A \cap B}$ signifie $x \notin A \cap B$, donc $x \notin A$ ou $x \notin B$, c'est-à-dire $x \in \overline{A} \cup \overline{B}$. »`,
    r`**Étape 1 — Rappeler les deux outils.**
On utilise les lois de De Morgan, $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$ et $\overline{X \cap Y} = \overline{X} \cup \overline{Y}$, ainsi que $\overline{\overline{X}} = X$ pour toute partie $X$ de $E$.

**Étape 2 — Examiner chaque proposition.**
- A : $\overline{\overline{A} \cup \overline{B}} = \overline{\overline{A}} \cap \overline{\overline{B}} = A \cap B$, vraie.
- B : $\overline{\overline{A} \cap \overline{B}} = \overline{\overline{A}} \cup \overline{\overline{B}} = A \cup B$, vraie.
- C : $\overline{\overline{A} \cup B} = \overline{\overline{A}} \cap \overline{B} = A \cap \overline{B}$, vraie.
- D : $\overline{A \cup \overline{B}} = \overline{A} \cap \overline{\overline{B}} = \overline{A} \cap B$, ce qui diffère de $\overline{A} \cup B$ : fausse.

**Étape 3 — Vérifier la fausseté de D sur un exemple.**
Dans $E = \{1\,;\,2\}$, prenons $A = \{1\,;\,2\}$ et $B = \{1\}$. Alors $\overline{B} = \{2\}$, donc $A \cup \overline{B} = \{1\,;\,2\}$ et son complémentaire vaut $\varnothing$. Or $\overline{A} = \varnothing$, donc $\overline{A} \cup B = \{1\} \neq \varnothing$ : la proposition D est bien fausse.

> **Conclusion.** Les propositions vraies sont la proposition A : « $\overline{\overline{A} \cup \overline{B}} = A \cap B$ », la proposition B : « $\overline{\overline{A} \cap \overline{B}} = A \cup B$ » et la proposition C : « $\overline{\overline{A} \cup B} = A \cap \overline{B}$ ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
On a
$$\overline{A} \cup \overline{B} = \overline{A \cap B}.$$
Il s'agit donc de compter les éléments de $E = \{1\,;\,2\,;\,\ldots\,;\,30\}$ qui ne sont pas dans $A \cap B$.

**Étape 2 — Déterminer $A \cap B$.**
Un élément de $E$ appartient à $A \cap B$ s'il est à la fois multiple de $2$ et multiple de $3$, c'est-à-dire multiple de $6$. Dans $E$, ces éléments sont
$$6\,;\,12\,;\,18\,;\,24\,;\,30,$$
soit $5$ éléments.

**Étape 3 — Prendre le complémentaire.**
Sur les $30$ éléments de $E$, $5$ sont dans $A \cap B$, donc
$$\lvert \overline{A \cap B} \rvert = 30 - 5 = 25.$$

> **Conclusion.** L'ensemble $\overline{A} \cup \overline{B}$ contient $\boxed{25}$ éléments.`,
    r`**Étape 1 — Raisonner élément par élément.**
Soit $x \in E$. Montrons que $x \in A \cup B$. Deux cas sont possibles : ou bien $x \in A$, et alors $x \in A \cup B$ ; ou bien $x \notin A$, et alors $x \in \overline{A}$.

**Étape 2 — Utiliser l'hypothèse $\overline{A} \subset B$.**
Dans le second cas, comme $x \in \overline{A}$ et que $\overline{A} \subset B$, on obtient $x \in B$, donc $x \in A \cup B$. Ainsi tout élément de $E$ appartient à $A \cup B$.

**Étape 3 — Conclure par double inclusion.**
On a montré $E \subset A \cup B$. L'inclusion inverse $A \cup B \subset E$ est toujours vraie puisque $A$ et $B$ sont des parties de $E$. Donc $A \cup B = E$. On peut vérifier sur un exemple : dans $E = \{1\,;\,2\,;\,3\}$, avec $A = \{1\}$ et $B = \{2\,;\,3\}$, on a bien $\overline{A} = \{2\,;\,3\} \subset B$ et $A \cup B = E$.

> **Conclusion.** La réponse est « E » : on a $A \cup B = E$.`,
    r`**Étape 1 — Simplifier par De Morgan.**
En appliquant deux fois la loi $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$ :
$$\overline{\overline{A} \cup \overline{B}} = \overline{\overline{A}} \cap \overline{\overline{B}} = A \cap B.$$
Il reste donc à déterminer le cardinal de $A \cap B$.

**Étape 2 — Déterminer $A \cap B$.**
On a $A = \{1\,;\,2\,;\,\ldots\,;\,12\}$ et $B = \{8\,;\,9\,;\,\ldots\,;\,18\}$. Les éléments communs aux deux ensembles sont les entiers compris entre $8$ et $12$ :
$$A \cap B = \{8\,;\,9\,;\,10\,;\,11\,;\,12\}.$$

**Étape 3 — Compter et vérifier.**
L'intersection comporte $5$ éléments : $12 - 8 + 1 = 5$. On peut aussi vérifier en calculant les complémentaires : $\overline{A} = \{13\,;\,\ldots\,;\,18\}$ et $\overline{B} = \{1\,;\,\ldots\,;\,7\}$, donc $\overline{A} \cup \overline{B} = \{1\,;\,\ldots\,;\,7\,;\,13\,;\,\ldots\,;\,18\}$, dont le complémentaire dans $E = \{1\,;\,\ldots\,;\,18\}$ est bien $\{8\,;\,9\,;\,10\,;\,11\,;\,12\}$.

> **Conclusion.** L'ensemble $\overline{\overline{A} \cup \overline{B}}$ contient $\boxed{5}$ éléments.`,
  ],
  "2nde-logique-p2-s2": [
    r`**Étape 1 — Énoncer la loi de distributivité.**
Pour toutes parties $A$, $B$ et $C$ de $E$, l'intersection se distribue sur la réunion :
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$

**Étape 2 — Justifier par le raisonnement logique.**
Pour $x \in E$ :
$$x \in A \cap (B \cup C) \iff x \in A \text{ et } (x \in B \text{ ou } x \in C).$$
Or « $P$ et ($Q$ ou $R$) » équivaut à « ($P$ et $Q$) ou ($P$ et $R$) ». Donc cela équivaut à $x \in A \cap B$ ou $x \in A \cap C$, c'est-à-dire à $x \in (A \cap B) \cup (A \cap C)$.

**Étape 3 — Éliminer les autres propositions.**
A est l'autre loi de distributivité : $(A \cup B) \cap (A \cup C) = A \cup (B \cap C)$. B est une intersection répétée sans rapport. D est simplement $A \cup B \cup C$.

> **Conclusion.** La bonne réponse est la proposition C : « $(A \cap B) \cup (A \cap C)$ ».`,
    r`**Étape 1 — Calculer la réunion $B \cup C$.**
On a $B = \{2\,;\,3\,;\,4\}$ et $C = \{3\,;\,4\,;\,5\}$, donc
$$B \cup C = \{2\,;\,3\,;\,4\,;\,5\}.$$

**Étape 2 — Prendre l'intersection avec $A$.**
$A = \{1\,;\,2\,;\,3\}$. Les éléments communs à $A$ et à $B \cup C$ sont $2$ et $3$, donc
$$A \cap (B \cup C) = \{2\,;\,3\}.$$

**Étape 3 — Vérifier avec la distributivité.**
On a $A \cap B = \{2\,;\,3\}$ et $A \cap C = \{3\}$, d'où $(A \cap B) \cup (A \cap C) = \{2\,;\,3\}$. L'ensemble obtenu contient bien $2$ éléments.

> **Conclusion.** L'ensemble $A \cap (B \cup C)$ contient $\boxed{2}$ éléments.`,
    r`**Étape 1 — Repérer la forme de l'égalité.**
Le premier membre est la réunion $A \cup (B \cap C)$ : c'est la réunion qui est « distribuée » sur l'intersection $B \cap C$. Le second membre $(A \cup B) \cap (A \cup C)$ est bien l'intersection de deux réunions contenant chacune $A$.

**Étape 2 — Comparer avec l'autre loi.**
L'autre loi de distributivité s'écrit $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ : c'est l'intersection qui se distribue sur la réunion. Ici les rôles de $\cap$ et $\cup$ sont échangés par rapport à cette seconde loi.

**Étape 3 — Conclure.**
L'égalité donnée exprime donc la distributivité de la réunion sur l'intersection.

> **Conclusion.** La réponse est « réunion ».`,
    r`**Étape 1 — Traduire chaque connecteur logique.**
Dans la méthode des ensembles, « et » se traduit par l'intersection $\cap$ et « ou » par la réunion $\cup$. La condition « $x \in A$ et ($x \in B$ ou $x \in C$) » se traduit donc par : $x$ appartient à $A$ et à $B \cup C$.

**Étape 2 — Écrire l'ensemble correspondant.**
Cela donne $x \in A \cap (B \cup C)$. Les parenthèses sont essentielles : c'est toute la réunion $B \cup C$ qui est intersectée avec $A$.

**Étape 3 — Éliminer les autres propositions.**
B traduirait « ($x \in A$ et $x \in B$) ou $x \in C$ » ; C traduirait « $x \in A$ ou ($x \in B$ et $x \in C$) » ; D traduirait « $x \in A$ et $x \in B$ et $x \in C$ ». Seule A correspond à l'énoncé.

> **Conclusion.** La bonne réponse est la proposition A : « $x \in A \cap (B \cup C)$ ».`,
    r`**Étape 1 — Calculer l'intersection $B \cap C$.**
On a $B = \{2\,;\,4\,;\,6\}$ et $C = \{4\,;\,5\}$. Le seul élément commun est $4$, donc
$$B \cap C = \{4\}.$$

**Étape 2 — Réunir avec $A$.**
On a $A = \{1\,;\,2\,;\,3\}$, donc
$$A \cup (B \cap C) = \{1\,;\,2\,;\,3\} \cup \{4\} = \{1\,;\,2\,;\,3\,;\,4\}.$$

**Étape 3 — Vérifier avec la distributivité.**
On peut aussi calculer $(A \cup B) \cap (A \cup C)$. $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,6\}$ et $A \cup C = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, dont l'intersection est $\{1\,;\,2\,;\,3\,;\,4\}$. L'ensemble contient $4$ éléments.

> **Conclusion.** L'ensemble $A \cup (B \cap C)$ contient $\boxed{4}$ éléments.`,
    r`**Étape 1 — Calculer $B \cup C$.**
On a $B = \{3\,;\,4\,;\,5\}$ et $C = \{4\,;\,5\,;\,6\}$, donc
$$B \cup C = \{3\,;\,4\,;\,5\,;\,6\}.$$

**Étape 2 — Intersecter avec $A$.**
$A = \{1\,;\,2\,;\,3\,;\,4\}$. Les éléments communs à $A$ et à $B \cup C$ sont $3$ et $4$, donc
$$A \cap (B \cup C) = \{3\,;\,4\}.$$

**Étape 3 — Contrôler par distributivité et éliminer les distracteurs.**
$A \cap B = \{3\,;\,4\}$ et $A \cap C = \{4\}$, donc $(A \cap B) \cup (A \cap C) = \{3\,;\,4\}$. Le distracteur A est $A \cap B$ élargi à tort, C oublie l'élément $3$, et D est $B \cup C$ entier.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\,;\,4\}$ ».`,
    r`**Étape 1 — Calculer les réunions et l'intersection nécessaires.**
On a $B \cup C = \{2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $A = \{1\,;\,2\,;\,3\,;\,4\}$, donc
$$A \cap (B \cup C) = \{2\,;\,3\,;\,4\}.$$
La proposition A est vraie. La proposition C, qui donne $\{3\,;\,4\}$, oublie $2$ et est fausse.

**Étape 2 — Calculer $B \cap C$.**
Les éléments communs à $B$ et $C$ sont $3$ et $6$, donc $B \cap C = \{3\,;\,6\}$. Ainsi
$$A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\} \cup \{3\,;\,6\} = \{1\,;\,2\,;\,3\,;\,4\,;\,6\}.$$
La proposition B est vraie.

**Étape 3 — Vérifier la dernière proposition.**
Par distributivité, $(A \cup B) \cap (A \cup C) = A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\,;\,6\}$. La proposition D, qui oublie $6$, est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap (B \cup C) = \{2\,;\,3\,;\,4\}$ » et la proposition B : « $A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\,;\,6\}$ ».`,
    r`**Étape 1 — Reconnaître la distributivité à l'envers.**
La loi $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ lue de droite à gauche donne
$$(A \cup B) \cap (A \cup C) = A \cup (B \cap C).$$
On peut donc remplacer l'intersection des deux réunions par une réunion plus simple.

**Étape 2 — Calculer $B \cap C$ puis $A \cup (B \cap C)$.**
On a $B = \{3\,;\,4\,;\,5\,;\,6\}$ et $C = \{5\,;\,6\,;\,7\,;\,8\}$, donc $B \cap C = \{5\,;\,6\}$. Ainsi
$$A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\,;\,5\} \cup \{5\,;\,6\} = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}.$$

**Étape 3 — Vérification directe.**
$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $A \cup C = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$. Leur intersection est bien $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, qui contient $6$ éléments.

> **Conclusion.** L'ensemble $(A \cup B) \cap (A \cup C)$ contient $\boxed{6}$ éléments.`,
    r`**Étape 1 — Traduire la condition logique.**
La condition « ($x \in A$ et $x \in B$) ou ($x \in A$ et $x \in C$) » est de la forme « ($P$ et $Q$) ou ($P$ et $R$) ». Elle équivaut à « $P$ et ($Q$ ou $R$) », c'est-à-dire ici à « $x \in A$ et ($x \in B$ ou $x \in C$) ».

**Étape 2 — Passer aux ensembles.**
« $x \in B$ ou $x \in C$ » signifie $x \in B \cup C$, puis « $x \in A$ et $x \in B \cup C$ » signifie $x \in A \cap (B \cup C)$. C'est la lecture inverse de la distributivité
$$(A \cap B) \cup (A \cap C) = A \cap (B \cup C).$$

**Étape 3 — Éliminer les autres propositions.**
A traduirait « ($x \in A$ et $x \in B$) ou $x \in C$ » ; B traduirait « $x \in A$ ou ($x \in B$ et $x \in C$) » ; C traduirait « $x \in A$ et $x \in B$ et $x \in C$ ». Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x \in A \cap (B \cup C)$ ».`,
    r`**Étape 1 — Comparer avec la loi du cours.**
La loi de distributivité de la réunion sur l'intersection est
$$A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$
L'égalité proposée $A \cup (B \cap C) = (A \cup B) \cap C$ remplace le second facteur $A \cup C$ par $C$ : elle est suspecte.

**Étape 2 — Chercher un contre-exemple.**
Dans $E = \{1\,;\,2\,;\,3\}$, prenons $A = \{1\}$, $B = \{2\}$ et $C = \{3\}$. Alors $B \cap C = \varnothing$, donc
$$A \cup (B \cap C) = \{1\} \cup \varnothing = \{1\}.$$
D'autre part $A \cup B = \{1\,;\,2\}$, donc $(A \cup B) \cap C = \{1\,;\,2\} \cap \{3\} = \varnothing$.

**Étape 3 — Conclure.**
Comme $\{1\} \neq \varnothing$, l'égalité n'est pas vraie pour toutes parties $A$, $B$, $C$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser la distributivité à l'envers.**
Pour toutes parties $A$, $B$ et $C$,
$$(A \cup B) \cap (A \cup C) = A \cup (B \cap C).$$

**Étape 2 — Calculer $B \cap C$.**
On a $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $C = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$. Les éléments communs sont $6$ et $7$, donc $B \cap C = \{6\,;\,7\}$.

**Étape 3 — Réunir avec $A$ et vérifier.**
Ainsi $A \cup (B \cap C) = \{1\,;\,2\,;\,3\,;\,4\} \cup \{6\,;\,7\} = \{1\,;\,2\,;\,3\,;\,4\,;\,6\,;\,7\}$. Contrôle direct : $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$ et $A \cup C = \{1\,;\,2\,;\,3\,;\,4\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ ; leur intersection donne le même résultat. Les distracteurs A, B, C correspondent respectivement à $A$, à $A \cup B$ et à $\{6\,;\,7\}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\{1\,;\,2\,;\,3\,;\,4\,;\,6\,;\,7\}$ ».`,
    r`**Étape 1 — Calculer les deux intersections.**
On a $A = \{1\,;\,\ldots\,;\,10\}$, $B = \{5\,;\,\ldots\,;\,15\}$ et $C = \{10\,;\,\ldots\,;\,20\}$. Alors
$$A \cap B = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}, \qquad A \cap C = \{10\}.$$

**Étape 2 — Réunir les deux résultats.**
Puisque $A \cap C = \{10\}$ est déjà contenu dans $A \cap B$, on obtient
$$(A \cap B) \cup (A \cap C) = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}.$$

**Étape 3 — Contrôler par la distributivité.**
Par la loi du cours, $(A \cap B) \cup (A \cap C) = A \cap (B \cup C)$. Or $B \cup C = \{5\,;\,\ldots\,;\,20\}$, donc $A \cap (B \cup C) = \{5\,;\,\ldots\,;\,10\}$. Cet ensemble contient $10 - 5 + 1 = 6$ éléments.

> **Conclusion.** L'ensemble $(A \cap B) \cup (A \cap C)$ contient $\boxed{6}$ éléments.`,
    r`**Étape 1 — Effectuer l'échange demandé.**
En remplaçant $\cap$ par $\cup$ et $\cup$ par $\cap$ dans
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C),$$
on obtient
$$A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$

**Étape 2 — Reconnaître la seconde loi.**
Cette égalité est exactement la seconde loi de distributivité, celle de la réunion sur l'intersection, admise dans le cours pour toutes parties $A$, $B$ et $C$.

**Étape 3 — Vérifier sur un exemple.**
Dans $E = \{1\,;\,2\,;\,3\,;\,4\}$, avec $A = \{1\}$, $B = \{2\,;\,3\}$ et $C = \{3\,;\,4\}$ : $A \cup (B \cap C) = \{1\} \cup \{3\} = \{1\,;\,3\}$ et $(A \cup B) \cap (A \cup C) = \{1\,;\,2\,;\,3\} \cap \{1\,;\,3\,;\,4\} = \{1\,;\,3\}$. L'égalité est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Simplifier l'ensemble dont on prend le complémentaire.**
On a $A = \{1\,;\,\ldots\,;\,6\}$, $B = \{4\,;\,5\,;\,6\,;\,7\,;\,8\}$ et $C = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$, donc
$$B \cup C = \{4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}.$$
En intersectant avec $A$ :
$$A \cap (B \cup C) = \{4\,;\,5\,;\,6\}.$$

**Étape 2 — Prendre le complémentaire dans $E$.**
L'ensemble $\overline{A \cap (B \cup C)}$ est formé des éléments de $E = \{1\,;\,\ldots\,;\,12\}$ qui ne sont ni $4$, ni $5$, ni $6$. Il y en a
$$12 - 3 = 9.$$

**Étape 3 — Vérification par De Morgan.**
$\overline{A \cap (B \cup C)} = \overline{A} \cup \overline{B \cup C}$. Or $\overline{A} = \{7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\}$ contient déjà $\{7\,;\,8\,;\,9\,;\,10\}$ et $\overline{B \cup C} = \{1\,;\,2\,;\,3\,;\,11\,;\,12\}$ ; la réunion est $\{1\,;\,2\,;\,3\,;\,7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\}$, soit $9$ éléments.

> **Conclusion.** L'ensemble $\overline{A \cap (B \cup C)}$ contient $\boxed{9}$ éléments.`,
    r`**Étape 1 — Écrire la formule correcte.**
La distributivité de l'intersection sur la réunion donne
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$
L'élève a distribué $A \cap \cdot$ sur $B$ seulement et a laissé $C$ tel quel : il a oublié de remplacer $C$ par $A \cap C$.

**Étape 2 — Montrer l'erreur sur un exemple.**
Dans $E = \{1\,;\,2\,;\,3\,;\,4\}$, prenons $A = \{1\,;\,2\}$, $B = \{2\}$ et $C = \{3\}$. Alors $B \cup C = \{2\,;\,3\}$, donc $A \cap (B \cup C) = \{2\}$. Or $(A \cap B) \cup C = \{2\} \cup \{3\} = \{2\,;\,3\}$, qui est différent de $\{2\}$ : l'élément $3$ n'est pas dans $A$.

**Étape 3 — Éliminer les autres propositions.**
A donne la formule correcte de l'autre distributivité, qui ne correspond pas à l'expression écrite. C affirme à tort que l'égalité de l'élève est vraie. D invente un complémentaire sans rapport. Seule B décrit l'erreur commise.

> **Conclusion.** La bonne réponse est la proposition B : « Il a oublié de distribuer l'intersection sur $C$ : le second membre correct est $(A \cap B) \cup (A \cap C)$. »`,
    r`**Étape 1 — Distribuer l'intersection sur la réunion.**
D'après la loi du cours,
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$
Il s'agit donc de compter les éléments de $E$ qui sont multiples de $6$ ou multiples de $10$ (et dans les deux cas pairs).

**Étape 2 — Recenser les multiples de $6$ et de $10$ dans $E$.**
Les multiples de $6$ dans $E = \{1\,;\,\ldots\,;\,30\}$ sont $6$, $12$, $18$, $24$, $30$ ($5$ éléments). Les multiples de $10$ sont $10$, $20$, $30$ ($3$ éléments). L'élément $30$ est commun aux deux listes.

**Étape 3 — Réunir et compter sans compter deux fois $30$.**
Ainsi
$$A \cap (B \cup C) = \{6\,;\,10\,;\,12\,;\,18\,;\,20\,;\,24\,;\,30\},$$
soit $5 + 3 - 1 = 7$ éléments. On peut vérifier directement que ces sept nombres sont pairs et divisibles par $3$ ou par $5$.

> **Conclusion.** L'ensemble $A \cap (B \cup C)$ contient $\boxed{7}$ éléments.`,
    r`**Étape 1 — Vérifier les deux lois de distributivité.**
Les propositions A et B sont exactement les deux lois de distributivité admises dans le cours :
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$
Elles sont donc vraies l'une et l'autre.

**Étape 2 — Démontrer la proposition C avec De Morgan.**
Le complémentaire d'une intersection est la réunion des complémentaires :
$$\overline{A \cap (B \cup C)} = \overline{A} \cup \overline{B \cup C}.$$
Puis, par De Morgan, $\overline{B \cup C} = \overline{B} \cap \overline{C}$. Donc
$$\overline{A \cap (B \cup C)} = \overline{A} \cup (\overline{B} \cap \overline{C}),$$
ce qui est la proposition C : elle est vraie.

**Étape 3 — Réfuter la proposition D.**
Dans $E = \{1\,;\,2\}$, prenons $A = \{1\}$ et $B = C = \{2\}$. Alors $A \cap (B \cup C) = \{1\} \cap \{2\} = \varnothing$, donc le membre de gauche de D vaut $E = \{1\,;\,2\}$. Le membre de droite vaut $\overline{A} \cap (\overline{B} \cup \overline{C}) = \{2\} \cap (\{1\} \cup \{1\}) = \{2\} \cap \{1\} = \varnothing$. Les deux membres sont différents : D est fausse.

> **Conclusion.** Les propositions vraies sont la proposition A : « $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ », la proposition B : « $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ » et la proposition C : « $\overline{A \cap (B \cup C)} = \overline{A} \cup (\overline{B} \cap \overline{C})$ ».`,
    r`**Étape 1 — Simplifier $B \cup C$.**
On a $B = \{1\,;\,2\,;\,3\,;\,4\}$ et $C = \{4\,;\,5\,;\,6\}$, donc
$$B \cup C = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}.$$

**Étape 2 — Intersecter avec $A = \{1\,;\,\ldots\,;\,n\}$.**
Comme $A$ est formé des entiers de $1$ à $n$, l'intersection $A \cap (B \cup C)$ est formée des entiers de $1$ à $6$ qui sont inférieurs ou égaux à $n$ :
$$A \cap (B \cup C) = \{1\,;\,2\,;\,\ldots\,;\,\min(n,6)\}.$$
Son nombre d'éléments est donc $\min(n,6)$.

**Étape 3 — Résoudre l'équation $\min(n,6) = 5$.**
Pour $3 \le n \le 5$, $\min(n,6) = n$, qui vaut $5$ seulement pour $n = 5$. Pour $6 \le n \le 9$, $\min(n,6) = 6 \neq 5$. La seule valeur convenable est donc $n = 5$.

**Étape 4 — Vérifier avec la distributivité.**
Pour $n = 5$, $A \cap B = \{1\,;\,2\,;\,3\,;\,4\}$ et $A \cap C = \{4\,;\,5\}$, donc leur réunion est $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, qui contient bien $5$ éléments.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la condition d'appartenance.**
Un élément $x$ appartient à $A \cap \overline{B \cup C}$ si et seulement si $x \in A$ et $x \notin B \cup C$, c'est-à-dire $x \in A$ et $x \notin B$ et $x \notin C$.

**Étape 2 — Examiner les éléments de $A$.**
On a $A = \{1\,;\,2\,;\,\ldots\,;\,8\}$. Les éléments pairs de $A$ sont $2$, $4$, $6$, $8$ et les multiples de $3$ de $A$ sont $3$ et $6$. Ainsi les éléments de $A$ qui sont dans $B \cup C$ sont $2$, $3$, $4$, $6$ et $8$.

**Étape 3 — Garder ceux qui ne sont dans aucun des deux ensembles.**
Il reste
$$A \cap \overline{B \cup C} = \{1\,;\,5\,;\,7\},$$
qui contient $3$ éléments. On peut aussi écrire, par De Morgan, $\overline{B \cup C} = \overline{B} \cap \overline{C}$ puis utiliser la distributivité : $A \cap \overline{B} \cap \overline{C}$. Les nombres $1$, $5$ et $7$ ne sont ni pairs ni multiples de $3$.

> **Conclusion.** L'ensemble $A \cap \overline{B \cup C}$ contient $\boxed{3}$ éléments.`,
    r`**Étape 1 — Développer le membre de gauche par distributivité.**
Pour toutes parties $A$, $B$ et $C$ de $E$,
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$
L'égalité de l'énoncé équivaut donc à
$$(A \cap B) \cup (A \cap C) = (A \cap B) \cup C.$$

**Étape 2 — Montrer que $C \subset A$ entraîne l'égalité.**
Si $C \subset A$, alors $A \cap C = C$, et l'égalité précédente devient $(A \cap B) \cup C = (A \cap B) \cup C$, qui est vraie.

**Étape 3 — Montrer que l'égalité entraîne $C \subset A$.**
Supposons l'égalité de l'énoncé vraie et soit $x \in C$. Alors $x \in (A \cap B) \cup C$, donc $x$ appartient aussi à $A \cap (B \cup C)$, qui est contenu dans $A$. Ainsi $x \in A$. On a donc bien $C \subset A$.

**Étape 4 — Éliminer les autres propositions.**
A est l'inclusion inverse et elle ne convient pas : dans $E = \{1\,;\,2\,;\,3\}$, avec $A = \{1\,;\,2\}$, $B = \{2\,;\,3\}$ et $C = \{3\}$, on a $A \subset C$ faux, $A \cap (B \cup C) = \{2\}$ et $(A \cap B) \cup C = \{2\,;\,3\}$, donc l'égalité échoue. B ne suffit pas : avec $A = \{1\,;\,2\}$, $B = \{1\}$ et $C = \{3\}$, on a bien $B \subset A$, mais $A \cap (B \cup C) = \{1\}$ tandis que $(A \cap B) \cup C = \{1\,;\,3\}$. D ne suffit pas non plus : avec $A = \{1\}$, $B = \{2\}$ et $C = \{3\}$, on a $A \cap B = \varnothing$, $A \cap (B \cup C) = \varnothing$ et $(A \cap B) \cup C = \{3\}$.

> **Conclusion.** La bonne réponse est la proposition C : « $C \subset A$ ».`,
  ],
  "2nde-logique-p3-s0": [
    r`**Étape 1 — Rappeler ce qu'est une proposition.**
Une proposition est un énoncé qui est soit vrai, soit faux, mais pas les deux. Un énoncé contenant une variable libre, comme « $x > 2$ » ou « $x$ est pair », n'est pas une proposition tant que $x$ n'est pas fixé : c'est une propriété (ou un prédicat) $P(x)$.

**Étape 2 — Examiner chaque phrase.**
« $5$ est premier » est un énoncé sans variable : ses seuls diviseurs positifs sont $1$ et $5$, donc il est vrai. C'est bien une proposition. En revanche, « $x > 2$ » et « $x$ est pair » dépendent de $x$ : ils peuvent être vrais pour certains $x$ et faux pour d'autres. Enfin, « Soit $x$ un réel. » est une phrase d'introduction, qui n'affirme rien et n'a pas de valeur de vérité.

**Étape 3 — Éliminer les autres propositions.**
A et C sont des propriétés, pas des propositions ; D n'est pas un énoncé mathématique affirmatif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ est premier ».`,
    r`**Étape 1 — Revenir à la définition d'un nombre pair.**
Un entier est pair s'il peut s'écrire sous la forme $2k$ avec $k$ entier. Ici $7$ n'est pas un multiple de $2$.

**Étape 2 — Justifier par la division euclidienne.**
On a $7 = 2 \times 3 + 1$ : le reste de la division de $7$ par $2$ est $1$, donc $7$ est impair.

**Étape 3 — Conclure sur la valeur de vérité.**
La phrase « $7$ est pair » est donc un énoncé faux.

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Identifier le connecteur en jeu.**
La proposition « $P$ ou $Q$ » est la disjonction de $P$ et $Q$. Le « ou » mathématique est inclusif : la disjonction est vraie si et seulement si l'une au moins des deux propositions est vraie.

**Étape 2 — Appliquer la règle aux valeurs données.**
Ici $P$ est vraie et $Q$ est fausse. Comme $P$ est vraie, l'une au moins des deux propositions est vraie, donc « $P$ ou $Q$ » est vraie. Le fait que $Q$ soit fausse ne change rien.

**Étape 3 — Éliminer les autres propositions.**
B est faux car une disjonction n'est fausse que si les deux propositions sont fausses. C est faux car toute proposition est soit vraie, soit fausse. D est faux car les valeurs de vérité de $P$ et $Q$ sont connues.

> **Conclusion.** La bonne réponse est la proposition A : « Vraie ».`,
    r`**Étape 1 — Rappeler les tables de vérité.**
- L'implication $P \Rightarrow Q$ n'est fausse que dans le cas où $P$ est vraie et $Q$ est fausse : A est vraie.
- La disjonction « $P$ ou $Q$ » est vraie si et seulement si au moins une des deux propositions est vraie : B est vraie.
- L'équivalence $P \Leftrightarrow Q$ est vraie si et seulement si $P$ et $Q$ ont la même valeur de vérité : D est vraie.

**Étape 2 — Repérer l'affirmation fausse.**
La conjonction « $P$ et $Q$ » exige que les deux propositions soient vraies simultanément. Elle n'est pas vraie « dès qu'une des deux est vraie » : si $P$ est vraie et $Q$ fausse, « $P$ et $Q$ » est fausse. C est donc fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ est fausse. », la proposition B : « « $P$ ou $Q$ » est vraie si et seulement si l'une au moins des deux propositions est vraie. » et la proposition D : « « $P \Leftrightarrow Q$ » est vraie lorsque $P$ et $Q$ ont la même valeur de vérité. ».`,
    r`**Étape 1 — Comprendre ce que l'on compte.**
Une table de vérité décrit toutes les répartitions possibles des valeurs de vérité des propositions de départ. Chaque proposition $P$ ou $Q$ peut prendre deux valeurs : vrai ou faux.

**Étape 2 — Dénombrer les cas.**
Pour $P$, il y a $2$ possibilités ; pour chacune d'elles, $Q$ a aussi $2$ possibilités. Le nombre de lignes est donc $2 \times 2 = 4$.

**Étape 3 — Vérifier.**
Ces quatre lignes sont : $P$ vraie et $Q$ vraie ; $P$ vraie et $Q$ fausse ; $P$ fausse et $Q$ vraie ; $P$ fausse et $Q$ fausse.

> **Conclusion.** La table de vérité comporte $\boxed{4}$ lignes.`,
    r`**Étape 1 — Déterminer la valeur de vérité de $P$ et de $Q$.**
$12 = 4 \times 3$, donc $12$ est divisible par $3$ : $P$ est vraie. En revanche, $12$ n'est pas un multiple de $5$ (les multiples de $5$ sont $5, 10, 15, \ldots$) : $Q$ est fausse.

**Étape 2 — Calculer la valeur des quatre propositions.**
- $P \Rightarrow Q$ : avec $P$ vraie et $Q$ fausse, l'implication est fausse (c'est le seul cas où elle l'est).
- $Q \Rightarrow P$ : $Q$ est fausse, donc l'implication est vraie, quelle que soit la valeur de $P$.
- $P \Leftrightarrow Q$ : $P$ et $Q$ n'ont pas la même valeur de vérité, donc l'équivalence est fausse.
- $\overline{P}$ : $P$ est vraie, donc sa négation est fausse.

**Étape 3 — Éliminer les autres propositions.**
A, C et D sont fausses d'après ce qui précède ; seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $Q \Rightarrow P$ ».`,
    r`**Étape 1 — Comparer les conditions $x > 2$ et $x > 5$.**
Pour tout réel $x$, si $x > 5$ alors nécessairement $x > 2$. Donc l'implication $Q \Rightarrow P$ est toujours vraie : B est correcte.

**Étape 2 — Examiner $P \Rightarrow Q$ et les deux équivalences.**
L'implication $P \Rightarrow Q$ est fausse pour $x = 3$ : on a $3 > 2$ mais pas $3 > 5$. A est donc fausse. Puisque $Q \Rightarrow P$ est toujours vraie, $Q$ est plus forte que $P$ : « $P$ et $Q$ » a la même valeur de vérité que $Q$, et « $P$ ou $Q$ » a la même valeur de vérité que $P$. C et D sont donc vraies.

**Étape 3 — Vérifier par un tableau de cas.**
- Si $x > 5$, alors $P$, $Q$, « $P$ et $Q$ » et « $P$ ou $Q$ » sont toutes vraies.
- Si $2 < x \le 5$, alors $P$ est vraie, $Q$ fausse, « $P$ et $Q$ » fausse et « $P$ ou $Q$ » vraie.
- Si $x \le 2$, alors $P$ et $Q$ sont fausses, donc les quatre propositions sont fausses.
On retrouve bien que « $P$ et $Q$ » équivaut à $Q$ et « $P$ ou $Q$ » équivaut à $P$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $Q \Rightarrow P$ », la proposition C : « « $P$ et $Q$ » est équivalente à $Q$. » et la proposition D : « « $P$ ou $Q$ » est équivalente à $P$. ».`,
    r`**Étape 1 — Évaluer chaque inégalité.**
On a $2 \le 3$ : c'est vrai. Et $3 \le 2$ : c'est faux, car $3 > 2$.

**Étape 2 — Appliquer la règle du « ou » inclusif.**
La proposition « $2 \le 3$ ou $3 \le 2$ » est une disjonction. Elle est vraie dès qu'au moins une des deux inégalités est vraie. Ici la première est vraie, donc la disjonction est vraie, même si la seconde est fausse.

**Étape 3 — Interpréter le résultat.**
Le « ou » mathématique n'est pas exclusif : il n'exige pas que les deux inégalités soient vraies, ni que l'une soit fausse. La présence d'une seule inégalité vraie suffit.

> **Conclusion.** La réponse est « vraie ».`,
    r`**Étape 1 — Rappeler la table de vérité de l'implication.**
L'implication $P \Rightarrow Q$ est fausse dans un seul cas : lorsque $P$ est vraie et $Q$ est fausse. Dans les trois autres cas ($P$ fausse et $Q$ vraie ; $P$ fausse et $Q$ fausse ; $P$ vraie et $Q$ vraie), elle est vraie.

**Étape 2 — Compter les lignes.**
La table de vérité comporte $2 \times 2 = 4$ lignes. Une seule, correspondant à $P$ vraie et $Q$ fausse, donne la valeur fausse.

**Étape 3 — Vérifier.**
Les trois autres lignes donnent bien la valeur vraie, ce qui est cohérent avec la règle rappelée à l'étape 1.

> **Conclusion.** Le nombre de lignes donnant la valeur fausse est $\boxed{1}$.`,
    r`**Étape 1 — Raisonner selon la valeur de vérité de $P$.**
La proposition est la disjonction de $P$ et de sa négation $\overline{P}$. Par définition, si $P$ est vraie alors $\overline{P}$ est fausse, et si $P$ est fausse alors $\overline{P}$ est vraie. Dans les deux cas, l'une des deux propositions au moins est vraie.

**Étape 2 — Appliquer la règle de la disjonction.**
Une disjonction est vraie si et seulement si l'une au moins des propositions est vraie. Ici, c'est toujours le cas, donc « $P$ ou $\overline{P}$ » est toujours vraie.

**Étape 3 — Éliminer les autres propositions.**
B est faux puisque la proposition n'est jamais fausse. C est faux car elle est vraie aussi lorsque $P$ est fausse. D est faux : quand $P$ est fausse, « $P$ ou $\overline{P}$ » est vraie alors que $P$ est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Toujours vraie ».`,
    r`**Étape 1 — Analyser la première affirmation.**
Si $P$ est fausse, alors $P \Rightarrow Q$ est vraie, quelle que soit la valeur de $Q$ : l'implication n'est fausse que lorsque $P$ est vraie et $Q$ fausse. A est donc vraie.

**Étape 2 — Analyser les affirmations suivantes.**
Si $Q$ est fausse et $P$ fausse, alors $P \Rightarrow Q$ est vraie : donc B est fausse. La définition même de l'implication donne C : elle est fausse si et seulement si $P$ est vraie et $Q$ fausse ; C est vraie. Enfin, $P \Rightarrow Q$ et $Q \Rightarrow P$ n'ont pas toujours la même valeur : pour $P$ vraie et $Q$ fausse, la première est fausse et la seconde est vraie. D est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P$ est fausse, alors $P \Rightarrow Q$ est vraie. » et la proposition C : « $P \Rightarrow Q$ est fausse si et seulement si $P$ est vraie et $Q$ est fausse. ».`,
    r`**Étape 1 — Dresser la liste des résultats possibles.**
Le dé peut donner $1, 2, 3, 4, 5$ ou $6$. La proposition $P$ est réalisée pour les résultats pairs : $2, 4, 6$. La proposition $Q$ est réalisée pour les multiples de $3$ : $3, 6$.

**Étape 2 — Traduire la conjonction.**
« $P$ et $Q$ » est vraie si et seulement si le résultat est à la fois pair et multiple de $3$. On cherche donc les éléments communs aux deux listes $\{2\,;\,4\,;\,6\}$ et $\{3\,;\,6\}$.

**Étape 3 — Compter.**
La seule valeur commune est $6$. Il y a donc un seul résultat qui rend « $P$ et $Q$ » vraie.

> **Conclusion.** Le nombre de résultats est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la règle par une implication.**
On note $P$ : « l'élève a la moyenne » et $Q$ : « l'élève est reçu ». La règle est l'implication $P \Rightarrow Q$. Elle n'est fausse que dans un seul cas : $P$ vraie et $Q$ fausse.

**Étape 2 — Examiner les situations.**
- A : l'élève a la moyenne et est reçu, donc $P$ vraie et $Q$ vraie : la règle est vraie.
- B : l'élève n'a pas la moyenne et est reçu, donc $P$ fausse : l'implication est vraie.
- C : l'élève a la moyenne et n'est pas reçu, donc $P$ vraie et $Q$ fausse : l'implication est fausse.
- D : l'élève n'a pas la moyenne et n'est pas reçu, donc $P$ fausse : l'implication est vraie.

**Étape 3 — Conclure.**
Seule la situation C contredit la règle.

> **Conclusion.** La bonne réponse est la proposition C : « Un élève a la moyenne et il n'est pas reçu. ».`,
    r`**Étape 1 — Montrer que $P$ et $Q$ ont toujours la même valeur de vérité.**
Si $n$ est impair, alors $n = 2k+1$ avec $k$ entier, donc $n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$ est impair : $P$ vraie entraîne $Q$ vraie. Si $n$ est pair, $n = 2k$, donc $n^2 = 4k^2$ est pair : $P$ fausse entraîne $Q$ fausse. Ainsi $P$ et $Q$ sont toujours simultanément vraies ou simultanément fausses.

**Étape 2 — En déduire la valeur de l'équivalence.**
Une équivalence est vraie si et seulement si les deux propositions ont la même valeur de vérité. C'est le cas pour tout entier naturel $n$, donc $P \Leftrightarrow Q$ est vraie pour tout $n \in \mathbb{N}$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont faux car l'équivalence est vraie pour tout $n$ (par exemple $n = 0$ : $0$ est pair et $0^2 = 0$ est pair, donc $P$ et $Q$ sont fausses et l'équivalence est vraie). C est faux car pour $n = 2$, $P$ et $Q$ sont fausses et l'équivalence est encore vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout entier naturel $n$. ».`,
    r`**Étape 1 — Déterminer la valeur de vérité des deux propositions.**
$4 = 2 \times 2$ est pair, donc $P$ est vraie. Les multiples de $3$ sont $0, 3, 6, 9, \ldots$ : $4$ n'est pas multiple de $3$, donc $Q$ est fausse.

**Étape 2 — Appliquer la règle de l'implication.**
L'implication $P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ est fausse. C'est précisément la situation ici.

**Étape 3 — Vérifier.**
Le seul cas où l'implication est fausse est bien $P$ vraie et $Q$ fausse, donc la proposition est fausse.

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Tester la première affirmation.**
Si $P$ est vraie, alors dans la disjonction « $P$ ou $Q$ », l'une des deux propositions au moins est vraie : la disjonction est vraie. A est donc vraie.

**Étape 2 — Chercher des contre-exemples aux autres.**
- B : si $P$ est vraie et $Q$ fausse, alors « $P$ ou $Q$ » est vraie mais « $P$ et $Q$ » est fausse. B est fausse.
- D : si $P$ est vraie et $Q$ fausse, alors $P \Rightarrow Q$ est fausse tandis que $Q \Rightarrow P$ est vraie. D est fausse.

**Étape 3 — Démontrer l'affirmation C.**
Supposons $P \Rightarrow Q$ et $Q \Rightarrow R$ vraies. Si $P$ est vraie, alors $Q$ est vraie par la première implication, puis $R$ est vraie par la seconde. Donc $P$ vraie entraîne $R$ vraie, c'est-à-dire $P \Rightarrow R$ est vraie. Si $P$ est fausse, $P \Rightarrow R$ est vraie aussi. C est vraie.

**Étape 4 — Conclure.**
Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P$ est vraie, alors « $P$ ou $Q$ » est vraie. » et la proposition C : « Si $P \Rightarrow Q$ et $Q \Rightarrow R$ sont vraies, alors $P \Rightarrow R$ est vraie. ».`,
    r`**Étape 1 — Dresser la table de vérité.**
Il y a $2 \times 2 = 4$ lignes. Pour chacune, on calcule d'abord $P \Rightarrow Q$, puis $P$ et $Q$, puis l'implication entre ces deux résultats :
- $P$ vraie, $Q$ vraie : $P \Rightarrow Q$ vraie, $P$ et $Q$ vraie, donc vraie $\Rightarrow$ vraie donne vrai.
- $P$ vraie, $Q$ fausse : $P \Rightarrow Q$ fausse, $P$ et $Q$ fausse, donc fausse $\Rightarrow$ fausse donne vrai.
- $P$ fausse, $Q$ vraie : $P \Rightarrow Q$ vraie, $P$ et $Q$ fausse, donc vraie $\Rightarrow$ fausse donne faux.
- $P$ fausse, $Q$ fausse : $P \Rightarrow Q$ vraie, $P$ et $Q$ fausse, donc vraie $\Rightarrow$ fausse donne faux.

**Étape 2 — Compter les lignes vraies.**
Les deux premières lignes donnent la valeur vraie, les deux dernières donnent la valeur fausse.

**Étape 3 — Vérifier.**
On a bien $2$ lignes vraies sur $4$. En particulier, les situations où $P \Rightarrow Q$ est fausse donnent une implication globale vraie, car son antécédent est faux.

> **Conclusion.** Le nombre de lignes donnant la valeur vraie est $\boxed{2}$.`,
    r`**Étape 1 — Traduire la proposition $R$.**
La proposition $R$ est la conjonction des deux implications $P \Rightarrow Q$ et $Q \Rightarrow P$. Elle est vraie si et seulement si ces deux implications sont vraies simultanément.

**Étape 2 — Relier à l'équivalence.**
L'équivalence $P \Leftrightarrow Q$ est vraie si et seulement si $P$ et $Q$ ont la même valeur de vérité. Or, si $P$ et $Q$ sont toutes deux vraies ou toutes deux fausses, alors $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies. Si $P$ est vraie et $Q$ fausse, $P \Rightarrow Q$ est fausse ; si $P$ est fausse et $Q$ vraie, $Q \Rightarrow P$ est fausse. Ainsi $R$ est vraie exactement quand $P \Leftrightarrow Q$ est vraie.

**Étape 3 — Éliminer les autres propositions.**
A n'est qu'une des deux implications ; B n'est vraie que si $P$ et $Q$ sont toutes deux vraies ; D est fausse lorsque $P$ et $Q$ sont toutes deux vraies, alors que $R$ est vraie dans ce cas.

> **Conclusion.** La bonne réponse est la proposition C : « $P \Leftrightarrow Q$ ».`,
    r`**Étape 1 — Compter les lignes de la table de vérité.**
La proposition fait intervenir trois propositions $P$, $Q$, $R$. Chacune a deux valeurs possibles, donc la table comporte $2 \times 2 \times 2 = 8$ lignes.

**Étape 2 — Caractériser le cas où l'implication est fausse.**
L'implication $P \Rightarrow (Q \text{ ou } R)$ est fausse si et seulement si $P$ est vraie et la conclusion « $Q$ ou $R$ » est fausse. Or une disjonction est fausse exactement lorsque les deux propositions sont fausses : il faut donc $Q$ fausse et $R$ fausse.

**Étape 3 — Conclure.**
Le seul cas donnant la valeur fausse est $P$ vraie, $Q$ fausse, $R$ fausse. Les $7$ autres lignes donnent la valeur vraie.

> **Conclusion.** Le nombre de lignes donnant la valeur fausse est $\boxed{1}$.`,
    r`**Étape 1 — Examiner la conjonction et la disjonction.**
La conjonction « $P$ et $Q$ » est fausse dans trois cas sur quatre, la disjonction « $P$ ou $Q$ » dans un seul cas (les deux propositions fausses). Ce n'est donc pas la disjonction.

**Étape 2 — Examiner l'implication et l'équivalence.**
L'implication $P \Rightarrow Q$ est fausse dans un seul cas sur quatre : $P$ vraie et $Q$ fausse. L'équivalence $P \Leftrightarrow Q$ est fausse dans deux cas sur quatre : lorsque $P$ et $Q$ n'ont pas la même valeur de vérité.

**Étape 3 — Conclure.**
Le seul connecteur dont la proposition est fausse dans exactement un cas sur quatre est l'implication.

> **Conclusion.** La réponse est « implication ».`,
  ],
  "2nde-logique-p3-s1": [
    r`**Étape 1 — Identifier le quantificateur et l'ensemble.**
La phrase « pour tout réel $x$ » indique un quantificateur universel : on écrit $\forall x \in \mathbb{R}$. La propriété qui suit est $x^2 \ge 0$, avec une inégalité large.

**Étape 2 — Comparer avec les autres écritures.**
L'écriture $\exists x \in \mathbb{R}$ signifie « il existe au moins un réel $x$ » : ce n'est pas ce qui est demandé. L'écriture avec $\exists!$ signifie « il existe un unique réel $x$ », ce qui est différent. Enfin, $x^2 > 0$ est une inégalité stricte : elle est fausse pour $x = 0$, alors que $x^2 \ge 0$ est vraie pour $x = 0$. La traduction correcte est donc $\forall x \in \mathbb{R},\ x^2 \ge 0$.

**Étape 3 — Éliminer les autres propositions.**
B utilise $\exists$ au lieu de $\forall$, C utilise une inégalité stricte, D utilise $\exists!$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall x \in \mathbb{R},\ x^2 \ge 0$ ».`,
    r`**Étape 1 — Se souvenir de la lecture du symbole.**
Dans le cours, $\exists x \in E,\ P(x)$ se lit « il existe au moins un $x \in E$ tel que $P(x)$ est vraie ». Le symbole $\exists$ correspond donc à l'existence d'au moins un élément.

**Étape 2 — Distinguer les quantificateurs voisins.**
Le symbole $\forall$ se lit « pour tout », tandis que $\exists!$ se lit « il existe un unique ». Le symbole $\exists$ seul n'exige pas l'unicité : plusieurs éléments peuvent vérifier $P(x)$.

**Étape 3 — Formuler la réponse.**
Le mot ou groupe de mots attendu est « il existe » (on peut aussi répondre « existe »).

> **Conclusion.** La réponse est « il existe ».`,
    r`**Étape 1 — Repérer la structure de la phrase.**
La phrase « il existe un réel $x$ tel que $x^2 = 2$ » exprime l'existence d'au moins un réel vérifiant l'égalité $x^2 = 2$. Elle se traduit par le quantificateur $\exists$ suivi de $x \in \mathbb{R}$ et de la propriété $x^2 = 2$.

**Étape 2 — Comparer avec les autres écritures.**
- $\forall x \in \mathbb{R},\ x^2 = 2$ signifierait que tous les réels ont pour carré $2$, ce qui est faux (par exemple $0^2 = 0$).
- $\exists!\, x \in \mathbb{R},\ x^2 = 2$ signifierait qu'il existe un unique réel de carré $2$. Or $x^2 = 2$ équivaut à $x = \sqrt{2}$ ou $x = -\sqrt{2}$ : il y a deux solutions, donc l'unicité n'est pas affirmée dans la phrase de départ.
- $\exists x \in \mathbb{R},\ x^2 \neq 2$ exprime l'existence d'un réel dont le carré est différent de $2$, ce qui n'est pas la phrase proposée.

**Étape 3 — Conclure.**
La traduction correcte est $\exists x \in \mathbb{R},\ x^2 = 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x \in \mathbb{R},\ x^2 = 2$ ».`,
    r`**Étape 1 — Examiner chaque quantificateur.**
- $\forall x \in E,\ P(x)$ signifie que pour chaque élément $x$ de $E$, la propriété $P(x)$ est vraie : A est vraie.
- $\exists x \in E,\ P(x)$ signifie qu'il existe au moins un élément $x$ de $E$ tel que $P(x)$ est vraie : B est vraie.
- $\exists!\, x \in E,\ P(x)$ signifie qu'il existe un unique élément $x$ de $E$ vérifiant $P(x)$ : il y en a exactement un, pas « au moins deux ». C est donc fausse.

**Étape 2 — Examiner l'affirmation sur $\forall$.**
Un énoncé universel $\forall x \in E,\ P(x)$ est faux dès qu'il existe un élément de $E$ pour lequel $P(x)$ est faux : un seul contre-exemple suffit à le réfuter. D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in E,\ P(x)$ signifie que $P(x)$ est vraie pour chaque élément $x$ de $E$. », la proposition B : « $\exists x \in E,\ P(x)$ signifie qu'au moins un élément $x$ de $E$ vérifie $P(x)$. » et la proposition D : « $\forall x \in E,\ P(x)$ est fausse dès qu'un seul élément de $E$ ne vérifie pas $P(x)$. ».`,
    r`**Étape 1 — Analyser la proposition.**
La proposition « $\exists x \in \mathbb{R},\ x^2 = -1$ » affirme qu'il existe au moins un réel $x$ dont le carré vaut $-1$.

**Étape 2 — Utiliser la propriété des carrés.**
Pour tout réel $x$, on a $x^2 \ge 0$. Un carré de réel ne peut donc jamais être strictement négatif, et en particulier ne peut pas être égal à $-1$.

**Étape 3 — Conclure.**
Aucun réel ne vérifie $x^2 = -1$ : la proposition d'existence est fausse.

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Comprendre ce que l'énoncé affirme.**
La proposition « $\forall x \in \mathbb{R},\ x^2 \ge x$ » affirme que l'inégalité $x^2 \ge x$ est vraie pour tous les réels $x$.

**Étape 2 — Chercher un contre-exemple.**
Pour réfuter un énoncé universel, un seul contre-exemple suffit. Prenons $x = \frac{1}{2}$ : on a $x^2 = \frac{1}{4}$ et $\frac{1}{4} < \frac{1}{2}$, donc $x^2 \ge x$ est faux pour $x = \frac{1}{2}$.

**Étape 3 — Éliminer les autres propositions.**
La proposition est donc fausse, ce qui élimine A. L'énoncé n'est pas vrai uniquement pour $x \ge 1$ : il est vrai pour $x \le 0$ ou $x \ge 1$, mais faux pour $0 < x < 1$ ; C ne décrit pas la valeur de vérité de la proposition quantifiée. D est faux car on sait répondre : la proposition est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Fausse ».`,
    r`**Étape 1 — Tester chaque élément de $E$.**
On calcule $x^2$ pour les quatre éléments de $E = \{0\,;\,1\,;\,2\,;\,3\}$ :
- pour $x = 0$, $x^2 = 0 \le 4$ : vrai ;
- pour $x = 1$, $x^2 = 1 \le 4$ : vrai ;
- pour $x = 2$, $x^2 = 4 \le 4$ : vrai ;
- pour $x = 3$, $x^2 = 9 > 4$ : faux.

**Étape 2 — Compter les éléments qui conviennent.**
Les éléments $0$, $1$ et $2$ vérifient l'inégalité, soit $3$ éléments au total.

**Étape 3 — Vérifier.**
L'élément $3$ est le seul à ne pas convenir, donc $4 - 1 = 3$ éléments conviennent bien.

> **Conclusion.** Le nombre d'éléments est $\boxed{3}$.`,
    r`**Étape 1 — Résoudre l'équation $x^2 = 9$.**
On sait que $x^2 = 9$ équivaut à $x = 3$ ou $x = -3$. Il y a donc deux réels qui vérifient cette équation.

**Étape 2 — Interpréter le quantificateur $\exists!$.**
La proposition « $\exists!\, x \in \mathbb{R},\ x^2 = 9$ » affirme qu'il existe un unique réel $x$ tel que $x^2 = 9$. Comme $3$ et $-3$ sont deux réels distincts qui conviennent, l'unicité est fausse.

**Étape 3 — Éliminer les autres propositions.**
A est faux car les deux solutions existent. B est faux : $x$ est une variable muette de la proposition quantifiée, on ne peut pas la restreindre à $x \ge 0$. C est faux car $x = 3$ vérifie bien $x^2 = 9$.

> **Conclusion.** La bonne réponse est la proposition D : « Fausse car deux réels vérifient $x^2 = 9$ ».`,
    r`**Étape 1 — Examiner chaque proposition sur $E = \{1\,;\,2\,;\,3\,;\,4\}$.**
- A : pour tous les éléments $1, 2, 3, 4$ de $E$, on a bien $x \le 4$. A est vraie.
- B : $5$ n'appartient pas à $E$, donc aucun élément de $E$ n'est égal à $5$. B est fausse.
- D : $x = 1$ appartient à $E$ et vérifie $1 < 2$, donc « $\forall x \in E,\ x \ge 2$ » est fausse.

**Étape 2 — Examiner l'unicité dans C.**
L'équation $x^2 = 4$ a pour solutions $2$ et $-2$. Seul $2$ appartient à $E$ ; comme $-2 \notin E$, il y a exactement un élément de $E$ qui vérifie $x^2 = 4$. C est donc vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in E,\ x \le 4$ » et la proposition C : « $\exists!\, x \in E,\ x^2 = 4$ ».`,
    r`**Étape 1 — Résoudre l'équation dans $\mathbb{R}$.**
On a $x^2 = 4$ si et seulement si $x = 2$ ou $x = -2$.

**Étape 2 — Vérifier l'appartenance à $E$.**
L'ensemble considéré est $E = \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$. Les deux solutions $2$ et $-2$ appartiennent bien à $E$.

**Étape 3 — Compter.**
Il y a donc exactement deux éléments de $E$ qui vérifient $x^2 = 4$.

> **Conclusion.** Le nombre d'éléments est $\boxed{2}$.`,
    r`**Étape 1 — Distinguer exemple et démonstration.**
Pour démontrer un énoncé universel « $\forall x \in \mathbb{R},\ P(x)$ », il faut raisonner sur un réel $x$ quelconque, et non se contenter de vérifier $P(x)$ pour quelques valeurs particulières.

**Étape 2 — Évaluer les justifications proposées.**
- A : vérifier l'inégalité pour $x = 0$ ne prouve rien pour les autres réels. Ce n'est qu'un exemple.
- C : de même, le cas $x = 1$ ne permet pas de conclure pour tout réel $x$.
- D : l'affirmation « il existe un réel $x$ tel que $x^2 + 1 > 0$ » est vraie, mais c'est un énoncé d'existence $\exists$, qui ne démontre pas l'énoncé universel $\forall$.
- B : pour tout réel $x$, un carré est positif ou nul, donc $x^2 \ge 0$, puis en ajoutant $1$ aux deux membres on obtient $x^2 + 1 \ge 1 > 0$. Ce raisonnement valable pour $x$ quelconque démontre bien l'énoncé.

**Étape 3 — Conclure.**
La seule justification correcte est B.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, $x^2 \ge 0$ donc $x^2 + 1 \ge 1 > 0$. ».`,
    r`**Étape 1 — Étudier l'équation $n^2 = n$.**
On a $n^2 = n \Leftrightarrow n^2 - n = 0 \Leftrightarrow n(n-1) = 0 \Leftrightarrow n = 0$ ou $n = 1$. Ces deux entiers appartiennent à $\mathbb{N}$. Il existe donc au moins un entier naturel tel que $n^2 = n$ : A est vraie. Comme il y en a deux, l'unicité est fausse : C est fausse.

**Étape 2 — Étudier l'inégalité $n^2 \ge n$.**
Pour tout entier naturel $n$, on a $n^2 - n = n(n-1)$. Si $n = 0$, ce produit vaut $0$ ; si $n \ge 1$, alors $n > 0$ et $n - 1 \ge 0$, donc le produit est positif ou nul. Ainsi $n^2 - n \ge 0$, c'est-à-dire $n^2 \ge n$, pour tout $n \in \mathbb{N}$ : B est vraie.

**Étape 3 — Examiner D.**
Pour $n = 0$, on a $n^2 = 0$ et $n = 0$, donc $n^2 > n$ est faux. L'énoncé universel D est donc faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\exists n \in \mathbb{N},\ n^2 = n$ » et la proposition B : « $\forall n \in \mathbb{N},\ n^2 \ge n$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $2x + 3 = 0$ équivaut à $2x = -3$, puis à $x = -\frac{3}{2}$. Il y a donc un réel qui vérifie l'équation.

**Étape 2 — Vérifier l'unicité.**
Si un réel $x$ vérifie $2x + 3 = 0$, alors en retranchant $3$ puis en divisant par $2$ (qui est non nul), on obtient nécessairement $x = -\frac{3}{2}$. Il n'y a donc pas d'autre solution.

**Étape 3 — Conclure.**
La proposition « $\exists!\, x \in \mathbb{R},\ 2x + 3 = 0$ » est vraie : la solution existe et elle est unique.

> **Conclusion.** La réponse est « vraie ».`,
    r`**Étape 1 — Traduire l'annonce du professeur.**
« Il existe un unique élève qui a obtenu la note maximale » se traduit par $\exists!\, x,\ P(x)$, où $P(x)$ signifie « l'élève $x$ a obtenu la note maximale ». Cela impose deux conditions : existence (au moins un élève a la note maximale) et unicité (un seul élève l'a obtenue).

**Étape 2 — Examiner chaque situation.**
- A : aucun élève n'a la note maximale : l'existence n'est pas satisfaite, l'annonce est fausse.
- B : tous les élèves ont la note maximale : l'existence est satisfaite, mais pas l'unicité dès que la classe compte plusieurs élèves ; l'annonce est fausse.
- D : au moins deux élèves ont la note maximale : l'unicité n'est pas satisfaite, l'annonce est fausse.
- C : exactement un élève a obtenu la note maximale : l'existence et l'unicité sont satisfaites, l'annonce est vraie.

**Étape 3 — Conclure.**
Seule la situation C rend l'annonce vraie.

> **Conclusion.** La bonne réponse est la proposition C : « Exactement un élève a obtenu la note maximale. ».`,
    r`**Étape 1 — Résoudre l'équation dans $\mathbb{R}$.**
On a $n^2 = 16 \Leftrightarrow n = 4$ ou $n = -4$.

**Étape 2 — Restreindre aux entiers naturels.**
L'énoncé demande de compter les entiers naturels $n$, c'est-à-dire les entiers $n \ge 0$. Le nombre $-4$ n'est pas un entier naturel ; seul $4$ convient.

**Étape 3 — Compter.**
Il y a donc un seul entier naturel $n$ vérifiant $n^2 = 16$ (et la proposition $\exists!\, n \in \mathbb{N},\ n^2 = 16$ est vraie).

> **Conclusion.** Le nombre d'entiers naturels est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre l'équation $x^2 - 3x + 2 = 0$.**
On factorise : $x^2 - 3x + 2 = (x-1)(x-2)$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $P(x)$ équivaut à $x = 1$ ou $x = 2$.

**Étape 2 — Évaluer les propositions.**
- A : $x = 1$ vérifie $P(1) = 0$, donc il existe un réel vérifiant $P(x)$ : A est vraie.
- B : il y a deux réels distincts $1$ et $2$ qui vérifient $P(x)$, donc l'unicité est fausse : B est fausse.
- C : $P(0) = 2 \neq 0$, donc $P(x)$ n'est pas vraie pour tout réel $x$ : C est fausse.
- D : les solutions sont exactement $1$ et $2$ d'après la factorisation : D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\exists x \in \mathbb{R},\ P(x)$ » et la proposition D : « Les réels $x$ tels que $P(x)$ sont exactement $1$ et $2$. ».`,
    r`**Étape 1 — Étudier le cas où $a \neq 0$.**
Si $a \neq 0$, l'équation $ax + 1 = 0$ équivaut à $ax = -1$, puis à $x = -\frac{1}{a}$. Il y a alors une solution et une seule : la proposition $\exists!\, x \in \mathbb{R},\ ax + 1 = 0$ est vraie.

**Étape 2 — Étudier le cas $a = 0$.**
Si $a = 0$, l'équation devient $0 \times x + 1 = 0$, c'est-à-dire $1 = 0$, ce qui est impossible. Il n'y a donc aucune solution : la proposition $\exists!$ est fausse (l'existence n'est pas satisfaite).

**Étape 3 — Compter les valeurs de $a$.**
La proposition est fausse uniquement pour $a = 0$, donc pour une seule valeur de $a$.

> **Conclusion.** Le nombre de valeurs de $a$ est $\boxed{1}$.`,
    r`**Étape 1 — Discuter selon le signe de $a$.**
L'équation $x^2 = a$ a des solutions réelles seulement si $a \ge 0$, car un carré est toujours positif ou nul.
- Si $a < 0$, il n'y a aucune solution : $\exists!$ est fausse.
- Si $a > 0$, l'équation équivaut à $x = \sqrt{a}$ ou $x = -\sqrt{a}$. Ces deux nombres sont distincts puisque $a > 0$, donc il y a deux solutions : l'unicité échoue et $\exists!$ est fausse.
- Si $a = 0$, l'équation devient $x^2 = 0$, qui a pour unique solution $x = 0$ : $\exists!$ est vraie.

**Étape 2 — Conclure sur les valeurs de $a$.**
La seule valeur de $a$ pour laquelle la proposition est vraie est $a = 0$.

**Étape 3 — Éliminer les autres propositions.**
B est faux car pour $a > 0$ il y a deux solutions ; C est faux pour la même raison dès que $a > 0$ ; D est faux car pour $a = -1$ il n'y a aucune solution.

> **Conclusion.** La bonne réponse est la proposition A : « $a = 0$ ».`,
    r`**Étape 1 — Résoudre l'équation dans $\mathbb{Z}$.**
On a $n^2 = 25 \Leftrightarrow n = 5$ ou $n = -5$. Les deux nombres $5$ et $-5$ sont des entiers relatifs, donc appartiennent à $\mathbb{Z}$.

**Étape 2 — Examiner l'unicité.**
La proposition « $\exists!\, n \in \mathbb{Z},\ n^2 = 25$ » exige qu'il existe un unique entier relatif solution. Or il y en a deux, $5$ et $-5$, qui sont distincts. L'unicité est donc fausse.

**Étape 3 — Conclure.**
La proposition est fausse dans $\mathbb{Z}$ (alors qu'elle serait vraie dans $\mathbb{N}$, où seule la solution positive $5$ est retenue).

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Poser un changement de variable.**
L'équation $x^4 - 5x^2 + 4 = 0$ est une équation bicarrée. On pose $t = x^2$, avec $t \ge 0$ puisque $t$ est un carré de réel. L'équation devient $t^2 - 5t + 4 = 0$.

**Étape 2 — Résoudre l'équation en $t$.**
On remarque que $1$ et $4$ ont pour somme $5$ et pour produit $4$, donc $t^2 - 5t + 4 = (t-1)(t-4)$. Les solutions sont $t = 1$ et $t = 4$, qui sont bien positives ou nulles.

**Étape 3 — Revenir à $x$ et compter.**
- $t = 1$ donne $x^2 = 1$, donc $x = 1$ ou $x = -1$ : deux solutions.
- $t = 4$ donne $x^2 = 4$, donc $x = 2$ ou $x = -2$ : deux solutions.

Les quatre réels $1$, $-1$, $2$ et $-2$ sont distincts et vérifient tous l'équation : il y a donc $4$ solutions réelles.

> **Conclusion.** Le nombre de réels solutions est $\boxed{4}$.`,
  ],
  "2nde-logique-p3-s2": [
    r`**Étape 1 — Appliquer la règle de négation du quantificateur universel.**
La négation de « $\forall x \in \mathbb{R},\ P(x)$ » est « $\exists x \in \mathbb{R},\ \overline{P(x)}$ » : on échange $\forall$ et $\exists$, puis on nie la propriété. Ici $P(x)$ est $x^2 \ge 0$.

**Étape 2 — Nier l'inégalité.**
La négation de $x^2 \ge 0$ est $x^2 < 0$ (et non $x^2 \le 0$ : la négation de « supérieur ou égal » est « strictement inférieur »). La négation est donc $\exists x \in \mathbb{R},\ x^2 < 0$.

**Étape 3 — Éliminer les autres propositions.**
B garde le quantificateur $\forall$ : c'est faux. C garde l'inégalité large $\le$ au lieu de $<$ : c'est faux. D échange $\forall$ en $\forall$ et nie mal l'inégalité : c'est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\ x^2 < 0$ ».`,
    r`**Étape 1 — Rappeler la règle de négation.**
La négation de « il existe $x \in E$ tel que $P(x)$ » est « pour tout $x \in E$, non $P(x)$ ». On échange donc $\exists$ en $\forall$ et on nie la propriété.

**Étape 2 — Identifier le groupe de mots.**
Le quantificateur $\forall$ se lit « pour tout » (ou « pour tous », « quel que soit »). La phrase complète est : « pour tout $x \in E$, $\overline{P(x)}$ ».

**Étape 3 — Vérifier sur un exemple.**
« Il existe un réel positif » a pour négation « pour tout réel, le réel n'est pas positif ». Le groupe de mots attendu est bien « pour tout ».

> **Conclusion.** La réponse est « pour tout ».`,
    r`**Étape 1 — Appliquer la règle de négation de $\exists$.**
La négation de « $\exists x \in \mathbb{R},\ Q(x)$ » est « $\forall x \in \mathbb{R},\ \overline{Q(x)}$ ». Ici $Q(x)$ est l'égalité $x^2 = -1$.

**Étape 2 — Nier l'égalité.**
La négation de $x^2 = -1$ est $x^2 \neq -1$. La négation de la proposition est donc $\forall x \in \mathbb{R},\ x^2 \neq -1$.

**Étape 3 — Éliminer les autres propositions.**
A ne change pas l'égalité : c'est faux. C garde le quantificateur $\exists$ : c'est faux. D remplace $-1$ par $1$ : c'est faux. (Remarquons que la proposition de départ est fausse, donc sa négation est vraie, ce qui est cohérent.)

> **Conclusion.** La bonne réponse est la proposition B : « $\forall x \in \mathbb{R},\ x^2 \neq -1$ ».`,
    r`**Étape 1 — Écrire la négation de la proposition.**
La négation de « $\exists x \in \mathbb{R},\ x > 3$ » s'obtient en échangeant $\exists$ en $\forall$ et en niant $x > 3$. Or la négation de $x > 3$ est $x \le 3$. On obtient donc $\forall x \in \mathbb{R},\ x \le 3$.

**Étape 2 — Reconnaître les écritures équivalentes.**
L'écriture $\forall x \in \mathbb{R},\ \text{non}(x > 3)$ est exactement la traduction de « pour tout réel $x$, la propriété $x > 3$ est fausse », donc elle est équivalente à $\forall x \in \mathbb{R},\ x \le 3$. A et C sont donc correctes.

**Étape 3 — Éliminer les autres propositions.**
B remplace $x \le 3$ par $x < 3$, ce qui oublie le cas $x = 3$ : c'est faux. D garde le quantificateur $\exists$ au lieu de $\forall$ : c'est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in \mathbb{R},\ x \le 3$ » et la proposition C : « $\forall x \in \mathbb{R},\ \text{non}(x > 3)$ ».`,
    r`**Étape 1 — Vérifier la négation écrite.**
La négation de « $\forall x \in \mathbb{R},\ x^2 \ge 1$ » est bien « $\exists x \in \mathbb{R},\ x^2 < 1$ » : on a échangé $\forall$ et $\exists$, puis nié $x^2 \ge 1$ en $x^2 < 1$.

**Étape 2 — Chercher un réel qui la vérifie.**
Prenons $x = 0$. Alors $x^2 = 0$ et $0 < 1$, donc la propriété $x^2 < 1$ est vraie pour ce réel $x$. L'existence est ainsi démontrée.

**Étape 3 — Conclure.**
La négation est donc une proposition vraie. On en déduit d'ailleurs que la proposition universelle de départ, « $\forall x \in \mathbb{R},\ x^2 \ge 1$ », est fausse, le réel $0$ étant un contre-exemple.

> **Conclusion.** La réponse est « vraie ».`,
    r`**Étape 1 — Échanger le quantificateur.**
La négation de « $\forall x \in \mathbb{R},\ P(x)$ » est « $\exists x \in \mathbb{R},\ \overline{P(x)}$ ». Ici $P(x)$ est $x + 1 > 0$.

**Étape 2 — Nier l'inégalité.**
La négation de $x + 1 > 0$ est $x + 1 \le 0$. La négation cherchée est donc $\exists x \in \mathbb{R},\ x + 1 \le 0$.

**Étape 3 — Éliminer les autres propositions.**
A conserve $\forall$ : c'est faux. B utilise $<$ au lieu de $\le$ : c'est faux, car $x = -1$ annule $x + 1$ et vérifie $x + 1 \le 0$ sans vérifier $x + 1 < 0$. D utilise $\ge$ au lieu de $\le$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x \in \mathbb{R},\ x + 1 \le 0$ ».`,
    r`**Étape 1 — Énoncer les deux règles.**
Pour une propriété $P(x)$ définie sur $E$ :
- la négation de $\forall x \in E,\ P(x)$ est $\exists x \in E,\ \overline{P(x)}$ ;
- la négation de $\exists x \in E,\ P(x)$ est $\forall x \in E,\ \overline{P(x)}$.
Les affirmations A et B sont donc correctes, et la règle générale est bien « échanger $\forall$ et $\exists$, puis nier $P(x)$ » : D est correcte.

**Étape 2 — Repérer l'erreur de C.**
C conserve le quantificateur $\forall$ dans la négation de $\forall x \in E,\ P(x)$. Or « pour tout $x$, non $P(x)$ » n'est pas la négation de « pour tout $x$, $P(x)$ » : la négation doit affirmer l'existence d'un $x$ où $P(x)$ est fausse. C est donc fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de $\forall x \in E,\ P(x)$ est $\exists x \in E,\ \overline{P(x)}$. », la proposition B : « La négation de $\exists x \in E,\ P(x)$ est $\forall x \in E,\ \overline{P(x)}$. » et la proposition D : « Nier une proposition quantifiée revient à échanger $\forall$ et $\exists$, puis à nier la propriété $P(x)$. ».`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
Un contre-exemple à « $\forall x \in E,\ x^2 \le 9$ » est un élément $x$ de $E$ pour lequel l'inégalité $x^2 \le 9$ est fausse, c'est-à-dire tel que $x^2 > 9$.

**Étape 2 — Tester les quatre éléments de $E$.**
- $x = 1$ : $1^2 = 1 \le 9$, ce n'est pas un contre-exemple.
- $x = 2$ : $2^2 = 4 \le 9$, ce n'est pas un contre-exemple.
- $x = 3$ : $3^2 = 9 \le 9$, ce n'est pas un contre-exemple (l'inégalité est large).
- $x = 4$ : $4^2 = 16 > 9$, donc $4$ est un contre-exemple.

**Étape 3 — Compter.**
Un seul élément de $E$, à savoir $x = 4$, fournit un contre-exemple.

> **Conclusion.** Le nombre de contre-exemples est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la négation de l'énoncé universel.**
La négation de « $\forall x \in \mathbb{R},\ x^2 > x$ » est « $\exists x \in \mathbb{R},\ x^2 \le x$ » : on échange $\forall$ et $\exists$, puis on nie l'inégalité stricte $>$ en l'inégalité large $\le$. Pour prouver que l'énoncé de départ est faux, il faut donc démontrer cette proposition d'existence, c'est-à-dire exhiber un réel tel que $x^2 \le x$.

**Étape 2 — Éliminer les autres propositions.**
A affirme une inégalité pour tout réel, ce qui est beaucoup trop fort (et faux, par exemple pour $x = 2$, $4 > 2$). B est la négation de « $\forall x,\ x^2 \le x$ », pas celle de l'énoncé proposé. C est fausse, par exemple $0^2 = 0$ mais $2^2 = 4 \neq 2$.

**Étape 3 — Vérifier que D convient.**
La proposition D est vraie : pour $x = 0$, on a $0^2 = 0 \le 0$. Le réel $0$ est donc un contre-exemple à « $\forall x \in \mathbb{R},\ x^2 > x$ », ce qui prouve que celle-ci est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Il existe un réel $x$ tel que $x^2 \le x$. ».`,
    r`**Étape 1 — Lire la proposition.**
La proposition « $\forall x \in \mathbb{R},\ x^2 \neq 2$ » affirme qu'aucun réel n'a pour carré $2$.

**Étape 2 — Chercher un contre-exemple.**
Le réel $\sqrt{2}$ existe et vérifie $(\sqrt{2})^2 = 2$. Il ne vérifie donc pas $x^2 \neq 2$.

**Étape 3 — Conclure.**
Un contre-exemple suffit à réfuter un énoncé universel : la proposition est fausse. On peut aussi le voir avec sa négation « $\exists x \in \mathbb{R},\ x^2 = 2$ », qui est vraie.

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Appliquer la règle de négation.**
La négation de « $\forall n \in \mathbb{N},\ P(n)$ » est « $\exists n \in \mathbb{N},\ \overline{P(n)}$ », où $P(n)$ est « $n^2 + n$ est pair ». On échange donc $\forall$ en $\exists$ et on nie la propriété.

**Étape 2 — Nier « est pair ».**
Pour un entier, nier « $n^2 + n$ est pair » donne « $n^2 + n$ est impair » (un entier est soit pair, soit impair, pas les deux). La négation est donc « Il existe un entier naturel $n$ tel que $n^2 + n$ est impair ».

**Étape 3 — Éliminer les autres propositions.**
A conserve le quantificateur universel $\forall$ : c'est faux. C garde « pair » et $\exists$ : c'est faux. D est la proposition de départ elle-même, pas sa négation : c'est faux.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un entier naturel $n$ tel que $n^2 + n$ est impair. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la négation de $\forall x \in \mathbb{R},\ x \le x^2$ s'obtient en échangeant $\forall$ et $\exists$ et en niant $x \le x^2$ en $x > x^2$. On obtient bien $\exists x \in \mathbb{R},\ x > x^2$ : A est vraie. B : la négation de $\exists x \in \mathbb{R},\ x^2 < 0$ est $\forall x \in \mathbb{R},\ x^2 \ge 0$ (échange $\exists$ en $\forall$, négation de $<$ en $\ge$) : B est vraie.

**Étape 2 — Vérifier C.**
C propose de nier $\exists x \in \mathbb{R},\ x^2 = 2$ en $\exists x \in \mathbb{R},\ x^2 \neq 2$. Le quantificateur n'a pas été échangé : c'est une erreur. La négation correcte serait $\forall x \in \mathbb{R},\ x^2 \neq 2$. C est fausse.

**Étape 3 — Vérifier D.**
D : la négation de $\forall x \in \mathbb{R},\ x^2 \neq -1$ s'obtient en échangeant $\forall$ et $\exists$ et en niant $x^2 \neq -1$ en $x^2 = -1$. On obtient $\exists x \in \mathbb{R},\ x^2 = -1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de « $\forall x \in \mathbb{R},\ x \le x^2$ » est « $\exists x \in \mathbb{R},\ x > x^2$ ». », la proposition B : « La négation de « $\exists x \in \mathbb{R},\ x^2 < 0$ » est « $\forall x \in \mathbb{R},\ x^2 \ge 0$ ». » et la proposition D : « La négation de « $\forall x \in \mathbb{R},\ x^2 \neq -1$ » est « $\exists x \in \mathbb{R},\ x^2 = -1$ ». ».`,
    r`**Étape 1 — Écrire la négation de l'énoncé.**
La négation de « $\forall x \in \mathbb{R},\ x^2 \ge x$ » est « $\exists x \in \mathbb{R},\ x^2 < x$ » : on échange $\forall$ et $\exists$, et on nie $x^2 \ge x$ en $x^2 < x$.

**Étape 2 — Chercher un réel qui la vérifie.**
Prenons $x = \frac{1}{2}$. Alors $x^2 = \frac{1}{4}$ et $\frac{1}{4} < \frac{1}{2}$, donc $x^2 < x$ est vrai pour ce réel. La proposition d'existence est donc vraie.

**Étape 3 — Conclure.**
La négation est vraie : l'énoncé universel de départ est donc faux, le réel $\frac{1}{2}$ étant un contre-exemple. Remarquons que $x = 0$ ne conviendrait pas, car $0^2 = 0$ donne l'égalité et non l'inégalité stricte $x^2 < x$.

> **Conclusion.** La réponse est « vraie ».`,
    r`**Étape 1 — Écrire la règle de négation.**
La négation de « $\forall x \in \mathbb{R},\ f(x) \ge 2$ » est « $\exists x \in \mathbb{R},\ f(x) < 2$ ». On échange le quantificateur universel en quantificateur existentiel et on nie l'inégalité large $\ge$ en inégalité stricte $<$.

**Étape 2 — Comparer avec les autres propositions.**
- A garde $\forall$ : c'est faux.
- B utilise $f(x) \le 2$ au lieu de $f(x) < 2$ : c'est faux (la négation de $\ge$ est $<$, pas $\le$).
- D est exactement la proposition de départ : ce n'est pas sa négation.

**Étape 3 — Vérifier la cohérence.**
On a $f(x) = x^2 - 2x + 3 = (x-1)^2 + 2 \ge 2$ pour tout réel $x$, donc la proposition de départ est vraie et sa négation $\exists x \in \mathbb{R},\ f(x) < 2$ est fausse. C est bien la négation formelle attendue.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x \in \mathbb{R},\ f(x) < 2$ ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
On a $x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x-2)^2 + 1$.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $(x-2)^2 \ge 0$, donc en ajoutant $1$, $(x-2)^2 + 1 \ge 1 > 0$. Ainsi l'inégalité $x^2 - 4x + 5 > 0$ est vraie pour tout réel $x$.

**Étape 3 — Conclure sur les contre-exemples.**
La proposition $R$ est vraie pour tous les réels ; il n'existe donc aucun réel $x$ qui la rende fausse. Le nombre de contre-exemples est nul.

> **Conclusion.** Le nombre de contre-exemples est $\boxed{0}$.`,
    r`**Étape 1 — Étudier A et B.**
A : si $x \in [-2\,;\,2]$, alors $x^2 \le 4$ (le carré est croissant sur les réels positifs et décroissant sur les négatifs, et aux bornes $(-2)^2 = 2^2 = 4$). Donc $\forall x \in [-2\,;\,2],\ P(x)$ est vraie : A est vraie. B : prenons $x = 3$ ; alors $x^2 = 9 > 4$, donc $\overline{P(3)}$ est vraie. Il existe un réel tel que $\overline{P(x)}$ : B est vraie.

**Étape 2 — Étudier C.**
Pour $x = 3$, $x^2 = 9 > 4$, donc $P(3)$ est fausse. L'énoncé $\forall x \in \mathbb{R},\ P(x)$ est faux : C est fausse.

**Étape 3 — Étudier D.**
La négation de $\exists x \in \mathbb{R},\ P(x)$ est $\forall x \in \mathbb{R},\ \overline{P(x)}$, et non $\exists x \in \mathbb{R},\ \overline{P(x)}$ : le quantificateur doit être échangé. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\forall x \in [-2\,;\,2],\ P(x)$ » et la proposition B : « $\exists x \in \mathbb{R},\ \overline{P(x)}$ ».`,
    r`**Étape 1 — Résoudre l'inéquation $P(x)$ ou sa négation.**
On factorise $x^2 - 2x - 3 = (x+1)(x-3)$. Le trinôme est du signe de $a = 1 > 0$ à l'extérieur des racines $-1$ et $3$, et négatif ou nul entre les racines. Ainsi $P(x)$ est vraie pour $x \in [-1\,;\,3]$, et $\overline{P(x)}$ est vraie pour $x < -1$ ou $x > 3$.

**Étape 2 — Tester les entiers de $E$.**
Les entiers de $E$ sont $-3, -2, -1, 0, 1, 2, 3$.
- $x = -3$ et $x = -2$ vérifient $x < -1$, donc $\overline{P(x)}$ est vraie.
- $x = -1, 0, 1, 2, 3$ appartiennent à $[-1\,;\,3]$, donc $P(x)$ est vraie et $\overline{P(x)}$ est fausse.

**Étape 3 — Compter.**
Il y a donc exactement $2$ entiers de $E$ qui vérifient $\overline{P(x)}$.

> **Conclusion.** Le nombre d'entiers est $\boxed{2}$.`,
    r`**Étape 1 — Nier le quantificateur extérieur.**
La négation de « $\exists x \in \mathbb{R},\ Q(x)$ », où $Q(x)$ est « $\forall y \in \mathbb{R},\ x + y = 0$ », est « $\forall x \in \mathbb{R},\ \overline{Q(x)}$ ».

**Étape 2 — Nier le quantificateur intérieur.**
Or $\overline{Q(x)}$ est la négation de « $\forall y \in \mathbb{R},\ x + y = 0$ », soit « $\exists y \in \mathbb{R},\ x + y \neq 0$ » : on échange $\forall$ en $\exists$ et on nie l'égalité en une inégalité stricte.

**Étape 3 — Assembler et éliminer les autres propositions.**
En regroupant, la négation est $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \neq 0$. B a gardé $\exists x$ au début : c'est faux. C nie aussi le quantificateur intérieur en $\forall$ : c'est faux. D ne nie pas l'égalité et garde $\exists x$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \neq 0$ ».`,
    r`**Étape 1 — Vérifier la forme de la négation.**
La négation de « $\exists x \in \mathbb{R},\ x^2 = 4$ » est bien « $\forall x \in \mathbb{R},\ x^2 \neq 4$ » : on a échangé $\exists$ en $\forall$ et nié l'égalité.

**Étape 2 — Chercher un contre-exemple à cette négation.**
Prenons $x = 2$. Alors $x^2 = 4$, donc la propriété $x^2 \neq 4$ est fausse pour $x = 2$. La proposition universelle « $\forall x \in \mathbb{R},\ x^2 \neq 4$ » est donc fausse.

**Étape 3 — Conclure.**
La négation est fausse, ce qui est cohérent avec le fait que la proposition de départ « $\exists x \in \mathbb{R},\ x^2 = 4$ » est vraie (le réel $2$ convient).

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Trouver les contre-exemples éventuels.**
Un contre-exemple à « $\forall x \in [-4\,;\,4],\ x^2 \ge 2x$ » est un réel $x$ de $[-4\,;\,4]$ tel que $x^2 < 2x$. On résout donc $x^2 - 2x < 0$, soit $x(x-2) < 0$. Le produit est négatif lorsque $x$ est strictement compris entre les racines $0$ et $2$ : $x \in ]0\,;\,2[$.

**Étape 2 — Restreindre aux entiers de $[-4\,;\,4]$.**
Les entiers de $[-4\,;\,4]$ sont $-4, -3, -2, -1, 0, 1, 2, 3, 4$. Le seul entier strictement compris entre $0$ et $2$ est $x = 1$.

**Étape 3 — Vérifier.**
Pour $x = 1$, $x^2 = 1$ et $2x = 2$, donc $1 < 2$ : $1$ est bien un contre-exemple. Pour $x = 0$ ou $x = 2$, il y a égalité, l'inégalité large $x^2 \ge 2x$ est vraie, donc ce ne sont pas des contre-exemples. Pour les autres entiers, l'inégalité est vraie aussi.

> **Conclusion.** Le nombre d'entiers contre-exemples est $\boxed{1}$.`,
  ],
  "2nde-logique-p3-s3": [
    r`**Étape 1 — Identifier le type d'inégalité.**
La proposition « $x \le 3$ » est une inégalité large : elle est vraie lorsque $x$ est strictement inférieur à $3$ ou égal à $3$.

**Étape 2 — Nier l'inégalité.**
Le contraire de « $x$ est inférieur ou égal à $3$ » est « $x$ est strictement supérieur à $3$ », c'est-à-dire $x > 3$. La négation de $\le$ est donc $>$ (inégalité stricte dans l'autre sens).

**Étape 3 — Éliminer les autres propositions.**
A exclut le cas $x > 3$ et garde le mauvais sens : c'est faux. C, $x \ge 3$, est vrai pour $x = 3$ alors que $x \le 3$ l'est aussi : ce n'est pas le contraire. D, $x \neq 3$, laisse passer $x = 0$, qui vérifie $x \le 3$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $x > 3$ ».`,
    r`**Étape 1 — Rappeler la règle de négation.**
Pour des réels $x$ et $a$, la négation de $x < a$ est $x \ge a$ : on inverse le sens de l'inégalité et on rend l'inégalité large (le cas d'égalité est l'exact contraire de « strictement inférieur »).

**Étape 2 — Appliquer avec $a = 2$.**
La négation de « $x < 2$ » est donc « $x \ge 2$ ».

**Étape 3 — Vérifier par les cas.**
Si $x < 2$, la proposition $x \ge 2$ est fausse ; si $x \ge 2$, elle est vraie. Les deux propositions sont bien toujours opposées. L'affirmation proposée est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier l'inégalité et son sens.**
La proposition « $x > -2$ » est une inégalité stricte : elle est vraie pour les réels strictement plus grands que $-2$.

**Étape 2 — Nier.**
La négation de $x > -2$ est $x \le -2$ : on inverse le sens de l'inégalité et on autorise l'égalité. Le signe du nombre $-2$ ne change pas la règle.

**Étape 3 — Éliminer les autres propositions.**
A, $x < -2$, oublie le cas $x = -2$, qui rend pourtant $x > -2$ faux. B, $x \ge -2$, est vrai pour $x = 0$, qui vérifie aussi $x > -2$ : ce n'est pas la négation. D, $x = -2$, ne couvre pas les réels plus petits que $-2$ : c'est faux.

> **Conclusion.** La bonne réponse est la proposition C : « $x \le -2$ ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
Pour deux propositions $P$ et $Q$, la négation de la conjonction « $P$ et $Q$ » est la disjonction des négations :
$$\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}.$$
L'option A est donc correcte.

**Étape 2 — Traduire en langage courant.**
« $\overline{P}$ ou $\overline{Q}$ » signifie que $P$ est fausse ou que $Q$ est fausse, c'est-à-dire qu'au moins l'une des deux propositions $P$ ou $Q$ est fausse. L'option D est donc correcte aussi.

**Étape 3 — Éliminer les autres propositions.**
B affirme que les deux sont fausses simultanément : c'est trop fort, comme le montre $P$ fausse et $Q$ vraie, où « $P$ et $Q$ » est fausse sans que $Q$ le soit. C est la négation de « $P$ ou $Q$ », pas celle de « $P$ et $Q$ ».

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{P}$ ou $\overline{Q}$ » et la proposition D : « Au moins l'une des propositions $P$ ou $Q$ est fausse. ».`,
    r`**Étape 1 — Écrire la négation de la proposition.**
La négation de « $x > 0$ » est « $x \le 0$ » : on inverse le sens et on autorise l'égalité.

**Étape 2 — Tester chaque nombre de la liste.**
- $-3 \le 0$ : vrai.
- $-1 \le 0$ : vrai.
- $0 \le 0$ : vrai (inégalité large).
- $2 \le 0$ : faux.
- $4 \le 0$ : faux.

**Étape 3 — Compter.**
Les nombres qui vérifient la négation sont $-3$, $-1$ et $0$, soit $3$ nombres.

> **Conclusion.** Le nombre de nombres qui conviennent est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
La négation de la disjonction « $P$ ou $Q$ » est la conjonction des négations :
$$\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}.$$
La proposition « $\overline{P}$ et $\overline{Q}$ » est donc la bonne négation.

**Étape 2 — Éliminer les autres propositions.**
B, « $\overline{P}$ ou $\overline{Q}$ », est la négation de « $P$ et $Q$ », pas celle de « $P$ ou $Q$ » : c'est faux. C, « $P$ et $Q$ », n'est pas la négation de la disjonction (prendre $P$ fausse et $Q$ fausse). D : si $P$ est vraie et $Q$ fausse, alors $\overline{P}$ est fausse donc l'implication $\overline{P} \Rightarrow \overline{Q}$ est vraie, alors que « $P$ ou $Q$ » est vraie et sa négation fausse : ce n'est pas équivalent.

**Étape 3 — Vérifier avec un cas.**
Si $P$ et $Q$ sont toutes deux fausses, « $P$ ou $Q$ » est fausse donc sa négation est vraie, et « $\overline{P}$ et $\overline{Q}$ » est vraie aussi. Si l'une au moins est vraie, les deux membres sont faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\overline{P}$ et $\overline{Q}$ ».`,
    r`**Étape 1 — Traduire « $1 < x \le 4$ » par une conjonction.**
On a $1 < x \le 4$ si et seulement si $1 < x$ et $x \le 4$. La négation est donc la disjonction des négations : « non($1 < x$) ou non($x \le 4$) ».

**Étape 2 — Nier chaque inégalité.**
La négation de $1 < x$ est $x \le 1$. La négation de $x \le 4$ est $x > 4$. On obtient donc $x \le 1$ ou $x > 4$. L'option A est correcte, et l'option C, qui écrit la même chose sans simplifier, l'est aussi.

**Étape 3 — Éliminer les autres propositions.**
B est impossible : aucun réel ne peut vérifier à la fois $x \le 1$ et $x > 4$. D remplace $x \le 1$ par $x < 1$ et $x > 4$ par $x \ge 4$ : les bornes sont mal traitées, par exemple $x = 1$ vérifie la négation (car $1 < x$ est faux) mais pas D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \le 1$ ou $x > 4$ » et la proposition C : « $\text{non}(1 < x)$ ou $\text{non}(x \le 4)$ ».`,
    r`**Étape 1 — Appliquer la loi de De Morgan.**
La proposition est la disjonction de $A$ : « $x \le 2$ » et de $B$ : « $x > 5$ ». Sa négation est la conjonction des négations : $\overline{A}$ et $\overline{B}$.

**Étape 2 — Nier chaque inégalité.**
La négation de $x \le 2$ est $x > 2$. La négation de $x > 5$ est $x \le 5$. La négation cherchée est donc « $x > 2$ et $x \le 5$ ».

**Étape 3 — Éliminer les autres propositions et vérifier.**
A garde « ou » au lieu de « et » : c'est faux. C utilise $x \ge 2$ et $x < 5$, ce qui exclut à tort $x = 5$ et inclut à tort $x = 2$. D est la conjonction des deux inégalités de départ, pas leur négation. La réponse correcte « $2 < x \le 5$ » est bien le complément de $]-\infty\,;\,2] \cup ]5\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $x > 2$ et $x \le 5$ ».`,
    r`**Étape 1 — Nier l'encadrement.**
La proposition « $3 \le x \le 7$ » équivaut à « $3 \le x$ et $x \le 7$ ». Sa négation est donc « $x < 3$ ou $x > 7$ ».

**Étape 2 — Compter parmi les entiers de $1$ à $10$.**
Les entiers de $1$ à $10$ qui vérifient $x < 3$ sont $1$ et $2$. Ceux qui vérifient $x > 7$ sont $8, 9$ et $10$. La négation est vérifiée par $1, 2, 8, 9, 10$.

**Étape 3 — Vérifier par complémentaire.**
L'encadrement $3 \le x \le 7$ est vérifié par $3, 4, 5, 6, 7$, soit $5$ entiers sur les $10$ entiers de $1$ à $10$. Le complémentaire compte donc $10 - 5 = 5$ entiers, ce qui confirme le résultat.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{5}$.`,
    r`**Étape 1 — Traduire l'énoncé.**
La proposition de départ est $\forall e \in E,\ R(e)$ : pour tout élève $e$, $R(e)$ est vraie. C'est un énoncé universel.

**Étape 2 — Appliquer la règle de négation.**
La négation de $\forall e \in E,\ R(e)$ est $\exists e \in E,\ \text{non }R(e)$ : il existe au moins un élève qui n'a pas réussi. On échange $\forall$ en $\exists$ et on nie la propriété.

**Étape 3 — Comparer avec « aucun élève n'a réussi ».**
« Aucun élève n'a réussi » signifie $\forall e \in E,\ \text{non }R(e)$ : tous les élèves ont échoué. Ce n'est pas la même chose que « au moins un élève a échoué ». Le piège classique consiste à conserver $\forall$ en niant la propriété. La négation correcte est donc « au moins un élève n'a pas réussi », et non « aucun élève n'a réussi ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la règle de négation du $\forall$.**
La négation de « $\forall x \in \mathbb{R},\ f(x) \le 2$ » est « $\exists x \in \mathbb{R},\ \overline{f(x) \le 2}$ » : on échange le quantificateur universel en quantificateur existentiel, puis on nie la propriété.

**Étape 2 — Nier l'inégalité.**
La négation de $f(x) \le 2$ est $f(x) > 2$. On obtient donc : « Il existe un réel $x$ tel que $f(x) > 2$ ».

**Étape 3 — Éliminer les autres propositions.**
A conserve $\forall$ au lieu de $\exists$ : c'est faux. C utilise $f(x) \ge 2$, qui inclut le cas $f(x) = 2$ et ne nie donc pas $\le$ : c'est faux. D cumule les deux erreurs (quantificateur $\forall$ et inégalité $\ge$) : c'est faux.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un réel $x$ tel que $f(x) > 2$. ».`,
    r`**Étape 1 — Vérifier les trois premières affirmations.**
- Pour $x \le a$, le contraire est $x > a$ (inversion du sens, inégalité stricte) : A est correcte.
- Pour $a < x < b$, c'est-à-dire $a < x$ et $x < b$, la négation est $x \le a$ ou $x \ge b$ (De Morgan puis négation des inégalités strictes) : B est correcte.
- La négation de l'égalité $x = y$ est la différence $x \neq y$ : C est correcte.

**Étape 2 — Examiner l'affirmation sur les intervalles.**
Prenons l'intervalle $[1\,;\,4]$. Sa négation est l'ensemble des réels tels que $x < 1$ ou $x > 4$, c'est-à-dire $]-\infty\,;\,1[ \cup ]4\,;\,+\infty[$. C'est une réunion de deux intervalles, pas un intervalle. D est donc fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de « $x \le a$ » est « $x > a$ ». », la proposition B : « La négation de « $a < x < b$ » est « $x \le a$ ou $x \ge b$ ». » et la proposition C : « La négation de « $x = y$ » est « $x \neq y$ ». ».`,
    r`**Étape 1 — Écrire la négation de l'encadrement.**
La proposition « $2 \le x \le 5$ » équivaut à $2 \le x$ et $x \le 5$. Sa négation est $x < 2$ ou $x > 5$.

**Étape 2 — Tester $x = 6$.**
Pour $x = 6$, on a $6 < 2$ (faux) mais $6 > 5$ (vrai). Comme la négation est une disjonction (« ou »), il suffit qu'un des deux membres soit vrai : la négation est donc vérifiée pour $x = 6$.

**Étape 3 — Vérifier la cohérence.**
Le réel $6$ ne vérifie pas l'encadrement $2 \le 6 \le 5$ (car $6 \le 5$ est faux) ; il vérifie donc bien sa négation.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Décomposer l'encadrement.**
La proposition « $0 < x < 1$ » signifie « $0 < x$ et $x < 1$ ». Sa négation est donc « $x \le 0$ ou $x \ge 1$ », en appliquant la loi de De Morgan et la négation des inégalités strictes.

**Étape 2 — Identifier la bonne proposition.**
La proposition D, « $x \le 0$ ou $x \ge 1$ », est exactement la négation obtenue.

**Étape 3 — Éliminer les autres propositions.**
A, « $0 \ge x \ge 1$ », n'a aucun sens (il faudrait $x \le 0$ et $x \ge 1$ simultanément, ce qui est impossible). B, « $x < 0$ et $x > 1$ », est une conjonction impossible, et non la négation. C, « $0 \le x \le 1$ », inclut les bornes $0$ et $1$ et garde l'encadrement au lieu de le nier.

> **Conclusion.** La bonne réponse est la proposition D : « $x \le 0$ ou $x \ge 1$ ».`,
    r`**Étape 1 — Écrire la négation de l'encadrement.**
La proposition « $-1 < x^2 \le 4$ » équivaut à « $-1 < x^2$ et $x^2 \le 4$ ». Sa négation est « $x^2 \le -1$ ou $x^2 > 4$ ».

**Étape 2 — Simplifier.**
Pour tout réel $x$, $x^2 \ge 0$, donc l'inégalité $x^2 \le -1$ n'est jamais vérifiée. La négation équivaut donc simplement à $x^2 > 4$, c'est-à-dire $x < -2$ ou $x > 2$.

**Étape 3 — Compter les entiers de $-5$ à $5$.**
Les entiers $x$ tels que $x < -2$ sont $-5, -4, -3$ ; ceux tels que $x > 2$ sont $3, 4, 5$. Cela fait $3 + 3 = 6$ entiers. Vérification par complémentaire : l'encadrement initial est vérifié par $-2, -1, 0, 1, 2$, soit $5$ entiers sur $11$, et $11 - 5 = 6$.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la loi de De Morgan pour la disjonction : $\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}$. A est vraie. B est la loi de De Morgan pour la conjonction : $\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}$. B est vraie.

**Étape 2 — Examiner C.**
D'après la loi de De Morgan, $\overline{P \text{ ou } Q}$ est équivalente à $\overline{P} \text{ et } \overline{Q}$, et non à $\overline{P} \text{ ou } \overline{Q}$. C est fausse : par exemple, si $P$ est vraie et $Q$ fausse, alors $\overline{P \text{ ou } Q}$ est fausse tandis que $\overline{P} \text{ ou } \overline{Q}$ est vraie.

**Étape 3 — Examiner D.**
Une disjonction « $P$ ou $Q$ » est fausse exactement lorsque $P$ et $Q$ sont toutes deux fausses. Donc si $P$ et $Q$ sont toutes deux fausses, « $P$ ou $Q$ » est fausse : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de « $P$ ou $Q$ » est « $\overline{P}$ et $\overline{Q}$ ». », la proposition B : « La négation de « $P$ et $Q$ » est « $\overline{P}$ ou $\overline{Q}$ ». » et la proposition D : « Si $P$ et $Q$ sont toutes deux fausses, alors « $P$ ou $Q$ » est fausse. ».`,
    r`**Étape 1 — Écrire la négation.**
La proposition « $1 \le \lvert x \rvert < 5$ » équivaut à « $1 \le \lvert x \rvert$ et $\lvert x \rvert < 5$ ». Sa négation est donc « $\lvert x \rvert < 1$ ou $\lvert x \rvert \ge 5$ ».

**Étape 2 — Dénombrer dans $[-6\,;\,6]$.**
- $\lvert x \rvert < 1$ signifie $-1 < x < 1$ : le seul entier correspondant est $x = 0$.
- $\lvert x \rvert \ge 5$ signifie $x \le -5$ ou $x \ge 5$ : parmi les entiers de $-6$ à $6$, on obtient $-6, -5, 5, 6$.

**Étape 3 — Compter et vérifier.**
Cela donne $1 + 4 = 5$ entiers. Par complémentaire : l'encadrement initial est vérifié par les entiers $\pm 1, \pm 2, \pm 3, \pm 4$, soit $8$ entiers sur les $13$ entiers de $[-6\,;\,6]$, et $13 - 8 = 5$.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{5}$.`,
    r`**Étape 1 — Traduire l'appartenance à un intervalle.**
La proposition « $x \in [1\,;\,4]$ » signifie « $1 \le x \le 4$ », c'est-à-dire « $1 \le x$ et $x \le 4$ ».

**Étape 2 — Nier.**
Sa négation est « $x < 1$ ou $x > 4$ » : c'est l'ensemble des réels strictement inférieurs à $1$ ou strictement supérieurs à $4$, soit $x \in ]-\infty\,;\,1[ \cup ]4\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
B, $x \in ]1\,;\,4[$, est l'intérieur de l'intervalle, pas son complémentaire. C, $]-\infty\,;\,1] \cup [4\,;\,+\infty[$, inclut à tort les bornes $1$ et $4$ (qui vérifient l'encadrement de départ). D est l'intervalle de départ lui-même. La négation n'est pas un intervalle mais la réunion de deux intervalles.

> **Conclusion.** La bonne réponse est la proposition A : « $x \in ]-\infty\,;\,1[ \cup ]4\,;\,+\infty[$ ».`,
    r`**Étape 1 — Rappeler la règle de négation.**
La négation de « $\forall x \in \mathbb{R},\ P(x)$ » est « $\exists x \in \mathbb{R},\ \text{non }P(x)$ » : on échange le quantificateur $\forall$ en $\exists$, puis on nie la propriété $P(x)$.

**Étape 2 — Comparer avec l'affirmation proposée.**
L'affirmation proposée est « $\forall x \in \mathbb{R},\ \text{non }P(x)$ » : elle a bien nié la propriété, mais elle a conservé le quantificateur $\forall$. C'est l'erreur classique signalée dans le cours : $\overline{\forall x,\ P(x)}$ n'est pas $\forall x,\ \overline{P(x)}$.

**Étape 3 — Donner un contre-exemple.**
Prenons $P(x)$ : « $x > 0$ ». L'énoncé « $\forall x \in \mathbb{R},\ x > 0$ » est faux (par exemple $x = -1$), donc sa négation est vraie. En revanche « $\forall x \in \mathbb{R},\ x \le 0$ » est faux (par exemple $x = 1$). Les deux propositions n'ont pas la même valeur de vérité : l'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Simplifier l'encadrement de départ.**
On a $f(x) = x^2 - 1$. La double inégalité $-1 \le x^2 - 1 \le 3$ équivaut, en ajoutant $1$ à chaque membre, à $0 \le x^2 \le 4$. Comme $x^2 \ge 0$ est toujours vrai, cela équivaut à $x^2 \le 4$, c'est-à-dire $-2 \le x \le 2$.

**Étape 2 — Écrire la négation.**
La négation de l'encadrement est donc $x^2 > 4$ (l'autre possibilité $x^2 < 0$ est impossible), soit $x < -2$ ou $x > 2$.

**Étape 3 — Compter dans $[-3\,;\,3]$.**
Les entiers de $-3$ à $3$ sont $-3, -2, -1, 0, 1, 2, 3$. Ceux qui vérifient $x < -2$ ou $x > 2$ sont $-3$ et $3$, soit $2$ entiers. Vérification directe : $f(3) = 8 > 3$ et $f(-3) = 8 > 3$, tandis que pour $x = \pm 2$, $f(x) = 3$ reste dans l'encadrement.

> **Conclusion.** Le nombre d'entiers qui conviennent est $\boxed{2}$.`,
  ],
  "2nde-logique-p4-s0": [
    r`**Étape 1 — Rappeler la forme d'une implication.**
Dans l'implication « si $P$, alors $Q$ », la proposition $P$ placée après « si » est l'hypothèse et la proposition $Q$ est la conclusion.

**Étape 2 — Repérer l'hypothèse dans la phrase.**
La phrase commence par « Si $ABCD$ est un losange ». L'hypothèse est donc « $ABCD$ est un losange », ce qui correspond à la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est la conclusion de l'implication, pas l'hypothèse. C est la négation de l'hypothèse. D énonce une autre propriété vraie d'un losange, mais elle n'est pas l'hypothèse de la phrase.

> **Conclusion.** La bonne réponse est la proposition B : « ABCD est un losange ».`,
    r`**Étape 1 — Relire le vocabulaire du cours.**
Dans l'implication $P \Rightarrow Q$, la proposition $Q$ est une condition nécessaire pour $P$ : sans $Q$, $P$ ne peut pas être vraie. Autrement dit, si $P$ est vraie, alors $Q$ est obligatoirement vraie.

**Étape 2 — Identifier la condition demandée.**
La phrase demande ce qu'est $Q$ pour $P$. C'est donc une condition nécessaire. La proposition $P$, de son côté, est la condition suffisante pour $Q$.

**Étape 3 — Vérifier sur un exemple.**
Si $P$ signifie « $ABCD$ est un carré » et $Q$ signifie « $ABCD$ est un rectangle », il faut être un rectangle pour être un carré : $Q$ est bien nécessaire. En revanche, être un rectangle ne suffit pas pour être un carré.

> **Conclusion.** La réponse est « nécessaire ».`,
    r`**Étape 1 — Rappeler la règle de vérité.**
L'implication $P \Rightarrow Q$ n'est fausse que dans un seul cas : lorsque l'hypothèse $P$ est vraie et que la conclusion $Q$ est fausse. Dans les trois autres cas, elle est vraie.

**Étape 2 — Appliquer aux valeurs données.**
Ici $P$ est vraie et $Q$ est fausse : on se trouve exactement dans le cas qui rend l'implication fausse.

**Étape 3 — Éliminer les autres réponses.**
B est faux puisque le cas « $P$ vraie, $Q$ fausse » est le seul cas de fausseté. C est faux car les valeurs de vérité de $P$ et $Q$ sont connues. D est faux car la valeur de vérité de l'implication est ici entièrement déterminée.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est fausse ».`,
    r`**Étape 1 — Lister les quatre répartitions possibles.**
Les propositions $P$ et $Q$ peuvent être : ($P$ vraie, $Q$ vraie), ($P$ vraie, $Q$ fausse), ($P$ fausse, $Q$ vraie) ou ($P$ fausse, $Q$ fausse).

**Étape 2 — Donner la valeur de vérité de $P \Rightarrow Q$ dans chaque cas.**
L'implication est fausse uniquement si son hypothèse $P$ est vraie et sa conclusion $Q$ fausse. Sur les quatre répartitions, cela ne se produit que pour le couple ($P$ vraie, $Q$ fausse). Les trois autres répartitions donnent une implication vraie.

**Étape 3 — Conclure.**
Il y a donc exactement $1$ répartition pour laquelle $P \Rightarrow Q$ est fausse.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
La phrase est de la forme « Si $P$, alors $Q$ » avec $P :$ « $n$ est divisible par $6$ » et $Q :$ « $n$ est divisible par $3$ ». Donc $P$ est l'hypothèse et $Q$ est la conclusion : A et B sont vraies.

**Étape 2 — Utiliser le vocabulaire « suffisant ».**
$P$ est une condition suffisante pour $Q$ : il suffit que $n$ soit divisible par $6$ pour que $n$ soit divisible par $3$. D est donc vraie.

**Étape 3 — Éliminer la proposition fausse.**
C affirme que « $n$ divisible par $3$ » suffit pour que $n$ soit divisible par $6$, c'est-à-dire $Q \Rightarrow P$. C'est faux : $n = 9$ est divisible par $3$ mais pas par $6$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : L'hypothèse de l'implication est « $n$ est divisible par $6$ », la proposition B : La conclusion de l'implication est « $n$ est divisible par $3$ », et la proposition D : « $n$ est divisible par $6$ » est une condition suffisante pour que $n$ soit divisible par $3$.`,
    r`**Étape 1 — Rappeler le cas de fausseté d'une implication.**
L'implication « Si $P$, alors $Q$ » est fausse exactement lorsque l'hypothèse $P$ est vraie et la conclusion $Q$ fausse. Il faut donc tester chaque valeur de $x$ en regardant si $x \le 2$ et $x^2 \le 4$ sont vraies ou fausses.

**Étape 2 — Tester les quatre valeurs.**
Pour $x = 0$ : $0 \le 2$ est vrai et $0^2 = 0 \le 4$ est vrai, donc l'implication est vraie. Pour $x = 3$ : $3 \le 2$ est faux, l'hypothèse est fausse donc l'implication est vraie. Pour $x = 2$ : $2 \le 2$ et $2^2 = 4 \le 4$ sont vrais, l'implication est vraie. Pour $x = -3$ : $-3 \le 2$ est vrai mais $(-3)^2 = 9 \le 4$ est faux, donc l'implication est fausse.

**Étape 3 — Éliminer les autres valeurs.**
Seule la valeur $x = -3$ fournit une hypothèse vraie et une conclusion fausse : c'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x = -3$ ».`,
    r`**Étape 1 — Relier « suffisant » et implication.**
Dire que $P$ est une condition suffisante pour $Q$ signifie qu'il suffit que $P$ soit vraie pour que $Q$ soit vraie : c'est exactement l'implication $P \Rightarrow Q$.

**Étape 2 — Reconnaître la formulation correcte.**
La proposition B reprend mot pour mot cette signification : « il suffit que $P$ soit vraie pour que $Q$ soit vraie ». C'est la bonne réponse.

**Étape 3 — Éliminer les autres propositions.**
A exprime que $P$ est nécessaire pour $Q$, c'est-à-dire $Q \Rightarrow P$, qui est la réciproque et non la définition. C échange les rôles de $P$ et $Q$. D est un contresens : une implication n'impose jamais que ses deux propositions soient fausses.

> **Conclusion.** La bonne réponse est la proposition B : « il suffit que $P$ soit vraie pour que $Q$ soit vraie ».`,
    r`**Étape 1 — Se placer dans le cas de fausseté.**
L'implication $P \Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse. Ici, l'hypothèse $P$ est fausse, donc on n'est pas dans ce cas.

**Étape 2 — Conclure sur la valeur de vérité.**
Lorsque l'hypothèse $P$ est fausse, l'implication $P \Rightarrow Q$ est vraie, quelle que soit la valeur de vérité de $Q$. Cette règle s'appelle parfois « principe de l'implication vacuée » : une hypothèse fausse ne peut pas être contredite.

**Étape 3 — Répondre à la question posée.**
L'implication est donc vraie, ce qui correspond à la valeur numérique $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la règle de vérité.**
L'implication $P \Rightarrow Q$ est fausse uniquement dans le cas ($P$ vraie, $Q$ fausse). Dans tous les autres cas, elle est vraie.

**Étape 2 — Examiner les quatre propositions.**
A : $P$ vraie et $Q$ vraie : implication vraie. B : $P$ vraie et $Q$ fausse : implication fausse, proposition à écarter. C : $P$ fausse et $Q$ vraie : implication vraie, car seule une hypothèse vraie peut rendre l'implication fausse. D : $P$ fausse et $Q$ fausse : implication vraie, l'hypothèse fausse suffit à la rendre vraie.

**Étape 3 — Conclure.**
Les cas favorables sont donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ est vraie et $Q$ est vraie », la proposition C : « $P$ est fausse et $Q$ est vraie » et la proposition D : « $P$ est fausse et $Q$ est fausse ».`,
    r`**Étape 1 — Traduire l'affirmation en implication.**
L'affirmation a la forme « Si $P$, alors $Q$ » avec $P :$ « l'élève a la moyenne » et $Q :$ « l'élève est félicité ». Pour qu'elle soit fausse, il faut que $P$ soit vraie et $Q$ fausse.

**Étape 2 — Traduire ce cas en situation concrète.**
Cela correspond à une situation où l'élève a la moyenne mais n'est pas félicité, c'est-à-dire la proposition C.

**Étape 3 — Éliminer les autres situations.**
A donne $P$ vraie et $Q$ vraie : affirmation vraie. B et D donnent $P$ fausse : l'affirmation est encore vraie, car on ne peut pas la contredire avec une situation où l'hypothèse n'est pas réalisée.

> **Conclusion.** La bonne réponse est la proposition C : « l'élève a la moyenne et il n'est pas félicité ».`,
    r`**Étape 1 — Retrouver le vocabulaire de l'implication.**
Dans $P \Rightarrow Q$, la proposition $P$ est l'hypothèse et $Q$ la conclusion. Cela signifie que $P$ est une condition suffisante pour $Q$ et que $Q$ est une condition nécessaire pour $P$.

**Étape 2 — Appliquer à l'implication proposée.**
Ici $P :$ « $x = 2$ » et $Q :$ « $x^2 = 4$ ». Donc « $x^2 = 4$ » est une condition nécessaire pour que « $x = 2$ ». C'est la formulation de la proposition B.

**Étape 3 — Éliminer les autres phrases.**
A inverse les rôles : « $x = 2$ » n'est pas nécessaire pour « $x^2 = 4$ », car $x = -2$ vérifie aussi $x^2 = 4$. C affirme que $x^2 = 4$ suffit pour $x = 2$, ce qui est faux avec $x = -2$. D affirme une équivalence, donc la réciproque, qui est fausse pour la même raison.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2 = 4$ est une condition nécessaire pour que $x = 2$ ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication est « Si $P$, alors $Q$ » avec $P :$ « $n$ est divisible par $4$ » et $Q :$ « $n$ est pair ». Donc $Q$ est une condition nécessaire pour $P$ et $P$ est une condition suffisante pour $Q$ : A et B sont vraies.

**Étape 2 — Analyser les deux autres formulations.**
C affirme que « $n$ pair » suffit pour que $n$ soit divisible par $4$, c'est-à-dire $Q \Rightarrow P$. C'est faux : $n = 2$ est pair mais n'est pas divisible par $4$. D affirme que « $n$ divisible par $4$ » est nécessaire pour que $n$ soit pair, c'est-à-dire $Q \Rightarrow P$. C'est également faux, avec le même contre-exemple $n = 2$.

**Étape 3 — Conclure.**
Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n$ est pair » est une condition nécessaire pour que $n$ soit divisible par $4$, et la proposition B : « $n$ est divisible par $4$ » est une condition suffisante pour que $n$ soit pair.`,
    r`**Étape 1 — Analyser la règle de vérité.**
L'implication $P \Rightarrow Q$ est fausse seulement si $P$ est vraie et $Q$ fausse. Si l'implication est vraie et que $P$ est fausse, seul le cas « $P$ vraie, $Q$ fausse » est exclu, mais il ne concernait de toute façon pas $P$ fausse.

**Étape 2 — Examiner les deux valeurs possibles de $Q$.**
Si $Q$ est vraie et $P$ fausse, l'implication est vraie. Si $Q$ est fausse et $P$ fausse, l'implication est encore vraie. Les deux valeurs de $Q$ sont donc compatibles avec les hypothèses sur $P$ et sur l'implication.

**Étape 3 — Conclure.**
On ne peut pas savoir si $Q$ est vraie ou fausse : la réponse est la valeur $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Tester la valeur $x = -3$.**
L'hypothèse est « $x^2 = 9$ ». Pour $x = -3$, on a $(-3)^2 = 9$, donc l'hypothèse est vraie. La conclusion est « $x = 3$ » ; or $-3 \neq 3$, donc la conclusion est fausse.

**Étape 2 — Conclure sur l'implication.**
On a trouvé une valeur de $x$ pour laquelle l'hypothèse est vraie et la conclusion fausse : l'implication est donc fausse. C'est la proposition D qui le dit correctement.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : le fait que $3^2 = 9$ montre seulement que $x = 3$ vérifie l'hypothèse et la conclusion, pas que l'implication est toujours vraie. B est fausse car $3^2 = 9$. C est fausse : l'existence d'une solution ne suffit pas à rendre une implication universelle vraie ; il faut qu'aucun $x$ ne contredise l'implication.

> **Conclusion.** La bonne réponse est la proposition D : « L'implication est fausse, car $x = -3$ vérifie $x^2 = 9$ sans vérifier $x = 3$ ».`,
    r`**Étape 1 — Traduire l'énoncé.**
« Il suffit que $x > 2$ pour que $x^2 > 4$ » signifie que $x > 2$ est une condition suffisante pour $x^2 > 4$, c'est-à-dire que l'implication $x > 2 \Rightarrow x^2 > 4$ est vraie. A est vraie.

**Étape 2 — Justifier et tester la nécessité.**
Si $x > 2$, alors $x$ est positif et $x^2 > 2^2 = 4$ : l'implication est vraie. En revanche, $x > 2$ n'est pas nécessaire pour $x^2 > 4$, car $x = -3$ vérifie $x^2 = 9 > 4$ sans vérifier $x > 2$. B est fausse. De même, $x^2 > 4$ ne suffit pas pour $x > 2$ (toujours avec $x = -3$) : D est fausse.

**Étape 3 — Identifier la condition nécessaire.**
Comme $x > 2 \Rightarrow x^2 > 4$, la conclusion $x^2 > 4$ est une condition nécessaire pour $x > 2$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x > 2$ » est une condition suffisante pour que $x^2 > 4$, et la proposition C : « $x^2 > 4$ » est une condition nécessaire pour que $x > 2$.`,
    r`**Étape 1 — Se ramener à un cas de fausseté.**
L'implication « Si $x \ge m$, alors $x^2 \ge 16$ » est fausse s'il existe un réel $x$ tel que $x \ge m$ et $x^2 < 16$. Pour qu'elle soit vraie pour tout réel $x$, il faut donc que tout réel $x \ge m$ vérifie $x^2 \ge 16$.

**Étape 2 — Tester la valeur $m = 4$.**
Si $x \ge 4$, comme $x$ est positif, on a $x^2 \ge 4^2 = 16$. L'implication est donc vraie pour tout réel $x$ lorsque $m = 4$.

**Étape 3 — Montrer que $m = 4$ est le plus petit entier convenable.**
Pour $m = 3$, le réel $x = 3$ vérifie $x \ge 3$ et $x^2 = 9 < 16$ : l'implication est fausse. Pour tout entier $m \le 3$, le même $x = 3$ vérifie $x \ge m$ mais pas $x^2 \ge 16$. Aucun entier inférieur à $4$ ne convient donc, et la plus petite valeur entière possible est $4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la règle de fausseté.**
L'implication « Si ($P$ ou $Q$), alors $P$ » est fausse exactement lorsque son hypothèse ($P$ ou $Q$) est vraie et que sa conclusion $P$ est fausse.

**Étape 2 — Croiser les deux conditions.**
La conclusion $P$ doit être fausse. Sous cette condition, l'hypothèse ($P$ ou $Q$) est vraie si et seulement si $Q$ est vraie. Le seul cas de fausseté est donc : $P$ fausse et $Q$ vraie.

**Étape 3 — Éliminer les autres cas.**
Si $P$ est vraie, la conclusion est vraie et l'implication est vraie : A et B sont éliminés. Si $P$ et $Q$ sont toutes deux fausses, l'hypothèse ($P$ ou $Q$) est fausse et l'implication est vraie : D est éliminé. Seul C correspond au cas trouvé.

> **Conclusion.** La bonne réponse est la proposition C : « $P$ est fausse et $Q$ est vraie ».`,
    r`**Étape 1 — Étudier les deux premières implications.**
A : « Si $x^2 = 1$, alors $x = 1$ ». Pour $x = -1$, on a $x^2 = 1$ mais $x \neq 1$ : A est fausse. B : si $x \le -2$, alors $x$ est négatif et $\lvert x \rvert \ge 2$, donc $x^2 = \lvert x \rvert^2 \ge 4$ : B est vraie.

**Étape 2 — Étudier les deux dernières implications.**
C : si $1 \le x \le 2$, tous les nombres sont positifs, et la fonction carré est croissante sur $[0\,;\,+\infty[$, donc $1^2 \le x^2 \le 2^2$, soit $1 \le x^2 \le 4$ : C est vraie. D : pour $x = -4$, on a $x^2 = 16 \ge 9$ mais $-4 < 3$ : D est fausse.

**Étape 3 — Conclure.**
Les implications vraies pour tout réel $x$ sont donc B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $x \le -2$, alors $x^2 \ge 4$ » et la proposition C : « Si $1 \le x \le 2$, alors $1 \le x^2 \le 4$ ».`,
    r`**Étape 1 — Repérer les cas où l'hypothèse est vraie.**
L'implication « Si $n$ est un multiple de $3$, alors $n$ est un multiple de $9$ » ne peut être fausse que si $n$ est un multiple de $3$ sans être un multiple de $9$. Les multiples de $3$ compris entre $1$ et $20$ sont $3$, $6$, $9$, $12$, $15$ et $18$.

**Étape 2 — Tester la conclusion pour chacun d'eux.**
Parmi ces nombres, seuls $9$ et $18$ sont des multiples de $9$ : pour eux, l'implication est vraie. Pour $n = 3$, $6$, $12$ et $15$, l'hypothèse est vraie et la conclusion fausse, donc l'implication est fausse.

**Étape 3 — Compter et vérifier.**
Il y a donc $4$ valeurs de $n$ pour lesquelles l'implication est fausse. Les autres entiers de $1$ à $20$ ne sont pas multiples de $3$, leur hypothèse est fausse et l'implication est vraie.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Traduire la phrase (1).**
« Pour qu'un entier soit divisible par $15$, il suffit qu'il soit divisible par $5$ et par $3$ » signifie : si un entier est divisible par $5$ et par $3$, alors il est divisible par $15$. Or $5$ et $3$ sont premiers entre eux : un multiple commun de $5$ et de $3$ est un multiple de $5 \times 3 = 15$. La phrase (1) est vraie.

**Étape 2 — Traduire la phrase (2).**
« Il faut qu'il soit divisible par $5$ et par $3$ » signifie : si un entier est divisible par $15$, alors il est divisible par $5$ et par $3$. C'est vrai, car $15 = 5 \times 3$, donc tout multiple de $15$ est un multiple de $5$ et un multiple de $3$.

**Étape 3 — Conclure.**
Les deux implications sont vraies ; les deux phrases sont donc vraies.

> **Conclusion.** La bonne réponse est la proposition C : « Les deux phrases sont vraies ».`,
  ],
  "2nde-logique-p4-s1": [
    r`**Étape 1 — Identifier $P$ et $Q$.**
Dans l'implication « Si $n$ est un multiple de $12$, alors $n$ est un multiple de $4$ », on a $P :$ « $n$ est un multiple de $12$ » et $Q :$ « $n$ est un multiple de $4$ ».

**Étape 2 — Écrire la contraposée $\overline{Q} \Rightarrow \overline{P}$.**
La négation de $Q$ est « $n$ n'est pas un multiple de $4$ ». La négation de $P$ est « $n$ n'est pas un multiple de $12$ ». La contraposée est donc : « Si $n$ n'est pas un multiple de $4$, alors $n$ n'est pas un multiple de $12$ ».

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque $Q \Rightarrow P$. B est l'inverse $\overline{P} \Rightarrow \overline{Q}$. D n'est pas une implication. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Si $n$ n'est pas un multiple de $4$, alors $n$ n'est pas un multiple de $12$ ».`,
    r`**Étape 1 — Repérer $P$ et $Q$ et leurs négations.**
Ici $P :$ « $x = 3$ » et $Q :$ « $x^2 = 9$ ». Les négations sont $\overline{P} :$ « $x \neq 3$ » et $\overline{Q} :$ « $x^2 \neq 9$ ».

**Étape 2 — Former la contraposée.**
La contraposée de $P \Rightarrow Q$ est $\overline{Q} \Rightarrow \overline{P}$, c'est-à-dire : « Si $x^2 \neq 9$, alors $x \neq 3$ ». Cela correspond à la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est l'inverse $\overline{P} \Rightarrow \overline{Q}$. B est la réciproque $Q \Rightarrow P$. C mélange la conclusion de la réciproque et une négation. Seule D est la contraposée.

> **Conclusion.** La bonne réponse est la proposition D : « Si $x^2 \neq 9$, alors $x \neq 3$ ».`,
    r`**Étape 1 — Rappeler le théorème du cours.**
Pour toutes propositions $P$ et $Q$, on a l'équivalence
$$(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P}).$$
Une implication et sa contraposée ont donc toujours la même valeur de vérité.

**Étape 2 — Vérifier sur un exemple.**
Si $P \Rightarrow Q$ est vraie, alors $\overline{Q} \Rightarrow \overline{P}$ est vraie aussi. Si $P \Rightarrow Q$ est fausse, c'est que $P$ est vraie et $Q$ fausse ; alors $\overline{Q}$ est vraie et $\overline{P}$ fausse, donc la contraposée est fausse également.

**Étape 3 — Conclure.**
La réponse à la question est donc affirmative.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser l'équivalence de vérité.**
La contraposée $\overline{Q} \Rightarrow \overline{P}$ a exactement la même valeur de vérité que $P \Rightarrow Q$. Si l'implication de départ est fausse, il en va donc de même pour sa contraposée.

**Étape 2 — Vérifier directement.**
Dire que $P \Rightarrow Q$ est fausse signifie que $P$ est vraie et $Q$ fausse. Alors $\overline{Q}$ est vraie et $\overline{P}$ est fausse : la contraposée est bien fausse, car son hypothèse est vraie et sa conclusion fausse.

**Étape 3 — Éliminer les autres réponses.**
A et C contredisent cette équivalence. D est faux car la valeur de vérité est entièrement déterminée. La contraposée est donc certainement fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est fausse ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication est « Si $x > 7$, alors $x > 5$ », donc $P :$ « $x > 7$ » et $Q :$ « $x > 5$ ».

**Étape 2 — Écrire la contraposée.**
La négation de $x > 5$ est $x \le 5$, et la négation de $x > 7$ est $x \le 7$. La contraposée est donc $\overline{Q} \Rightarrow \overline{P}$ : « Si $x \le 5$, alors $x \le 7$ ».

**Étape 3 — Comparer avec l'énoncé.**
L'énoncé donne la forme « Si $x \le a$, alors $x \le 7$ ». On lit donc $a = 5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Repérer les négations.**
Ici $P :$ « $x \neq 2$ » et $Q :$ « $x^2 \neq 4$ ». Leurs négations sont $\overline{P} :$ « $x = 2$ » et $\overline{Q} :$ « $x^2 = 4$ ».

**Étape 2 — Construire la contraposée.**
La contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « Si $x^2 = 4$, alors $x = 2$ ». C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est la réciproque $Q \Rightarrow P$. C est l'inverse $\overline{P} \Rightarrow \overline{Q}$. D n'a pas de sens logique cohérent avec les négations. Seule A est la contraposée.

> **Conclusion.** La bonne réponse est la proposition A : « Si $x^2 = 4$, alors $x = 2$ ».`,
    r`**Étape 1 — Écrire la contraposée.**
Pour $P :$ « $x \ge 4$ » et $Q :$ « $x^2 \ge 16$ », on a $\overline{Q} :$ « $x^2 < 16$ » et $\overline{P} :$ « $x < 4$ ». La contraposée est donc : « Si $x^2 < 16$, alors $x < 4$ ». La proposition A est vraie.

**Étape 2 — Éliminer B et D.**
B est la contraposée de la réciproque (l'inverse), pas la contraposée de l'implication de départ : B est fausse. Pour $x = -5$, l'hypothèse $-5 \ge 4$ est fausse, donc l'implication de départ est vraie et non fausse : D est fausse.

**Étape 3 — Justifier C.**
Toute implication et sa contraposée ont la même valeur de vérité, c'est le théorème du cours. C est donc vraie. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sa contraposée est « si $x^2 < 16$, alors $x < 4$ » » et la proposition C : « Sa contraposée a la même valeur de vérité que l'implication de départ ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
Ici $P :$ « $n$ est un multiple de $9$ » et $Q :$ « $n$ est un multiple de $3$ ». Donc $\overline{Q} :$ « $n$ n'est pas un multiple de $3$ » et $\overline{P} :$ « $n$ n'est pas un multiple de $9$ ».

**Étape 2 — Écrire la contraposée.**
La contraposée de l'implication est $\overline{Q} \Rightarrow \overline{P}$ : « Si $n$ n'est pas un multiple de $3$, alors $n$ n'est pas un multiple de $9$ ».

**Étape 3 — Lire le nombre manquant.**
En comparant avec la phrase de l'énoncé, le nombre qui complète est $9$.

> **Conclusion.** La réponse est $\boxed{9}$.`,
    r`**Étape 1 — Identifier l'implication de départ.**
L'implication à démontrer est : « Si $n$ est pair, alors $n^2$ est pair ». On a donc $P :$ « $n$ est pair » et $Q :$ « $n^2$ est pair ».

**Étape 2 — Écrire sa contraposée.**
La contraposée est $\overline{Q} \Rightarrow \overline{P}$. La négation de « $n^2$ est pair » est « $n^2$ est impair », et la négation de « $n$ est pair » est « $n$ est impair ». On suppose donc $n^2$ impair et on démontre que $n$ est impair.

**Étape 3 — Conclure.**
Le mot qui complète la phrase est « impair ».

> **Conclusion.** La réponse est « impair ».`,
    r`**Étape 1 — Se rappeler comment réfuter une implication.**
Pour réfuter $P \Rightarrow Q$, il faut exhiber un exemple où $P$ est vraie **et** $Q$ fausse. Ici $P :$ « $x^2 = 4$ » et $Q :$ « $x = 2$ ».

**Étape 2 — Tester $x = -2$.**
Pour $x = -2$, on a $x^2 = (-2)^2 = 4$ : l'hypothèse est vraie. En revanche $-2 \neq 2$ : la conclusion est fausse. C'est donc un contre-exemple qui réfute l'implication.

**Étape 3 — Éliminer les autres valeurs.**
$x = 2$ vérifie l'hypothèse et la conclusion. $x = 0$ et $x = 4$ ne vérifient pas l'hypothèse $x^2 = 4$, donc ils ne peuvent pas réfuter l'implication. Seul $x = -2$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x = -2$ ».`,
    r`**Étape 1 — Identifier l'implication et sa contraposée.**
L'implication à démontrer est $P \Rightarrow Q$ avec $P :$ « $n^2$ est pair » et $Q :$ « $n$ est pair ». Sa contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « si $n$ est impair, alors $n^2$ est impair ».

**Étape 2 — Choisir l'énoncé équivalent.**
Démontrer la contraposée suffit à démontrer l'implication de départ. Il suffit donc de montrer que si $n$ est impair, alors $n^2$ est impair : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque. B est la contraposée de l'implication « $n^2$ impair $\Rightarrow n$ impair », ce qui n'est pas l'implication étudiée. D est une implication fausse (par exemple $n = 4$ donne $n^2 = 16$ pair). Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « si $n$ est impair, alors $n^2$ est impair ».`,
    r`**Étape 1 — Vérifier la première contraposée.**
Pour « Si $ABCD$ est un losange, alors ses diagonales sont perpendiculaires », la contraposée est « Si les diagonales de $ABCD$ ne sont pas perpendiculaires, alors $ABCD$ n'est pas un losange ». A est vraie.

**Étape 2 — Vérifier la deuxième contraposée.**
Pour « Si $ABCD$ est un rectangle, alors ses diagonales ont la même longueur », la contraposée est « Si les diagonales de $ABCD$ n'ont pas la même longueur, alors $ABCD$ n'est pas un rectangle ». B est vraie.

**Étape 3 — Évaluer C et D.**
Une implication et sa contraposée ont la même valeur de vérité : si l'implication est fausse, sa contraposée l'est aussi. C est fausse. Pour D, la contraposée de « $x \ge 3 \Rightarrow x > 1$ » s'obtient en niant chaque membre et en échangeant : la négation de $x \ge 3$ est $x < 3$ et celle de $x > 1$ est $x \le 1$. La contraposée est donc bien « si $x \le 1$, alors $x < 3$ ». D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : Sa contraposée est « si les diagonales de $ABCD$ ne sont pas perpendiculaires, alors $ABCD$ n'est pas un losange », la proposition B : La contraposée de « si $ABCD$ est un rectangle, alors ses diagonales ont la même longueur » est « si les diagonales de $ABCD$ n'ont pas la même longueur, alors $ABCD$ n'est pas un rectangle », et la proposition D : La contraposée de « si $x \ge 3$, alors $x > 1$ » est « si $x \le 1$, alors $x < 3$ ».`,
    r`**Étape 1 — Analyser l'implication proposée.**
La contraposée donnée est « Si $x > m$, alors $x > 3$ ». Elle est vraie pour tout réel $x$ si et seulement si tout réel strictement supérieur à $m$ est strictement supérieur à $3$.

**Étape 2 — Tester $m = 3$ et les valeurs voisines.**
Si $m = 3$, l'implication « si $x > 3$, alors $x > 3$ » est évidemment vraie. Si $m < 3$, choisissons un réel $x$ tel que $m < x < 3$ (par exemple la moyenne de $m$ et de $3$). Alors $x > m$ est vrai mais $x > 3$ est faux : l'implication est fausse.

**Étape 3 — Conclure.**
Les valeurs convenables sont donc exactement les réels $m \ge 3$. La plus petite d'entre elles est $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la même valeur de vérité.**
Une implication et sa contraposée ont toujours la même valeur de vérité. L'implication « si $x^2 = 1$, alors $x = 1$ » est fausse, donc sa contraposée l'est aussi. On peut le vérifier directement.

**Étape 2 — Vérifier avec $x = -1$.**
Pour $x = -1$, on a $x \neq 1$, donc l'hypothèse de la contraposée est vraie. Pourtant $x^2 = (-1)^2 = 1$, donc $x^2 \neq 1$ est faux : la conclusion de la contraposée est fausse. La contraposée est donc bien fausse.

**Étape 3 — Éliminer les autres réponses.**
A et D sont contredites par le contre-exemple $x = -1$. C est faux car la valeur de vérité est déterminée. La contraposée est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est fausse ».`,
    r`**Étape 1 — Appliquer l'équivalence de vérité.**
Pour toutes propositions $P$ et $Q$, l'implication $P \Rightarrow Q$ et sa contraposée $\overline{Q} \Rightarrow \overline{P}$ ont la même valeur de vérité. Si $P \Rightarrow Q$ est fausse, alors $\overline{Q} \Rightarrow \overline{P}$ est fausse.

**Étape 2 — Vérifier par les valeurs de vérité.**
$P \Rightarrow Q$ fausse signifie que $P$ est vraie et $Q$ fausse. Alors $\overline{Q}$ est vraie et $\overline{P}$ est fausse : la contraposée a une hypothèse vraie et une conclusion fausse, elle est donc fausse.

**Étape 3 — Conclure.**
Le mot à écrire est « fausse ».

> **Conclusion.** La réponse est « fausse ».`,
    r`**Étape 1 — Écrire la contraposée.**
L'implication étudiée est : « Si $n^2$ est impair, alors $n$ est impair ». Sa contraposée est « Si $n$ est pair, alors $n^2$ est pair » (négation de « $n$ impair » puis négation de « $n^2$ impair »). L'hypothèse de cette contraposée est donc « $n$ est pair ».

**Étape 2 — Compter les entiers pairs entre $1$ et $10$.**
Ces entiers sont $2$, $4$, $6$, $8$ et $10$. Il y en a $5$.

**Étape 3 — Vérifier.**
Les autres valeurs $1$, $3$, $5$, $7$, $9$ sont impaires et ne vérifient pas l'hypothèse de la contraposée. Le nombre demandé est donc bien $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication à démontrer est : « Si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$ ». Donc $P :$ « $n^2$ est divisible par $3$ » et $Q :$ « $n$ est divisible par $3$ ».

**Étape 2 — Former la contraposée.**
La contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « Si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$ ». C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque. C est l'implication de départ elle-même. D est la contraposée de la réciproque (l'inverse). Seule B est la contraposée.

> **Conclusion.** La bonne réponse est la proposition B : « si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$ ».`,
    r`**Étape 1 — Étudier A et B.**
A : tout multiple de $10$ s'écrit $n = 10k = 5(2k)$, c'est donc un multiple de $5$. A est vraie. B : $n = 5$ est multiple de $5$ mais pas de $10$. B est fausse.

**Étape 2 — Étudier C et D.**
C : $n = 5$ n'est pas multiple de $10$ mais il est multiple de $5$. C est fausse. D : c'est la contraposée de A. Comme A est vraie, sa contraposée D est vraie. On peut aussi le voir directement : un multiple de $10$ est un multiple de $5$, donc s'il n'est pas multiple de $5$, il ne peut pas être multiple de $10$.

**Étape 3 — Conclure.**
Les implications vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n$ est multiple de $10$, alors $n$ est multiple de $5$ » et la proposition D : « Si $n$ n'est pas multiple de $5$, alors $n$ n'est pas multiple de $10$ ».`,
    r`**Étape 1 — Vérifier l'écriture de $n^2$.**
Si $n = 2k + 1$, alors
$$n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$
On a donc bien $n^2 = 2M + 1$ avec $M = 2k^2 + 2k$, ce qui montre que $n^2$ est impair.

**Étape 2 — Remplacer $k$ par $3$.**
Pour $k = 3$ :
$$M = 2 \times 3^2 + 2 \times 3 = 2 \times 9 + 6 = 18 + 6 = 24.$$

**Étape 3 — Vérifier.**
On obtient $n = 2 \times 3 + 1 = 7$ et $n^2 = 49 = 2 \times 24 + 1$. Le calcul est cohérent.

> **Conclusion.** La réponse est $\boxed{24}$.`,
    r`**Étape 1 — Résoudre l'équation pour tester l'implication.**
On factorise $x^2 - 5x + 6 = (x - 2)(x - 3)$. L'équation $x^2 - 5x + 6 = 0$ équivaut donc à $x = 2$ ou $x = 3$. Or $2 \ge 1$ et $3 \ge 1$ : les deux solutions vérifient la conclusion. L'implication est donc vraie pour tout réel $x$.

**Étape 2 — Écrire la contraposée.**
La contraposée de « si $x^2 - 5x + 6 = 0$, alors $x \ge 1$ » est « si $x < 1$, alors $x^2 - 5x + 6 \neq 0$ ». C'est exactement ce que dit la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $x = 2$ vérifie l'équation et $2 \ge 1$, donc ne contredit pas l'implication. C est la réciproque. D est fausse : $x = 1$ ne vérifie pas l'hypothèse $x^2 - 5x + 6 = 0$ ($1 - 5 + 6 = 2 \neq 0$), donc ne peut pas être un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition B : « L'implication est vraie et sa contraposée est « si $x < 1$, alors $x^2 - 5x + 6 \neq 0$ » ».`,
  ],
  "2nde-logique-p4-s2": [
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication est « Si $P$, alors $Q$ » avec $P :$ « $ABCD$ est un losange » et $Q :$ « $ABCD$ est un parallélogramme ». La réciproque est $Q \Rightarrow P$.

**Étape 2 — Écrire la réciproque.**
On échange l'hypothèse et la conclusion : « Si $ABCD$ est un parallélogramme, alors $ABCD$ est un losange ». C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est la contraposée de l'implication. C est la contraposée de la réciproque. D n'est pas une implication. Seule A correspond à la réciproque.

> **Conclusion.** La bonne réponse est la proposition A : « Si $ABCD$ est un parallélogramme, alors $ABCD$ est un losange ».`,
    r`**Étape 1 — Repérer $P$ et $Q$.**
Ici $P :$ « $x = 2$ » et $Q :$ « $x^2 = 4$ ». La réciproque s'écrit $Q \Rightarrow P$.

**Étape 2 — Former la réciproque.**
En échangeant hypothèse et conclusion, on obtient : « Si $x^2 = 4$, alors $x = 2$ ». C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est la contraposée de l'implication de départ. C est l'inverse. D contredit l'implication de départ, puisque $2^2 = 4$. La réciproque est bien B.

> **Conclusion.** La bonne réponse est la proposition B : « Si $x^2 = 4$, alors $x = 2$ ».`,
    r`**Étape 1 — Distinguer implication et réciproque.**
L'implication $P \Rightarrow Q$ se lit « si $P$, alors $Q$ ». Sa réciproque est $Q \Rightarrow P$ : elle échange les rôles de l'hypothèse et de la conclusion.

**Étape 2 — Chercher un contre-exemple à la réciproque.**
Prenons $P :$ « $x = 2$ » et $Q :$ « $x^2 = 4$ ». L'implication $P \Rightarrow Q$ est vraie. Sa réciproque « si $x^2 = 4$, alors $x = 2$ » est fausse, car $x = -2$ vérifie $x^2 = 4$ sans vérifier $x = 2$.

**Étape 3 — Conclure.**
Une implication vraie n'a donc pas nécessairement une réciproque vraie.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est « si $x = 5$, alors $x^2 = 25$ ». Sa réciproque est « si $x^2 = 25$, alors $x = 5$ ».

**Étape 2 — Chercher un contre-exemple.**
Pour $x = -5$, on a $x^2 = (-5)^2 = 25$, donc l'hypothèse de la réciproque est vraie. En revanche $-5 \neq 5$, donc la conclusion est fausse. La réciproque est donc fausse.

**Étape 3 — Répondre.**
La réciproque est fausse, ce qui correspond à la valeur numérique $0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication est « Si $ABCD$ est un carré, alors ses diagonales sont perpendiculaires », donc $P :$ « $ABCD$ est un carré » et $Q :$ « les diagonales de $ABCD$ sont perpendiculaires ». La réciproque est $Q \Rightarrow P$.

**Étape 2 — Écrire la réciproque.**
On obtient : « Si les diagonales de $ABCD$ sont perpendiculaires, alors $ABCD$ est un carré ». C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A est l'inverse $\overline{P} \Rightarrow \overline{Q}$. B est la contraposée $\overline{Q} \Rightarrow \overline{P}$. D contredit l'implication de départ. Seule C est la réciproque.

> **Conclusion.** La bonne réponse est la proposition C : « Si les diagonales de $ABCD$ sont perpendiculaires, alors $ABCD$ est un carré ».`,
    r`**Étape 1 — Vérifier que l'implication de départ est vraie.**
Si $x \ge 3$, alors $x$ est positif et la fonction carré est croissante sur $[0\,;\,+\infty[$, donc $x^2 \ge 3^2 = 9$. L'implication est vraie.

**Étape 2 — Tester la réciproque.**
La réciproque est « si $x^2 \ge 9$, alors $x \ge 3$ ». Pour $x = -4$, on a $x^2 = 16 \ge 9$, donc l'hypothèse est vraie, mais $-4 < 3$, donc la conclusion est fausse. La réciproque est donc fausse.

**Étape 3 — Éliminer les autres réponses.**
A est contredit par $x = -4$. C est faux car $x = 4$ vérifie bien $x \ge 3$. D est faux car le contre-exemple $x = -4$ règle la question. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est fausse, car $x = -4$ vérifie $x^2 \ge 9$ sans vérifier $x \ge 3$ ».`,
    r`**Étape 1 — Repérer l'hypothèse et la conclusion.**
L'implication est « Si $ABCD$ est un rectangle, alors ses diagonales ont la même longueur ». Donc $P :$ « $ABCD$ est un rectangle » et $Q :$ « ses diagonales ont la même longueur ».

**Étape 2 — Écrire la réciproque.**
La réciproque $Q \Rightarrow P$ est : « Si les diagonales de $ABCD$ ont la même longueur, alors $ABCD$ est un rectangle ». C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est la contraposée. C est la contraposée de la réciproque. D contredit l'implication de départ. La réciproque est bien A.

> **Conclusion.** La bonne réponse est la proposition A : « Si les diagonales de $ABCD$ ont la même longueur, alors $ABCD$ est un rectangle ».`,
    r`**Étape 1 — Analyser l'implication de départ.**
Si $n$ est divisible par $6$, alors $n = 6k = 3(2k)$ est divisible par $3$. L'implication de départ est donc vraie : D est vraie.

**Étape 2 — Écrire la réciproque.**
La réciproque est : « Si $n$ est divisible par $3$, alors $n$ est divisible par $6$ ». C'est la proposition A.

**Étape 3 — Étudier la valeur de vérité de la réciproque.**
Pour $n = 9$, on a $9 = 3 \times 3$, donc $n$ est divisible par $3$, mais $9$ n'est pas divisible par $6$. La réciproque est donc fausse. B est vraie ; C est fausse car $9$ est un multiple de $3$ qui n'est pas un multiple de $6$.

> **Conclusion.** Les bonnes réponses sont la proposition A : Sa réciproque est « si $n$ est divisible par $3$, alors $n$ est divisible par $6$ », la proposition B : Sa réciproque est fausse, car $n = 9$ est divisible par $3$ sans être divisible par $6$, et la proposition D : L'implication de départ est vraie.`,
    r`**Étape 1 — Résoudre l'inéquation $x^2 \ge 9$.**
On a $x^2 - 9 = (x - 3)(x + 3) \ge 0$. Ce produit est positif à l'extérieur des racines $-3$ et $3$ : donc $x^2 \ge 9$ équivaut à $x \le -3$ ou $x \ge 3$.

**Étape 2 — Garder les réels qui ne vérifient pas $x \ge 3$.**
Parmi les solutions de $x^2 \ge 9$, celles qui ne vérifient pas $x \ge 3$ sont les réels $x \le -3$. Le plus grand d'entre eux est $-3$.

**Étape 3 — Vérifier.**
Pour $x = -3$ : $(-3)^2 = 9 \ge 9$ est vrai, et $-3 \ge 3$ est faux. Pour tout $x > -3$ qui ne vérifie pas $x \ge 3$, on a $-3 < x < 3$, donc $x^2 < 9$. Le plus grand est bien $-3$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est : « Si $n$ est pair, alors $n^2$ est pair ». Sa réciproque est : « Si $n^2$ est pair, alors $n$ est pair ».

**Étape 2 — Lire la phrase à compléter.**
La phrase de l'énoncé est exactement cette réciproque : « Si $n^2$ est pair, alors $n$ est ... ». Le mot manquant est donc « pair ».

**Étape 3 — Vérifier que cette réciproque est vraie.**
Si $n^2$ est pair et que $n$ était impair, alors $n = 2k+1$ donnerait $n^2 = 4k^2 + 4k + 1$, qui est impair, ce qui est contradictoire. Donc $n$ est bien pair : la phrase obtenue est vraie.

> **Conclusion.** La réponse est « pair ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication est « Si $ABCD$ est un carré, alors $ABCD$ est un losange ». Sa réciproque est : « Si $ABCD$ est un losange, alors $ABCD$ est un carré ».

**Étape 2 — Chercher un contre-exemple.**
Un losange dont les angles ne sont pas droits n'est pas un carré. Il vérifie l'hypothèse « est un losange » mais pas la conclusion « est un carré ». La réciproque est donc fausse.

**Étape 3 — Éliminer les autres propositions.**
A est contredit par ce contre-exemple. C est la contraposée de l'implication de départ, pas la réciproque. D est faux : tout carré est un losange. Seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « Sa réciproque est fausse : un losange qui n'est pas un carré est un contre-exemple ».`,
    r`**Étape 1 — Pour A, écrire la réciproque.**
A : « Si $x = 1$, alors $x^2 = 1$ ». Sa réciproque est « si $x^2 = 1$, alors $x = 1$ ». Elle est fausse avec $x = -1$ : A ne convient pas.

**Étape 2 — Pour B et D, résoudre les implications réciproques.**
B : la réciproque de « si $x \ge 4$, alors $2x \ge 8$ » est « si $2x \ge 8$, alors $x \ge 4$ ». En divisant par $2 > 0$, $2x \ge 8$ équivaut à $x \ge 4$ : la réciproque est vraie. D : la réciproque de « si $x \le -3$, alors $x + 5 \le 2$ » est « si $x + 5 \le 2$, alors $x \le -3$ ». Or $x + 5 \le 2$ équivaut à $x \le -3$ : la réciproque est vraie.

**Étape 3 — Pour C, trouver un contre-exemple.**
C : « Si $x = -2$, alors $x^2 + x - 2 = 0$ » est vraie car $4 - 2 - 2 = 0$. Sa réciproque est « si $x^2 + x - 2 = 0$, alors $x = -2$ ». Or $x = 1$ donne $1 + 1 - 2 = 0$ sans être égal à $-2$ : la réciproque est fausse. Les bonnes réponses sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $x \ge 4$, alors $2x \ge 8$ » et la proposition D : « Si $x \le -3$, alors $x + 5 \le 2$ ».`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication est « Si $x \in [1\,;\,3]$, alors $x^2 \in [1\,;\,9]$ ». Donc $P :$ « $x \in [1\,;\,3]$ » et $Q :$ « $x^2 \in [1\,;\,9]$ ».

**Étape 2 — Écrire la réciproque.**
La réciproque est $Q \Rightarrow P$ : « Si $x^2 \in [1\,;\,9]$, alors $x \in [1\,;\,3]$ ». C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est l'inverse. B est la contraposée. C garde la conclusion $x^2 \in [1\,;\,9]$ mais nie la conclusion $x \in [1\,;\,3]$, ce n'est pas la réciproque. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Si $x^2 \in [1\,;\,9]$, alors $x \in [1\,;\,3]$ ».`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est : « Si $x = 2$ ou $x = -2$, alors $x^2 = 4$ ». Sa réciproque est : « Si $x^2 = 4$, alors $x = 2$ ou $x = -2$ ».

**Étape 2 — Résoudre l'équation.**
L'équation $x^2 = 4$ s'écrit $x^2 - 4 = 0$, soit $(x - 2)(x + 2) = 0$. Elle équivaut donc à $x = 2$ ou $x = -2$.

**Étape 3 — Conclure.**
Tout réel vérifiant $x^2 = 4$ vérifie bien $x = 2$ ou $x = -2$ : la réciproque est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Analyser l'hypothèse de la réciproque.**
La réciproque étudiée est « Si $x^2 \le 1$, alors $x \ge -1$ ». Son hypothèse est $x^2 \le 1$.

**Étape 2 — Résoudre l'inéquation $x^2 \le 1$.**
On a $x^2 \le 1 \iff x^2 - 1 \le 0 \iff (x - 1)(x + 1) \le 0$. Le produit est négatif entre les racines $-1$ et $1$, donc $x^2 \le 1$ équivaut à $-1 \le x \le 1$.

**Étape 3 — Conclure sur la réciproque.**
Tout réel tel que $-1 \le x \le 1$ vérifie en particulier $x \ge -1$. La réciproque est donc vraie pour tout réel $x$, même si l'implication de départ « $x \ge -1 \Rightarrow x^2 \le 1$ » est fausse (par exemple $x = 2$). La réponse est $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la réciproque.**
L'implication de départ est : « Si $n$ est premier, alors $n$ est impair ». Sa réciproque est : « Si $n$ est impair, alors $n$ est premier ». Elle est fausse lorsqu'un entier impair n'est pas premier.

**Étape 2 — Lister les entiers impairs de $1$ à $12$.**
Les entiers impairs compris entre $1$ et $12$ sont $1$, $3$, $5$, $7$, $9$ et $11$.

**Étape 3 — Reconnaître ceux qui ne sont pas premiers.**
Parmi eux, $3$, $5$, $7$ et $11$ sont premiers. En revanche, $1$ n'est pas premier (un nombre premier a exactement deux diviseurs distincts, $1$ et lui-même) et $9 = 3 \times 3$ n'est pas premier. Il y a donc $2$ contre-exemples : $n = 1$ et $n = 9$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier l'implication de départ.**
Pour $x = 3$, on a $x^2 - 2x = 9 - 6 = 3$. L'implication « si $x = 3$, alors $x^2 - 2x = 3$ » est vraie. Sa réciproque est : « Si $x^2 - 2x = 3$, alors $x = 3$ ».

**Étape 2 — Chercher un contre-exemple à la réciproque.**
Résolvons $x^2 - 2x = 3$, soit $x^2 - 2x - 3 = 0$. On factorise : $(x - 3)(x + 1) = 0$, donc $x = 3$ ou $x = -1$.

**Étape 3 — Conclure.**
Pour $x = -1$, on a $x^2 - 2x = 1 + 2 = 3$ mais $x \neq 3$ : la réciproque est fausse. La proposition B le dit correctement. A est fausse, C est la contraposée de l'implication de départ, D est fausse car $x = 3$ vérifie bien l'égalité.

> **Conclusion.** La bonne réponse est la proposition B : « Sa réciproque est « si $x^2 - 2x = 3$, alors $x = 3$ » et elle est fausse, car $x = -1$ est un contre-exemple ».`,
    r`**Étape 1 — Analyser A et D.**
A est vraie : l'implication « si $x = 2$, alors $x^2 = 4$ » est vraie, mais sa réciproque « si $x^2 = 4$, alors $x = 2$ » est fausse avec $x = -2$. D est fausse : le même exemple prouve qu'une implication et sa réciproque n'ont pas toujours la même valeur de vérité.

**Étape 2 — Analyser B.**
La réciproque de $P \Rightarrow Q$ est $Q \Rightarrow P$. La réciproque de cette réciproque est $P \Rightarrow Q$, et non $Q \Rightarrow P$. B est fausse.

**Étape 3 — Analyser C.**
La réciproque de $P \Rightarrow Q$ est $Q \Rightarrow P$. Sa contraposée s'obtient en remplaçant $Q$ par $\overline{P}$ comme hypothèse et $P$ par $\overline{Q}$ comme conclusion : c'est $\overline{P} \Rightarrow \overline{Q}$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La réciproque d'une implication vraie peut être fausse » et la proposition C : « La contraposée de la réciproque de $P \Rightarrow Q$ est $\overline{P} \Rightarrow \overline{Q}$ ».`,
    r`**Étape 1 — Repérer les cas où la réciproque est fausse.**
La réciproque est « Si $n$ est divisible par $6$, alors $n$ est divisible par $4$ ». Elle est fausse lorsque $n$ est un multiple de $6$ qui n'est pas un multiple de $4$.

**Étape 2 — Lister les multiples de $6$ entre $1$ et $30$.**
Ce sont $6$, $12$, $18$, $24$ et $30$.

**Étape 3 — Tester la divisibilité par $4$.**
$12 = 4 \times 3$ et $24 = 4 \times 6$ sont divisibles par $4$ : pour eux la réciproque est vraie. En revanche, $6$, $18$ et $30$ ne sont pas divisibles par $4$ : la réciproque est fausse pour ces trois valeurs. Il y a donc $3$ valeurs.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Étudier l'implication de départ.**
L'implication est « Si $x^2 = 16$, alors $x = 4$ ». Or $x = -4$ vérifie $(-4)^2 = 16$ mais $-4 \neq 4$. L'implication est donc fausse.

**Étape 2 — Étudier la réciproque.**
La réciproque est « Si $x = 4$, alors $x^2 = 16$ ». Pour $x = 4$, on a $x^2 = 16$, donc la conclusion est vraie : la réciproque est vraie.

**Étape 3 — Éliminer les autres réponses.**
A et C affirment que l'implication est vraie, ce qui est faux. D affirme que la réciproque est fausse, ce qui est faux. Seule B donne les bonnes valeurs de vérité.

> **Conclusion.** La bonne réponse est la proposition B : « L'implication est fausse et sa réciproque est vraie ».`,
  ],
  "2nde-logique-p4-s3": [
    r`**Étape 1 — Rappeler la définition de l'équivalence.**
$P \Leftrightarrow Q$ signifie que $P \Rightarrow Q$ et que $Q \Rightarrow P$. L'équivalence est donc vraie lorsque les deux implications sont vraies simultanément.

**Étape 2 — Examiner les valeurs de vérité.**
Si $P$ et $Q$ sont toutes les deux vraies, les deux implications sont vraies. Si $P$ et $Q$ sont toutes les deux fausses, les implications ont une hypothèse fausse et sont vraies aussi. En revanche, si l'une est vraie et l'autre fausse, l'une des deux implications est fausse. Donc $P \Leftrightarrow Q$ est vraie exactement lorsque $P$ et $Q$ ont la même valeur de vérité : proposition B.

**Étape 3 — Éliminer les autres propositions.**
A et D donnent des valeurs de vérité différentes à $P$ et $Q$ : l'équivalence est fausse. C oublie le cas où $P$ et $Q$ sont toutes les deux vraies.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ et $Q$ ont la même valeur de vérité ».`,
    r`**Étape 1 — Relire la définition.**
Par définition, $P \Leftrightarrow Q$ signifie que $P$ implique $Q$ et que $Q$ implique $P$. Pour démontrer une équivalence, il faut donc démontrer les deux implications.

**Étape 2 — Reconnaître la bonne réponse.**
La proposition C énonce exactement : « $P \Rightarrow Q$ et $Q \Rightarrow P$ ». C'est la méthode de référence.

**Étape 3 — Éliminer les autres propositions.**
A ne démontre que le sens $P \Rightarrow Q$ ; B ne démontre que le sens $Q \Rightarrow P$ ; aucun des deux ne suffit en général. D ne donne que la contraposée de $P \Rightarrow Q$, ce qui ne prouve pas la réciproque.

> **Conclusion.** La bonne réponse est la proposition C : « $P \Rightarrow Q$ et $Q \Rightarrow P$ ».`,
    r`**Étape 1 — Démontrer le sens « si $x^2 = 9$, alors $x = 3$ ou $x = -3$ ».**
On a $x^2 = 9 \iff x^2 - 9 = 0 \iff (x - 3)(x + 3) = 0$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x = 3$ ou $x = -3$.

**Étape 2 — Démontrer le sens réciproque.**
Si $x = 3$, alors $x^2 = 9$. Si $x = -3$, alors $x^2 = (-3)^2 = 9$. Dans les deux cas, $x^2 = 9$.

**Étape 3 — Conclure.**
Les deux implications sont vraies, donc l'équivalence est vraie : c'est la proposition A. B et C sont faux car $(-3)^2 = 9$ et $3^2 = 9$. D est faux car $x = 0$ ne vérifie pas $x^2 = 9$.

> **Conclusion.** La bonne réponse est la proposition A : « Vraie ».`,
    r`**Étape 1 — Démontrer le sens « $x^2 = 16 \Rightarrow x = 4$ ou $x = -4$ ».**
$x^2 = 16 \iff x^2 - 16 = 0 \iff (x - 4)(x + 4) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul, donc $x = 4$ ou $x = -4$.

**Étape 2 — Démontrer le sens réciproque.**
Si $x = 4$, alors $x^2 = 16$. Si $x = -4$, alors $x^2 = (-4)^2 = 16$. Donc si $x = 4$ ou $x = -4$, alors $x^2 = 16$.

**Étape 3 — Conclure.**
Les deux implications sont vraies : l'équivalence est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Résoudre l'équation $x^2 = 49$.**
On a $x^2 = 49 \iff x^2 - 49 = 0 \iff (x - 7)(x + 7) = 0$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x = 7$ ou $x = -7$.

**Étape 2 — Comparer avec l'équivalence proposée.**
L'équivalence s'écrit « $x^2 = 49 \Leftrightarrow x = 7$ ou $x = a$ ». Pour qu'elle soit vraie pour tout réel $x$, la seconde possibilité doit être $x = -7$, donc $a = -7$.

**Étape 3 — Vérifier.**
Si $x = -7$, alors $x^2 = 49$ ; réciproquement, les seules solutions de $x^2 = 49$ sont $7$ et $-7$. L'équivalence est bien vraie avec $a = -7$.

> **Conclusion.** La réponse est $\boxed{-7}$.`,
    r`**Étape 1 — Tester le sens « $x^2 = 4 \Rightarrow x = 2$ ».**
Pour $x = -2$, on a $x^2 = (-2)^2 = 4$, donc l'hypothèse est vraie, mais $-2 \neq 2$, donc la conclusion est fausse. Ce sens est faux, et l'équivalence l'est donc aussi.

**Étape 2 — Éliminer les autres réponses.**
C est faux car $x = 2$ vérifie bien $x^2 = 4$. A et D sont faux car l'équivalence échoue pour $x = -2$, qui est négatif : la restriction « $x \ge 0$ » ne fait pas partie de l'énoncé.

**Étape 3 — Conclure.**
Le contre-exemple $x = -2$ montre que l'équivalence est fausse : c'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Fausse, car $x = -2$ vérifie $x^2 = 4$ mais pas $x = 2$ ».`,
    r`**Étape 1 — Comprendre ce qu'il faut réfuter.**
Pour montrer que l'équivalence « $x \ge 3 \Leftrightarrow x^2 \ge 9$ » est fausse, il suffit de trouver un réel pour lequel les deux propositions n'ont pas la même valeur de vérité : l'une vraie et l'autre fausse.

**Étape 2 — Tester $x = -4$.**
Pour $x = -4$, on a $x^2 = (-4)^2 = 16$, donc $x^2 \ge 9$ est vrai. En revanche $-4 \ge 3$ est faux. Les deux propositions ont des valeurs de vérité différentes : l'équivalence est bien fausse. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est faux car $4^2 = 16 \ge 9$. C et D donnent des valeurs où les deux propositions sont vraies (pour $x = 0$, $0^2 = 0 < 9$, donc C est de plus incorrect). Seul B fournit un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition B : « $x = -4$ vérifie $x^2 \ge 9$ mais pas $x \ge 3$ ».`,
    r`**Étape 1 — Vérifier les équivalences A et B.**
A : $x^2 = 1 \iff x^2 - 1 = 0 \iff (x - 1)(x + 1) = 0 \iff x = 1$ ou $x = -1$. A est vraie. B : $x = -2$ donne $x^2 = 4$ sans que $x = 2$, donc B est fausse.

**Étape 2 — Vérifier les équivalences C et D.**
C : $x^2 \le 9 \iff x^2 - 9 \le 0 \iff (x - 3)(x + 3) \le 0$. Ce produit est négatif ou nul entre ses racines $-3$ et $3$, donc $x^2 \le 9 \iff -3 \le x \le 3$. C est vraie. D : le seul réel dont le carré est nul est $0$, car $x^2 = 0 \iff x \times x = 0 \iff x = 0$. D est vraie.

**Étape 3 — Conclure.**
Les équivalences vraies pour tout réel $x$ sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 = 1 \Leftrightarrow x = 1$ ou $x = -1$ », la proposition C : « $x^2 \le 9 \Leftrightarrow -3 \le x \le 3$ » et la proposition D : « $x^2 = 0 \Leftrightarrow x = 0$ ».`,
    r`**Étape 1 — Tester le sens « $x^2 + 1 = 0 \Rightarrow x = 1$ ou $x = -1$ ».**
Pour $x = 1$, on a $x^2 + 1 = 1 + 1 = 2 \neq 0$. L'hypothèse $x^2 + 1 = 0$ est donc fausse pour $x = 1$, tandis que la conclusion « $x = 1$ ou $x = -1$ » est vraie. Les deux propositions n'ont pas la même valeur de vérité.

**Étape 2 — Conclure sur l'équivalence.**
Il suffit d'un seul réel où les deux propositions diffèrent pour que l'équivalence soit fausse. L'équivalence proposée n'est donc pas vraie pour tout réel $x$.

**Étape 3 — Remarque.**
En réalité, pour tout réel $x$, on a $x^2 + 1 \ge 1 > 0$, donc $x^2 + 1 = 0$ n'a aucune solution, alors que « $x = 1$ ou $x = -1$ » est vraie pour $x = 1$ et pour $x = -1$. L'équivalence est bien fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Se ramener à une identité remarquable.**
On part de $x^2 + 1 = 2x$. En retranchant $2x$ aux deux membres, on obtient l'équation équivalente :
$$x^2 - 2x + 1 = 0.$$

**Étape 2 — Reconnaître le carré.**
$x^2 - 2x + 1 = (x - 1)^2$. Donc $x^2 + 1 = 2x \iff (x - 1)^2 = 0$.

**Étape 3 — Résoudre.**
Un carré est nul si et seulement si son terme est nul : $(x - 1)^2 = 0 \iff x - 1 = 0 \iff x = 1$. L'équation a pour unique solution $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition.**
L'équivalence $P \Leftrightarrow Q$ signifie que les deux implications $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies. Pour la démontrer, il faut donc prouver les deux sens, ou enchaîner des équivalences justifiées.

**Étape 2 — Reconnaître la démarche correcte.**
La proposition C cite bien les deux implications : « $x^2 = 4 \Rightarrow (x = 2$ ou $x = -2)$ » et « $(x = 2$ ou $x = -2) \Rightarrow x^2 = 4$ ». C'est la seule démarche complète.

**Étape 3 — Éliminer les autres propositions.**
A ne prouve que le sens réciproque. B ne prouve que le sens direct. D ne prouve rien : une seule valeur de $x$ ne peut pas démontrer une équivalence valable pour tout réel $x$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Il faut montrer les deux implications : $x^2 = 4 \Rightarrow (x = 2$ ou $x = -2)$ et $(x = 2$ ou $x = -2) \Rightarrow x^2 = 4$ ».`,
    r`**Étape 1 — Étudier les équivalences A et B.**
A : $x^2 = 16$ a pour solutions $4$ et $-4$, donc « $x^2 = 16 \Leftrightarrow x = 4$ » est fausse (contre-exemple $x = -4$). B : « $x^2 = 16 \Leftrightarrow x = 4$ ou $x = -4$ » est vraie, car $(x - 4)(x + 4) = 0$ équivaut à $x = 4$ ou $x = -4$.

**Étape 2 — Étudier C.**
$(x + 3)^2 = 0 \iff x + 3 = 0 \iff x = -3$, et non $x = 3$. Pour $x = 3$, $(x + 3)^2 = 36 \neq 0$ alors que « $x = 3$ » est vrai : C est fausse.

**Étape 3 — Étudier D.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 9 \ge 9 > 0$ : l'équation $x^2 + 9 = 0$ n'a aucune solution. Or « $x = 3$ ou $x = -3$ » est vraie pour $x = 3$ (et pour $x = -3$). Les deux propositions n'ont pas la même valeur de vérité : D est fausse.

Les équivalences fausses sont donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 = 16 \Leftrightarrow x = 4$ », la proposition C : « $(x + 3)^2 = 0 \Leftrightarrow x = 3$ » et la proposition D : « $x^2 + 9 = 0 \Leftrightarrow x = 3$ ou $x = -3$ ».`,
    r`**Étape 1 — Utiliser l'équivalence donnée.**
L'équivalence $(x - 2)^2 = 9 \Leftrightarrow x - 2 = 3$ ou $x - 2 = -3$ vient de $X^2 = 9 \Leftrightarrow X = 3$ ou $X = -3$, appliquée à $X = x - 2$.

**Étape 2 — Résoudre les deux équations du premier degré.**
$x - 2 = 3$ donne $x = 5$. Et $x - 2 = -3$ donne $x = -1$. L'ensemble des solutions est donc $\{-1\,;\,5\}$.

**Étape 3 — Vérifier et choisir la plus grande.**
Pour $x = 5$ : $(5 - 2)^2 = 3^2 = 9$. Pour $x = -1$ : $(-1 - 2)^2 = (-3)^2 = 9$. Les deux solutions conviennent ; la plus grande est $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Démontrer le sens « $x^2 \le 16 \Rightarrow -4 \le x \le 4$ ».**
$x^2 \le 16 \iff x^2 - 16 \le 0 \iff (x - 4)(x + 4) \le 0$. Le produit de deux facteurs du premier degré est négatif ou nul entre ses racines $-4$ et $4$ : donc $x^2 \le 16 \iff -4 \le x \le 4$.

**Étape 2 — Démontrer le sens réciproque.**
Si $-4 \le x \le 4$, alors $\lvert x \rvert \le 4$, donc en élevant au carré : $x^2 = \lvert x \rvert^2 \le 16$. Le sens réciproque est vrai.

**Étape 3 — Conclure.**
Les deux implications sont vraies, donc l'équivalence est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Étudier l'implication $P \Rightarrow Q$.**
Si $ABCD$ est un carré, alors ses quatre angles sont droits et ses côtés opposés sont égaux : $ABCD$ est donc un rectangle. $P \Rightarrow Q$ est vraie.

**Étape 2 — Étudier l'implication $Q \Rightarrow P$.**
Si $ABCD$ est un rectangle, il n'est pas forcément un carré : un rectangle dont la longueur diffère de la largeur (par exemple de dimensions $4$ et $2$) vérifie $Q$ sans vérifier $P$. $Q \Rightarrow P$ est donc fausse.

**Étape 3 — Conclure sur l'équivalence.**
Les deux implications n'ont pas la même valeur de vérité : $P \Leftrightarrow Q$ est fausse. La proposition C est donc la seule vraie ; A et B sont fausses, et D aussi puisque $P \Rightarrow Q$ est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $P \Rightarrow Q$ est vraie, mais $Q \Rightarrow P$ est fausse : un rectangle qui n'est pas un carré le montre ».`,
    r`**Étape 1 — Transformer l'équation.**
On a $x^2 = 5x \iff x^2 - 5x = 0 \iff x(x - 5) = 0$. Il ne faut pas diviser par $x$, car $x$ peut être nul.

**Étape 2 — Utiliser la règle du produit nul.**
$x(x - 5) = 0 \iff x = 0$ ou $x - 5 = 0 \iff x = 0$ ou $x = 5$. L'équation admet donc deux solutions réelles distinctes : $0$ et $5$.

**Étape 3 — Vérifier.**
Pour $x = 0$ : $0^2 = 0$ et $5 \times 0 = 0$. Pour $x = 5$ : $5^2 = 25$ et $5 \times 5 = 25$. Les deux solutions conviennent, il y en a bien $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler ce qu'il faut pour une équivalence.**
Pour démontrer $x^2 + 1 = 2x \Leftrightarrow x = 1$, on peut soit démontrer les deux implications, soit transformer le membre de gauche par une suite d'équivalences justifiées.

**Étape 2 — Justifier la chaîne d'équivalences.**
$x^2 + 1 = 2x \iff x^2 - 2x + 1 = 0$ (on retranche $2x$ aux deux membres). Or $x^2 - 2x + 1 = (x - 1)^2$, donc $x^2 + 1 = 2x \iff (x - 1)^2 = 0$. Enfin, un carré est nul si et seulement si son terme est nul : $(x - 1)^2 = 0 \iff x = 1$. La proposition C décrit exactement cette démarche.

**Étape 3 — Éliminer les autres propositions.**
A ne prouve que le sens $x = 1 \Rightarrow x^2 + 1 = 2x$. B ne prouve que le sens direct. D est faux : pour $x = 2$, $x^2 + 1 = 5$ et $2x = 4$, l'égalité est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « On montre que $x^2 + 1 = 2x$ équivaut à $x^2 - 2x + 1 = 0$, soit $(x - 1)^2 = 0$, ce qui équivaut à $x = 1$ : on enchaîne des équivalences justifiées ».`,
    r`**Étape 1 — Vérifier A.**
A : $x^2 = 9 \iff x^2 - 9 = 0 \iff (x - 3)(x + 3) = 0 \iff x = 3$ ou $x = -3$. A est vraie pour tout réel $x$.

**Étape 2 — Vérifier B.**
B : $(x - 1)^2 \le 4 \iff -2 \le x - 1 \le 2$ (car $X^2 \le 4 \iff -2 \le X \le 2$). En ajoutant $1$ partout : $-1 \le x \le 3$. B est vraie pour tout réel $x$.

**Étape 3 — Éliminer C et D.**
C : pour $x = -3$, on a $x^2 = 9 > 4$ mais $-3 > 2$ est faux : C est fausse. D : $x^2 = x \iff x^2 - x = 0 \iff x(x - 1) = 0 \iff x = 0$ ou $x = 1$. La solution $x = 0$ manque dans l'énoncé, donc D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 = 9 \Leftrightarrow x = 3$ ou $x = -3$ » et la proposition B : « $(x - 1)^2 \le 4 \Leftrightarrow -1 \le x \le 3$ ».`,
    r`**Étape 1 — Développer le produit.**
On utilise la distributivité :
$$(x^2 + x - 1)(x - 2) = x^2(x - 2) + x(x - 2) - 1(x - 2).$$

**Étape 2 — Calculer chaque terme.**
$x^2(x - 2) = x^3 - 2x^2$, puis $x(x - 2) = x^2 - 2x$, puis $-1(x - 2) = -x + 2$.

**Étape 3 — Réduire et vérifier.**
En additionnant :
$$x^3 - 2x^2 + x^2 - 2x - x + 2 = x^3 - x^2 - 3x + 2.$$
On vérifie avec $x = 1$ : $(1 + 1 - 1)(1 - 2) = 1 \times (-1) = -1$ et $1 - 1 - 3 + 2 = -1$. L'égalité développée est correcte.

> **Conclusion.** La réponse est $\boxed{x^3 - x^2 - 3x + 2}$.`,
    r`**Étape 1 — Résoudre l'équation de droite.**
L'équivalence proposée est vraie pour tout réel $x$ si et seulement si l'équation $x^2 + m = 0$ a exactement pour solutions $2$ et $-2$.

**Étape 2 — Utiliser la valeur $x = 2$.**
Si l'équivalence est vraie pour tout réel $x$, alors pour $x = 2$, la proposition « $x = 2$ ou $x = -2$ » est vraie, donc $x^2 + m = 0$ doit être vraie : $2^2 + m = 0$, soit $4 + m = 0$, d'où $m = -4$.

**Étape 3 — Vérifier que $m = -4$ convient.**
Avec $m = -4$, l'équation devient $x^2 - 4 = 0 \iff (x - 2)(x + 2) = 0 \iff x = 2$ ou $x = -2$. L'équivalence est vraie pour tout réel $x$. Les autres valeurs ($4$, $2$, $0$) ne conviennent pas : pour $x = 2$, $x^2 + m$ vaudrait $8$, $6$ ou $4$, jamais $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $m = -4$ ».`,
  ],
  "2nde-logique-p5-s0": [
    r`**Étape 1 — Développer le carré.**
On développe :
$$(x+5)^2 = x^2+10x+25.$$

**Étape 2 — Retrancher $20x$.**
$$(x+5)^2-20x = x^2+10x+25-20x = x^2-10x+25.$$
On reconnaît l'identité $(a-b)^2=a^2-2ab+b^2$ avec $a=x$ et $b=5$ :
$$x^2-10x+25=(x-5)^2.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition B donnerait $(x+5)^2$, qui n'est pas la différence calculée. La proposition C correspond à $x^2-8x+16$ et la proposition D à $x^2+20x+100$ : aucune ne coïncide avec $x^2-10x+25$. On a donc bien $(x+5)^2-20x=(x-5)^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-5)^2$ ».`,
    r`**Étape 1 — Développer le produit.**
On reconnaît l'identité $(a-b)(a+b)=a^2-b^2$ avec $a=x$ et $b=3$ :
$$(x-3)(x+3)=x^2-9.$$

**Étape 2 — Calculer la différence.**
$$x^2-(x-3)(x+3)=x^2-(x^2-9)=x^2-x^2+9=9.$$
Le résultat est le nombre constant $9$, indépendant de $x$.

**Étape 3 — Conclure l'inégalité.**
Comme $x^2-(x-3)(x+3)=9>0$, on a $x^2>(x-3)(x+3)$, donc $(x-3)(x+3) \le x^2$ pour tout réel $x$.

> **Conclusion.** Le nombre obtenu est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler le principe de la démonstration directe.**
Pour démontrer une implication $P \Rightarrow Q$ par voie directe, on se place sous l'hypothèse $P$ : on suppose que la proposition $P$ est vraie.

**Étape 2 — Enchaîner les déductions.**
À partir de $P$, on utilise les définitions et les propriétés connues pour en déduire progressivement $Q$, sans jamais supposer $Q$ au départ.

**Étape 3 — Comparer les formulations.**
Les réponses « P », « P vraie », « P est vraie » et « on suppose P vraie » désignent toutes la même hypothèse de départ. En revanche, supposer $Q$ vraie correspondrait à la démonstration par contraposée ou par l'absurde, pas à la démonstration directe.

> **Conclusion.** La réponse est « on suppose P vraie » : dans une démonstration directe, on suppose la proposition « P » au départ.`,
    r`**Étape 1 — Analyser les carrés.**
Un carré de réel est toujours positif ou nul : pour tout réel $u$, $u^2 \ge 0$. Ainsi $(x-2)^2 \ge 0$ et $(3x-7)^2 \ge 0$ pour tout réel $x$.

**Étape 2 — Étudier $x^2+1$.**
Pour tout réel $x$, $x^2 \ge 0$, donc en ajoutant $1$ : $x^2+1 \ge 1>0$. La proposition B est vraie.

**Étape 3 — Éliminer $(x+1)^2-1$.**
En développant, $(x+1)^2-1=x^2+2x=x(x+2)$. Pour $x=-1$, on obtient $1-2=-1<0$. La proposition C est donc fausse (elle n'est pas positive ou nulle pour tout réel $x$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(x-2)^2$ », B : « $x^2+1$ » et D : « $(3x-7)^2$ ».`,
    r`**Étape 1 — Développer chaque carré.**
$$(x+2)^2=x^2+4x+4 \qquad\text{et}\qquad (x-3)^2=x^2-6x+9.$$

**Étape 2 — Soustraire les deux développements.**
$$(x+2)^2-(x-3)^2 = (x^2+4x+4)-(x^2-6x+9) = x^2+4x+4-x^2+6x-9.$$
En regroupant les termes : $x^2-x^2=0$, $4x+6x=10x$ et $4-9=-5$, d'où
$$(x+2)^2-(x-3)^2=10x-5.$$

**Étape 3 — Vérification.**
Pour $x=0$, le premier membre vaut $2^2-(-3)^2=4-9=-5$ et $10 \times 0-5=-5$. Pour $x=1$, il vaut $3^2-(-2)^2=9-4=5$ et $10-5=5$. Les deux calculs concordent.

> **Conclusion.** L'expression réduite est $\boxed{10x-5}$.`,
    r`**Étape 1 — Développer les deux carrés.**
$$(x-3)^2=x^2-6x+9 \qquad\text{et}\qquad (x+3)^2=x^2+6x+9.$$

**Étape 2 — Comparer avec $x^2-6x+10$.**
On a $x^2-6x+10=(x^2-6x+9)+1=(x-3)^2+1$. Or $(x-3)^2 \ge 0$ pour tout réel $x$, donc $(x-3)^2+1 \ge 1>0$. La proposition C convient.

**Étape 3 — Éliminer les autres propositions.**
A donne $(x-3)^2-1=x^2-6x+8$, qui diffère de $x^2-6x+10$ et peut être négatif (pour $x=3$, on obtient $-1$). B développe $x^2+6x+10$, dont le coefficient de $x$ est $+6$ et non $-6$. D développe $x^2-12x+46$, qui ne coïncide pas avec $x^2-6x+10$.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-3)^2+1$ ».`,
    r`**Étape 1 — Développer chaque carré.**
$$(x+4)^2=x^2+8x+16 \qquad\text{et}\qquad (x-4)^2=x^2-8x+16.$$

**Étape 2 — Soustraire.**
$$(x+4)^2-(x-4)^2=(x^2+8x+16)-(x^2-8x+16)=8x+8x=16x.$$
Ainsi le résultat est bien de la forme $ax$ avec $a=16$.

**Étape 3 — Vérification.**
Pour $x=1$ : $(5)^2-(-3)^2=25-9=16=16 \times 1$. Pour $x=2$ : $6^2-(-2)^2=36-4=32=16 \times 2$. Les deux valeurs confirment $a=16$.

> **Conclusion.** Le coefficient est $a=\boxed{16}$.`,
    r`**Étape 1 — Développer $(x+5)^2$.**
$$(x+5)^2=x^2+10x+25.$$

**Étape 2 — Développer $(x-1)(x+7)$.**
$$(x-1)(x+7)=x^2+7x-x-7=x^2+6x-7.$$

**Étape 3 — Soustraire et réduire.**
$$(x+5)^2-(x-1)(x+7)=(x^2+10x+25)-(x^2+6x-7)=x^2+10x+25-x^2-6x+7=4x+32.$$

**Étape 4 — Vérification.**
Pour $x=0$ : $5^2-(-1)(7)=25+7=32$ et $4 \times 0+32=32$. Pour $x=1$ : $6^2-0 \times 8=36$ et $4+32=36$.

> **Conclusion.** L'expression réduite est $\boxed{4x+32}$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $x=\frac12$, $(x-1)^2=(-\frac12)^2=\frac14$ alors que $x=\frac12$. Comme $\frac14<\frac12$, l'inégalité $(x-1)^2 \ge x$ est fausse pour $x=\frac12$. La proposition A est éliminée.

**Étape 2 — Justifier B et C.**
Pour tout réel $x$, $(x+2)^2 \ge 0$ car c'est un carré : B est vraie. Ensuite $x^2+1-2x=(x-1)^2 \ge 0$, donc $x^2+1 \ge 2x$ : C est vraie.

**Étape 3 — Tester la proposition D.**
Pour $x=-3$, $(x+3)^2=0$ et $9>0$. L'inégalité $0 \ge 9$ est fausse : D est éliminée.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $(x+2)^2 \ge 0$ » et C : « $x^2+1 \ge 2x$ ».`,
    r`**Étape 1 — Traduire l'égalité.**
On a $(x+1)^2=4x$ si et seulement si $(x+1)^2-4x=0$.

**Étape 2 — Utiliser la factorisation donnée.**
D'après l'énoncé, $(x+1)^2-4x=(x-1)^2$. L'égalité équivaut donc à $(x-1)^2=0$, c'est-à-dire $x-1=0$, soit $x=1$.

**Étape 3 — Vérifier.**
Pour $x=1$ : $(1+1)^2=4$ et $4 \times 1=4$. L'égalité est bien vérifiée. Pour $x=0$, on a $1$ d'un côté et $0$ de l'autre, donc $x=0$ ne convient pas.

> **Conclusion.** L'égalité est vraie pour $\boxed{1}$.`,
    r`**Étape 1 — Additionner les deux expressions.**
$$n+m=(2k+1)+(2k'+1)=2k+2k'+2.$$

**Étape 2 — Factoriser par $2$.**
$$2k+2k'+2=2(k+k'+1).$$
Comme $k+k'+1$ est un entier, $n+m$ s'écrit sous la forme $2N$ avec $N=k+k'+1$ : c'est un entier pair.

**Étape 3 — Éliminer les autres propositions.**
A donne $2(k+k')$, qui vaut $n+m-2$ et non $n+m$ (il manque le $+2$). C est de la forme $2N+1$, donc impair. D, $4kk'+1$, est impair lui aussi. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2(k+k'+1)$ ».`,
    r`**Étape 1 — Faire apparaître un carré.**
On sait que $(x+1)^2=x^2+2x+1$. Donc
$$x^2+2x+3=(x^2+2x+1)+2=(x+1)^2+2.$$

**Étape 2 — Minorer l'expression.**
Pour tout réel $x$, $(x+1)^2 \ge 0$, donc $(x+1)^2+2 \ge 2$. Ainsi $x^2+2x+3 \ge 2$ pour tout réel $x$.

**Étape 3 — Montrer que le minimum est atteint.**
Pour $x=-1$, on obtient $(-1)^2+2 \times (-1)+3=1-2+3=2$. La valeur $2$ est donc atteinte, et aucune valeur plus petite que $2$ ne peut convenir.

> **Conclusion.** Le plus petit réel $A$ tel que $x^2+2x+3 \ge A$ pour tout réel $x$ est $\boxed{2}$.`,
    r`**Étape 1 — Étudier la proposition A.**
$(x+2)^2-(4x+4)=x^2+4x+4-4x-4=x^2 \ge 0$ pour tout réel $x$. Donc $(x+2)^2 \ge 4x+4$ : A est vraie.

**Étape 2 — Étudier les propositions B et C.**
Pour B : $(x-1)^2-(2x-2)=x^2-2x+1-2x+2=x^2-4x+3$. Pour $x=2$, cette différence vaut $4-8+3=-1<0$, donc B est fausse. Pour C : $(x+3)^2-(6x+9)=x^2+6x+9-6x-9=x^2 \ge 0$, donc C est vraie.

**Étape 3 — Étudier la proposition D.**
$x^2+4-4x=x^2-4x+4=(x-2)^2 \ge 0$, donc $x^2+4 \ge 4x$ pour tout réel $x$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(x+2)^2 \ge 4x+4$ », C : « $(x+3)^2 \ge 6x+9$ » et D : « $x^2+4 \ge 4x$ ».`,
    r`**Étape 1 — Développer le premier produit.**
$$(x+1)(x+2)=x^2+2x+x+2=x^2+3x+2.$$

**Étape 2 — Développer le second produit.**
$$(x-2)(x-1)=x^2-x-2x+2=x^2-3x+2.$$

**Étape 3 — Soustraire et réduire.**
$$(x+1)(x+2)-(x-2)(x-1)=(x^2+3x+2)-(x^2-3x+2)=3x+3x=6x.$$

**Étape 4 — Vérification.**
Pour $x=0$ : $1 \times 2-(-2)(-1)=2-2=0=6 \times 0$. Pour $x=2$ : $3 \times 4-0 \times 1=12=6 \times 2$. Les calculs concordent.

> **Conclusion.** L'expression réduite est $\boxed{6x}$.`,
    r`**Étape 1 — Exprimer les deux aires.**
L'aire du carré est $(x+3)^2$ et l'aire du rectangle est $(x+1)(x+5)$.

**Étape 2 — Calculer la différence des aires.**
$$(x+3)^2-(x+1)(x+5)=(x^2+6x+9)-(x^2+6x+5)=4.$$
La différence vaut $4$, indépendamment de $x$.

**Étape 3 — Conclure.**
Comme la différence est strictement positive, l'aire du carré dépasse celle du rectangle de $4$ unités d'aire pour tout réel $x$ (en particulier pour $x>0$). Le carré a donc la plus grande aire.

> **Conclusion.** La réponse est « le carré » : pour tout $x>0$, le carré a une aire supérieure de $4$ à celle du rectangle.`,
    r`**Étape 1 — Faire apparaître un carré.**
On a $(x+3)^2=x^2+6x+9$, donc
$$x^2+6x+m=(x^2+6x+9)+(m-9)=(x+3)^2+(m-9).$$

**Étape 2 — Condition pour être positif ou nul pour tout $x$.**
Pour tout réel $x$, $(x+3)^2 \ge 0$. Si $m-9 \ge 0$, alors $(x+3)^2+(m-9) \ge 0$ pour tout $x$. Si $m-9<0$, en choisissant $x=-3$, on obtient $0+(m-9)=m-9<0$, donc l'inégalité est fausse pour ce $x$.

**Étape 3 — Conclure.**
La condition nécessaire et suffisante est $m \ge 9$. Le plus petit réel $m$ qui convient est donc $9$ (pour $m=9$, l'expression vaut $(x+3)^2 \ge 0$).

> **Conclusion.** Le plus petit réel $m$ tel que $x^2+6x+m \ge 0$ pour tout réel $x$ est $\boxed{9}$.`,
    r`**Étape 1 — Montrer que $k=4$ convient.**
Pour $k=4$, l'inégalité s'écrit $(x+1)^2 \ge 4x$, soit $(x+1)^2-4x \ge 0$. Or
$$(x+1)^2-4x=x^2+2x+1-4x=x^2-2x+1=(x-1)^2 \ge 0.$$
Donc $k=4$ convient pour tout réel $x$.

**Étape 2 — Montrer qu'aucun $k>4$ ne convient.**
Prenons $x=1$. L'inégalité demandée devient $(1+1)^2 \ge k \times 1$, c'est-à-dire $4 \ge k$. Ainsi, si $k>4$, l'inégalité échoue pour $x=1$.

**Étape 3 — Conclure.**
Tout réel $k$ qui convient vérifie $k \le 4$, et $k=4$ convient. Le plus grand réel $k$ est donc $4$.

> **Conclusion.** Le plus grand réel $k$ tel que $(x+1)^2 \ge kx$ pour tout réel $x$ est $\boxed{4}$.`,
    r`**Étape 1 — Faire apparaître le début d'un carré.**
On remarque que $(x+\frac32)^2=x^2+3x+\frac94$. Donc
$$x^2+3x=\left(x+\frac32\right)^2-\frac94.$$

**Étape 2 — En déduire la forme canonique de $f$.**
$$f(x)=\left(x+\frac32\right)^2-\frac94+5=\left(x+\frac32\right)^2+\frac{11}{4}.$$

**Étape 3 — Conclure sur le minimum.**
Pour tout réel $x$, $(x+\frac32)^2 \ge 0$, donc $f(x) \ge \frac{11}{4}$. La valeur $\frac{11}{4}$ est atteinte pour $x=-\frac32$, car $f(-\frac32)=\frac{11}{4}$. Ainsi le minimum de $f$ sur $\mathbb{R}$ vaut $\frac{11}{4}=2.75$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{2.75}$.`,
    r`**Étape 1 — Calculer la différence $a^2+b^2-2ab$.**
On développe $(a-b)^2$ :
$$(a-b)^2=a^2-2ab+b^2=a^2+b^2-2ab.$$
La proposition C donne donc bien une expression égale à la différence étudiée.

**Étape 2 — Conclure l'inégalité.**
Comme $(a-b)^2 \ge 0$ pour tous réels $a$ et $b$, on a $a^2+b^2-2ab \ge 0$, soit $a^2+b^2 \ge 2ab$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $(a+b)^2=a^2+2ab+b^2$ et non $a^2-2ab+b^2$. B est une identité vraie, mais elle ne fait pas apparaître directement un carré positif ou nul : elle ne permet pas de conclure. D est fausse car $(a-b)^2+2ab=a^2+b^2$, différent de $a^2+b^2-2ab$.

> **Conclusion.** La bonne réponse est la proposition C : « $a^2+b^2-2ab=(a-b)^2$ ».`,
    r`**Étape 1 — Sens de l'égalité.**
Le calcul transforme $(x+1)^2-4x$ en $(x-1)^2$ en utilisant uniquement le développement et les identités remarquables, valables pour tout réel $x$. Il établit donc que la différence est égale à $(x-1)^2$ pour tout réel $x$.

**Étape 2 — Signe de la différence.**
Pour tout réel $x$ (positif, négatif ou nul), le carré $(x-1)^2$ est positif ou nul. Donc $(x+1)^2-4x \ge 0$, ce qui donne $(x+1)^2 \ge 4x$ pour tout réel $x$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $x=1$ donne seulement l'égalité, pas le sens de l'inégalité pour tous les $x$. C est fausse : quelques exemples ne démontrent jamais un énoncé universel. D est fausse : $(x-1)^2 \ge 0$ pour tout réel $x$, pas seulement pour $x \ge 1$.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $(x-1)^2$ est positif ou nul pour tout réel $x$, donc la différence est positive ou nulle. »`,
  ],
  "2nde-logique-p5-s1": [
    r`**Étape 1 — Identifier $P$ et $Q$.**
L'implication s'écrit $P \Rightarrow Q$ avec :
$P$ : « $n$ est pair » et $Q$ : « $n^2$ est pair ».

**Étape 2 — Écrire la contraposée.**
La contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « si $n^2$ n'est pas pair, alors $n$ n'est pas pair ». Or un entier non pair est impair, donc la contraposée est : « si $n^2$ est impair, alors $n$ est impair ».

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque ($Q \Rightarrow P$). C est l'implication réciproque de la contraposée. D est fausse pour $n=3$ : $n$ est impair et $n^2=9$ est impair, pas pair. Seule B est la contraposée.

> **Conclusion.** La bonne réponse est la proposition B : « Si $n^2$ est impair, alors $n$ est impair. »`,
    r`**Étape 1 — Développer le carré d'un entier impair.**
$$n^2=(2k+1)^2=4k^2+4k+1.$$

**Étape 2 — Mettre sous la forme $2m+1$.**
On factorise par $2$ les deux premiers termes :
$$n^2=2(2k^2+2k)+1.$$
On a donc $m=2k^2+2k$.

**Étape 3 — Calculer pour $k=3$.**
$$m=2 \times 3^2+2 \times 3=2 \times 9+6=18+6=24.$$
Vérification : $n=7$ et $n^2=49=2 \times 24+1$. Le résultat est cohérent.

> **Conclusion.** Pour $k=3$, on obtient $m=\boxed{24}$.`,
    r`**Étape 1 — Rappeler la définition.**
La contraposée de l'implication $P \Rightarrow Q$ est l'implication $\overline{Q} \Rightarrow \overline{P}$.

**Étape 2 — Justifier l'équivalence.**
Ces deux implications sont logiquement équivalentes : elles sont fausses exactement dans le même cas, celui où $P$ est vraie et $Q$ fausse. En effet, dans ce cas $\overline{Q}$ est vraie et $\overline{P}$ est fausse, donc la contraposée est fausse ; dans tous les autres cas, la contraposée est vraie.

**Étape 3 — Conclure.**
Démontrer la contraposée revient donc exactement à démontrer l'implication initiale : elles ont toujours la même valeur de vérité.

> **Conclusion.** La réponse est « oui » : la contraposée a toujours la même valeur de vérité que l'implication de départ.`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
$P$ : « $x>1$ » et $Q$ : « $x^2>1$ ».

**Étape 2 — Nier chaque proposition.**
La négation de $x^2>1$ est $x^2 \le 1$. La négation de $x>1$ est $x \le 1$. La contraposée est donc $\overline{Q} \Rightarrow \overline{P}$ : « si $x^2 \le 1$, alors $x \le 1$ ».

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque. B est l'inverse ($\overline{P} \Rightarrow \overline{Q}$), qui n'est pas équivalente. D utilise des inégalités strictes qui ne sont pas les négations correctes : la négation de $x^2>1$ est $x^2 \le 1$, pas $x^2<1$.

> **Conclusion.** La bonne réponse est la proposition C : « Si $x^2 \le 1$, alors $x \le 1$. »`,
    r`**Étape 1 — Vérifier la première contraposée.**
Pour « si $x=0$, alors $x^2=0$ » : $\overline{Q}$ est $x^2 \neq 0$ et $\overline{P}$ est $x \neq 0$. La contraposée est « si $x^2 \neq 0$, alors $x \neq 0$ ». La proposition A est exacte.

**Étape 2 — Éliminer B.**
B, « si $x \neq 0$, alors $x^2 \neq 0$ », échange l'hypothèse et la conclusion sans les nier : c'est l'inverse de l'implication, pas sa contraposée. La proposition B est fausse.

**Étape 3 — Vérifier la seconde contraposée.**
Pour « si $x \ge 2$, alors $x+1 \ge 3$ » : la négation de $x+1 \ge 3$ est $x+1<3$, celle de $x \ge 2$ est $x<2$. La contraposée est « si $x+1<3$, alors $x<2$ ». C est exacte. D utilise $x+1 \le 3$ et $x \le 2$, qui ne sont pas les négations : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La contraposée de « si $x=0$, alors $x^2=0$ » est « si $x^2 \neq 0$, alors $x \neq 0$ ». » et C : « La contraposée de « si $x \ge 2$, alors $x+1 \ge 3$ » est « si $x+1<3$, alors $x<2$ ». »`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
$P$ : « $n^2$ est divisible par $3$ » et $Q$ : « $n$ est divisible par $3$ ».

**Étape 2 — Écrire ce qu'on suppose par contraposée.**
La contraposée de $P \Rightarrow Q$ est $\overline{Q} \Rightarrow \overline{P}$. Par contraposée, on suppose donc $\overline{Q}$, c'est-à-dire que $n$ n'est pas divisible par $3$, et on cherche à démontrer $\overline{P}$, c'est-à-dire que $n^2$ n'est pas divisible par $3$.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent respectivement $Q$ et $P$ : ce ne sont pas les hypothèses d'une contraposée. D suppose $\overline{P}$ pour démontrer $\overline{Q}$ : c'est la réciproque de la contraposée, pas la contraposée.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ n'est pas divisible par $3$. »`,
    r`**Étape 1 — Isoler $x^2$.**
On part de l'hypothèse $x^2+1 \le 5$. En retranchant $1$ aux deux membres :
$$x^2 \le 5-1=4.$$
Ainsi $a=4$.

**Étape 2 — Poursuivre la contraposée.**
De $x^2 \le 4$ on déduit $-2 \le x \le 2$, donc en particulier $x \le 2$. Or $x \le 2$ est la négation de $x>2$. La contraposée est donc démontrée.

**Étape 3 — Vérification.**
Prenons $x=1$ : il vérifie $x^2+1=2 \le 5$ et on a bien $x \le 2$. La valeur $a=4$ est cohérente.

> **Conclusion.** On obtient $x^2 \le 4$, donc $a=\boxed{4}$.`,
    r`**Étape 1 — Résoudre l'inéquation $x^2 \le 1$.**
L'inéquation $x^2 \le 1$ équivaut à $x^2-1 \le 0$, soit $(x-1)(x+1) \le 0$. Le produit est négatif ou nul entre les racines $-1$ et $1$, donc
$$-1 \le x \le 1.$$

**Étape 2 — Lire la plus petite valeur possible.**
L'ensemble des réels $x$ tels que $x^2 \le 1$ est l'intervalle $[-1\,;\,1]$. Sa borne inférieure est $-1$, atteinte lorsque $x=-1$.

**Étape 3 — Interpréter dans la contraposée.**
On a montré que $x^2 \le 1$ entraîne $x \ge -1$, ce qui est bien la négation de $x<-1$. L'implication initiale est donc vraie.

> **Conclusion.** La plus petite valeur réelle possible pour $x$ est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier la contraposée de l'implication.**
L'implication est $P \Rightarrow Q$ avec $P$ : « $x \ge 3$ » et $Q$ : « $f(x)>0$ ». Sa contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « si $f(x) \le 0$, alors $x<3$ ». La proposition A est donc équivalente.

**Étape 2 — Éliminer B et C.**
B, « si $x<3$, alors $f(x) \le 0$ », est l'inverse de l'implication : elle n'est pas équivalente en général. C, « si $f(x)>0$, alors $x \ge 3$ », est la réciproque : elle n'est pas équivalente non plus.

**Étape 3 — Justifier D.**
Dire que $P \Rightarrow Q$ est vraie signifie qu'il est impossible d'avoir $P$ vraie et $Q$ fausse simultanément, c'est-à-dire d'avoir à la fois $x \ge 3$ et $f(x) \le 0$. La proposition D est donc bien équivalente.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f(x) \le 0$, alors $x<3$. » et D : « Il est impossible d'avoir à la fois $f(x) \le 0$ et $x \ge 3$. »`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
$P$ : « $x \le -2$ » et $Q$ : « $x^2 \ge 4$ ».

**Étape 2 — Nier chaque proposition.**
La négation de $x^2 \ge 4$ est $x^2<4$ (inégalité stricte). La négation de $x \le -2$ est $x>-2$. La contraposée est donc : « si $x^2<4$, alors $x>-2$ ».

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque. B est l'inverse ($\overline{P} \Rightarrow \overline{Q}$). C remplace $x^2<4$ par $x^2 \le 4$ : la négation de $x^2 \ge 4$ est stricte, donc C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Si $x^2<4$, alors $x>-2$. »`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
Ici $P$ : « $n^2$ est impair » et $Q$ : « $n$ est impair ». La contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « si $n$ est pair, alors $n^2$ est pair ».

**Étape 2 — Rédiger la contraposée.**
On suppose $n$ pair : il existe un entier $k$ tel que $n=2k$. Alors
$$n^2=(2k)^2=4k^2=2(2k^2).$$
Comme $2k^2$ est entier, $n^2$ est pair. La contraposée est vraie.

**Étape 3 — Éliminer les autres rédactions.**
A suppose $n$ impair, c'est-à-dire $Q$ : ce n'est pas la contraposée. B suppose $n^2$ pair pour montrer $n$ pair : c'est la réciproque. D suppose $n^2$ impair, c'est-à-dire $P$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « On suppose $n$ pair, soit $n=2k$ : alors $n^2=4k^2=2(2k^2)$ est pair. »`,
    r`**Étape 1 — Calculer $n^2$ modulo $4$.**
Pour $n=2k+1$ :
$$n^2=4k^2+4k+1=4(k^2+k)+1.$$
Comme $k^2+k$ est entier, la division euclidienne de $n^2$ par $4$ donne le quotient $k^2+k$ et le reste $1$.

**Étape 2 — Conclure la contraposée.**
Ainsi, si $n$ est impair, alors $n^2$ n'est pas divisible par $4$. Par contraposée, si $n^2$ est divisible par $4$, alors $n$ est pair.

**Étape 3 — Vérification.**
Pour $n=3$ : $n^2=9=4 \times 2+1$, le reste est $1$. Pour $n=5$ : $n^2=25=4 \times 6+1$, le reste est encore $1$.

> **Conclusion.** Le reste de la division euclidienne de $n^2$ par $4$ est $\boxed{1}$.`,
    r`**Étape 1 — Justifier les implications A et B.**
Pour A, si $n^2$ est divisible par $9$, alors $n^2=9k=3(3k)$ est divisible par $3$. Sa contraposée dit que si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$, ce qui est vrai (on le vérifie avec les restes $1$ et $2$ modulo $3$). Donc $n$ est divisible par $3$ : A est vraie.
Pour B, si $n=3k$, alors $n^2=9k^2$ est divisible par $9$ : B est vraie.

**Étape 2 — Étudier C.**
Prenons $n=2$. Alors $n^2=4$ est divisible par $2$, mais $2$ n'est pas divisible par $4$. C est fausse.

**Étape 3 — Justifier D.**
Si $n=4k$, alors $n^2=16k^2$, qui est divisible par $16$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $n^2$ est divisible par $9$, alors $n$ est divisible par $3$. », B : « Si $n$ est divisible par $3$, alors $n^2$ est divisible par $9$. » et D : « Si $n$ est divisible par $4$, alors $n^2$ est divisible par $16$. »`,
    r`**Étape 1 — Raisonner par contraposée.**
On veut montrer : si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$. La contraposée est : si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$.

**Étape 2 — Étudier les restes modulo $3$.**
Si $n$ n'est pas divisible par $3$, alors son reste dans la division par $3$ est $1$ ou $2$, donc $n=3k+1$ ou $n=3k+2$ avec $k \in \mathbb{Z}$.
Si $n=3k+1$, alors $n^2=9k^2+6k+1=3(3k^2+2k)+1$, de reste $1$.
Si $n=3k+2$, alors $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$, de reste $1$.

**Étape 3 — Conclure.**
Dans les deux cas, $n^2$ n'est pas divisible par $3$. La contraposée est vraie, donc l'implication initiale aussi.

> **Conclusion.** La réponse est « oui » : l'implication est vraie pour tout entier $n$.`,
    r`**Étape 1 — Développer $n^2$ lorsque $r=2$.**
On écrit $n=5k+2$. Alors
$$n^2=(5k+2)^2=25k^2+20k+4=5(5k^2+4k)+4.$$

**Étape 2 — Lire le reste.**
Comme $0 \le 4<5$, la division euclidienne de $n^2$ par $5$ a pour reste $4$. En particulier $n^2$ n'est pas divisible par $5$.

**Étape 3 — Vérification.**
Pour $k=0$, $n=2$ et $n^2=4$, de reste $4$ modulo $5$. Pour $k=1$, $n=7$ et $n^2=49=5 \times 9+4$, de reste $4$.

> **Conclusion.** Lorsque $r=2$, le reste de la division euclidienne de $n^2$ par $5$ est $\boxed{4}$.`,
    r`**Étape 1 — Cas où $n$ est pair.**
Si $n=2k$, alors $n^2=4k^2$, qui est un multiple de $4$ : le reste de la division de $n^2$ par $4$ est $0$.

**Étape 2 — Cas où $n$ est impair.**
Si $n=2k+1$, alors
$$n^2=4k^2+4k+1=4(k^2+k)+1.$$
Le reste de la division de $n^2$ par $4$ est donc $1$.

**Étape 3 — Recenser les valeurs possibles.**
Tout entier $n$ est pair ou impair, donc le reste ne peut valoir que $0$ ou $1$. Ces deux valeurs sont effectivement atteintes : pour $n=2$, $n^2=4$ donne le reste $0$ ; pour $n=1$, $n^2=1$ donne le reste $1$. Il y a donc exactement deux valeurs possibles.

> **Conclusion.** Le reste peut prendre $\boxed{2}$ valeurs différentes ($0$ et $1$).`,
    r`**Étape 1 — Caractériser les entiers dont le carré est impair.**
D'après le résultat admis, $n^2$ est impair si et seulement si $n$ est impair. Les entiers $n$ cherchés sont donc les entiers impairs compris entre $1$ et $20$ :
$$1\,;\,3\,;\,5\,;\,\ldots\,;\,19.$$

**Étape 2 — Compter les termes.**
Ces nombres forment une suite arithmétique de raison $2$. Le nombre de termes est
$$\frac{19-1}{2}+1=9+1=10.$$

**Étape 3 — Calculer la somme.**
La somme des $10$ termes vaut
$$10 \times \frac{\text{premier}+\text{dernier}}{2}=10 \times \frac{1+19}{2}=10 \times 10=100.$$

> **Conclusion.** La somme des entiers $n$ tels que $1 \le n \le 20$ et $n^2$ impair vaut $\boxed{100}$.`,
    r`**Étape 1 — Identifier $P$ et $Q$.**
$P$ : « $a=0$ ou $b=0$ » et $Q$ : « $ab=0$ ».

**Étape 2 — Nier $P$ et $Q$.**
La négation de « $a=0$ ou $b=0$ » est « $a \neq 0$ et $b \neq 0$ » (on remplace le « ou » par « et » en niant chaque égalité). La négation de $ab=0$ est $ab \neq 0$. La contraposée est donc : « si $ab \neq 0$, alors $a \neq 0$ et $b \neq 0$ ».

**Étape 3 — Reconnaître la proposition.**
La proposition B énonce exactement cette contraposée. A est fausse car elle conserve le « ou ». C est fausse car elle utilise « ou » au lieu de « et ». D n'est pas une implication correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Si $a \neq 0$ et $b \neq 0$, alors $ab \neq 0$. »`,
    r`**Étape 1 — Écrire $n$ et développer son carré.**
Soit $n=2k+1$ un entier impair, avec $k \in \mathbb{Z}$. Alors
$$n^2=(2k+1)^2=4k^2+4k+1=4k(k+1)+1.$$

**Étape 2 — Montrer que $k(k+1)$ est pair.**
Parmi deux entiers consécutifs $k$ et $k+1$, l'un est pair. Donc $k(k+1)=2m$ pour un certain entier $m$. En remplaçant :
$$n^2=4 \times 2m+1=8m+1.$$

**Étape 3 — Lire le reste.**
Comme $0 \le 1<8$, la division euclidienne de $n^2$ par $8$ a pour reste $1$. Vérification : $n=3$ donne $9=8 \times 1+1$ ; $n=5$ donne $25=8 \times 3+1$.

> **Conclusion.** Le reste de la division euclidienne de $n^2$ par $8$ est $\boxed{1}$.`,
    r`**Étape 1 — Justifier A et D par contraposée.**
Pour A : si $n$ est impair, alors $n=2k+1$ et $n^2=4k^2+4k+1=2(2k^2+2k)+1$ est impair. Par contraposée, si $n^2$ est pair, alors $n$ est pair : A est vraie. Pour D : c'est la contraposée de « si $n$ est pair, alors $n^2$ est pair », qui est vraie car $(2k)^2=4k^2=2(2k^2)$ : D est vraie.

**Étape 2 — Justifier B.**
Si $n^2$ est divisible par $4$, alors $n^2$ est pair, donc $n$ est pair d'après A. B est vraie.

**Étape 3 — Éliminer C.**
Pour $n=3$, entier impair, $n^2=9$ n'est pas divisible par $8$. L'affirmation C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $n^2$ est pair, alors $n$ est pair. », B : « Si $n^2$ est divisible par $4$, alors $n$ est pair. » et D : « Si $n^2$ est impair, alors $n$ est impair. »`,
  ],
  "2nde-logique-p5-s2": [
    r`**Étape 1 — Rappeler le principe.**
Pour démontrer qu'une proposition $R$ est vraie par l'absurde, on suppose que $R$ est fausse, c'est-à-dire que $\overline{R}$ est vraie.

**Étape 2 — Chercher une contradiction.**
À partir de $\overline{R}$, on enchaîne des déductions logiques. Si l'on aboutit à une contradiction (une affirmation à la fois vraie et fausse, ou contraire à une vérité connue ou à l'hypothèse), alors l'hypothèse $\overline{R}$ était fausse.

**Étape 3 — Conclure et éliminer les autres propositions.**
On conclut alors que $R$ est vraie. A est un raisonnement direct, C suppose $R$ fausse pour conclure qu'elle est fausse (ce qui n'a pas de sens), D est une autre méthode (contraposée). Seule B décrit le raisonnement par l'absurde.

> **Conclusion.** La bonne réponse est la proposition B : « On suppose $R$ fausse et on cherche à aboutir à une contradiction. »`,
    r`**Étape 1 — Nier l'implication.**
L'implication $P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ est fausse. Sa négation est donc « $P$ et $\overline{Q}$ ».

**Étape 2 — Poser les hypothèses du raisonnement par l'absurde.**
Pour démontrer $P \Rightarrow Q$ par l'absurde, on suppose donc que $P$ est vraie **et** que $Q$ est fausse, puis on cherche une contradiction.

**Étape 3 — Éliminer les autres propositions.**
A suppose $Q$ vraie, ce qui reviendrait à supposer la conclusion. B et C supposent $P$ fausse, ce qui ne correspond pas à la négation de l'implication. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $P$ est vraie et $Q$ est fausse. »`,
    r`**Étape 1 — Définir une fraction irréductible.**
Une fraction $\frac{p}{q}$ est irréductible lorsque son numérateur et son dénominateur n'ont pas de diviseur commun autre que $1$, c'est-à-dire lorsque $p$ et $q$ ne sont pas tous les deux divisibles par $2$.

**Étape 2 — Traduire la condition.**
Si $p$ et $q$ étaient tous les deux pairs, on pourrait simplifier la fraction par $2$, ce qui contredirait son irréductibilité. Ainsi $p$ et $q$ ne sont pas tous les deux pairs.

**Étape 3 — Écarter l'autre réponse.**
« Impairs » est faux : une fraction comme $\frac{2}{3}$ est irréductible avec $p$ pair, et $\frac{1}{3}$ est irréductible avec $p$ et $q$ impairs. La seule condition correcte est de ne pas être tous les deux pairs.

> **Conclusion.** La réponse est « pairs » : $p$ et $q$ ne sont pas tous les deux pairs.`,
    r`**Étape 1 — Supposer que $\sqrt{2}$ est rationnel.**
On suppose par l'absurde que $\sqrt{2} \in \mathbb{Q}$. Il existe donc des entiers $p$ et $q$, avec $q \ge 1$, tels que $\sqrt{2}=\frac{p}{q}$. La proposition A est utilisée.

**Étape 2 — Rendre la fraction irréductible.**
Toute fraction peut être simplifiée par le PGCD de son numérateur et de son dénominateur : on peut donc supposer la fraction $\frac{p}{q}$ irréductible. La proposition B est utilisée.

**Étape 3 — Traduire l'irréductibilité.**
La fraction étant irréductible, $p$ et $q$ ne sont pas tous les deux pairs : la proposition D est utilisée. La proposition C, « $p$ et $q$ sont tous les deux pairs », n'est pas une hypothèse de départ : c'est la contradiction à laquelle on aboutira.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sqrt{2}=\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. », B : « La fraction $\frac{p}{q}$ est irréductible. » et D : « $p$ et $q$ ne sont pas tous les deux pairs. »`,
    r`**Étape 1 — Élever l'égalité au carré.**
On part de $\sqrt{2}=\frac{p}{q}$. En élevant au carré :
$$2=\frac{p^2}{q^2}, \qquad\text{d'où}\qquad p^2=2q^2.$$

**Étape 2 — Remplacer $q$ par $3$.**
Pour $q=3$, on obtient
$$p^2=2 \times 3^2=2 \times 9=18.$$

**Étape 3 — Remarquer la parité.**
Le nombre $p^2=18$ est pair. C'est ce constat qui permet ensuite d'affirmer que $p$ est pair. Ici $18$ n'est pas le carré d'un entier ($4^2=16$ et $5^2=25$), ce qui illustre déjà la contradiction vers laquelle tend le raisonnement.

> **Conclusion.** Pour $q=3$, on a $p^2=\boxed{18}$.`,
    r`**Étape 1 — Remplacer $p$ par $2p'$.**
On part de $2q^2=p^2$ et on écrit $p=2p'$. Alors
$$p^2=(2p')^2=4p'^2.$$
L'égalité devient donc $2q^2=4p'^2$.

**Étape 2 — Simplifier par $2$.**
En divisant les deux membres par $2$ :
$$q^2=2p'^2.$$
C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B oublierait de diviser $4$ par $2$ : elle donnerait $q^2=4p'^2$, ce qui est faux. C est l'égalité de départ, pas celle obtenue. D donnerait $q^2=p'^2$, ce qui ne correspond à aucune étape du calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $q^2=2p'^2$ ».`,
    r`**Étape 1 — Élever $p=2p'$ au carré.**
On a $p=2p'$, donc
$$p^2=(2p')^2=2^2 \times p'^2=4p'^2.$$

**Étape 2 — Reporter dans $2q^2=p^2$.**
En remplaçant $p^2$ par $4p'^2$ dans l'égalité $2q^2=p^2$, on obtient :
$$2q^2=4p'^2.$$

**Étape 3 — Diviser les deux membres par $2$.**
$$q^2=\frac{4p'^2}{2}=2p'^2.$$
On lit le coefficient $c=2$. Ce résultat est essentiel dans la preuve : comme $q^2$ est le double de l'entier $p'^2$, $q^2$ est pair, donc $q$ est pair, ce qui contredit l'irréductibilité de la fraction $\frac{p}{q}$.

> **Conclusion.** On a $q^2=2p'^2$, donc $c=\boxed{2}$.`,
    r`**Étape 1 — Étudier la proposition A.**
Un entier pair s'écrit $n=2k$ et un entier impair s'écrit $n=2k'+1$. S'il était les deux à la fois, on aurait $2k=2k'+1$, soit $2(k-k')=1$. Le membre de gauche est pair et $1$ est impair : c'est impossible. A est donc une contradiction.

**Étape 2 — Écarter B.**
$x^2=4$ a pour solutions $x=2$ et $x=-2$ : ce n'est pas une contradiction. B ne convient pas.

**Étape 3 — Justifier C et D.**
Pour C : si $n^2=2$ avec $n$ pair, $n=2k$, alors $n^2=4k^2$ est divisible par $4$, donc ne peut pas valoir $2$ ; si $n$ est impair, $n^2$ est impair. Aucun entier ne convient : c'est une contradiction. Pour D : $\sqrt{2}$ est irrationnel, donc un réel ne peut être à la fois égal à $\sqrt{2}$ et rationnel : c'est aussi une contradiction.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un entier $n$ à la fois pair et impair. », C : « Un entier $n$ tel que $n^2=2$. » et D : « Un réel égal à $\sqrt{2}$ et appartenant à $\mathbb{Q}$. »`,
    r`**Étape 1 — Rappeler la définition.**
L'ensemble $\mathbb{Q}$ est l'ensemble des nombres rationnels, c'est-à-dire des nombres qui peuvent s'écrire sous la forme $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$.

**Étape 2 — Définir les nombres irrationnels.**
Un nombre réel qui n'appartient pas à $\mathbb{Q}$ est appelé un nombre irrationnel. Il ne peut pas s'écrire comme quotient de deux entiers.

**Étape 3 — Donner l'exemple du cours.**
Le nombre $\sqrt{2}$ est l'exemple classique de nombre irrationnel : la démonstration par l'absurde montre qu'il ne peut pas s'écrire $\frac{p}{q}$. D'autres nombres comme $\pi$ sont également irrationnels.

> **Conclusion.** La réponse est « irrationnel » : un réel qui n'appartient pas à $\mathbb{Q}$ est un nombre irrationnel.`,
    r`**Étape 1 — Étudier les entiers positifs.**
Pour $n=1$, $n^2=1<2$. Pour $n=2$, $n^2=4>2$. Comme la fonction carré est croissante sur les entiers positifs, pour tout $n \ge 2$ on a $n^2 \ge 4>2$. Le plus grand entier positif dont le carré est strictement inférieur à $2$ est donc $1$.

**Étape 2 — Écarter les autres entiers.**
Pour $n=0$, $n^2=0 \neq 2$. Pour $n \le -1$, on a $n^2=(-n)^2$ avec $-n \ge 1$ : si $n^2=2$, alors $(-n)^2=2$ avec $-n$ entier positif, ce qui est impossible d'après l'étape 1.

**Étape 3 — Conclure.**
Aucun entier $n$ ne vérifie $n^2=2$. Le plus grand entier tel que $n^2<2$ est $1$.

> **Conclusion.** Le plus grand entier $n$ tel que $n^2<2$ est $\boxed{1}$.`,
    r`**Étape 1 — Lire l'égalité.**
On a $p^2=2q^2$. Comme $q$ est entier, $q^2$ est entier, et $p^2$ est le double de l'entier $q^2$.

**Étape 2 — Conclure la parité.**
Tout entier de la forme $2N$ est pair. Donc $p^2$ est pair : c'est exactement la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est ce que l'on veut démontrer ensuite, à partir de la parité de $p^2$ ; ce n'est pas la raison de la parité de $p^2$. C est faux : à ce stade on ne sait rien de la parité de $q$. D est faux : un carré parfait n'est pas toujours pair, par exemple $9=3^2$ est impair.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $p^2$ est le double de l'entier $q^2$. »`,
    r`**Étape 1 — Lister les solutions réelles.**
L'équation $x^2=2$ équivaut à $x=\sqrt{2}$ ou $x=-\sqrt{2}$. Ses seules solutions réelles sont donc $\sqrt{2}$ et $-\sqrt{2}$.

**Étape 2 — Étudier leur rationalité.**
Le nombre $\sqrt{2}$ est irrationnel. Si $-\sqrt{2}$ était rationnel, alors $\sqrt{2}=-(-\sqrt{2})$ serait aussi rationnel (l'opposé d'un rationnel est rationnel), ce qui est faux. Donc $-\sqrt{2}$ est également irrationnel.

**Étape 3 — Conclure.**
Aucune des deux solutions réelles n'est rationnelle. Il n'existe donc aucun nombre rationnel $x$ tel que $x^2=2$.

> **Conclusion.** Il y a $\boxed{0}$ nombre rationnel $x$ vérifiant $x^2=2$.`,
    r`**Étape 1 — Vérifier l'élévation au carré.**
On part de $\sqrt{2}=\frac{p}{q}$. En élevant au carré, on obtient $2=\frac{p^2}{q^2}$, puis $p^2=2q^2$. L'étape A est utilisée.

**Étape 2 — Vérifier l'argument de parité.**
De $p^2=2q^2$, on tire que $p^2$ est pair. On utilise alors la contraposée du résultat « si $p$ est impair, alors $p^2$ est impair » : si $p^2$ est pair, alors $p$ est pair. L'étape C est utilisée.

**Étape 3 — Éliminer B et valider D.**
On ne suppose jamais que $\sqrt{2}$ est irrationnel : on suppose au contraire qu'il est rationnel. B est donc fausse. En écrivant $p=2p'$, on obtient $q^2=2p'^2$, donc $q$ est pair : $p$ et $q$ sont tous les deux pairs, ce qui contredit l'irréductibilité de la fraction. L'étape D est utilisée.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Élever au carré l'égalité $\sqrt{2}=\frac{p}{q}$. », C : « Utiliser le fait que si $p^2$ est pair, alors $p$ est pair. » et D : « Aboutir à $p$ et $q$ tous les deux pairs, ce qui contredit l'irréductibilité de la fraction. »`,
    r`**Étape 1 — Résumer la démonstration du cours.**
On suppose par l'absurde que $\sqrt{2}=\frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et la fraction irréductible. En élevant au carré, on obtient $p^2=2q^2$.

**Étape 2 — Suivre la contradiction.**
Donc $p^2$ est pair, ce qui entraîne que $p$ est pair : écrivons $p=2p'$. Alors $2q^2=4p'^2$, soit $q^2=2p'^2$. Ainsi $q^2$ est pair, donc $q$ est pair. Les nombres $p$ et $q$ sont donc tous les deux pairs, ce qui contredit le fait que la fraction est irréductible.

**Étape 3 — Conclure sur la proposition.**
L'hypothèse « $\sqrt{2} \in \mathbb{Q}$ » conduit à une contradiction : elle est donc fausse. La proposition « $\sqrt{2} \in \mathbb{Q}$ » est fausse.

> **Conclusion.** La réponse est « faux » : la proposition $\sqrt{2} \in \mathbb{Q}$ est fausse, car $\sqrt{2}$ est irrationnel.`,
    r`**Étape 1 — Nier la proposition à démontrer.**
La proposition à démontrer est $R$ : « pour tout réel $x$, $x^2+1 \neq 0$ ». Sa négation est : « il existe un réel $x$ tel que $x^2+1=0$ ». C'est l'hypothèse d'un raisonnement par l'absurde.

**Étape 2 — Aboutir à une contradiction.**
Sous cette hypothèse, il existe un réel $x$ tel que $x^2+1=0$, donc $x^2=-1$. Or pour tout réel $x$, on a $x^2 \ge 0$. On aurait donc $0 \le x^2=-1<0$, ce qui est contradictoire.

**Étape 3 — Éliminer les autres propositions.**
A reprend la proposition à démontrer, ce n'est pas une hypothèse d'absurdité. B ne donne qu'un exemple pour $x=0$ : vérifier un cas ne démontre pas un énoncé universel. D est la négation d'une proposition qui n'est pas la conclusion. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Supposer qu'il existe un réel $x$ tel que $x^2+1=0$. »`,
    r`**Étape 1 — Isoler $\sqrt{2}$.**
On part de l'égalité $1+\sqrt{2}=r$, où $r$ est un nombre rationnel. En retranchant $1$ aux deux membres :
$$\sqrt{2}=r-1.$$

**Étape 2 — Montrer que $r-1$ est rationnel.**
Comme $r$ est rationnel, on peut l'écrire $r=\frac{a}{b}$ avec $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Alors
$$r-1=\frac{a}{b}-\frac{b}{b}=\frac{a-b}{b},$$
qui est bien un quotient de deux entiers, donc un nombre rationnel.

**Étape 3 — Conclure la contradiction.**
Ainsi $\sqrt{2}=r-1$ serait rationnel, ce qui contredit le résultat du cours $\sqrt{2} \notin \mathbb{Q}$. L'hypothèse est donc fausse : $1+\sqrt{2}$ est irrationnel.

> **Conclusion.** L'expression cherchée est $\boxed{r-1}$.`,
    r`**Étape 1 — Reporter $p=2p'$ et $q=2q'$.**
On part de $p^2=2q^2$. En remplaçant $p$ par $2p'$ et $q$ par $2q'$ :
$$(2p')^2=2(2q')^2, \qquad\text{soit}\qquad 4p'^2=8q'^2.$$

**Étape 2 — Simplifier par $4$.**
$$p'^2=2q'^2.$$
On retrouve la même égalité qu'au départ, avec des entiers $p'$ et $q'$ plus petits. On lit $c=2$.

**Étape 3 — Interpréter.**
Cette égalité montre que $q'$ est pair à son tour, et le procédé se répète sans fin : $q$ serait divisible par $2^n$ pour tout $n$, ce qui est impossible. C'est la contradiction recherchée.

> **Conclusion.** On obtient $p'^2=2q'^2$, donc $c=\boxed{2}$.`,
    r`**Étape 1 — Supposer qu'un couple solution existe.**
Supposons qu'il existe des entiers $p$ et $q$, avec $1 \le q \le 10$, tels que $p^2=2q^2$. Le membre de droite est pair, donc $p^2$ est pair.

**Étape 2 — Montrer que $p$ et $q$ sont pairs.**
Si $p^2$ est pair, alors $p$ est pair (contraposée de « $p$ impair entraîne $p^2$ impair ») : écrivons $p=2p'$. Alors $4p'^2=2q^2$, donc $q^2=2p'^2$. Ainsi $q^2$ est pair et $q$ est pair : écrivons $q=2q'$ avec $1 \le q'<q$.

**Étape 3 — En déduire une descente infinie.**
En reportant, on obtient $p'^2=2q'^2$ : le couple $(p',q')$ est encore solution, avec $1 \le q'<q$. En répétant, on construirait une suite infinie d'entiers strictement décroissants $q>q'>q''>\cdots>1$, ce qui est impossible. Il n'existe donc aucun couple solution, a fortiori avec $1 \le q \le 10$.

> **Conclusion.** Il y a $\boxed{0}$ couple d'entiers $(p,q)$ vérifiant $p^2=2q^2$ avec $1 \le q \le 10$.`,
    r`**Étape 1 — Nier l'implication.**
L'implication à démontrer est $P \Rightarrow Q$ avec $P$ : « $n$ est impair » et $Q$ : « $n^2$ est impair ». Pour la démontrer par l'absurde, on suppose $P$ vraie et $Q$ fausse, c'est-à-dire que $n$ est impair et que $n^2$ est pair.

**Étape 2 — Utiliser l'hypothèse.**
Comme $n$ est impair, on peut écrire $n=2k+1$ avec $k \in \mathbb{Z}$. Alors
$$n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1.$$

**Étape 3 — Aboutir à la contradiction.**
Cette écriture montre que $n^2$ est impair, ce qui contredit l'hypothèse « $n^2$ est pair ». La négation de l'implication est donc impossible : l'implication est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $n$ est impair et $n^2$ est pair. »`,
    r`**Étape 1 — Justifier A et B.**
Le cours démontre par l'absurde que $\sqrt{2}$ n'appartient pas à $\mathbb{Q}$ : A est vraie. Pour B, supposons qu'il existe un entier $n$ tel que $n^2=2$. Si $n$ est pair, $n=2k$, alors $n^2=4k^2$ est divisible par $4$, donc différent de $2$. Si $n$ est impair, $n^2$ est impair, donc différent de $2$. Aucun entier ne convient : B est fausse.

**Étape 2 — Justifier C.**
Supposons $n^2$ pair. Si $n$ était impair, d'après l'identité $(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$, $n^2$ serait impair, ce qui est contradictoire. Donc $n$ est pair : C est vraie.

**Étape 3 — Éliminer D.**
Si $1+\sqrt{2}$ était rationnel, disons $1+\sqrt{2}=r$ avec $r \in \mathbb{Q}$, alors $\sqrt{2}=r-1$ serait rationnel comme différence de deux rationnels, ce qui contredit A. Donc $1+\sqrt{2}$ est irrationnel : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sqrt{2}$ est irrationnel. » et C : « Pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair. »`,
  ],
  "2nde-logique-p5-s3": [
    r`**Étape 1 — Étudier le signe de $x+1$.**
On a $x+1 \ge 0$ si et seulement si $x \ge -1$, et $x+1<0$ si et seulement si $x<-1$. Ces deux ensembles partagent l'ensemble des réels : tout réel vérifie l'un des deux cas.

**Étape 2 — Écrire la valeur absolue dans chaque cas.**
Si $x \ge -1$, alors $|x+1|=x+1$. Si $x<-1$, alors $|x+1|=-(x+1)$.

**Étape 3 — Éliminer les autres propositions.**
B et C coupent les réels selon le signe de $x$ ou de $x-1$, et non selon le signe de $x+1$. D oublie le cas $x=-1$ : les réels $x>-1$ et $x<-1$ ne couvrent pas $\mathbb{R}$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x \ge -1$ et $x<-1$ ».`,
    r`**Étape 1 — Vérifier le signe de $x-3$.**
On se place dans le cas $x \ge 3$. En retranchant $3$ aux deux membres, on obtient $x-3 \ge 0$.

**Étape 2 — Appliquer la définition de la valeur absolue.**
Pour tout réel $u$, $|u|=u$ lorsque $u \ge 0$, et $|u|=-u$ lorsque $u<0$. Ici $u=x-3 \ge 0$, donc
$$|x-3|=x-3.$$

**Étape 3 — Vérification.**
Pour $x=5$, on a $|5-3|=|2|=2$ et $x-3=2$. Pour $x=3$, $|0|=0$ et $3-3=0$. L'expression $x-3$ convient bien pour tout $x \ge 3$.

> **Conclusion.** Pour $x \ge 3$, on a $|x-3|=\boxed{x-3}$.`,
    r`**Étape 1 — Rappeler ce qu'est une disjonction de cas.**
Dans une disjonction de cas, on partage l'ensemble des possibilités en plusieurs cas, puis on démontre la propriété dans chacun de ces cas.

**Étape 2 — Donner la condition pour conclure.**
Pour que la conclusion « la propriété est vraie pour tous les éléments » soit valable, il faut que tout élément appartienne à au moins l'un des cas étudiés. On dit alors que les cas sont exhaustifs.

**Étape 3 — Illustrer par le cours.**
Dans l'exemple du cours, les cas $x \ge -1$ et $x<-1$ sont exhaustifs : tout réel vérifie l'un des deux. C'est cette exhaustivité qui permet de conclure pour tout réel $x$.

> **Conclusion.** La réponse est « exhaustifs » : les cas étudiés doivent être exhaustifs, c'est-à-dire couvrir toutes les possibilités.`,
    r`**Étape 1 — Interpréter l'équation.**
L'équation $|x-2|=3$ signifie que la distance entre $x$ et $2$ sur une droite graduée vaut $3$. Géométriquement, il y a deux points à la distance $3$ du point d'abscisse $2$.

**Étape 2 — Résoudre par disjonction de cas.**
Si $x \ge 2$, alors $|x-2|=x-2$, donc $x-2=3$, soit $x=5$, qui vérifie bien $x \ge 2$.
Si $x<2$, alors $|x-2|=2-x$, donc $2-x=3$, soit $x=-1$, qui vérifie bien $x<2$.

**Étape 3 — Conclure.**
Les solutions sont $x=-1$ et $x=5$. Vérification : $|-1-2|=|-3|=3$ et $|5-2|=|3|=3$. L'équation admet donc exactement deux solutions réelles.

> **Conclusion.** L'équation $|x-2|=3$ admet $\boxed{2}$ solutions réelles ($-1$ et $5$).`,
    r`**Étape 1 — Étudier A et C.**
Pour A : tout réel $x$ vérifie soit $x \ge 0$, soit $x<0$ : le partage est exhaustif. Pour C : tout entier $n$ est soit pair, soit impair : le partage est exhaustif.

**Étape 2 — Éliminer B.**
Avec B, le réel $x=0$ ne vérifie ni $x>0$, ni $x<0$. Le cas $x=0$ n'est pas traité : le partage n'est pas exhaustif.

**Étape 3 — Vérifier D.**
Pour D : tout réel vérifie soit $x \le 1$, soit $x \ge 1$ (le réel $1$ appartient aux deux cas, ce qui ne pose pas de problème). Le partage est exhaustif.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour un réel $x$ : $x \ge 0$ ou $x<0$. », C : « Pour un entier $n$ : $n$ pair ou $n$ impair. » et D : « Pour un réel $x$ : $x \le 1$ ou $x \ge 1$. »`,
    r`**Étape 1 — Résoudre l'inéquation $2x-4 \ge 0$.**
On ajoute $4$ puis on divise par $2$ :
$$2x-4 \ge 0 \iff 2x \ge 4 \iff x \ge 2.$$

**Étape 2 — En déduire les deux cas.**
Le signe de $2x-4$ change donc en $x=2$ : si $x \ge 2$, alors $2x-4 \ge 0$ ; si $x<2$, alors $2x-4<0$. Ces deux cas sont exhaustifs.

**Étape 3 — Éliminer les autres propositions.**
A coupe en $x=4$, B en $x=0$ et D en $x=-2$ : ces valeurs ne sont pas la racine de $2x-4$. Dans ces partages, le signe de $2x-4$ n'est pas constant sur chaque cas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x \ge 2$ et $x<2$ ».`,
    r`**Étape 1 — Vérifier le signe de $x-1$.**
On se place dans le cas $x<1$. En retranchant $1$ aux deux membres, on obtient $x-1<0$.

**Étape 2 — Appliquer la définition.**
Pour tout réel $u<0$, $|u|=-u$. Ici $u=x-1<0$, donc
$$|x-1|=-(x-1)=1-x.$$

**Étape 3 — Vérification.**
Pour $x=0$, on a $|0-1|=1$ et $1-0=1$. Pour $x=-2$, $|-2-1|=3$ et $1-(-2)=3$. L'expression $1-x$ est donc correcte pour tout $x<1$.

> **Conclusion.** Pour $x<1$, on a $|x-1|=\boxed{1-x}$.`,
    r`**Étape 1 — Remplacer $x$ par $-3$.**
On obtient
$$|x|+|x+5|=|-3|+|-3+5|=|-3|+|2|.$$

**Étape 2 — Calculer chaque valeur absolue.**
La valeur absolue d'un nombre négatif est son opposé : $|-3|=3$. La valeur absolue d'un nombre positif est lui-même : $|2|=2$.

**Étape 3 — Additionner.**
$$|-3|+|2|=3+2=5.$$
On retrouve le fait que $|-3|=3 \ge 0$ et $|2|=2 \ge 0$, ce qui est cohérent avec la propriété $|u| \ge 0$ pour tout réel $u$.

> **Conclusion.** Pour $x=-3$, on obtient $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la définition de la valeur absolue.**
Pour tout réel $x$ : si $x \ge 0$, alors $|x|=x$ ; si $x<0$, alors $|x|=-x>0$.

**Étape 2 — Résoudre l'équation $|x|=x$.**
Si $x \ge 0$, l'égalité $|x|=x$ est toujours vraie. Si $x<0$, alors $|x|=-x$ et $-x>0$ tandis que $x<0$, donc $|x| \neq x$. L'égalité $|x|=x$ équivaut donc à $x \ge 0$.

**Étape 3 — Tester chaque nombre proposé.**
$0 \ge 0$ : oui. $-2<0$ : non. $5 \ge 0$ : oui. $\frac12 \ge 0$ : oui. Les nombres qui conviennent sont donc $0$, $5$ et $\frac12$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $0$ », C : « $5$ » et D : « $\frac12$ ».`,
    r`**Étape 1 — Vérifier le signe de $x-2$.**
On se place dans le cas $x<2$. En retranchant $2$ aux deux membres, on obtient $x-2<0$.

**Étape 2 — Appliquer la définition de la valeur absolue.**
Pour tout réel $u<0$, $|u|=-u$. Avec $u=x-2<0$ :
$$|x-2|=-(x-2)=-x+2=2-x.$$

**Étape 3 — Éliminer les autres propositions.**
A propose $x-2$, qui est négatif lorsque $x<2$, alors qu'une valeur absolue est positive ou nulle. B et C ne correspondent à aucun calcul correct. Seule D donne $2-x$, qui est bien positif lorsque $x<2$.

> **Conclusion.** La bonne réponse est la proposition D : « $2-x$ ».`,
    r`**Étape 1 — Traiter le cas où $n$ est pair.**
Si $n=2k$ avec $k \in \mathbb{Z}$, alors
$$n^2+n=4k^2+2k=2(2k^2+k),$$
qui est pair.

**Étape 2 — Traiter le cas où $n$ est impair.**
Si $n=2k+1$, alors $n^2+n=n(n+1)=(2k+1)(2k+2)=2(2k+1)(k+1)$, qui est pair. Les deux cas sont exhaustifs, donc $n^2+n$ est pair pour tout entier $n$.

**Étape 3 — Calculer pour $n=7$.**
$n=7$ est impair, et
$$\frac{7^2+7}{2}=\frac{49+7}{2}=\frac{56}{2}=28.$$
Vérification : $7 \times 8=56=2 \times 28$.

> **Conclusion.** Pour $n=7$, on obtient $\frac{n^2+n}{2}=\boxed{28}$.`,
    r`**Étape 1 — Écrire un entier impair.**
Soit $n$ un entier impair. Il existe un entier $k$ tel que $n=2k+1$.

**Étape 2 — Développer $n^2$.**
$$n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1.$$
Comme $2k^2+2k$ est entier, $n^2$ s'écrit sous la forme $2m+1$ avec $m$ entier : $n^2$ est impair.

**Étape 3 — Interpréter par disjonction de cas.**
Pour un entier $n$, deux cas exhaustifs se présentent : $n$ pair (alors $n^2$ pair) ou $n$ impair (alors $n^2$ impair, comme on vient de le voir). Le carré d'un entier impair est donc toujours impair.

> **Conclusion.** La réponse est « impair » : le carré d'un entier impair est impair.`,
    r`**Étape 1 — Étudier le signe de chaque expression.**
On se place dans le cas $x \ge 1$. Alors $x \ge 0$, donc $|x|=x$. De plus $x-1 \ge 0$, donc $|x-1|=x-1$.

**Étape 2 — Additionner les deux expressions.**
$$f(x)=|x|+|x-1|=x+(x-1)=2x-1.$$

**Étape 3 — Vérification.**
Pour $x=1$ : $f(1)=|1|+|0|=1$ et $2 \times 1-1=1$. Pour $x=3$ : $f(3)=|3|+|2|=5$ et $2 \times 3-1=5$. L'expression $2x-1$ convient pour tout $x \ge 1$.

> **Conclusion.** Pour $x \ge 1$, on a $f(x)=\boxed{2x-1}$.`,
    r`**Étape 1 — Résoudre l'équation en général.**
L'égalité $|x-1|=1-x$ s'écrit $|x-1|=-(x-1)$. D'après la définition de la valeur absolue, cela équivaut à $x-1 \le 0$, c'est-à-dire $x \le 1$.

**Étape 2 — Vérifier par disjonction de cas.**
Si $x \le 1$, alors $x-1 \le 0$, donc $|x-1|=-(x-1)=1-x$ : l'égalité est vraie. Si $x>1$, alors $|x-1|=x-1>0$ tandis que $1-x<0$, donc l'égalité est fausse.

**Étape 3 — Tester les valeurs proposées.**
$x=0 \le 1$ : oui ($|-1|=1$ et $1-0=1$). $x=1 \le 1$ : oui ($|0|=0$). $x=2>1$ : non ($|1|=1$ et $1-2=-1$). $x=-3 \le 1$ : oui ($|-4|=4$ et $1-(-3)=4$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=0$ », B : « $x=1$ » et D : « $x=-3$ ».`,
    r`**Étape 1 — Traduire la situation.**
Les points situés à la distance $5$ du point d'abscisse $3$ vérifient $|x-3|=5$. En distinguant les cas selon le signe de $x-3$, on obtient $x-3=5$ ou $x-3=-5$.

**Étape 2 — Résoudre chaque cas.**
Si $x \ge 3$ : $x-3=5$, donc $x=8$, qui vérifie bien $x \ge 3$.
Si $x<3$ : $3-x=5$, donc $x=-2$, qui vérifie bien $x<3$.

**Étape 3 — Comparer les abscisses.**
Les deux abscisses sont $3-5=-2$ et $3+5=8$. La plus grande est $8$. Vérification : $|8-3|=|5|=5$.

> **Conclusion.** La plus grande de ces abscisses est $\boxed{8}$.`,
    r`**Étape 1 — Partager les réels selon la position par rapport à $-1$ et $2$.**
On étudie trois cas exhaustifs : $x<-1$, puis $-1 \le x \le 2$, puis $x>2$.

**Étape 2 — Calculer dans chaque cas.**
Si $x<-1$ : $x+1<0$ et $x-2<0$, donc $|x+1|+|x-2|=-(x+1)-(x-2)=-2x+1$. Comme $x<-1$, $-2x>2$, donc $-2x+1>3$.
Si $-1 \le x \le 2$ : $x+1 \ge 0$ et $x-2 \le 0$, donc $|x+1|+|x-2|=(x+1)+(2-x)=3$.
Si $x>2$ : $x+1>0$ et $x-2>0$, donc $|x+1|+|x-2|=(x+1)+(x-2)=2x-1$. Comme $x>2$, $2x-1>3$.

**Étape 3 — Conclure.**
Dans tous les cas, $|x+1|+|x-2| \ge 3$, et la valeur $3$ est atteinte pour tout $x \in [-1\,;\,2]$, par exemple $x=0$. La plus petite valeur est donc $3$.

> **Conclusion.** La plus petite valeur de $|x+1|+|x-2|$ est $\boxed{3}$.`,
    r`**Étape 1 — Interpréter géométriquement.**
Pour tout réel $x$, $|x-1|$ est la distance entre $x$ et $1$, et $|x-3|$ la distance entre $x$ et $3$. La somme de ces distances vaut exactement $2$, la distance entre $1$ et $3$, si et seulement si le point d'abscisse $x$ est situé entre $1$ et $3$.

**Étape 2 — Le confirmer par disjonction de cas.**
Si $x<1$ : $|x-1|+|x-3|=(1-x)+(3-x)=4-2x$. L'égalité $4-2x=2$ donne $x=1$, qui n'est pas dans le cas $x<1$.
Si $1 \le x \le 3$ : $|x-1|+|x-3|=(x-1)+(3-x)=2$ : toute valeur de $[1\,;\,3]$ convient.
Si $x>3$ : $|x-1|+|x-3|=(x-1)+(x-3)=2x-4$. L'égalité $2x-4=2$ donne $x=3$, qui n'est pas dans le cas $x>3$.

**Étape 3 — Conclure et éliminer les autres propositions.**
L'ensemble des solutions est donc l'intervalle tout entier $[1\,;\,3]$, et non deux points isolés : A et C sont fausses, D aussi puisque $x=2$ par exemple est solution.

> **Conclusion.** La bonne réponse est la proposition B : « $[1\,;\,3]$ ».`,
    r`**Étape 1 — Partager les réels en quatre cas.**
On étudie successivement $x \le 1$, $1 \le x \le 2$, $2 \le x \le 3$ et $x \ge 3$.

**Étape 2 — Simplifier la somme dans chaque cas.**
Si $x \le 1$ : $|x-1|+|x-2|+|x-3|=(1-x)+(2-x)+(3-x)=6-3x \ge 3$.
Si $1 \le x \le 2$ : $(x-1)+(2-x)+(3-x)=4-x$, qui décroît de $3$ à $2$ : le minimum est $2$, atteint en $x=2$.
Si $2 \le x \le 3$ : $(x-1)+(x-2)+(3-x)=x$, qui croît de $2$ à $3$ : le minimum est $2$, atteint en $x=2$.
Si $x \ge 3$ : $(x-1)+(x-2)+(x-3)=3x-6 \ge 3$.

**Étape 3 — Conclure.**
La somme est toujours supérieure ou égale à $2$, et elle vaut exactement $2$ pour $x=2$ : $|2-1|+|2-2|+|2-3|=1+0+1=2$. Le minimum vaut donc $2$.

> **Conclusion.** La plus petite valeur de $|x-1|+|x-2|+|x-3|$ est $\boxed{2}$.`,
    r`**Étape 1 — Factoriser $n^3-n$.**
Pour tout entier $n$,
$$n^3-n=n(n^2-1)=n(n-1)(n+1)=(n-1)n(n+1).$$
C'est le produit de trois entiers consécutifs.

**Étape 2 — Montrer que ce produit est divisible par $6$.**
Parmi trois entiers consécutifs, il y a au moins un pair (cas $n$ pair ou $n$ impair) : le produit est donc divisible par $2$. De plus, parmi trois entiers consécutifs, l'un a pour reste $0$ dans la division par $3$ (cas $n=3k$, $n=3k+1$ ou $n=3k+2$) : le produit est divisible par $3$. Comme $2$ et $3$ sont premiers entre eux, le produit est divisible par $2 \times 3=6$.

**Étape 3 — Montrer que $6$ est le plus grand possible.**
Tout entier qui divise $n^3-n$ pour tout $n$ divise en particulier la valeur obtenue pour $n=2$ : $2^3-2=6$. Un tel diviseur est donc au plus égal à $6$. Comme $6$ convient pour tout $n$, c'est le plus grand entier recherché.

> **Conclusion.** Le plus grand entier naturel qui divise $n^3-n$ pour tout entier $n$ est $\boxed{6}$.`,
    r`**Étape 1 — Justifier A et éliminer B.**
Pour tout réel $x$, une valeur absolue est positive ou nulle : $|x| \ge 0$. A est vraie. B est fausse : pour $x=3$, $|3|=3$ alors que $-x=-3$.

**Étape 2 — Justifier C.**
Pour tout réel $u$, on a $|u| \ge u$. En effet, si $u \ge 0$, $|u|=u$ ; si $u<0$, $|u|=-u>0>u$. En prenant $u=x-1$, on obtient $|x-1| \ge x-1$. C est vraie.

**Étape 3 — Justifier D par disjonction de cas.**
Si $x \le 0$ : $|x|+|x-1|=-x+(1-x)=1-2x \ge 1$. Si $0 \le x \le 1$ : $x+(1-x)=1$. Si $x \ge 1$ : $x+(x-1)=2x-1 \ge 1$. Dans tous les cas, $|x|+|x-1| \ge 1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $|x| \ge 0$ », C : « $|x-1| \ge x-1$ » et D : « $|x|+|x-1| \ge 1$ ».`,
  ],
  "2nde-logique-p5-s4": [
    r`**Étape 1 — Rappeler la règle du contre-exemple.**
Pour prouver qu'un énoncé universel « pour tout $x \in E$, $P(x)$ » est faux, il suffit d'exhiber un élément $x_0 \in E$ tel que $P(x_0)$ soit fausse. Ici $P(x)$ est « $x^2 \ge 3x$ », donc sa négation est « $x^2<3x$ ».

**Étape 2 — Analyser les propositions.**
La proposition B consiste à exhiber un réel $x_0$ tel que $x_0^2<3x_0$ : c'est exactement un contre-exemple. Par exemple $x_0=1$ donne $1<3$, ce qui réfute l'énoncé.

**Étape 3 — Éliminer les autres propositions.**
A est insuffisant : vérifier quelques valeurs ne permet pas de conclure pour tout réel $x$. C tend à démontrer l'énoncé, pas à le réfuter. D exhibe un réel qui vérifie l'énoncé, ce qui ne le réfute pas.

> **Conclusion.** La bonne réponse est la proposition B : « Exhiber un réel $x_0$ tel que $x_0^2<3x_0$. »`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
Dans l'expression $x^2-2x$, on remplace $x$ par $1$ :
$$1^2-2 \times 1=1-2=-1.$$

**Étape 2 — Interpréter le signe.**
On obtient $x^2-2x=-1<0$, donc $x^2<2x$ pour $x=1$. Le réel $x_0=1$ est donc bien un contre-exemple à l'énoncé « pour tout réel $x$, $x^2 \ge 2x$ ».

**Étape 3 — Vérification.**
Directement : $1^2=1$ et $2 \times 1=2$. Comme $1<2$, l'inégalité $x^2 \ge 2x$ est fausse en $x=1$. La différence vaut bien $-1$.

> **Conclusion.** Pour $x=1$, on obtient $x^2-2x=\boxed{-1}$.`,
    r`**Étape 1 — Se rappeler ce qu'est un contre-exemple.**
Un énoncé universel s'écrit « pour tout $x \in E$, $P(x)$ ». Sa négation est « il existe $x \in E$ tel que $P(x)$ soit fausse ».

**Étape 2 — Conclure.**
Pour prouver que l'énoncé universel est faux, il suffit donc de trouver un seul élément $x_0 \in E$ pour lequel $P(x_0)$ est fausse. Cet élément $x_0$ est appelé un contre-exemple.

**Étape 3 — Illustrer.**
Par exemple, « pour tout réel $x$, $x^2 \ge 2x$ » est faux : le seul réel $x_0=1$ donne $1^2=1<2=2x_0$. Un unique contre-exemple a suffi à réfuter l'énoncé pour tous les réels.

> **Conclusion.** La réponse est « oui » : un seul contre-exemple suffit pour prouver qu'un énoncé universel est faux.`,
    r`**Étape 1 — Tester chaque nombre.**
L'énoncé est « pour tout réel $x$, $x^2 \ge 2x$ ». Calculons $x^2-2x$ pour chaque valeur proposée :
Pour $x=-1$ : $(-1)^2-2(-1)=1+2=3 \ge 0$, l'énoncé est vérifié.
Pour $x=0$ : $0^2-2 \times 0=0 \ge 0$, l'énoncé est vérifié.

**Étape 2 — Repérer les contre-exemples.**
Pour $x=1$ : $1^2-2 \times 1=1-2=-1<0$, donc $1^2<2 \times 1$ : $x=1$ réfute l'énoncé.
Pour $x=\frac32$ : $(\frac32)^2-2 \times \frac32=\frac94-3=\frac94-\frac{12}{4}=-\frac34<0$, donc $(\frac32)^2<2 \times \frac32$ : $x=\frac32$ réfute aussi l'énoncé.

**Étape 3 — Conclure.**
Les nombres $1$ et $\frac32$ donnent une valeur négative de $x^2-2x$ : ce sont des contre-exemples. Les nombres $-1$ et $0$ vérifient l'inégalité et ne la réfutent pas.

> **Conclusion.** Les bonnes réponses sont les propositions C : « $1$ » et D : « $\frac32$ ».`,
    r`**Étape 1 — Calculer la valeur pour $n=1$.**
On remplace $n$ par $1$ dans $n^2+n+1$ :
$$1^2+1+1=1+1+1=3.$$

**Étape 2 — Vérifier que c'est un contre-exemple.**
Le nombre $3$ est impair, donc il n'est pas pair. L'énoncé « pour tout entier naturel $n$, $n^2+n+1$ est pair » est donc faux, et $n_0=1$ est un contre-exemple.

**Étape 3 — Interpréter.**
En général, $n^2+n=n(n+1)$ est pair (produit de deux entiers consécutifs), donc $n^2+n+1$ est toujours impair : l'énoncé était faux pour tout $n$, et un seul contre-exemple aurait suffi à le montrer.

> **Conclusion.** Pour $n=1$, on obtient $n^2+n+1=\boxed{3}$.`,
    r`**Étape 1 — Tester la valeur $x=-2$.**
Pour $x=-2$ :
$$|x+1|=|-2+1|=|-1|=1, \qquad |x|+1=|-2|+1=2+1=3.$$
Comme $1 \neq 3$, l'égalité $|x+1|=|x|+1$ est fausse pour $x=-2$. La proposition A est un contre-exemple.

**Étape 2 — Vérifier les autres valeurs.**
Pour $x=0$ : $|1|=1$ et $|0|+1=1$. Pour $x=1$ : $|2|=2$ et $|1|+1=2$. Pour $x=2$ : $|3|=3$ et $|2|+1=3$. Ces trois valeurs vérifient l'égalité et ne la réfutent donc pas.

**Étape 3 — Expliquer.**
Pour $x \ge 0$, on a $|x+1|=x+1=|x|+1$. Il fallait donc chercher un contre-exemple parmi les réels négatifs assez petits, comme $-2$.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Tester les premiers entiers naturels.**
Pour $n=0$ : $0^2+0+3=3$, qui est divisible par $3$.
Pour $n=1$ : $1^2+1+3=5$. Or $5=3 \times 1+2$, donc $5$ n'est pas divisible par $3$.

**Étape 2 — Conclure.**
L'entier $n=1$ fournit une valeur non divisible par $3$ : c'est un contre-exemple à l'énoncé « pour tout entier naturel $n$, $n^2+n+3$ est divisible par $3$ ». Comme $n=0$ ne le réfute pas, $1$ est bien le plus petit entier naturel qui le réfute.

**Étape 3 — Vérification.**
$n=0$ donne $3=3 \times 1$ (divisible), $n=1$ donne $5$ (reste $2$). Le plus petit contre-exemple entier naturel est donc bien $1$.

> **Conclusion.** Le plus petit entier naturel qui réfute l'énoncé est $\boxed{1}$.`,
    r`**Étape 1 — Distinguer exemple et contre-exemple.**
Un exemple est une valeur pour laquelle l'énoncé est vrai. Un contre-exemple est une valeur pour laquelle l'énoncé est faux. Pour démontrer un énoncé universel « pour tout $x \in E$, $P(x)$ », il faut une démonstration valable pour tout $x$, pas seulement quelques vérifications.

**Étape 2 — Expliquer pourquoi des exemples ne suffisent pas.**
Même si $P(x)$ est vraie pour dix, cent ou mille valeurs, il peut exister une autre valeur de $E$ pour laquelle $P$ est fausse : les exemples ne couvrent jamais tout l'ensemble $E$. Un seul contre-exemple suffirait d'ailleurs à faire échouer l'énoncé.

**Étape 3 — Conclure.**
Plusieurs exemples qui vérifient un énoncé universel ne le démontrent donc pas : ils peuvent seulement suggérer qu'il est vrai ou aider à trouver une piste de démonstration.

> **Conclusion.** La réponse est « non » : plusieurs exemples ne suffisent jamais à démontrer un énoncé universel.`,
    r`**Étape 1 — Résoudre l'inéquation $2x+1>0$.**
On a $2x+1>0$ si et seulement si $2x>-1$, c'est-à-dire $x>-\frac12$. L'énoncé est donc faux pour les réels $x \le -\frac12$.

**Étape 2 — Tester chaque nombre proposé.**
Pour $x=-2$ : $2 \times (-2)+1=-4+1=-3 \le 0$. L'inégalité $2x+1>0$ est fausse : $x=-2$ est un contre-exemple.
Pour $x=-\frac12$ : $2 \times (-\frac12)+1=-1+1=0 \le 0$. L'inégalité stricte $0>0$ est fausse : $x=-\frac12$ est aussi un contre-exemple.

**Étape 3 — Écarter les autres valeurs.**
Pour $x=0$ : $2 \times 0+1=1>0$, l'énoncé est vérifié. Pour $x=\frac12$ : $2 \times \frac12+1=2>0$, l'énoncé est vérifié. Ces valeurs ne sont pas des contre-exemples.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $-2$ » et B : « $-\frac12$ ».`,
    r`**Étape 1 — Tester les petits entiers naturels.**
Pour $n=0$ : $n^2=0$ et $2n=0$, donc $0 \le 0$ : l'énoncé est vérifié.
Pour $n=1$ : $1^2=1$ et $2 \times 1=2$, donc $1 \le 2$ : l'énoncé est vérifié.
Pour $n=2$ : $2^2=4$ et $2 \times 2=4$, donc $4 \le 4$ : l'énoncé est vérifié.

**Étape 2 — Trouver le premier entier qui réfute.**
Pour $n=3$ : $3^2=9$ et $2 \times 3=6$. Comme $9>6$, l'inégalité $n^2 \le 2n$ est fausse pour $n=3$. C'est un contre-exemple.

**Étape 3 — Conclure.**
Les entiers $0$, $1$ et $2$ ne réfutent pas l'énoncé, tandis que $3$ le réfute. Le plus petit entier naturel qui convient est donc $3$.

> **Conclusion.** Le plus petit entier naturel tel que $n^2>2n$ est $\boxed{3}$.`,
    r`**Étape 1 — Lire les calculs de l'élève.**
Pour $x=0$ : $x^2+1-2x=1$. Pour $x=1$ : $1+1-2=0$. Pour $x=2$ : $4+1-4=1$. Les trois résultats sont positifs ou nuls, et l'un d'eux vaut $0$.

**Étape 2 — Analyser la portée de ces calculs.**
Une valeur nulle de $x^2+1-2x$ signifie que $x^2+1=2x$ pour ce $x$, pas que l'énoncé est faux. Trois exemples ne démontrent pas que l'énoncé est vrai pour tout réel $x$, et ils ne prouvent pas non plus qu'il est faux, puisqu'aucune valeur négative n'a été exhibée.

**Étape 3 — Éliminer les autres propositions et conclure.**
A et D concluent à tort à la fausseté sans contre-exemple valable. B conclut à tort à la vérité à partir de trois exemples. Seule C est correcte. (En réalité, l'énoncé est vrai, car $x^2+1-2x=(x-1)^2 \ge 0$.)

> **Conclusion.** La bonne réponse est la proposition C : « Ces trois exemples ne prouvent rien, ni la vérité ni la fausseté de l'énoncé. »`,
    r`**Étape 1 — Traduire la négation de l'énoncé.**
L'énoncé « pour tout entier $x$, $|x-2| \ge 1$ » est réfuté par un entier $x$ tel que $|x-2|<1$.

**Étape 2 — Résoudre l'inéquation.**
Pour un réel $x$, $|x-2|<1$ équivaut à $-1<x-2<1$. En ajoutant $2$ partout :
$$1<x<3.$$

**Étape 3 — Chercher les entiers dans cet intervalle.**
Le seul entier strictement compris entre $1$ et $3$ est $x=2$. Vérification : $|2-2|=0<1$, donc $x=2$ réfute bien l'énoncé. Il y a donc exactement un entier qui le réfute.

> **Conclusion.** Il y a $\boxed{1}$ entier $x$ qui réfute l'énoncé (il s'agit de $x=2$).`,
    r`**Étape 1 — Étudier les deux premières propositions.**
A : « pour tout réel $x$, $x^2 \ge 2x$ » est fausse : pour $x=1$, $x^2=1$ et $2x=2$, donc $1<2$. Le contre-exemple $x=1$ suffit.
B : pour tout réel $x$, $(x+1)^2 \ge 0$ est vraie, car un carré est toujours positif ou nul.

**Étape 2 — Étudier la proposition C.**
C : si $n$ est entier, $n^2+n=n(n+1)$ est le produit de deux entiers consécutifs. L'un des deux est pair, donc leur produit est pair. C est vraie.

**Étape 3 — Étudier la proposition D.**
D : « pour tout réel $x$, $|x+1|=|x|+1$ » est fausse. Pour $x=-1$ : $|x+1|=|0|=0$ alors que $|x|+1=1+1=2$. Le contre-exemple $x=-1$ suffit.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout réel $x$, $x^2 \ge 2x$. » et D : « Pour tout réel $x$, $|x+1|=|x|+1$. »`,
    r`**Étape 1 — Rappeler la négation d'un énoncé universel.**
L'énoncé « pour tout $x \in E$, $P(x)$ » est faux si et seulement s'il existe au moins un élément $x_0 \in E$ tel que $P(x_0)$ soit fausse.

**Étape 2 — En déduire le nombre de contre-exemples.**
Un seul élément $x_0$ vérifiant $\overline{P(x_0)}$ suffit à rendre l'énoncé universel faux : il est inutile d'en exhiber plusieurs. En revanche, il faut bien en donner au moins un.

**Étape 3 — Illustrer.**
Pour réfuter « pour tout entier $n$, $n^2+n+3$ est divisible par $3$ », le seul entier $n=1$ suffit, car $1^2+1+3=5$ n'est pas divisible par $3$. Aucun autre contre-exemple n'est nécessaire.

> **Conclusion.** La réponse est « un seul » : un seul contre-exemple suffit pour prouver qu'un énoncé universel est faux.`,
    r`**Étape 1 — Mettre l'égalité sous forme d'équation.**
Soit $x>0$ tel que $x+\frac{1}{x}=2$. On multiplie les deux membres par $x$, qui est non nul :
$$x^2+1=2x.$$

**Étape 2 — Résoudre l'équation.**
En retranchant $2x$ aux deux membres :
$$x^2-2x+1=0, \qquad\text{soit}\qquad (x-1)^2=0.$$
La seule solution est donc $x=1$, qui vérifie bien $x>0$.

**Étape 3 — Vérifier le contre-exemple.**
Pour $x=1$, on a $x+\frac{1}{x}=1+1=2$. L'inégalité stricte $x+\frac{1}{x}>2$ est donc fausse pour $x=1$ : ce réel positif est un contre-exemple à l'énoncé.

> **Conclusion.** Le réel cherché est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $n^2+n+41$ pour $n=40$.**
On remplace $n$ par $40$ :
$$40^2+40+41=1600+40+41=1681.$$

**Étape 2 — Montrer que $1681$ n'est pas premier.**
On remarque que $1681=41^2$, car $41^2=41 \times 41=1681$. Le nombre $1681$ admet donc $41$ comme diviseur autre que $1$ et lui-même : il n'est pas premier.

**Étape 3 — Conclure sur le plus petit entier.**
L'entier $n=40$ fournit une valeur non première : l'affirmation universelle est donc fausse. Comme l'énoncé admet que les valeurs pour $1 \le n \le 39$ sont premières, aucun entier plus petit que $40$ ne la réfute.

> **Conclusion.** Le plus petit entier $n \ge 1$ qui réfute l'affirmation est $\boxed{40}$.`,
    r`**Étape 1 — Identifier la méthode utilisée par l'élève.**
L'élève vérifie l'inégalité $x^2 \ge 2x$ sur quatre valeurs : $x=-2$ donne $4 \ge -4$, $x=2$ donne $4 \ge 4$, $x=3$ donne $9 \ge 6$, $x=5$ donne $25 \ge 10$. Il en déduit que l'énoncé est vrai pour tout réel $x$.

**Étape 2 — Repérer l'erreur.**
Plusieurs exemples ne démontrent jamais un énoncé universel : ils ne couvrent pas tous les réels. De plus, l'énoncé est effectivement faux : pour $x=1$, $x^2=1$ et $2x=2$, donc $1<2$, ce qui contredit $x^2 \ge 2x$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : quatre exemples ne suffisent pas. C est fausse : aucun nombre fixé d'exemples ne démontre un énoncé universel. D est fausse : pour $x=-2$, $(-2)^2=4 \ge -4=2 \times (-2)$, donc $x=-2$ vérifie l'inégalité et n'est pas un contre-exemple. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il a tort : des exemples ne démontrent jamais un énoncé universel, et $x=1$ est un contre-exemple. »`,
    r`**Étape 1 — Caractériser les réels qui réfutent l'énoncé.**
L'énoncé « pour tout réel $x$, $|x|=x$ » est réfuté par les réels $x$ tels que $|x| \neq x$. Or $|x|=x$ si et seulement si $x \ge 0$. Les réels qui réfutent l'énoncé sont donc les réels strictement négatifs.

**Étape 2 — Recenser les entiers concernés.**
Parmi les entiers de l'intervalle $[-5\,;\,5]$, ceux qui sont strictement négatifs sont :
$$-5\,;\,-4\,;\,-3\,;\,-2\,;\,-1.$$

**Étape 3 — Compter et vérifier.**
Il y en a $5$. Vérification : pour $x=-3$, $|x|=3$ alors que $x=-3$, donc $|x| \neq x$ : l'énoncé est bien réfuté. Les entiers $0$, $1$, $2$, $3$, $4$, $5$ vérifient $|x|=x$ et ne le réfutent pas.

> **Conclusion.** Il y a $\boxed{5}$ entiers de l'intervalle $[-5\,;\,5]$ qui réfutent l'énoncé.`,
    r`**Étape 1 — Calculer les deux membres pour $x=2$.**
Pour $x=2$, on a $x^2=2^2=4$ et $2x=2 \times 2=4$. Ainsi, pour $x=2$, $x^2=2x=4$.

**Étape 2 — Tester chaque énoncé en $x=2$.**
A : $x^2 \le 2x$ devient $4 \le 4$, qui est vraie : A n'est pas réfuté par $x=2$.
B : $x^2<2x$ devient $4<4$, qui est fausse : $x=2$ réfute B.
C : $x^2>2x$ devient $4>4$, qui est fausse : $x=2$ réfute C.
D : $x^2=2x$ devient $4=4$, qui est vraie : D n'est pas réfuté par $x=2$.

**Étape 3 — Conclure.**
Les énoncés réfutés par la valeur $x=2$ sont ceux qui affirment une inégalité stricte entre $x^2$ et $2x$, fausse lorsqu'il y a égalité : ce sont B et C.

> **Conclusion.** Les bonnes réponses sont les propositions B : « Pour tout réel $x$, $x^2<2x$. » et C : « Pour tout réel $x$, $x^2>2x$. »`,
    r`**Étape 1 — Valider A et C.**
A est vraie : c'est le principe du contre-exemple. Pour prouver qu'un énoncé universel « pour tout $x \in E$, $P(x)$ » est faux, il suffit de trouver un élément $x_0 \in E$ tel que $P(x_0)$ soit fausse. La proposition C rappelle exactement cette définition : elle est vraie.

**Étape 2 — Éliminer B.**
B est fausse : plusieurs exemples qui vérifient un énoncé universel ne le démontrent jamais, car ils ne couvrent pas tout l'ensemble $E$. Un contre-exemple pourrait exister ailleurs.

**Étape 3 — Éliminer D.**
D est fausse : l'absence de contre-exemple trouvé ne constitue pas une démonstration. Par exemple, l'affirmation « pour tout entier $n \ge 1$, $n^2+n+41$ est premier » est vraie pour $n=1,\ldots,39$ mais fausse pour $n=40$. Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un seul contre-exemple suffit pour prouver qu'un énoncé universel est faux. » et C : « Pour prouver que « pour tout $x \in E$, $P(x)$ » est faux, il faut trouver $x_0 \in E$ tel que $P(x_0)$ soit fausse. »`,
  ],
  "2nde-logique-p6-s0": [
    r`**Étape 1 — Analyser la demande.**
On cherche la phrase qui **annonce** ce que l'on veut prouver, c'est-à-dire qui ouvre la démonstration en recopiant l'énoncé universel à établir : pour tout réel $x$, $(x+1)^2 \ge 0$.

**Étape 2 — Examiner chaque proposition.**
- A vérifie un seul cas particulier ($x = 0$) : ce n'est pas une annonce, et un exemple ne prouve pas une propriété universelle.
- B commence par « Montrons que » et recopie toute la propriété, quantificateur compris : c'est l'annonce attendue.
- C affirme seulement qu'il existe un réel $x$ vérifiant l'inégalité : c'est une propriété plus faible, différente de celle à démontrer.
- D se contente d'écrire « On a », sans annoncer ce que l'on veut prouver ni conclure.

**Étape 3 — Conclure.**
La seule phrase qui annonce correctement la propriété est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Montrons que pour tout réel $x$, $(x+1)^2 \ge 0$. »`,
    r`**Étape 1 — Relire la phrase.**
« Soit $x$ un réel » introduit un réel $x$ que l'on ne choisit pas : il doit convenir à tous les cas de figure. Ce n'est donc pas un exemple particulier.

**Étape 2 — Distinguer « Soit » et « Il existe ».**
- « Soit $x$ » (ou « Fixons $x$ ») introduit un élément **quelconque** : toute propriété démontrée pour ce $x$ vaut alors pour tous les réels.
- « Il existe $x$ » introduit au contraire un élément **particulier**, dont on ne peut pas choisir la valeur à la place d'un autre.

**Étape 3 — Conclure.**
L'adjectif attendu est « quelconque » (ou, dans le même sens, « arbitraire » ou « fixé »).

> **Conclusion.** La réponse est « quelconque » : le mot « Soit » introduit un réel quelconque.`,
    r`**Étape 1 — Analyser la demande.**
On cherche les phrases qui peuvent **clore** une démonstration de « pour tout réel $x$, $x^2 + 1 > 0$ » : elles doivent rappeler explicitement la propriété universelle démontrée.

**Étape 2 — Tester chaque proposition.**
- A : « Ainsi, pour tout réel $x$, $x^2 + 1 > 0$. » Le mot « Ainsi » referme la preuve et le quantificateur « pour tout réel $x$ » est rappelé : proposition correcte.
- B : « Donc, pour tout réel $x$, $x^2 + 1 > 0$. » Même structure avec « Donc » : proposition correcte.
- C : « Par conséquent, pour tout réel $x$, $x^2 + 1 > 0$. » « Par conséquent » introduit la conclusion et la propriété est entièrement recopiée : proposition correcte.
- D : « On a $x^2 + 1 > 0$. » Il manque le quantificateur « pour tout réel $x$ » et aucun mot ne marque la conclusion : proposition incorrecte.

**Étape 3 — Rassembler les réponses.**
Les phrases qui concluent explicitement sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Ainsi, pour tout réel $x$, $x^2 + 1 > 0$ », la proposition B : « Donc, pour tout réel $x$, $x^2 + 1 > 0$ » et la proposition C : « Par conséquent, pour tout réel $x$, $x^2 + 1 > 0$ ».`,
    r`**Étape 1 — Observer la phrase.**
On passe de l'inégalité $x^2 \ge 0$ à l'inégalité $x^2 + 1 \ge 1$ en ajoutant $1$ aux deux membres. La seconde inégalité est une **conséquence** de la première.

**Étape 2 — Choisir le mot de liaison.**
Le mot qui marque cette conséquence est « donc » (quatre lettres), comme « par conséquent » ou « ainsi ». En revanche, « or » introduirait un fait nouveau que l'on va utiliser, et « on a » ne marque aucun lien logique.

**Étape 3 — Vérifier.**
La phrase complète est : « $x^2 \ge 0$, donc $x^2 + 1 \ge 1$. » Chaque ligne du calcul est ainsi justifiée par un mot qui montre le raisonnement.

> **Conclusion.** La réponse est « donc » : le mot « donc » marque la conséquence entre les deux inégalités.`,
    r`**Étape 1 — Se rappeler la structure d'une démonstration.**
Une démonstration commence par une phrase qui **annonce** ce que l'on veut prouver, en recopiant les quantificateurs de l'énoncé.

**Étape 2 — Trouver le mot d'annonce.**
Pour annoncer ce que l'on veut prouver, on emploie le verbe « montrer » à la première personne du pluriel de l'impératif : « Montrons ». La phrase d'annonce complète est donc : « Montrons que pour tout réel $x$, $x^2 \ge 0$. »

**Étape 3 — Éviter les confusions.**
On n'écrirait pas « On a $x^2 \ge 0$ » (cela affirme sans annoncer) ni « Il existe $x$ tel que $x^2 \ge 0$ » (ce n'est pas la propriété à démontrer).

> **Conclusion.** La réponse est « Montrons » : la phrase d'annonce est « Montrons que pour tout réel $x$, $x^2 \ge 0$. »`,
    r`**Étape 1 — Analyser la rédaction.**
L'élève calcule $(x-1)^2$ pour trois valeurs : $x = 0$ donne $1$, $x = 1$ donne $0$ et $x = 2$ donne $1$. Les trois résultats sont bien positifs ou nuls : les calculs sont exacts.

**Étape 2 — Repérer le défaut logique.**
La propriété à démontrer commence par « pour tout réel $x$ » : elle doit être établie pour un réel $x$ quelconque, pas seulement pour quelques valeurs. Trois exemples, même justes, ne prouvent jamais une propriété universelle ; il faudrait raisonner sur un $x$ quelconque, en écrivant par exemple que le carré d'un réel est toujours positif ou nul.

**Étape 3 — Éliminer les autres propositions.**
B est faux : pour $x = 0$, $(0-1)^2 = 1 \ge 0$, le calcul est juste. C est faux : ajouter une phrase d'annonce ne corrigerait pas le raisonnement. D est faux : aucun nombre fini d'exemples ne suffit pour démontrer une propriété valable pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « Vérifier quelques exemples ne démontre pas une propriété valable pour tout réel $x$. »`,
    r`**Étape 1 — Rappeler le rôle de chaque formulation.**
Pour démontrer « pour tout réel $x$ », on introduit un réel $x$ **quelconque** : il ne doit pas être choisi parmi d'autres, et la conclusion obtenue vaudra alors pour tous les réels.

**Étape 2 — Examiner chaque phrase.**
- A : « Soit $x$ un réel arbitraire. » Le mot « Soit » introduit un réel quelconque : proposition correcte.
- B : « Fixons un réel $x$ quelconque. » « Fixons » joue le même rôle : proposition correcte.
- C : « Soit $x \in \mathbb{R}$. » C'est l'écriture abrégée de « Soit $x$ un réel » : proposition correcte.
- D : « Il existe un réel $x$ tel que $x \ge 0$. » « Il existe » introduit un réel **particulier** : on ne peut pas le remplacer par un autre, et une telle phrase ne permet pas de conclure pour tout réel $x$. Proposition incorrecte.

**Étape 3 — Rassembler les réponses.**
Les phrases correctes sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Soit $x$ un réel arbitraire », la proposition B : « Fixons un réel $x$ quelconque » et la proposition C : « Soit $x \in \mathbb{R}$ ».`,
    r`**Étape 1 — Analyser la demande.**
Il s'agit de prouver une **égalité entre expressions valable pour tout réel $x$**. Elle doit donc être établie par un calcul valable pour un réel $x$ quelconque, et non par des vérifications sur des valeurs particulières.

**Étape 2 — Examiner les propositions.**
- A : le calcul pour $x = 2$ est juste, mais un seul exemple ne prouve pas une propriété valable pour tout réel $x$.
- B : la vérification pour $x = 0$ donne bien $-3 = -3$, mais elle ne prouve rien pour les autres réels.
- C : même avec trois valeurs, on ne démontre pas une égalité valable pour tout réel $x$.
- D : pour un réel $x$ quelconque, on développe le membre de gauche :
$$(2x-3)(x+1) = 2x^2 + 2x - 3x - 3 = 2x^2 - x - 3.$$
L'égalité est ainsi démontrée pour tout réel $x$ : la rédaction est rigoureuse.

**Étape 3 — Conclure.**
Seule la proposition D raisonne sur un réel $x$ quelconque.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout réel $x$, on développe : $(2x-3)(x+1) = 2x^2 + 2x - 3x - 3 = 2x^2 - x - 3$. »`,
    r`**Étape 1 — Comprendre la preuve par disjonction de cas.**
On veut montrer que, pour tout entier naturel $n$, $n(n+1)$ est pair. On partage les entiers naturels en catégories selon la parité de $n$, puis on démontre la propriété dans chaque catégorie.

**Étape 2 — Identifier les cas.**
Tout entier naturel $n$ est soit **pair** (il s'écrit $n = 2k$ avec $k \in \mathbb{N}$), soit **impair** (il s'écrit $n = 2k + 1$ avec $k \in \mathbb{N}$). Il y a donc exactement deux cas, qui couvrent toutes les possibilités.

**Étape 3 — Vérifier la méthode.**
- Si $n$ est pair, $n = 2k$, donc $n(n+1) = 2k(n+1)$ est pair.
- Si $n$ est impair, $n+1$ est pair, donc $n(n+1)$ est pair.

Dans tous les cas, $n(n+1)$ est pair. La disjonction de cas porte bien sur deux cas.

> **Conclusion.** Il faut distinguer $\boxed{2}$ cas : $n$ pair et $n$ impair.`,
    r`**Étape 1 — Se rappeler la structure attendue.**
Une démonstration rédigée dans les règles suit toujours le même ordre : on annonce ce que l'on veut prouver (« Montrons que pour tout réel $x$, $x^2 + 1 > 0$ »), on pose les hypothèses (« Soit $x \in \mathbb{R}$ »), on écrit les calculs justifiés (« $x^2 \ge 0$, donc $x^2 + 1 \ge 1$ »), puis on conclut explicitement (« Ainsi, pour tout réel $x$, $x^2 + 1 > 0$ »).

**Étape 2 — Examiner chaque ordre proposé.**
- A commence par conclure : ordre incorrect.
- B suit exactement l'ordre attendu : annonce, hypothèses, calculs justifiés, conclusion : ordre correct.
- C conclut avant d'avoir annoncé la propriété et avant tout calcul : ordre incorrect.
- D place la conclusion avant l'annonce et les hypothèses : ordre incorrect.

**Étape 3 — Conclure.**
Le seul ordre cohérent est celui de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Annoncer ce que l'on veut prouver, poser les hypothèses, calculer en justifiant, puis conclure. »`,
    r`**Étape 1 — Annoncer ce que l'on veut prouver.**
Pour tout réel $x$, on veut montrer que $(x+3)^2 - (x-3)^2 = 12x$. Comme l'égalité doit valoir pour tout réel $x$, on développe pour un réel $x$ quelconque.

**Étape 2 — Développer chaque carré.**
On utilise les identités remarquables $(a+b)^2 = a^2 + 2ab + b^2$ et $(a-b)^2 = a^2 - 2ab + b^2$ :
$$(x+3)^2 = x^2 + 6x + 9 \qquad\text{et}\qquad (x-3)^2 = x^2 - 6x + 9.$$

**Étape 3 — Soustraire et réduire.**
$$(x+3)^2 - (x-3)^2 = (x^2 + 6x + 9) - (x^2 - 6x + 9) = x^2 + 6x + 9 - x^2 + 6x - 9 = 12x.$$
Les termes $x^2$ et $9$ s'éliminent : l'expression réduite est $12x$.

**Étape 4 — Conclure.**
Ainsi, pour tout réel $x$, $(x+3)^2 - (x-3)^2 = 12x$.

> **Conclusion.** L'expression développée et réduite est $\boxed{12x}$.`,
    r`**Étape 1 — Analyser la demande.**
Il faut une rédaction qui prouve « pour tout réel $x$, $x^2 + 1 > 0$ » pour un réel $x$ quelconque, en justifiant chaque étape et en concluant explicitement.

**Étape 2 — Examiner chaque proposition.**
- A : le calcul pour $x = -1$ est juste ($(-1)^2 + 1 = 2$), mais un exemple ne prouve pas une propriété valable pour tout réel $x$.
- B : deux exemples ne suffisent pas davantage ; la conclusion est injustifiée.
- C : « Soit $x$ un réel » introduit un réel quelconque ; comme $x^2 \ge 0$, on a $x^2 + 1 \ge 1 > 0$, et la phrase « Ainsi, pour tout réel $x$… » conclut explicitement. La rédaction est complète et rigoureuse.
- D : partir d'un cas particulier (« il existe un réel $x$ ») ne permet pas de conclure pour tout réel $x$.

**Étape 3 — Conclure.**
Seule la proposition C mène le raisonnement pour un réel $x$ quelconque.

> **Conclusion.** La bonne réponse est la proposition C : « Soit $x$ un réel. On sait que $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. Ainsi, pour tout réel $x$, $x^2 + 1 > 0$. »`,
    r`**Étape 1 — Repérer les quatre étapes de la démonstration.**
La démonstration contient : une annonce (« Montrons que pour tout réel $x$… »), une hypothèse (« Soit $x \in \mathbb{R}$ »), un calcul justifié (« $(x+1)^2 \ge 0$ car un carré est positif ou nul ») et une conclusion (« Donc, pour tout réel $x$… »).

**Étape 2 — Évaluer chaque affirmation.**
- A : la première phrase annonce bien la propriété à prouver, quantificateur compris : affirmation vraie.
- B : « Soit $x \in \mathbb{R}$ » introduit un réel $x$ quelconque : affirmation vraie.
- C : la dernière phrase rappelle la propriété pour tout réel $x$ après le mot « Donc » : c'est une conclusion explicite, affirmation vraie.
- D : la démonstration n'a pas besoin de vérifier $x = 0$ ; elle raisonne sur un réel $x$ quelconque, ce qui est justement la bonne méthode : affirmation fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « La phrase « Montrons que… » annonce ce que l'on veut prouver », la proposition B : « Le mot « Soit » introduit un réel $x$ quelconque » et la proposition C : « La dernière phrase est une conclusion explicite ».`,
    r`**Étape 1 — Comprendre la situation.**
On veut montrer que, pour tout entier naturel $n$, le produit $n(n+1)(n+2)$ est divisible par $3$. On classe les entiers $n$ selon le reste de leur division euclidienne par $3$.

**Étape 2 — Lister les restes possibles.**
Par la division euclidienne, tout entier $n$ s'écrit $n = 3q + r$ avec $r \in \{0\,;\,1\,;\,2\}$. Il y a donc trois cas distincts : $r = 0$, $r = 1$ et $r = 2$.

**Étape 3 — Vérifier que chaque cas aboutit.**
- Si $n = 3q$, alors $3$ divise $n$, donc $3$ divise le produit $n(n+1)(n+2)$.
- Si $n = 3q + 1$, alors $n+2 = 3q + 3 = 3(q+1)$ est divisible par $3$.
- Si $n = 3q + 2$, alors $n+1 = 3q + 3 = 3(q+1)$ est divisible par $3$.

Dans tous les cas, $3$ divise $n(n+1)(n+2)$ : les trois cas suffisent.

> **Conclusion.** Il faut envisager $\boxed{3}$ cas distincts.`,
    r`**Étape 1 — Lire la rédaction de l'élève.**
L'élève calcule $(x-1)^2$ pour la seule valeur $x = 2$ : il obtient $(2-1)^2 = 1 \ge 0$. Le calcul est exact.

**Étape 2 — Identifier le défaut.**
La propriété à démontrer commence par « pour tout réel $x$ » : elle doit être établie pour un réel $x$ quelconque. Or l'élève ne la vérifie que sur un seul exemple particulier, $x = 2$ ; cela ne prouve pas la propriété pour les autres réels. Pour conclure correctement, il faudrait écrire : « Soit $x$ un réel. On a $(x-1)^2 \ge 0$ car un carré est positif ou nul. Ainsi, pour tout réel $x$, $(x-1)^2 \ge 0$. »

**Étape 3 — Éliminer les autres critiques.**
B est faux : $(2-1)^2 = 1^2 = 1 \ge 0$, le calcul est juste. C est faux : la propriété n'est pas démontrée pour autant. D est faux : ajouter un autre exemple ($x = 3$) ne comblerait pas le manque de généralité.

> **Conclusion.** La bonne réponse est la proposition A : « Il vérifie la propriété sur un seul exemple particulier au lieu de raisonner pour un réel $x$ quelconque. »`,
    r`**Étape 1 — Préciser le domaine de validité.**
La fonction $f$ est définie pour tout réel $x \neq 1$, car le dénominateur $x - 1$ doit être non nul. L'égalité que l'on va établir devra donc être justifiée pour tout réel $x$ de cet ensemble de définition, et pas seulement pour $x = 0$.

**Étape 2 — Factoriser le numérateur.**
Le numérateur est un carré parfait : pour tout réel $x$,
$$x^2 - 2x + 1 = (x - 1)^2.$$

**Étape 3 — Simplifier le quotient.**
Pour tout réel $x \neq 1$, on a $x - 1 \neq 0$, donc on peut simplifier par $x - 1$ :
$$f(x) = \frac{(x-1)^2}{x-1} = \frac{(x-1)(x-1)}{x-1} = x - 1.$$
L'expression simplifiée est donc $x - 1$, valable pour tout réel $x \neq 1$.

**Étape 4 — Vérifier.**
Par exemple, pour $x = 3$ : $f(3) = \frac{9 - 6 + 1}{3 - 1} = \frac{4}{2} = 2$ et $3 - 1 = 2$. Le résultat est cohérent, sans que cette vérification remplace la preuve générale.

> **Conclusion.** Pour tout réel $x \neq 1$, l'expression simplifiée est $\boxed{x-1}$.`,
    r`**Étape 1 — Analyser la demande.**
Il faut démontrer une **inégalité stricte valable pour tout réel $x$**. Une rédaction complète doit introduire un réel $x$ quelconque, justifier le calcul, puis conclure explicitement.

**Étape 2 — Examiner chaque proposition.**
- A : les trois valeurs testées donnent bien un résultat positif, mais trois exemples ne démontrent pas une propriété valable pour tout réel $x$.
- B : partir d'un seul réel vérifiant l'inégalité ne permet pas de conclure pour tous les réels.
- C : l'égalité $x^2 + 2x + 3 = (x+1)^2 + 2$ est juste, mais l'argument n'est donné que pour $x \ge 0$ : il ne couvre pas les réels négatifs.
- D : on fixe un réel $x$ quelconque, on écrit $x^2 + 2x + 3 = (x+1)^2 + 2$, puis on utilise $(x+1)^2 \ge 0$ pour obtenir $(x+1)^2 + 2 \ge 2 > 0$, et on conclut explicitement pour tout réel $x$. La rédaction est rigoureuse et complète.

**Étape 3 — Vérifier le calcul.**
On a bien $(x+1)^2 + 2 = x^2 + 2x + 1 + 2 = x^2 + 2x + 3$.

> **Conclusion.** La bonne réponse est la proposition D : « Soit $x$ un réel. On a $x^2 + 2x + 3 = (x+1)^2 + 2$. Or $(x+1)^2 \ge 0$, donc $(x+1)^2 + 2 \ge 2 > 0$. Ainsi, pour tout réel $x$, $x^2 + 2x + 3 > 0$. »`,
    r`**Étape 1 — Tester l'égalité annoncée.**
L'élève affirme que $(x+2)^2 = x^2 + 4$ pour tout réel $x$. Pour $x = 1$ : $(1+2)^2 = 9$ alors que $1^2 + 4 = 5$. L'égalité est donc fausse : la proposition A est justifiée.

**Étape 2 — Analyser la preuve par l'exemple.**
L'élève vérifie l'égalité pour $x = 0$ seulement : $(0+2)^2 = 4 = 0^2 + 4$. Cette vérification est exacte, mais un exemple ne démontre jamais une propriété valable pour tout réel $x$. La proposition B est justifiée.

**Étape 3 — Examiner les deux dernières critiques.**
- C : ajouter des vérifications pour $x = 1$ et $x = 2$ ne rendrait pas l'égalité vraie pour tout réel $x$ (elle est d'ailleurs fausse pour ces valeurs). La proposition C est injustifiée.
- D : pour un réel $x$ quelconque, le développement donne $(x+2)^2 = x^2 + 4x + 4$, qui n'est pas égal à $x^2 + 4$ (ils diffèrent du terme $4x$). La proposition D est justifiée.

**Étape 4 — Conclure.**
Les critiques justifiées sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « L'égalité annoncée est fausse : pour $x = 1$, $(1+2)^2 = 9$ alors que $1^2 + 4 = 5$ », la proposition B : « Vérifier l'égalité pour $x = 0$ ne démontre rien pour un réel $x$ quelconque » et la proposition D : « Pour un réel $x$ quelconque, le développement donne $(x+2)^2 = x^2 + 4x + 4$, différent de $x^2 + 4$ ».`,
    r`**Étape 1 — Identifier l'implication à démontrer.**
La proposition s'écrit, pour tout entier $n$ : « $n^2$ impair $\Rightarrow$ $n$ impair ». On note $P$ : « $n^2$ est impair » et $Q$ : « $n$ est impair ». On veut montrer $P \Rightarrow Q$.

**Étape 2 — Écrire la contraposée.**
La contraposée de $P \Rightarrow Q$ est $\text{non } Q \Rightarrow \text{non } P$. Or « $n$ n'est pas impair » signifie « $n$ est pair », et « $n^2$ n'est pas impair » signifie « $n^2$ est pair ». La contraposée est donc : « si $n$ est pair, alors $n^2$ est pair ».

**Étape 3 — Examiner les autres propositions.**
- A est la réciproque : elle ne donne pas l'implication voulue.
- B est la contraposée de la réciproque, pas celle de l'implication de départ.
- D est la négation de la propriété, pas une implication à démontrer.

**Étape 4 — Conclure.**
Pour prouver que « $n^2$ impair $\Rightarrow$ $n$ impair », il suffit de démontrer que « $n$ pair $\Rightarrow$ $n^2$ pair » (ce qui se fait en écrivant $n = 2k$, d'où $n^2 = 4k^2 = 2(2k^2)$).

> **Conclusion.** La bonne réponse est la proposition C : « Si $n$ est pair, alors $n^2$ est pair. »`,
    r`**Étape 1 — Annoncer le calcul.**
On veut démontrer que, pour tout réel $x$, $(x+1)^4 - (x-1)^4 = 8x(x^2 + 1)$. On développe chaque puissance quatrième pour un réel $x$ quelconque.

**Étape 2 — Calculer $(x+1)^4$ par étapes.**
On sait que $(x+1)^2 = x^2 + 2x + 1$, d'où
$$(x+1)^4 = \left(x^2 + 2x + 1\right)^2 = x^4 + 4x^3 + 6x^2 + 4x + 1.$$

**Étape 3 — Calculer $(x-1)^4$ de même.**
De façon symétrique, $(x-1)^2 = x^2 - 2x + 1$, donc
$$(x-1)^4 = x^4 - 4x^3 + 6x^2 - 4x + 1.$$

**Étape 4 — Soustraire et repérer le coefficient de $x^3$.**
$$(x+1)^4 - (x-1)^4 = 8x^3 + 8x = 8x(x^2 + 1).$$
Dans ce développement réduit, le terme en $x^3$ est $8x^3$ : son coefficient est $8$, ce qui correspond bien au membre de droite $8x(x^2+1)$.

> **Conclusion.** Le coefficient de $x^3$ est $\boxed{8}$.`,
  ],
  "2nde-logique-p7-s0": [
    r`**Étape 1 — Identifier l'hypothèse et la conclusion.**
Dans la proposition « Si $ABCD$ est un carré, alors $ABCD$ est un rectangle », l'hypothèse est « $ABCD$ est un carré » et la conclusion est « $ABCD$ est un rectangle ». La réciproque s'obtient en échangeant l'hypothèse et la conclusion : « Si $ABCD$ est un rectangle, alors $ABCD$ est un carré. »

**Étape 2 — Vérifier la valeur de vérité de chaque énoncé.**
La proposition de départ est vraie : tout carré a quatre angles droits, donc est un rectangle. Sa réciproque est fausse : un rectangle dont les côtés mesurent $4$ et $2$ n'est pas un carré, c'est un contre-exemple.

**Étape 3 — Éliminer les autres propositions.**
B s'obtient en niant l'hypothèse et la conclusion : c'est la proposition équivalente à l'énoncé de départ, pas sa réciproque. C est l'énoncé « non carré donc non rectangle », faux avec le même rectangle $4 \times 2$. D est tout simplement la proposition de départ. Seule A échange hypothèse et conclusion.

> **Conclusion.** La bonne réponse est la proposition A : « Si $ABCD$ est un rectangle, alors $ABCD$ est un carré. »`,
    r`**Étape 1 — Appliquer la règle de négation d'un universel.**
La négation de « $\forall x \in \mathbb{R},\ P(x)$ » est « $\exists x \in \mathbb{R},\ \text{non } P(x)$ » : on remplace le quantificateur $\forall$ par $\exists$ et on nie la propriété. On n'obtient jamais un énoncé qui commence encore par $\forall$.

**Étape 2 — Nier l'inégalité.**
Ici $P(x)$ est « $x^2 \ge 1$ ». Sa négation est « $x^2 < 1$ » : l'inégalité large $\ge$ devient l'inégalité stricte $<$. La négation de la proposition est donc $\exists x \in \mathbb{R},\ x^2 < 1$.

**Étape 3 — Éliminer les autres propositions.**
A et B commencent par $\forall$ : elles ne peuvent pas être la négation d'un énoncé universel. De plus B affirme que tous les carrés sont strictement inférieurs à $1$, ce qui est faux (pour $x = 2$, $x^2 = 4$). D garde $\exists$ mais utilise $\le$ : la négation de $x^2 \ge 1$ est $x^2 < 1$, pas $x^2 \le 1$ ; avec $\le$, la valeur $x = 1$ serait acceptée alors qu'elle vérifie $x^2 \ge 1$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x \in \mathbb{R},\ x^2 < 1$ ».`,
    r`**Étape 1 — Interpréter l'inégalité sur la droite réelle.**
L'inégalité $x \ge 2$ signifie que $x$ appartient à l'intervalle $[2\,;\,+\infty[$. Sa négation est donc « $x$ n'appartient pas à $[2\,;\,+\infty[$ », c'est-à-dire $x < 2$.

**Étape 2 — Éviter le piège de l'inégalité large.**
Il ne faut pas recopier le symbole $\ge$ en le retournant en $\le$. En effet, $x = 2$ vérifie $x \ge 2$, donc $x = 2$ ne doit pas vérifier la négation. Or l'inégalité $x \le 2$ est vraie pour $x = 2$ : elle ne peut pas convenir. La négation de $\ge$ est $<$.

**Étape 3 — Éliminer les autres propositions.**
A, $x \le 2$, accepte à tort $x = 2$. C, $x > 2$, refuse $x = 1$ alors que $1$ vérifie bien la négation de $x \ge 2$ (car $1 < 2$). D, $x \neq 2$, accepte $x = 3$, qui vérifie pourtant $x \ge 2$. Seule B traduit correctement la négation.

> **Conclusion.** La bonne réponse est la proposition B : « $x < 2$ ».`,
    r`**Étape 1 — Reconnaître la nature des objets.**
L'intervalle $[1\,;\,3]$ est l'ensemble des nombres réels compris entre $1$ et $3$. Le nombre $2$ est un élément, tandis que $\{2\}$ est un ensemble qui contient un seul élément, le nombre $2$.

**Étape 2 — Utiliser le bon symbole.**
- Pour un élément et un ensemble, on utilise l'appartenance $\in$ : comme $1 \le 2 \le 3$, on a $2 \in [1\,;\,3]$. A est correcte.
- Pour deux ensembles, on utilise l'inclusion $\subset$ : le seul élément de $\{2\}$ est $2$, qui appartient à $[1\,;\,3]$, donc $\{2\} \subset [1\,;\,3]$. B est correcte.

**Étape 3 — Éliminer les écritures fautives.**
C est incorrecte : $2$ est un nombre, pas un ensemble, on n'écrit pas $2 \subset [1\,;\,3]$. D est incorrecte : $\{2\}$ est un ensemble, ce n'est pas un nombre réel de l'intervalle, on n'écrit pas $\{2\} \in [1\,;\,3]$. Les symboles $\in$ et $\subset$ ne sont donc pas interchangeables.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2 \in [1\,;\,3]$ » et la proposition B : « $\{2\} \subset [1\,;\,3]$ ».`,
    r`**Étape 1 — Se rappeler la négation d'un énoncé universel.**
La négation de « $\forall x \in E,\ P(x)$ » est « $\exists x \in E,\ \text{non } P(x)$ » : il suffit qu'il existe au moins un élément $x$ de $E$ pour lequel $P(x)$ est fausse.

**Étape 2 — En déduire le nombre de contre-exemples.**
Prouver que « $\forall x \in E,\ P(x)$ » est fausse revient à prouver que sa négation est vraie, c'est-à-dire à exhiber un élément $x$ de $E$ tel que $P(x)$ soit fausse. Un seul élément de ce type, appelé contre-exemple, suffit donc.

**Étape 3 — Distinguer réfutation et démonstration.**
Attention : un seul contre-exemple suffit pour réfuter un énoncé universel, mais un ou plusieurs exemples ne suffisent jamais pour le démontrer. Pour prouver que « $\forall x \in E,\ P(x)$ » est vraie, il faut un raisonnement valable pour tout $x \in E$. Ici on demande seulement le nombre de contre-exemples suffisant pour prouver que la proposition est fausse.

> **Conclusion.** Il suffit d'un seul contre-exemple : $\boxed{1}$.`,
    r`**Étape 1 — Analyser la proposition $P$.**
$P$ s'écrit « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » : pour chaque réel $x$, il existe un réel $y$ tel que $y > x$. Pour un $x$ donné, on peut choisir $y = x + 1$, qui est bien un réel et vérifie $x + 1 > x$. Donc $P$ est vraie.

**Étape 2 — Analyser la proposition $Q$.**
$Q$ s'écrit « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ » : il existerait un réel $y$, choisi une fois pour toutes, strictement plus grand que tous les réels $x$. C'est impossible : pour un réel $y$ quelconque, en prenant $x = y$, on obtient $y > y$, ce qui est faux. Aucun réel n'est plus grand que tous les autres, donc $Q$ est fausse.

**Étape 3 — Comparer et éliminer les autres propositions.**
L'ordre des quantificateurs change le sens : dans $P$, $y$ peut dépendre de $x$ ; dans $Q$, $y$ doit être choisi avant $x$ et convenir à tous les $x$ à la fois. On a donc $P$ vraie et $Q$ fausse. A, C et D sont contredites par l'une de ces deux valeurs de vérité.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ est vraie et $Q$ est fausse. »`,
    r`**Étape 1 — Traduire l'encadrement.**
Pour un réel $x$, l'encadrement $1 \le x \le 5$ signifie que $1 \le x$ et que $x \le 5$ : c'est une conjonction, autrement dit $x \in [1\,;\,5]$.

**Étape 2 — Nier une conjonction.**
La négation de « $A$ et $B$ » est « non $A$ ou non $B$ ». Or la négation de $1 \le x$ est $x < 1$, et la négation de $x \le 5$ est $x > 5$. Ainsi, la négation de $1 \le x \le 5$ est : $x < 1$ ou $x > 5$. C'est exactement la proposition A.

**Étape 3 — Reconnaître la non-appartenance à l'intervalle.**
Dire $x < 1$ ou $x > 5$, c'est dire que $x$ n'est pas compris entre $1$ et $5$, donc $x \notin [1\,;\,5]$. La proposition C est donc équivalente à la négation de l'encadrement.

**Étape 4 — Éliminer B et D.**
B exige à la fois $x < 1$ et $x > 5$ : aucun réel ne vérifie ces deux conditions, donc B n'est pas équivalente à la négation. D utilise les inégalités larges $\le$ et $\ge$ : elle est vraie pour $x = 1$ et pour $x = 5$, qui vérifient pourtant $1 \le x \le 5$. Les bornes doivent être exclues de la négation.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x < 1$ ou $x > 5$ » et la proposition C : « $x \notin [1\,;\,5]$ ».`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
Pour réfuter « pour tout entier naturel $n$, $n^2 + n + 11$ est premier », il faut trouver un entier $n \ge 0$ tel que $n^2 + n + 11$ ne soit pas premier, c'est-à-dire admette un diviseur autre que $1$ et lui-même.

**Étape 2 — Tester les premiers entiers.**
Calculons $n^2 + n + 11$ pour $n = 0$ à $9$ :
- $n = 0$ : $11$ ; $n = 1$ : $13$ ; $n = 2$ : $17$ ; $n = 3$ : $23$ ; $n = 4$ : $31$ ;
- $n = 5$ : $41$ ; $n = 6$ : $53$ ; $n = 7$ : $67$ ; $n = 8$ : $83$ ; $n = 9$ : $101$.
Ces dix nombres sont tous premiers : aucun n'est divisible par $2$, $3$, $5$ ou $7$, les seuls nombres premiers à envisager pour tester un nombre inférieur ou égal à $101$.

**Étape 3 — Trouver le premier échec.**
Pour $n = 10$ : $n^2 + n + 11 = 100 + 10 + 11 = 121 = 11^2$. Or $121$ n'est pas premier. Comme tous les entiers $n$ de $0$ à $9$ donnent un nombre premier, $10$ est le plus petit entier naturel qui fournit un contre-exemple.

> **Conclusion.** Le plus petit contre-exemple est obtenu pour $n = 10$, car $10^2 + 10 + 11 = 121 = 11^2$ n'est pas premier : $\boxed{10}$.`,
    r`**Étape 1 — Comprendre ce que signifie $A = B$.**
Deux ensembles $A$ et $B$ sont égaux lorsqu'ils ont exactement les mêmes éléments : tout élément de $A$ appartient à $B$, et tout élément de $B$ appartient à $A$.

**Étape 2 — Justifier la double inclusion.**
Si $A \subset B$ et $B \subset A$, alors tout élément de $A$ est dans $B$ et tout élément de $B$ est dans $A$, donc $A$ et $B$ ont les mêmes éléments : $A = B$. Réciproquement, si $A = B$, alors $A \subset B$ et $B \subset A$. Pour démontrer une égalité d'ensembles, il faut donc démontrer les deux inclusions.

**Étape 3 — Éliminer les autres propositions.**
A et B ne donnent qu'une seule inclusion, ce qui ne suffit pas : par exemple $A = \{1\}$ et $B = \{1\,;\,2\}$ vérifient $A \subset B$ sans être égaux. C, $A \cap B = \varnothing$, signifie que $A$ et $B$ sont disjoints, ce qui n'a aucun rapport avec l'égalité (et contredit $A = B$ dès que $A$ n'est pas vide). D est le bon critère.

> **Conclusion.** La bonne réponse est la proposition D : « $A \subset B$ et $B \subset A$ ».`,
    r`**Étape 1 — Repérer l'hypothèse cachée de la division.**
L'élève divise les deux membres de $x^2 = 3x$ par $x$. Or on ne peut diviser par $x$ que si $x \neq 0$. Son raisonnement suppose donc implicitement $x \neq 0$ : il ne traite que le cas $x \neq 0$ et laisse de côté le cas $x = 0$.

**Étape 2 — Traiter le cas oublié $x = 0$.**
Remplaçons $x$ par $0$ dans l'équation : à gauche $0^2 = 0$, à droite $3 \times 0 = 0$. L'égalité $0 = 0$ est vraie, donc $x = 0$ est bien une solution de l'équation. C'est la solution que l'élève a perdue.

**Étape 3 — Résoudre sans division.**
On passe tout dans le premier membre et on factorise :
$$x^2 = 3x \iff x^2 - 3x = 0 \iff x(x - 3) = 0 \iff x = 0 \text{ ou } x = 3.$$
L'ensemble des solutions est $\{0\,;\,3\}$, et la solution oubliée est $0$.

> **Conclusion.** La solution oubliée est $x = \boxed{0}$.`,
    r`**Étape 1 — Vérifier les lignes une par une.**
Ligne (1) : si $\sqrt{2x+3} = x$, alors les deux membres sont égaux et, en élevant au carré, on obtient $2x+3 = x^2$ : cette implication est vraie. Ligne (2) : $2x+3 = x^2 \iff x^2 - 2x - 3 = 0$, c'est correct. Ligne (3) : $(x-3)(x+1) = x^2 - 2x - 3$, donc l'équivalence est juste.

**Étape 2 — Repérer l'implication utilisée à l'envers.**
La ligne (1) n'est qu'une implication dans le sens $\sqrt{2x+3} = x \Rightarrow 2x+3 = x^2$. Elle ne dit pas que tout réel vérifiant $2x+3 = x^2$ vérifie l'équation de départ : élever au carré peut introduire des solutions parasites. Pour conclure, il faut donc vérifier les candidats dans l'équation initiale, ce que l'élève ne fait pas.

**Étape 3 — Tester les deux candidats.**
Pour $x = 3$ : $\sqrt{2 \times 3 + 3} = \sqrt{9} = 3$, donc $3$ est solution. Pour $x = -1$ : $\sqrt{2 \times (-1) + 3} = \sqrt{1} = 1$, alors que $x = -1$ ; comme $1 \neq -1$, $-1$ n'est pas solution. L'ensemble des solutions est $\{3\}$.

**Étape 4 — Éliminer les autres propositions.**
A est fausse : l'égalité obtenue à la ligne (1) est correcte. B est fausse : de $2x+3 = x^2$ on tire bien $x^2 - 2x - 3 = 0$, et non $x^2 + 2x + 3 = 0$. C est fausse : la factorisation $(x-3)(x+1)$ est exacte. D est la seule proposition qui décrit l'erreur.

> **Conclusion.** La bonne réponse est la proposition D : « À la ligne (4) : la ligne (1) n'est qu'une implication, et $x = -1$ ne vérifie pas l'équation de départ. »`,
    r`**Étape 1 — Évaluer la proposition $P$.**
$P$ affirme que $x^2 + 2x \ge 0$ pour tout réel $x$. Testons $x = -1$ : $(-1)^2 + 2 \times (-1) = 1 - 2 = -1 < 0$. L'inégalité est donc fausse pour $x = -1$ : $P$ est fausse, et $-1$ est un contre-exemple de $P$. Ainsi A est fausse et D est vraie.

**Étape 2 — Nier $P$ correctement.**
La négation de « $\forall x \in \mathbb{R},\ x^2 + 2x \ge 0$ » s'obtient en remplaçant $\forall$ par $\exists$ et en niant l'inégalité : on obtient « $\exists x \in \mathbb{R},\ x^2 + 2x < 0$ ». La négation de $\ge$ est $<$, pas $\ge$. La proposition B est donc vraie, tandis que C est fausse car elle conserve $\forall$ au lieu de $\exists$.

**Étape 3 — Vérifier la cohérence.**
La négation obtenue en B est vraie : le réel $x = -1$ donne bien $x^2 + 2x = -1 < 0$. Tout est cohérent : $P$ est fausse, sa négation est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La négation de $P$ est $\exists x \in \mathbb{R},\ x^2 + 2x < 0$. » et la proposition D : « Le réel $-1$ est un contre-exemple de $P$. »`,
    r`**Étape 1 — Étudier le domaine de validité.**
L'écriture $\dfrac{x^2 - 1}{x - 1}$ n'a de sens que si le dénominateur $x - 1$ est non nul, c'est-à-dire si $x \neq 1$. Pour $x = 1$, l'écriture de gauche n'est pas définie : on ne peut pas diviser par $0$.

**Étape 2 — Simplifier pour $x \neq 1$.**
Pour tout réel $x \neq 1$, on factorise $x^2 - 1 = (x - 1)(x + 1)$, puis :
$$\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1.$$
L'égalité est donc vraie pour tout réel $x \neq 1$.

**Étape 3 — Identifier la valeur fautive.**
L'affirmation « pour tout réel $x$ » est fausse uniquement lorsque $x = 1$ : c'est la seule valeur où le membre de gauche n'existe pas, alors que le membre de droite vaut $2$. La valeur cherchée est donc $1$.

> **Conclusion.** L'affirmation est fausse pour $x = \boxed{1}$, valeur pour laquelle le dénominateur $x - 1$ s'annule.`,
    r`**Étape 1 — Examiner les écritures vraies.**
L'intervalle $A = [0\,;\,2]$ contient tous les réels compris entre $0$ et $2$. Comme $0 \le 1 \le 2$, on a $1 \in A$ : A est correcte. Les nombres $1$ et $2$ appartiennent tous deux à $A$, donc l'ensemble $\{1\,;\,2\}$ est inclus dans $A$ : C est correcte.

**Étape 2 — Examiner l'inclusion $A \subset B$.**
L'ensemble $B = \{0\,;\,1\,;\,2\}$ ne contient que trois nombres. Or $A$ contient par exemple $0,5$ (ou $\frac{1}{2}$), qui n'appartient pas à $B$. Donc $A$ n'est pas inclus dans $B$ : B est incorrecte.

**Étape 3 — Examiner $B \in A$.**
Les éléments de $A$ sont des nombres réels ; $B$ est un ensemble, ce n'est pas un réel de l'intervalle $[0\,;\,2]$. L'écriture $B \in A$ n'a pas de sens ici : D est incorrecte. On peut en revanche écrire $B \subset A$, qui est vrai.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1 \in A$ » et la proposition C : « $\{1\,;\,2\} \subset A$ ».`,
    r`**Étape 1 — Identifier ce que l'élève a démontré.**
L'élève part d'un entier $n$ quelconque tel que $n \in A$, c'est-à-dire tel que $n$ soit pair, et il démontre que $n^2$ est pair, donc que $n \in B$. Il a donc démontré que tout élément de $A$ appartient à $B$, c'est-à-dire l'inclusion $A \subset B$.

**Étape 2 — Repérer l'inclusion manquante.**
Pour conclure $A = B$, il faut démontrer les deux inclusions $A \subset B$ et $B \subset A$. L'élève n'a pas démontré $B \subset A$, qui dit que tout entier dont le carré est pair est pair. Cette inclusion est vraie, mais elle demande un autre raisonnement : si $n$ était impair, $n^2$ serait impair, donc un entier dont le carré est pair ne peut pas être impair.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : l'hypothèse utilisée est $n \in A$, donc l'inclusion démontrée part de $A$, c'est $A \subset B$. C est fausse : une seule inclusion ne suffit pas pour prouver l'égalité. D est fausse : l'élève ne donne pas un exemple, il raisonne sur un entier $n$ pair quelconque, donc sa preuve de $A \subset B$ est générale. Seule B décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition B : « Il a démontré $A \subset B$ ; il manque $B \subset A$. »`,
    r`**Étape 1 — Étudier le signe du facteur carré.**
Pour tout réel $x$, $(x - 2)^2 \ge 0$, car un carré est toujours positif ou nul. Ce facteur est strictement positif sauf lorsque $x = 2$, où il s'annule.

**Étape 2 — Traiter le cas isolé $x = 2$.**
Si $x = 2$, le produit vaut $(2 - 2)^2(2 + 3) = 0 \times 5 = 0$. L'inégalité $0 \le 0$ est vraie, donc $x = 2$ est solution de l'inéquation. C'est le cas isolé que l'on oublie souvent en divisant par $(x - 2)^2$.

**Étape 3 — Étudier le cas $x \neq 2$.**
Si $x \neq 2$, alors $(x - 2)^2 > 0$. Le produit $(x - 2)^2(x + 3)$ a donc le même signe que $x + 3$. L'inéquation $(x - 2)^2(x + 3) \le 0$ équivaut alors à $x + 3 \le 0$, soit $x \le -3$. L'ensemble des solutions est donc $\{2\} \cup ]-\infty\,;\,-3]$.

**Étape 4 — Compter les entiers entre $-5$ et $5$.**
Les entiers solutions sont $-5$, $-4$, $-3$ (qui vérifient $x \le -3$) et $2$ (le cas isolé). Cela fait $4$ entiers. En oubliant le cas $x = 2$, on n'en trouverait que $3$.

> **Conclusion.** Il y a $\boxed{4}$ entiers solutions : $-5$, $-4$, $-3$ et $2$.`,
    r`**Étape 1 — Tester la proposition A.**
A affirme que pour tout réel $x$, il existe un réel $y$ tel que $y^2 = x$. Pour $x = -1$, cela demanderait un réel $y$ tel que $y^2 = -1$, ce qui est impossible car un carré est positif ou nul. A est fausse.

**Étape 2 — Tester les propositions B et C.**
B affirme qu'il existe un réel $x$ tel que $xy = 0$ pour tout réel $y$. Le choix $x = 0$ convient : $0 \times y = 0$ pour tout réel $y$. B est vraie. C affirme que pour tout réel $x$, il existe un réel $y$ tel que $x + y = 1$. Pour un $x$ donné, on pose $y = 1 - x$, qui est un réel et vérifie $x + (1 - x) = 1$. C est vraie.

**Étape 3 — Tester la proposition D.**
D affirme que $(x + y)^2 = x^2 + y^2$ pour tous réels $x$ et $y$. Or $(x + y)^2 = x^2 + 2xy + y^2$. En prenant $x = 1$ et $y = 1$, on obtient $(1 + 1)^2 = 4$ et $1^2 + 1^2 = 2$, donc $4 \neq 2$. D est fausse ; elle n'est vraie que lorsque $xy = 0$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ xy = 0$ » et la proposition C : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y = 1$ ».`,
    r`**Étape 1 — Traduire l'inclusion $A_m \subset B$.**
L'ensemble $A_m = [m\,;\,m+2]$ est l'intervalle allant de $m$ à $m+2$, et $B = [0\,;\,3]$. Dire que $A_m \subset B$ signifie que tout réel $x$ vérifiant $m \le x \le m+2$ vérifie aussi $0 \le x \le 3$. Il faut donc que le début de l'intervalle $A_m$ soit au moins $0$ et que sa fin soit au plus $3$.

**Étape 2 — Résoudre les deux conditions.**
La condition $m \ge 0$ et la condition $m + 2 \le 3$ donnent ensemble $m \ge 0$ et $m \le 1$, c'est-à-dire $0 \le m \le 1$. Réciproquement, si $0 \le m \le 1$, alors pour tout $x \in [m\,;\,m+2]$ on a $0 \le m \le x \le m+2 \le 3$, donc $x \in B$. Ainsi $A_m \subset B \iff 0 \le m \le 1$.

**Étape 3 — Compter les valeurs entières de $m$.**
Les entiers $m$ tels que $0 \le m \le 1$ sont $m = 0$ et $m = 1$, soit $2$ valeurs. Vérifions : $A_0 = [0\,;\,2] \subset [0\,;\,3]$ et $A_1 = [1\,;\,3] \subset [0\,;\,3]$. En revanche, $A_2 = [2\,;\,4]$ contient $4 \notin B$, et $A_{-1} = [-1\,;\,1]$ contient $-1 \notin B$.

> **Conclusion.** Il y a $\boxed{2}$ valeurs entières de $m$ : $m = 0$ et $m = 1$.`,
    r`**Étape 1 — Comprendre la place des quantificateurs.**
La proposition « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ (x+y)^2 = x^2 + y^2$ » signifie que pour chaque réel $x$ que l'on choisit, on peut trouver un réel $y$ (qui peut dépendre de $x$) vérifiant l'égalité. Il ne s'agit pas de demander que l'égalité soit vraie pour tous les couples $(x\,;\,y)$.

**Étape 2 — Développer et choisir $y$.**
Pour tous réels $x$ et $y$,
$$(x+y)^2 = x^2 + 2xy + y^2.$$
L'égalité $(x+y)^2 = x^2 + y^2$ équivaut donc à $x^2 + 2xy + y^2 = x^2 + y^2$, soit, après simplification, $2xy = 0$. Pour un réel $x$ quelconque, le choix $y = 0$ donne $2x \times 0 = 0$ : l'égalité est vérifiée. Le réel $y = 0$ convient d'ailleurs pour toutes les valeurs de $x$.

**Étape 3 — Conclure.**
Pour chaque réel $x$, il existe bien un réel $y$ (par exemple $y = 0$) tel que $(x+y)^2 = x^2 + y^2$. La proposition est donc vraie. Attention : l'énoncé avec l'ordre inversé, « il existe $y$ tel que pour tout $x$ », serait différent, mais ce n'est pas celui qui est demandé.

> **Conclusion.** La proposition est vraie : pour chaque réel $x$, le réel $y = 0$ convient. La réponse est « vraie ».`,
    r`**Étape 1 — Décomposer l'équivalence.**
« $n^2$ est impair si et seulement si $n$ est impair » est la conjonction de deux implications : d'une part « si $n^2$ est impair, alors $n$ est impair », d'autre part « si $n$ est impair, alors $n^2$ est impair ». Pour prouver l'équivalence, il faut démontrer les deux sens.

**Étape 2 — Démontrer « $n$ impair $\Rightarrow$ $n^2$ impair ».**
Si $n$ est impair, alors $n = 2k + 1$ pour un certain entier relatif $k$. On calcule :
$$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$
Comme $2k^2 + 2k$ est un entier, $n^2$ s'écrit sous la forme $2m + 1$ avec $m$ entier : $n^2$ est impair.

**Étape 3 — Démontrer « $n^2$ impair $\Rightarrow$ $n$ impair ».**
Raisonnons par l'absurde : supposons que $n^2$ soit impair et que $n$ ne soit pas impair. Alors $n$ est pair, donc $n = 2k$ avec $k$ entier, d'où $n^2 = 4k^2 = 2(2k^2)$, qui est pair. Cela contredit l'hypothèse « $n^2$ impair ». Donc $n$ est impair.

**Étape 4 — Conclure pour tout entier relatif $n$.**
Les deux implications sont vraies pour tout entier relatif $n$ (les écritures avec $k \in \mathbb{Z}$ restent valables pour $n$ négatif). L'équivalence est donc vraie pour tout entier relatif $n$.

> **Conclusion.** Les deux implications sont vraies pour tout entier relatif $n$ : l'équivalence est vraie. La réponse est « oui ».`,
  ],
  "2nde-logique-p8-s0": [
    r`**Étape 1 — Appliquer la règle de négation des quantificateurs.**
La définition commence par $\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N$. Pour la nier, on parcourt les quantificateurs de gauche à droite en échangeant $\forall$ et $\exists$, sans changer leur ordre.

**Étape 2 — Nier l'inégalité finale.**
On obtient $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N$, et la négation de $\lvert u_n - \ell \rvert \le \varepsilon$ est $\lvert u_n - \ell \rvert > \varepsilon$ (inégalité stricte). D'où
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon.$$

**Étape 3 — Éliminer les autres propositions.**
A garde $\exists N$ au lieu de $\forall N$ : un seul rang mauvais ne suffit pas. C garde $\forall \varepsilon > 0$ : c'est une erreur sur le premier quantificateur. D garde $\forall n \ge N$ et remplace $\le$ par $<$, ce qui n'est pas la négation. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$ »`,
    r`**Étape 1 — Traduire la condition.**
Pour $n \ge 1$, $u_n = \frac{3}{n} > 0$, donc $\lvert u_n \rvert = \frac{3}{n}$. On cherche le plus petit $N$ tel que $\frac{3}{n} \le 0{,}01$ pour tout $n \ge N$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n > 0$, on peut multiplier les deux membres par $n$ :
$$\frac{3}{n} \le \frac{1}{100} \iff 3 \times 100 \le n \iff n \ge 300.$$

**Étape 3 — Vérifier le rang trouvé.**
Pour $n = 300$, $u_{300} = \frac{3}{300} = 0{,}01 \le 0{,}01$. Pour $n = 299$, $u_{299} = \frac{3}{299} \approx 0{,}01003 > 0{,}01$. Le plus petit rang qui convient est donc bien $300$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n \rvert \le 0{,}01$ pour tout $n \ge N$ est $\boxed{300}$.`,
    r`**Étape 1 — Écrire la définition de la convergence.**
$$(u_n) \text{ converge vers } \ell \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert \le \varepsilon.$$

**Étape 2 — Nier de gauche à droite.**
Le premier quantificateur $\forall \varepsilon > 0$ devient $\exists \varepsilon > 0$. Le deuxième, $\exists N \in \mathbb{N}$, devient $\forall N \in \mathbb{N}$. Le troisième, $\forall n \ge N$, devient $\exists n \ge N$. Enfin $\lvert u_n - \ell \rvert \le \varepsilon$ devient $\lvert u_n - \ell \rvert > \varepsilon$. La négation est donc
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon.$$

**Étape 3 — Répondre à la question posée.**
Dans cette négation, le quantificateur qui porte sur $\varepsilon$ est le premier : c'est $\exists$, qui se lit « il existe ».

> **Conclusion.** La réponse est « il existe ».`,
    r`**Étape 1 — Rappeler la règle.**
La négation de « il existe un réel $x$ tel que $P(x)$ » est « pour tout réel $x$, non $P(x)$ » : le quantificateur $\exists$ devient $\forall$ et la propriété est niée.

**Étape 2 — Nier l'égalité.**
Ici $P(x)$ est « $x^2 = 2$ ». Sa négation est « $x^2 \neq 2$ ». La négation de l'affirmation est donc : « pour tout réel $x$, $x^2 \neq 2$ ».

**Étape 3 — Éliminer les autres propositions.**
A est presque l'énoncé initial (il existe $x$ avec $x^2 \neq 2$), ce n'est pas sa négation. B conserve l'égalité et ne nie rien. D remplace l'égalité par une inégalité $x^2 \le 2$ qui n'a aucun rapport avec la négation de $x^2 = 2$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Pour tout réel $x$, $x^2 \neq 2$. »`,
    r`**Étape 1 — Examiner la proposition A.**
Pour tout réel $x$ fixé, choisissons $y = x + 1$. Alors $y > x$ : la proposition A est vraie.

**Étape 2 — Examiner la proposition B.**
B affirme qu'un même réel $y$ dépasse tous les réels à la fois. C'est impossible : pour ce $y$, le réel $x = y + 1$ vérifie $y > y+1$, ce qui est faux. B est fausse.

**Étape 3 — Examiner les propositions C et D.**
C est la commutativité de l'addition dans $\mathbb{R}$ : elle est vraie pour tous réels $x$ et $y$. Pour D, prenons $x = 0$ : alors $xy = 0$ pour tout réel $y$, donc il n'existe aucun $y$ tel que $xy = 1$. D est fausse. Les bonnes propositions sont donc A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » et C : « $\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y = y + x$ ».`,
    r`**Étape 1 — Repérer les quantificateurs et l'inégalité.**
La formule est $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x^2$.

**Étape 2 — Nier pas à pas.**
Le $\forall x$ devient $\exists x$, le $\exists y$ devient $\forall y$, et l'inégalité $y > x^2$ devient $y \le x^2$ (la négation de l'inégalité stricte est l'inégalité large en sens contraire) :
$$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ y \le x^2.$$

**Étape 3 — Éliminer les autres propositions.**
B garde l'ordre $\forall x$ puis $\exists y$ : les quantificateurs n'ont pas été échangés. C échange bien $\forall$ et $\exists$ mais pour $x$ seulement : il reste $\exists y$, ce qui affaiblit la négation. D conserve l'ordre des quantificateurs et le sens de l'inégalité : ce n'est pas la négation. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Il existe un réel $x$ tel que, pour tout réel $y$, $y \le x^2$. »`,
    r`**Étape 1 — Calculer la distance à $2$.**
Pour $n \in \mathbb{N}$ :
$$\lvert u_n - 2 \rvert = \left\lvert \frac{2n}{n+1} - 2 \right\rvert = \left\lvert \frac{2n - 2(n+1)}{n+1} \right\rvert = \frac{2}{n+1}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{2}{n+1} \le 0{,}1$, soit $\frac{2}{n+1} \le \frac{1}{10}$. Comme $n+1 > 0$, cela équivaut à $2 \times 10 \le n+1$, c'est-à-dire $n \ge 19$.

**Étape 3 — Vérifier les rangs voisins.**
Pour $n = 19$ : $\frac{2}{20} = 0{,}1 \le 0{,}1$. Pour $n = 18$ : $\frac{2}{19} \approx 0{,}105 > 0{,}1$. Le plus petit rang convenable est donc $N = 19$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n - 2 \rvert \le 0{,}1$ pour tout $n \ge N$ est $\boxed{19}$.`,
    r`**Étape 1 — Écrire la négation de référence.**
La négation de la définition de la convergence est
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon.$$

**Étape 2 — Reconnaître A et B.**
A est exactement cette formule : elle est équivalente à la négation. B est la traduction en français de la même formule : « il existe $\varepsilon > 0$ tel que, pour tout $N$, on trouve $n \ge N$ avec $\lvert u_n - \ell \rvert > \varepsilon$ ». B est donc équivalente aussi.

**Étape 3 — Éliminer C et D.**
C remplace l'inégalité stricte $\lvert u_n - \ell \rvert > \varepsilon$ par l'inégalité large $\ge \varepsilon$ : or la négation de $\le$ est strictement $>$. C est fausse. D garde $\forall \varepsilon > 0$ et l'ordre de la définition, avec seulement le sens de l'inégalité qui change : ce n'est pas la négation. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon$ » et B : « Il existe $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, on trouve $n \ge N$ avec $\lvert u_n - \ell \rvert > \varepsilon$. »`,
    r`**Étape 1 — Écrire la définition affirmative.**
« $(u_n)$ est majorée » s'écrit
$$\exists M \in \mathbb{R},\ \forall n \in \mathbb{N},\ u_n \le M.$$

**Étape 2 — Nier la formule.**
Le $\exists M$ devient $\forall M$, le $\forall n$ devient $\exists n$, et l'inégalité $u_n \le M$ devient $u_n > M$. La négation est donc
$$\forall M \in \mathbb{R},\ \exists n \in \mathbb{N},\ u_n > M.$$

**Étape 3 — Éliminer les autres propositions.**
A garde $\forall n$ et l'inégalité $\le$ : elle affirme que la suite est majorée par tout réel, ce qui est beaucoup trop fort. B est une autre propriété (tous les termes au-dessus d'un même $M$). C affaiblit $\forall n$ en $\exists n$ : un seul terme au-dessus de $M$ ne montre pas que la suite n'est pas majorée. D traduit exactement la négation.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout réel $M$, il existe un entier $n$ tel que $u_n > M$. »`,
    r`**Étape 1 — Nier le quantificateur universel.**
La négation de « pour tout réel $x$, $f(x) \le g(x)$ » est « il existe un réel $x$ tel que non $\big(f(x) \le g(x)\big)$ ».

**Étape 2 — Nier l'inégalité.**
La négation de $f(x) \le g(x)$ est $f(x) > g(x)$, qui se lit « $f(x)$ est strictement supérieur à $g(x)$ ».

**Étape 3 — Vérifier le vocabulaire.**
« Supérieur ou égal » correspondrait à $\ge$, « strictement inférieur » à $<$, « inférieur ou égal » à $\le$ : aucune de ces expressions ne traduit $>$. La seule expression qui convient est « strictement supérieur ».

> **Conclusion.** La réponse est « strictement supérieur ».`,
    r`**Étape 1 — Calculer $\lvert u_n - \frac{1}{2} \rvert$ dans chaque cas.**
Si $n$ est pair, $u_n = 1$, donc $\lvert u_n - \frac{1}{2} \rvert = \frac{1}{2}$. Si $n$ est impair, $u_n = 0$, donc $\lvert u_n - \frac{1}{2} \rvert = \lvert -\frac{1}{2} \rvert = \frac{1}{2}$. Ainsi, pour tout $n \in \mathbb{N}$,
$$\left\lvert u_n - \frac{1}{2} \right\rvert = \frac{1}{2}.$$

**Étape 2 — Traduire la condition sur $\varepsilon$.**
Pour que, pour tout $N$, il existe $n \ge N$ avec $\lvert u_n - \frac{1}{2} \rvert > \varepsilon$, il suffit (et il faut) que $\frac{1}{2} > \varepsilon$, c'est-à-dire $\varepsilon < \frac{1}{2}$. En effet, dès que $\varepsilon < \frac{1}{2}$, n'importe quel rang $n \ge N$ convient.

**Étape 3 — Tester les quatre propositions.**
Pour $\varepsilon = \frac{1}{2}$, on a $\frac{1}{2} > \frac{1}{2}$ : faux. Pour $\varepsilon = \frac{3}{4}$ et $\varepsilon = 1$, on a $\frac{1}{2} > \varepsilon$ : faux également. Pour $\varepsilon = \frac{1}{4}$, on a bien $\frac{1}{2} > \frac{1}{4}$ : pour tout $N$, le rang $n = 2N$ (pair) donne $\lvert u_{2N} - \frac{1}{2} \rvert = \frac{1}{2} > \frac{1}{4}$. Seul $\varepsilon = \frac{1}{4}$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\varepsilon = \frac{1}{4}$ ».`,
    r`**Étape 1 — Calculer la distance $\lvert u_n - 2 \rvert$.**
On a $u_n = 2 + (-1)^n + \frac{1}{n}$, donc $\lvert u_n - 2 \rvert = \left\lvert (-1)^n + \frac{1}{n} \right\rvert$.

**Étape 2 — Séparer les rangs pairs et impairs.**
Si $n$ est pair : $(-1)^n = 1$, donc $u_n = 3 + \frac{1}{n}$ et $\lvert u_n - 2 \rvert = 1 + \frac{1}{n} > 1$.
Si $n$ est impair : $(-1)^n = -1$, donc $u_n = 1 + \frac{1}{n}$ et, comme $\frac{1}{n} \le 1$, $\lvert u_n - 2 \rvert = 1 - \frac{1}{n} < 1$ (pour $n \ge 1$).

**Étape 3 — Compter les rangs pairs entre $10$ et $20$.**
Seuls les entiers pairs conviennent : $10, 12, 14, 16, 18, 20$, soit $6$ entiers. On vérifie au passage la négation de la convergence : pour tout $N$, il existe un entier pair $n \ge N$, donc la propriété est vraie avec $\varepsilon = 1$.

> **Conclusion.** Il y a $\boxed{6}$ entiers $n$ tels que $10 \le n \le 20$ et $\lvert u_n - 2 \rvert > 1$.`,
    r`**Étape 1 — Nier l'implication.**
L'implication « si $f(x) = 0$ alors $x = 0$ » a pour négation « $f(x) = 0$ et $x \neq 0$ » (le « si ... alors » devient un « et »).

**Étape 2 — Nier le quantificateur.**
La négation de « pour tout réel $x$ » est « il existe un réel $x$ ». La négation complète est donc :
$$\exists x \in \mathbb{R},\ f(x) = 0 \text{ et } x \neq 0.$$

**Étape 3 — Éliminer les autres propositions.**
A garde $\forall x$ : le quantificateur n'est pas nié. C échange les deux conditions ($f(x) \neq 0$ et $x = 0$) au lieu de nier la conclusion. D est la contraposée de l'énoncé : elle lui est équivalente, ce n'est pas sa négation. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un réel $x$ tel que $f(x) = 0$ et $x \neq 0$. »`,
    r`**Étape 1 — Écrire la définition de la croissance.**
« $(u_n)$ est croissante » signifie : pour tout $n \in \mathbb{N}$, $u_n \le u_{n+1}$.

**Étape 2 — Nier la formule.**
Le quantificateur $\forall n$ devient $\exists n$ et l'inégalité $u_n \le u_{n+1}$ devient $u_n > u_{n+1}$. La négation est donc
$$\exists n \in \mathbb{N},\ u_n > u_{n+1}.$$

**Étape 3 — Analyser les quatre propositions.**
A est exactement cette formule : vraie. C la traduit en français : vraie. B affirme $\forall n,\ u_n > u_{n+1}$, c'est-à-dire que la suite est strictement décroissante : c'est beaucoup plus fort et faux en général. D remplace $>$ par $\ge$ : pour une suite constante, $u_n = u_{n+1}$ pour tout $n$, donc D est vraie alors que la suite est croissante : D ne peut pas être équivalente à la négation. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\exists n \in \mathbb{N},\ u_n > u_{n+1}$ » et C : « Il existe un rang $n$ tel que $u_n > u_{n+1}$. »`,
    r`**Étape 1 — Résoudre l'inégalité.**
On cherche le plus petit entier $n \ge 1$ tel que $\frac{1}{n} < 0{,}04 = \frac{1}{25}$. Les nombres $n$ et $25$ sont strictement positifs, et la fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$ : donc
$$\frac{1}{n} < \frac{1}{25} \iff n > 25.$$

**Étape 2 — Lire le plus petit entier.**
Les entiers strictement supérieurs à $25$ sont $26, 27, 28, \ldots$ Le plus petit d'entre eux est $26$.

**Étape 3 — Vérifier.**
Pour $n = 25$, $\frac{1}{25} = 0{,}04$ : l'inégalité stricte est fausse. Pour $n = 26$, $\frac{1}{26} \approx 0{,}0385 < 0{,}04$ : elle est vraie. Ce calcul illustre la propriété $\forall \varepsilon > 0,\ \exists n \in \mathbb{N}^*,\ \frac{1}{n} < \varepsilon$ : on choisit un entier $n > \frac{1}{\varepsilon}$.

> **Conclusion.** Le plus petit entier $n \ge 1$ tel que $\frac{1}{n} < 0{,}04$ est $\boxed{26}$.`,
    r`**Étape 1 — Calculer la distance à $3$.**
Pour $n \in \mathbb{N}$ :
$$u_n - 3 = \frac{3n+5}{n+2} - 3 = \frac{3n+5 - 3(n+2)}{n+2} = \frac{3n+5-3n-6}{n+2} = \frac{-1}{n+2}.$$
Comme $n+2 > 0$, on a $\lvert u_n - 3 \rvert = \frac{1}{n+2}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{1}{n+2} \le 0{,}01 = \frac{1}{100}$. Les deux membres sont positifs, donc
$$\frac{1}{n+2} \le \frac{1}{100} \iff n+2 \ge 100 \iff n \ge 98.$$

**Étape 3 — Vérifier le rang trouvé.**
Pour $n = 98$ : $\frac{1}{100} = 0{,}01 \le 0{,}01$. Pour $n = 97$ : $\frac{1}{99} \approx 0{,}0101 > 0{,}01$. Le plus petit entier $N$ qui convient est donc $98$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n - 3 \rvert \le 0{,}01$ pour tout $n \ge N$ est $\boxed{98}$.`,
    r`**Étape 1 — Justifier la proposition A.**
Supposons que $(u_n)$ converge vers $\ell$ et fixons $\varepsilon > 0$. Par définition, il existe $N \in \mathbb{N}$ tel que, pour tout $n \ge N$, $\lvert u_n - \ell \rvert \le \varepsilon$. En prenant par exemple le rang $n = N$, on obtient bien l'existence d'un rang $n$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$ : A est vraie.

**Étape 2 — Justifier la proposition C.**
C est mot pour mot la négation de la définition de la convergence : si $(u_n)$ ne converge pas vers $\ell$, alors cette négation est vraie. C est vraie.

**Étape 3 — Réfuter B et D par des contre-exemples.**
Pour B : posons $u_n = 1$ si $n$ n'est pas une puissance de $2$, et $u_n = 2^{-k}$ si $n = 2^k$ ($k \in \mathbb{N}$). Pour tout $\varepsilon > 0$, en choisissant $k$ assez grand pour que $2^{-k} < \varepsilon$, le rang $n = 2^k$ vérifie $\lvert u_n \rvert < \varepsilon$. Pourtant $u_n = 1$ pour une infinité de rangs, donc $(u_n)$ ne converge pas vers $0$ : B est fausse. Pour D : la définition n'impose l'inégalité que pour $n \ge N$, pas pour tous les $n$. Par exemple, pour $u_n = \frac{2}{n}$ et $\varepsilon = \frac{1}{2}$, on a $\lvert u_1 \rvert = 2 > \frac{1}{2}$ : D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $(u_n)$ converge vers $\ell$, alors pour tout $\varepsilon > 0$, il existe un rang $n$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$. » et C : « Si $(u_n)$ ne converge pas vers $\ell$, alors il existe $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, il existe $n \ge N$ avec $\lvert u_n - \ell \rvert > \varepsilon$. »`,
    r`**Étape 1 — Calculer la distance à $1$.**
Pour $n \in \mathbb{N}$ :
$$\lvert u_n - 1 \rvert = \left\lvert -\frac{1}{(n+1)^2} \right\rvert = \frac{1}{(n+1)^2}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{1}{(n+1)^2} \le \frac{1}{50}$, ce qui équivaut (les quantités étant positives) à $(n+1)^2 \ge 50$. Or $7^2 = 49 < 50$ et $8^2 = 64 \ge 50$. Comme $n+1$ est un entier positif, cela équivaut à $n+1 \ge 8$, soit $n \ge 7$.

**Étape 3 — Vérifier les rangs voisins.**
Pour $n = 6$ : $\frac{1}{49} \approx 0{,}0204 > 0{,}02 = \frac{1}{50}$, donc le rang $6$ ne convient pas. Pour $n = 7$ : $\frac{1}{64} \approx 0{,}0156 \le 0{,}02$, et l'inégalité reste vraie pour $n \ge 7$ car $(n+1)^2$ augmente. Le plus petit rang est donc $7$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n - 1 \rvert \le \frac{1}{50}$ pour tout $n \ge N$ est $\boxed{7}$.`,
    r`**Étape 1 — Identifier la propriété à nier.**
« $(u_n)$ n'est pas majorée » s'écrit
$$\forall M \in \mathbb{R},\ \exists n \in \mathbb{N},\ u_n > M.$$

**Étape 2 — Nier les quantificateurs et l'inégalité.**
Le $\forall M$ devient $\exists M$, le $\exists n$ devient $\forall n$, et $u_n > M$ devient $u_n \le M$. La négation est donc
$$\exists M \in \mathbb{R},\ \forall n \in \mathbb{N},\ u_n \le M,$$
c'est-à-dire : il existe un réel $M$ tel que, pour tout entier $n$, $u_n \le M$. On reconnaît la définition de « $(u_n)$ est majorée ».

**Étape 3 — Éliminer les autres propositions.**
A garde $\forall M$ et $\exists n$ : elle est très proche de la non-majoration et ne traduit pas l'existence d'un majorant. B utilise $u_n < M$ au lieu de $u_n \le M$ : c'est la majoration stricte, qui n'est pas équivalente. D n'exige la condition que pour un seul entier $n$, ce qui est trop faible. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Il existe un réel $M$ tel que, pour tout entier $n$, $u_n \le M$. »`,
    r`**Étape 1 — Étudier les valeurs de la suite.**
Pour $n$ pair, $(-1)^n = 1$ et $u_n = 1$. Pour $n$ impair, $(-1)^n = -1$ et $u_n = -1$. La suite alterne entre $1$ et $-1$ : elle ne converge pas.

**Étape 2 — Chercher un $\varepsilon$ qui convient.**
Choisissons $\varepsilon = \frac{1}{2} > 0$. Pour tout $N \in \mathbb{N}$, prenons $n = 2N+1$, qui est impair et vérifie $n \ge N$. Alors $u_n = -1$ et
$$\lvert u_n - 1 \rvert = \lvert -1 - 1 \rvert = 2 > \frac{1}{2} = \varepsilon.$$
La condition « pour tout $N$, il existe $n \ge N$ avec $\lvert u_n - 1 \rvert > \varepsilon$ » est donc satisfaite.

**Étape 3 — Conclure.**
La formule proposée est la négation de « $(u_n)$ converge vers $1$ ». Elle est vraie, ce qui est cohérent avec le fait que la suite ne converge pas.

> **Conclusion.** La réponse est « oui ».`,
  ],
  "2nde-logique-p8-s1": [
    r`**Étape 1 — Énoncer le principe de récurrence.**
Pour prouver qu'une propriété $P(n)$ est vraie pour tout entier $n \ge n_0$, on réalise deux étapes. L'initialisation : on vérifie que $P(n_0)$ est vraie. L'hérédité : on suppose $P(n)$ vraie pour un certain entier $n \ge n_0$ fixé, et on démontre que $P(n+1)$ est vraie. On conclut alors que $P(n)$ est vraie pour tout $n \ge n_0$.

**Étape 2 — Éliminer les autres propositions.**
B suppose vraie la propriété pour tout $n \ge n_0$ : c'est exactement ce qu'on cherche à démontrer, le raisonnement est circulaire. C ne vérifie que trois rangs : une propriété peut être vraie pour $n_0$, $n_0+1$, $n_0+2$ et fausse ensuite. D décrit un raisonnement par l'absurde, qui n'est pas le principe de récurrence.

> **Conclusion.** La bonne réponse est la proposition A : « Vérifier $P(n_0)$, puis supposer $P(n)$ vraie pour un $n \ge n_0$ fixé et démontrer $P(n+1)$. »`,
    r`**Étape 1 — Identifier le rang $n$ du dernier terme.**
Le dernier terme est $19 = 2n - 1$, donc $2n = 20$ et $n = 10$. La somme $1 + 3 + \cdots + 19$ est donc la somme des $10$ premiers entiers impairs, c'est-à-dire la somme pour $n = 10$.

**Étape 2 — Appliquer l'identité démontrée par récurrence.**
D'après l'identité $1 + 3 + \cdots + (2n-1) = n^2$ avec $n = 10$ :
$$1 + 3 + 5 + \cdots + 19 = 10^2 = 100.$$

**Étape 3 — Vérifier par un autre calcul.**
En regroupant les termes deux à deux : $(1+19)+(3+17)+(5+15)+(7+13)+(9+11) = 20 \times 5 = 100$. On retrouve bien le même résultat.

> **Conclusion.** La somme $1 + 3 + 5 + \cdots + 19$ vaut $\boxed{100}$.`,
    r`**Étape 1 — Distinguer les deux étapes.**
Dans une démonstration par récurrence, l'initialisation consiste à vérifier la propriété au rang de départ $n_0$. La seconde étape consiste à supposer $P(n)$ vraie pour un entier $n \ge n_0$ fixé et à démontrer $P(n+1)$ : on montre ainsi que la propriété se transmet d'un rang au suivant.

**Étape 2 — Nommer cette étape.**
Cette seconde étape s'appelle l'hérédité (on dit aussi le caractère héréditaire de la propriété). Le mot vient du latin hereditas, « transmission ».

**Étape 3 — Rédiger la réponse.**
Le mot attendu est donc « hérédité », avec ses accents : hérédité.

> **Conclusion.** La réponse est « hérédité ».`,
    r`**Étape 1 — Identifier ce que dit l'hypothèse.**
L'hypothèse de récurrence est $P(n)$ : $2^n \ge n+1$, pour un certain $n \ge 1$ fixé. La propriété à démontrer au rang suivant est $P(n+1)$ : $2^{n+1} \ge (n+1) + 1$, soit $2^{n+1} \ge n+2$.

**Étape 2 — Éliminer les autres propositions.**
A est l'inégalité $2^{n+1} \ge n+1$, qui n'est pas $P(n+1)$ : on a oublié d'ajouter $1$ au membre de droite. C demande $2^{n+1} \ge n+3$, qui est plus fort que $P(n+1)$ et ne correspond pas au rang $n+1$. D ne change pas le membre de gauche et ne correspond à aucun rang.

**Étape 3 — Vérifier que l'hérédité fonctionne.**
Si $2^n \ge n+1$, alors $2^{n+1} = 2 \times 2^n \ge 2(n+1) = 2n+2 \ge n+2$ car $n \ge 0$. L'hérédité est donc vraie, et l'initialisation aussi ($2^1 = 2 \ge 2$).

> **Conclusion.** La bonne réponse est la proposition B : « $2^{n+1} \ge n+2$ »`,
    r`**Étape 1 — Justifier A et B.**
A est la définition même de l'initialisation : on vérifie que la propriété est vraie au rang de départ $n_0$. B est la définition de l'hérédité : on suppose $P(n)$ vraie pour un $n \ge n_0$ fixé et on démontre $P(n+1)$. A et B sont vraies.

**Étape 2 — Réfuter C.**
L'hérédité seule ne suffit pas. Par exemple, la propriété $P(n)$ : « $n \ge 2$ » vérifie $P(n) \Rightarrow P(n+1)$ pour tout $n$ (si $n \ge 2$, alors $n+1 \ge 3 \ge 2$), mais $P(1)$ est fausse. Sans initialisation, on ne peut donc pas conclure que $P(n)$ est vraie pour tout $n \ge 1$. C est fausse.

**Étape 3 — Justifier D.**
Le rang de départ dépend de la propriété : on peut partir de $n_0 = 0$ (sommes de puissances), de $n_0 = 1$ (somme des entiers), de $n_0 = 4$ (inégalité $2^n \ge n^2$) ou de tout autre entier. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'initialisation consiste à vérifier que $P(n_0)$ est vraie. », B : « L'hérédité consiste à supposer $P(n)$ vraie pour un certain $n \ge n_0$ et à démontrer $P(n+1)$. » et D : « Le rang de départ $n_0$ peut être $0$, $1$, $2$ ou tout autre entier. »`,
    r`**Étape 1 — Repérer le nombre de termes.**
La somme $1 + 2 + 4 + \cdots + 256$ s'écrit $2^0 + 2^1 + 2^2 + \cdots + 2^8$. Le dernier terme est $2^{n-1} = 256 = 2^8$, donc $n - 1 = 8$ et $n = 9$. Il y a $9$ termes.

**Étape 2 — Appliquer la formule.**
D'après l'identité $1 + 2 + \cdots + 2^{n-1} = 2^n - 1$ avec $n = 9$ :
$$1 + 2 + 4 + \cdots + 256 = 2^9 - 1 = 512 - 1 = 511.$$

**Étape 3 — Vérification.**
Pour $n = 3$ : $1 + 2 + 4 = 7 = 2^3 - 1$. Pour $n = 4$ : $1 + 2 + 4 + 8 = 15 = 2^4 - 1$. La formule est cohérente ; avec $n = 9$ on obtient bien $511$.

> **Conclusion.** La valeur de la somme est $\boxed{511}$.`,
    r`**Étape 1 — Développer le membre de droite de C.**
Le terme $4^{n+1}$ s'écrit $4 \times 4^n$. En faisant apparaître $4^n - 1$ :
$$4^{n+1} - 1 = 4 \times 4^n - 1 = 4(4^n - 1) + 4 - 1 = 4(4^n - 1) + 3.$$
C'est l'égalité de la proposition C.

**Étape 2 — Conclure l'hérédité.**
Par hypothèse de récurrence, $4^n - 1 = 3k$ pour un entier $k$. Alors
$$4^{n+1} - 1 = 4 \times 3k + 3 = 3(4k + 1),$$
qui est bien divisible par $3$. L'initialisation est vraie car $4^1 - 1 = 3$.

**Étape 3 — Éliminer les autres propositions.**
A donne $4(4^n - 1) + 1 = 4^{n+1} - 3 \neq 4^{n+1} - 1$. B oublie le $+3$ : $4(4^n - 1) = 4^{n+1} - 4$. D donne $3(4^n - 1) + 2 = 3 \times 4^n - 1 \neq 4^{n+1} - 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $4^{n+1} - 1 = 4(4^n - 1) + 3$ »`,
    r`**Étape 1 — Initialisation.**
Pour $n = 1$, la somme vaut $1$ et $\frac{1 \times 2}{2} = 1$ : la propriété est vraie au rang $1$.

**Étape 2 — Hérédité.**
Supposons que $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ pour un certain $n \ge 1$. Alors
$$1 + 2 + \cdots + n + (n+1) = \frac{n(n+1)}{2} + (n+1) = \frac{n(n+1) + 2(n+1)}{2} = \frac{(n+1)(n+2)}{2}.$$
On reconnaît $\frac{(n+1)((n+1)+1)}{2}$, ce qui est la propriété au rang $n+1$.

**Étape 3 — Conclure.**
Par le principe de récurrence, la propriété est vraie pour tout $n \ge 1$. L'expression de la somme en fonction de $n$ est donc $\frac{n(n+1)}{2}$, soit $n(n+1)/2$.

> **Conclusion.** L'expression de la somme est $\boxed{n(n+1)/2}$.`,
    r`**Étape 1 — Chercher le rang de départ par tâtonnement.**
Calculons $2^n$ et $n^3$ pour les premiers entiers : $2^9 = 512$ et $9^3 = 729$, donc $2^9 < 9^3$ : le rang $9$ ne convient pas. Pour $n = 10$ : $2^{10} = 1024$ et $10^3 = 1000$, donc $2^{10} \ge 10^3$. Pour $n = 8$ : $256 < 512$, et pour $n = 7$ : $128 < 343$. Tous les rangs de $1$ à $9$ échouent, donc $n_0 \ge 10$.

**Étape 2 — Montrer que l'inégalité persiste pour $n \ge 10$.**
Raisonnons par récurrence à partir de $n = 10$. Supposons $2^n \ge n^3$ pour un $n \ge 10$. Alors
$$2^{n+1} = 2 \times 2^n \ge 2n^3.$$
Or, pour $n \ge 10$,
$$2n^3 - (n+1)^3 = n^3 - 3n^2 - 3n - 1 = n^2(n-3) - 3n - 1 \ge 100 \times 7 - 31 = 669 > 0.$$
Ainsi $2n^3 \ge (n+1)^3$, donc $2^{n+1} \ge (n+1)^3$ : l'hérédité est vraie à partir de $n = 10$.

**Étape 3 — Conclure sur $n_0$.**
Par récurrence, $2^n \ge n^3$ pour tout $n \ge 10$, et comme l'inégalité est fausse pour $n = 9$, le plus petit entier $n_0$ possible est $10$.

> **Conclusion.** Le plus petit entier $n_0$ tel que $2^n \ge n^3$ pour tout $n \ge n_0$ est $\boxed{10}$.`,
    r`**Étape 1 — Justifier A.**
Pour $n = 3$ : $2^3 = 8$ et $3^2 = 9$. Comme $8 < 9$, la propriété $P(3)$ est fausse. A est vraie.

**Étape 2 — Justifier B.**
On calcule : $P(0)$ : $2^0 = 1 \ge 0 = 0^2$ ; $P(1)$ : $2 \ge 1$ ; $P(2)$ : $4 \ge 4$ ; $P(4)$ : $16 \ge 16$. Les quatre propriétés sont vraies. B est vraie.

**Étape 3 — Justifier C et D.**
C est fausse : l'hérédité seule ne permet pas de conclure, il faut aussi l'initialisation. Par exemple, la propriété « $n \ge 10$ » est héréditaire (si $n \ge 10$, alors $n+1 \ge 10$) mais n'est pas vraie pour $n = 4$. En revanche, $P(4)$ est vraie (initialisation) et l'on montre que, pour $n \ge 4$, $2^n \ge n^2 \Rightarrow 2^{n+1} \ge 2n^2 \ge (n+1)^2$ car $2n^2 - (n+1)^2 = n^2 - 2n - 1 > 0$ pour $n \ge 4$. Donc $P(n)$ est vraie pour tout $n \ge 4$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(3)$ est fausse, car $2^3 = 8$ est strictement inférieur à $3^2 = 9$. », B : « $P(0)$, $P(1)$, $P(2)$ et $P(4)$ sont vraies. » et D : « $P(n)$ est vraie pour tout $n \ge 4$. »`,
    r`**Étape 1 — Initialisation et hérédité de la formule.**
Pour $n = 1$ : $1^2 = 1$ et $\frac{1 \times 2 \times 3}{6} = 1$. Supposons la formule vraie au rang $n \ge 1$. En ajoutant $(n+1)^2$ :
$$\frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{n+1}{6}\big(n(2n+1) + 6(n+1)\big) = \frac{(n+1)(2n^2 + 7n + 6)}{6}.$$
Or $2n^2 + 7n + 6 = (n+2)(2n+3) = (n+2)(2(n+1)+1)$, donc la somme vaut $\frac{(n+1)(n+2)(2n+3)}{6}$ : la formule est vraie au rang $n+1$.

**Étape 2 — Appliquer la formule pour $n = 10$.**
$$1^2 + 2^2 + \cdots + 10^2 = \frac{10 \times 11 \times 21}{6} = 5 \times 11 \times 7 = 385.$$

**Étape 3 — Vérification partielle.**
En ajoutant les carrés un à un : $1 + 4 + 9 + 16 + 25 = 55$, puis $+ 36 = 91$, $+ 49 = 140$, $+ 64 = 204$, $+ 81 = 285$, $+ 100 = 385$. Le résultat est confirmé.

> **Conclusion.** La somme $1^2 + 2^2 + \cdots + 10^2$ vaut $\boxed{385}$.`,
    r`**Étape 1 — Exprimer $S_{n+1}$.**
La somme $S_{n+1}$ contient un terme de plus que $S_n$ :
$$S_{n+1} = \frac{1}{1 \times 2} + \frac{1}{2 \times 3} + \cdots + \frac{1}{n(n+1)} + \frac{1}{(n+1)(n+2)}.$$

**Étape 2 — Calculer la différence.**
En retranchant $S_n$, il reste le dernier terme :
$$S_{n+1} - S_n = \frac{1}{(n+1)(n+2)}.$$

**Étape 3 — Vérifier l'hérédité.**
Avec $S_n = \frac{n}{n+1}$ :
$$S_{n+1} = \frac{n}{n+1} + \frac{1}{(n+1)(n+2)} = \frac{n(n+2) + 1}{(n+1)(n+2)} = \frac{n^2 + 2n + 1}{(n+1)(n+2)} = \frac{(n+1)^2}{(n+1)(n+2)} = \frac{n+1}{n+2}.$$
La propriété est donc héréditaire, et $S_1 = \frac{1}{2} = \frac{1}{1+1}$ fournit l'initialisation. L'accroissement est bien $\frac{1}{(n+1)(n+2)}$, soit $1/((n+1)(n+2))$.

> **Conclusion.** On a $S_{n+1} - S_n = \boxed{1/((n+1)(n+2))}$.`,
    r`**Étape 1 — Comprendre le passage de l'hérédité.**
Dans une assemblée de $n+1$ personnes, on considère deux sous-ensembles de $n$ personnes : celui obtenu en retirant la première personne, et celui obtenu en retirant la dernière. Pour comparer les âges entre les deux sous-ensembles, il faut une personne appartenant aux deux.

**Étape 2 — Repérer la faille pour $n = 1$.**
Lorsque $n = 1$, l'assemblée de départ compte $n+1 = 2$ personnes. Retirer la première laisse $1$ personne ; retirer la dernière laisse l'autre personne. Ces deux sous-ensembles de $1$ personne n'ont aucune personne en commun : on ne peut pas en déduire que les deux personnes ont le même âge. Le passage de $n = 1$ à $n = 2$ est donc faux.

**Étape 3 — Éliminer les autres propositions.**
Pour $n = 1$, la propriété « une seule personne a le même âge qu'elle-même » est vraie : l'initialisation n'est pas en cause, donc A est fausse. Pour $n \ge 2$, les deux sous-ensembles de $n$ personnes dans une assemblée de $n+1$ personnes ont $n-1 \ge 1$ personne en commun, et le raisonnement de transitivité est valide : B est fausse. La propriété est manifestement fausse pour deux personnes d'âges différents, donc C est fausse. Seule D décrit la faille.

> **Conclusion.** La bonne réponse est la proposition D : « Dans l'hérédité, au passage de $n = 1$ à $n = 2$, car les deux sous-ensembles de $n$ personnes n'ont aucune personne en commun. »`,
    r`**Étape 1 — Initialisation.**
Pour $n = 0$ : $u_0 = 1$ et $2^{0+1} - 1 = 2 - 1 = 1$. La propriété est vraie au rang $0$.

**Étape 2 — Hérédité.**
Supposons $u_n = 2^{n+1} - 1$ pour un certain $n \ge 0$. Alors
$$u_{n+1} = 2u_n + 1 = 2(2^{n+1} - 1) + 1 = 2^{n+2} - 2 + 1 = 2^{n+2} - 1 = 2^{(n+1)+1} - 1.$$
La propriété est donc héréditaire.

**Étape 3 — Calculer $u_5$.**
D'après la formule démontrée, $u_5 = 2^{5+1} - 1 = 2^6 - 1 = 64 - 1 = 63$. On vérifie en calculant les premiers termes : $u_0 = 1$, $u_1 = 3$, $u_2 = 7$, $u_3 = 15$, $u_4 = 31$, $u_5 = 63$.

> **Conclusion.** On a $u_5 = \boxed{63}$.`,
    r`**Étape 1 — Justifier les situations A et C.**
A est exactement le principe de récurrence : initialisation en $n_0$ et hérédité pour tout $n \ge n_0$ donnent $P(n)$ vraie pour tout $n \ge n_0$. A permet de conclure. C est le même principe, avec une initialisation renforcée : $P(n_0)$ et $P(n_0+1)$ vraies. Comme l'hérédité part de tout $n \ge n_0$, elle s'applique en particulier à $n_0+1$, et le principe usuel à partir de $n_0$ suffit déjà. C permet de conclure.

**Étape 2 — Réfuter B.**
L'implication $P(n+1) \Rightarrow P(n)$ va dans le mauvais sens : elle dit qu'une propriété vraie au rang $n+1$ l'était au rang $n$, pas qu'elle se transmet au rang suivant. Contre-exemple : $n_0 = 0$ et $P(n)$ : « $n \le 5$ ». $P(0)$ est vraie, et $P(n+1) \Rightarrow P(n)$ est toujours vraie, pourtant $P(6)$ est fausse. B ne permet pas de conclure.

**Étape 3 — Réfuter D.**
L'implication $P(n) \Rightarrow P(n+2)$ ne permet d'atteindre que les rangs de même parité que $n_0$. Contre-exemple : $n_0 = 0$ et $P(n)$ : « $n$ est pair ». $P(0)$ est vraie et $P(n) \Rightarrow P(n+2)$ est vraie, mais $P(1)$ est fausse. D ne permet pas de conclure. Les situations A et C conviennent.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n)$ implique $P(n+1)$. » et C : « $P(n_0)$ et $P(n_0+1)$ sont vraies et, pour tout $n \ge n_0$, $P(n)$ implique $P(n+1)$. »`,
    r`**Étape 1 — Démontrer la formule par récurrence.**
Pour $n = 1$ : $1 \times 2 = 2$ et $\frac{1 \times 2 \times 3}{3} = 2$. Supposons la formule vraie au rang $n \ge 1$. En ajoutant $(n+1)(n+2)$ :
$$\frac{n(n+1)(n+2)}{3} + (n+1)(n+2) = (n+1)(n+2)\left(\frac{n}{3} + 1\right) = \frac{(n+1)(n+2)(n+3)}{3}.$$
La formule est donc vraie au rang $n+1$, et par récurrence pour tout $n \ge 1$.

**Étape 2 — Appliquer pour $n = 10$.**
$$1 \times 2 + 2 \times 3 + \cdots + 10 \times 11 = \frac{10 \times 11 \times 12}{3} = 10 \times 11 \times 4 = 440.$$

**Étape 3 — Vérification par une autre méthode.**
On a $k(k+1) = k^2 + k$, donc la somme vaut $\sum_{k=1}^{10} k^2 + \sum_{k=1}^{10} k = 385 + 55 = 440$. Le résultat est confirmé.

> **Conclusion.** La somme $1 \times 2 + 2 \times 3 + \cdots + 10 \times 11$ vaut $\boxed{440}$.`,
    r`**Étape 1 — Trouver les rangs qui échouent.**
Calculons $2^n$ et $3n^2$ : pour $n = 0$, $1 \ge 0$ est vraie ; pour $n = 1$, $2 < 3$ est fausse ; pour $n = 2$, $4 < 12$ ; pour $n = 3$, $8 < 27$ ; pour $n = 4$, $16 < 48$ ; pour $n = 5$, $32 < 75$ ; pour $n = 6$, $64 < 108$ ; pour $n = 7$, $128 < 147$ ; pour $n = 8$, $2^8 = 256 \ge 192 = 3 \times 8^2$. L'inégalité échoue pour $n = 7$, donc tout $n_0$ convenable doit vérifier $n_0 \ge 8$.

**Étape 2 — Démontrer l'hérédité à partir de $n = 8$.**
Supposons $2^n \ge 3n^2$ pour un $n \ge 8$. Alors $2^{n+1} = 2 \times 2^n \ge 6n^2$. Or, pour $n \ge 8$,
$$6n^2 - 3(n+1)^2 = 3(n^2 - 2n - 1) \ge 3(64 - 16 - 1) = 141 > 0,$$
donc $6n^2 \ge 3(n+1)^2$ et $2^{n+1} \ge 3(n+1)^2$. L'hérédité est vraie pour tout $n \ge 8$.

**Étape 3 — Conclure.**
L'initialisation $2^8 \ge 3 \times 8^2$ et l'hérédité donnent l'inégalité pour tout $n \ge 8$. Comme elle est fausse pour $n = 7$, le plus petit entier $n_0$ est $8$.

> **Conclusion.** Le plus petit entier $n_0$ tel que $2^n \ge 3n^2$ pour tout $n \ge n_0$ est $\boxed{8}$.`,
    r`**Étape 1 — Faire apparaître $3^{2n} - 1$ dans $3^{2(n+1)} - 1$.**
On a $3^{2(n+1)} = 3^{2n+2} = 9 \times 3^{2n}$. Donc
$$3^{2(n+1)} - 1 = 9 \times 3^{2n} - 1 = 9(3^{2n} - 1) + 9 - 1 = 9(3^{2n} - 1) + 8.$$
C'est l'égalité de la proposition A.

**Étape 2 — Conclure l'hérédité.**
Par hypothèse, $3^{2n} - 1 = 8k$ pour un entier $k$. Alors
$$3^{2(n+1)} - 1 = 9 \times 8k + 8 = 8(9k + 1),$$
qui est divisible par $8$. L'initialisation est vraie : $3^2 - 1 = 8$.

**Étape 3 — Éliminer les autres propositions.**
B donne $3(3^{2n} - 1) + 2 = 3^{2n+1} - 1$, qui n'est pas $3^{2(n+1)} - 1$. C donne $9(3^{2n} - 1) + 1 = 9 \times 3^{2n} - 8 \neq 3^{2(n+1)} - 1$. D donne $9(3^{2n} - 1) = 9 \times 3^{2n} - 9$, il manque $8$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $3^{2(n+1)} - 1 = 9(3^{2n} - 1) + 8$ »`,
    r`**Étape 1 — Démontrer la formule par récurrence.**
Pour $n = 1$ : le membre de gauche vaut $1$ et le membre de droite $1 + (1-1)2^1 = 1$. Supposons la formule vraie au rang $n \ge 1$. En ajoutant le terme suivant $(n+1)2^n$ :
$$1 + (n-1)2^n + (n+1)2^n = 1 + \big((n-1)+(n+1)\big)2^n = 1 + 2n \times 2^n = 1 + n \times 2^{n+1}.$$
La formule est donc vraie au rang $n+1$, et par récurrence pour tout $n \ge 1$.

**Étape 2 — Appliquer pour $n = 10$.**
$$1 + 2 \times 2 + 3 \times 2^2 + \cdots + 10 \times 2^9 = 1 + (10 - 1) \times 2^{10} = 1 + 9 \times 1024 = 1 + 9216 = 9217.$$

**Étape 3 — Vérification sur les premiers termes.**
Pour $n = 1$ : $1$. Pour $n = 2$ : $1 + 4 = 5 = 1 + 1 \times 4$. Pour $n = 3$ : $5 + 12 = 17 = 1 + 2 \times 8$. La formule est cohérente.

> **Conclusion.** La somme $1 + 2 \times 2 + \cdots + 10 \times 2^9$ vaut $\boxed{9217}$.`,
    r`**Étape 1 — Ce que permet une vérification finie.**
Vérifier $P(n)$ pour $n = 1, 2, \ldots, 1000$ prouve seulement que la propriété est vraie pour ces mille valeurs. Cela ne dit rien sur les rangs $n \ge 1001$, et ce n'est pas la structure d'une démonstration par récurrence : il manque l'hérédité, c'est-à-dire la preuve que $P(n)$ vraie entraîne $P(n+1)$ vraie pour tout $n \ge 1$.

**Étape 2 — Contre-exemple classique.**
La propriété $P(n)$ : « $n^2 + n + 41$ est un nombre premier » est vraie pour $n = 0, 1, 2, \ldots, 39$. Pourtant $P(40)$ est fausse, car
$$40^2 + 40 + 41 = 1640 + 41 = 1681 = 41^2,$$
qui n'est pas premier. Une infinité de vérifications ne remplace donc pas une démonstration.

**Étape 3 — Conclure.**
Le raisonnement décrit n'est pas une démonstration par récurrence valable : la réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "2nde-logique-p8-s2": [
    r`**Étape 1 — Appliquer le principe des tiroirs généralisé.**
Les tiroirs sont les $7$ tiroirs et les objets sont les $15$ chaussettes. Si chaque tiroir contenait au plus $2$ chaussettes, il y en aurait au plus $7 \times 2 = 14$. Or il y en a $15$ : c'est absurde. Donc au moins un tiroir contient au moins $3$ chaussettes. On remarque que $15 = 2 \times 7 + 1$.

**Étape 2 — Montrer que B n'est pas garantie.**
La répartition $3, 2, 2, 2, 2, 2, 2$ totalise bien $15$ chaussettes, et aucun tiroir ne contient $4$ chaussettes ou plus. B est donc fausse.

**Étape 3 — Montrer que C et D ne sont pas garanties.**
Pour C : la répartition $7, 2, 2, 2, 2, 0, 0$ totalise $15$ et deux tiroirs sont vides. C est fausse. Pour D : la répartition $5, 2, 2, 2, 2, 2, 0$ totalise $15$ et aucun tiroir ne contient exactement $3$ chaussettes. D est fausse. Seule A est certaine.

> **Conclusion.** La bonne réponse est la proposition A : « Au moins un tiroir contient au moins $3$ chaussettes. »`,
    r`**Étape 1 — Modéliser avec des tiroirs.**
Les tiroirs sont les $7$ jours de la semaine, les objets sont les personnes, rangées dans le tiroir du jour de la semaine où elles sont nées.

**Étape 2 — Prouver que $8$ personnes suffisent.**
Avec $8$ personnes et $7$ tiroirs, on a $8 = 7 + 1$ objets pour $7$ tiroirs. D'après le principe des tiroirs, au moins un jour de la semaine contient au moins deux personnes : deux personnes au moins sont nées le même jour de la semaine.

**Étape 3 — Montrer que $7$ personnes ne suffisent pas.**
Avec $7$ personnes, on peut avoir exactement une personne née chaque jour de la semaine : il n'y a alors aucun doublon. Le nombre minimal de personnes à réunir est donc $8$.

> **Conclusion.** Le nombre minimal de personnes est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier les hypothèses du principe des tiroirs.**
Le principe des tiroirs dit que si l'on range $n+1$ objets dans $n$ tiroirs, alors un tiroir contient au moins deux objets. Il faut donc strictement plus d'objets que de tiroirs.

**Étape 2 — Construire un contre-exemple.**
Ici il y a autant d'objets que de tiroirs : $10$ objets pour $10$ tiroirs. On peut ranger exactement un objet dans chaque tiroir. Alors aucun tiroir ne contient deux objets.

**Étape 3 — Conclure.**
L'affirmation est donc fausse : avec $n$ objets dans $n$ tiroirs, un tiroir peut contenir plusieurs objets, mais ce n'est pas obligatoire ou garanti.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier les tiroirs.**
On veut prouver que deux personnes ont le même mois de naissance. Les catégories qui jouent le rôle des tiroirs sont donc les $12$ mois de l'année, et les objets rangés sont les $37$ personnes.

**Étape 2 — Appliquer le principe des tiroirs.**
On range $37$ personnes dans $12$ tiroirs. Comme $37 > 12$ (et même $37 = 3 \times 12 + 1$), au moins un mois contient au moins $4$ personnes, donc en particulier au moins deux. Deux personnes au moins sont nées le même mois.

**Étape 3 — Éliminer les autres propositions.**
A et D inversent les rôles : les personnes sont les objets, pas les tiroirs. C utilise les $31$ jours du mois : avec $37$ personnes on montrerait ainsi que deux personnes sont nées le même jour du mois, ce qui est une autre propriété. Seule B décrit correctement le rangement.

> **Conclusion.** La bonne réponse est la proposition B : « Tiroirs : les $12$ mois ; objets : les $37$ personnes. »`,
    r`**Étape 1 — Justifier A et B.**
A : $13 = 12 + 1$ objets dans $12$ tiroirs, donc au moins un tiroir contient au moins $2$ objets : c'est le principe des tiroirs lui-même. A est vraie.
B : on peut ranger exactement un objet dans chaque tiroir ; aucun tiroir n'est alors vide. B est fausse.

**Étape 2 — Justifier C et D.**
C : si chaque tiroir contenait au plus $2$ objets, il y en aurait au plus $12 \times 2 = 24$. Or il y en a $25 = 2 \times 12 + 1$, donc au moins un tiroir contient au moins $3$ objets. C est vraie.
D : la répartition $2, 2, \ldots, 2$ (deux objets dans chacun des $12$ tiroirs) totalise $24$ objets et aucun tiroir ne contient $3$ objets. D est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si l'on range $13$ objets dans $12$ tiroirs, au moins un tiroir contient au moins $2$ objets. » et C : « Si l'on range $25$ objets dans $12$ tiroirs, au moins un tiroir contient au moins $3$ objets. »`,
    r`**Étape 1 — Modéliser.**
Les tiroirs sont les $5$ couleurs, les objets sont les billes tirées : chaque bille est rangée dans le tiroir de sa couleur.

**Étape 2 — Prouver que $6$ billes suffisent.**
Avec $6$ billes et $5$ couleurs, on a $6 = 5 + 1$ objets pour $5$ tiroirs. Par le principe des tiroirs, au moins une couleur apparaît au moins deux fois : on a deux billes de la même couleur.

**Étape 3 — Montrer que $5$ billes ne suffisent pas.**
Avec $5$ billes, on peut tirer une bille de chaque couleur : aucune couleur n'apparaît deux fois. Le minimum est donc $6$.

> **Conclusion.** Le nombre minimal de billes à tirer est $\boxed{6}$.`,
    r`**Étape 1 — Modéliser.**
Les tiroirs sont les $12$ mois de l'année, les objets sont les $32$ élèves, chacun rangé dans le tiroir de son mois de naissance.

**Étape 2 — Raisonner par l'absurde.**
Si chaque mois contenait au plus $2$ élèves, il y aurait au plus $12 \times 2 = 24$ élèves dans la classe. Or il y en a $32 > 24$. Donc au moins un mois contient au moins $3$ élèves : au moins $3$ élèves sont nés le même mois.

**Étape 3 — Vérifier que $3$ est le meilleur garanti.**
La répartition $32 = 8 \times 3 + 4 \times 2$ montre qu'on peut avoir $8$ mois avec $3$ élèves et $4$ mois avec $2$ élèves : aucun mois ne dépasse $3$. Le nombre $3$ est donc le plus grand qui soit toujours atteint.

> **Conclusion.** Au moins $\boxed{3}$ élèves sont nés le même mois.`,
    r`**Étape 1 — Choisir les tiroirs.**
Les restes dans la division euclidienne par $5$ sont $0, 1, 2, 3, 4$ : il y a $5$ tiroirs. On range les $6$ entiers dans le tiroir de leur reste modulo $5$.

**Étape 2 — Appliquer le principe des tiroirs.**
$6 = 5 + 1$ entiers dans $5$ tiroirs : deux entiers au moins ont le même reste modulo $5$. Soient $a$ et $b$ ces deux entiers, avec $a \neq b$. Alors $a - b$ est un multiple de $5$, donc leur différence est divisible par $5$.

**Étape 3 — Éliminer les autres propositions.**
Les nombres $1, 2, 3, 4, 5, 6$ montrent que ni $4$, ni $6$, ni $7$ ne divisent nécessairement la différence de deux d'entre eux : $1$ et $6$ diffèrent de $5$, $2$ et $5$ diffèrent de $3$, $1$ et $3$ diffèrent de $2$. Seul $5$ est garanti.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Justifier A et B.**
A : si chaque tiroir contenait au plus $6$ objets, il y en aurait au plus $15 \times 6 = 90$. Or il y en a $100 > 90$, donc au moins un tiroir contient au moins $7$ objets. A est vraie.
B : la répartition formée de dix tiroirs à $7$ objets et cinq tiroirs à $6$ objets totalise $70 + 30 = 100$ objets, et aucun tiroir ne dépasse $7$. B est fausse.

**Étape 2 — Justifier C et D.**
C : si chaque tiroir contenait au plus $3$ objets, il y en aurait au plus $6 \times 3 = 18$. Or il y en a $20 > 18$, donc au moins un tiroir contient au moins $4$ objets. C est vraie.
D : la répartition $4, 4, 3, 3, 3, 3$ totalise $20$ objets et aucun tiroir ne contient $5$ objets. D est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En rangeant $100$ objets dans $15$ tiroirs, au moins un tiroir contient au moins $7$ objets. » et C : « En rangeant $20$ objets dans $6$ tiroirs, au moins un tiroir contient au moins $4$ objets. »`,
    r`**Étape 1 — Identifier les tiroirs.**
Les restes possibles dans la division euclidienne par $4$ sont $0, 1, 2, 3$ : il y a $4$ tiroirs. Chaque nombre choisi est rangé dans le tiroir de son reste modulo $4$.

**Étape 2 — Montrer que $5$ nombres suffisent.**
$5 = 4 + 1$ nombres dans $4$ tiroirs : d'après le principe des tiroirs, deux nombres au moins ont le même reste modulo $4$.

**Étape 3 — Montrer que $4$ nombres ne suffisent pas.**
Avec les nombres $1, 2, 3, 4$, les restes modulo $4$ sont $1, 2, 3, 0$ : ils sont tous différents. Il faut donc au moins $5$ nombres.

> **Conclusion.** Le nombre minimal de nombres à choisir est $\boxed{5}$.`,
    r`**Étape 1 — Découper le carré en tiroirs.**
On partage le carré de côté $2$ en $4$ carrés de côté $1$ en joignant les milieux des côtés opposés. Ces $4$ petits carrés jouent le rôle des tiroirs.

**Étape 2 — Appliquer le principe des tiroirs.**
Avec $5$ points répartis dans $4$ carrés, deux points au moins se trouvent dans le même carré de côté $1$. La distance entre deux points d'un carré de côté $1$ est au plus égale à la longueur de sa diagonale, c'est-à-dire $\sqrt{1^2 + 1^2} = \sqrt{2}$.

**Étape 3 — Montrer que $4$ points ne suffisent pas.**
Placons $4$ points aux quatre sommets du carré de côté $2$. Les distances entre deux sommets sont $2$ ou $2\sqrt{2}$, toutes strictement supérieures à $\sqrt{2} \approx 1{,}414$. Avec $4$ points, la propriété n'est donc pas garantie : le minimum est $5$.

> **Conclusion.** Il faut placer au minimum $\boxed{5}$ points.`,
    r`**Étape 1 — Justifier A.**
Les restes modulo $6$ sont au nombre de $6$ : $0, 1, 2, 3, 4, 5$. En rangeant $7 = 6 + 1$ entiers dans ces $6$ tiroirs, deux entiers ont le même reste modulo $6$. Leur différence est donc divisible par $6$. A est vraie.

**Étape 2 — Justifier B.**
Il n'y a que $2$ parités, pair et impair. Avec $5$ entiers dans $2$ tiroirs, l'un des deux tiroirs contient au moins $\lceil 5/2 \rceil = 3$ entiers. Deux d'entre eux (au moins) ont la même parité, donc leur somme est paire. B est vraie.

**Étape 3 — Réfuter C et D.**
C : avec $1, 3, 5, 7$, tous les entiers sont impairs et tous les produits de deux d'entre eux sont impairs. C est fausse.
D : avec $1, 4, 7, 10$, tous les entiers sont congrus à $1$ modulo $3$ ; la somme de deux d'entre eux est congrue à $2$ modulo $3$, jamais à $0$. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Parmi $7$ entiers, il y en a toujours deux dont la différence est divisible par $6$. » et B : « Parmi $5$ entiers, il y en a toujours deux dont la somme est paire. »`,
    r`**Étape 1 — Modéliser.**
Les tiroirs sont les $12$ mois, les objets sont les $24$ personnes. On veut savoir si l'on peut garantir qu'un tiroir contient au moins $3$ objets.

**Étape 2 — Chercher un contre-exemple.**
Si chaque mois comptait exactement $2$ naissances, il y aurait $12 \times 2 = 24$ personnes. Cette situation est parfaitement possible : par exemple, $2$ personnes nées en janvier, $2$ en février, et ainsi de suite jusqu'à décembre. Alors aucun mois ne contient $3$ personnes.

**Étape 3 — Conclure.**
On ne peut donc pas être certain que trois personnes soient nées le même mois. Il faudrait $25 = 2 \times 12 + 1$ personnes pour que le principe des tiroirs le garantisse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Modéliser.**
Les tiroirs sont les $12$ mois, les objets sont les personnes. On veut que l'un des tiroirs contienne au moins $5$ objets.

**Étape 2 — Montrer que $48$ personnes ne suffisent pas.**
Avec $4$ personnes nées chaque mois, on obtient $12 \times 4 = 48$ personnes sans qu'aucun mois n'en contienne $5$. Donc il faut au moins $49$ personnes.

**Étape 3 — Montrer que $49$ personnes suffisent.**
Si chaque mois contenait au plus $4$ personnes, il y aurait au plus $12 \times 4 = 48$ personnes. Or il y en a $49 = 4 \times 12 + 1 > 48$. Par l'absurde, au moins un mois contient au moins $5$ personnes. Le minimum est donc $49$.

> **Conclusion.** Le nombre minimal de personnes à réunir est $\boxed{49}$.`,
    r`**Étape 1 — Modéliser.**
Les tiroirs sont les $4$ couleurs, les objets sont les cartes tirées, chacune rangée dans le tiroir de sa couleur.

**Étape 2 — Montrer que $25$ cartes suffisent.**
Si chaque couleur était représentée par au plus $6$ cartes, on aurait tiré au plus $4 \times 6 = 24$ cartes. Or on en tire $25 > 24$ : l'une des couleurs est donc représentée par au moins $7$ cartes.

**Étape 3 — Montrer que $24$ cartes ne suffisent pas et éliminer les autres propositions.**
Avec $24$ cartes, on peut tirer $6$ cartes de chaque couleur : aucune couleur n'atteint $7$ cartes. A est donc fausse, et $28$ ou $49$ cartes suffiraient mais ne sont pas le minimum : C et D sont fausses. Le minimum est $25$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $25$ ».`,
    r`**Étape 1 — Découper le carré en tiroirs.**
On partage le carré de côté $3$ en $9$ carrés de côté $1$ (une grille $3 \times 3$). Ces $9$ petits carrés jouent le rôle des tiroirs.

**Étape 2 — Appliquer le principe des tiroirs.**
Avec $10 = 9 + 1$ points dans $9$ carrés, deux points au moins se trouvent dans le même carré de côté $1$. Leur distance est au plus la diagonale d'un tel carré, soit $\sqrt{1^2 + 1^2} = \sqrt{2}$.

**Étape 3 — Montrer que $9$ points ne suffisent pas.**
Plaçons $9$ points aux points de coordonnées $(x\,;\,y)$ où $x, y \in \{0\,;\,1{,}5\,;\,3\}$. Deux points distincts de cette configuration sont à une distance au moins égale à $1{,}5$, et $1{,}5 > \sqrt{2} \approx 1{,}414$. Avec $9$ points, la propriété n'est donc pas garantie : le minimum est $10$.

> **Conclusion.** Il faut placer au minimum $\boxed{10}$ points.`,
    r`**Étape 1 — Écrire chaque entier sous la forme $2^k m$ avec $m$ impair.**
Tout entier $n \ge 1$ s'écrit de manière unique $n = 2^k m$, où $k \in \mathbb{N}$ et $m$ est impair : on divise $n$ par $2$ autant de fois que possible. Pour $n \in \{1, \ldots, 20\}$, la partie impaire $m$ appartient à l'ensemble $\{1, 3, 5, 7, 9, 11, 13, 15, 17, 19\}$, qui contient $10$ valeurs. Ces $10$ valeurs jouent le rôle des tiroirs.

**Étape 2 — Appliquer le principe des tiroirs.**
Si l'on choisit $11 = 10 + 1$ nombres, deux d'entre eux au moins ont la même partie impaire $m$ : ils s'écrivent $2^i m$ et $2^j m$ avec $i < j$. Alors $2^j m = 2^{j-i} \times 2^i m$, donc le second est divisible par le premier.

**Étape 3 — Montrer que $10$ nombres ne suffisent pas.**
Avec $10$ nombres, on peut choisir $\{11, 12, \ldots, 20\}$. Si $a < b \le 20$ et si $a$ divisait $b$, on aurait $b \ge 2a \ge 22$, ce qui est impossible. Aucun des dix nombres ne divise un autre. Le minimum est donc $11$.

> **Conclusion.** Le nombre minimal de nombres à choisir est $\boxed{11}$.`,
    r`**Étape 1 — Recenser les valeurs possibles.**
Chaque personne a entre $0$ et $7$ amis parmi les $7$ autres : il y a $8$ valeurs possibles. Mais $0$ et $7$ ne peuvent pas coexister : si une personne est amie avec les $7$ autres, alors chacune des $7$ autres personnes a au moins $1$ ami. Il n'y a donc au plus que $7$ valeurs possibles pour les $8$ nombres.

**Étape 2 — Appliquer le principe des tiroirs.**
On range les $8$ personnes dans les tiroirs numérotés par leur nombre d'amis. Il y a au plus $7$ tiroirs pour $8$ personnes ($8 = 7 + 1$ au moins), donc deux personnes au moins ont le même nombre d'amis. C'est le résultat classique : dans tout groupe d'au moins deux personnes, deux personnes ont le même nombre d'amis.

**Étape 3 — Montrer que $7$ valeurs différentes sont atteignables.**
La liste de degrés $7, 6, 5, 4, 4, 3, 2, 1$ est réalisable par un groupe de $8$ personnes : on numérote les personnes de $1$ à $8$, la personne $1$ est amie avec toutes les autres, la personne $2$ avec $3, 4, 5, 6, 7$, la personne $3$ avec $4, 5, 6$, et la personne $4$ avec $5$. Les nombres d'amis obtenus sont alors $7, 6, 5, 4, 4, 3, 2, 1$ : il y a bien $7$ valeurs différentes.

> **Conclusion.** Le nombre maximal de valeurs différentes est $\boxed{7}$.`,
    r`**Étape 1 — Former les paires qui donnent $101$.**
On regroupe les entiers de $1$ à $100$ en $50$ paires :
$$\{1, 100\},\ \{2, 99\},\ \ldots,\ \{50, 51\}.$$
Dans chaque paire, la somme des deux nombres vaut $101$. Ces $50$ paires jouent le rôle des tiroirs.

**Étape 2 — Montrer que $51$ nombres suffisent.**
Si l'on choisit $51$ nombres, comme il n'y a que $50$ paires, deux nombres au moins appartiennent à la même paire (principe des tiroirs : $51 = 50 + 1$). Ces deux nombres sont distincts et leur somme vaut $101$.

**Étape 3 — Montrer que $50$ nombres ne suffisent pas.**
En choisissant les $50$ nombres $1, 2, \ldots, 50$, on prend un seul nombre dans chaque paire. La somme de deux d'entre eux est au plus $49 + 50 = 99$, donc aucune paire ne donne $101$. Le minimum est donc $51$.

> **Conclusion.** Le nombre minimal de nombres à choisir est $\boxed{51}$.`,
    r`**Étape 1 — Réduire le problème à deux tiroirs.**
Fixons une personne $A$ et répartissons les $5$ autres personnes en deux tiroirs : celles qui connaissent $A$ et celles qui ne la connaissent pas. Comme $5 = 2 \times 2 + 1$, l'un des deux tiroirs contient au moins $3$ personnes.

**Étape 2 — Traiter le cas de trois amis de $A$.**
Supposons que $A$ ait au moins trois amis $B, C, D$. Si deux d'entre eux se connaissent, par exemple $B$ et $C$, alors $A, B, C$ se connaissent deux à deux. Si aucun couple parmi $B, C, D$ ne se connaît, alors $B, C, D$ ne se connaissent aucune deux à deux.

**Étape 3 — Traiter le cas de trois inconnus de $A$.**
Supposons que $A$ ait au moins trois non-amis $B, C, D$. Si deux d'entre eux ne se connaissent pas, par exemple $B$ et $C$, alors $A, B, C$ ne se connaissent aucune deux à deux. Si tous les couples parmi $B, C, D$ se connaissent, alors $B, C, D$ se connaissent deux à deux. Dans tous les cas, la conclusion de D est vraie.

**Étape 4 — Éliminer les autres propositions.**
A n'est pas toujours vraie : dans un cycle de $6$ personnes (chacune connaît seulement ses deux voisins), il n'y a aucun triangle d'amis. B n'est pas toujours vraie : dans le groupe complémentaire (chacune connaît tout le monde sauf ses deux voisins), il n'y a aucun trio d'inconnus. C est fausse car A l'est déjà. Seule D est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Il existe toujours soit $3$ personnes qui se connaissent deux à deux, soit $3$ personnes qui ne se connaissent aucune deux à deux. »`,
  ],
  "2nde-logique-p8-s3": [
    r`**Étape 1 — Isoler le facteur $p_i$ dans $N$.**
Le nombre $p_i$ figure dans le produit $p_1 p_2 \cdots p_k$. Notons $A = p_1 \cdots p_{i-1} \times p_{i+1} \cdots p_k$ le produit de tous les autres nombres premiers (si $k = 1$, on prend $A = 1$). Alors
$$N = p_1 p_2 \cdots p_k + 1 = p_i \times A + 1.$$

**Étape 2 — Lire la division euclidienne.**
Cette écriture est la division euclidienne de $N$ par $p_i$ : le quotient est $A$ et le reste est $1$. On vérifie bien que $0 \le 1 < p_i$, car tout nombre premier vérifie $p_i \ge 2$.

**Étape 3 — Éliminer les autres propositions.**
Le reste $0$ signifierait que $p_i$ divise $N$, ce qui est faux. Les nombres $p_i$ et $p_i + 1$ ne peuvent pas être des restes dans la division par $p_i$, puisqu'un reste est toujours strictement inférieur au diviseur. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ »`,
    r`**Étape 1 — Effectuer les produits étape par étape.**
On calcule d'abord $2 \times 3 = 6$, puis $6 \times 5 = 30$.

**Étape 2 — Ajouter $1$.**
$$N = 2 \times 3 \times 5 + 1 = 30 + 1 = 31.$$

**Étape 3 — Vérification.**
Le nombre $31$ n'est divisible ni par $2$ (il est impair), ni par $3$ ($3 \times 10 = 30$, reste $1$), ni par $5$ (chiffre des unités $1$). C'est donc un nombre premier, ce qui illustre la remarque : le nombre $N$ de la preuve d'Euclide peut être premier, mais ce n'est pas ce que la démonstration cherche à établir.

> **Conclusion.** On a $N = \boxed{31}$.`,
    r`**Étape 1 — Ce que la démonstration d'Euclide établit réellement.**
Euclide ne démontre pas que $N = p_1 \cdots p_k + 1$ est premier. Il démontre que $N$ possède un diviseur premier $q$, et que $q$ ne peut être aucun des $p_i$ (car $N$ divisé par $p_i$ donne le reste $1$). Cela contredit l'hypothèse selon laquelle la liste $p_1, \ldots, p_k$ contenait tous les nombres premiers.

**Étape 2 — Donner un contre-exemple.**
Pour $p_1 = 2$, $p_2 = 3$, $p_3 = 5$, $p_4 = 7$, $p_5 = 11$, $p_6 = 13$ :
$$N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30030 + 1 = 30031.$$
Or $30031 = 59 \times 509$ : le nombre $N$ n'est pas premier.

**Étape 3 — Conclure.**
L'affirmation « $N$ est nécessairement premier » est donc fausse. Le diviseur premier $q$ de $N$ (ici $q = 59$) est simplement un nombre premier qui ne figurait pas dans la liste.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier que $N$ est strictement supérieur à $1$.**
La liste $p_1, \ldots, p_k$ contient au moins $2$, donc $N = p_1 \cdots p_k + 1 \ge 2 + 1 = 3 > 1$.

**Étape 2 — Utiliser le théorème d'existence d'un diviseur premier.**
Tout entier $n > 1$ possède au moins un diviseur premier : si $n$ est premier, c'est lui-même ; sinon, on prend son plus petit diviseur strictement supérieur à $1$, qui est nécessairement premier. Appliqué à $N > 1$, ce résultat fournit un nombre premier $q$ tel que $q$ divise $N$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A : le fait que $N$ soit impair ne fournit aucun diviseur ; de plus, un nombre impair peut très bien avoir un diviseur premier impair. B : $N$ n'est pas nécessairement premier, comme le montre $30031 = 59 \times 509$. D : $N = 2A + 1$ est impair, donc $2$ ne divise pas $N$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que tout entier strictement supérieur à $1$ possède au moins un diviseur premier. »`,
    r`**Étape 1 — Justifier A et B.**
La démonstration d'Euclide est une démonstration par l'absurde : on suppose qu'il n'y a qu'un nombre fini de nombres premiers (A), on les liste tous sans oubli possible sous la forme $p_1, p_2, \ldots, p_k$ (B), puis on construit un nombre premier qui ne figure pas dans cette liste, d'où une contradiction. A et B sont vraies.

**Étape 2 — Réfuter C.**
$N = p_1 \cdots p_k + 1$ n'est pas nécessairement premier. Par exemple, avec $2, 3, 5, 7, 11, 13$, on obtient $N = 30031 = 59 \times 509$. C est fausse.

**Étape 3 — Justifier D.**
Si $q$ était l'un des $p_i$, alors $p_i$ diviserait $N$. Or $N = p_i \times A + 1$, où $A$ est le produit des autres nombres premiers : la division de $N$ par $p_i$ donne le reste $1$, donc $p_i$ ne divise pas $N$. Ainsi $q$ est différent de tous les $p_i$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On suppose par l'absurde qu'il n'existe qu'un nombre fini de nombres premiers. », B : « On note $p_1, p_2, \ldots, p_k$ la liste de tous les nombres premiers. » et D : « Le diviseur premier $q$ de $N$ est différent de chacun des $p_i$. »`,
    r`**Étape 1 — Pourquoi il suffit de tester les petits diviseurs.**
Si $211 = a \times b$ avec $1 < a \le b$, alors $a^2 \le a \times b = 211$, donc $a \le \sqrt{211}$. Le plus petit diviseur strictement supérieur à $1$ de $211$ est donc premier et vérifie $p \le \sqrt{211}$.

**Étape 2 — Encadrer $\sqrt{211}$.**
On a $14^2 = 196 < 211 < 225 = 15^2$, donc $14 < \sqrt{211} < 15$.

**Étape 3 — Lister les nombres premiers à tester.**
Les nombres premiers $p$ tels que $p^2 \le 211$, c'est-à-dire $p \le \sqrt{211} \approx 14{,}49$, sont $2, 3, 5, 7, 11, 13$. Le plus grand d'entre eux est $13$ (en effet $13^2 = 169 \le 211$ et $17^2 = 289 > 211$).

> **Conclusion.** Le plus grand nombre premier à tester est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser l'écriture de $N$.**
Comme ci-dessus, $N = p_i \times A + 1$, où $A$ est le produit de tous les nombres premiers de la liste autres que $p_i$. La division euclidienne de $N$ par $p_i$ a donc pour reste $1$.

**Étape 2 — En déduire que $p_i$ ne divise pas $N$.**
Dire que $p_i$ divise $N$ signifierait que le reste de la division de $N$ par $p_i$ est $0$. Or ce reste vaut $1 \neq 0$. Donc aucun des $p_i$ ne divise $N$.

**Étape 3 — Conclure sur $q$ et éliminer les distracteurs.**
Puisque $q$ divise $N$, $q$ ne peut être égal à aucun des $p_i$. On ne peut pas affirmer que $q$ est plus grand que chacun des $p_i$ (A) : on sait seulement qu'il est différent de tous. B et C sont sans rapport avec la divisibilité. Seule D donne la bonne raison.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que la division de $N$ par $p_i$ donne pour reste $1$, donc $p_i$ ne divise pas $N$. »`,
    r`**Étape 1 — Multiplier progressivement.**
$$2 \times 3 = 6, \qquad 6 \times 5 = 30, \qquad 30 \times 7 = 210, \qquad 210 \times 11 = 2310, \qquad 2310 \times 13 = 30030.$$

**Étape 2 — Ajouter $1$.**
$$N = 30030 + 1 = 30031.$$

**Étape 3 — Vérification.**
On peut contrôler par un autre regroupement : $2 \times 3 \times 5 \times 7 = 210$ et $11 \times 13 = 143$, donc le produit vaut $210 \times 143 = 210 \times 140 + 210 \times 3 = 29400 + 630 = 30030$. On retrouve bien $N = 30031$.

> **Conclusion.** On a $N = \boxed{30031}$.`,
    r`**Étape 1 — Chercher une factorisation de $30031$.**
Le nombre $30031$ n'est pas divisible par $2$ (impair), ni par $3$ ($3 + 0 + 0 + 3 + 1 = 7$), ni par $5$ (il ne se termine pas par $0$ ou $5$). En testant les nombres premiers suivants, on trouve
$$30031 = 59 \times 509.$$
En effet, $59 \times 500 = 29500$ et $59 \times 9 = 531$, donc $59 \times 509 = 29500 + 531 = 30031$.

**Étape 2 — Vérifier que $59$ et $509$ sont premiers.**
$59$ est premier (non divisible par $2, 3, 5, 7$). Pour $509$, $\sqrt{509} \approx 22{,}6$ : on teste $2, 3, 5, 7, 11, 13, 17, 19$, aucun ne divise $509$. Donc $509$ est premier.

**Étape 3 — Conclure.**
$30031$ possède un diviseur strictement compris entre $1$ et lui-même ($59$), il n'est donc pas premier. Cela montre que le nombre $N$ de la preuve d'Euclide n'est pas forcément premier.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Tester $91$ et $97$.**
$91 = 7 \times 13$, donc $91$ n'est pas premier. Pour $97$, $\sqrt{97} < 10$ : on teste $2, 3, 5, 7$. $97$ est impair, $9 + 7 = 16$ n'est pas divisible par $3$, il ne finit ni par $0$ ni par $5$, et $7 \times 13 = 91$, $7 \times 14 = 98$. Aucun diviseur : $97$ est premier.

**Étape 2 — Tester $111$.**
La somme des chiffres de $111$ est $1 + 1 + 1 = 3$, donc $111 = 3 \times 37$ : $111$ n'est pas premier.

**Étape 3 — Tester $113$.**
$\sqrt{113} \approx 10{,}6$ : on teste $2, 3, 5, 7$. $113$ est impair, $1 + 1 + 3 = 5$ non divisible par $3$, ne finit pas par $5$, et $7 \times 16 = 112$, $7 \times 17 = 119$. Aucun diviseur : $113$ est premier. Les nombres premiers sont donc $97$ et $113$.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $97$ » et D : « $113$ ».`,
    r`**Étape 1 — Utiliser la factorisation donnée.**
On a $N = 30031 = 59 \times 509$, où $59$ et $509$ sont premiers. Les diviseurs premiers de $N$ sont donc exactement $59$ et $509$.

**Étape 2 — Comparer à $13$.**
On a $59 > 13$ et $509 > 13$ : les deux diviseurs premiers de $N$ sont strictement supérieurs à $13$. Le plus petit d'entre eux est $59$.

**Étape 3 — Interpréter avec la preuve d'Euclide.**
Si l'on supposait que $2, 3, 5, 7, 11, 13$ étaient les seuls nombres premiers, alors $N$ devrait avoir un diviseur premier parmi eux. Or $N$ divisé par chacun de ces six nombres donne pour reste $1$. Les diviseurs premiers $59$ et $509$ sont donc de nouveaux nombres premiers, ce qui contredit l'hypothèse.

> **Conclusion.** Le plus petit nombre premier strictement supérieur à $13$ qui divise $N$ est $\boxed{59}$.`,
    r`**Étape 1 — Étudier $211$.**
$\sqrt{211} \approx 14{,}5$. On teste les nombres premiers $2, 3, 5, 7, 11, 13$ : $211$ est impair, $2 + 1 + 1 = 4$, ne finit pas par $5$, $7 \times 30 = 210$, $11 \times 19 = 209$, $13 \times 16 = 208$. Aucun ne divise $211$ : $211$ est premier.

**Étape 2 — Étudier $221$ et $231$.**
$221 = 13 \times 17$ : $221$ n'est pas premier. $231$ est divisible par $3$ ($2 + 3 + 1 = 6$) et $231 = 3 \times 77 = 3 \times 7 \times 11$ : $231$ n'est pas premier.

**Étape 3 — Étudier $223$.**
$\sqrt{223} \approx 14{,}9$. On teste $2, 3, 5, 7, 11, 13$ : $223$ est impair, $2 + 2 + 3 = 7$, ne finit pas par $5$, $7 \times 31 = 217$, $11 \times 20 = 220$, $13 \times 17 = 221$. Aucun ne divise $223$ : $223$ est premier. Les nombres premiers sont donc $211$ et $223$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $211$ » et C : « $223$ ».`,
    r`**Étape 1 — Analyser la proposition A.**
La démonstration par l'absurde part de l'hypothèse : « il n'existe qu'un nombre fini de nombres premiers ». On peut alors les nommer $p_1, p_2, \ldots, p_k$ et considérer le produit de tous ces nombres augmenté de $1$, soit $N = p_1 \cdots p_k + 1$. A est la rédaction correcte.

**Étape 2 — Éliminer B et C.**
B suppose qu'il existe une infinité de nombres premiers : c'est la conclusion que l'on veut démontrer, on ne peut pas la supposer. C pose $N = p_1 \cdots p_k - 1$ : alors la division de $N$ par $p_i$ aurait pour reste $p_i - 1$ et non $1$, donc on ne pourrait plus affirmer que $p_i$ ne divise pas $N$. L'argument d'Euclide ne fonctionne plus.

**Étape 3 — Éliminer D.**
D ne formule aucune hypothèse sur les nombres premiers et affirme gratuitement que $N$ est premier, ce qui est faux en général ($30031 = 59 \times 509$). Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Supposons qu'il n'existe qu'un nombre fini de nombres premiers $p_1, \ldots, p_k$, et posons $N = p_1 \cdots p_k + 1$. »`,
    r`**Étape 1 — Tester les petits diviseurs premiers.**
Le nombre $721$ est impair, donc pas divisible par $2$. La somme de ses chiffres est $7 + 2 + 1 = 10$, donc $721$ n'est pas divisible par $3$. Il ne se termine ni par $0$ ni par $5$, donc il n'est pas divisible par $5$.

**Étape 2 — Tester $7$.**
On effectue la division : $7 \times 100 = 700$, il reste $21$, et $7 \times 3 = 21$. Ainsi
$$721 = 7 \times 103.$$
Donc $7$ divise $721$.

**Étape 3 — Conclure et remarquer.**
Comme $7$ est le plus petit nombre premier et qu'il divise $721$, le plus petit diviseur premier de $721$ est $7$. On observe que $7 > 6$ : c'est le phénomène général derrière $n! + 1$, car aucun entier de $2$ à $6$ ne divise $6! + 1$ (le reste est $1$).

> **Conclusion.** Le plus petit diviseur premier de $721$ est $\boxed{7}$.`,
    r`**Étape 1 — Calculer $E_6$.**
Le sixième nombre premier est $13$, donc
$$E_6 = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30030 + 1 = 30031.$$

**Étape 2 — Montrer que $E_6$ n'est pas premier.**
On a $30031 = 59 \times 509$, avec $59$ et $509$ premiers. Donc $E_6 = 30031$ n'est pas premier.

**Étape 3 — Conclure sur le plus petit $k$.**
Les valeurs $E_1 = 3$, $E_2 = 7$, $E_3 = 31$, $E_4 = 211$ et $E_5 = 2311$ sont premières (données de l'énoncé), tandis que $E_6$ ne l'est pas. Le plus petit entier $k$ tel que $E_k$ ne soit pas premier est donc $k = 6$.

> **Conclusion.** Le plus petit entier $k$ tel que $E_k$ ne soit pas premier est $\boxed{6}$.`,
    r`**Étape 1 — Calculer $N$ pour $p_1 = 3$ et $p_2 = 7$.**
On a
$$N = 4 \times 3 \times 7 - 1 = 4 \times 21 - 1 = 84 - 1 = 83.$$

**Étape 2 — Comprendre le rôle de $N$ dans la démonstration.**
Comme dans la preuve d'Euclide, $N$ n'est divisible par aucun des $p_i$ : en effet $N = p_i \times (4A) - 1$, donc la division de $N$ par $p_i$ donne pour reste $p_i - 1 \neq 0$. Tout diviseur premier $q$ de $N$ est donc un nouveau nombre premier. De plus $N \equiv -1 \equiv 3 \pmod{4}$. Si tous les diviseurs premiers de $N$ étaient congrus à $1$ modulo $4$, leur produit $N$ serait congru à $1$ modulo $4$, ce qui est faux. L'un des diviseurs premiers $q$ de $N$ vérifie donc $q \equiv 3 \pmod{4}$ : c'est un nouveau nombre premier de la forme $4k+3$, d'où la contradiction.

**Étape 3 — Vérifier le cas particulier.**
Ici $N = 83$ est lui-même premier et $83 = 4 \times 20 + 3$, donc $83$ est bien un nombre premier de la forme $4k+3$ supérieur à $7$.

> **Conclusion.** On a $N = \boxed{83}$.`,
    r`**Étape 1 — Vérifier le cas $p = 3$.**
Pour $p = 3$ : $p = 3$, $p + 2 = 5$ et $p + 4 = 7$ sont tous les trois premiers. Le nombre $3$ convient.

**Étape 2 — Éliminer $p = 2$ et $p > 3$ avec $p \equiv 1 \pmod{3}$.**
Pour $p = 2$ : $p + 2 = 4$ n'est pas premier. Soit maintenant $p > 3$ un nombre premier. Alors $p$ n'est pas divisible par $3$. Si $p \equiv 1 \pmod{3}$, alors $p + 2 \equiv 1 + 2 = 3 \equiv 0 \pmod{3}$ : $p + 2$ est divisible par $3$. Comme $p + 2 > 3$, $p + 2$ n'est pas premier.

**Étape 3 — Traiter le cas $p \equiv 2 \pmod{3}$.**
Si $p \equiv 2 \pmod{3}$, alors $p + 4 \equiv 2 + 4 = 6 \equiv 0 \pmod{3}$. Donc $p + 4$ est divisible par $3$ et, comme $p + 4 > 3$, il n'est pas premier. Aucun nombre premier $p > 3$ ne convient : le seul est $p = 3$.

> **Conclusion.** Il existe exactement $\boxed{1}$ nombre premier $p$ tel que $p$, $p+2$ et $p+4$ soient tous premiers.`,
    r`**Étape 1 — Calculer $a_5$.**
Par définition, $a_5 = a_1 a_2 a_3 a_4 + 1$, avec $a_1 = 2$, $a_2 = 3$, $a_3 = 7$ et $a_4 = 43$. Donc
$$a_5 = 2 \times 3 \times 7 \times 43 + 1 = 2 \times 3 \times 301 + 1 = 1806 + 1 = 1807.$$

**Étape 2 — Chercher le plus petit diviseur premier de $1807$.**
$1807$ est impair ; la somme de ses chiffres vaut $16$, donc il n'est pas divisible par $3$ ; il ne se termine pas par $0$ ou $5$. Testons $7$ : $7 \times 258 = 1806$, reste $1$. Testons $11$ : $11 \times 164 = 1804$, reste $3$. Testons $13$ : $13 \times 139 = 13 \times 140 - 13 = 1820 - 13 = 1807$. Donc $13$ divise $1807$.

**Étape 3 — Vérifier et interpréter.**
On a $1807 = 13 \times 139$, et $13$ est premier : c'est le plus petit diviseur premier de $a_5$. Plus généralement, $a_{n+1} = a_1 \cdots a_n + 1$ n'est divisible par aucun des $a_i$ : chaque terme apporte donc un diviseur premier nouveau, ce qui redémontre qu'il existe une infinité de nombres premiers.

> **Conclusion.** Le plus petit diviseur premier de $a_5 = 1807$ est $\boxed{13}$.`,
    r`**Étape 1 — Justifier A.**
Supposons que $p_1, \ldots, p_k$ soient les seuls nombres premiers. Tout diviseur premier de $N = p_1 \cdots p_k + 1$ devrait être l'un des $p_i$. Or $N = p_i A + 1$ pour un certain entier $A$, donc $N$ divisé par $p_i$ donne le reste $1$ : aucun $p_i$ ne divise $N$. Ainsi $N$ ne serait divisible par aucun nombre premier. Or $N > 1$ possède toujours un diviseur premier : c'est la contradiction. A est vraie (c'est précisément le raisonnement par l'absurde).

**Étape 2 — Justifier B.**
Si $a \equiv 1 \pmod{4}$ et $b \equiv 1 \pmod{4}$, alors $ab \equiv 1 \times 1 = 1 \pmod{4}$. Par récurrence sur le nombre de facteurs, un produit de nombres premiers tous congrus à $1$ modulo $4$ est congru à $1$ modulo $4$. B est vraie.

**Étape 3 — Étudier C et D.**
On a $30031 = 59 \times 509$ : $30031$ n'est donc pas premier, C est fausse, et il est bien divisible par $59$, D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $p_1, \ldots, p_k$ étaient les seuls nombres premiers, alors $N = p_1 \cdots p_k + 1$ ne serait divisible par aucun nombre premier. », B : « Le produit de nombres premiers tous congrus à $1$ modulo $4$ est congru à $1$ modulo $4$. » et D : « Le nombre $30031$ est divisible par $59$. »`,
    r`**Étape 1 — Rappeler la structure de la démonstration.**
La démonstration d'Euclide est une démonstration par l'absurde. On suppose qu'il n'existe qu'un nombre fini de nombres premiers, notés $p_1, \ldots, p_k$, on pose $N = p_1 \cdots p_k + 1$, puis on montre que $N$ possède un diviseur premier $q$ qui ne peut être aucun des $p_i$. Cela contredit l'hypothèse que la liste $p_1, \ldots, p_k$ contenait tous les nombres premiers.

**Étape 2 — Ce que la démonstration ne fait pas.**
Elle ne construit pas la liste de tous les nombres premiers et ne permet pas de les énumérer : elle montre seulement qu'aucune liste finie ne peut être complète. Le nombre $N$ n'est d'ailleurs pas toujours premier ($30031 = 59 \times 509$), et le diviseur premier $q$ n'est pas explicitement connu à l'avance.

**Étape 3 — Conclure.**
L'affirmation « la démonstration fournit une liste explicite contenant tous les nombres premiers » est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
  ],
  "2nde-logique-p8-s4": [
    r`**Étape 1 — Énoncer la méthode de la double inclusion.**
Pour prouver que deux ensembles $A$ et $B$ sont égaux, on prouve les deux inclusions : $A \subset B$ (tout élément de $A$ appartient à $B$) et $B \subset A$ (tout élément de $B$ appartient à $A$). C'est la proposition C.

**Étape 2 — Éliminer les autres méthodes.**
A : un diagramme de Venn aide à conjecturer, mais il ne représente qu'un cas de figure et ne remplace pas une démonstration valable pour des ensembles quelconques. B : montrer seulement $A \subset B$ ne prouve pas l'égalité (par exemple $\{1\} \subset \{1,2\}$ sans égalité). D : deux ensembles finis peuvent avoir le même nombre d'éléments sans être égaux, par exemple $\{1,2\}$ et $\{3,4\}$.

> **Conclusion.** La bonne réponse est la proposition C : « Montrer que $A \subset B$ et que $B \subset A$. »`,
    r`**Étape 1 — Rappeler la définition de l'égalité de deux ensembles.**
Deux ensembles $A$ et $B$ sont égaux si et seulement si tout élément de l'un appartient à l'autre et réciproquement, c'est-à-dire $A \subset B$ et $B \subset A$.

**Étape 2 — Nommer la méthode.**
Pour démontrer $A = B$, on démontre donc successivement les deux inclusions $A \subset B$ puis $B \subset A$ : on parle de démonstration par double inclusion.

**Étape 3 — Répondre.**
Le mot qui complète « la double ... » est « inclusion ».

> **Conclusion.** La réponse est « inclusion ».`,
    r`**Étape 1 — Calculer $A \cap B$.**
Les éléments communs à $A = \{1,2,3,4\}$ et $B = \{2,3,5\}$ sont $2$ et $3$, donc $A \cap B = \{2,3\}$.

**Étape 2 — Calculer $A \cap C$.**
Les éléments communs à $A$ et $C = \{3,4,6\}$ sont $3$ et $4$, donc $A \cap C = \{3,4\}$.

**Étape 3 — Réunir et compter.**
$$(A \cap B) \cup (A \cap C) = \{2,3\} \cup \{3,4\} = \{2,3,4\},$$
qui contient $3$ éléments. Vérification par l'autre membre : $B \cup C = \{2,3,4,5,6\}$, donc $A \cap (B \cup C) = \{2,3,4\}$ : on retrouve bien $3$ éléments, ce qui illustre l'égalité $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.

> **Conclusion.** L'ensemble $(A \cap B) \cup (A \cap C)$ possède $\boxed{3}$ éléments.`,
    r`**Étape 1 — Traduire l'intersection.**
$x \in A \cap (B \cup C)$ signifie que $x$ appartient à la fois à $A$ et à $B \cup C$ :
$$x \in A \quad\text{et}\quad x \in B \cup C.$$

**Étape 2 — Traduire la réunion.**
$x \in B \cup C$ signifie que $x \in B$ ou $x \in C$. En remplaçant :
$$x \in A \quad\text{et}\quad (x \in B \text{ ou } x \in C).$$

**Étape 3 — Éliminer les autres propositions.**
A échange le rôle de « et » et de « ou ». C est la traduction de $(A \cap B) \cup C$, où $x$ pourrait appartenir à $C$ sans appartenir à $A$. D impose $x \in B$ et $x \in C$ simultanément, ce qui est plus fort que $x \in B$ ou $x \in C$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x \in A$ et ($x \in B$ ou $x \in C$) »`,
    r`**Étape 1 — Justifier A et B.**
A : si $x \in A \cap B$, alors $x \in A$ et $x \in B$, donc en particulier $x \in A$. Ainsi $A \cap B \subset A$ : vraie.
B : si $x \in A$, alors l'affirmation « $x \in A$ ou $x \in B$ » est vraie, donc $x \in A \cup B$. Ainsi $A \subset A \cup B$ : vraie.

**Étape 2 — Réfuter C par un contre-exemple.**
Prenons $A = \{1\}$, $B = \varnothing$ et $C = \{2\}$. D'une part $B \cup C = \{2\}$, donc $A \cap (B \cup C) = \varnothing$. D'autre part $(A \cap B) \cup C = \varnothing \cup \{2\} = \{2\}$. Les deux ensembles diffèrent : C est fausse.

**Étape 3 — Justifier D.**
Pour tout élément $x$ :
$$x \in A \cup (B \cap C) \iff x \in A \text{ ou } (x \in B \text{ et } x \in C) \iff (x \in A \text{ ou } x \in B) \text{ et } (x \in A \text{ ou } x \in C),$$
ce qui équivaut à $x \in (A \cup B) \cap (A \cup C)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $A \cap B \subset A$ », B : « $A \subset A \cup B$ » et D : « $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ »`,
    r`**Étape 1 — Compter les élèves qui étudient au moins une langue.**
Notons $L$ l'ensemble des latinistes et $G$ celui des hellénistes. Ceux qui étudient les deux langues sont comptés deux fois dans $|L| + |G|$, donc
$$\lvert L \cup G \rvert = \lvert L \rvert + \lvert G \rvert - \lvert L \cap G \rvert = 70 + 50 - 30 = 90.$$
On peut aussi détailler : $40$ élèves font seulement du latin, $20$ seulement du grec et $30$ les deux, soit $40 + 20 + 30 = 90$.

**Étape 2 — Passer au complémentaire.**
Les élèves qui n'étudient ni l'un ni l'autre sont ceux qui ne sont pas dans $L \cup G$ :
$$120 - 90 = 30.$$

**Étape 3 — Vérification.**
$40$ (latin seul) $+ 20$ (grec seul) $+ 30$ (les deux) $+ 30$ (aucune) $= 120$. Le compte est correct.

> **Conclusion.** $\boxed{30}$ élèves n'étudient ni le latin ni le grec.`,
    r`**Étape 1 — Traduire les opérations ensemblistes en logique.**
Pour un élément $x$, l'appartenance à $A \cap (B \cup C)$ se traduit par « $x \in A$ et ($x \in B$ ou $x \in C$) ». Celle à $(A \cap B) \cup (A \cap C)$ se traduit par « ($x \in A$ et $x \in B$) ou ($x \in A$ et $x \in C$) ».

**Étape 2 — Reconnaître la propriété logique.**
Le passage de l'une à l'autre est exactement la propriété : « $P$ et ($Q$ ou $R$) » équivaut à « ($P$ et $Q$) ou ($P$ et $R$) ». C'est la distributivité de « et » sur « ou », analogue à la distributivité de la multiplication sur l'addition : $a(b+c) = ab + ac$.

**Étape 3 — Répondre.**
Le mot demandé est donc « distributivité ».

> **Conclusion.** La réponse est « distributivité ».`,
    r`**Étape 1 — Développer l'appartenance à la réunion.**
$x \in (A \cap B) \cup (A \cap C)$ signifie que $x$ appartient à l'un au moins des deux ensembles :
$$(x \in A \text{ et } x \in B) \quad\text{ou}\quad (x \in A \text{ et } x \in C).$$

**Étape 2 — Factoriser par $x \in A$.**
Dans les deux cas, $x \in A$. De plus, soit $x \in B$, soit $x \in C$, donc $x \in B \cup C$. Ainsi, dans tous les cas,
$$x \in A \quad\text{et}\quad x \in B \cup C.$$

**Étape 3 — Éliminer les autres propositions.**
A est fausse : elle impose $x \in C$ et affaiblit la condition sur $A$. B est fausse : $x$ n'est pas nécessairement dans $C$ (par exemple $x \in A \cap B$ avec $x \notin C$). D est fausse : elle impose $x \in B \cap C$, ce qui n'est pas nécessaire. Seule C traduit ce qu'on vient d'établir.

> **Conclusion.** La bonne réponse est la proposition C : « $x \in A$ et $x \in B \cup C$ »`,
    r`**Étape 1 — Reconnaître la proposition A.**
L'égalité $(A \cap B) \cup (A \cap C) = A \cap (B \cup C)$ est exactement la distributivité de $\cap$ sur $\cup$, démontrée dans le cours par double inclusion. A est égale à l'ensemble proposé.

**Étape 2 — Réfuter B et C par des contre-exemples.**
Pour B : $(A \cup B) \cap (A \cup C) = A \cup (B \cap C)$. Avec $A = \{1\}$ et $B = C = \varnothing$, on a $A \cap (B \cup C) = \varnothing$ alors que $(A \cup B) \cap (A \cup C) = \{1\}$. B n'est pas égale en général.
Pour C : avec $A = \{1\}$, $B = \varnothing$ et $C = \{2\}$, on a $A \cap (B \cup C) = \varnothing$ et $(A \cap B) \cup C = \{2\}$. C n'est pas égale en général.

**Étape 3 — Justifier D.**
La réunion est commutative : $B \cup C = C \cup B$. Donc $A \cap (B \cup C) = A \cap (C \cup B)$ pour tous ensembles $A$, $B$, $C$. D convient. Les réponses sont A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(A \cap B) \cup (A \cap C)$ » et D : « $A \cap (C \cup B)$ »`,
    r`**Étape 1 — Montrer que $A \subset B$ entraîne $A \cap B = A$.**
Supposons $A \subset B$. On a toujours $A \cap B \subset A$. Réciproquement, soit $x \in A$ : comme $A \subset B$, on a aussi $x \in B$, donc $x \in A \cap B$. Ainsi $A \subset A \cap B$, d'où $A \cap B = A$.

**Étape 2 — Montrer la réciproque.**
Supposons $A \cap B = A$. Soit $x \in A$. Alors $x \in A \cap B$, donc $x \in B$. Ainsi $A \subset B$. Les deux propriétés sont donc équivalentes : A est la bonne réponse.

**Étape 3 — Éliminer les autres propositions.**
B : $A \cup B = A$ équivaut à $B \subset A$ (mauvais sens). C : $A \cap B = B$ équivaut aussi à $B \subset A$. D : $A \cup B = \varnothing$ n'est vraie que si $A = B = \varnothing$. Avec $A = \{1\}$ et $B = \{1,2\}$, on a bien $A \subset B$ mais aucune des égalités B, C, D n'est vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « $A \cap B = A$ »`,
    r`**Étape 1 — Traduire l'inclusion en langage courant.**
Dire que $A \subset B$ signifie : tout élément de $A$ est aussi un élément de $B$. Autrement dit, pour tout $x$, si $x$ appartient à $A$, alors $x$ appartient à $B$.

**Étape 2 — Écrire la formule quantifiée.**
$$\forall x,\ x \in A \Rightarrow x \in B.$$
C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est la réciproque $B \subset A$ : elle est fausse en général (avec $A = \{1\}$, $B = \{1,2\}$, tout $x \in B$ n'est pas dans $A$). C affirme seulement qu'il existe un élément commun aux deux ensembles, ce qui est beaucoup plus faible. D affirme que tout élément appartient aux deux ensembles à la fois, ce qui n'a pas de sens pour des ensembles quelconques.

> **Conclusion.** La bonne réponse est la proposition B : « $\forall x,\ x \in A \Rightarrow x \in B$ »`,
    r`**Étape 1 — Écrire la formule de comptage pour trois ensembles.**
Pour trois ensembles finis $F$, $B$, $N$, le nombre d'éléments de leur réunion est
$$\lvert F \cup B \cup N \rvert = \lvert F \rvert + \lvert B \rvert + \lvert N \rvert - \lvert F \cap B \rvert - \lvert B \cap N \rvert - \lvert F \cap N \rvert + \lvert F \cap B \cap N \rvert.$$
En effet, en additionnant $\lvert F \rvert + \lvert B \rvert + \lvert N \rvert$, un élément appartenant à exactement deux ensembles est compté deux fois ; on le retire une fois. Un élément appartenant aux trois est compté trois fois puis retiré trois fois : il faut le rajouter une fois.

**Étape 2 — Traduire l'énoncé.**
Comme chaque élève pratique au moins un sport, $\lvert F \cup B \cup N \rvert = 32$. Notons $t$ le nombre d'élèves pratiquant les trois sports. Alors
$$32 = 18 + 15 + 12 - 7 - 5 - 6 + t = 45 - 18 + t = 27 + t.$$
Donc $t = 32 - 27 = 5$.

**Étape 3 — Vérification par le détail des sept zones.**
Football seul : $18 - 7 - 6 + 5 = 10$ ; basket seul : $15 - 7 - 5 + 5 = 8$ ; natation seule : $12 - 5 - 6 + 5 = 6$ ; football et basket seuls : $7 - 5 = 2$ ; basket et natation seuls : $5 - 5 = 0$ ; football et natation seuls : $6 - 5 = 1$ ; les trois : $5$. Total : $10 + 8 + 6 + 2 + 0 + 1 + 5 = 32$, ce qui confirme le résultat.

> **Conclusion.** $\boxed{5}$ élèves pratiquent les trois sports.`,
    r`**Étape 1 — Écrire $A \subset B$ avec des quantificateurs.**
$$A \subset B \iff \forall x,\ (x \in A \Rightarrow x \in B).$$

**Étape 2 — Nier la formule.**
La négation de « pour tout $x$, $P(x)$ » est « il existe $x$ tel que non $P(x)$ ». La négation de l'implication $P \Rightarrow Q$ est « $P$ et non $Q$ ». Ici $P$ est « $x \in A$ » et $Q$ est « $x \in B$ », donc la négation de $x \in A \Rightarrow x \in B$ est « $x \in A$ et $x \notin B$ ». Ainsi :
$$\text{non}(A \subset B) \iff \exists x,\ x \in A \text{ et } x \notin B.$$

**Étape 3 — Éliminer les autres propositions.**
A et B affirment quelque chose pour tous les éléments de $A$, c'est beaucoup trop fort. C échange le rôle de $A$ et de $B$ (c'est la négation de $B \subset A$). Seule D exprime qu'il existe un élément de $A$ qui n'est pas dans $B$.

> **Conclusion.** La bonne réponse est la proposition D : « $\exists x,\ x \in A \text{ et } x \notin B$ »`,
    r`**Étape 1 — Justifier A par les lois de De Morgan.**
Pour tout $x \in E$ :
$$x \in \overline{A \cap B} \iff x \notin A \cap B \iff \text{non}(x \in A \text{ et } x \in B) \iff x \notin A \text{ ou } x \notin B \iff x \in \overline{A} \cup \overline{B}.$$
A est vraie.

**Étape 2 — Réfuter B et D par un contre-exemple.**
Prenons $E = \{1,2\}$, $A = \{1\}$ et $B = \{2\}$. Alors $A \cup B = E$, donc $\overline{A \cup B} = \varnothing$, tandis que $\overline{A} = \{2\}$ et $\overline{B} = \{1\}$, donc $\overline{A} \cup \overline{B} = E = \{1,2\}$. B est fausse. De plus $A \cap B = \varnothing$, donc $\overline{A \cap B} = E$, alors que $\overline{A} \cap \overline{B} = \varnothing$ : D est fausse.

**Étape 3 — Justifier C.**
Pour tout $x \in E$ :
$$x \in A \setminus B \iff x \in A \text{ et } x \notin B \iff x \in A \text{ et } x \in \overline{B} \iff x \in A \cap \overline{B}.$$
Les deux ensembles ont les mêmes éléments, donc $A \setminus B = A \cap \overline{B}$. C est vraie. Les réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\overline{A \cap B} = \overline{A} \cup \overline{B}$ » et C : « $A \setminus B = A \cap \overline{B}$ »`,
    r`**Étape 1 — Compter les multiples de $3$ et de $5$.**
Soit $A$ l'ensemble des multiples de $3$ compris entre $1$ et $100$ : $3, 6, 9, \ldots, 99$, soit $\lvert A \rvert = \lfloor 100/3 \rfloor = 33$ éléments. Soit $B$ l'ensemble des multiples de $5$ : $5, 10, \ldots, 100$, soit $\lvert B \rvert = \lfloor 100/5 \rfloor = 20$ éléments.

**Étape 2 — Compter ceux qui sont multiples des deux.**
Un nombre est multiple de $3$ et de $5$ si et seulement s'il est multiple de $15$ (car $3$ et $5$ sont premiers entre eux). Entre $1$ et $100$ : $15, 30, 45, 60, 75, 90$, soit $\lfloor 100/15 \rfloor = 6$ éléments. Donc $\lvert A \cap B \rvert = 6$.

**Étape 3 — Appliquer la formule de la réunion.**
Les multiples de $3$ ou de $5$ sont les éléments de $A \cup B$. En additionnant $\lvert A \rvert + \lvert B \rvert$, les $6$ multiples de $15$ sont comptés deux fois :
$$\lvert A \cup B \rvert = \lvert A \rvert + \lvert B \rvert - \lvert A \cap B \rvert = 33 + 20 - 6 = 47.$$

> **Conclusion.** $\boxed{47}$ entiers de $1$ à $100$ sont multiples de $3$ ou de $5$.`,
    r`**Étape 1 — Écrire la formule de comptage pour trois ensembles.**
Notons $A$, $E$, $L$ les ensembles d'élèves étudiant respectivement l'anglais, l'espagnol et l'allemand. Pour trois ensembles finis :
$$\lvert A \cup E \cup L \rvert = \lvert A \rvert + \lvert E \rvert + \lvert L \rvert - \lvert A \cap E \rvert - \lvert A \cap L \rvert - \lvert E \cap L \rvert + \lvert A \cap E \cap L \rvert.$$
Les élèves comptés dans les trois ensembles ont été comptés $3$ fois puis retirés $3$ fois : il faut donc les rajouter une fois.

**Étape 2 — Remplacer par les données.**
Chaque élève étudie au moins une langue, donc $\lvert A \cup E \cup L \rvert = 36$. En notant $t = \lvert A \cap E \cap L \rvert$ :
$$36 = 22 + 18 + 15 - 10 - 8 - 6 + t = 55 - 24 + t = 31 + t,$$
d'où $t = 36 - 31 = 5$.

**Étape 3 — Vérifier par le détail des sept zones.**
Anglais seul : $22 - 10 - 8 + 5 = 9$ ; espagnol seul : $18 - 10 - 6 + 5 = 7$ ; allemand seul : $15 - 8 - 6 + 5 = 6$ ; anglais et espagnol seuls : $10 - 5 = 5$ ; anglais et allemand seuls : $8 - 5 = 3$ ; espagnol et allemand seuls : $6 - 5 = 1$ ; les trois langues : $5$. Total : $9 + 7 + 6 + 5 + 3 + 1 + 5 = 36$, ce qui confirme le résultat.

> **Conclusion.** $\boxed{5}$ élèves étudient les trois langues.`,
    r`**Étape 1 — Expliquer le rôle d'un diagramme de Venn.**
Un diagramme de Venn permet de visualiser des ensembles et leurs intersections sur un exemple précis. Il aide à conjecturer une égalité, mais il ne représente qu'une configuration particulière : il ne prouve rien pour des ensembles quelconques.

**Étape 2 — Rappeler ce qu'exige une démonstration.**
Pour prouver $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$, on prend un élément $x$ quelconque et on raisonne par équivalences logiques : $x \in A \cap (B \cup C)$ équivaut à « $x \in A$ et ($x \in B$ ou $x \in C$) », qui équivaut à « ($x \in A$ et $x \in B$) ou ($x \in A$ et $x \in C$) », c'est-à-dire à $x \in (A \cap B) \cup (A \cap C)$. Cela vaut pour tout ensemble $A$, $B$, $C$ et tout élément $x$.

**Étape 3 — Éliminer les autres propositions.**
A et D sont fausses : un dessin, même soigné ou à l'échelle, reste un cas particulier. C est fausse : l'égalité est vraie pour tous ensembles, comme le montre le raisonnement précédent. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est incorrecte : un diagramme de Venn n'est qu'un cas de figure ; il aide à conjecturer, mais la preuve exige un raisonnement logique valable pour tous les ensembles. »`,
    r`**Étape 1 — Justifier A et B.**
A est la distributivité de $\cap$ sur $\cup$, démontrée dans le cours par double inclusion. B est la propriété duale, distributivité de $\cup$ sur $\cap$ : pour tout $x$,
$$x \in A \cup (B \cap C) \iff x \in A \text{ ou } (x \in B \text{ et } x \in C) \iff (x \in A \text{ ou } x \in B) \text{ et } (x \in A \text{ ou } x \in C),$$
ce qui équivaut à $x \in (A \cup B) \cap (A \cup C)$. A et B sont vraies.

**Étape 2 — Justifier C.**
L'intersection est associative : $x \in A \cap (B \cap C)$ signifie que $x$ appartient à $A$, à $B$ et à $C$, ce qui équivaut à $x \in (A \cap B) \cap C$. C est vraie.

**Étape 3 — Réfuter D.**
Prenons $A = \{1\}$, $B = \{2\}$ et $C = \varnothing$. Alors $A \cup (B \cap C) = \{1\} \cup \varnothing = \{1\}$, tandis que $(A \cup B) \cap C = \{1,2\} \cap \varnothing = \varnothing$. Les deux ensembles diffèrent : D est fausse. Les réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ », B : « $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ » et C : « $A \cap (B \cap C) = (A \cap B) \cap C$ »`,
    r`**Étape 1 — Écrire l'implication et sa contraposée.**
L'implication est « si $x \in A$, alors $x \in B$ ». Sa contraposée est « si non($x \in B$), alors non($x \in A$) », c'est-à-dire :
$$\text{si } x \notin B, \text{ alors } x \notin A.$$
Une implication et sa contraposée ont toujours la même valeur de vérité.

**Étape 2 — Vérifier sur un exemple.**
Prenons $A = \{1,2\}$ et $B = \{1,2,3\}$, de sorte que $A \subset B$. Pour $x = 4$ : $x \notin B$ et $x \notin A$. Pour $x = 3$ : $x \notin A$ mais $x \in B$, ce qui ne contredit pas la contraposée, car celle-ci ne dit rien lorsque $x \in B$.

**Étape 3 — Conclure.**
Le membre de droite de la contraposée est donc « $x$ n'appartient pas à $A$ ».

> **Conclusion.** La réponse est « n'appartient pas ».`,
    r`**Étape 1 — Se ramener au complémentaire.**
On veut compter les entiers de $1$ à $200$ qui ne sont divisibles par aucun des nombres premiers $2$, $3$, $5$. Notons $A$, $B$, $C$ les ensembles des multiples respectifs de $2$, $3$ et $5$ dans $\{1, \ldots, 200\}$, et comptons d'abord $\lvert A \cup B \cup C \rvert$.

**Étape 2 — Compter par inclusion-exclusion.**
Multiples de $2$ : $\lfloor 200/2 \rfloor = 100$. De $3$ : $\lfloor 200/3 \rfloor = 66$. De $5$ : $\lfloor 200/5 \rfloor = 40$.
Multiples de $6$ (donc de $2$ et $3$) : $\lfloor 200/6 \rfloor = 33$. De $10$ : $\lfloor 200/10 \rfloor = 20$. De $15$ : $\lfloor 200/15 \rfloor = 13$. De $30$ : $\lfloor 200/30 \rfloor = 6$. Ainsi
$$\lvert A \cup B \cup C \rvert = 100 + 66 + 40 - 33 - 20 - 13 + 6 = 206 - 66 + 6 = 146.$$

**Étape 3 — Passer au complémentaire.**
Les entiers cherchés sont ceux qui ne sont dans aucun des trois ensembles :
$$200 - 146 = 54.$$

**Étape 4 — Vérification par blocs de $30$.**
Parmi $30$ entiers consécutifs, ceux qui ne sont divisibles ni par $2$, ni par $3$, ni par $5$ correspondent aux restes $1, 7, 11, 13, 17, 19, 23, 29$ modulo $30$, soit $8$ entiers. Or $200 = 6 \times 30 + 20$ : dans les six premiers blocs, il y en a $6 \times 8 = 48$ ; dans le reste de $181$ à $200$, il y en a $6$ ($181, 187, 191, 193, 197, 199$). Total : $48 + 6 = 54$. Le résultat est confirmé.

> **Conclusion.** $\boxed{54}$ entiers de $1$ à $200$ ne sont multiples ni de $2$, ni de $3$, ni de $5$.`,
  ],
  "2nde-logique-p9-s0": [
    r`**Étape 1 — Identifier la formule du cours.**
Un ensemble à $n$ éléments possède $2^n$ parties (ses sous-ensembles), et non $n$ ni $n^2$.

**Étape 2 — Appliquer avec $n=5$.**
$$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32.$$

**Étape 3 — Éliminer les distracteurs.**
$5$ est le nombre d'éléments ; $10$ compte les paires d'éléments ; $25 = 5^2$ applique une fausse formule.

> **Conclusion.** La bonne réponse est la proposition D : « $32$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=3$ éléments, le nombre de parties vaut
$$2^3 = 2 \times 2 \times 2 = 8.$$

**Étape 2 — Vérifier en listant les parties.**
Si $E=\{a\,;\,b\,;\,c\}$, les parties sont $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a\,;\,b\}$, $\{a\,;\,c\}$, $\{b\,;\,c\}$ et $E$. On en compte exactement $8$, ce qui confirme la formule $2^3=8$.

> **Conclusion.** Un ensemble à $3$ éléments possède $\boxed{8}$ parties.`,
    r`**Étape 1 — Relire la chaîne des ensembles de nombres.**
Le cours donne $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

**Étape 2 — Justifier l'inclusion.**
Tout entier naturel est un entier relatif : $0,1,2,\ldots$ sont bien des éléments de $\mathbb{Z}$. Donc $\mathbb{N} \subset \mathbb{Z}$.

**Étape 3 — Vérifier la définition.**
$\forall x,\ x \in \mathbb{N} \Rightarrow x \in \mathbb{Z}$ est vrai, ce qui est exactement la définition de $\mathbb{N} \subset \mathbb{Z}$.

> **Conclusion.** La réponse est « oui » : $\mathbb{N} \subset \mathbb{Z}$.`,
    r`**Étape 1 — Utiliser la chaîne de référence.**
On sait que $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

**Étape 2 — Valider les deux premières propositions.**
A : $\mathbb{N} \subset \mathbb{Z}$ est vrai. B : $\mathbb{Z} \subset \mathbb{D}$ est vrai, car tout entier a une écriture décimale, par exemple $3 = 3{,}0$.

**Étape 3 — Réfuter les deux autres.**
C : $\mathbb{Q} \subset \mathbb{D}$ est faux, car $\frac{1}{3} \in \mathbb{Q}$ n'est pas décimal. D : $\mathbb{R} \subset \mathbb{Q}$ est faux, car $\sqrt{2} \in \mathbb{R}$ n'est pas rationnel.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{N} \subset \mathbb{Z}$ » et la proposition B : « $\mathbb{Z} \subset \mathbb{D}$ ».`,
    r`**Étape 1 — Examiner chaque assertion.**
A : $1$ est un élément de $E$, pas un ensemble : « $1 \subset E$ » n'a pas de sens. B : $4 \in \{1\,;\,4\}$ mais $4 \notin E$, donc $\{1\,;\,4\} \not\subset E$.

**Étape 2 — Reconnaître l'ensemble vide.**
C : $\varnothing \subset E$ est toujours vrai, car aucun élément de $\varnothing$ ne peut manquer à l'appel dans $E$.

**Étape 3 — Écarter la confusion élément/partie.**
D : $\{1\}$ est une partie de $E$, donc $\{1\} \subset E$ ; l'élément de $E$ est $1$, et on écrit $1 \in E$, non $\{1\} \in E$.

> **Conclusion.** La bonne réponse est la proposition C : « $\varnothing \subset E$ ».`,
    r`**Étape 1 — Traduire $A \subset B$.**
$A \subset B$ signifie que tout élément de $A$ appartient à $B$. Alors tout élément de $A \cup B$ appartient à $B$, et comme $B \subset A \cup B$, on a $A \cup B = B$.

**Étape 2 — Prouver la réciproque.**
Si $A \cup B = B$, alors $A \subset A \cup B = B$, donc $A \subset B$. L'équivalence B est donc vraie.

**Étape 3 — Réfuter les autres.**
A : $A \cup B = A$ équivaut à $B \subset A$. C : $A \cap B = B$ équivaut à $B \subset A$. D : $A \cap B = \varnothing$ signifie que $A$ et $B$ sont disjoints, pas que $A \subset B$.

> **Conclusion.** La bonne réponse est la proposition B : « $A \subset B \iff A \cup B = B$ ».`,
    r`**Étape 1 — Utiliser les caractérisations de l'inclusion.**
Le cours donne $A \subset B \iff A \cup B = B \iff A \cap B = A$.

**Étape 2 — Sélectionner les bonnes assertions.**
A : $A \cap B = A$ équivaut bien à $A \subset B$. B : $A \cup B = B$ équivaut aussi à $A \subset B$.

**Étape 3 — Réfuter les deux autres.**
C : $A \cap B = B$ équivaut à $B \subset A$, pas à $A \subset B$. D : $A \cup B = A$ équivaut à $B \subset A$. Contre-exemple pour C et D : $A=\{1\,;\,2\}$ et $B=\{1\}$ donnent $A \cap B = B$ et $A \cup B = A$, mais $A \not\subset B$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap B = A$ » et la proposition B : « $A \cup B = B$ ».`,
    r`**Étape 1 — Chercher un élément de $A$ hors de $B$.**
On a $A=\{1\,;\,2\}$ et $B=\{2\,;\,3\}$. L'élément $1$ appartient à $A$ mais $1 \notin B$.

**Étape 2 — Conclure par la définition.**
$A \subset B$ exigerait que tous les éléments de $A$ soient dans $B$ ; ce n'est pas le cas. Donc $A \not\subset B$.

**Étape 3 — Vérifier avec la caractérisation.**
$A \cup B = \{1\,;\,2\,;\,3\} \neq B$, ce qui confirme $A \not\subset B$.

> **Conclusion.** La réponse est « non » : $A \not\subset B$.`,
    r`**Étape 1 — Poser l'équation issue de la formule.**
Un ensemble de $n$ éléments a $2^n$ parties. On cherche donc $n$ tel que
$$2^n = 32.$$

**Étape 2 — Écrire $32$ comme puissance de $2$.**
On décompose : $32 = 2 \times 16 = 2 \times 2 \times 8 = 2^5$. Ainsi $2^n = 2^5$, ce qui donne $n = 5$.

**Étape 3 — Justifier l'unicité.**
La fonction $n \mapsto 2^n$ est strictement croissante sur les entiers : deux exposants différents donnent deux valeurs différentes. La solution $n=5$ est donc la seule. On vérifie que $2^5=32$.

> **Conclusion.** L'ensemble $E$ possède $\boxed{5}$ éléments.`,
    r`**Étape 1 — Vérifier l'inclusion.**
$A=\{1\,;\,2\,;\,3\}$ et $B=\{1\,;\,2\,;\,3\,;\,4\}$. Chaque élément de $A$ figure dans $B$, donc $A \subset B$.

**Étape 2 — Comparer les deux ensembles.**
$4 \in B$ mais $4 \notin A$, donc $A \neq B$. Finalement $A \subset B$ et $A \neq B$.

**Étape 3 — Éliminer les distracteurs.**
B : $B \subset A$ est faux car $4 \in B \setminus A$. C : $A \not\subset B$ est faux (inclusion vérifiée). D : $A = B$ est faux (ensembles de cardinaux différents).

> **Conclusion.** La bonne réponse est la proposition A : « $A \subset B$ et $A \neq B$ ».`,
    r`**Étape 1 — Récrire l'hypothèse.**
On sait que $A \cup B = B$.

**Étape 2 — Utiliser la caractérisation du cours.**
Le formulaire affirme $A \subset B \iff A \cup B = B$. L'hypothèse est exactement le membre de droite, donc $A \subset B$.

**Étape 3 — Réfuter les autres propositions.**
$B \subset A$ n'est pas forcé : avec $A=\{1\}$ et $B=\{1\,;\,2\}$, $A \cup B = B$ mais $B \not\subset A$. $A = B$ n'est pas forcé (même exemple). $A \cap B = B$ équivaut à $B \subset A$, qui est faux dans cet exemple.

> **Conclusion.** La bonne réponse est la proposition C : « $A \subset B$ ».`,
    r`**Étape 1 — Décrire les parties contenant $a$.**
Une partie de $E$ contenant $a$ s'écrit $\{a\} \cup S$, où $S$ est une partie quelconque de $E \setminus \{a\}$.

**Étape 2 — Compter les choix de $S$.**
L'ensemble $E \setminus \{a\}$ possède $3$ éléments (puisque $E$ en a $4$), donc il admet $2^3$ parties :
$$2^3 = 8.$$

**Étape 3 — Vérifier.**
Chaque partie $S$ donne une partie distincte $\{a\} \cup S$ contenant $a$, et toute partie contenant $a$ s'obtient ainsi : il y en a bien $8$.

> **Conclusion.** Il y a $\boxed{8}$ parties de $E$ contenant $a$.`,
    r`**Étape 1 — Comparer $A$, $B$ et $C$.**
Dans un ensemble, l'ordre d'écriture et les répétitions n'ont pas d'importance. Ainsi $B=\{3\,;\,2\,;\,1\}=\{1\,;\,2\,;\,3\}=A$ et $C=\{1\,;\,2\,;\,2\,;\,3\}=\{1\,;\,2\,;\,3\}=A$.

**Étape 2 — Comparer avec $D$.**
$D=\{1\,;\,2\}$ ne contient pas $3$, alors que $A$ contient $3$ : donc $A \neq D$.

**Étape 3 — Tester $B \subset D$.**
$3 \in B$ mais $3 \notin D$, donc $B \not\subset D$. Les assertions A et B sont vraies, C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A = B$ » et la proposition B : « $A = C$ ».`,
    r`**Étape 1 — Calculer la réunion.**
$A \cup B$ réunit les éléments de $A$ et de $B$ :
$$A \cup B = \{1\,;\,2\} \cup \{2\,;\,3\,;\,4\} = \{1\,;\,2\,;\,3\,;\,4\}.$$

**Étape 2 — Comparer à $E$.**
On a bien $E=\{1\,;\,2\,;\,3\,;\,4\}$, donc $A \cup B = E$.

**Étape 3 — Vérifier avec les cardinaux.**
$A$ et $B$ ont pour réunion les quatre éléments distincts $1,2,3,4$ : la réunion contient tous les éléments de $E$ et n'en contient aucun autre.

> **Conclusion.** La réponse est « oui » : $A \cup B = E$.`,
    r`**Étape 1 — Caractériser les parties contenant $a$.**
Une partie de $E$ contenant $a$ s'écrit $\{a\} \cup S$, où $S \subset E \setminus \{a\}$.

**Étape 2 — Compter les parties de $E \setminus \{a\}$.**
Comme $E$ a $n$ éléments, $E \setminus \{a\}$ en a $n-1$. Le nombre de choix de $S$ est donc $2^{n-1}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, la formule donne $2^{4-1}=2^3=8$, ce qui correspond aux $8$ parties contenant $a$ (même situation qu'un exercice précédent).

> **Conclusion.** Le nombre de parties contenant $a$ est $\boxed{2^{(n-1)}}$, soit $2^{n-1}$.`,
    r`**Étape 1 — Utiliser la chaîne des ensembles de nombres.**
Le cours donne $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

**Étape 2 — Repérer la bonne inclusion.**
C : $\mathbb{Z} \subset \mathbb{D}$ est vraie, car tout entier relatif est un nombre décimal (par exemple $5 = 5{,}0$).

**Étape 3 — Réfuter les autres.**
A : $\mathbb{Q} \subset \mathbb{D}$ est faux car $\frac{1}{3}$ n'est pas décimal. B : $\mathbb{D} \subset \mathbb{Z}$ est faux car $0{,}5$ est décimal sans être entier. D : $\mathbb{R} \subset \mathbb{Q}$ est faux car $\sqrt{2}$ est irrationnel.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{Z} \subset \mathbb{D}$ ».`,
    r`**Étape 1 — Compter toutes les parties.**
$E$ possède $7$ éléments, donc $2^7 = 128$ parties au total.

**Étape 2 — Retirer les parties de moins de deux éléments.**
Il y a $1$ partie vide ($\varnothing$) et $7$ parties à un élément (les singletons). Cela fait $1 + 7 = 8$ parties à écarter.

**Étape 3 — Calculer le reste.**
$$128 - 8 = 120.$$
On peut contrôler : $2^7 - \binom{7}{0} - \binom{7}{1} = 128 - 1 - 7 = 120$.

> **Conclusion.** Il y a $\boxed{120}$ parties de $E$ contenant au moins deux éléments.`,
    r`**Étape 1 — Traduire chaque implication avec les formules du cours.**
On sait que $A \subset B \iff A \cap B = A$ et $A \subset B \iff A \cup B = B$.

**Étape 2 — Valider A, B et D.**
A : si $A \subset B$, alors $A \cap B = A$ : vrai. B : si $A \cap B = A$, alors $A \subset B$ : vrai (équivalence). D : si $A = B$, alors en particulier $A \subset B$ : vrai.

**Étape 3 — Réfuter C.**
$A \cup B = A$ signifie que $B \subset A$, pas que $A \subset B$. Contre-exemple : $A=\{1\,;\,2\}$ et $B=\{1\}$ donnent $A \cup B = A$ mais $A \not\subset B$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \subset B \Rightarrow A \cap B = A$ », la proposition B : « $A \cap B = A \Rightarrow A \subset B$ » et la proposition D : « $A = B \Rightarrow A \subset B$ ».`,
    r`**Étape 1 — Compter les éléments de $E$.**
Les éléments de $E$ sont $\varnothing$, $\{1\}$ et $\{1\,;\,2\}$ : ce sont $3$ objets distincts, donc $E$ a $3$ éléments. Attention, $\varnothing$ est ici un élément comme un autre.

**Étape 2 — Appliquer la formule.**
Le nombre de parties de $E$ vaut
$$2^3 = 2 \times 2 \times 2 = 8.$$

**Étape 3 — Éliminer les distracteurs.**
$3$ est le cardinal de $E$ ; $6$ et $9$ ne correspondent à aucune formule du cours ; $2^3 = 8$.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Partir de toutes les parties.**
L'ensemble $E$ à $n$ éléments possède $2^n$ parties.

**Étape 2 — Retirer les deux parties exclues.**
On exclut $\varnothing$ et $E$. Comme $n \ge 1$, $E$ n'est pas vide et ces deux parties sont distinctes : on retire donc $2$ parties.

**Étape 3 — Écrire la formule et vérifier.**
Le nombre cherché est $2^n - 2$. Pour $n=1$, on obtient $2^1 - 2 = 0$ : en effet, les seules parties sont $\varnothing$ et $E$, toutes deux exclues.

> **Conclusion.** Le nombre de parties cherché est $\boxed{2^n-2}$.`,
  ],
  "2nde-logique-p9-s1": [
    r`**Étape 1 — Appliquer la définition de l'intersection.**
$A \cap B = \{x \mid x \in A \text{ et } x \in B\}$ : on garde les éléments présents dans les deux ensembles à la fois.

**Étape 2 — Tester chaque élément.**
$2$ et $3$ appartiennent à $A$ et à $B$. En revanche $1 \in A$ mais $1 \notin B$, et $4 \in B$ mais $4 \notin A$.

**Étape 3 — Écrire le résultat.**
$$A \cap B = \{2\,;\,3\}.$$ Les autres propositions donnent la différence, la réunion ou l'ensemble vide.

> **Conclusion.** La bonne réponse est la proposition A : « $\{2\,;\,3\}$ ».`,
    r`**Étape 1 — Définir la réunion.**
$A \cup B = \{x \mid x \in A \text{ ou } x \in B\}$ : on réunit tous les éléments sans les répéter.

**Étape 2 — Lister les éléments.**
$A \cup B = \{1\,;\,2\,;\,3\,;\,4\} \cup \{3\,;\,4\,;\,5\,;\,6\,;\,7\} = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$.

**Étape 3 — Compter et contrôler.**
Il y a $7$ éléments. Contrôle : $4 + 5 - 2 = 7$, car les éléments $3$ et $4$ communs aux deux ensembles sont comptés deux fois puis retirés une fois.

> **Conclusion.** L'ensemble $A \cup B$ possède $\boxed{7}$ éléments.`,
    r`**Étape 1 — Relire la définition du cours.**
Pour deux ensembles $A$ et $B$, on note
$$A \cup B = \{x \mid x \in A \text{ ou } x \in B\}.$$
Le « ou » est inclusif : un élément appartenant aux deux ensembles convient aussi.

**Étape 2 — Écarter les autres expressions.**
$A \cap B$ correspond au « et » ; $\overline{A} \cap \overline{B}$ désigne les éléments qui ne sont ni dans $A$ ni dans $B$ ; $\overline{A} \cup \overline{B}$ désigne ceux qui manquent à au moins l'un des deux ensembles.

> **Conclusion.** La bonne réponse est la proposition B : « $A \cup B$ ».`,
    r`**Étape 1 — Définir le complémentaire.**
Le complémentaire de $A$ dans $E$ est l'ensemble des éléments de $E$ qui n'appartiennent pas à $A$.

**Étape 2 — Lister les éléments de $E$ absents de $A$.**
$E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $A=\{2\,;\,4\}$. Les éléments restants sont $1$, $3$ et $5$, donc $\overline{A} = \{1\,;\,3\,;\,5\}$.

**Étape 3 — Vérifier.**
$A \cap \overline{A} = \varnothing$ et $A \cup \overline{A} = E$ : les deux ensembles sont bien complémentaires dans $E$.

> **Conclusion.** La réponse est « oui » : $\{1\,;\,3\,;\,5\}$ est le complémentaire de $A$ dans $E$.`,
    r`**Étape 1 — Utiliser la définition de la réunion.**
$A \cup B$ contient tout élément de $A$ ou de $B$. Ici $A \cup B = \{1\,;\,2\,;\,3\} \cup \{3\,;\,4\,;\,5\} = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$.

**Étape 2 — Tester chaque proposition.**
$1$ et $2$ appartiennent à $A$, donc à $A \cup B$. $5$ appartient à $B$, donc à $A \cup B$. En revanche $6$ n'appartient ni à $A$ ni à $B$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ », la proposition B : « $2$ » et la proposition D : « $5$ ».`,
    r`**Étape 1 — Écrire la négation avec « et »/« ou ».**
$x \in \overline{A \cap B}$ signifie $x \notin A \cap B$, c'est-à-dire : il est faux que ($x \in A$ et $x \in B$).

**Étape 2 — Appliquer la loi de De Morgan logique.**
La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ ». Donc $x \notin A$ ou $x \notin B$, soit $x \in \overline{A} \cup \overline{B}$.

**Étape 3 — Conclure.**
On obtient $\overline{A \cap B} = \overline{A} \cup \overline{B}$. L'option A confond avec la négation de la réunion, B est l'ensemble de départ, D est $\overline{A \cup B}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{A} \cup \overline{B}$ ».`,
    r`**Étape 1 — Reconnaître les deux distributivités du cours.**
Le formulaire donne $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ et $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ : les propositions A et B sont vraies.

**Étape 2 — Réfuter C.**
C affirme $A \cap (B \cup C) = (A \cap B) \cup C$. Contre-exemple : $A=\{1\}$, $B=\varnothing$, $C=\{2\}$. À gauche, $A \cap (B \cup C) = \{1\} \cap \{2\} = \varnothing$ ; à droite, $(A \cap B) \cup C = \varnothing \cup \{2\} = \{2\}$.

**Étape 3 — Réfuter D.**
D affirme $A \cup (B \cap C) = (A \cup B) \cap C$. Avec le même exemple : $A \cup (B \cap C) = \{1\}$, tandis que $(A \cup B) \cap C = \{1\} \cap \{2\} = \varnothing$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ » et la proposition B : « $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ ».`,
    r`**Étape 1 — Calculer la réunion.**
$A \cup B = \{1\,;\,2\} \cup \{2\,;\,3\} = \{1\,;\,2\,;\,3\}$.

**Étape 2 — Prendre le complémentaire dans $E$.**
$E=\{1\,;\,2\,;\,3\,;\,4\}$, donc les éléments de $E$ absents de $A \cup B$ se réduisent à $4$ :
$$\overline{A \cup B} = E \setminus (A \cup B) = \{4\}.$$

**Étape 3 — Vérifier avec De Morgan.**
$\overline{A} = \{3\,;\,4\}$ et $\overline{B} = \{1\,;\,4\}$, donc $\overline{A} \cap \overline{B} = \{4\}$ : cohérent avec $\overline{A \cup B} = \overline{A} \cap \overline{B}$.

> **Conclusion.** La réponse est « oui » : le complémentaire de $A \cup B$ dans $E$ est $\{4\}$.`,
    r`**Étape 1 — Déterminer $A \cup B$.**
$A=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et $B=\{4\,;\,5\,;\,6\,;\,7\}$, donc
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}.$$

**Étape 2 — Compléter dans $E$.**
$E=\{1\,;\,2\,;\,\ldots\,;\,10\}$. Les éléments de $E$ qui ne sont pas dans $A \cup B$ sont $8$, $9$ et $10$.

**Étape 3 — Compter.**
Le complémentaire est $\{8\,;\,9\,;\,10\}$, qui contient $10 - 7 = 3$ éléments.

> **Conclusion.** Le complémentaire de $A \cup B$ dans $E$ possède $\boxed{3}$ éléments.`,
    r`**Étape 1 — Calculer $B \cup C$.**
$B=\{2\,;\,3\,;\,4\}$ et $C=\{3\,;\,4\,;\,5\}$, donc $B \cup C = \{2\,;\,3\,;\,4\,;\,5\}$.

**Étape 2 — Intersecter avec $A$.**
$A=\{1\,;\,2\,;\,3\}$. Les éléments communs à $A$ et à $B \cup C$ sont $2$ et $3$ :
$$A \cap (B \cup C) = \{2\,;\,3\}.$$

**Étape 3 — Contrôler par distributivité.**
$A \cap B = \{2\,;\,3\}$ et $A \cap C = \{3\}$, donc $(A \cap B) \cup (A \cap C) = \{2\,;\,3\}$ : même résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $\{2\,;\,3\}$ ».`,
    r`**Étape 1 — Calculer $A \cup B$.**
$A=\{1\,;\,2\,;\,3\,;\,4\}$ et $B=\{3\,;\,4\,;\,5\,;\,6\}$ donnent
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}.$$

**Étape 2 — Compléter dans $E$.**
$E=\{1\,;\,2\,;\,\ldots\,;\,8\}$. Les éléments de $E$ qui ne sont pas dans $A \cup B$ sont $7$ et $8$.

**Étape 3 — Écarter les distracteurs.**
$\{1\,;\,2\,;\,5\,;\,6\}$ est le complémentaire de $A \cap B$ ; $\{3\,;\,4\}$ est $A \cap B$ ; $\{5\,;\,6\,;\,7\,;\,8\}$ est le complémentaire de $A$.

> **Conclusion.** La bonne réponse est la proposition D : « $\{7\,;\,8\}$ ».`,
    r`**Étape 1 — Calculer les ensembles de base.**
$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et $A \cap B = \{3\,;\,4\}$ dans $E=\{1\,;\,\ldots\,;\,8\}$.

**Étape 2 — Vérifier les complémentaires.**
$\overline{A \cup B} = \{7\,;\,8\}$. De plus $\overline{A} = \{5\,;\,6\,;\,7\,;\,8\}$ et $\overline{B} = \{1\,;\,2\,;\,7\,;\,8\}$.

**Étape 3 — Tester chaque assertion.**
A : vrai (calcul ci-dessus). B : $\overline{A} \cap \overline{B} = \{7\,;\,8\}$, vrai (De Morgan). C : $\overline{A} \cup \overline{B} = \{1\,;\,2\,;\,5\,;\,6\,;\,7\,;\,8\} \neq \{7\,;\,8\}$, faux. D : $\overline{A \cap B} = E \setminus \{3\,;\,4\} = \{1\,;\,2\,;\,5\,;\,6\,;\,7\,;\,8\}$, vrai.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{A \cup B} = \{7\,;\,8\}$ », la proposition B : « $\overline{A} \cap \overline{B} = \{7\,;\,8\}$ » et la proposition D : « $\overline{A \cap B} = \{1\,;\,2\,;\,5\,;\,6\,;\,7\,;\,8\}$ ».`,
    r`**Étape 1 — Calculer la réunion.**
$A \cup B = \{1\,;\,2\} \cup \{3\,;\,4\} = \{1\,;\,2\,;\,3\,;\,4\}$.

**Étape 2 — Comparer à $E$.**
$E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, donc $A \cup B \neq E$ : l'élément $5$ n'appartient ni à $A$ ni à $B$.

**Étape 3 — Conclure.**
Deux ensembles sont complémentaires dans $E$ si leur réunion vaut $E$ et leur intersection est vide. Ici la réunion n'est pas $E$ (et $A \cap B = \varnothing$ seulement ne suffit pas), donc $A$ et $B$ ne sont pas complémentaires.

> **Conclusion.** La réponse est « non » : $A$ et $B$ ne sont pas complémentaires dans $E$.`,
    r`**Étape 1 — Calculer la réunion.**
$A=\{1\,;\,2\,;\,\ldots\,;\,6\}$ et $B=\{5\,;\,6\,;\,7\,;\,8\}$, donc
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}.$$

**Étape 2 — Compléter dans $E$.**
$E=\{1\,;\,2\,;\,\ldots\,;\,12\}$. Les éléments de $E$ absents de $A \cup B$ sont $9$, $10$, $11$ et $12$.

**Étape 3 — Compter.**
Le complémentaire est $\{9\,;\,10\,;\,11\,;\,12\}$, soit $12 - 8 = 4$ éléments.

> **Conclusion.** Le complémentaire de $A \cup B$ dans $E$ possède $\boxed{4}$ éléments.`,
    r`**Étape 1 — Identifier les égalités vraies.**
La distributivité (A et D) et la seconde loi de De Morgan (C) sont des résultats du cours : elles sont vraies.

**Étape 2 — Contrôler la première loi de De Morgan.**
Pour l'intersection, le cours donne $\overline{A \cap B} = \overline{A} \cup \overline{B}$, avec une union et non une intersection : l'égalité B est donc fausse.

**Étape 3 — Donner un contre-exemple à B.**
Dans $E=\{1\}$, avec $A=\{1\}$ et $B=\varnothing$ : $\overline{A \cap B} = \overline{\varnothing} = \{1\}$, tandis que $\overline{A} \cap \overline{B} = \varnothing \cap \{1\} = \varnothing$. Les deux membres diffèrent.

> **Conclusion.** La bonne réponse est la proposition B : « $\overline{A \cap B} = \overline{A} \cap \overline{B}$ ».`,
    r`**Étape 1 — Appliquer De Morgan à $B \cap C$.**
On a $\overline{B \cap C} = \overline{B} \cup \overline{C}$.

**Étape 2 — Réunir avec $\overline{A}$.**
$$\overline{A} \cup \overline{B \cap C} = \overline{A} \cup \overline{B} \cup \overline{C}.$$

**Étape 3 — Reconnaître le complémentaire d'une intersection.**
Par De Morgan appliqué deux fois, $\overline{A} \cup \overline{B} \cup \overline{C} = \overline{A \cap B \cap C}$, car un élément manque à l'intersection des trois dès qu'il manque à l'un des trois ensembles.

> **Conclusion.** La bonne réponse est la proposition D : « $\overline{A \cap B \cap C}$ ».`,
    r`**Étape 1 — Calculer $A \cap B$ et $A \cup B$.**
$A \cap B = \{4\,;\,5\}$ et $A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$.

**Étape 2 — Calculer les complémentaires dans $E$.**
$\overline{A \cup B} = \{9\,;\,10\}$ ; $\overline{A} = \{6\,;\,7\,;\,8\,;\,9\,;\,10\}$ ; $\overline{B} = \{1\,;\,2\,;\,3\,;\,9\,;\,10\}$.

**Étape 3 — Tester chaque assertion.**
A : $A \cap B = \{4\,;\,5\}$ est vrai. B : $\overline{A \cup B} = \{9\,;\,10\}$ est vrai. C : $\overline{A} \cup \overline{B} = \{1\,;\,2\,;\,3\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$, donc faux. D : $\overline{A \cap B} = E \setminus \{4\,;\,5\} = \{1\,;\,2\,;\,3\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$, vrai.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap B = \{4\,;\,5\}$ », la proposition B : « $\overline{A \cup B} = \{9\,;\,10\}$ » et la proposition D : « $\overline{A \cap B} = \{1\,;\,2\,;\,3\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$ ».`,
    r`**Étape 1 — Calculer $B \cup C$.**
$B=\{5\,;\,6\,;\,7\,;\,8\,;\,9\}$ et $C=\{7\,;\,8\,;\,9\,;\,10\}$, donc $B \cup C = \{5\,;\,6\,;\,7\,;\,8\,;\,9\,;\,10\}$.

**Étape 2 — Compléter dans $E$.**
$E=\{1\,;\,2\,;\,\ldots\,;\,12\}$, d'où $\overline{B \cup C} = \{1\,;\,2\,;\,3\,;\,4\,;\,11\,;\,12\}$.

**Étape 3 — Intersecter avec $\overline{A}$.**
$\overline{A} = \{8\,;\,9\,;\,10\,;\,11\,;\,12\}$. L'intersection avec $\{1\,;\,2\,;\,3\,;\,4\,;\,11\,;\,12\}$ donne $\{11\,;\,12\}$.

**Étape 4 — Compter.**
L'ensemble $\overline{A} \cap \overline{B \cup C}$ contient donc $2$ éléments.

> **Conclusion.** L'ensemble $\overline{A} \cap \overline{B \cup C}$ possède $\boxed{2}$ éléments.`,
    r`**Étape 1 — Calculer $B \cup C$.**
$B=\{3\,;\,4\,;\,5\}$ et $C=\{1\,;\,5\,;\,6\}$, donc $B \cup C = \{1\,;\,3\,;\,4\,;\,5\,;\,6\}$.

**Étape 2 — Intersecter avec $A$.**
$A=\{1\,;\,2\,;\,3\}$, donc $A \cap (B \cup C) = \{1\,;\,3\}$.

**Étape 3 — Comparer à l'ensemble proposé.**
L'ensemble $\{1\,;\,3\,;\,5\}$ contient $5$, or $5 \notin A$ : il ne peut pas être inclus dans $A$, donc il n'est pas égal à $A \cap (B \cup C)$. On peut aussi calculer $(A \cap B) \cup (A \cap C) = \{3\} \cup \{1\} = \{1\,;\,3\}$.

> **Conclusion.** La réponse est « non » : $A \cap (B \cup C) = \{1\,;\,3\} \neq \{1\,;\,3\,;\,5\}$.`,
    r`**Étape 1 — Calculer les complémentaires.**
Dans $E=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ : $\overline{A} = \{4\,;\,5\,;\,6\}$ et $\overline{B} = \{5\,;\,6\}$.

**Étape 2 — Réunir.**
$$\overline{A} \cup \overline{B} = \{4\,;\,5\,;\,6\} \cup \{5\,;\,6\} = \{4\,;\,5\,;\,6\}.$$

**Étape 3 — Contrôler par De Morgan.**
$A \cap B = \{1\,;\,2\,;\,3\}$, donc $\overline{A \cap B} = \{4\,;\,5\,;\,6\}$. On retrouve bien $\overline{A} \cup \overline{B} = \overline{A \cap B}$, ce qui confirme le résultat.

> **Conclusion.** La bonne réponse est la proposition A : « $\{4\,;\,5\,;\,6\}$ ».`,
  ],
  "2nde-logique-p9-s2": [
    r`**Étape 1 — Rappeler la règle du cours.**
$P \Rightarrow Q$ est fausse seulement si $P$ est vraie et $Q$ est fausse.

**Étape 2 — Vérifier les quatre cas.**
Si $P$ est fausse, l'implication est vraie quelle que soit $Q$. Si $P$ et $Q$ sont vraies, l'implication est vraie. Seul le cas $P$ vraie et $Q$ fausse rend l'implication fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $P$ vraie et $Q$ fausse ».`,
    r`**Étape 1 — Utiliser la règle de l'implication.**
Une implication $P \Rightarrow Q$ n'est fausse que dans un seul cas : l'hypothèse $P$ est vraie et la conclusion $Q$ est fausse.

**Étape 2 — Appliquer aux données.**
Ici $P$ est vraie et $Q$ est fausse : on est exactement dans le cas qui rend l'implication fausse.

**Étape 3 — Contrôler par un exemple.**
« S'il pleut, le sol est mouillé » : s'il pleut sans que le sol soit mouillé, l'affirmation est bien fausse.

> **Conclusion.** La réponse est « fausse » : l'implication $P \Rightarrow Q$ est fausse.`,
    r`**Étape 1 — Lister les quatre combinaisons.**
Les valeurs possibles de $(P,Q)$ sont (V,V), (V,F), (F,V) et (F,F).

**Étape 2 — Donner la valeur de l'implication.**
$P \Rightarrow Q$ vaut V, F, V, V respectivement : elle n'est fausse que lorsque $P$ est vraie et $Q$ fausse.

**Étape 3 — Compter.**
Il y a donc une seule combinaison sur les quatre qui rend l'implication fausse.

> **Conclusion.** Le nombre de combinaisons cherché est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler ce que signifie $P \Rightarrow Q$ vraie.**
Le seul cas interdit est $P$ vraie avec $Q$ fausse.

**Étape 2 — Valider les deux premières affirmations.**
Si $P$ est vraie, $Q$ ne peut pas être fausse, donc $Q$ est vraie (A). Si $Q$ est fausse, $P$ ne peut pas être vraie, donc $P$ est fausse (B) : c'est la contraposée.

**Étape 3 — Réfuter les deux autres.**
Si $Q$ est vraie, $P$ peut être fausse : $P$ fausse et $Q$ vraie rend l'implication vraie, donc C est faux. Si $P$ est fausse, l'implication est vraie quelle que soit $Q$ : $Q$ peut être vraie, donc D est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P$ est vraie, alors $Q$ est vraie » et la proposition B : « Si $Q$ est fausse, alors $P$ est fausse ».`,
    r`**Étape 1 — Utiliser la définition du cours.**
$P \Leftrightarrow Q$ signifie « $(P \Rightarrow Q)$ et $(Q \Rightarrow P)$ ».

**Étape 2 — Examiner les cas.**
Si $P$ et $Q$ sont vraies, les deux implications sont vraies. Si $P$ et $Q$ sont fausses, les deux implications sont vraies aussi. Si l'une est vraie et l'autre fausse, l'une des deux implications est fausse.

**Étape 3 — Conclure.**
L'équivalence est donc vraie exactement lorsque $P$ et $Q$ ont la même valeur de vérité. Les propositions B, C et D décrivent des cas faux ou incomplets.

> **Conclusion.** La bonne réponse est la proposition A : « $P$ et $Q$ ont la même valeur de vérité ».`,
    r`**Étape 1 — Écrire la négation avec « et »/« ou ».**
La négation de « $P$ et $Q$ » est la proposition « non $P$ ou non $Q$ » : il suffit qu'au moins l'une des deux propositions soit fausse.

**Étape 2 — Vérifier sur un cas.**
Si $P$ est vraie et $Q$ fausse, « $P$ et $Q$ » est fausse ; or « $\overline{P}$ ou $\overline{Q}$ » est vraie car $\overline{Q}$ est vraie. Les deux propositions ont bien des valeurs opposées.

**Étape 3 — Écarter les distracteurs.**
A serait vraie seulement si les deux étaient fausses ; C est la proposition elle-même sans négation ; D n'est pas une négation correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\overline{P}$ ou $\overline{Q}$ ».`,
    r`**Étape 1 — Passer par la négation de la conjonction.**
La négation de « $P$ ou $Q$ » est vraie lorsque « $P$ ou $Q$ » est fausse, c'est-à-dire lorsque $P$ et $Q$ sont toutes les deux fausses.

**Étape 2 — Traduire cette condition.**
« $P$ fausse et $Q$ fausse » s'écrit « $\overline{P}$ et $\overline{Q}$ ». Donc $\overline{P \text{ ou } Q}$ équivaut à $\overline{P} \text{ et } \overline{Q}$.

**Étape 3 — Éliminer les distracteurs.**
A et D remplaceraient le « et » par un « ou » : avec $P$ fausse et $Q$ vraie, $\overline{P}$ ou $\overline{Q}$ est vraie alors que « $P$ ou $Q$ » est vraie aussi.

> **Conclusion.** La bonne réponse est la proposition C : « $\overline{P}$ et $\overline{Q}$ ».`,
    r`**Étape 1 — Énoncer la propriété de la contraposée.**
Le cours donne $(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$ : une implication et sa contraposée sont équivalentes.

**Étape 2 — Vérifier cas par cas.**
Les deux implications ne peuvent être fausses que dans le cas $P$ vraie et $Q$ fausse : alors $\overline{Q}$ est fausse et $\overline{P}$ est fausse, donc $\overline{Q} \Rightarrow \overline{P}$ est fausse. Dans les trois autres cas, les deux sont vraies.

**Étape 3 — Conclure.**
Les deux propositions ont bien toujours la même valeur de vérité.

> **Conclusion.** La réponse est « oui » : $\overline{Q} \Rightarrow \overline{P}$ a toujours la même valeur de vérité que $P \Rightarrow Q$.`,
    r`**Étape 1 — Se ramener aux implications.**
$P \Leftrightarrow Q$ est vraie si et seulement si $(P \Rightarrow Q)$ et $(Q \Rightarrow P)$ sont toutes les deux vraies.

**Étape 2 — Dénombrer les combinaisons.**
Cela se produit quand $P$ et $Q$ sont toutes les deux vraies, ou toutes les deux fausses. Les deux cas où l'une est vraie et l'autre fausse donnent une équivalence fausse.

**Étape 3 — Compter.**
Il y a donc $2$ combinaisons sur $4$ qui rendent l'équivalence vraie.

> **Conclusion.** Le nombre de combinaisons cherché est $\boxed{2}$.`,
    r`**Étape 1 — Identifier l'implication et sa structure.**
Ici $P$ : « $n$ est multiple de $4$ » et $Q$ : « $n$ est pair ». La contraposée est $\overline{Q} \Rightarrow \overline{P}$.

**Étape 2 — Nier chaque proposition.**
$\overline{Q}$ : « $n$ n'est pas pair », c'est-à-dire « $n$ est impair ». $\overline{P}$ : « $n$ n'est pas multiple de $4$ ».

**Étape 3 — Écrire la contraposée.**
On obtient : « si $n$ est impair, alors $n$ n'est pas multiple de $4$ ». Les autres options sont la réciproque, une contraposée inversée ou une proposition sans lien.

> **Conclusion.** La bonne réponse est la proposition A : « Si $n$ est impair, alors $n$ n'est pas multiple de $4$ ».`,
    r`**Étape 1 — Reconnaître la contraposée.**
L'énoncé « $x \in A \Rightarrow x \in B$ » a pour contraposée « $x \notin B \Rightarrow x \notin A$ ».

**Étape 2 — Appliquer l'hypothèse.**
On suppose $x \notin B$. La contraposée permet alors de conclure $x \notin A$.

**Étape 3 — Écarter les autres réponses.**
$x \in B$ contredit l'hypothèse ; $x \in A$ est la négation de la conclusion attendue ; $x \notin B$ répète l'hypothèse sans rien conclure.

> **Conclusion.** La bonne réponse est la proposition A : « $x \notin A$ ».`,
    r`**Étape 1 — Énoncer les lois de De Morgan.**
Le cours affirme $\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}$ et $\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}$.

**Étape 2 — Valider A et B.**
A est exactement la négation de la conjonction ; B est exactement la négation de la disjonction. Ces deux équivalences sont vraies.

**Étape 3 — Réfuter C et D.**
C remplace le « ou » par un « et » : avec $P$ vraie et $Q$ fausse, $\overline{P \text{ et } Q}$ est vraie ($\overline{Q}$ vraie) mais $\overline{P} \text{ et } \overline{Q}$ est fausse. D échange de même le « et » et le « ou » : contre-exemple $P$ fausse et $Q$ vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{P \text{ et } Q} \iff \overline{P} \text{ ou } \overline{Q}$ » et la proposition B : « $\overline{P \text{ ou } Q} \iff \overline{P} \text{ et } \overline{Q}$ ».`,
    r`**Étape 1 — Poser les propositions.**
$P$ : « $x \neq 0$ » et $Q$ : « $x^2 > 0$ ». On sait que $P \Rightarrow Q$ est vraie.

**Étape 2 — Utiliser la contraposée.**
Si $x^2 \le 0$, alors $Q$ est fausse ($x^2 > 0$ est faux). Par contraposée, $P$ est fausse, c'est-à-dire $x = 0$.

**Étape 3 — Vérifier.**
Pour $x=0$, on a bien $x^2 = 0 \le 0$ ; et $x=0$ est le seul réel dont le carré est nul. Donc la conclusion est $x=0$.

> **Conclusion.** La réponse est « $x=0$ ».`,
    r`**Étape 1 — Identifier les propositions.**
$P$ : « $n$ est pair » ; $Q$ : « $n^2$ est pair ». La contraposée de $P \Rightarrow Q$ est $\overline{Q} \Rightarrow \overline{P}$.

**Étape 2 — Nier les conclusions.**
$\overline{Q}$ : « $n^2$ n'est pas pair », donc « $n^2$ est impair ». $\overline{P}$ : « $n$ n'est pas pair », donc « $n$ est impair ».

**Étape 3 — Former la contraposée.**
On obtient : « si $n^2$ est impair, alors $n$ est impair ». L'option A est la réciproque, B la réciproque contraposée, D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Si $n^2$ est impair, alors $n$ est impair ».`,
    r`**Étape 1 — Appliquer la négation d'une conjonction.**
La négation de « $A$ et $B$ » est « non $A$ ou non $B$ » : ici $A$ est « $x>0$ » et $B$ est « $y>0$ ».

**Étape 2 — Nier chaque inégalité.**
La négation de $x>0$ est $x \le 0$ ; la négation de $y>0$ est $y \le 0$.

**Étape 3 — Assembler.**
On obtient « $x \le 0$ ou $y \le 0$ ». Les options A et D gardent un « et » ou une inégalité stricte ; C oublie les cas d'égalité à zéro.

> **Conclusion.** La bonne réponse est la proposition B : « $x \le 0$ ou $y \le 0$ ».`,
    r`**Étape 1 — Reconnaître la contraposée.**
Le cours affirme l'équivalence $(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$ pour toutes propositions $P$ et $Q$.

**Étape 2 — Justifier.**
$P \Rightarrow Q$ n'est fausse que si $P$ est vraie et $Q$ fausse ; dans ce cas $\overline{Q}$ est fausse et $\overline{P}$ fausse, donc $\overline{Q} \Rightarrow \overline{P}$ est fausse aussi. Les deux propositions ont toujours la même valeur de vérité.

**Étape 3 — Conclure.**
L'équivalence est donc une tautologie : elle est toujours vraie.

> **Conclusion.** La réponse est « oui » : $(P \Rightarrow Q) \Leftrightarrow (\overline{Q} \Rightarrow \overline{P})$ est toujours vraie.`,
    r`**Étape 1 — Justifier la première assertion.**
$P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ fausse, c'est-à-dire lorsque $P \text{ et } \overline{Q}$ est vraie. Donc $\overline{P \Rightarrow Q} \iff (P \text{ et } \overline{Q})$ : A est vraie.

**Étape 2 — Justifier les deuxième et troisième assertions.**
B est la contraposée, résultat du cours : vraie. C est la définition même de l'équivalence : vraie.

**Étape 3 — Réfuter D.**
D affirme $\overline{P \Rightarrow Q} \iff (\overline{P} \text{ et } Q)$ : or $\overline{P} \text{ et } Q$ décrit le cas $P$ fausse et $Q$ vraie, où l'implication est vraie et non fausse. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{P \Rightarrow Q} \iff (P \text{ et } \overline{Q})$ », la proposition B : « $(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$ » et la proposition C : « $(P \Leftrightarrow Q) \iff ((P \Rightarrow Q) \text{ et } (Q \Rightarrow P))$ ».`,
    r`**Étape 1 — Étudier les quatre combinaisons.**
- $P$ vraie, $Q$ vraie : $P \Rightarrow Q$ vraie et $Q \Rightarrow P$ vraie (même valeur).
- $P$ fausse, $Q$ fausse : les deux implications sont vraies (même valeur).
- $P$ vraie, $Q$ fausse : $P \Rightarrow Q$ fausse, $Q \Rightarrow P$ vraie (valeurs différentes).
- $P$ fausse, $Q$ vraie : $P \Rightarrow Q$ vraie, $Q \Rightarrow P$ fausse (valeurs différentes).

**Étape 2 — Compter.**
Il y a exactement $2$ combinaisons qui donnent des valeurs différentes : celles où $P$ et $Q$ n'ont pas la même valeur de vérité.

> **Conclusion.** Le nombre demandé est $\boxed{2}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $P$ fausse et $Q$ vraie. Alors $P \Rightarrow Q$ est vraie (hypothèse fausse), tandis que $Q \Rightarrow P$ est fausse (hypothèse vraie, conclusion fausse).

**Étape 2 — Conclure.**
Les deux implications peuvent donc avoir des valeurs de vérité différentes : elles ne sont pas équivalentes en général.

**Étape 3 — Interpréter.**
L'équivalence $P \Leftrightarrow Q$ exige que les deux implications soient vraies simultanément ; la seule implication $P \Rightarrow Q$ ne suffit pas à donner la réciproque.

> **Conclusion.** La réponse est « non » : l'implication et sa réciproque ne sont pas toujours équivalentes.`,
    r`**Étape 1 — Utiliser la contraposée.**
L'implication « $x^2=9 \Rightarrow x=3$ ou $x=-3$ » est vraie (les seules solutions de $x^2=9$ sont $3$ et $-3$). Sa contraposée est : « si $x \neq 3$ et $x \neq -3$, alors $x^2 \neq 9$ », car la négation de « $x=3$ ou $x=-3$ » est « $x \neq 3$ et $x \neq -3$ ». C'est la proposition B.

**Étape 2 — Réfuter A.**
Pour $x=0$, on a $x^2 \neq 9$ mais $x \neq 3$ : l'implication A est fausse.

**Étape 3 — Réfuter C et D.**
C : pour $x=-3$, l'hypothèse « $x \neq 3$ ou $x \neq -3$ » est vraie (car $-3 \neq 3$), mais $x^2 = 9$, donc C est fausse. D : $x=-3$ vérifie $x^2=9$ sans que $x=3$.

> **Conclusion.** La bonne réponse est la proposition B : « Si $x \neq 3$ et $x \neq -3$, alors $x^2 \neq 9$ ».`,
  ],
  "2nde-logique-p9-s3": [
    r`**Étape 1 — Appliquer la règle de négation du « pour tout ».**
$\overline{\forall x \in E,\ P(x)} \iff \exists x \in E,\ \overline{P(x)}$ : le quantificateur devient « il existe » et la propriété est niée.

**Étape 2 — Nier l'inégalité.**
Ici $P(x)$ est « $x^2 \ge 0$ ». Sa négation est « $x^2 < 0$ » (et non « $\le 0$ », qui est la négation de $>$).

**Étape 3 — Écrire la négation.**
On obtient « $\exists x \in \mathbb{R},\ x^2 < 0$ ». Les propositions C et D gardent le quantificateur universel : elles sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\ x^2 < 0$ ».`,
    r`**Étape 1 — Nier une inégalité large.**
La négation de « $x \ge 2$ » est « $x < 2$ » : on prend l'inégalité stricte opposée.

**Étape 2 — Vérifier la logique.**
Pour un réel $x$, exactement l'un des deux énoncés « $x \ge 2$ » et « $x < 2$ » est vrai. Ils sont donc bien négation l'un de l'autre.

**Étape 3 — Écarter les confusions.**
On ne nie pas « $x \ge 2$ » en « $x \le 2$ » (les deux peuvent être vrais pour $x=2$) ni en « $x > 2$ ».

> **Conclusion.** La réponse est « oui » : la négation de $x \ge 2$ est bien $x < 2$.`,
    r`**Étape 1 — Appliquer la règle du cours.**
$\overline{\exists x \in E,\ P(x)} \iff \forall x \in E,\ \overline{P(x)}$ : le « il existe » devient « pour tout » et la propriété est niée.

**Étape 2 — Construire la négation.**
On obtient « $\forall x \in E,\ \overline{P(x)}$ », c'est-à-dire que $P(x)$ est fausse pour tout $x$ de $E$.

**Étape 3 — Éliminer les distracteurs.**
A conserve « il existe » ; B garde $P(x)$ sans le nier ; D est l'énoncé de départ. Aucun ne correspond à la règle.

> **Conclusion.** La bonne réponse est la proposition C : « $\forall x \in E,\ \overline{P(x)}$ ».`,
    r`**Étape 1 — Réécrire l'encadrement.**
« $2 < x < 5$ » signifie « $x > 2$ et $x < 5$ ».

**Étape 2 — Nier avec De Morgan.**
La négation de « $x > 2$ et $x < 5$ » est « $x \le 2$ ou $x \ge 5$ » : on remplace le « et » par « ou » et chaque inégalité stricte par son opposé large.

**Étape 3 — Éliminer les distracteurs.**
A garde un « et » (impossible à réaliser) ; C est presque l'encadrement initial ; D oublie les bornes $2$ et $5$.

> **Conclusion.** La bonne réponse est la proposition B : « $x \le 2$ ou $x \ge 5$ ».`,
    r`**Étape 1 — Appliquer la règle de négation des inégalités.**
$\overline{x \le 3}$ est $x > 3$ et $\overline{x \ge 3}$ est $x < 3$ : on change le sens et on rend l'inégalité stricte.

**Étape 2 — Tester les quatre propositions.**
A est exactement la négation de $x \le 3$ : vraie. B est exactement la négation de $x \ge 3$ : vraie. C garde le sens $\le$ au lieu de $>$ : fausse. D garde le sens $\ge$ au lieu de $<$ : fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de « $x \le 3$ » est « $x > 3$ » » et la proposition B : « La négation de « $x \ge 3$ » est « $x < 3$ » ».`,
    r`**Étape 1 — Nier le quantificateur.**
Le « pour tout » devient « il existe » : on cherche un réel $x$ pour lequel la propriété est fausse.

**Étape 2 — Nier l'inégalité.**
La négation de « $f(x) > 1$ » est « $f(x) \le 1$ » (inégalité large, sens opposé).

**Étape 3 — Écrire la négation complète.**
On obtient « $\exists x \in \mathbb{R},\ f(x) \le 1$ ». B garde le quantificateur universel ; A et C se trompent sur la négation de l'inégalité.

> **Conclusion.** La bonne réponse est la proposition D : « $\exists x \in \mathbb{R},\ f(x) \le 1$ ».`,
    r`**Étape 1 — Nier le quantificateur existentiel.**
La négation de « $\exists x \in \mathbb{R},\ \ldots$ » commence par « $\forall x \in \mathbb{R}$ ».

**Étape 2 — Nier l'égalité.**
La négation de « $2x+1 = 0$ » est « $2x+1 \neq 0$ ».

**Étape 3 — Conclure.**
La négation est donc « $\forall x \in \mathbb{R},\ 2x+1 \neq 0$ ». B conserve le quantificateur « il existe », C garde l'égalité et D invente une inégalité.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall x \in \mathbb{R},\ 2x+1 \neq 0$ ».`,
    r`**Étape 1 — Appliquer la règle de négation.**
$\overline{\forall x \in E,\ P(x)} \iff \exists x \in E,\ \overline{P(x)}$ : le quantificateur universel devient le quantificateur existentiel.

**Étape 2 — Traduire en français.**
Le quantificateur existentiel $\exists$ se lit « il existe ».

**Étape 3 — Vérifier.**
Nier « pour tout $x$, $P(x)$ » consiste à affirmer qu'il existe au moins un $x$ qui contredit $P$ : la négation commence donc bien par « il existe ».

> **Conclusion.** La réponse est « il existe ».`,
    r`**Étape 1 — Nier l'encadrement.**
« $1 < x < 3$ » signifie « $x > 1$ et $x < 3$ » ; sa négation est donc « $x \le 1$ ou $x \ge 3$ ».

**Étape 2 — Tester les éléments de $E$.**
$E=\{1\,;\,2\,;\,3\}$ : $x=1$ vérifie $x \le 1$, donc la négation ; $x=2$ vérifie l'encadrement initial, pas sa négation ; $x=3$ vérifie $x \ge 3$, donc la négation.

**Étape 3 — Compter.**
Les éléments de $E$ qui vérifient la négation sont $1$ et $3$ : il y en a $2$.

> **Conclusion.** Le nombre d'éléments cherché est $\boxed{2}$.`,
    r`**Étape 1 — Nier le quantificateur.**
« $\forall x \in \mathbb{R}$ » devient « $\exists x \in \mathbb{R}$ ».

**Étape 2 — Nier l'encadrement.**
« $2 < x < 5$ » signifie « $x > 2$ et $x < 5$ » ; sa négation est « $x \le 2$ ou $x \ge 5$ ».

**Étape 3 — Assembler et éliminer.**
La négation est « $\exists x \in \mathbb{R},\ x \le 2$ ou $x \ge 5$ ». A garde un « et » impossible (aucun réel n'est à la fois $\le 2$ et $\ge 5$) ; C garde « pour tout » ; D est l'encadrement large, pas la négation.

> **Conclusion.** La bonne réponse est la proposition B : « $\exists x \in \mathbb{R},\ x \le 2$ ou $x \ge 5$ ».`,
    r`**Étape 1 — Conserver le domaine.**
Le domaine « $x > 0$ » fait partie de l'énoncé quantifié : il ne change pas quand on nie. On remplace seulement « $\forall x > 0$ » par « $\exists x > 0$ ».

**Étape 2 — Nier l'inégalité.**
La négation de « $\frac{1}{x} > 0$ » est « $\frac{1}{x} \le 0$ ».

**Étape 3 — Éliminer les distracteurs.**
A garde le quantificateur universel ; B oublie le cas d'égalité à $0$ ; D change le domaine en $x \le 0$, ce qui n'est pas la négation de l'énoncé.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists x > 0,\ \frac{1}{x} \le 0$ ».`,
    r`**Étape 1 — Vérifier les deux premières réécritures.**
A : la négation de « $\forall x \in \mathbb{R},\ x^2 \ge 0$ » est « $\exists x \in \mathbb{R},\ x^2 < 0$ » : vrai (règle du cours). B : la négation de « $\exists x \in \mathbb{R},\ x^2 = 2$ » est « $\forall x \in \mathbb{R},\ x^2 \neq 2$ » : vrai.

**Étape 2 — Réfuter C.**
La négation de « $\forall x \in \mathbb{R},\ x \le 3$ » doit commencer par « $\exists x \in \mathbb{R}$ » et nier l'inégalité en « $x > 3$ » : « $\exists x \in \mathbb{R},\ x > 3$ ». L'énoncé C est faux.

**Étape 3 — Réfuter D.**
La négation de « $\exists x \in \mathbb{R},\ x > 1$ » est « $\forall x \in \mathbb{R},\ x \le 1$ » : D garde le quantificateur existentiel et se trompe donc.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{\forall x \in \mathbb{R},\ x^2 \ge 0}$ s'écrit $\exists x \in \mathbb{R},\ x^2 < 0$ » et la proposition B : « $\overline{\exists x \in \mathbb{R},\ x^2 = 2}$ s'écrit $\forall x \in \mathbb{R},\ x^2 \neq 2$ ».`,
    r`**Étape 1 — Écrire la négation de $P$.**
$P$ est « $\forall x \in \mathbb{R},\ x^2+1 > 0$ ». Sa négation est « $\exists x \in \mathbb{R},\ x^2+1 \le 0$ ».

**Étape 2 — Étudier le signe de $x^2+1$.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2+1 \ge 1 > 0$. Il n'existe donc aucun réel tel que $x^2+1 \le 0$.

**Étape 3 — Conclure.**
La négation de $P$ est fausse (et $P$ elle-même est vraie).

> **Conclusion.** La réponse est « non » : la négation de $P$ est fausse.`,
    r`**Étape 1 — Nier le quantificateur universel.**
La négation de « $\forall x \in \mathbb{R},\ (x^2=1 \Rightarrow x=1)$ » commence par « $\exists x \in \mathbb{R}$ ».

**Étape 2 — Nier l'implication.**
La négation de « $P \Rightarrow Q$ » est « $P$ et non $Q$ ». Ici cela donne « $x^2 = 1$ et $x \neq 1$ ».

**Étape 3 — Écrire et vérifier.**
La négation est « $\exists x \in \mathbb{R},\ x^2 = 1$ et $x \neq 1$ ». Elle est vraie pour $x=-1$ : $(-1)^2=1$ et $-1 \neq 1$. B et D nient mal l'implication, C garde « pour tout ».

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\ x^2 = 1$ et $x \neq 1$ ».`,
    r`**Étape 1 — Partir de la négation donnée.**
La négation de « $\exists x \in \mathbb{R},\ x^2 = -1$ » est bien « $\forall x \in \mathbb{R},\ x^2 \neq -1$ ».

**Étape 2 — Vérifier cette négation.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2$ ne peut jamais valoir $-1$. Ainsi $x^2 \neq -1$ est vrai pour tout réel $x$.

**Étape 3 — Interpréter.**
La négation est donc vraie ; l'énoncé de départ « il existe $x$ tel que $x^2=-1$ » est faux.

> **Conclusion.** La réponse est « oui » : la négation est vraie.`,
    r`**Étape 1 — Nier le quantificateur.**
« $\forall x \in \mathbb{R}$ » devient « $\exists x \in \mathbb{R}$ ».

**Étape 2 — Nier l'implication.**
La négation de « $x \ge 2 \Rightarrow x^2 \ge 4$ » est « $x \ge 2$ et $x^2 < 4$ » (on garde l'hypothèse et on nie la conclusion).

**Étape 3 — Assembler et éliminer.**
On obtient « $\exists x \in \mathbb{R},\ x \ge 2$ et $x^2 < 4$ ». B change l'hypothèse en $x<2$ ; C garde le quantificateur universel ; D remplace le « et » par « ou ».

> **Conclusion.** La bonne réponse est la proposition A : « $\exists x \in \mathbb{R},\ x \ge 2$ et $x^2 < 4$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la négation de « $\forall x \in [0\,;\,1],\ 0 \le x \le 1$ » est « $\exists x \in [0\,;\,1],\ x < 0$ ou $x > 1$ » : le quantificateur change et l'encadrement nié donne bien $x<0$ ou $x>1$. Vrai. B : la négation de « $\exists x \in \mathbb{R},\ x^2 = 2$ » est « $\forall x \in \mathbb{R},\ x^2 \neq 2$ » : vrai.

**Étape 2 — Réfuter C.**
La négation de « $\forall x \in \mathbb{R},\ x \le 5$ » est « $\exists x \in \mathbb{R},\ x > 5$ » (et non $x < 5$). C est faux.

**Étape 3 — Réfuter D.**
La négation de « $\exists x \in \mathbb{R},\ x > 3$ » est « $\forall x \in \mathbb{R},\ x \le 3$ » (et non $x \ge 3$). D est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La négation de « $\forall x \in [0\,;\,1],\ 0 \le x \le 1$ » est « $\exists x \in [0\,;\,1],\ x < 0 \text{ ou } x > 1$ » » et la proposition B : « La négation de « $\exists x \in \mathbb{R},\ x^2 = 2$ » est « $\forall x \in \mathbb{R},\ x^2 \neq 2$ » ».`,
    r`**Étape 1 — Nier l'encadrement.**
La négation de « $1 \le x \le 3$ » est « $x < 1$ ou $x > 3$ ».

**Étape 2 — Tester les éléments de $E$.**
$E=\{0\,;\,1\,;\,2\,;\,3\,;\,4\}$ : $x=0$ vérifie $x<1$ ; $x=4$ vérifie $x>3$. Les éléments $1$, $2$ et $3$ vérifient l'encadrement initial, donc pas sa négation.

**Étape 3 — Conclure.**
Il y a donc $2$ éléments de $E$ qui vérifient la négation : $0$ et $4$.

> **Conclusion.** Le nombre d'éléments cherché est $\boxed{2}$.`,
    r`**Étape 1 — Nier le quantificateur existentiel.**
« $\exists x \in \mathbb{R}$ » devient « $\forall x \in \mathbb{R}$ ».

**Étape 2 — Nier la conjonction.**
La négation de « $x > 0$ et $x^2 \le x$ » est « $x \le 0$ ou $x^2 > x$ » (De Morgan : le « et » devient « ou », chaque inégalité est niée avec un sens opposé).

**Étape 3 — Assembler et éliminer.**
La négation est « $\forall x \in \mathbb{R},\ x \le 0$ ou $x^2 > x$ ». A garde un « et » ; C garde « il existe » ; D se trompe sur la négation des inégalités ($x<0$ et $x^2 \ge x$).

> **Conclusion.** La bonne réponse est la proposition B : « $\forall x \in \mathbb{R},\ x \le 0 \text{ ou } x^2 > x$ ».`,
    r`**Étape 1 — Reconnaître la négation.**
La négation de « $\forall x \in \mathbb{R},\ x^2 > x$ » est bien « $\exists x \in \mathbb{R},\ x^2 \le x$ » : le quantificateur change et l'inégalité stricte devient large en sens opposé.

**Étape 2 — Chercher un témoin.**
Pour $x=0$ : $x^2 = 0$ et $x = 0$, donc $x^2 \le x$ est vrai ($0 \le 0$). Le réel $0$ est un témoin.

**Étape 3 — Conclure.**
La négation est donc vraie, et l'énoncé universel de départ est faux (il est réfuté par $x=0$).

> **Conclusion.** La réponse est « oui » : la négation est vraie.`,
  ],
  "2nde-logique-p9-s4": [
    r`**Étape 1 — Comprendre ce que signifie une proposition universelle.**
« $\forall x \in E,\ P(x)$ » affirme que $P(x)$ est vraie pour tous les éléments $x$ de $E$.

**Étape 2 — Utiliser le contre-exemple.**
Il suffit donc de trouver un seul $x \in E$ pour lequel $P(x)$ est fausse pour que l'énoncé universel soit réfuté : c'est un contre-exemple.

**Étape 3 — Éliminer les distracteurs.**
Un exemple où $P$ est vraie ne prouve rien pour tous les $x$ ; la récurrence sert à démontrer, pas à réfuter sur $E$ quelconque ; supposer $P$ vraie ne réfute rien.

> **Conclusion.** La bonne réponse est la proposition D : « Donner un contre-exemple : un $x \in E$ tel que $P(x)$ soit fausse ».`,
    r`**Étape 1 — Rappeler la méthode directe.**
Pour démontrer une implication $P \Rightarrow Q$ par la méthode directe, on suppose l'hypothèse $P$ vraie, puis on déduit logiquement que $Q$ est vraie.

**Étape 2 — Situer les autres méthodes.**
La contraposée suppose $\overline{Q}$ pour déduire $\overline{P}$ ; l'absurde suppose $P$ et $\overline{Q}$ pour obtenir une contradiction ; le contre-exemple réfute un énoncé universel.

**Étape 3 — Conclure.**
Celle qui consiste à supposer $P$ vraie et à en déduire $Q$ est la méthode directe.

> **Conclusion.** La réponse est « directe ».`,
    r`**Étape 1 — Énoncer le principe de la contraposée.**
Le cours donne $(P \Rightarrow Q) \iff (\overline{Q} \Rightarrow \overline{P})$. Démontrer $P \Rightarrow Q$ revient donc à démontrer sa contraposée $\overline{Q} \Rightarrow \overline{P}$.

**Étape 2 — Décrire la méthode.**
On suppose que $Q$ est fausse (donc $\overline{Q}$ vraie) et on en déduit que $P$ est fausse (donc $\overline{P}$ vraie).

**Étape 3 — Écarter les autres propositions.**
A est la méthode directe ; B est le raisonnement par l'absurde ; D est un exemple, qui ne démontre pas une implication universelle.

> **Conclusion.** La bonne réponse est la proposition C : « Supposer $\overline{Q}$ vraie et déduire $\overline{P}$ ».`,
    r`**Étape 1 — Rappeler le principe du raisonnement par l'absurde.**
Pour démontrer $P \Rightarrow Q$, on veut montrer que le cas où l'implication est fausse est impossible.

**Étape 2 — Identifier ce cas.**
L'implication $P \Rightarrow Q$ est fausse seulement lorsque $P$ est vraie et $Q$ fausse. On suppose donc $P$ vraie et $\overline{Q}$ vraie (donc $Q$ fausse).

**Étape 3 — Conclure.**
On cherche ensuite une contradiction à partir de ces deux hypothèses ; si elle survient, $P \Rightarrow Q$ est démontrée. La réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $P$ vraie et $Q$ fausse ».`,
    r`**Étape 1 — Définir un énoncé universel.**
« Pour tout $x$ de $E$, $P(x)$ » est faux dès qu'il existe au moins un $x$ de $E$ pour lequel $P(x)$ est fausse.

**Étape 2 — Rôle du contre-exemple.**
Un tel élément $x$ s'appelle un contre-exemple : un seul contre-exemple suffit donc à réfuter l'énoncé universel.

**Étape 3 — Vérifier avec un exemple.**
L'énoncé « pour tout entier $n$, $n^2$ est pair » est réfuté par le seul exemple $n=1$, puisque $1^2=1$ est impair.

> **Conclusion.** La réponse est « oui » : un seul contre-exemple suffit à réfuter un énoncé universel.`,
    r`**Étape 1 — Identifier les propositions.**
$P$ : « $n^2$ est impair » et $Q$ : « $n$ est impair ». On veut démontrer $P \Rightarrow Q$.

**Étape 2 — Reconnaître les hypothèses de la démonstration.**
On suppose $n$ pair, c'est-à-dire $\overline{Q}$ vraie, et on montre que $n^2$ est pair, c'est-à-dire $\overline{P}$ vraie.

**Étape 3 — Conclure sur la méthode.**
Supposer $\overline{Q}$ et déduire $\overline{P}$, c'est démontrer la contraposée de $P \Rightarrow Q$. La méthode est donc la contraposée.

> **Conclusion.** La bonne réponse est la proposition B : « La contraposée ».`,
    r`**Étape 1 — Valider la méthode directe.**
Pour montrer $P \Rightarrow Q$, supposer $P$ et déduire $Q$ est la méthode directe : A est valide.

**Étape 2 — Valider la contraposée et l'absurde.**
La contraposée $\overline{Q} \Rightarrow \overline{P}$ est équivalente à $P \Rightarrow Q$ : B est valide. Supposer $P$ vraie et $Q$ fausse pour obtenir une contradiction démontre que ce cas est impossible, donc $P \Rightarrow Q$ : C est valide.

**Étape 3 — Réfuter le contre-exemple.**
Donner un cas où $Q$ est fausse ne démontre rien sur l'implication ; si de plus $P$ y est vraie, c'est un contre-exemple qui la réfute.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La méthode directe : supposer $P$ et déduire $Q$ », la proposition B : « La contraposée : supposer $\overline{Q}$ et déduire $\overline{P}$ » et la proposition C : « Le raisonnement par l'absurde : supposer $P$ et $\overline{Q}$, puis obtenir une contradiction ».`,
    r`**Étape 1 — Décrire la méthode.**
Lorsqu'une propriété dépend d'un élément qui peut se présenter sous plusieurs formes, on partage le domaine en plusieurs cas exhaustifs.

**Étape 2 — Exemples classiques.**
Pour un entier $n$, on sépare souvent $n$ pair et $n$ impair ; pour un réel $x$, les cas $x \ge 0$ et $x < 0$ couvrent tous les réels.

**Étape 3 — Conclure.**
Cette méthode s'appelle la disjonction de cas (ou disjonction des cas).

> **Conclusion.** La réponse est « disjonction de cas ».`,
    r`**Étape 1 — Chercher le plus petit candidat.**
L'énoncé affirme que $n^2$ est pair pour tout entier naturel $n$. On teste les entiers dans l'ordre.

**Étape 2 — Tester $n=0$ puis $n=1$.**
Pour $n=0$ : $0^2 = 0$, qui est pair, donc $0$ ne réfute pas l'énoncé. Pour $n=1$ : $1^2 = 1$, qui est impair, donc l'énoncé est faux pour $n=1$.

**Étape 3 — Conclure.**
Comme $0$ ne convient pas et $1$ convient, le plus petit contre-exemple est $1$.

> **Conclusion.** Le plus petit entier naturel qui réfute l'énoncé est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître le point de départ.**
On part d'un résultat connu, $x^2 \ge 0$ pour tout réel $x$, et on en déduit par opérations sur les inégalités que $x^2+1 \ge 1$.

**Étape 2 — Poursuivre la déduction.**
Comme $1 > 0$, on obtient $x^2+1 \ge 1 > 0$, donc $x^2+1 > 0$.

**Étape 3 — Identifier la méthode.**
On a déduit la conclusion directement d'une propriété toujours vraie, sans supposer le contraire ni séparer de cas : c'est une démonstration directe.

> **Conclusion.** La bonne réponse est la proposition C : « Une démonstration directe ».`,
    r`**Étape 1 — Vérifier que les cas couvrent tout le domaine.**
Pour tout réel $x$, soit $x \ge 0$, soit $x < 0$ : les deux cas sont exhaustifs et chacun des deux est traité.

**Étape 2 — Traiter chaque cas.**
Si $x \ge 0$, alors $x^2 = x \times x \ge 0$ (produit de réels positifs). Si $x < 0$, alors $x^2 > 0$. Dans tous les cas, $x^2 \ge 0$.

**Étape 3 — Identifier la méthode.**
Partager ainsi le raisonnement en plusieurs cas s'appelle une disjonction de cas.

> **Conclusion.** La bonne réponse est la proposition B : « Une disjonction de cas ».`,
    r`**Étape 1 — Identifier le procédé de A.**
En A, on suppose une situation contradictoire en elle-même (un entier à la fois pair et impair) : la contradiction obtenue réfute l'hypothèse de départ. C'est un raisonnement par l'absurde.

**Étape 2 — Identifier le procédé de B.**
En B, on suppose $P$ vraie et $Q$ fausse (le cas où l'implication est fausse) et on aboutit à une contradiction : c'est exactement le schéma du raisonnement par l'absurde pour $P \Rightarrow Q$.

**Étape 3 — Écarter C et D.**
C est un exemple qui ne démontre jamais un énoncé universel. D est la démonstration par contraposée.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Supposer qu'un entier est à la fois pair et impair, puis obtenir une contradiction » et la proposition B : « Supposer $P$ vraie et $Q$ fausse pour démontrer $P \Rightarrow Q$, puis aboutir à une contradiction ».`,
    r`**Étape 1 — Décrire le principe.**
On veut montrer qu'une proposition $R$ est vraie. On commence par supposer que $R$ est fausse, c'est-à-dire que $\overline{R}$ est vraie.

**Étape 2 — Chercher la contradiction.**
À partir de $\overline{R}$ et des hypothèses, on mène des déductions jusqu'à obtenir deux affirmations qui se contredisent ; l'hypothèse $\overline{R}$ est donc fausse.

**Étape 3 — Conclure.**
On en déduit que $R$ est vraie : cette méthode est le raisonnement par l'absurde.

> **Conclusion.** La réponse est « absurde ».`,
    r`**Étape 1 — Justifier l'exhaustivité.**
Tout entier $n$ s'écrit $n=2k$ (pair) ou $n=2k+1$ (impair) selon la parité de sa division par $2$. Les deux cas couvrent donc tous les entiers.

**Étape 2 — Vérifier que chaque cas conclut.**
Si $n$ est pair, $n(n+1)$ est pair. Si $n$ est impair, alors $n+1$ est pair, donc le produit $n(n+1)$ est encore pair.

**Étape 3 — Identifier le rôle de la disjonction.**
La disjonction de cas est valable parce que les cas sont exhaustifs et que la propriété est établie dans chacun d'eux. La proposition A le dit correctement.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que tout entier est pair ou impair : les deux cas couvrent tout le domaine ».`,
    r`**Étape 1 — Tester les premiers entiers.**
Pour $n=0$ : $0^2 = 0 \le 2^0 = 1$. Pour $n=1$ : $1^2 = 1 \le 2^1 = 2$. Pour $n=2$ : $2^2 = 4 \le 2^2 = 4$.

**Étape 2 — Trouver le premier échec.**
Pour $n=3$ : $3^2 = 9$ et $2^3 = 8$, donc $9 > 8$ : l'inégalité $n^2 \le 2^n$ est fausse pour $n=3$.

**Étape 3 — Conclure.**
Comme elle est vraie pour $0$, $1$, $2$ et fausse pour $3$, le plus petit contre-exemple est $n=3$.

> **Conclusion.** Le plus petit entier naturel qui réfute l'énoncé est $\boxed{3}$.`,
    r`**Étape 1 — Repérer l'hypothèse contraire.**
Pour montrer que $\sqrt{2}$ n'est pas rationnel, on suppose le contraire : $\sqrt{2}$ est rationnel, donc $\sqrt{2}=p/q$ avec $p$ et $q$ entiers premiers entre eux.

**Étape 2 — Suivre la contradiction.**
On montre alors que $p$ et $q$ sont tous les deux pairs, ce qui contredit l'hypothèse « $p$ et $q$ premiers entre eux » (ils auraient $2$ en commun).

**Étape 3 — Identifier la méthode.**
L'hypothèse contraire conduit à une contradiction : c'est un raisonnement par l'absurde.

> **Conclusion.** La bonne réponse est la proposition C : « Un raisonnement par l'absurde ».`,
    r`**Étape 1 — Valider A.**
Un énoncé « pour tout $x$ » est faux dès qu'un seul $x$ le contredit : un contre-exemple suffit à le réfuter. A est vraie.

**Étape 2 — Valider C et réfuter B.**
La contraposée de $P \Rightarrow Q$ est bien $\overline{Q} \Rightarrow \overline{P}$ : C est vraie. Un exemple ne démontre jamais un énoncé universel (il ne prouve qu'une existence) : B est fausse.

**Étape 3 — Réfuter D.**
Pour démontrer $P \Rightarrow Q$ par l'absurde, on suppose $P$ vraie et $Q$ fausse, c'est-à-dire $P$ et $\overline{Q}$, et non $\overline{P}$ et $Q$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un contre-exemple suffit à réfuter un énoncé commençant par « pour tout » » et la proposition C : « La contraposée de « $P \Rightarrow Q$ » est « $\overline{Q} \Rightarrow \overline{P}$ » ».`,
    r`**Étape 1 — Tester $n=2$ et $n=3$.**
Pour $n=2$ : $2^2-1 = 3$, qui est premier. Pour $n=3$ : $2^3-1 = 7$, qui est premier. Ces deux valeurs ne réfutent pas l'énoncé.

**Étape 2 — Tester $n=4$.**
Pour $n=4$ : $2^4-1 = 16-1 = 15$. Or $15 = 3 \times 5$, donc $15$ n'est pas premier : $n=4$ réfute l'énoncé.

**Étape 3 — Conclure.**
Pour $n=2$ et $n=3$, $2^n-1$ est premier : ces valeurs ne réfutent pas l'énoncé. La première valeur qui le réfute est $n=4$. Le plus petit entier $n \ge 2$ cherché est donc $4$.

> **Conclusion.** Le plus petit entier qui réfute l'énoncé est $\boxed{4}$.`,
    r`**Étape 1 — Identifier l'implication à démontrer.**
On veut montrer $P \Rightarrow Q$ avec $P$ : « $x^2 > 1$ » et $Q$ : « $x > 1$ ou $x < -1$ ».

**Étape 2 — Reconnaître la négation de $Q$ dans l'énoncé.**
La négation de « $x > 1$ ou $x < -1$ » est « $x \le 1$ et $x \ge -1$ », soit $-1 \le x \le 1$. C'est bien $\overline{Q}$ que l'on suppose.

**Étape 3 — Vérifier la conclusion et la méthode.**
De $-1 \le x \le 1$ on déduit $x^2 \le 1$, c'est-à-dire $\overline{P}$. On a donc démontré $\overline{Q} \Rightarrow \overline{P}$ : c'est la contraposée de $P \Rightarrow Q$.

> **Conclusion.** La bonne réponse est la proposition A : « La contraposée ».`,
    r`**Étape 1 — Comprendre le type d'énoncé.**
« Il existe $x \in E$ tel que $P(x)$ » affirme l'existence d'au moins un élément de $E$ qui vérifie $P$.

**Étape 2 — Rôle d'un exemple.**
Donner un exemple précis $x_0 \in E$ tel que $P(x_0)$ soit vraie fournit un témoin de cette existence : l'énoncé est alors démontré.

**Étape 3 — Comparer avec l'universel.**
C'est le contraire d'un énoncé « pour tout $x$ », qui exige une démonstration générale et qu'un seul exemple ne suffit jamais à prouver.

> **Conclusion.** La réponse est « oui » : un seul exemple suffit à démontrer une existence.`,
  ],
  "2nde-logique-p9-s5": [
    r`**Étape 1 — Rappeler les trois temps d'une récurrence.**
Pour démontrer $P(n)$ pour tout $n \ge n_0$, on procède en trois étapes : initialisation, hérédité, conclusion.

**Étape 2 — Identifier l'initialisation.**
L'initialisation consiste à vérifier que la propriété est vraie au premier rang $n_0$ : on vérifie $P(n_0)$.

**Étape 3 — Écarter les autres propositions.**
B décrit le début de l'hérédité ; C est aussi l'hérédité ; D est faux car le premier rang n'est pas toujours $0$ (par exemple $n_0 = 2$ dans un autre exercice).

> **Conclusion.** La bonne réponse est la proposition A : « On vérifie que $P(n_0)$ est vraie ».`,
    r`**Étape 1 — Décrire l'étape en question.**
On se place à un rang $n \ge n_0$ quelconque, on suppose $P(n)$ vraie, puis on démontre que $P(n+1)$ est vraie.

**Étape 2 — Donner le nom de cette étape.**
Le passage de la propriété au rang $n$ à la propriété au rang $n+1$ s'appelle l'hérédité.

**Étape 3 — Situer les autres étapes.**
L'initialisation est la vérification de $P(n_0)$ ; la conclusion affirme que $P(n)$ est vraie pour tout $n \ge n_0$ après les deux premières étapes.

> **Conclusion.** La réponse est « hérédité ».`,
    r`**Étape 1 — Vérifier la propriété au rang $0$.**
Pour $n = 0$ : $2^0 = 1$ et $n+1 = 1$, donc $1 \ge 1$ : la propriété $P(0)$ est vraie.

**Étape 2 — Justifier qu'elle reste vraie pour tout $n \ge 0$.**
Si $2^n \ge n+1$, alors $2^{n+1} = 2 \times 2^n \ge 2(n+1) = 2n+2$, et comme $2n+2 \ge n+2$ pour $n \ge 0$, on obtient $2^{n+1} \ge (n+1)+1$. L'hérédité est vraie.

**Étape 3 — Conclure sur $n_0$.**
Par récurrence, $P(n)$ est vraie pour tout $n \ge 0$. Le plus petit $n_0 \ge 0$ qui convient est donc $0$.

> **Conclusion.** Le rang initial est $\boxed{0}$.`,
    r`**Étape 1 — Comprendre le domaine de l'énoncé.**
L'énoncé porte sur les entiers $n \ge 2$ : le premier rang à vérifier est $n_0 = 2$.

**Étape 2 — Écrire l'initialisation.**
Il faut donc vérifier que $P(2)$ est vraie ; c'est le point de départ de la récurrence.

**Étape 3 — Éliminer les distracteurs.**
A vérifie des rangs qui ne donnent pas $P(2)$ ; C suppose $P(n)$ pour un rang quelconque, ce qui est l'hérédité (et suppose déjà acquis ce qu'on veut montrer) ; D ne vérifie pas le premier rang.

> **Conclusion.** La bonne réponse est la proposition B : « Vérifier $P(2)$ ».`,
    r`**Étape 1 — Valider l'initialisation.**
Une démonstration par récurrence commence par vérifier que la propriété est vraie au rang de départ $n_0$ : proposition A valide.

**Étape 2 — Valider l'hérédité et la conclusion.**
On suppose ensuite $P(n)$ vraie pour un $n \ge n_0$ et on montre $P(n+1)$ : c'est l'hérédité, proposition B valide. Une fois initialisation et hérédité établies, on conclut que $P(n)$ est vraie pour tout $n \ge n_0$ : proposition C valide.

**Étape 3 — Réfuter D.**
Vérifier la propriété pour deux valeurs seulement ne démontre pas l'hérédité : la propriété pourrait très bien devenir fausse au rang suivant.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation : vérifier $P(n_0)$ », la proposition B : « L'hérédité : montrer que $P(n) \Rightarrow P(n+1)$ pour tout $n \ge n_0$ » et la proposition C : « La conclusion : $P(n)$ est vraie pour tout $n \ge n_0$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
La relation $u_{n+1} = 2u_n + 1$ appliquée avec $n=0$ donne $u_1 = 2u_0 + 1 = 2 \times 1 + 1 = 3$.

**Étape 2 — Calculer $u_2$ puis $u_3$.**
Pour $n=1$ : $u_2 = 2u_1 + 1 = 2 \times 3 + 1 = 7$. Pour $n=2$ : $u_3 = 2u_2 + 1 = 2 \times 7 + 1 = 15$.

**Étape 3 — Vérifier.**
On obtient la suite $1, 3, 7, 15$ : chaque terme est bien le double du précédent augmenté de $1$. Donc $u_3 = 15$.

> **Conclusion.** On a $u_3 = \boxed{15}$.`,
    r`**Étape 1 — Énoncer le principe de récurrence.**
Si $P(n_0)$ est vraie et si, pour tout $n \ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout $n \ge n_0$.

**Étape 2 — Appliquer avec $n_0 = 0$.**
Ici l'initialisation est vérifiée en $n_0 = 0$ et l'hérédité est supposée vraie pour tout $n \ge 0$. Les deux hypothèses du principe sont réunies.

**Étape 3 — Conclure.**
On conclut donc que $P(n)$ est vraie pour tout entier $n \ge 0$.

> **Conclusion.** La réponse est « oui » : la propriété est vraie pour tout $n \ge 0$.`,
    r`**Étape 1 — Rappeler le schéma de l'hérédité.**
On doit supposer la propriété au rang $n$ pour un certain $n \ge 1$, puis démontrer la propriété au rang $n+1$.

**Étape 2 — Vérifier l'écriture proposée en A.**
En A, on suppose $1+2+\cdots+n = \frac{n(n+1)}{2}$ et on veut montrer $1+2+\cdots+(n+1) = \frac{(n+1)(n+2)}{2}$. En ajoutant $n+1$ aux deux membres supposés égaux :
$$\frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2}.$$
C'est cohérent.

**Étape 3 — Écarter B, C et D.**
B échange le rang $n$ et le rang $n+1$ ; C est la vérification de l'initialisation en $n=1$ ; D suppose la conclusion au lieu de l'hérédité.

> **Conclusion.** La bonne réponse est la proposition A : « On suppose $1+2+\cdots+n = \frac{n(n+1)}{2}$ et on montre $1+2+\cdots+(n+1) = \frac{(n+1)(n+2)}{2}$ ».`,
    r`**Étape 1 — Reconnaître le principe de récurrence.**
La formulation A est exactement le principe de récurrence du cours : initialisation à $n_0$ et hérédité pour tout $n \ge n_0$ donnent la conclusion pour tout $n \ge n_0$.

**Étape 2 — Vérifier la proposition B.**
L'hérédité démontrée pour tout $n \ge 0$ englobe le cas des $n \ge n_0$ (puisque $n_0 \ge 0$). Avec l'initialisation en $n_0$, on conclut aussi pour tout $n \ge n_0$ : B est valide.

**Étape 3 — Réfuter C et D.**
C vérifie seulement deux rangs : sans hérédité générale, on ne sait rien sur $n_0+2$. D oublie l'initialisation : l'hérédité seule ne démarre rien (une propriété toujours fausse vérifie pourtant l'hérédité).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(n_0)$ est vraie et, pour tout $n \ge n_0$, $P(n) \Rightarrow P(n+1)$ » et la proposition B : « $P(n_0)$ est vraie et, pour tout $n \ge 0$, $P(n) \Rightarrow P(n+1)$, avec $n_0 \ge 0$ ».`,
    r`**Étape 1 — Calculer le membre de gauche pour $n=4$.**
La somme des $4$ premiers entiers impairs est
$$1+3+5+7 = 16.$$

**Étape 2 — Calculer le membre de droite.**
Pour $n=4$, $n^2 = 4^2 = 16$.

**Étape 3 — Conclure.**
Les deux membres valent $16$ : l'égalité est vérifiée au rang $4$. L'initialisation de la récurrence est donc satisfaite pour $n=4$.

> **Conclusion.** La valeur commune des deux membres est $\boxed{16}$.`,
    r`**Étape 1 — Tester les premiers rangs.**
$n=1$ : $2^1 = 2 > 1 = 1^2$, vrai. $n=2$ : $4 > 4$ est faux. $n=3$ : $8 > 9$ est faux. $n=4$ : $16 > 16$ est faux. $n=5$ : $32 > 25$ est vrai.

**Étape 2 — Vérifier que l'hérédité fonctionne à partir de $5$.**
Si $2^n > n^2$, alors $2^{n+1} > 2n^2$. Or $2n^2 - (n+1)^2 = n^2 - 2n - 1$, qui est positif pour $n \ge 5$ (minimum $14$ en $n=5$). Donc $2^{n+1} > (n+1)^2$.

**Étape 3 — Conclure sur $n_0$.**
L'initialisation en $n_0 = 5$ et l'hérédité pour $n \ge 5$ donnent la propriété pour tout $n \ge 5$. Les rangs $2$, $3$, $4$ échouent, donc $n_0 = 5$ est le plus petit possible.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Tester les premières valeurs.**
$n=1$ : $2 > 1$, vrai. $n=2$ : $2^2 = 4$ et $2^2 = 4$ : l'inégalité $4 > 4$ est fausse.

**Étape 2 — Conclure sur l'énoncé universel.**
L'énoncé « pour tout $n \ge 1$, $2^n > n^2$ » est donc faux (il est réfuté par $n=2$). On ne peut pas démontrer une propriété fausse.

**Étape 3 — Vérifier un autre contre-exemple.**
$n=3$ : $8 > 9$ est faux ; $n=4$ : $16 > 16$ est faux. L'énoncé n'est vrai qu'à partir de $n=5$, pas pour tout $n \ge 1$.

> **Conclusion.** La réponse est « non » : on ne peut pas démontrer cet énoncé, qui est faux.`,
    r`**Étape 1 — Tester les petites valeurs.**
$n=0$ : $1 \ge 0$ vrai ; $n=1$ : $2 \ge 1$ vrai ; $n=2$ : $4 \ge 4$ vrai ; $n=3$ : $8 \ge 9$ faux ; $n=4$ : $16 \ge 16$ vrai ; $n=5$ : $32 \ge 25$ vrai.

**Étape 2 — Vérifier l'hérédité à partir de $n=4$.**
Si $2^n \ge n^2$, alors $2^{n+1} \ge 2n^2$. Or $2n^2 - (n+1)^2 = n^2 - 2n - 1 = (n-1)^2 - 2$, qui est positif pour $n \ge 4$ (minimum $7$ en $n=4$). Donc $2^{n+1} \ge (n+1)^2$.

**Étape 3 — Conclure sur le plus petit $n_0$.**
La propriété vaut pour tout $n \ge 4$ par récurrence. Elle est fausse en $n=3$, donc on ne peut pas prendre $n_0 \le 3$. Le plus petit $n_0$ est $4$.

> **Conclusion.** Le rang initial cherché est $\boxed{4}$.`,
    r`**Étape 1 — Analyser l'erreur A.**
L'énoncé porte sur $n \ge 2$ : il faut vérifier $P(2)$ pour démarrer. Vérifier seulement $P(0)$ ne prouve rien sur $P(2)$ (qui peut être fausse) : la démonstration est invalide.

**Étape 2 — Analyser les erreurs B et C.**
B ne démontre le passage $n \to n+1$ qu'au rang $n=5$, alors que l'hérédité doit être établie pour tout $n \ge n_0$ : invalide. C suppose $P(n)$ vraie pour tout $n \ge n_0$, ce qui est précisément la conclusion à démontrer : raisonnement circulaire, invalide.

**Étape 3 — Reconnaître la démarche valide.**
D décrit exactement le principe de récurrence : ce n'est pas une erreur. Les erreurs sont donc A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Vérifier l'initialisation seulement au rang $0$ alors que l'énoncé porte sur $n \ge 2$ », la proposition B : « Ne démontrer l'hérédité que pour le rang $n = 5$ au lieu de tout $n \ge n_0$ » et la proposition C : « Supposer $P(n)$ vraie pour tout $n \ge n_0$ pour démontrer l'hérédité ».`,
    r`**Étape 1 — Écrire l'hypothèse de récurrence.**
On suppose qu'il existe un entier $k$ tel que $4^n - 1 = 3k$, c'est-à-dire que $4^n - 1$ est divisible par $3$.

**Étape 2 — Transformer $4^{n+1}-1$.**
On factorise par $4$ :
$$4^{n+1} - 1 = 4 \times 4^n - 1 = 4(4^n - 1) + 3 = 4 \times 3k + 3 = 3(4k + 1).$$

**Étape 3 — Conclure sur l'hérédité.**
Ainsi $4^{n+1} - 1$ est divisible par $3$. Dans l'écriture $4(4^n-1)+3$, le terme $4(4^n-1)$ est divisible par $3$ par hypothèse et $3$ l'est aussi ; leur somme l'est donc. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $4(4^n-1)$ et $3$ sont divisibles par $3$, donc leur somme aussi ».`,
    r`**Étape 1 — Remplacer $n$ par $2n$ dans la formule.**
On sait que $S_m = \frac{m(m+1)}{2}$ pour tout entier $m \ge 1$. En prenant $m = 2n$ :
$$S_{2n} = \frac{(2n)(2n+1)}{2}.$$

**Étape 2 — Simplifier.**
Le facteur $2$ se simplifie :
$$S_{2n} = \frac{2n(2n+1)}{2} = n(2n+1).$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n=2$ : $S_4 = 1+2+3+4 = 10$ et $n(2n+1) = 2 \times 5 = 10$ : la formule est cohérente.

> **Conclusion.** On a $S_{2n} = \boxed{n(2n+1)}$.`,
    r`**Étape 1 — Localiser le premier rang qui convient.**
On calcule $2^n$ et $n^3$ : pour $n=8$, $256 < 512$ ; pour $n=9$, $512 < 729$ ; pour $n=10$, $1024 > 1000$. Le premier candidat est donc $n_0 = 10$.

**Étape 2 — Vérifier l'hérédité à partir de $n=10$.**
Si $2^n > n^3$, alors $2^{n+1} > 2n^3$. Pour $n \ge 10$, $\left(1+\frac{1}{n}\right)^3 \le 1{,}1^3 = 1{,}331 < 2$, donc $2n^3 > (n+1)^3$ et $2^{n+1} > (n+1)^3$.

**Étape 3 — Conclure sur $n_0$.**
La propriété est donc vraie pour tout $n \ge 10$. Elle est fausse en $n=9$, donc aucun $n_0 \le 9$ ne convient : le plus petit est $10$.

> **Conclusion.** Le rang initial cherché est $\boxed{10}$.`,
    r`**Étape 1 — Valider A.**
A est le principe de récurrence lui-même : initialisation en $n_0$ et hérédité pour tout $n \ge n_0$ donnent la conclusion pour tout $n \ge n_0$. A est vraie.

**Étape 2 — Valider B.**
L'hérédité consiste précisément à supposer $P(n)$ vraie pour un certain $n \ge n_0$ et à démontrer $P(n+1)$. B est vraie.

**Étape 3 — Réfuter C et D.**
C : vérifier deux rangs ne prouve pas l'hérédité (la propriété peut échouer en $n_0+2$). D : une initialisation en $n_0=2$ ne permet de conclure que pour $n \ge 2$, pas pour $n=0$ ni $n=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si l'initialisation est vraie au rang $n_0$ et l'hérédité vraie pour tout $n \ge n_0$, alors $P(n)$ est vraie pour tout $n \ge n_0$ » et la proposition B : « L'hérédité consiste à supposer $P(n)$ vraie pour un certain $n \ge n_0$ et à démontrer $P(n+1)$ ».`,
    r`**Étape 1 — Écrire l'hypothèse de récurrence.**
On suppose que pour un certain $n \ge 1$,
$$1^2+2^2+\cdots+n^2 = \frac{n(n+1)(2n+1)}{6}.$$

**Étape 2 — Ajouter $(n+1)^2$ aux deux membres.**
Pour obtenir le rang $n+1$, on ajoute $(n+1)^2$ à gauche, et on doit montrer que le résultat vaut la formule au rang $n+1$, c'est-à-dire $\frac{(n+1)(n+2)(2n+3)}{6}$.

**Étape 3 — Reconnaître l'égalité à démontrer.**
L'égalité attendue est donc
$$\frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{(n+1)(n+2)(2n+3)}{6}.$$
B ajoute $n^2$ au lieu de $(n+1)^2$ ; C oublie l'ajout ; D écrit une égalité triviale fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{(n+1)(n+2)(2n+3)}{6}$ ».`,
    r`**Étape 1 — Rappeler la portée de la conclusion.**
Le principe de récurrence permet de conclure que $P(n)$ est vraie pour tout $n \ge n_0$, et seulement pour ces rangs.

**Étape 2 — Appliquer avec $n_0 = 2$.**
Avec une initialisation en $n_0 = 2$ et l'hérédité pour $n \ge 2$, on obtient que $P(n)$ est vraie pour tout $n \ge 2$.

**Étape 3 — Répondre à la question.**
Rien ne garantit que $P(0)$ ou $P(1)$ soit vraie : la récurrence ne remonte pas vers les rangs inférieurs à $n_0$. On ne peut donc pas conclure pour tout $n \ge 0$.

> **Conclusion.** La réponse est « non » : on ne peut conclure que pour $n \ge 2$.`,
  ],
};
