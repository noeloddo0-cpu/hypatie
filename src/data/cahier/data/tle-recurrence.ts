import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-recurrence (Raisonnement par récurrence). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-suites-p7-s0": [
    { title: r`Les deux étapes du principe de récurrence`, prompt: r`Quelles étapes sont nécessaires pour conclure qu'une propriété $P(n)$ est vraie pour tout entier $n\ge n_0$ ?`, type: "qcm", options: [r`Il suffit de vérifier la propriété $P(n)$ pour le rang initial $n_0$.`, r`Il suffit de montrer que $P(n)$ entraîne $P(n+1)$ pour tout $n\ge n_0$.`, r`Initialisation et hérédité.`, r`La conclusion finale suffit.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur commune au rang un`, prompt: r`Pour $n=1$, quelle est la valeur commune des deux membres de l'égalité $1+3+\cdots+(2n-1)=n^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Hérédité seule`, prompt: r`L'hérédité seule, sans initialisation, permet-elle de conclure que $P(n)$ est vraie pour tout $n\ge n_0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Rôle des deux étapes`, prompt: r`Parmi les propositions suivantes sur le principe de récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`L'initialisation vérifie $P(n_0)$.`, r`L'hérédité suppose $P(n)$ vraie pour un entier $n\ge n_0$ fixé et démontre $P(n+1)$.`, r`Les deux étapes sont nécessaires pour conclure.`, r`L'initialisation seule prouve que $P(n)$ est vraie pour tout $n\ge n_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Initialisation avec deux puissance n`, prompt: r`Pour la propriété $P(n)$ : $2^n\ge n+1$, quelle est la valeur de $2^n$ au rang initial $n=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Terme ajouté pour la somme des impairs`, prompt: r`Dans la démonstration par récurrence de $1+3+\cdots+(2n-1)=n^2$, quel terme ajoute-t-on au membre de gauche pour passer du rang $n$ au rang $n+1$ ?`, type: "qcm", options: [r`$2n$`, r`$2n+1$`, r`$2n-1$`, r`$n+1$, car le rang augmente de $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur du troisième terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Vérification au rang quatre`, prompt: r`Pour tout $n\ge1$, on a $1+3+\cdots+(2n-1)=n^2$. Pour $n=4$, les deux membres valent-ils $16$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Inégalité de Bernoulli`, prompt: r`Pour l'inégalité de Bernoulli $(1+a)^n\ge 1+na$ avec $a\ge0$ et $n\ge1$, parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'initialisation en $n=1$ donne $(1+a)^1\ge1+a$.`, r`Dans l'hérédité, on multiplie l'inégalité par $1+a$, qui est strictement positif.`, r`On obtient $(1+a)^{n+1}\ge 1+(n+1)a+na^2\ge1+(n+1)a$.`, r`L'hérédité s'obtient en divisant par $1+a$, qui peut être négatif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur du quatrième terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 2.75 }, difficulty: 3 },
    { title: r`Somme des impairs jusqu'à trente-neuf`, prompt: r`En utilisant l'identité $1+3+\cdots+(2n-1)=n^2$, quelle est la valeur de $1+3+\cdots+39$ ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 3 },
    { title: r`Ce que l'hérédité doit démontrer`, prompt: r`Que doit-on démontrer dans l'étape d'hérédité d'une récurrence ?`, type: "qcm", options: [r`$P(n)$ est vraie pour tout entier $n\ge n_0$, sans rien supposer d'autre au départ.`, r`Pour tout $n\ge n_0$, $P(n+1)$ est vraie sans supposer $P(n)$.`, r`Pour un $n\ge n_0$ fixé, $P(n)$ vraie entraîne $P(n+1)$ vraie.`, r`$P(n_0)$ est vraie.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Initialisation de l'inégalité n carré contre deux puissance n`, prompt: r`La propriété $n^2\le 2^n$ est fausse pour $n=3$. Est-elle vraie pour $n=4$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Hérédité et rang fixé`, prompt: r`Parmi les propositions suivantes sur le raisonnement par récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`Si l'hérédité n'est démontrée que pour $n\ge4$, on peut initialiser en $n_0=4$.`, r`Dans l'hérédité, le rang $n\ge n_0$ est fixé et l'on utilise l'hypothèse $P(n)$.`, r`Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, l'inégalité $u_n\le3$ est héréditaire.`, r`L'hérédité permet de déduire $P(n_0)$ de $P(n_0+1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur du cinquième terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$. On admet que $u_n=3-\frac{1}{2^{n-1}}$ pour $n\ge1$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 2.875 }, difficulty: 4 },
    { title: r`Inégalité suffisante dans l'hérédité`, prompt: r`On veut montrer par récurrence que $2^n\ge n^2$ pour tout $n\ge4$. Dans l'hérédité, on suppose $2^n\ge n^2$ et l'on écrit $2^{n+1}=2\times2^n\ge2n^2$. Quelle inégalité suffit alors pour conclure ?`, type: "qcm", options: [r`$2n^2\ge(n+1)^2$`, r`$n^2\ge2(n+1)^2$`, r`$2n\ge n+1$`, r`$n^2+1\ge(n+1)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Une propriété héréditaire mais fausse`, prompt: r`La propriété « $n=n+1$ » est héréditaire : si $n=n+1$, alors en ajoutant $1$ on obtient $n+1=n+2$. Elle est pourtant fausse. Qu'est-ce qui manque pour appliquer le principe de récurrence ?`, type: "qcm", options: [r`L'initialisation : la propriété est fausse au rang de départ.`, r`Rien, cela montre que le principe de récurrence est mis en défaut.`, r`L'hérédité, qui n'est en réalité pas vérifiée pour cette propriété.`, r`La conclusion, qui doit être écrite avant l'hérédité.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inégalité vraie seulement à partir de quatre`, prompt: r`La propriété $2^n\ge n^2$ est-elle vraie pour tout entier $n\ge1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur le raisonnement par récurrence`, prompt: r`Parmi les propositions suivantes sur le raisonnement par récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`Pour montrer $P(n)$ pour tout $n\ge n_0$, on initialise en $n_0$ et on démontre l'hérédité pour tout $n\ge n_0$.`, r`La propriété $n^2\le2^n$ peut être initialisée à $n_0=4$.`, r`Une propriété héréditaire à partir de $n_0$ et vraie en $n_0$ est vraie pour tout $n\ge n_0$.`, r`Vérifier $P(n)$ pour $n=n_0$ et $n=n_0+1$ suffit à conclure pour tout $n\ge n_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Valeur du sixième terme d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=2u_n-1$. On montre par récurrence que $u_n=2^{n+1}+1$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 65 }, difficulty: 6 },
  ],
  "1re-suites-p7-s1": [
    { title: r`Premier domino et initialisation`, prompt: r`Dans l'image de la file de dominos qui illustre la récurrence, que représente la chute du premier domino ?`, type: "qcm", options: [r`L'hérédité, c'est-à-dire le passage d'un rang au suivant.`, r`L'initialisation.`, r`La conclusion finale de la démonstration.`, r`La définition de la suite.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Chute de vingt-quatre dominos`, prompt: r`Une file de $24$ dominos est numérotée de $1$ à $24$. Le domino $1$ tombe et chaque domino $k$ fait tomber le domino $k+1$. Combien de dominos tombent ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Premier domino sans propagation`, prompt: r`Dans l'image des dominos, si le premier domino tombe mais que la règle « le domino $k$ fait tomber le domino $k+1$ » n'est pas vérifiée, peut-on conclure que tous les dominos tombent ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Traduction de l'image des dominos`, prompt: r`Parmi les propositions suivantes sur l'image des dominos qui illustre la récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`Le premier domino qui tombe correspond à l'initialisation $P(n_0)$.`, r`Le fait que chaque domino fasse tomber le suivant correspond à l'hérédité.`, r`La chute de tous les dominos correspond à la conclusion du principe de récurrence.`, r`L'image des dominos montre qu'il suffit de vérifier l'hérédité.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Domino qui suit le septième`, prompt: r`Le domino $1$ tombe et chaque domino $k$ fait tomber le domino $k+1$. Quel est le numéro du domino qui tombe juste après le domino $7$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Si le premier domino ne tombe pas`, prompt: r`Dans l'image des dominos, que se passerait-il si le premier domino ne tombait pas, même si chaque domino est capable de faire tomber le suivant ?`, type: "qcm", options: [r`Aucun domino ne tomberait, car l'initialisation manque.`, r`Tous les dominos tomberaient quand même, car l'hérédité suffit à elle seule.`, r`Seul le premier domino tomberait, les autres restant immobiles.`, r`Cela dépendrait de la longueur de la file de dominos.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Seize dominos numérotés de zéro à quinze`, prompt: r`Une file de dominos est numérotée de $0$ à $15$. Le domino $0$ tombe et chaque domino $k$ fait tomber le domino $k+1$. Combien de dominos tombent ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Chute du domino cinq`, prompt: r`Si chaque domino qui tombe fait tomber le suivant et si le domino $4$ tombe, le domino $5$ tombe-t-il ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Pourquoi une file infinie`, prompt: r`Parmi les propositions suivantes sur le lien entre l'image des dominos et le principe de récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`Avec une file finie, on ne montre la propriété que jusqu'au dernier domino.`, r`Le principe de récurrence conclut pour tout entier $n\ge n_0$, soit une infinité de rangs.`, r`Le passage de $n$ à $n+1$ doit être valable pour tout $n\ge n_0$.`, r`Une file finie suffit pour démontrer la propriété pour tout entier $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Domino qui suit le douzième`, prompt: r`Un rang $n$ correspond à un domino numéroté $n$. Le domino $0$ tombe et chaque domino $n$ qui tombe fait tomber le domino $n+1$. Quel domino tombe forcément quand le domino $12$ tombe ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Domino numérotés de trois à cinquante`, prompt: r`Une file de dominos est numérotée à partir de $n_0=3$. Le domino $3$ tombe et chaque domino $k$ fait tomber le domino $k+1$. Combien de dominos tombent parmi les dominos numérotés de $3$ à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 3 },
    { title: r`Limites de l'image des dominos`, prompt: r`Pourquoi l'image des dominos ne constitue-t-elle pas en elle-même une démonstration mathématique ?`, type: "qcm", options: [r`Parce qu'une expérience physique n'est pas une démonstration.`, r`Parce que le principe de récurrence ne s'applique qu'aux suites définies explicitement.`, r`Parce que les mathématiques interdisent d'utiliser une image ou une analogie.`, r`Parce que la récurrence ne fonctionne que pour le rang initial $n_0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Hérédité sans premier domino`, prompt: r`Dans l'image des dominos, la propriété « le domino $n$ tombe » est-elle héréditaire pour tout $n\ge0$, même si le premier domino ne tombe pas ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Rôles respectifs des dominos`, prompt: r`Parmi les propositions suivantes sur l'image des dominos, lesquelles sont vraies ?`, type: "multi", options: [r`L'hérédité seule ne déclenche aucune chute : il faut l'initialisation.`, r`L'initialisation seule ne propage pas la chute : il faut l'hérédité.`, r`Si l'hérédité ne vaut qu'à partir du domino $5$, il faut vérifier la chute des dominos $1,2,3,4$, ou initialiser en $5$.`, r`Une propriété héréditaire est forcément vraie pour tout $n\ge n_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Domino numérotés de deux à trente`, prompt: r`On aligne des dominos numérotés $0,1,2,\ldots$. Le domino $n_0=2$ tombe et chaque domino $n$ qui tombe fait tomber le domino $n+1$ pour tout $n\ge2$. Combien de dominos tombent entre les indices $2$ et $30$ inclus ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 4 },
    { title: r`Hérédité vraie sans aucun domino qui tombe`, prompt: r`Dans l'image des dominos, la proposition « si le domino $n$ tombe, alors le domino $n+1$ tombe » est vraie pour tout $n\ge0$, mais le domino $0$ ne tombe pas. Que peut-on en déduire ?`, type: "qcm", options: [r`Le domino $1$ tombe forcément, car la proposition s'applique pour $n=0$.`, r`Rien ne garantit qu'un domino tombe, mais la proposition reste vraie.`, r`Tous les dominos tombent, car la proposition est vraie pour tout entier $n\ge0$.`, r`La proposition est fausse, car aucun domino ne tombe.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`À partir du troisième domino`, prompt: r`On considère la propriété $P(n)$ : « le domino $n$ tombe ». On sait que $P(3)$ est vraie et que, pour tout $n\ge3$, $P(n)$ entraîne $P(n+1)$. Que peut-on conclure ?`, type: "qcm", options: [r`Les dominos $0,1,2$ tombent aussi, par récurrence.`, r`Seul le domino $3$ tombe.`, r`Tous les dominos d'indice $n\ge3$ tombent.`, r`Tous les dominos tombent sans exception, y compris ceux d'indice inférieur à $3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Initialisation manquante au rang trois`, prompt: r`On sait seulement que le domino $4$ tombe et que, pour tout $n\ge3$, si le domino $n$ tombe alors le domino $n+1$ tombe. Peut-on conclure que le domino $n$ tombe pour tout $n\ge3$ ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur l'image des dominos`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'image des dominos illustre les deux étapes : initialisation et hérédité.`, r`Une analogie aide à comprendre mais ne remplace pas une démonstration.`, r`Si l'hérédité ne vaut que pour $n\ge5$, il faut vérifier la propriété au rang $5$ au départ.`, r`Dans l'image, l'hérédité signifie que chaque domino tombe indépendamment des autres.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le rang initial`, prompt: r`Un dispositif possède des dominos numérotés de $0$ à $30$. Le domino de rang $n_0$ tombe et chaque domino tombé entraîne le suivant. On constate que $24$ dominos tombent. Quel est le rang initial $n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "1re-suites-p7-s2": [
    { title: r`Les trois temps d'une récurrence`, prompt: r`Quels sont les trois temps obligatoires d'une rédaction par récurrence ?`, type: "qcm", options: [r`Le calcul numérique, la simplification algébrique et la vérification finale.`, r`L'hypothèse, le théorème et le corollaire.`, r`Initialisation, hérédité, conclusion.`, r`La suite, sa raison et son terme initial.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Terme ajouté au rang cinq`, prompt: r`Dans la preuve par récurrence de $1+3+\cdots+(2n-1)=n^2$, quel terme ajoute-t-on au membre de gauche pour passer du rang $n$ au rang $n+1$ lorsque $n=5$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Fixer le rang dans l'hérédité`, prompt: r`Dans l'hérédité d'une récurrence, doit-on commencer par supposer $P(n)$ vraie pour un entier $n\ge n_0$ fixé ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Bonnes pratiques de rédaction`, prompt: r`Parmi les propositions suivantes sur la rédaction d'une démonstration par récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`On fixe un entier $n\ge n_0$ tel que $P(n)$ soit vraie.`, r`On utilise l'hypothèse de récurrence pour transformer l'expression au rang $n+1$.`, r`On termine par une conclusion qui cite le principe de récurrence.`, r`Dans l'hérédité, on suppose que $P(n)$ est vraie pour tout $n\ge n_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Terme ajouté pour la somme des entiers`, prompt: r`Pour démontrer par récurrence que $1+2+\cdots+n=\frac{n(n+1)}{2}$, quel terme ajoute-t-on au membre de gauche pour passer du rang $n$ au rang $n+1$ lorsque $n=9$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Simplification de n carré plus deux n plus un`, prompt: r`Dans l'hérédité de la preuve de $1+3+\cdots+(2n-1)=n^2$, on suppose la formule vraie au rang $n$ et l'on ajoute $2n+1$. À quoi est égal $n^2+(2n+1)$ ?`, type: "qcm", options: [r`$(n+1)^2$`, r`$n^2+1$`, r`$2n^2+1$`, r`$(n-1)^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de l'expression au rang onze`, prompt: r`Dans la preuve de $1+2+\cdots+n=\frac{n(n+1)}{2}$, on obtient au rang $n+1$ l'expression $\frac{(n+1)(n+2)}{2}$. Pour $n=10$, quelle est sa valeur ?`, type: "numeric", answer: { type: "numeric", value: 66 }, difficulty: 2 },
    { title: r`Hérédité sans hypothèse`, prompt: r`Peut-on rédiger l'hérédité en écrivant seulement « soit $n$ un entier quelconque, alors $P(n+1)$ est vraie », sans supposer $P(n)$ ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Erreurs à éviter dans la rédaction`, prompt: r`Parmi les erreurs suivantes dans une rédaction par récurrence, lesquelles faut-il éviter ?`, type: "multi", options: [r`Oublier de fixer le rang $n$ dans l'hérédité.`, r`Ne pas utiliser l'hypothèse de récurrence.`, r`Initialiser la propriété au rang $n_0$ indiqué.`, r`Remplacer $n$ par $n+1$ dans l'hypothèse sans justification.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calcul dans l'hérédité de Bernoulli`, prompt: r`Dans l'hérédité de l'inégalité de Bernoulli, on écrit $(1+a)^{n+1}\ge(1+na)(1+a)$. Pour $n=4$ et $a=0{,}5$, quelle est la valeur de $(1+na)(1+a)$ ?`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 3 },
    { title: r`Terme ajouté pour la somme des carrés`, prompt: r`Dans la preuve par récurrence de $1^2+\cdots+n^2=\frac{n(n+1)(2n+1)}{6}$, quel terme ajoute-t-on au membre de gauche pour passer du rang $n$ au rang $n+1$ lorsque $n=7$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 3 },
    { title: r`Factorisation après ajout du carré`, prompt: r`Dans la preuve de $1^2+\cdots+n^2=\frac{n(n+1)(2n+1)}{6}$, après avoir supposé la formule vraie au rang $n$, quelle expression obtient-on en ajoutant $(n+1)^2$ et en factorisant par $n+1$ ?`, type: "qcm", options: [r`$\frac{n(n+1)(2n+3)}{6}$`, r`$\frac{(n+1)(n+2)(2n+3)}{6}$`, r`$\frac{(n+1)(2n+1)}{6}$`, r`$\frac{(n+1)(n+2)(2n+1)}{6}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Quantificateur dans l'hérédité`, prompt: r`Dans l'hérédité, doit-on démontrer $P(n+1)$ pour tout entier $n\ge n_0$ en supposant $P(n)$ vraie pour tout entier $n\ge n_0$ ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Rédactions incorrectes`, prompt: r`Parmi les propositions suivantes sur la rédaction d'une récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`Fixer un entier $n$ tel que $P(n)$ soit vraie fixe le rang de l'hypothèse.`, r`Affirmer que pour tout $n$ on a $P(n)$ puis $P(n+1)$ suppose ce qu'on veut démontrer.`, r`Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, on prouve $u_n\le3$ en utilisant $u_n\le3$ dans l'hérédité.`, r`La conclusion peut être omise si le calcul est juste.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majoration dans l'hérédité`, prompt: r`Dans l'hérédité de l'inégalité $2^n\ge n+1$, on écrit $2^{n+1}\ge2n+2$. Pour $n=6$, quelle est la valeur de $2n+2$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Somme géométrique au rang suivant`, prompt: r`Dans la preuve par récurrence de $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$ pour $q\ne1$, on ajoute $q^{n+1}$ au membre de gauche. Quelle expression obtient-on après simplification ?`, type: "qcm", options: [r`$\frac{1-q^{n}}{1-q}$`, r`$\frac{1-q^{n+1}}{1-q}+q^{n+1}$, sans simplification possible`, r`$\frac{1-q^{n+2}}{1-q}$`, r`$\frac{1-q^{n+2}}{1+q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Rédaction de l'hérédité d'une somme télescopique`, prompt: r`On veut montrer par récurrence que pour tout $n\ge1$, $\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{n}{n+1}$. Dans l'hérédité, on ajoute $\frac{1}{(n+1)(n+2)}$. Quelle égalité doit-on obtenir ?`, type: "qcm", options: [r`$\frac{n+1}{n+2}$`, r`$\frac{n}{n+2}$`, r`$\frac{n+1}{n+1}$`, r`$\frac{n+2}{n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Vérification au rang trois d'une somme télescopique`, prompt: r`Pour tout $n\ge1$, on a $\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{n}{n+1}$. Pour $n=3$, la somme vaut-elle $\frac34$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la rédaction type`, prompt: r`Parmi les propositions suivantes sur la rédaction d'une démonstration par récurrence, lesquelles sont vraies ?`, type: "multi", options: [r`L'initialisation vérifie la propriété au rang de départ $n_0$.`, r`L'hérédité suppose $P(n)$ pour un $n\ge n_0$ fixé et démontre $P(n+1)$.`, r`Sans conclusion explicite citant le principe de récurrence, la rédaction est incomplète.`, r`Dans l'hérédité, il faut démontrer $P(n+1)$ pour tout $n$ sans jamais utiliser $P(n)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Calcul dans l'hérédité de la somme des cubes`, prompt: r`On démontre par récurrence que $1^3+2^3+\cdots+n^3=\left(\frac{n(n+1)}{2}\right)^2$. Dans l'hérédité, on ajoute $(n+1)^3$ à $\left(\frac{n(n+1)}{2}\right)^2$. Pour $n=4$, quelle valeur obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 225 }, difficulty: 6 },
  ],
  "tle-suites-limites-p2-s0": [
    { title: r`Premiers termes d'une suite`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=u_n+5$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Étapes du principe de récurrence`, prompt: r`Pour démontrer qu'une propriété $P(n)$ est vraie pour tout $n\ge n_0$, le principe de récurrence exige :`, type: "qcm", options: [r`seulement l'initialisation`, r`seulement l'hérédité`, r`l'initialisation et l'hérédité`, r`de vérifier $P(n_0)$, $P(n_0+1)$ et $P(n_0+2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conclusion d'une récurrence`, prompt: r`Si $P(0)$ est vraie et si $P(n)\Rightarrow P(n+1)$ pour tout $n\ge 0$, a-t-on $P(n)$ vraie pour tout $n\ge 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite géométrique de raison 2`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=2u_n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Rôle de l'initialisation`, prompt: r`Dans une démonstration par récurrence, l'étape d'initialisation consiste à :`, type: "qcm", options: [r`vérifier que $P(n_0)$ est vraie`, r`vérifier que $P(n)$ est vraie pour tout $n\ge n_0$`, r`supposer que $P(n)$ est vraie pour un $n\ge n_0$`, r`montrer que $P(n+1)\Rightarrow P(n)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Suite récurrente quadratique`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=u_n^2-1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Hypothèse de l'hérédité`, prompt: r`Dans l'étape d'hérédité d'une récurrence pour $n\ge n_0$, on suppose que :`, type: "qcm", options: [r`$P(n_0)$ est vraie`, r`$P(n+1)$ est vraie pour tout $n\ge n_0$`, r`$P(n)$ est fausse pour tout $n\ge n_0$`, r`$P(n)$ est vraie pour un entier $n\ge n_0$ fixé`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Initialisation fausse`, prompt: r`Si $P(n_0)$ est fausse mais que l'hérédité $P(n)\Rightarrow P(n+1)$ est vraie pour tout $n\ge n_0$, peut-on conclure que $P(n)$ est vraie pour tout $n\ge n_0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Bilan sur le principe`, prompt: r`Cocher les affirmations vraies concernant une propriété $P(n)$ définie pour $n\ge n_0$.`, type: "multi", options: [r`il faut vérifier $P(n_0)$`, r`il faut montrer que $P(n)\Rightarrow P(n+1)$ pour tout $n\ge n_0$`, r`si les deux étapes sont vraies, alors $P(n)$ est vraie pour tout $n\ge n_0$`, r`il suffit de vérifier $P(n_0)$, $P(n_0+1)$ et $P(n_0+2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Conclusion du principe`, prompt: r`Soit $P(n)$ une propriété telle que $P(0)$ est vraie et $P(n)\Rightarrow P(n+1)$ pour tout $n\ge 0$. Laquelle de ces conclusions est correcte ?`, type: "qcm", options: [r`$P(n)$ est vraie seulement pour $n\le 3$`, r`$P(n)$ est vraie pour tout $n\ge 0$`, r`on ne peut pas conclure`, r`$P(n)$ est fausse pour $n$ assez grand`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calcul de $u_5$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=2u_n+1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 63 }, difficulty: 3 },
    { title: r`Hérédité sans initialisation`, prompt: r`Laquelle de ces propriétés $P(n)$ est héréditaire pour tout $n\ge 0$ mais fausse en $n=0$ ?`, type: "qcm", options: [r`$P(n): n\le 3$`, r`$P(n): n=0$`, r`$P(n): n\ge 1$`, r`$P(n): n$ est pair`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Hérédité de $n\le 3$`, prompt: r`La propriété $P(n): n\le 3$ est-elle héréditaire pour tout $n\ge 0$, c'est-à-dire a-t-on $P(n)\Rightarrow P(n+1)$ pour tout $n\ge 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés héréditaires`, prompt: r`Cocher les propriétés $P(n)$ qui sont héréditaires pour tout $n\ge 0$, c'est-à-dire telles que $P(n)\Rightarrow P(n+1)$ pour tout $n\ge 0$.`, type: "multi", options: [r`$P(n): n\ge 1$`, r`$P(n): n\le 3$`, r`$P(n): 2^n\ge 1$`, r`$P(n): n^2\ge n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Terme d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=u_n+2n+1$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Paramètre d'une formule explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=2u_n+a$. On veut que $u_n=3\times 2^n-2$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Choix de l'initialisation`, prompt: r`Pour démontrer par récurrence que $2^n\ge n+1$ pour tout $n\ge 1$, quelle initialisation doit-on vérifier ?`, type: "qcm", options: [r`$P(1): 2^1\ge 1+1$`, r`$P(0): 2^0\ge 0+1$`, r`$P(n)$ pour tout $n\ge 1$`, r`supposer $P(n)$ vraie pour un $n\ge 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inégalité $n^2\ge n$`, prompt: r`A-t-on $n^2\ge n$ pour tout entier $n\ge 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur l'hérédité`, prompt: r`Cocher les affirmations vraies pour une propriété $P(n)$ définie sur $n\ge 0$.`, type: "multi", options: [r`si $P(0)$ est vraie et l'hérédité est vraie, alors $P(n)$ est vraie pour tout $n\ge 0$`, r`pour prouver $P(n)\Rightarrow P(n+1)$, on suppose $P(n)$ vraie pour un $n\ge 0$ fixé`, r`vérifier $P(0)$, $P(1)$ et $P(2)$ suffit à prouver $P(n)$ pour tout $n\ge 0$`, r`une propriété héréditaire peut avoir une initialisation fausse`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Terme d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=3u_n-4$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 83 }, difficulty: 6 },
  ],
  "tle-suites-limites-p2-s1": [
    { title: r`Différence de deux termes consécutifs`, prompt: r`On suppose que $u_n=3n+1$ pour un entier $n\ge 0$ fixé. Quelle est la valeur de $u_{n+1}-u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Début de l'hérédité`, prompt: r`Dans la rédaction type de l'hérédité d'une propriété $P(n)$ définie pour $n\ge n_0$, on commence par :`, type: "qcm", options: [r`choisir une valeur particulière de $n$`, r`vérifier $P(n_0)$`, r`supposer $P(n+1)$ vraie et montrer $P(n)$`, r`fixer un entier $n\ge n_0$ tel que $P(n)$ soit vraie`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Hypothèse de l'hérédité`, prompt: r`Dans l'hérédité d'une récurrence, doit-on supposer $P(n)$ vraie pour un entier $n\ge n_0$ fixé ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul d'un rang suivant`, prompt: r`On suppose que $u_n=4\times 2^n-3$ pour un entier $n\ge 0$ fixé. Quelle est la valeur de $u_{n+1}$ lorsque $n=2$ ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 1 },
    { title: r`Multiplication dans l'hérédité`, prompt: r`Pour démontrer l'hérédité de $P(n): 3^n\ge 1+2n$ pour $n\ge 0$, on suppose $3^n\ge 1+2n$. Quelle inégalité obtient-on en multipliant par $3$ ?`, type: "qcm", options: [r`$3^{n+1}\ge 3+6n$`, r`$3^{n+1}\ge 1+2n+3$`, r`$3^{n+1}\ge 3^{n+1}$`, r`$3^{n+1}\ge 1+2n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Forme de $u_{n+1}$`, prompt: r`On suppose que $u_n=2\times 3^n+1$ pour un entier $n\ge 0$ fixé. On écrit $u_{n+1}=a\times 3^{n+1}+b$. Quelle est la valeur de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Rédaction correcte de l'hérédité`, prompt: r`Quelle rédaction correspond à un début d'hérédité correct pour une propriété $P(n)$ définie pour $n\ge 0$ ?`, type: "qcm", options: [r`Pour $n=0$, $P(0)$ est vraie.`, r`On suppose $P(n)$ vraie pour tout $n\ge 0$.`, r`Soit $n\ge 0$ un entier fixé tel que $P(n)$ soit vraie.`, r`Soit $n\ge 0$ un entier fixé tel que $P(n+1)$ soit vraie.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vérifications finies et hérédité`, prompt: r`Peut-on démontrer l'hérédité en vérifiant séparément $P(1)$, $P(2)$ et $P(3)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Règles de rédaction`, prompt: r`Cocher les règles correctes pour rédiger l'hérédité d'une propriété $P(n)$ définie pour $n\ge n_0$.`, type: "multi", options: [r`on fixe un entier $n\ge n_0$ quelconque`, r`on suppose $P(n)$ vraie`, r`on peut choisir $n=n_0+1$ pour simplifier`, r`on utilise l'hypothèse $P(n)$ pour démontrer $P(n+1)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Inégalité de Bernoulli`, prompt: r`Dans l'hérédité de $(1+x)^n\ge 1+nx$ pour $x\ge 0$, on obtient $(1+x)^{n+1}\ge (1+nx)(1+x)=1+(n+1)x+nx^2$. Pourquoi peut-on conclure que $(1+x)^{n+1}\ge 1+(n+1)x$ ?`, type: "qcm", options: [r`car $nx^2\le 0$`, r`car $nx^2\ge 0$`, r`car $1+x<0$`, r`car $n=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Hérédité d'une suite récurrente`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+3$. On veut démontrer que $u_n=4\times 2^n-3$ pour tout $n\ge 0$. Dans l'hérédité, quelle valeur obtient-on pour $u_{n+1}$ lorsque $n=3$ ?`, type: "numeric", answer: { type: "numeric", value: 61 }, difficulty: 3 },
    { title: r`Divisibilité par 7`, prompt: r`Dans l'hérédité de la propriété « $3^{2n+1}+2^{n+2}$ est divisible par $7$ », on suppose $3^{2n+1}+2^{n+2}=7k$. Quelle écriture permet de conclure pour le rang $n+1$ ?`, type: "qcm", options: [r`$9(3^{2n+1}+2^{n+2})+7\times 2^{n+2}$`, r`$3(3^{2n+1}+2^{n+2})$`, r`$7(3^{2n+1}+2^{n+2})$`, r`$9(3^{2n+1}+2^{n+2})-7\times 2^{n+2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Quantificateur de l'hérédité`, prompt: r`Dans une hérédité, a-t-on le droit de remplacer « pour tout $n\ge n_0$ » par « pour $n=n_0$ » ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bilan sur l'hérédité`, prompt: r`Cocher les affirmations vraies sur l'hérédité d'une propriété $P(n)$ définie pour $n\ge n_0$.`, type: "multi", options: [r`l'hérédité doit être prouvée pour tout entier $n\ge n_0$`, r`il suffit de vérifier l'hérédité au rang $n_0$`, r`l'hypothèse de récurrence doit être utilisée dans la démonstration`, r`une hérédité qui n'utilise pas l'hypothèse est incomplète`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Terme $nx^2$ de Bernoulli`, prompt: r`Dans l'hérédité de $(1+x)^n\ge 1+nx$ pour $x\ge 0$, on développe $(1+nx)(1+x)=1+(n+1)x+nx^2$. Pour $n=3$ et $x=2$, quelle est la valeur de $nx^2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Calcul au rang suivant`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+3$. On admet que $u_n=4\times 2^n-3$. Dans l'hérédité, on calcule $2u_n+3$. Pour $n=4$, quelle valeur obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 4 },
    { title: r`Hypothèse pour une divisibilité`, prompt: r`Pour montrer que $7$ divise $3^{2n+1}+2^{n+2}$ pour tout $n\ge 0$, quelle hypothèse d'hérédité utilise-t-on ?`, type: "qcm", options: [r`il existe $k\in\mathbb{N}$ tel que $3^{2n+1}+2^{n+2}=7k$`, r`$3^{2n+1}+2^{n+2}=7$`, r`$3^{2n+1}+2^{n+2}$ est divisible par $7$ au rang $0$ seulement`, r`$3^{2n+1}+2^{n+2}$ est divisible par $9$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Usage de l'hypothèse`, prompt: r`Dans l'hérédité, si l'on n'utilise jamais l'hypothèse $P(n)$, la démonstration est-elle valable ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Étapes de l'hérédité d'une suite`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+3$. Pour démontrer que $u_n=4\times 2^n-3$ pour tout $n\ge 0$, cocher les étapes correctes de l'hérédité.`, type: "multi", options: [r`on fixe $n\ge 0$ et on suppose $u_n=4\times 2^n-3$`, r`on calcule $u_{n+1}=2u_n+3$`, r`on obtient $u_{n+1}=4\times 2^{n+1}-3$`, r`il suffit de vérifier l'égalité pour $n=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Calcul de la parenthèse`, prompt: r`On suppose $3^{2n+1}+2^{n+2}=7k$ pour un entier $n\ge 0$ fixé. Dans l'hérédité, on écrit $3^{2(n+1)+1}+2^{(n+1)+2}=7(9k-2^{n+2})$. Pour $n=0$, quelle valeur obtient-on pour $9k-2^{n+2}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-suites-p10-s2": [
    { title: r`Première comparaison numérique`, prompt: r`Quelle est la valeur de $2^5-5^2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Initialisation de la récurrence`, prompt: r`Dans la démonstration par récurrence de l'inégalité $n^2\le 2^n$ pour $n\ge 4$, quelle est l'initialisation ?`, type: "qcm", options: [r`$n=0$ : $0\le 1$`, r`$n=2$ : $4\le 4$`, r`$n=4$ : $16\le 16$`, r`$n=5$ : $25\le 32$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cas $n=3$`, prompt: r`Pour $n=3$, a-t-on $n^2\le 2^n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Quotient au rang $4$`, prompt: r`On pose $a_n=\frac{n^2}{2^n}$. Quelle est la valeur de $a_4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Conséquence de l'inégalité`, prompt: r`On pose $a_n=\frac{n^2}{2^n}$. Pour $n\ge 4$, l'inégalité $n^2\le 2^n$ permet d'affirmer que :`, type: "qcm", options: [r`$a_n\le 1$`, r`$a_n\ge 1$`, r`$a_n=1$`, r`$a_n$ tend vers $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dépassement d'une centaine`, prompt: r`Quel est le plus petit entier $n$ tel que $2^n\ge 100$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Inégalité vraie pour tout entier`, prompt: r`Parmi les inégalités suivantes, laquelle est vraie pour tout entier $n\ge 0$ ?`, type: "qcm", options: [r`$2^n\le n$`, r`$n\le 2^n$`, r`$n^2\le 2^n$`, r`$2^n\le n^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majoration du quotient`, prompt: r`La suite $(a_n)$ définie par $a_n=\frac{n^2}{2^n}$ est-elle majorée par $1$ pour tout $n\ge 4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Inégalités pour $n\ge 4$`, prompt: r`Parmi les inégalités suivantes, cocher celles qui sont vraies pour tout entier $n\ge 4$.`, type: "multi", options: [r`$n^2\le 2^n$`, r`$n\le 2^n$`, r`$\frac{n^2}{2^n}\le 1$`, r`$2^n\le n^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul d'une différence`, prompt: r`Quelle est la valeur de $2^6-6^2$ ?`, type: "qcm", options: [r`$16$`, r`$20$`, r`$36$`, r`$28$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil avec le double`, prompt: r`Quel est le plus petit entier $n\ge 4$ tel que $2^n\ge 4n^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Inégalité clé de l'hérédité`, prompt: r`Dans l'hérédité de la démonstration de $n^2\le 2^n$ pour $n\ge 4$, quelle inégalité permet d'obtenir $(n+1)^2\le 2n^2$ ?`, type: "qcm", options: [r`$2n+1\le n^2$`, r`$2n+1\ge n^2$`, r`$n^2\le n+1$`, r`$2^n\le n^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Croissance du quotient inverse`, prompt: r`La suite définie par $u_n=\frac{2^n}{n^2}$ est-elle croissante pour tout $n\ge 4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étapes de la démonstration`, prompt: r`Dans la démonstration par récurrence de $n^2\le 2^n$ pour $n\ge 4$, cocher les étapes correctes.`, type: "multi", options: [r`initialisation : au rang $n=4$, $4^2=16=2^4$`, r`hérédité : on suppose $n^2\le 2^n$ pour un certain $n\ge 4$`, r`on utilise $2n+1\le n^2$ pour $n\ge 4$`, r`on conclut $(n+1)^2\ge 2^{n+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient au rang $8$`, prompt: r`On pose $a_n=\frac{n^2}{2^n}$. Quelle est la valeur de $a_8$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Comparaison avec le cube`, prompt: r`Quel est le plus petit entier $n\ge 1$ tel que $2^n\ge n^3$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Meilleure majoration simple`, prompt: r`On pose $a_n=\frac{n^2}{2^n}$ pour $n\ge 4$. Quel est le plus petit réel $M$ de la liste tel que $a_n\le M$ pour tout $n\ge 4$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac12$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Convergence du quotient`, prompt: r`La suite définie par $a_n=\frac{n^2}{2^n}$ pour $n\ge 4$ est-elle convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les croissances`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`pour tout $n\ge 4$, $n^2\le 2^n$`, r`la suite $\left(\frac{n^2}{2^n}\right)$ est majorée`, r`la suite $\left(\frac{2^n}{n^2}\right)$ tend vers $+\infty$`, r`pour tout $n\ge 0$, $2^n\le n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Seuil face à $100n^2$`, prompt: r`Quel est le plus petit entier $n\ge 4$ tel que $2^n\ge 100\,n^2$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s10": [
    { title: r`Initialisation d'une récurrence double`, prompt: r`Dans une récurrence double pour une suite définie par $u_0$, $u_1$ et $u_{n+2}=f(u_n,u_{n+1})$, on initialise :`, type: "qcm", options: [r`au rang $n_0$ seulement.`, r`aux deux rangs $n_0$ et $n_0+1$.`, r`à aucun rang.`, r`à trois rangs consécutifs.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $F_5$`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_5$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$8$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $F_6$`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_6$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Hypothèse d'une récurrence forte`, prompt: r`Vrai ou faux : dans une récurrence forte, pour démontrer $P(n+1)$, on suppose que $P(k)$ est vraie pour tous les entiers $k$ tels que $n_0\le k\le n$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Principe de la récurrence forte`, prompt: r`Dans une démonstration par récurrence forte, pour établir $P(n+1)$, on utilise :`, type: "qcm", options: [r`seulement $P(n)$.`, r`$P(n)$ et $P(n+1)$.`, r`aucune propriété.`, r`toutes les propriétés $P(k)$ pour $n_0\le k\le n$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur de $F_7$`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_7$ ?`, type: "qcm", options: [r`$13$`, r`$21$`, r`$8$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $F_8$`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_8$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Somme des premiers termes de Fibonacci`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_0+F_1+F_2+F_3+F_4+F_5$ ?`, type: "qcm", options: [r`$11$`, r`$12$`, r`$13$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Premiers termes de Fibonacci`, prompt: r`Vrai ou faux : la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$ vérifie $F_2=1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Calculer $u_2$ avec une récurrence double`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$, $u_1=3$ et $u_{n+2}=2u_{n+1}-u_n$ pour tout $n\ge0$. Combien vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Étape d'hérédité du diviseur premier`, prompt: r`Pour démontrer par récurrence forte que tout entier $n\ge2$ admet un diviseur premier, on écrit $n+1=ab$ avec $2\le a\le n$ lorsque $n+1$ n'est pas premier. On applique alors l'hypothèse de récurrence forte à :`, type: "qcm", options: [r`$n+1$`, r`$a$`, r`$b$`, r`aucun entier.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer $u_3$ avec une récurrence double`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$, $u_1=5$ et $u_{n+2}=3u_{n+1}-2u_n$ pour tout $n\ge0$. Combien vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 3 },
    { title: r`Affirmations sur les récurrences`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une récurrence double utilise deux initialisations et une hérédité portant sur deux rangs consécutifs.`, r`Une récurrence forte suppose la propriété vraie pour tous les rangs de $n_0$ à $n$.`, r`Toute récurrence forte peut se ramener à une initialisation unique sans hypothèse portant sur plusieurs rangs.`, r`La suite de Fibonacci vérifie $F_5=5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur de $F_7$ (vrai ou faux)`, prompt: r`Vrai ou faux : la suite de Fibonacci vérifie $F_7=12$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Calculer $u_3$ pour $u_{n+2}=u_{n+1}+2u_n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$, $u_1=1$ et $u_{n+2}=u_{n+1}+2u_n$ pour tout $n\ge0$. Combien vaut $u_3$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des termes de Fibonacci`, prompt: r`Pour tout entier $n\ge0$, la somme $F_0+F_1+\cdots+F_n$ vaut :`, type: "qcm", options: [r`$F_{n+2}-1$`, r`$F_{n+1}-1$`, r`$F_{n+2}$`, r`$F_{n+1}+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calculer $F_0+\cdots+F_8$`, prompt: r`Soit $(F_n)$ la suite de Fibonacci définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Combien vaut $F_0+F_1+\cdots+F_8$ ?`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 5 },
    { title: r`Propriétés démontrables par récurrence forte`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Tout entier $n\ge2$ possède un diviseur premier.`, r`Tout entier $n\ge2$ s'écrit comme produit de nombres premiers.`, r`Pour tout $n\ge0$, $F_0+F_1+\cdots+F_n=F_{n+2}-1$.`, r`Pour tout $n\ge1$, $F_{2n}$ est pair.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Somme des termes d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+2u_n$ pour tout $n\ge0$. Combien vaut $u_1+u_2+u_3+u_4+u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 6 },
    { title: r`Récurrence forte et diviseur premier`, prompt: r`Dans la démonstration par récurrence forte que tout entier $n\ge2$ possède un diviseur premier, quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'initialisation consiste à vérifier la propriété pour $n=2$.`, r`Si $n+1$ est premier, il est son propre diviseur premier.`, r`Si $n+1=ab$ avec $2\le a\le n$, l'hypothèse de récurrence forte appliquée à $a$ fournit un diviseur premier $p$ de $a$, qui divise aussi $n+1$.`, r`Il suffit de supposer la propriété vraie pour les entiers pairs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-suites-p11-s4": [
    { title: r`Initialisation de $1+3+\cdots+(2n-1)=n^2$`, prompt: r`On veut démontrer par récurrence la propriété $P(n)$ : « $1+3+\cdots+(2n-1)=n^2$ » pour tout entier $n\ge 1$. Quelle valeur commune aux deux membres obtient-on à l'initialisation $n=1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Bernoulli avec $a=2$`, prompt: r`Vrai ou faux : pour $a=2$ et pour tout entier $n\ge 1$, l'inégalité de Bernoulli donne $(1+2)^n\ge 1+2n$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Initialisation pour $n^2\le 2^n$ à partir de $n=4$`, prompt: r`Pour démontrer par récurrence que $n^2\le 2^n$ pour tout $n\ge 4$, laquelle des propriétés suivantes doit-on vérifier à l'initialisation ?`, type: "qcm", options: [r`$0^2\le 2^0$`, r`$1^2\le 2^1$`, r`$3^2\le 2^3$`, r`$4^2\le 2^4$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Somme des $7$ premiers nombres impairs`, prompt: r`En utilisant l'identité $1+3+\cdots+(2n-1)=n^2$, calculer la somme $S=1+3+5+\cdots+13$.`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 1 },
    { title: r`Rôle de l'étape d'hérédité`, prompt: r`Dans un raisonnement par récurrence, que doit-on démontrer à l'étape d'hérédité ?`, type: "qcm", options: [r`La propriété $P(n_0)$ au rang initial.`, r`Pour tout $n\ge n_0$, $P(n)$ implique $P(n+1)$.`, r`La conclusion $P(n)$ pour tout $n\ge n_0$.`, r`La propriété $P(n)$ pour quelques valeurs de $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Borne de Bernoulli pour $(1+0,1)^{10}$`, prompt: r`En appliquant l'inégalité de Bernoulli $(1+a)^n\ge 1+na$ avec $a=0,1$ et $n=10$, quelle valeur minorante obtient-on pour $(1+0,1)^{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Validité de $n^2\le 2^n$ pour $n\ge 4$`, prompt: r`Vrai ou faux : la propriété $n^2\le 2^n$ est vraie pour tout entier $n\ge 4$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Somme des $12$ premiers nombres impairs`, prompt: r`Quelle est la valeur de la somme $S=1+3+5+\cdots+23$, qui correspond à $1+3+\cdots+(2n-1)$ pour $n=12$ ?`, type: "numeric", answer: { type: "numeric", value: 144 }, difficulty: 2 },
    { title: r`Reconnaître les énoncés du formulaire`, prompt: r`Parmi les affirmations suivantes sur la récurrence et l'inégalité de Bernoulli, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $a\ge 0$ et tout $n\ge 1$, $(1+a)^n\ge 1+na$.`, r`Pour tout $n\ge 1$, $1+3+\cdots+(2n-1)=n^2$.`, r`Pour tout $n\ge 4$, $n^2\le 2^n$.`, r`L'étape d'hérédité consiste à vérifier la propriété au rang initial $n_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence $2^n-n^2$ pour $n=5$`, prompt: r`Pour $n=5$, calculer la différence $2^n-n^2$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Bernoulli avec $a=1$ et $n=4$`, prompt: r`En appliquant l'inégalité de Bernoulli avec $a=1$ et $n=4$, quelle valeur obtient-on pour le membre de droite $1+na$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$8$`, r`$16$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Domaine de validité de Bernoulli`, prompt: r`Vrai ou faux : l'inégalité de Bernoulli $(1+a)^n\ge 1+na$ est vraie pour tout réel $a$ et tout entier $n\ge 1$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Somme des $15$ premiers nombres impairs`, prompt: r`Quelle est la valeur de la somme $S=1+3+5+\cdots+29$ ?`, type: "numeric", answer: { type: "numeric", value: 225 }, difficulty: 4 },
    { title: r`Vérifier $n^2\le 2^n$ sur des rangs précis`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$4^2\le 2^4$`, r`$5^2\le 2^5$`, r`$6^2\le 2^6$`, r`$3^2\le 2^3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de $1+3+\cdots+(2n-1)$ pour $n=10$`, prompt: r`Quelle est la valeur de la somme $S=1+3+5+\cdots+19$ ?`, type: "qcm", options: [r`$100$`, r`$90$`, r`$121$`, r`$55$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minorant de Bernoulli pour $(1+0,05)^{20}$`, prompt: r`À l'aide de l'inégalité de Bernoulli $(1+a)^n\ge 1+na$, quelle valeur minorante obtient-on pour $(1+0,05)^{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Structure d'une démonstration par récurrence`, prompt: r`Vrai ou faux : pour démontrer qu'une propriété $P(n)$ est vraie pour tout $n\ge n_0$, il faut vérifier $P(n_0)$ puis montrer que pour tout $n\ge n_0$, $P(n)$ implique $P(n+1)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Différence $2^n-n^2$ pour $n=8$`, prompt: r`Sachant que $n^2\le 2^n$ pour tout $n\ge 4$, calculer la valeur de la différence $2^n-n^2$ pour $n=8$.`, type: "numeric", answer: { type: "numeric", value: 192 }, difficulty: 5 },
    { title: r`Étape d'hérédité pour la somme des impairs`, prompt: r`Pour démontrer par récurrence que $1+3+\cdots+(2n-1)=n^2$ pour tout $n\ge 1$, laquelle des étapes suivantes correspond à l'hérédité ?`, type: "qcm", options: [r`Vérifier que $1^2=1$.`, r`Vérifier que $1+3+\cdots+(2n-1)=n^2$ pour $n=2$ seulement.`, r`Supposer $1+3+\cdots+(2n-1)=n^2$ pour un certain $n\ge 1$, puis montrer $1+3+\cdots+(2n+1)=(n+1)^2$.`, r`Vérifier l'égalité pour $n=10$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur la récurrence et Bernoulli`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $a=0$ et $n\ge 1$, l'inégalité de Bernoulli donne $(1+0)^n\ge 1+n\times 0$.`, r`Pour tout $n\ge 1$, $1+3+\cdots+(2n-1)=n^2$.`, r`Pour tout $n\ge 0$, on a $n^2\le 2^n$.`, r`Si $P(n_0)$ est vraie et si $P(n)$ implique $P(n+1)$ pour tout $n\ge n_0$, alors $P(n)$ est vraie pour tout $n\ge n_0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s6": [
    { title: r`Membre de droite de Bernoulli`, prompt: r`Dans l'inégalité de Bernoulli $(1+x)^n\ge 1+nx$, quelle est la valeur de $1+nx$ pour $n=4$ et $x=2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Étapes du principe de récurrence`, prompt: r`Le principe de récurrence comporte :`, type: "qcm", options: [r`seulement l'initialisation`, r`seulement l'hérédité`, r`l'initialisation et la conclusion`, r`l'initialisation, l'hérédité et la conclusion`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Somme géométrique`, prompt: r`Pour $q\ne 1$, a-t-on $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$ pour tout $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Bernoulli au rang 0`, prompt: r`Pour $x=1$ et $n=0$, quelle est la valeur de $(1+x)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Énoncé de Bernoulli`, prompt: r`L'inégalité de Bernoulli affirme que pour tout $n\in\mathbb{N}$ et tout $x\ge 0$ :`, type: "qcm", options: [r`$(1+x)^n\le 1+nx$`, r`$(1+x)^n\ge 1+nx$`, r`$(1+x)^n=1+nx$`, r`$(1+x)^n\ge 1+n^2x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des puissances de 2`, prompt: r`Pour $q=2$ et $n=3$, quelle est la valeur de $1+q+\cdots+q^n$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Hérédité de Bernoulli`, prompt: r`Dans la démonstration par récurrence de $(1+x)^n\ge 1+nx$ pour $x\ge 0$, l'hérédité consiste à :`, type: "qcm", options: [r`supposer l'inégalité vraie au rang $n$ et montrer l'inégalité au rang $n+1$`, r`vérifier l'inégalité pour $n=0$`, r`vérifier l'inégalité pour tout $n$`, r`supposer $x<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Portée de l'hérédité`, prompt: r`L'étape d'hérédité d'une récurrence pour $n\ge n_0$ doit-elle être démontrée pour tout $n\ge n_0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de Bernoulli`, prompt: r`Cocher les affirmations vraies sur l'inégalité de Bernoulli.`, type: "multi", options: [r`elle est vraie au rang $n=0$`, r`si $(1+x)^n\ge 1+nx$ et $x\ge 0$, alors $(1+x)^{n+1}\ge (1+nx)(1+x)$`, r`on a $(1+nx)(1+x)=1+(n+1)x+nx^2$`, r`elle est fausse pour $x=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Formule de la somme géométrique`, prompt: r`Pour $q\ne 1$, la somme $1+q+\cdots+q^n$ vaut :`, type: "qcm", options: [r`$\frac{1-q^n}{1-q}$`, r`$(n+1)q$`, r`$\frac{1-q^{n+1}}{1-q}$`, r`$\frac{q^{n+1}-1}{1+q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des puissances de 3`, prompt: r`Pour $q=3$ et $n=2$, quelle est la valeur de $1+q+\cdots+q^n$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Hérédité de la somme géométrique`, prompt: r`Dans la démonstration par récurrence de la formule de la somme géométrique, on passe de $S_n$ à $S_{n+1}$ en utilisant :`, type: "qcm", options: [r`$S_{n+1}=S_n-q^{n+1}$`, r`$S_{n+1}=(n+1)q$`, r`$S_{n+1}=qS_n$`, r`$S_{n+1}=S_n+q^{n+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Bernoulli pour $x=0$`, prompt: r`L'égalité $(1+x)^n\ge 1+nx$ est-elle vraie pour $x=0$ et tout $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la somme géométrique`, prompt: r`Cocher les affirmations vraies sur la somme $S_n=1+q+\cdots+q^n$.`, type: "multi", options: [r`pour $q\ne 1$, $S_n=\frac{1-q^{n+1}}{1-q}$`, r`pour $q=1$, $S_n=n+1$`, r`pour $q\ne 1$, $S_n=\frac{1-q^n}{1-q}$`, r`l'égalité pour $q\ne 1$ se démontre par récurrence`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Puissance de 4`, prompt: r`Pour $x=3$ et $n=2$, quelle est la valeur de $(1+x)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Membre de droite avec $x=1/2$`, prompt: r`Dans l'inégalité de Bernoulli, quelle est la valeur de $1+nx$ pour $x=\frac12$ et $n=4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Bernoulli appliqué numériquement`, prompt: r`Pour $x=0{,}5$ et $n=2$, l'inégalité de Bernoulli donne :`, type: "qcm", options: [r`$(1{,}5)^2\le 2$`, r`$(1{,}5)^2\ge 2$`, r`$(1{,}5)^2\le 1{,}5$`, r`$(1{,}5)^2\ge 2{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas $q=1$ dans la formule`, prompt: r`Pour $q=1$, la formule $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$ est-elle définie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Étapes d'une récurrence`, prompt: r`Cocher les étapes correctes d'une démonstration par récurrence.`, type: "multi", options: [r`vérifier $P(n_0)$`, r`vérifier $P(n)$ pour $n=n_0+1$ seulement`, r`supposer $P(n)$ vraie pour un $n\ge n_0$ fixé`, r`démontrer $P(n+1)$ en utilisant $P(n)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Bernoulli avec $x=1$`, prompt: r`En appliquant l'inégalité de Bernoulli avec $x=1$ et $n=5$, quelle est la valeur du membre de droite $1+nx$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-suites-p7-s0": [
    r`**Étape 1 — Rappeler le principe de récurrence.**
Soit $n_0\in\mathbb{N}$ et $P(n)$ une propriété portant sur les entiers $n\ge n_0$. Pour conclure que $P(n)$ est vraie pour tout $n\ge n_0$, il faut démontrer deux étapes : l'initialisation $P(n_0)$, puis l'hérédité.

**Étape 2 — Écarter les propositions incomplètes.**
La proposition A ne garde que l'initialisation : elle ne permet pas de propager la propriété. La proposition B ne garde que l'hérédité : or la propriété « $n=n+1$ » est héréditaire tout en étant fausse. Enfin, la conclusion seule ne démontre rien.

**Étape 3 — Choisir la bonne réponse.**
Les deux étapes sont indispensables pour que le principe de récurrence s'applique, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Initialisation et hérédité. ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
Pour $n=1$, le dernier terme vaut $2\times1-1=1$. La somme $1+3+\cdots+(2n-1)$ se réduit donc à un seul terme, égal à $1$.

**Étape 2 — Calculer le membre de droite.**
On remplace $n$ par $1$ dans $n^2$ : on obtient $1^2=1$.

**Étape 3 — Comparer et conclure.**
Les deux membres valent $1$ : l'initialisation de la propriété est vraie au rang $1$. C'est le premier domino de la démonstration ; il reste ensuite à établir l'hérédité pour conclure pour tout $n\ge1$.

> **Conclusion.** La valeur commune est $\boxed{1}$.`,
    r`**Étape 1 — Identifier le rôle de l'initialisation.**
L'initialisation consiste à vérifier que $P(n_0)$ est vraie : c'est le point de départ de la récurrence, le premier domino qui tombe.

**Étape 2 — Identifier le rôle de l'hérédité.**
L'hérédité affirme que, pour tout $n\ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie. Elle permet seulement de propager une vérité déjà acquise au rang $n_0$.

**Étape 3 — Donner un contre-exemple.**
La propriété $P(n)$ : « $n=n+1$ » est héréditaire, car en ajoutant $1$ aux deux membres on obtient $n+1=n+2$. Pourtant $P(n)$ est fausse pour tout entier $n$. Sans initialisation, on ne peut donc rien conclure. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
L'initialisation consiste précisément à vérifier que la propriété est vraie au rang de départ $n_0$ : la proposition A est vraie.

**Étape 2 — Justifier B et C.**
Dans l'hérédité, on fixe un entier $n\ge n_0$ pour lequel on suppose $P(n)$ vraie, puis on démontre $P(n+1)$ : B est vraie. L'initialisation fournit le premier rang et l'hérédité propage la vérité de proche en proche ; les deux étapes sont donc nécessaires : C est vraie.

**Étape 3 — Réfuter D.**
L'initialisation seule ne renseigne que sur le rang $n_0$. Par exemple, la propriété « $n=n_0$ » est vraie en $n_0$ mais fausse pour $n>n_0$. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation vérifie $P(n_0)$. », la proposition B : « L'hérédité suppose $P(n)$ vraie pour un entier $n\ge n_0$ fixé et démontre $P(n+1)$. » et la proposition C : « Les deux étapes sont nécessaires pour conclure. ».`,
    r`**Étape 1 — Remplacer n par le rang initial.**
Pour $n=0$, la puissance figurant dans la propriété vaut
$$2^0=1.$$

**Étape 2 — Vérifier l'autre membre.**
Le membre de droite est $n+1=0+1=1$. On a donc bien $2^0\ge 0+1$, c'est-à-dire $1\ge1$.

**Étape 3 — Conclure.**
L'initialisation au rang $0$ est vérifiée. La valeur de $2^n$ en ce rang initial est donc $1$.

> **Conclusion.** La valeur au rang initial est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la somme au rang n+1.**
Au rang $n+1$, la somme des nombres impairs s'écrit
$$1+3+\cdots+(2n-1)+(2n+1).$$
Elle contient un terme de plus que la somme au rang $n$.

**Étape 2 — Identifier le terme ajouté.**
Le dernier terme au rang $n$ est $2n-1$. Le dernier terme au rang $n+1$ est $2(n+1)-1=2n+1$. Le terme ajouté est donc l'entier impair qui suit $2n-1$.

**Étape 3 — Choisir la bonne réponse.**
Le terme ajouté est $2n+1$, ce qui correspond à la proposition B. La valeur $2n$ est paire, $2n-1$ est déjà présent et $n+1$ n'est pas le terme impair attendu.

> **Conclusion.** La bonne réponse est la proposition B : « $2n+1$ ».`,
    r`**Étape 1 — Calculer le terme d'indice un.**
La relation $u_{n+1}=\frac{u_n+3}{2}$ appliquée à $n=0$ donne
$$u_1=\frac{u_0+3}{2}=\frac{1+3}{2}=2.$$

**Étape 2 — Calculer le terme d'indice deux.**
On applique la même relation à $n=1$ :
$$u_2=\frac{u_1+3}{2}=\frac{2+3}{2}=\frac52=2{,}5.$$

**Étape 3 — Conclure.**
Le terme demandé vaut donc $2{,}5$. On vérifie que la suite se rapproche de $3$ : $u_0=1$, $u_1=2$, $u_2=2{,}5$.

> **Conclusion.** La valeur de ce terme est $\boxed{2,5}$.`,
    r`**Étape 1 — Calculer le membre de gauche.**
Pour $n=4$, la somme des nombres impairs de $1$ à $2\times4-1=7$ vaut
$$1+3+5+7=16.$$

**Étape 2 — Calculer le membre de droite.**
Le membre de droite de l'identité est $n^2$, soit
$$4^2=16.$$

**Étape 3 — Comparer.**
Les deux membres valent $16$ : l'égalité est bien vérifiée au rang $4$. Cela confirme la formule, sans pour autant remplacer la démonstration par récurrence.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour $n=1$, le membre de gauche vaut $(1+a)^1=1+a$ et le membre de droite vaut $1+1\times a=1+a$. L'initialisation est donc vraie : A est vraie.

**Étape 2 — Justifier B et C.**
Soit $n\ge1$ tel que $(1+a)^n\ge1+na$. Comme $a\ge0$, on a $1+a\ge1>0$ : multiplier l'inégalité par $1+a$ conserve son sens (B). On obtient
$$(1+a)^{n+1}\ge(1+na)(1+a)=1+(n+1)a+na^2\ge1+(n+1)a,$$
car $na^2\ge0$. L'hérédité est démontrée : C est vraie.

**Étape 3 — Réfuter D.**
Pour $a\ge0$, le nombre $1+a$ est strictement positif et ne peut jamais être négatif. De plus, diviser par $1+a$ donnerait une minoration de $(1+a)^n$, pas de $(1+a)^{n+1}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation en $n=1$ donne $(1+a)^1\ge1+a$. », la proposition B : « Dans l'hérédité, on multiplie l'inégalité par $1+a$, qui est strictement positif. » et la proposition C : « On obtient $(1+a)^{n+1}\ge 1+(n+1)a+na^2\ge1+(n+1)a$. ».`,
    r`**Étape 1 — Calculer le terme d'indice un.**
On part de $u_0=1$ et on applique $u_{n+1}=\frac{u_n+3}{2}$ pour $n=0$ :
$$u_1=\frac{1+3}{2}=2.$$

**Étape 2 — Calculer le terme d'indice deux.**
Pour $n=1$, on obtient
$$u_2=\frac{2+3}{2}=\frac52=2{,}5.$$

**Étape 3 — Calculer le terme d'indice trois.**
Pour $n=2$, on trouve
$$u_3=\frac{2{,}5+3}{2}=\frac{5{,}5}{2}=2{,}75.$$
La suite se rapproche bien de $3$ : $1$, puis $2$, puis $2{,}5$, puis $2{,}75$.

> **Conclusion.** La valeur de ce terme est $\boxed{2,75}$.`,
    r`**Étape 1 — Identifier le rang n.**
Le dernier terme de la somme est $39$. On le compare à l'écriture $2n-1$ du dernier terme de la somme des $n$ premiers impairs :
$$2n-1=39\quad\text{donc}\quad 2n=40\quad\text{et}\quad n=20.$$

**Étape 2 — Appliquer l'identité.**
D'après $1+3+\cdots+(2n-1)=n^2$, la somme demandée vaut
$$20^2=400.$$

**Étape 3 — Vérifier.**
La somme comporte $20$ termes, et la moyenne du premier et du dernier vaut $\frac{1+39}{2}=20$. Le produit $20\times20=400$ confirme le résultat.

> **Conclusion.** La somme demandée vaut $\boxed{400}$.`,
    r`**Étape 1 — Énoncer ce que traduit l'hérédité.**
L'hérédité consiste à démontrer que, pour tout entier $n\ge n_0$, la vérité de $P(n)$ entraîne celle de $P(n+1)$. On fixe donc un rang $n\ge n_0$ et l'on suppose $P(n)$ vraie pour ce seul rang.

**Étape 2 — Écarter les autres propositions.**
La proposition A énonce la conclusion que l'on veut atteindre, pas l'étape à démontrer. La proposition B omet l'hypothèse $P(n)$ : sans elle, il n'y a pas d'hérédité. La proposition D correspond à l'initialisation, pas à l'hérédité.

**Étape 3 — Choisir la bonne réponse.**
La proposition C traduit exactement l'implication attendue, avec un rang $n$ fixé.

> **Conclusion.** La bonne réponse est la proposition C : « Pour un $n\ge n_0$ fixé, $P(n)$ vraie entraîne $P(n+1)$ vraie. ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
Pour $n=4$, on a
$$n^2=4^2=16.$$

**Étape 2 — Calculer le membre de droite.**
La puissance de $2$ vaut
$$2^n=2^4=16.$$

**Étape 3 — Comparer.**
On a bien $16\le16$ : l'inégalité $n^2\le2^n$ est vérifiée au rang $4$. C'est le rang initial naturel de cette inégalité, puisqu'elle est fausse au rang $3$ avec $9>8$, et qu'elle reste vraie pour tous les rangs suivants par hérédité.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
L'hérédité n'est démontrée que pour $n\ge4$. Le principe de récurrence s'applique alors avec $n_0=4$ : on initialise la propriété à ce rang. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Dans l'hérédité, on fixe un rang $n\ge n_0$, on suppose $P(n)$ vraie pour ce rang et l'on démontre $P(n+1)$ : B est vraie. Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, si $u_n\le3$, alors
$$u_{n+1}=\frac{u_n+3}{2}\le\frac{3+3}{2}=3,$$
donc l'inégalité $u_n\le3$ est héréditaire : C est vraie.

**Étape 3 — Réfuter D.**
L'hérédité permet de passer de $P(n)$ à $P(n+1)$, jamais de $P(n+1)$ à $P(n)$. On ne peut donc pas déduire $P(n_0)$ de $P(n_0+1)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si l'hérédité n'est démontrée que pour $n\ge4$, on peut initialiser en $n_0=4$. », la proposition B : « Dans l'hérédité, le rang $n\ge n_0$ est fixé et l'on utilise l'hypothèse $P(n)$. » et la proposition C : « Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, l'inégalité $u_n\le3$ est héréditaire. ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=4$, l'expression $u_n=3-\frac{1}{2^{n-1}}$ donne
$$u_4=3-\frac{1}{2^{4-1}}=3-\frac{1}{2^3}.$$

**Étape 2 — Calculer la valeur.**
Comme $2^3=8$, on obtient
$$u_4=3-\frac18=\frac{24}{8}-\frac18=\frac{23}{8}=2{,}875.$$

**Étape 3 — Vérifier par la relation de récurrence.**
On avait $u_3=2{,}75$, et
$$u_4=\frac{u_3+3}{2}=\frac{2{,}75+3}{2}=\frac{5{,}75}{2}=2{,}875.$$
Les deux calculs concordent.

> **Conclusion.** La valeur de ce terme est $\boxed{2{,}875}$.`,
    r`**Étape 1 — Relier les deux rangs.**
On suppose $2^n\ge n^2$. En multipliant par $2$, on obtient
$$2^{n+1}=2\times2^n\ge2n^2.$$
Pour conclure $2^{n+1}\ge(n+1)^2$, il suffit donc de démontrer l'inégalité $2n^2\ge(n+1)^2$.

**Étape 2 — Vérifier cette inégalité pour n supérieur ou égal à quatre.**
On calcule la différence :
$$2n^2-(n+1)^2=2n^2-n^2-2n-1=n^2-2n-1=(n-1)^2-2.$$
Or, pour $n\ge4$, on a $(n-1)^2\ge9$, donc $(n-1)^2-2\ge7>0$. L'inégalité $2n^2\ge(n+1)^2$ est bien vraie.

**Étape 3 — Choisir la bonne réponse.**
La proposition A fournit exactement l'inégalité suffisante. Les autres propositions ne permettent pas de passer de $2n^2$ à $(n+1)^2$, ou sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $2n^2\ge(n+1)^2$ ».`,
    r`**Étape 1 — Vérifier l'hérédité.**
Supposons que $P(n)$ soit vraie, c'est-à-dire $n=n+1$. En ajoutant $1$ aux deux membres, on obtient $n+1=n+2$, ce qui est exactement $P(n+1)$. La propriété est donc bien héréditaire.

**Étape 2 — Examiner l'initialisation.**
Au rang de départ $n_0$, la propriété affirme $n_0=n_0+1$, ce qui équivaut à $0=1$ et est faux pour tout entier $n_0$. L'initialisation n'est donc jamais vérifiée.

**Étape 3 — Conclure.**
Le principe de récurrence exige à la fois l'initialisation et l'hérédité. Ici, l'hérédité seule ne permet pas de conclure puisque le point de départ manque. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « L'initialisation : la propriété est fausse au rang de départ. ».`,
    r`**Étape 1 — Tester au rang trois.**
Pour $n=3$, le membre de gauche vaut
$$2^3=8,$$
tandis que le membre de droite vaut
$$3^2=9.$$
On a donc $8<9$, et la propriété $2^n\ge n^2$ est fausse au rang $3$.

**Étape 2 — Interpréter le contre-exemple.**
Pour prouver que la propriété est vraie pour tout entier $n\ge1$, il faudrait qu'elle soit vraie à chaque rang. Un seul contre-exemple suffit donc à montrer que l'énoncé « pour tout $n\ge1$ » est faux.

**Étape 3 — Conclure.**
La propriété devient vraie à partir de $n=4$ et reste vraie ensuite, mais elle n'est pas vraie pour tout $n\ge1$ puisque le rang $3$ échoue. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Pour démontrer $P(n)$ pour tout $n\ge n_0$, le principe de récurrence demande l'initialisation en $n_0$, puis l'hérédité pour tout $n\ge n_0$. La proposition A est vraie.

**Étape 2 — Justifier B et C.**
Pour $n_0=4$, l'initialisation de $n^2\le2^n$ s'écrit $4^2=16\le16=2^4$ : elle est vraie, et l'hérédité fonctionne pour tout $n\ge4$. On peut donc initialiser à $n_0=4$ : B est vraie. La proposition C est l'énoncé même du principe de récurrence : elle est vraie.

**Étape 3 — Réfuter D.**
Vérifier deux rangs ne suffit pas. La propriété $n^2\le2^n$ est vraie aux rangs $1$ et $2$ ($1\le2$ et $4\le4$), mais fausse au rang $3$ puisque $9>8$. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour montrer $P(n)$ pour tout $n\ge n_0$, on initialise en $n_0$ et on démontre l'hérédité pour tout $n\ge n_0$. », la proposition B : « La propriété $n^2\le2^n$ peut être initialisée à $n_0=4$. » et la proposition C : « Une propriété héréditaire à partir de $n_0$ et vraie en $n_0$ est vraie pour tout $n\ge n_0$. ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=0$, la formule $2^{n+1}+1$ donne
$$2^{0+1}+1=2+1=3=u_0.$$
L'initialisation est donc vraie au rang $0$.

**Étape 2 — Vérifier l'hérédité.**
Soit $n\ge0$ tel que $u_n=2^{n+1}+1$. Alors, par la relation de récurrence,
$$u_{n+1}=2u_n-1=2\left(2^{n+1}+1\right)-1=2^{n+2}+2-1=2^{n+2}+1.$$
La propriété est donc héréditaire.

**Étape 3 — Calculer le terme demandé.**
La formule est ainsi établie pour tout $n\ge0$. Pour $n=5$,
$$u_5=2^{5+1}+1=2^6+1=64+1=65.$$

> **Conclusion.** La valeur de ce terme est $\boxed{65}$.`,
  ],
  "1re-suites-p7-s1": [
    r`**Étape 1 — Décrire l'image.**
Dans une file de dominos alignés, le premier domino tombe, puis chaque domino qui tombe fait tomber le suivant. Si les deux conditions sont réunies, toute la file finit par tomber.

**Étape 2 — Faire le parallèle avec la récurrence.**
La chute du premier domino fournit le point de départ : elle correspond à l'initialisation, c'est-à-dire à la vérification de $P(n_0)$. Le fait que chaque domino entraîne le suivant correspond à l'hérédité.

**Étape 3 — Choisir la bonne réponse.**
La chute du premier domino représente donc l'initialisation, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « L'initialisation. ».`,
    r`**Étape 1 — Identifier l'initialisation.**
Le domino $1$ tombe : c'est le point de départ de la propagation, l'équivalent de la vérification de $P(n_0)$.

**Étape 2 — Propager la chute.**
La règle indique que chaque domino $k$ fait tomber le domino $k+1$. On obtient donc successivement la chute des dominos
$$1,\ 2,\ 3,\ \ldots,\ 24.$$

**Étape 3 — Conclure.**
Tous les dominos de la file, du premier au dernier, tombent. Le nombre de dominos qui tombent est donc égal à la taille de la file.

> **Conclusion.** Tous les dominos tombent, soit $\boxed{24}$ dominos.`,
    r`**Étape 1 — Analyser la situation décrite.**
Le premier domino tombe bien, ce qui correspond à l'initialisation. En revanche, la règle de propagation n'est pas vérifiée : un domino qui tombe ne fait pas forcément tomber le suivant.

**Étape 2 — En déduire la conséquence.**
Sans hérédité, la chute du premier domino ne se transmet pas. Les dominos $2$, $3$, etc. restent donc debout, même si le domino $1$ est tombé.

**Étape 3 — Conclure.**
On ne peut pas affirmer que tous les dominos tombent : il manque le mécanisme de propagation. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le premier domino qui tombe joue le rôle du point de départ : il correspond à l'initialisation $P(n_0)$ (A). Le passage d'un domino au suivant, lorsque chaque domino qui tombe fait tomber le sien, correspond à l'hérédité (B).

**Étape 2 — Justifier C.**
Si la propriété est vraie au rang initial et si elle se transmet de chaque rang au rang suivant, le principe de récurrence assure qu'elle est vraie pour tout $n\ge n_0$. Dans l'image, tous les dominos tombent : C est vraie.

**Étape 3 — Réfuter D.**
L'hérédité seule ne suffit pas : sans la chute du premier domino, aucun mouvement ne démarre. Il faut aussi l'initialisation. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le premier domino qui tombe correspond à l'initialisation $P(n_0)$. », la proposition B : « Le fait que chaque domino fasse tomber le suivant correspond à l'hérédité. » et la proposition C : « La chute de tous les dominos correspond à la conclusion du principe de récurrence. ».`,
    r`**Étape 1 — Appliquer la règle de propagation.**
La règle dit que chaque domino $k$ qui tombe fait tomber le domino $k+1$. En prenant $k=7$, on voit que le domino $7$ fait tomber le domino $8$.

**Étape 2 — Vérifier la cohérence.**
Les dominos tombent dans l'ordre de leurs numéros : $1$, puis $2$, puis $3$, et ainsi de suite. Le domino qui suit immédiatement le domino $7$ dans cette propagation est donc bien le domino $8$.

**Étape 3 — Conclure.**
Le numéro demandé est $8$. C'est l'application directe de l'hérédité de l'image des dominos au rang $7$.

> **Conclusion.** Le domino qui tombe ensuite porte le numéro $\boxed{8}$.`,
    r`**Étape 1 — Analyser le rôle de l'initialisation.**
Pour que la chaîne de chutes démarre, il faut qu'un premier domino tombe. Ici, le premier domino ne tombe pas : rien ne lance la propagation.

**Étape 2 — Analyser la règle de propagation.**
La phrase « chaque domino fait tomber le suivant » est une implication : si le domino $n$ tombe, alors le domino $n+1$ tombe. Cette implication est vraie, mais elle ne déclenche aucune chute par elle-même : il faut qu'un domino tombe pour l'activer.

**Étape 3 — Choisir la bonne réponse.**
Sans premier domino qui tombe, aucun domino ne tombe. La proposition A décrit correctement cette situation.

> **Conclusion.** La bonne réponse est la proposition A : « Aucun domino ne tomberait, car l'initialisation manque. ».`,
    r`**Étape 1 — Compter les dominos de la file.**
Les dominos sont numérotés de $0$ à $15$. Le nombre de dominos est donc
$$15-0+1=16.$$

**Étape 2 — Identifier l'initialisation.**
Le domino $0$ tombe : c'est le point de départ de la propagation, l'équivalent de l'initialisation de la propriété au rang $n_0=0$.

**Étape 3 — Propager la chute.**
Chaque domino $k$ qui tombe fait tomber le domino $k+1$. Par conséquent, les dominos $0,1,2,\ldots,15$ tombent tous les uns après les autres.

> **Conclusion.** Tous les dominos tombent, soit $\boxed{16}$ dominos.`,
    r`**Étape 1 — Appliquer l'hérédité au bon rang.**
La règle de propagation dit que, pour tout entier $n$, si le domino $n$ tombe, alors le domino $n+1$ tombe. En prenant $n=4$, on obtient : si le domino $4$ tombe, alors le domino $5$ tombe.

**Étape 2 — Utiliser l'information donnée.**
On sait que le domino $4$ tombe. La condition de l'implication est donc satisfaite, et l'on peut conclure que le domino $5$ tombe à son tour.

**Étape 3 — Conclure.**
Le domino $5$ tombe bien. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Une file finie possède un dernier domino. Même si toute la file tombe, on n'a démontré la propriété que pour les rangs correspondant aux dominos présents, pas au-delà : la proposition A est vraie.

**Étape 2 — Justifier B et C.**
Le principe de récurrence conclut que $P(n)$ est vraie pour tout entier $n\ge n_0$, ce qui représente une infinité de rangs (B). Pour que la propagation ne s'arrête jamais, l'hérédité doit être valable pour tout $n\ge n_0$ (C). Ces deux propositions sont vraies.

**Étape 3 — Réfuter D.**
Une file finie ne peut pas illustrer la conclusion pour tous les entiers $n$ : il faudrait une file infinie. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Avec une file finie, on ne montre la propriété que jusqu'au dernier domino. », la proposition B : « Le principe de récurrence conclut pour tout entier $n\ge n_0$, soit une infinité de rangs. » et la proposition C : « Le passage de $n$ à $n+1$ doit être valable pour tout $n\ge n_0$. ».`,
    r`**Étape 1 — Appliquer la règle de propagation.**
La règle dit que chaque domino $n$ qui tombe fait tomber le domino $n+1$. En prenant $n=12$, on obtient que le domino $12$ fait tomber le domino $13$.

**Étape 2 — Vérifier la chaîne.**
Le domino $0$ tombe, puis il entraîne le domino $1$, qui entraîne le domino $2$, et ainsi de suite jusqu'au domino $12$. Ce dernier entraîne donc le domino $13$.

**Étape 3 — Conclure.**
Le domino qui tombe forcément est le domino $13$. C'est l'application de l'hérédité au rang $12$.

> **Conclusion.** Le domino qui tombe ensuite porte le numéro $\boxed{13}$.`,
    r`**Étape 1 — Identifier les dominos concernés.**
La file est numérotée à partir de $n_0=3$. Le premier domino qui tombe est donc le domino $3$, et la propagation se poursuit jusqu'au domino $50$.

**Étape 2 — Compter les dominos de cet intervalle.**
Le nombre de dominos numérotés de $3$ à $50$ inclus est
$$50-3+1=48.$$

**Étape 3 — Vérifier la chute.**
Le domino $3$ tombe par initialisation, puis chaque domino $k$ entraîne le domino $k+1$. Tous les dominos de la file tombent donc, du domino $3$ au domino $50$.

> **Conclusion.** Le nombre de dominos qui tombent est $\boxed{48}$.`,
    r`**Étape 1 — Distinguer analogie et démonstration.**
L'image des dominos est une analogie pédagogique : elle aide à comprendre pourquoi deux étapes suffisent. Mais une expérience matérielle dépend de conditions physiques (frottement, stabilité, longueur de la file) et ne peut pas couvrir une infinité de cas.

**Étape 2 — Rappeler ce qu'est une démonstration.**
Une démonstration mathématique établit une propriété pour tout entier $n\ge n_0$ par un raisonnement général : initialisation au rang $n_0$, puis implication valable pour tout $n\ge n_0$. L'expérience physique ne fournit ni ce raisonnement ni cette généralité.

**Étape 3 — Choisir la bonne réponse.**
L'image ne remplace donc pas une démonstration, ce qui correspond à la proposition A. Les autres propositions sont fausses : le principe s'applique à toute propriété sur les entiers et une analogie est utile.

> **Conclusion.** La bonne réponse est la proposition A : « Parce qu'une expérience physique n'est pas une démonstration. ».`,
    r`**Étape 1 — Traduire l'hérédité dans l'image.**
Affirmer que la propriété « le domino $n$ tombe » est héréditaire signifie que, pour tout $n\ge0$, l'implication « si le domino $n$ tombe, alors le domino $n+1$ tombe » est vraie.

**Étape 2 — Examiner le cas sans premier domino.**
Même si le domino $0$ ne tombe pas, la règle matérielle « chaque domino qui tombe fait tomber le suivant » peut rester valable. Aucun domino ne tombe, mais chaque implication est vraie puisque sa prémisse est fausse.

**Étape 3 — Conclure.**
L'hérédité est bien vérifiée pour tout $n\ge0$, indépendamment de l'initialisation. Ce qui manque, c'est la chute du premier domino. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'hérédité est une implication : elle ne peut déclencher une chute que si un domino tombe déjà. Sans initialisation, aucun mouvement ne démarre : A est vraie. Réciproquement, si le premier domino tombe mais qu'aucun domino n'entraîne le suivant, la chute s'arrête immédiatement : l'initialisation seule ne propage rien, donc B est vraie.

**Étape 2 — Justifier C.**
Si l'hérédité ne vaut que pour $n\ge5$, on peut soit vérifier la propriété aux rangs $1,2,3,4$ puis propager à partir du rang $5$, soit changer de rang initial en prenant $n_0=5$ : C est vraie.

**Étape 3 — Réfuter D.**
Une propriété héréditaire n'est pas forcément vraie : la propriété « $n=n+1$ » est héréditaire mais fausse pour tout $n$. Il faut aussi l'initialisation. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'hérédité seule ne déclenche aucune chute : il faut l'initialisation. », la proposition B : « L'initialisation seule ne propage pas la chute : il faut l'hérédité. » et la proposition C : « Si l'hérédité ne vaut qu'à partir du domino $5$, il faut vérifier la chute des dominos $1,2,3,4$, ou initialiser en $5$. ».`,
    r`**Étape 1 — Identifier les dominos concernés.**
Le domino initial est le domino $n_0=2$. La propagation se fait de domino en domino jusqu'au domino $30$, borne incluse.

**Étape 2 — Compter les dominos de l'intervalle.**
Le nombre de dominos numérotés de $2$ à $30$ inclus est
$$30-2+1=29.$$

**Étape 3 — Vérifier la propagation.**
Le domino $2$ tombe par initialisation, puis la règle fait tomber successivement les dominos $3,4,\ldots,30$. Tous les dominos de l'intervalle tombent donc.

> **Conclusion.** Le nombre de dominos qui tombent est $\boxed{29}$.`,
    r`**Étape 1 — Analyser la proposition donnée.**
La proposition « si le domino $n$ tombe, alors le domino $n+1$ tombe » est une implication, vraie pour tout $n\ge0$. Elle n'affirme pas qu'un domino tombe : elle affirme seulement qu'un domino tombé entraîne le suivant.

**Étape 2 — Tenir compte de l'absence d'initialisation.**
Le domino $0$ ne tombe pas. Rien ne déclenche alors la chaîne : aucun domino ne tombe, et pourtant chaque implication reste vraie, car sa prémisse est fausse. L'hérédité est donc vérifiée sans qu'aucune chute n'ait lieu.

**Étape 3 — Choisir la bonne réponse.**
On ne peut conclure à la chute d'aucun domino, mais la proposition sur l'hérédité n'est pas fausse pour autant. La proposition B traduit exactement cette situation.

> **Conclusion.** La bonne réponse est la proposition B : « Rien ne garantit qu'un domino tombe, mais la proposition reste vraie. ».`,
    r`**Étape 1 — Appliquer le principe à partir du rang trois.**
On sait que $P(3)$ est vraie et que, pour tout $n\ge3$, $P(n)$ entraîne $P(n+1)$. Le principe de récurrence avec $n_0=3$ donne donc $P(n)$ vraie pour tout entier $n\ge3$.

**Étape 2 — Examiner les rangs inférieurs.**
L'hérédité ne fonctionne que vers les rangs croissants à partir de $3$. Rien ne permet d'affirmer que les dominos $0$, $1$ et $2$ tombent : ces rangs ne sont pas concernés par l'initialisation ni par l'hérédité disponible.

**Étape 3 — Choisir la bonne réponse.**
On peut seulement conclure que tous les dominos d'indice $n\ge3$ tombent, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Tous les dominos d'indice $n\ge3$ tombent. ».`,
    r`**Étape 1 — Ce que permet l'hérédité.**
L'hérédité vaut pour tout $n\ge3$ : si le domino $n$ tombe, alors le domino $n+1$ tombe. À partir du domino $4$, qui tombe, on peut donc enchaîner : le domino $5$ tombe, puis le domino $6$, et ainsi de suite pour tous les rangs $n\ge4$.

**Étape 2 — Ce qu'il manque pour le rang trois.**
L'implication disponible est $P(3)\Rightarrow P(4)$. Elle ne permet pas de remonter de $P(4)$ à $P(3)$. Or, pour conclure que $P(n)$ est vraie pour tout $n\ge3$, il faudrait en particulier que $P(3)$ soit vraie.

**Étape 3 — Conclure.**
Le domino $3$ n'est pas garanti par les informations données. On peut seulement affirmer $P(n)$ pour tout $n\ge4$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
L'image des dominos illustre les deux temps de la récurrence : la chute du premier domino pour l'initialisation et l'entraînement du suivant pour l'hérédité (A). Elle aide à comprendre le mécanisme, mais une analogie physique ne remplace pas un raisonnement mathématique (B). Ces deux propositions sont vraies.

**Étape 2 — Justifier C.**
Si l'hérédité n'est valable que pour $n\ge5$, l'initialisation doit se faire au rang $5$ pour appliquer le principe à partir de ce rang. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Dans l'image, chaque domino tombe parce que le précédent est tombé : les chutes sont enchaînées, pas indépendantes. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'image des dominos illustre les deux étapes : initialisation et hérédité. », la proposition B : « Une analogie aide à comprendre mais ne remplace pas une démonstration. » et la proposition C : « Si l'hérédité ne vaut que pour $n\ge5$, il faut vérifier la propriété au rang $5$ au départ. ».`,
    r`**Étape 1 — Exprimer le nombre de dominos tombés.**
Les dominos sont numérotés de $0$ à $30$. Si le rang initial est $n_0$, les dominos qui tombent sont ceux de $n_0$ à $30$. Leur nombre est donc
$$30-n_0+1=31-n_0.$$

**Étape 2 — Résoudre l'équation.**
On sait que $24$ dominos tombent, donc
$$31-n_0=24,$$
d'où
$$n_0=31-24=7.$$

**Étape 3 — Vérifier.**
Pour $n_0=7$, les dominos numérotés de $7$ à $30$ tombent, soit $30-7+1=24$ dominos. Le compte est correct.

> **Conclusion.** Le rang initial est $\boxed{7}$.`,
  ],
  "1re-suites-p7-s2": [
    r`**Étape 1 — Lister les trois temps.**
Une rédaction par récurrence comporte trois temps : l'initialisation, l'hérédité et la conclusion. Cette structure est indispensable pour obtenir tous les points et pour que le raisonnement soit complet.

**Étape 2 — Préciser le contenu de chaque temps.**
L'initialisation vérifie $P(n_0)$. L'hérédité fixe un entier $n\ge n_0$ tel que $P(n)$ soit vraie et démontre $P(n+1)$. La conclusion cite le principe de récurrence pour affirmer $P(n)$ pour tout $n\ge n_0$.

**Étape 3 — Choisir la bonne réponse.**
La proposition C reprend exactement ces trois temps. Les autres propositions décrivent des calculs ou du vocabulaire qui ne correspondent pas à la structure d'une récurrence.

> **Conclusion.** La bonne réponse est la proposition C : « Initialisation, hérédité, conclusion. ».`,
    r`**Étape 1 — Identifier le dernier terme de chaque somme.**
Au rang $n$, la somme s'arrête au terme $2n-1$. Au rang $n+1$, elle s'arrête au terme
$$2(n+1)-1=2n+2-1=2n+1.$$
Le terme ajouté pour passer d'un rang à l'autre est donc $2n+1$.

**Étape 2 — Remplacer n par cinq.**
Pour $n=5$, ce terme vaut
$$2\times5+1=10+1=11.$$

**Étape 3 — Vérifier.**
La somme au rang $5$ vaut $1+3+5+7+9=25=5^2$. En ajoutant $11$, on obtient $36=6^2$, ce qui correspond bien à la somme au rang $6$.

> **Conclusion.** Le terme ajouté vaut $\boxed{11}$.`,
    r`**Étape 1 — Rappeler ce qu'est l'hérédité.**
L'hérédité consiste à démontrer que, pour tout $n\ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie. On se place donc à un rang $n$ quelconque mais fixé, et l'on suppose $P(n)$ vraie pour ce rang.

**Étape 2 — Pourquoi fixer le rang.**
Le $n$ de l'hypothèse n'est pas un rang quelconque au sens où l'on pourrait l'utiliser pour tous les rangs à la fois : c'est un rang unique, choisi une fois pour toutes, pour lequel on dispose de $P(n)$. On démontre ensuite $P(n+1)$ pour ce même $n$.

**Étape 3 — Conclure.**
La rédaction correcte commence bien par « Soit $n\ge n_0$ tel que $P(n)$ soit vraie ». La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Dans l'hérédité, on fixe un entier $n\ge n_0$ pour lequel $P(n)$ est supposée vraie : la proposition A est vraie. On utilise ensuite cette hypothèse pour remplacer l'expression de $P(n)$ dans le calcul de $P(n+1)$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
La conclusion est le troisième temps obligatoire : elle cite le principe de récurrence et affirme que $P(n)$ est vraie pour tout $n\ge n_0$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Supposer $P(n)$ pour tout $n\ge n_0$ reviendrait à supposer vrai ce que l'on veut démontrer. On ne suppose $P(n)$ que pour un seul rang fixé. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On fixe un entier $n\ge n_0$ tel que $P(n)$ soit vraie. », la proposition B : « On utilise l'hypothèse de récurrence pour transformer l'expression au rang $n+1$. » et la proposition C : « On termine par une conclusion qui cite le principe de récurrence. ».`,
    r`**Étape 1 — Identifier le terme ajouté.**
La somme au rang $n$ s'écrit $1+2+\cdots+n$. Celle au rang $n+1$ s'écrit $1+2+\cdots+n+(n+1)$. Le terme ajouté pour passer d'un rang à l'autre est donc $n+1$.

**Étape 2 — Remplacer n par neuf.**
Pour $n=9$, ce terme vaut
$$n+1=9+1=10.$$

**Étape 3 — Vérifier.**
La somme au rang $9$ vaut $\frac{9\times10}{2}=45$. En ajoutant $10$, on obtient $55=\frac{10\times11}{2}$, ce qui est bien la somme au rang $10$.

> **Conclusion.** Le terme ajouté vaut $\boxed{10}$.`,
    r`**Étape 1 — Développer l'expression.**
On part de l'hypothèse de récurrence $1+3+\cdots+(2n-1)=n^2$. En ajoutant le terme suivant $2n+1$ au membre de gauche, le membre de droite devient
$$n^2+(2n+1)=n^2+2n+1.$$

**Étape 2 — Reconnaître une identité remarquable.**
On reconnaît le développement de $(n+1)^2$ :
$$(n+1)^2=n^2+2n+1.$$
Ainsi, la somme des $n+1$ premiers impairs vaut $(n+1)^2$, ce qui est la propriété au rang $n+1$.

**Étape 3 — Choisir la bonne réponse.**
L'expression obtenue est $(n+1)^2$, ce qui correspond à la proposition A. Les autres expressions ne redonnent pas $n^2+2n+1$.

> **Conclusion.** La bonne réponse est la proposition A : « $(n+1)^2$ ».`,
    r`**Étape 1 — Remplacer n par dix.**
L'expression obtenue au rang $n+1$ est $\frac{(n+1)(n+2)}{2}$. Pour $n=10$, elle devient
$$\frac{(10+1)(10+2)}{2}=\frac{11\times12}{2}.$$

**Étape 2 — Calculer.**
On obtient
$$\frac{132}{2}=66.$$

**Étape 3 — Vérifier.**
Au rang $11$, la somme $1+2+\cdots+11$ vaut bien $\frac{11\times12}{2}=66$. La formule donne le même résultat que le calcul direct, ce qui est cohérent avec l'hérédité.

> **Conclusion.** La valeur de l'expression est $\boxed{66}$.`,
    r`**Étape 1 — Rappeler le rôle de l'hypothèse.**
Dans l'hérédité, on fixe un entier $n\ge n_0$ et l'on suppose $P(n)$ vraie pour ce rang. C'est cette hypothèse qui permet de relier $P(n+1)$ à $P(n)$ et de démontrer la propriété au rang suivant.

**Étape 2 — Analyser la rédaction proposée.**
Écrire seulement « soit $n$ un entier quelconque, alors $P(n+1)$ est vraie » ne suppose rien sur $P(n)$. On ne démontre donc pas l'implication $P(n)\Rightarrow P(n+1)$, mais seulement $P(n+1)$ pour un rang quelconque, ce qui revient à affirmer la propriété sans preuve.

**Étape 3 — Conclure.**
Sans hypothèse de récurrence, l'hérédité n'est pas établie. La rédaction proposée est incorrecte. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et D.**
Oublier de fixer le rang $n$ conduit à écrire un raisonnement faux sur les quantificateurs : A est une erreur à éviter. Sans utiliser l'hypothèse de récurrence, on ne relie pas $P(n)$ à $P(n+1)$ : B est une erreur. Enfin, remplacer $n$ par $n+1$ dans l'hypothèse donne $P(n+1)$, qui est justement ce que l'on cherche à démontrer ; utiliser cette affirmation sans justification revient à supposer le résultat : D est une erreur.

**Étape 2 — Écarter C.**
Initialiser la propriété au rang $n_0$ indiqué n'est pas une erreur : c'est au contraire l'étape obligatoire de l'initialisation. La proposition C ne doit donc pas être évitée.

**Étape 3 — Conclure.**
Les erreurs à éviter sont décrites par les propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Oublier de fixer le rang $n$ dans l'hérédité. », la proposition B : « Ne pas utiliser l'hypothèse de récurrence. » et la proposition D : « Remplacer $n$ par $n+1$ dans l'hypothèse sans justification. ».`,
    r`**Étape 1 — Calculer le premier facteur.**
Pour $n=4$ et $a=0{,}5$, on a
$$1+na=1+4\times0{,}5=1+2=3.$$

**Étape 2 — Multiplier par le second facteur.**
Le second facteur vaut
$$1+a=1+0{,}5=1{,}5.$$
On obtient donc
$$(1+na)(1+a)=3\times1{,}5=4{,}5.$$

**Étape 3 — Vérifier avec le développement.**
On a aussi $(1+na)(1+a)=1+(n+1)a+na^2=1+5\times0{,}5+4\times0{,}25=1+2{,}5+1=4{,}5$. Les deux calculs concordent.

> **Conclusion.** La valeur demandée est $\boxed{4,5}$.`,
    r`**Étape 1 — Identifier le terme ajouté.**
Pour passer de $1^2+2^2+\cdots+n^2$ à $1^2+2^2+\cdots+n^2+(n+1)^2$, on ajoute le carré du rang suivant, c'est-à-dire $(n+1)^2$.

**Étape 2 — Remplacer n par sept.**
Pour $n=7$, le terme ajouté vaut
$$(n+1)^2=(7+1)^2=8^2=64.$$

**Étape 3 — Vérifier.**
La somme des carrés de $1$ à $7$ vaut $\frac{7\times8\times15}{6}=140$. En ajoutant $64$, on obtient $204$, qui est aussi $\frac{8\times9\times17}{6}=204$, la somme au rang $8$.

> **Conclusion.** Le terme ajouté vaut $\boxed{64}$.`,
    r`**Étape 1 — Écrire la somme au rang suivant.**
On suppose que $1^2+\cdots+n^2=\frac{n(n+1)(2n+1)}{6}$. En ajoutant $(n+1)^2$, on obtient
$$\frac{n(n+1)(2n+1)}{6}+(n+1)^2.$$

**Étape 2 — Factoriser par n plus un.**
On met $(n+1)$ en facteur :
$$\frac{n+1}{6}\left[n(2n+1)+6(n+1)\right].$$
Or $n(2n+1)+6(n+1)=2n^2+n+6n+6=2n^2+7n+6$.

**Étape 3 — Factoriser le trinôme.**
On vérifie que $(n+2)(2n+3)=2n^2+3n+4n+6=2n^2+7n+6$. L'expression devient donc
$$\frac{(n+1)(n+2)(2n+3)}{6}.$$
C'est la formule au rang $n+1$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{(n+1)(n+2)(2n+3)}{6}$ ».`,
    r`**Étape 1 — Rappeler ce que l'on suppose dans l'hérédité.**
Dans l'hérédité, on fixe un seul entier $n\ge n_0$ et l'on suppose $P(n)$ vraie pour ce rang. On démontre ensuite $P(n+1)$ pour ce même $n$, ce qui établit l'implication $P(n)\Rightarrow P(n+1)$.

**Étape 2 — Analyser la formulation proposée.**
Supposer $P(n)$ vraie pour tout entier $n\ge n_0$ revient à supposer la conclusion que l'on cherche à démontrer. De plus, pour prouver $P(n+1)$, on n'a besoin que de $P(n)$ au rang fixé, pas de $P(n)$ pour tous les rangs.

**Étape 3 — Conclure.**
La supposition correcte porte sur un rang $n$ fixé, pas sur tous les rangs. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
La phrase « soit $n$ un entier tel que $P(n)$ soit vraie » fixe un rang $n$ pour lequel on dispose de l'hypothèse. C'est la formulation correcte du début de l'hérédité : la proposition A est vraie.

**Étape 2 — Justifier B et C.**
Écrire « pour tout $n$, on a $P(n)$ donc $P(n+1)$ » revient à supposer $P(n)$ pour tout $n$, c'est-à-dire à supposer vrai ce que l'on veut démontrer : la critique contenue dans B est juste. Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, si $u_n\le3$, alors $u_{n+1}=\frac{u_n+3}{2}\le3$ : utiliser $u_n\le3$ comme hypothèse dans l'hérédité est correct, donc C est vraie.

**Étape 3 — Réfuter D.**
La conclusion est un temps obligatoire de la rédaction : elle cite le principe de récurrence et affirme le résultat pour tout $n\ge n_0$. Elle ne peut pas être omise. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Fixer un entier $n$ tel que $P(n)$ soit vraie fixe le rang de l'hypothèse. », la proposition B : « Affirmer que pour tout $n$ on a $P(n)$ puis $P(n+1)$ suppose ce qu'on veut démontrer. » et la proposition C : « Pour $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$, on prouve $u_n\le3$ en utilisant $u_n\le3$ dans l'hérédité. ».`,
    r`**Étape 1 — Remplacer n par six.**
L'expression $2n+2$ pour $n=6$ vaut
$$2\times6+2=12+2=14.$$

**Étape 2 — Interpréter dans l'hérédité.**
Si $2^n\ge n+1$, alors en multipliant par $2$ on obtient $2^{n+1}\ge2n+2$. Or $2n+2=2(n+1)\ge n+2$ pour tout $n\ge0$. Pour $n=6$, on a donc $2^{n+1}\ge14$, ce qui permet bien de conclure $2^{n+1}\ge n+2=8$.

**Étape 3 — Vérifier.**
On a $2^6=64\ge7$ et $2^7=128\ge8$ : l'inégalité passe bien d'un rang au suivant. La valeur calculée est cohérente.

> **Conclusion.** La valeur de $2n+2$ est $\boxed{14}$.`,
    r`**Étape 1 — Écrire la somme au rang n+1.**
Par hypothèse de récurrence, $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$. En ajoutant
$$q^{n+1},$$
on obtient
$$1+q+\cdots+q^n+q^{n+1}=\frac{1-q^{n+1}}{1-q}+q^{n+1}.$$

**Étape 2 — Mettre au même dénominateur.**
Comme $q\ne1$, on peut écrire
$$\frac{1-q^{n+1}+q^{n+1}(1-q)}{1-q}=\frac{1-q^{n+1}+q^{n+1}-q^{n+2}}{1-q}.$$

**Étape 3 — Simplifier et choisir.**
Les termes $-q^{n+1}$ et $+q^{n+1}$ s'annulent :
$$\frac{1-q^{n+2}}{1-q}.$$
C'est la formule au rang $n+1$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1-q^{n+2}}{1-q}$ ».`,
    r`**Étape 1 — Écrire la somme au rang n+1.**
Par hypothèse de récurrence, $\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{n}{n+1}$. En ajoutant le terme d'indice $n+1$, on obtient
$$\frac{n}{n+1}+\frac{1}{(n+1)(n+2)}.$$

**Étape 2 — Mettre au même dénominateur.**
Le dénominateur commun est $(n+1)(n+2)$. Ainsi,
$$\frac{n(n+2)+1}{(n+1)(n+2)}=\frac{n^2+2n+1}{(n+1)(n+2)}.$$

**Étape 3 — Factoriser et choisir.**
Le numérateur est $(n+1)^2$. Après simplification par $n+1$, on obtient
$$\frac{n+1}{n+2},$$
soit la formule au rang $n+1$. La proposition A est donc correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{n+1}{n+2}$ ».`,
    r`**Étape 1 — Écrire les trois termes de la somme.**
Pour $n=3$, la somme compte trois termes :
$$\frac{1}{1\times2}+\frac{1}{2\times3}+\frac{1}{3\times4}.$$

**Étape 2 — Calculer chaque terme puis additionner.**
On a $\frac{1}{1\times2}=\frac12$, $\frac{1}{2\times3}=\frac16$ et $\frac{1}{3\times4}=\frac{1}{12}$. En réduisant au dénominateur $12$ :
$$\frac{6}{12}+\frac{2}{12}+\frac{1}{12}=\frac{9}{12}=\frac34.$$

**Étape 3 — Comparer au membre de droite.**
Pour $n=3$, la formule $\frac{n}{n+1}$ donne $\frac34$. Les deux membres sont donc égaux.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'initialisation vérifie la propriété au rang de départ $n_0$ (A). L'hérédité fixe un entier $n\ge n_0$, suppose $P(n)$ vraie pour ce rang et démontre $P(n+1)$ (B). Ces deux propositions sont vraies.

**Étape 2 — Justifier C.**
La rédaction se termine par une conclusion qui cite le principe de récurrence pour affirmer $P(n)$ pour tout $n\ge n_0$. Sans cette phrase, la démonstration reste incomplète : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Dans l'hérédité, l'hypothèse $P(n)$ est justement l'outil qui permet de passer du rang $n$ au rang $n+1$. Démontrer $P(n+1)$ sans jamais utiliser $P(n)$ ne prouve pas l'hérédité. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation vérifie la propriété au rang de départ $n_0$. », la proposition B : « L'hérédité suppose $P(n)$ pour un $n\ge n_0$ fixé et démontre $P(n+1)$. » et la proposition C : « Sans conclusion explicite citant le principe de récurrence, la rédaction est incomplète. ».`,
    r`**Étape 1 — Calculer la somme des cubes au rang quatre.**
Pour $n=4$, l'expression $\left(\frac{n(n+1)}{2}\right)^2$ vaut
$$\left(\frac{4\times5}{2}\right)^2=10^2=100.$$

**Étape 2 — Calculer le cube ajouté.**
Le terme ajouté pour passer au rang $n+1=5$ est
$$(n+1)^3=5^3=125.$$

**Étape 3 — Additionner et vérifier.**
On obtient
$$100+125=225.$$
Or $\left(\frac{5\times6}{2}\right)^2=15^2=225$, ce qui est bien la formule au rang $5$. L'hérédité est ainsi vérifiée sur cet exemple.

> **Conclusion.** La valeur obtenue est $\boxed{225}$.`,
  ],
  "tle-suites-limites-p2-s0": [
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_1=u_0+5=2+5=7$, puis $u_2=u_1+5=7+5=12$.

**Étape 2 — Continuer jusqu'au terme demandé.**
Enfin $u_3=u_2+5=12+5=17$.

**Étape 3 — Conclure.**
La valeur cherchée est $17$. On peut aussi écrire $u_3=u_0+3\times 5=2+15=17$. La relation $u_{n+1}=u_n+5$ montre que chaque terme s'obtient en ajoutant $5$ au précédent.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence.**
Pour prouver que $P(n)$ est vraie pour tout $n\ge n_0$, il faut établir l'initialisation $P(n_0)$ puis l'hérédité : pour tout $n\ge n_0$, $P(n)\Rightarrow P(n+1)$.

**Étape 2 — Identifier la proposition.**
La proposition C énonce bien que les deux étapes sont nécessaires. A et B n'en gardent qu'une seule, et D ne remplace pas l'hérédité.

**Étape 3 — Vérifier sur un exemple.**
La propriété $P(n): n\ge 1$ est héréditaire, mais $P(0)$ est fausse : l'initialisation est indispensable. La propriété $P(n): n\le 3$ vérifie $P(0)$, mais pas l'hérédité : les deux étapes sont bien nécessaires.

> **Conclusion.** La bonne réponse est la proposition C : « l'initialisation et l'hérédité ».`,
    r`**Étape 1 — Identifier les hypothèses.**
On suppose $P(0)$ vraie et, pour tout entier $n\ge 0$, l'implication $P(n)\Rightarrow P(n+1)$.

**Étape 2 — Appliquer le principe de récurrence.**
Ces deux conditions sont exactement les hypothèses du principe de récurrence à partir de $n_0=0$. On peut donc affirmer que $P(n)$ est vraie pour tout entier $n\ge 0$.

**Étape 3 — Conclure.**
La conclusion proposée est vraie. La réponse est positive. On obtient successivement $P(1)$, puis $P(2)$, et ainsi de suite pour tout entier.

> **Conclusion.** La réponse est « oui » : $P(n)$ est vraie pour tout $n\ge 0$.`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_1=2u_0=2$, puis $u_2=2u_1=4$ et $u_3=2u_2=8$.

**Étape 2 — Calculer le terme demandé.**
Enfin $u_4=2u_3=16$.

**Étape 3 — Vérifier par la formule.**
La suite est géométrique de raison $2$ et de premier terme $1$, donc $u_n=2^n$ et $u_4=2^4=16$. La valeur cherchée est $16$. On peut vérifier que $u_{n+1}=2u_n$ pour chaque terme calculé.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Rappeler le rôle de l'initialisation.**
L'initialisation consiste à vérifier que la propriété est vraie au premier rang $n_0$ : on montre $P(n_0)$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette étape. B est la conclusion, C est le début de l'hérédité et D renverse le sens de l'implication.

**Étape 3 — Vérifier sur un exemple.**
Pour la propriété $P(n): 2^n\ge n+1$ sur $n\ge 1$, l'initialisation consiste à vérifier $P(1): 2\ge 2$, ce qui est vrai. On reconnaît bien l'étape décrite en A.

> **Conclusion.** La bonne réponse est la proposition A : « vérifier que $P(n_0)$ est vraie ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_1=u_0^2-1=2^2-1=4-1=3$.

**Étape 2 — Calculer $u_2$.**
On obtient $u_2=u_1^2-1=3^2-1=9-1=8$.

**Étape 3 — Conclure.**
La valeur cherchée est $8$. On peut vérifier que $u_2=8$ est bien obtenu après deux applications de la relation de récurrence. Le calcul intermédiaire $u_1=3$ est indispensable. En effet, une erreur sur $u_1$ se propage directement à $u_2$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler le début de l'hérédité.**
Dans l'hérédité, on se place à un rang $n\ge n_0$ quelconque mais fixé, et l'on suppose $P(n)$ vraie.

**Étape 2 — Identifier la proposition.**
La proposition D décrit correctement cette hypothèse : $P(n)$ est vraie pour un entier $n\ge n_0$ fixé. A est l'initialisation, B est la conclusion que l'on veut atteindre et C est contraire à l'hypothèse.

**Étape 3 — Vérifier sur un exemple.**
Pour montrer que $2^n\ge n+1$ pour $n\ge 1$, on suppose $2^n\ge n+1$ pour un $n\ge 1$ fixé, puis on montre l'inégalité au rang $n+1$. C'est bien la démarche de D.

> **Conclusion.** La bonne réponse est la proposition D : « $P(n)$ est vraie pour un entier $n\ge n_0$ fixé ».`,
    r`**Étape 1 — Examiner les hypothèses.**
On sait que l'hérédité est vraie, mais l'initialisation $P(n_0)$ est fausse.

**Étape 2 — Chercher un contre-exemple.**
Prenons $n_0=0$ et $P(n): n\ge 1$. L'implication $P(n)\Rightarrow P(n+1)$ est vraie pour tout $n\ge 0$, car si $n\ge 1$, alors $n+1\ge 1$. Pourtant $P(0)$ est fausse.

**Étape 3 — Conclure.**
On ne peut donc pas conclure que $P(n)$ est vraie pour tout $n\ge n_0$. La réponse est négative. Sans initialisation, la chaîne de démonstration ne démarre pas.

> **Conclusion.** La réponse est « non » : sans initialisation vraie, on ne peut pas conclure.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'initialisation : il faut vérifier $P(n_0)$ : vraie. B est l'hérédité : il faut montrer $P(n)\Rightarrow P(n+1)$ pour tout $n\ge n_0$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
C est la conclusion du principe de récurrence lorsque les deux étapes sont acquises : vraie. D est fausse : vérifier trois rangs ne prouve rien pour les rangs suivants.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « il faut vérifier $P(n_0)$ », la proposition B : « il faut montrer que $P(n)\Rightarrow P(n+1)$ pour tout $n\ge n_0$ » et la proposition C : « si les deux étapes sont vraies, alors $P(n)$ est vraie pour tout $n\ge n_0$ ».`,
    r`**Étape 1 — Appliquer le principe de récurrence.**
Les hypothèses $P(0)$ vraie et $P(n)\Rightarrow P(n+1)$ pour tout $n\ge 0$ sont réunies. Le principe de récurrence permet donc de conclure que $P(n)$ est vraie pour tout entier $n\ge 0$.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cette conclusion. A restreint à tort aux premiers rangs, C oublie que les hypothèses suffisent et D est contraire à la conclusion.

**Étape 3 — Vérifier sur un exemple.**
Pour $P(n): 2^n\ge 1$, on a $P(0)$ vraie et l'hérédité est vraie, donc $P(n)$ est vraie pour tout $n\ge 0$. C'est bien la conclusion B.

> **Conclusion.** La bonne réponse est la proposition B : « $P(n)$ est vraie pour tout $n\ge 0$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_1=2u_0+1=3$, $u_2=2u_1+1=7$ et $u_3=2u_2+1=15$.

**Étape 2 — Continuer.**
On obtient $u_4=2u_3+1=31$, puis $u_5=2u_4+1=63$.

**Étape 3 — Conclure.**
La valeur cherchée est $63$. On peut vérifier que $u_n=2^{n+1}-1$ pour tout $n\ge 0$ par récurrence : l'initialisation donne $u_0=1$ et l'hérédité $u_{n+1}=2(2^{n+1}-1)+1=2^{n+2}-1$. Ainsi $u_5=2^6-1=63$.

> **Conclusion.** La valeur cherchée est $\boxed{63}$.`,
    r`**Étape 1 — Étudier $P(n): n\ge 1$.**
Si $P(n)$ est vraie, alors $n\ge 1$, donc $n+1\ge 2\ge 1$ : $P(n+1)$ est vraie. La propriété est donc héréditaire pour tout $n\ge 0$.

**Étape 2 — Vérifier l'initialisation.**
En revanche, $P(0)$ affirme $0\ge 1$, ce qui est faux. La propriété est donc héréditaire mais fausse en $n=0$.

**Étape 3 — Éliminer les distracteurs.**
A et B ne sont pas héréditaires pour tout $n\ge 0$ et D n'est ni héréditaire ni fausse en $0$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $P(n): n\ge 1$ ».`,
    r`**Étape 1 — Chercher un rang qui contredit l'hérédité.**
Pour $n=3$, la propriété $P(3): 3\le 3$ est vraie.

**Étape 2 — Examiner le rang suivant.**
Or $P(4): 4\le 3$ est fausse. On a donc $P(3)$ vraie mais $P(4)$ fausse.

**Étape 3 — Conclure.**
L'implication $P(n)\Rightarrow P(n+1)$ n'est pas vraie pour tout $n\ge 0$. La propriété n'est donc pas héréditaire. La réponse est négative. $P(0)$ est pourtant vraie, ce qui montre que l'initialisation ne suffit pas.

> **Conclusion.** La réponse est « non » : la propriété $P(n): n\le 3$ n'est pas héréditaire pour tout $n\ge 0$.`,
    r`**Étape 1 — Vérifier A.**
Pour $P(n): n\ge 1$, si $n\ge 1$, alors $n+1\ge 2\ge 1$ : l'implication est vraie pour tout $n\ge 0$. A est héréditaire.

**Étape 2 — Réfuter B et vérifier C, D.**
B n'est pas héréditaire : $P(3)$ est vraie mais $P(4)$ est fausse. C : si $2^n\ge 1$, alors $2^{n+1}=2\times 2^n\ge 2\ge 1$ : héréditaire. D : si $n^2\ge n$, alors $(n+1)^2=n^2+2n+1\ge n+2n+1\ge n+1$ pour $n\ge 0$ : héréditaire.

**Étape 3 — Conclure.**
Les propriétés A, C et D sont héréditaires, B ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(n): n\ge 1$ », la proposition C : « $P(n): 2^n\ge 1$ » et la proposition D : « $P(n): n^2\ge n$ ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
On a $u_1=u_0+2\times 0+1=2+1=3$, puis $u_2=u_1+2\times 1+1=3+3=6$.

**Étape 2 — Calculer $u_3$ et $u_4$.**
On obtient $u_3=u_2+2\times 2+1=6+5=11$, puis $u_4=u_3+2\times 3+1=11+7=18$.

**Étape 3 — Conclure.**
La valeur cherchée est $18$. On peut vérifier que $u_n=n^2+2$ pour tout $n\ge 0$ : en effet $u_0=2$ et $(n+1)^2+2-(n^2+2)=2n+1$, ce qui redonne bien la relation de récurrence. Ainsi $u_4=4^2+2=18$.

> **Conclusion.** La valeur cherchée est $\boxed{18}$.`,
    r`**Étape 1 — Écrire l'hérédité attendue.**
Si $u_n=3\times 2^n-2$, alors $u_{n+1}=2u_n+a=2(3\times 2^n-2)+a=3\times 2^{n+1}-4+a$.

**Étape 2 — Identifier l'expression voulue.**
On veut $u_{n+1}=3\times 2^{n+1}-2$. En comparant les deux expressions, on obtient $-4+a=-2$.

**Étape 3 — Résoudre et vérifier l'initialisation.**
Ainsi $a=2$. Pour $n=0$, la formule donne $u_0=3\times 1-2=1$, ce qui correspond bien à la donnée. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier le premier rang.**
La propriété est demandée pour tout $n\ge 1$. Le premier rang est donc $n_0=1$.

**Étape 2 — Écrire l'initialisation.**
Il faut vérifier $P(1): 2^1\ge 1+1$, c'est-à-dire $2\ge 2$, ce qui est vrai.

**Étape 3 — Éliminer les distracteurs.**
A est correcte. B vérifie le rang $0$, hors du domaine considéré ; C est la conclusion et D est le début de l'hérédité. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $P(1): 2^1\ge 1+1$ ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=0$, on a $n^2=0$ et $n=0$, donc $0\ge 0$ est vrai.

**Étape 2 — Démontrer l'hérédité.**
Soit $n\ge 0$ tel que $n^2\ge n$. Alors $(n+1)^2=n^2+2n+1\ge n+2n+1=3n+1$. Or $3n+1\ge n+1$ pour $n\ge 0$, donc $(n+1)^2\ge n+1$.

**Étape 3 — Conclure.**
Par le principe de récurrence, $n^2\ge n$ pour tout entier $n\ge 0$. La réponse est positive. On peut aussi factoriser $n^2-n=n(n-1)\ge 0$ pour $n=0$ ou $n\ge 1$.

> **Conclusion.** La réponse est « oui » : $n^2\ge n$ pour tout entier $n\ge 0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le principe de récurrence : si $P(0)$ est vraie et si l'hérédité est vraie, alors $P(n)$ est vraie pour tout $n\ge 0$ : vraie. B est la rédaction de l'hypothèse d'hérédité : on suppose $P(n)$ vraie pour un $n\ge 0$ fixé : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : vérifier trois rangs ne remplace pas l'hérédité. D est vraie : la propriété $P(n): n\ge 1$ est héréditaire pour tout $n\ge 0$ mais $P(0)$ est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $P(0)$ est vraie et l'hérédité est vraie, alors $P(n)$ est vraie pour tout $n\ge 0$ », la proposition B : « pour prouver $P(n)\Rightarrow P(n+1)$, on suppose $P(n)$ vraie pour un $n\ge 0$ fixé » et la proposition D : « une propriété héréditaire peut avoir une initialisation fausse ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
On a $u_1=3u_0-4=9-4=5$, puis $u_2=3u_1-4=15-4=11$.

**Étape 2 — Calculer $u_3$ et $u_4$.**
On obtient $u_3=3u_2-4=33-4=29$, puis $u_4=3u_3-4=87-4=83$.

**Étape 3 — Vérifier par une formule explicite.**
On peut montrer par récurrence que $u_n=3^n+2$ : pour $n=0$, $1+2=3=u_0$, et si $u_n=3^n+2$, alors $u_{n+1}=3(3^n+2)-4=3^{n+1}+2$. Ainsi $u_4=3^4+2=81+2=83$.

> **Conclusion.** La valeur cherchée est $\boxed{83}$.`,
  ],
  "tle-suites-limites-p2-s1": [
    r`**Étape 1 — Écrire le rang suivant.**
On remplace $n$ par $n+1$ dans $u_n=3n+1$, ce qui donne $u_{n+1}=3(n+1)+1=3n+4$.

**Étape 2 — Calculer la différence.**
On obtient $u_{n+1}-u_n=(3n+4)-(3n+1)$.

**Étape 3 — Simplifier.**
Ainsi $u_{n+1}-u_n=3$. La valeur cherchée est $3$. Cette différence constante montre que la suite est arithmétique de raison $3$. On peut aussi écrire $u_{n+1}=3(n+1)+1=3n+4$, ce qui confirme le calcul pour tout $n$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le début de l'hérédité.**
Pour démontrer l'hérédité, on se place à un rang $n\ge n_0$ quelconque mais fixé, puis on suppose que $P(n)$ est vraie.

**Étape 2 — Identifier la proposition.**
La proposition D décrit cette démarche : fixer un entier $n\ge n_0$ tel que $P(n)$ soit vraie. A choisit un rang particulier, B est l'initialisation et C renverse l'implication.

**Étape 3 — Vérifier sur un exemple.**
Pour $P(n): 2^n\ge n+1$ sur $n\ge 1$, on fixe $n\ge 1$ tel que $2^n\ge n+1$, puis on démontre l'inégalité au rang $n+1$. C'est bien la rédaction de D.

> **Conclusion.** La bonne réponse est la proposition D : « fixer un entier $n\ge n_0$ tel que $P(n)$ soit vraie ».`,
    r`**Étape 1 — Rappeler la rédaction type.**
On écrit : « Soit $n\ge n_0$ un entier fixé tel que $P(n)$ soit vraie. Montrons que $P(n+1)$ est vraie. »

**Étape 2 — Justifier cette hypothèse.**
L'hérédité consiste à démontrer l'implication $P(n)\Rightarrow P(n+1)$ pour tout $n\ge n_0$. On commence donc par supposer $P(n)$ vraie pour un rang $n$ fixé.

**Étape 3 — Conclure.**
La réponse est positive : on suppose bien $P(n)$ vraie pour un entier $n\ge n_0$ fixé. Cette hypothèse devra être utilisée explicitement dans la suite de la démonstration.

> **Conclusion.** La réponse est « oui » : dans l'hérédité, on suppose $P(n)$ vraie pour un entier $n\ge n_0$ fixé.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
On remplace $n$ par $n+1$ dans $u_n=4\times 2^n-3$, ce qui donne $u_{n+1}=4\times 2^{n+1}-3$.

**Étape 2 — Remplacer $n$ par $2$.**
On obtient $u_3=4\times 2^3-3=4\times 8-3$.

**Étape 3 — Calculer.**
Ainsi $u_3=32-3=29$. La valeur cherchée est $29$. On peut vérifier que $u_2=4\times 4-3=13$ et que la relation $u_3=2u_2+3=29$ redonne le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{29}$.`,
    r`**Étape 1 — Utiliser l'hypothèse.**
On suppose $3^n\ge 1+2n$. Comme $3>0$, on multiplie les deux membres par $3$ sans changer le sens de l'inégalité : $3^{n+1}\ge 3(1+2n)$.

**Étape 2 — Développer.**
On obtient $3(1+2n)=3+6n$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi $3^{n+1}\ge 3+6n$, ce qui correspond à A. B ajoute $3$ au lieu de multiplier, C est une égalité triviale et D recopie l'hypothèse. On vérifie que $3+6n\ge 1+2(n+1)$ car $4n\ge 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $3^{n+1}\ge 3+6n$ ».`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
On remplace $n$ par $n+1$ dans $u_n=2\times 3^n+1$, ce qui donne $u_{n+1}=2\times 3^{n+1}+1$.

**Étape 2 — Identifier $a$ et $b$.**
En comparant avec $u_{n+1}=a\times 3^{n+1}+b$, on lit $a=2$ et $b=1$.

**Étape 3 — Calculer la somme.**
Ainsi $a+b=2+1=3$. La valeur cherchée est $3$. Le calcul direct $u_{n+1}=3u_n-2$ aurait donné la même forme, mais le plus simple est de substituer $n+1$ dans l'expression.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la forme attendue.**
L'hérédité commence par : « Soit $n\ge 0$ un entier fixé tel que $P(n)$ soit vraie. Montrons que $P(n+1)$ est vraie. »

**Étape 2 — Identifier la proposition.**
La proposition C correspond exactement à cette rédaction. A est l'initialisation, B suppose la propriété pour tout $n$ (ce qui la rend triviale) et D suppose $P(n+1)$ au lieu de $P(n)$.

**Étape 3 — Vérifier sur un exemple.**
Pour $P(n): 2^n\ge 1$, on écrit bien « Soit $n\ge 0$ fixé tel que $2^n\ge 1$ », puis on montre $2^{n+1}\ge 1$. C'est la rédaction C.

> **Conclusion.** La bonne réponse est la proposition C : « Soit $n\ge 0$ un entier fixé tel que $P(n)$ soit vraie. ».`,
    r`**Étape 1 — Distinguer vérification et hérédité.**
Vérifier $P(1)$, $P(2)$ et $P(3)$ ne donne la propriété que pour trois rangs particuliers.

**Étape 2 — Examiner ce qui manque.**
L'hérédité exige de prouver $P(n)\Rightarrow P(n+1)$ pour tout entier $n\ge n_0$, sans limiter $n$ à quelques valeurs. Trois vérifications ne remplacent pas cette implication générale.

**Étape 3 — Conclure.**
On ne peut donc pas démontrer l'hérédité en vérifiant seulement trois rangs. La réponse est négative. Par exemple, $P(n): n\le 3$ est vraie pour $n=1,2,3$ mais fausse pour $n=4$.

> **Conclusion.** La réponse est « non » : vérifier $P(1)$, $P(2)$ et $P(3)$ ne démontre pas l'hérédité.`,
    r`**Étape 1 — Vérifier A et B.**
A est vrai : on fixe un entier $n\ge n_0$ quelconque, sans choisir de valeur particulière. B est vrai : c'est l'hypothèse de l'hérédité.

**Étape 2 — Réfuter C et vérifier D.**
C est faux : choisir $n=n_0+1$ ne prouve pas l'implication pour tout $n\ge n_0$. D est vrai : l'hypothèse $P(n)$ doit être utilisée pour établir $P(n+1)$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on fixe un entier $n\ge n_0$ quelconque », la proposition B : « on suppose $P(n)$ vraie » et la proposition D : « on utilise l'hypothèse $P(n)$ pour démontrer $P(n+1)$ ».`,
    r`**Étape 1 — Analyser le développement.**
On a $(1+x)^{n+1}\ge (1+nx)(1+x)=1+(n+1)x+nx^2$.

**Étape 2 — Étudier le terme restant.**
Pour conclure $(1+x)^{n+1}\ge 1+(n+1)x$, il suffit d'avoir $nx^2\ge 0$. Or $n\ge 0$ et $x^2\ge 0$, donc $nx^2\ge 0$ pour tout réel $x$.

**Étape 3 — Éliminer les distracteurs et conclure.**
Ainsi on peut retirer $nx^2$ de l'inégalité, ce qui correspond à B. A est faux car $nx^2$ est positif, C est faux car $x\ge 0$ donne $1+x\ge 1$ et D ne vaut pas pour tout $n$.

> **Conclusion.** La bonne réponse est la proposition B : « car $nx^2\ge 0$ ».`,
    r`**Étape 1 — Écrire l'hypothèse et le calcul.**
Soit $n\ge 0$ fixé tel que $u_n=4\times 2^n-3$. Alors $u_{n+1}=2u_n+3=2(4\times 2^n-3)+3$.

**Étape 2 — Remplacer $n$ par $3$.**
On obtient $u_4=4\times 2^4-3=4\times 16-3=61$.

**Étape 3 — Vérifier par la relation.**
On a $u_3=4\times 8-3=29$, donc $2u_3+3=58+3=61$. Les deux calculs concordent : la valeur cherchée est $61$.

> **Conclusion.** La valeur cherchée est $\boxed{61}$.`,
    r`**Étape 1 — Écrire l'expression au rang $n+1$.**
On a $3^{2(n+1)+1}+2^{(n+1)+2}=3^{2n+3}+2^{n+3}=9\times 3^{2n+1}+2\times 2^{n+2}$.

**Étape 2 — Faire apparaître l'hypothèse.**
On écrit $9\times 3^{2n+1}+2\times 2^{n+2}=9(3^{2n+1}+2^{n+2})-9\times 2^{n+2}+2\times 2^{n+2}$.

**Étape 3 — Simplifier et éliminer.**
Ainsi on obtient $9(3^{2n+1}+2^{n+2})-7\times 2^{n+2}=7(9k-2^{n+2})$, ce qui est divisible par $7$. C'est la proposition D. A ajoute $7\times 2^{n+2}$ au lieu de le retrancher, B et C ne conservent pas l'expression.

> **Conclusion.** La bonne réponse est la proposition D : « $9(3^{2n+1}+2^{n+2})-7\times 2^{n+2}$ ».`,
    r`**Étape 1 — Rappeler le quantificateur.**
L'hérédité doit être démontrée pour tout entier $n\ge n_0$, c'est-à-dire que l'implication $P(n)\Rightarrow P(n+1)$ vaut pour chaque $n\ge n_0$.

**Étape 2 — Expliquer pourquoi un seul rang ne suffit pas.**
Si l'on se limite à $n=n_0$, on ne prouve que $P(n_0)\Rightarrow P(n_0+1)$, donc la propriété au rang $n_0+1$ seulement. On ne peut pas atteindre $n_0+2$ sans l'hérédité au rang $n_0+1$.

**Étape 3 — Conclure.**
On n'a donc pas le droit de remplacer « pour tout $n\ge n_0$ » par « pour $n=n_0$ ». La réponse est négative. Le quantificateur universel est essentiel dans la rédaction.

> **Conclusion.** La réponse est « non » : on ne peut pas remplacer « pour tout $n\ge n_0$ » par « pour $n=n_0$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A est vrai : l'hérédité doit être prouvée pour tout entier $n\ge n_0$. C est vrai : l'hypothèse de récurrence doit être utilisée pour passer au rang suivant.

**Étape 2 — Réfuter B et vérifier D.**
B est faux : vérifier l'hérédité au seul rang $n_0$ ne donne que le passage de $n_0$ à $n_0+1$. D est vrai : sans usage de l'hypothèse, la démonstration ne prouve pas l'implication voulue.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'hérédité doit être prouvée pour tout entier $n\ge n_0$ », la proposition C : « l'hypothèse de récurrence doit être utilisée dans la démonstration » et la proposition D : « une hérédité qui n'utilise pas l'hypothèse est incomplète ».`,
    r`**Étape 1 — Remplacer $n$ et $x$.**
Dans $nx^2$, on remplace $n$ par $3$ et $x$ par $2$, ce qui donne $3\times 2^2$.

**Étape 2 — Calculer.**
On obtient $3\times 4=12$.

**Étape 3 — Conclure.**
La valeur cherchée est $12$. Ce terme est bien positif, ce qui permet de minorer $(1+x)^{n+1}$ par $1+(n+1)x$ dans l'hérédité de l'inégalité de Bernoulli. On vérifie que $3\times 2^2$ est bien le terme $nx^2$ du développement $(1+nx)(1+x)$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Calculer $u_4$.**
On a $u_4=4\times 2^4-3=4\times 16-3=61$.

**Étape 2 — Appliquer la relation au rang $4$.**
On obtient $u_5=2u_4+3=2\times 61+3$.

**Étape 3 — Calculer et vérifier.**
Ainsi $u_5=122+3=125$. La formule donne aussi $4\times 2^5-3=4\times 32-3=128-3=125$. La valeur cherchée est $125$. On vérifie que $u_5=4\times 32-3=128-3=125$. La relation de récurrence et la formule explicite donnent donc le même terme au rang $5$.

> **Conclusion.** La valeur cherchée est $\boxed{125}$.`,
    r`**Étape 1 — Énoncer la propriété $P(n)$.**
On pose $P(n)$ : « il existe un entier $k$ tel que $3^{2n+1}+2^{n+2}=7k$ ».

**Étape 2 — Identifier l'hypothèse d'hérédité.**
Pour un $n\ge 0$ fixé, on suppose $P(n)$ vraie, c'est-à-dire qu'il existe $k\in\mathbb{N}$ tel que $3^{2n+1}+2^{n+2}=7k$. C'est la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B fixe la valeur $7$, ce qui n'est vrai qu'au rang $0$. C est l'initialisation et non l'hérédité. D remplace $7$ par $9$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « il existe $k\in\mathbb{N}$ tel que $3^{2n+1}+2^{n+2}=7k$ ».`,
    r`**Étape 1 — Rôle de l'hypothèse.**
Dans l'hérédité, on veut démontrer $P(n+1)$ en utilisant $P(n)$. L'hypothèse de récurrence est le point de départ du raisonnement.

**Étape 2 — Analyser une démonstration qui ne l'utilise pas.**
Si la preuve de $P(n+1)$ n'utilise jamais $P(n)$, elle montre en réalité $P(n+1)$ pour tout $n\ge n_0$ sans lien avec le rang précédent. On pourrait alors omettre l'hypothèse et la démonstration ne serait plus une récurrence.

**Étape 3 — Conclure.**
Une telle démonstration est incomplète ou suspecte : elle ne prouve pas l'implication $P(n)\Rightarrow P(n+1)$. La réponse est négative. L'hypothèse doit apparaître explicitement dans le calcul.

> **Conclusion.** La réponse est « non » : une hérédité qui n'utilise pas l'hypothèse $P(n)$ n'est pas valable.`,
    r`**Étape 1 — Vérifier A et B.**
A est vrai : on fixe $n\ge 0$ et on suppose $u_n=4\times 2^n-3$. B est vrai : on utilise la relation de récurrence $u_{n+1}=2u_n+3$.

**Étape 2 — Vérifier C et réfuter D.**
C est vrai : en remplaçant $u_n$ par son expression, on obtient $u_{n+1}=2(4\times 2^n-3)+3=4\times 2^{n+1}-3$. D est faux : vérifier le rang $0$ est l'initialisation, pas l'hérédité.

**Étape 3 — Conclure.**
Les étapes A, B et C sont correctes, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on fixe $n\ge 0$ et on suppose $u_n=4\times 2^n-3$ », la proposition B : « on calcule $u_{n+1}=2u_n+3$ » et la proposition C : « on obtient $u_{n+1}=4\times 2^{n+1}-3$ ».`,
    r`**Étape 1 — Initialiser.**
Pour $n=0$, on a $3^{1}+2^{2}=3+4=7=7\times 1$, donc $k=1$.

**Étape 2 — Calculer la parenthèse.**
On obtient $9k-2^{n+2}=9\times 1-2^{2}=9-4$.

**Étape 3 — Vérifier.**
Ainsi la parenthèse vaut $5$, et $7\times 5=35$. Or $3^{2\times 1+1}+2^{1+2}=3^3+2^3=27+8=35$. La valeur cherchée est $5$. On vérifie que $9k-2^{n+2}$ est bien un entier, ce qui assure la divisibilité par $7$ au rang suivant.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "1re-suites-p10-s2": [
    r`**Étape 1 — Calculer chaque puissance.**
On a $2^5=32$ et $5^2=25$.

**Étape 2 — Faire la différence.**
Ainsi, $2^5-5^2=32-25=7$. Le résultat est positif, ce qui signifie que $2^5>5^2$ : l'exponentielle l'emporte déjà sur le carré au rang $5$.

**Étape 3 — Conclure.**
La différence vaut $7$. On peut vérifier que $n^2\le 2^n$ pour $n=4$ avec l'égalité $16=16$, et pour $n=5$ avec $25<32$.

> **Conclusion.** La valeur de $2^5-5^2$ est $\boxed{7}$.`,
    r`**Étape 1 — Identifier le rang de départ.**
L'inégalité à démontrer est $n^2\le 2^n$ pour tout $n\ge 4$. La récurrence ne porte donc que sur les entiers $n\ge 4$.

**Étape 2 — Vérifier le premier rang.**
Pour $n=4$, on calcule $4^2=16$ et $2^4=16$. L'égalité $16\le 16$ est vraie : c'est l'initialisation.

**Étape 3 — Éliminer les distracteurs.**
A et B sont vraies mais ne correspondent pas au rang de départ de cette récurrence. D est vraie aussi, mais c'est déjà le rang $5$, pas l'initialisation. C est la bonne étape initiale.

> **Conclusion.** La bonne réponse est la proposition C : « $n=4$ : $16\le 16$ ».`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $n=3$, on a $n^2=3^2=9$ et $2^n=2^3=8$.

**Étape 2 — Comparer.**
On constate que $9>8$, donc $n^2>2^n$ pour $n=3$. L'inégalité $n^2\le 2^n$ est donc fausse à ce rang.

**Étape 3 — Conclure.**
La réponse est négative. C'est précisément pour cela que la récurrence commence au rang $4$ et non avant : le rang $3$ est le dernier contre-exemple.

> **Conclusion.** La réponse est « non » : pour $n=3$, $n^2=9>8=2^n$.`,
    r`**Étape 1 — Remplacer $n$ par $4$.**
La suite est définie par $a_n=\frac{n^2}{2^n}$. Pour $n=4$, on obtient $a_4=\frac{4^2}{2^4}$.

**Étape 2 — Calculer.**
On a $4^2=16$ et $2^4=16$. Donc $a_4=\frac{16}{16}=1$.

**Étape 3 — Conclure.**
La valeur de $a_4$ est $1$. Cela correspond à l'égalité $4^2=2^4$ au rang initial de la récurrence. On peut aussi vérifier $a_5=\frac{25}{32}<1$ et $a_6=\frac{36}{64}=\frac{9}{16}<1$, ce qui confirme la décroissance du quotient.

> **Conclusion.** La valeur de $a_4$ est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'inégalité du cours.**
Pour tout $n\ge 4$, le cours démontre que $n^2\le 2^n$.

**Étape 2 — Diviser par $2^n$.**
Comme $2^n>0$, on peut diviser les deux membres par $2^n$ sans changer le sens de l'inégalité : $\frac{n^2}{2^n}\le 1$, c'est-à-dire $a_n\le 1$.

**Étape 3 — Éliminer les distracteurs et conclure.**
B et C sont fausses dès que $n>4$, car alors $a_n<1$. D est fausse : la suite est majorée par $1$, elle ne tend pas vers $+\infty$. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a_n\le 1$ ».`,
    r`**Étape 1 — Calculer les puissances de $2$.**
On a $2^6=64$ et $2^7=128$.

**Étape 2 — Comparer à $100$.**
Comme $64<100$ et $128\ge 100$, le rang $n=7$ est le premier pour lequel $2^n\ge 100$. La suite $2^n$ étant croissante, tous les rangs suivants conviennent aussi.

**Étape 3 — Conclure.**
Le plus petit entier cherché est donc $n=7$. On peut vérifier $2^5=32$ et $2^6=64$, tous deux inférieurs à $100$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{7}$.`,
    r`**Étape 1 — Tester les petites valeurs.**
Pour $n=0$, $n=0\le 1=2^0$. Pour $n=1$, $1\le 2$. Pour $n=2$, $2\le 4$. Pour $n=3$, $3\le 8$. L'inégalité $n\le 2^n$ semble toujours vraie.

**Étape 2 — Éliminer les autres propositions.**
A est fausse pour $n=2$ car $2^2=4>2$. C est fausse pour $n=3$ car $9>8$. D est fausse pour $n=1$ car $2>1$. B est donc la seule inégalité valable pour tout $n\ge 0$.

**Étape 3 — Conclure.**
L'inégalité correcte est $n\le 2^n$. Elle peut se démontrer par récurrence, ou s'obtenir à partir de $n^2\le 2^n$ pour $n\ge 4$ et par vérification directe pour $n=0,1,2,3$.

> **Conclusion.** La bonne réponse est la proposition B : « $n\le 2^n$ ».`,
    r`**Étape 1 — Relier $a_n$ à l'inégalité du cours.**
Pour tout $n\ge 4$, on sait que $n^2\le 2^n$. En divisant par $2^n>0$, on obtient $a_n=\frac{n^2}{2^n}\le 1$.

**Étape 2 — Interpréter.**
Dire que $a_n\le 1$ pour tout $n\ge 4$ signifie exactement que la suite $(a_n)$ est majorée par $1$ à partir du rang $4$. Le rang $4$ donne même l'égalité $a_4=1$.

**Étape 3 — Conclure.**
La réponse est positive. On peut aussi vérifier $a_5=\frac{25}{32}<1$ et $a_6=\frac{36}{64}<1$. La majoration est donc bien vérifiée.

> **Conclusion.** La réponse est « oui » : pour tout $n\ge 4$, $a_n=\frac{n^2}{2^n}\le 1$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le cours démontre $n^2\le 2^n$ pour tout $n\ge 4$ : vraie. B : pour $n\ge 4$, on a $n\le n^2\le 2^n$, donc $n\le 2^n$ : vraie.

**Étape 2 — Vérifier C.**
C : en divisant $n^2\le 2^n$ par $2^n>0$, on obtient $\frac{n^2}{2^n}\le 1$ : vraie.

**Étape 3 — Réfuter D.**
D : pour $n=4$, $2^4=16$ et $n^2=16$, donc l'inégalité $2^n\le n^2$ est vraie avec égalité, mais pour $n=5$, $2^5=32>25=n^2$. Elle est donc fausse pour tout $n\ge 4$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n^2\le 2^n$ », la proposition B : « $n\le 2^n$ » et la proposition C : « $\frac{n^2}{2^n}\le 1$ ».`,
    r`**Étape 1 — Calculer $2^6$.**
On a $2^6=64$.

**Étape 2 — Calculer $6^2$.**
On a $6^2=36$.

**Étape 3 — Faire la différence et éliminer.**
Ainsi, $2^6-6^2=64-36=28$. A donnerait $16$, B $20$ et C $36$, qui est seulement $6^2$. D est correcte. On vérifie que $2^6>6^2$, conformément à la croissance comparée. On peut aussi calculer $2^7-7^2=128-49=79$, qui est encore plus grand : l'écart continue de se creuser.

> **Conclusion.** La bonne réponse est la proposition D : « $28$ ».`,
    r`**Étape 1 — Tester à partir du rang $4$.**
Pour $n=4$, $2^4=16$ et $4n^2=4\times 16=64$, donc l'inégalité est fausse. Pour $n=5$, $2^5=32$ et $4\times 25=100$ : fausse. Pour $n=6$, $64<144$ : fausse. Pour $n=7$, $128<196$ : fausse.

**Étape 2 — Trouver le premier rang qui convient.**
Pour $n=8$, on a $2^8=256$ et $4\times 8^2=4\times 64=256$. L'égalité $256\ge 256$ est vraie. Le rang $8$ est donc le premier à convenir.

**Étape 3 — Conclure.**
Le plus petit entier cherché est $n=8$. On peut vérifier que pour $n\ge 8$, le quotient $\frac{2^n}{n^2}$ continue de croître et reste donc supérieur à $4$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
    r`**Étape 1 — Développer $(n+1)^2$.**
On a $(n+1)^2=n^2+2n+1$. Pour majorer cette expression par $2n^2$, il suffit d'avoir $2n+1\le n^2$.

**Étape 2 — Vérifier cette inégalité pour $n\ge 4$.**
On écrit $n^2-2n-1=(n-1)^2-2$. Pour $n\ge 4$, on a $(n-1)^2\ge 9$, donc $n^2-2n-1\ge 9-2=7>0$. Ainsi, $2n+1\le n^2$ pour tout $n\ge 4$.

**Étape 3 — Éliminer les distracteurs.**
B est l'inégalité renversée, C est fausse pour $n\ge 4$, et D est l'hypothèse de récurrence renversée. A est la bonne inégalité, qui donne $(n+1)^2\le 2n^2$ puis $(n+1)^2\le 2^{n+1}$.

> **Conclusion.** La bonne réponse est la proposition A : « $2n+1\le n^2$ ».`,
    r`**Étape 1 — Calculer le rapport de deux termes consécutifs.**
On a $u_{n+1}=\frac{2^{n+1}}{(n+1)^2}$ et $u_n=\frac{2^n}{n^2}$. Le quotient vaut $\frac{u_{n+1}}{u_n}=2\left(\frac{n}{n+1}\right)^2$.

**Étape 2 — Comparer le rapport à $1$.**
On veut $2n^2>(n+1)^2$, soit $2n^2>n^2+2n+1$, ou encore $n^2-2n-1>0$. Pour $n\ge 4$, on a $n^2-2n-1=(n-1)^2-2\ge 9-2=7>0$. Le rapport est donc strictement supérieur à $1$.

**Étape 3 — Conclure.**
Comme $u_{n+1}>u_n$ pour tout $n\ge 4$, la suite $(u_n)$ est strictement croissante. La réponse est positive. On vérifie par exemple $u_4=\frac{16}{16}=1$ et $u_5=\frac{32}{25}=1{,}28$.

> **Conclusion.** La réponse est « oui » : pour $n\ge 4$, $\frac{u_{n+1}}{u_n}>1$, donc la suite $\left(\frac{2^n}{n^2}\right)$ est croissante.`,
    r`**Étape 1 — Vérifier A et B.**
A : au rang $n=4$, $4^2=16$ et $2^4=16$, donc l'initialisation $16=16$ est correcte : vraie. B : dans une démonstration par récurrence, on suppose l'hypothèse vraie pour un certain rang $n\ge 4$ : vraie.

**Étape 2 — Vérifier C.**
C : pour $n\ge 4$, on a $n^2-2n-1=(n-1)^2-2\ge 9-2=7>0$, donc $2n+1\le n^2$ : vraie. C'est l'ingrédient de l'hérédité.

**Étape 3 — Réfuter D.**
D : on obtient au contraire $(n+1)^2\le 2^{n+1}$ et non l'inégalité renversée. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « initialisation : au rang $n=4$, $4^2=16=2^4$ », la proposition B : « hérédité : on suppose $n^2\le 2^n$ pour un certain $n\ge 4$ » et la proposition C : « on utilise $2n+1\le n^2$ pour $n\ge 4$ ».`,
    r`**Étape 1 — Remplacer $n$ par $8$.**
La suite est définie par $a_n=\frac{n^2}{2^n}$. Pour $n=8$, on obtient $a_8=\frac{8^2}{2^8}$.

**Étape 2 — Calculer les deux membres.**
On a $8^2=64$ et $2^8=256$. Donc $a_8=\frac{64}{256}=\frac14=0{,}25$.

**Étape 3 — Conclure.**
La valeur de $a_8$ est $0{,}25$. On vérifie que $n^2\le 2^n$ au rang $8$, avec $64\le 256$, et que le quotient est bien inférieur à $1$.

> **Conclusion.** La valeur de $a_8$ est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=1$, $2\ge 1$. Pour $n=2$, $4<8$. Pour $n=3$, $8<27$. Pour $n=4$, $16<64$. Pour $n=5$, $32<125$. Pour $n=6$, $64<216$. Pour $n=7$, $128<343$. Pour $n=8$, $256<512$. Pour $n=9$, $512<729$.

**Étape 2 — Trouver le premier rang qui convient.**
Pour $n=10$, on a $2^{10}=1024$ et $10^3=1000$. L'inégalité $1024\ge 1000$ est vraie. Le rang $10$ est donc le premier à convenir.

**Étape 3 — Conclure.**
Le plus petit entier cherché est $n=10$. On peut ensuite démontrer que l'inégalité persiste pour tout $n\ge 10$ par récurrence, en utilisant $\left(1+\frac1n\right)^3\le 2$ pour $n\ge 4$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la majoration du cours.**
Pour tout $n\ge 4$, on a $0<a_n=\frac{n^2}{2^n}\le 1$. Donc tout réel $M\ge 1$ est un majorant de la suite.

**Étape 2 — Montrer que $1$ est atteint.**
Au rang $n=4$, on a $a_4=\frac{16}{16}=1$. Aucun nombre strictement inférieur à $1$ ne peut donc majorer $a_4$. Parmi les nombres proposés, $\frac14$, $\frac12$ et $1$, seul $1$ convient ; $2$ convient aussi mais n'est pas le plus petit.

**Étape 3 — Éliminer les distracteurs.**
A et B sont trop petits car $a_4=1$. D est un majorant moins précis que $1$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Établir la décroissance à partir du rang $4$.**
On a $\frac{a_{n+1}}{a_n}=\frac{(n+1)^2}{2^{n+1}}\times\frac{2^n}{n^2}=\frac12\left(1+\frac1n\right)^2$. Pour $n\ge 4$, $1+\frac1n\le\frac54$, donc le rapport est inférieur ou égal à $\frac12\times\frac{25}{16}=\frac{25}{32}<1$.

**Étape 2 — Appliquer le théorème de la limite monotone.**
La suite $(a_n)$ est donc strictement décroissante pour $n\ge 4$ et minorée par $0$. D'après le théorème de la limite monotone, elle converge vers un réel $\ell\ge 0$.

**Étape 3 — Déterminer la limite.**
Le rapport $\frac{a_{n+1}}{a_n}$ tend vers $\frac12$. En passant à la limite dans $a_{n+1}=\frac{a_{n+1}}{a_n}\,a_n$, on obtient $\ell=\frac12\ell$, donc $\ell=0$. La suite converge. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la suite $\left(\frac{n^2}{2^n}\right)$ est décroissante à partir du rang $4$, minorée par $0$, donc convergente.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le résultat démontré par récurrence dans le cours pour $n\ge 4$ : vraie. B : la suite $\left(\frac{n^2}{2^n}\right)$ est majorée par $1$ pour $n\ge 4$ (et ses premiers termes sont finis), donc elle est majorée : vraie.

**Étape 2 — Vérifier C.**
C : comme $\frac{n^2}{2^n}\to 0$ et que $\frac{2^n}{n^2}$ est l'inverse de ce quotient strictement positif, on a $\frac{2^n}{n^2}\to+\infty$ : vraie.

**Étape 3 — Réfuter D.**
D : pour $n=1$, $2^1=2>1=n$, et pour $n=2$, $4>2$. L'inégalité $2^n\le n$ est donc fausse dès $n=1$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $n\ge 4$, $n^2\le 2^n$ », la proposition B : « la suite $\left(\frac{n^2}{2^n}\right)$ est majorée » et la proposition C : « la suite $\left(\frac{2^n}{n^2}\right)$ tend vers $+\infty$ ».`,
    r`**Étape 1 — Tester les rangs proches de $15$.**
On calcule $2^{14}=16384$ et $100\times 14^2=100\times 196=19600$. Donc $2^{14}<100\times 14^2$. Pour $n=15$, $2^{15}=32768$ et $100\times 15^2=100\times 225=22500$. Ainsi, $2^{15}\ge 100\times 15^2$.

**Étape 2 — Justifier que le rang $15$ est le premier.**
Pour $n\le 14$, le quotient $\frac{2^n}{n^2}$ est inférieur à celui du rang $14$ à partir du rang $4$ (la suite est croissante pour $n\ge 4$), donc il reste inférieur à $100$. Le rang $15$ est donc le premier à convenir.

**Étape 3 — Conclure.**
Le plus petit entier cherché est $n=15$. On vérifie que $2^{15}=32768$ dépasse bien $22500$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{15}$.`,
  ],
  "tle-suites-limites-p10-s10": [
    r`**Étape 1 — Comprendre le schéma de récurrence double.**
La relation $u_{n+2}=f(u_n,u_{n+1})$ exprime chaque terme à partir des deux termes précédents. Pour calculer $u_2$, il faut donc connaître $u_0$ et $u_1$.
**Étape 2 — Adapter la démonstration.**
Pour démontrer une propriété $P(n)$ par récurrence double, on vérifie $P(n_0)$ et $P(n_0+1)$, puis on montre que $P(n)$ et $P(n+1)$ entraînent $P(n+2)$.
**Étape 3 — Choisir la proposition.**
Deux initialisations sont nécessaires, aux rangs $n_0$ et $n_0+1$. La proposition B est correcte ; A ne suffit pas, C n'amorce rien et D est inutile.

> **Conclusion.** La bonne réponse est la proposition B : « aux deux rangs $n_0$ et $n_0+1$. ».`,
    r`**Étape 1 — Écrire les premiers termes.**
On a $F_0=0$ et $F_1=1$. La relation $F_{n+2}=F_{n+1}+F_n$ donne $F_2=F_1+F_0=1$, puis $F_3=F_2+F_1=2$ et $F_4=F_3+F_2=3$.
**Étape 2 — Calculer $F_5$.**
On obtient $F_5=F_4+F_3=3+2=5$.
**Étape 3 — Choisir la proposition.**
La valeur est $F_5=5$. La proposition B est correcte ; A est $F_4$, C est $F_6$ et D est $F_3$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Poursuivre le calcul de la suite de Fibonacci.**
On sait que $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$ et $F_5=5$.
**Étape 2 — Appliquer la relation au rang $4$.**
Pour $n=4$, la relation $F_{n+2}=F_{n+1}+F_n$ donne $F_6=F_5+F_4$.
**Étape 3 — Calculer le résultat.**
Ainsi $F_6=5+3=8$. On vérifie que la suite est bien croissante à partir du rang $2$. En poursuivant, on obtiendrait $F_7=8+5=13$, puis $F_8=13+8=21$, ce qui montre la croissance rapide des termes.

> **Conclusion.** La réponse est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence forte.**
Si $P(n_0)$ est vraie et si, pour tout $n\ge n_0$, la vérité simultanée des $P(k)$ pour $n_0\le k\le n$ entraîne celle de $P(n+1)$, alors $P(n)$ est vraie pour tout $n\ge n_0$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé suppose précisément que l'on utilise toutes les propriétés $P(k)$ pour $k$ compris entre $n_0$ et $n$ afin de démontrer $P(n+1)$.
**Étape 3 — Conclure.**
C'est exactement l'hypothèse de récurrence forte. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Énoncer le schéma de récurrence forte.**
Dans une récurrence forte, on suppose $P(k)$ vraie pour tous les entiers $k$ tels que $n_0\le k\le n$, et l'on en déduit $P(n+1)$.
**Étape 2 — Comparer les propositions.**
A ne retient que $P(n)$, c'est la récurrence faible. B est incohérente car $P(n+1)$ est justement ce que l'on veut démontrer. C ne fournit aucune hypothèse.
**Étape 3 — Choisir la proposition.**
On utilise bien toutes les propriétés $P(k)$ pour $n_0\le k\le n$. La proposition D est correcte ; c'est ce qui distingue la récurrence forte de la récurrence simple.

> **Conclusion.** La bonne réponse est la proposition D : « toutes les propriétés $P(k)$ pour $n_0\le k\le n$. ».`,
    r`**Étape 1 — Reprendre les valeurs de Fibonacci.**
On a $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$, $F_5=5$ et $F_6=8$.
**Étape 2 — Calculer le terme suivant.**
La relation $F_{n+2}=F_{n+1}+F_n$ appliquée à $n=5$ donne $F_7=F_6+F_5=8+5$.
**Étape 3 — Choisir la proposition.**
On obtient $F_7=13$. La proposition A est correcte ; B est $F_8$, C est $F_6$ et D ne correspond à aucun terme.

> **Conclusion.** La bonne réponse est la proposition A : « $13$ ».`,
    r`**Étape 1 — Calculer les termes jusqu'à $F_7$.**
On a $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$, $F_5=5$, $F_6=8$ et $F_7=13$.
**Étape 2 — Appliquer la relation de récurrence.**
Pour $n=6$, on a $F_8=F_7+F_6$.
**Étape 3 — Calculer.**
Ainsi $F_8=13+8=21$. Ce résultat est cohérent avec la croissance de la suite de Fibonacci. On peut aussi vérifier que $F_9=F_8+F_7=21+13=34$, ce qui confirme la régularité du calcul.

> **Conclusion.** La réponse est $\boxed{21}$.`,
    r`**Étape 1 — Lister les six premiers termes.**
La suite de Fibonacci vérifie $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$ et $F_5=5$.
**Étape 2 — Additionner.**
La somme vaut $F_0+F_1+F_2+F_3+F_4+F_5=0+1+1+2+3+5$.
**Étape 3 — Calculer et choisir.**
On obtient $1+1+2+3+5=12$. La proposition B est correcte ; A oublie une unité, C vaut $F_7$ et D est trop grand. On peut aussi utiliser la formule $F_7-1=13-1=12$.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence au rang $0$.**
Pour $n=0$, on a $F_2=F_1+F_0$.
**Étape 2 — Remplacer par les valeurs initiales.**
On sait que $F_0=0$ et $F_1=1$, donc $F_2=1+0=1$.
**Étape 3 — Conclure.**
La valeur de $F_2$ est bien $1$. L'affirmation est donc vraie. Les premiers termes sont $0$, $1$, $1$, $2$, $3$, $5$ ; on vérifie par exemple que $F_3=F_2+F_1=1+1=2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la relation de récurrence.**
La suite est définie par $u_0=1$, $u_1=3$ et $u_{n+2}=2u_{n+1}-u_n$. Pour calculer $u_2$, on prend $n=0$.
**Étape 2 — Remplacer $n$ par $0$.**
On obtient $u_2=2u_1-u_0=2\times3-1$.
**Étape 3 — Calculer.**
Ainsi $u_2=6-1=5$. On vérifie en poursuivant : $u_3=2u_2-u_1=10-3=7$. La suite prend donc les valeurs $1$, $3$, $5$, $7$, etc. ; il s'agit des entiers impairs successifs, ce qui est cohérent avec la relation $u_{n+2}=2u_{n+1}-u_n$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Analyser la situation d'hérédité.**
On suppose la propriété vraie pour tous les entiers de $2$ à $n$, et l'on considère $n+1$. S'il est composé, on écrit $n+1=ab$ avec $2\le a\le n$ et $2\le b\le n$.
**Étape 2 — Appliquer l'hypothèse.**
L'entier $a$ est compris entre $2$ et $n$, donc l'hypothèse de récurrence forte s'applique à $a$ : $a$ possède un diviseur premier $p$.
**Étape 3 — Choisir la proposition.**
Comme $p$ divise $a$ et que $a$ divise $n+1=ab$, $p$ divise $n+1$. On a appliqué l'hypothèse à $a$. La proposition B est correcte ; A est exclu par l'hypothèse et C oublie que $b$ n'est pas nécessaire.

> **Conclusion.** La bonne réponse est la proposition B : « $a$ ».`,
    r`**Étape 1 — Calculer $u_2$.**
On a $u_0=2$, $u_1=5$ et $u_{n+2}=3u_{n+1}-2u_n$. Pour $n=0$, $u_2=3u_1-2u_0=15-4=11$.
**Étape 2 — Calculer $u_3$.**
Pour $n=1$, on obtient $u_3=3u_2-2u_1=3\times11-2\times5$.
**Étape 3 — Conclure.**
On a $u_3=33-10=23$. Ce calcul utilise bien les deux termes précédents : $u_2$ et $u_1$. On peut poursuivre pour contrôler : $u_4=3\times23-2\times11=69-22=47$, ce qui confirme la cohérence des calculs.

> **Conclusion.** La réponse est $\boxed{23}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le schéma de récurrence double : deux initialisations et $P(n),P(n+1)$ impliquent $P(n+2)$. A est vraie. B : c'est la définition de l'hypothèse de récurrence forte. B est vraie.
**Étape 2 — Réfuter C.**
C : la récurrence forte est strictement plus puissante que la récurrence simple en apparence : dans l'exemple du diviseur premier, on a besoin de l'hypothèse pour tous les entiers de $2$ à $n$, pas seulement pour $n$. C est fausse.
**Étape 3 — Vérifier D et conclure.**
D : la suite de Fibonacci donne $F_5=5$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une récurrence double utilise deux initialisations et une hérédité portant sur deux rangs consécutifs. », la proposition B : « Une récurrence forte suppose la propriété vraie pour tous les rangs de $n_0$ à $n$. » et la proposition D : « La suite de Fibonacci vérifie $F_5=5$. ».`,
    r`**Étape 1 — Calculer les termes de Fibonacci.**
On a $F_0=0$, $F_1=1$, $F_2=1$, $F_3=2$, $F_4=3$, $F_5=5$ et $F_6=8$.
**Étape 2 — Calculer $F_7$.**
La relation $F_{n+2}=F_{n+1}+F_n$ donne $F_7=F_6+F_5=8+5=13$.
**Étape 3 — Comparer à l'énoncé.**
On a $F_7=13$ et non $12$. L'affirmation est donc fausse. En effet, $F_5=5$ et $F_6=8$, donc $F_7=F_6+F_5=13$ ; le nombre $12$ n'apparaît pas dans les termes de la suite de Fibonacci.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $u_2$.**
Avec $u_0=1$, $u_1=1$ et $u_{n+2}=u_{n+1}+2u_n$, on obtient pour $n=0$ : $u_2=u_1+2u_0=1+2=3$.
**Étape 2 — Calculer $u_3$.**
Pour $n=1$, on a $u_3=u_2+2u_1=3+2\times1$.
**Étape 3 — Choisir la proposition.**
On obtient $u_3=5$. La proposition C est correcte ; A est $u_2$, B est faux et D est $u_4$. En poursuivant, $u_4=u_3+2u_2=5+6=11$, ce qui permet de vérifier la suite des valeurs $1$, $1$, $3$, $5$, $11$.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Vérifier le rang $n=0$.**
Pour $n=0$, la somme $F_0$ vaut $0$ et $F_2-1=1-1=0$. L'égalité est vraie au rang $0$.
**Étape 2 — Effectuer l'hérédité.**
Supposons que $F_0+\cdots+F_n=F_{n+2}-1$. Alors $F_0+\cdots+F_n+F_{n+1}=F_{n+2}-1+F_{n+1}$.
**Étape 3 — Utiliser la relation de Fibonacci.**
Comme $F_{n+3}=F_{n+2}+F_{n+1}$, on obtient $F_{n+2}+F_{n+1}-1=F_{n+3}-1$. La propriété est vraie pour tout $n\ge0$. La proposition A est correcte ; les autres oublient le $-1$ ou décalent l'indice.

> **Conclusion.** La bonne réponse est la proposition A : « $F_{n+2}-1$ ».`,
    r`**Étape 1 — Appliquer la formule de somme.**
On a montré par récurrence que $F_0+F_1+\cdots+F_n=F_{n+2}-1$ pour tout $n\ge0$. Pour $n=8$, la somme vaut $F_{10}-1$.
**Étape 2 — Calculer $F_{10}$.**
On poursuit la suite : $F_7=13$, $F_8=21$, $F_9=34$ et $F_{10}=55$.
**Étape 3 — Conclure.**
Ainsi $F_0+\cdots+F_8=55-1=54$. On peut vérifier directement : $0+1+1+2+3+5+8+13+21=54$.

> **Conclusion.** La réponse est $\boxed{54}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : tout entier $n\ge2$ possède un diviseur premier ; c'est l'exemple classique de récurrence forte (si $n$ est composé, on applique l'hypothèse à un diviseur strict). A est vraie. B : en récurrence forte sur $n\ge2$, si $n$ est premier il est le produit à un facteur $n$, sinon $n=ab$ avec $a,b<n$ et l'hypothèse combinée à la multiplication des produits donne le résultat. B est vraie.
**Étape 2 — Vérifier C.**
C : pour $n=0$, $F_0=0$ et $F_2-1=1-1=0$ ; si $F_0+\cdots+F_n=F_{n+2}-1$, alors en ajoutant $F_{n+1}$ on obtient $F_{n+2}+F_{n+1}-1=F_{n+3}-1$. C est vraie.
**Étape 3 — Réfuter D.**
D : $F_2=1$ est impair, donc l'affirmation est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier $n\ge2$ possède un diviseur premier. », la proposition B : « Tout entier $n\ge2$ s'écrit comme produit de nombres premiers. » et la proposition C : « Pour tout $n\ge0$, $F_0+F_1+\cdots+F_n=F_{n+2}-1$. ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+2u_n$. Pour $n=0$, $u_2=u_1+2u_0=1$. Pour $n=1$, $u_3=u_2+2u_1=1+2=3$.
**Étape 2 — Poursuivre le calcul.**
On obtient $u_4=u_3+2u_2=3+2=5$, puis $u_5=u_4+2u_3=5+6=11$.
**Étape 3 — Additionner.**
La somme demandée vaut $u_1+u_2+u_3+u_4+u_5=1+1+3+5+11$. On obtient $21$. On vérifie que $u_5=u_4+2u_3=5+6=11$, et que la somme ne comprend pas $u_0=0$, ce qui ne change pas le total.

> **Conclusion.** La réponse est $\boxed{21}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : l'initialisation se fait au premier entier concerné, $n=2$ : l'entier $2$ est premier, donc son propre diviseur premier. A est vraie. B : dans le cas où $n+1$ est premier, il est bien son propre diviseur premier, ce qui termine l'hérédité. B est vraie.
**Étape 2 — Vérifier C.**
C : si $n+1$ est composé, on écrit $n+1=ab$ avec $2\le a\le n$. L'hypothèse de récurrence forte appliquée à $a$ donne un diviseur premier $p$ de $a$ ; comme $a$ divise $n+1$, $p$ divise $n+1$. C est vraie.
**Étape 3 — Réfuter D.**
D : l'hypothèse de récurrence forte porte sur tous les entiers de $2$ à $n$, et non seulement sur les entiers pairs. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation consiste à vérifier la propriété pour $n=2$. », la proposition B : « Si $n+1$ est premier, il est son propre diviseur premier. » et la proposition C : « Si $n+1=ab$ avec $2\le a\le n$, l'hypothèse de récurrence forte appliquée à $a$ fournit un diviseur premier $p$ de $a$, qui divise aussi $n+1$. ».`,
  ],
  "1re-suites-p11-s4": [
    r`**Étape 1 — Identifier le rang initial.**\nLa propriété $P(n)$ est donnée pour $n\ge 1$. L'initialisation consiste donc à vérifier $P(1)$ : la somme s'arrête au terme $2\times 1-1=1$ et le membre de droite vaut $1^2$.

**Étape 2 — Calculer les deux membres pour $n=1$.**\nÀ gauche, il n'y a qu'un seul terme : $1$. À droite, on obtient $1^2=1$. Les deux membres valent bien $1$.

**Étape 3 — Conclure.**\nL'initialisation est vérifiée : $P(1)$ est vraie. La valeur commune aux deux membres est $1$.

> **Conclusion.** La valeur obtenue est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses de Bernoulli.**\nL'inégalité de Bernoulli énonce que pour tout réel $a\ge 0$ et tout entier $n\ge 1$, on a $(1+a)^n\ge 1+na$.

**Étape 2 — Remplacer $a$ par $2$.**\nIci $a=2\ge 0$, donc pour tout entier $n\ge 1$, on a $(1+2)^n\ge 1+n\times 2$. Les deux membres s'écrivent donc $3^n$ à gauche et $1+2n$ à droite, avec $3^n\ge 1+2n$.

**Étape 3 — Conclure.**\nL'inégalité annoncée correspond exactement à Bernoulli avec $a=2$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Repérer le rang de départ.**\nLa propriété $n^2\le 2^n$ est affirmée pour tout entier $n\ge 4$. Au rang initial $n_0=4$, il faut donc comparer $4^2$ et $2^4$.

**Étape 2 — Calculer les deux membres.**\nOn a $4^2=16$ et $2^4=16$. L'inégalité $16\le 16$ est vraie : la propriété est vérifiée au rang $4$.

**Étape 3 — Éliminer les autres propositions.**\n$0^2\le 2^0$ et $1^2\le 2^1$ sont vrais mais ne correspondent pas au rang de départ $n_0=4$. Au rang $3$, $3^2=9>8=2^3$ est faux. Seule la proposition D correspond à l'initialisation demandée.

> **Conclusion.** La bonne réponse est la proposition D : « $4^2\le 2^4$ ».`,
    r`**Étape 1 — Identifier $n$.**\nLa somme $1+3+5+\cdots+13$ est la somme des nombres impairs de $1$ à $2n-1$. Le dernier terme vérifie $2n-1=13$, donc $2n=14$ et $n=7$.

**Étape 2 — Appliquer la formule.**\nD'après l'identité $1+3+\cdots+(2n-1)=n^2$, la somme vaut $n^2=7^2=49$.

**Étape 3 — Vérifier directement.**\nOn additionne : $1+3=4$, puis $4+5=9$, $9+7=16$, $16+9=25$, $25+11=36$ et $36+13=49$. On retrouve bien les carrés successifs.

> **Conclusion.** La somme vaut $\boxed{49}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence.**\nPour prouver qu'une propriété $P(n)$ est vraie pour tout $n\ge n_0$, on vérifie d'abord l'initialisation $P(n_0)$, puis l'hérédité.

**Étape 2 — Formuler l'hérédité.**\nL'hérédité consiste à fixer un entier $n\ge n_0$ quelconque, à supposer que $P(n)$ est vraie, puis à démontrer que $P(n+1)$ est vraie. On écrit donc : pour tout $n\ge n_0$, $P(n)$ implique $P(n+1)$.

**Étape 3 — Éliminer les autres propositions.**\nL'initialisation correspond à la proposition A, la conclusion à la proposition C et une vérification d'exemples à la proposition D. Seule la proposition B décrit l'hérédité.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $n\ge n_0$, $P(n)$ implique $P(n+1)$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**\nOn applique l'inégalité de Bernoulli $(1+a)^n\ge 1+na$ avec $a=0,1$ et $n=10$. Comme $a=0,1\ge 0$ et $n=10\ge 1$, les hypothèses sont satisfaites.

**Étape 2 — Calculer le membre de droite.**\nOn a $1+na=1+10\times 0,1=1+1=2$.

**Étape 3 — Conclure.**\nL'inégalité donne $(1+0,1)^{10}\ge 2$. La valeur minorante obtenue est donc $2$ (la valeur exacte est d'ailleurs environ $2,59$).

> **Conclusion.** Le minorant obtenu est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier l'initialisation.**\nPour $n=4$, on a $4^2=16$ et $2^4=16$, donc $4^2\le 2^4$. La propriété est vraie au rang initial $n_0=4$.

**Étape 2 — Vérifier l'hérédité.**\nSupposons que $n^2\le 2^n$ pour un entier $n\ge 4$. Alors $2^{n+1}=2\times 2^n\ge 2n^2$. Or $(n+1)^2\le 2n^2$ pour $n\ge 3$, car $(n+1)^2-2n^2=-n^2+2n+1=-(n-1)^2+2\le 0$. Donc $(n+1)^2\le 2n^2\le 2^{n+1}$.

**Étape 3 — Conclure.**\nPar le principe de récurrence, $n^2\le 2^n$ pour tout entier $n\ge 4$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $n$.**\nLa somme $1+3+5+\cdots+23$ s'écrit $1+3+\cdots+(2n-1)$ avec $2n-1=23$, donc $2n=24$ et $n=12$.

**Étape 2 — Appliquer l'identité.**\nLa formule du cours donne $1+3+\cdots+(2n-1)=n^2$, donc la somme vaut $12^2=144$.

**Étape 3 — Vérifier par les premiers termes.**\nOn sait que la somme des $n$ premiers nombres impairs est le carré de $n$ : pour $n=12$, on obtient bien $144$. On peut aussi vérifier que $1+3+\cdots+23$ comporte $12$ termes, de $1=2\times 1-1$ à $23=2\times 12-1$.

> **Conclusion.** La somme vaut $\boxed{144}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**\nA : c'est l'inégalité de Bernoulli pour $a\ge 0$ et $n\ge 1$. Vraie.\nB : c'est l'identité de la somme des $n$ premiers nombres impairs, égale à $n^2$. Vraie.\nC : c'est le résultat du formulaire, valable pour tout $n\ge 4$ (initialisation à $n=4$ et hérédité par récurrence). Vraie.

**Étape 2 — Analyser la proposition D.**\nD : l'étape d'hérédité consiste à montrer que $P(n)$ implique $P(n+1)$ pour tout $n\ge n_0$. Vérifier $P(n_0)$ correspond à l'initialisation, pas à l'hérédité. Fausse.

**Étape 3 — Conclure.**\nLes affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $a\ge 0$ et tout $n\ge 1$, $(1+a)^n\ge 1+na$. », la proposition B : « Pour tout $n\ge 1$, $1+3+\cdots+(2n-1)=n^2$. » et la proposition C : « Pour tout $n\ge 4$, $n^2\le 2^n$. ».`,
    r`**Étape 1 — Calculer les deux puissances.**\nPour $n=5$, on a $2^n=2^5=32$ et $n^2=5^2=25$.

**Étape 2 — Calculer la différence.**\nOn retranche : $2^5-5^2=32-25=7$.

**Étape 3 — Interpréter.**\nLa différence est positive, ce qui confirme que $5^2\le 2^5$ : la propriété $n^2\le 2^n$ est bien vérifiée au rang $5$. On peut aussi vérifier que $2^n$ croît plus vite que $n^2$ à partir de $n=4$.

> **Conclusion.** La différence vaut $\boxed{7}$.`,
    r`**Étape 1 — Identifier les paramètres de Bernoulli.**\nL'inégalité de Bernoulli s'écrit $(1+a)^n\ge 1+na$ pour $a\ge 0$ et $n\ge 1$. Ici $a=1$ et $n=4$.

**Étape 2 — Calculer le membre de droite.**\nOn obtient $1+na=1+4\times 1=5$. L'inégalité affirme donc $(1+1)^4\ge 5$, c'est-à-dire $2^4\ge 5$.

**Étape 3 — Vérifier et éliminer.**\nOn a bien $2^4=16\ge 5$. Les propositions $4$, $8$ et $16$ ne correspondent pas à $1+na$ : $16$ est la valeur du membre de gauche. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Rappeler le domaine de validité.**\nL'inégalité de Bernoulli $(1+a)^n\ge 1+na$ n'est garantie que pour $a\ge 0$ et $n\ge 1$. L'affirmation qui prétend qu'elle vaut pour tout réel $a$ est donc suspecte.

**Étape 2 — Chercher un contre-exemple avec $a<0$.**\nPrenons $a=-3$ et $n=5$. Alors $(1+a)^n=(-2)^5=-32$ et $1+na=1+5\times(-3)=1-15=-14$. Or $-32\ge -14$ est faux.

**Étape 3 — Conclure.**\nL'inégalité n'est pas vraie pour tout réel $a$ : l'hypothèse $a\ge 0$ est indispensable. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier $n$.**\nLa somme $1+3+5+\cdots+29$ est la somme des nombres impairs de $1$ à $2n-1$. Le dernier terme donne $2n-1=29$, donc $2n=30$ et $n=15$.

**Étape 2 — Appliquer la formule.**\nD'après $1+3+\cdots+(2n-1)=n^2$, la somme vaut $15^2=225$.

**Étape 3 — Vérifier.**\nLa somme comporte $15$ termes, tous impairs, de $1$ à $29$. La moyenne des extrêmes vaut $\frac{1+29}{2}=15$, donc la somme vaut $15\times 15=225$, ce qui confirme le résultat.

> **Conclusion.** La somme vaut $\boxed{225}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**\nA : $4^2=16$ et $2^4=16$, donc $4^2\le 2^4$. Vraie.\nB : $5^2=25$ et $2^5=32$, donc $5^2\le 2^5$. Vraie.\nC : $6^2=36$ et $2^6=64$, donc $6^2\le 2^6$. Vraie.

**Étape 2 — Vérifier la proposition D.**\nD : $3^2=9$ et $2^3=8$, donc $9\le 8$ est faux. Le rang $n=3$ est précisément le contre-exemple qui explique pourquoi la propriété $n^2\le 2^n$ n'est vraie qu'à partir de $n=4$.

**Étape 3 — Conclure.**\nLes inégalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4^2\le 2^4$ », la proposition B : « $5^2\le 2^5$ » et la proposition C : « $6^2\le 2^6$ ».`,
    r`**Étape 1 — Identifier $n$.**\nLa somme $1+3+5+\cdots+19$ s'arrête au terme $2n-1=19$, donc $2n=20$ et $n=10$.

**Étape 2 — Appliquer l'identité des nombres impairs.**\nOn a $1+3+\cdots+(2n-1)=n^2$, donc la somme vaut $10^2=100$.

**Étape 3 — Éliminer les autres propositions.**\n$90$ serait la somme des $9$ premiers impairs, $121=11^2$ celle des $11$ premiers et $55=\frac{10\times 11}{2}$ la somme des entiers de $1$ à $10$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $100$ ».`,
    r`**Étape 1 — Vérifier les hypothèses de Bernoulli.**\nIci $a=0,05\ge 0$ et $n=20\ge 1$. L'inégalité $(1+a)^n\ge 1+na$ s'applique donc.

**Étape 2 — Calculer le membre de droite.**\nOn obtient $1+na=1+20\times 0,05=1+1=2$.

**Étape 3 — Conclure.**\nAinsi $(1+0,05)^{20}\ge 2$. La valeur minorante fournie par Bernoulli est donc $2$ (la valeur exacte est environ $2,65$).

> **Conclusion.** Le minorant obtenu est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler les trois temps du raisonnement.**\nPour démontrer par récurrence une propriété $P(n)$ pour tout $n\ge n_0$, on procède en trois étapes : initialisation, hérédité, conclusion.

**Étape 2 — Préciser initialisation et hérédité.**\nL'initialisation consiste à vérifier $P(n_0)$. L'hérédité consiste à démontrer que pour tout $n\ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie.

**Étape 3 — Conclure.**\nCes deux étapes établies, le principe de récurrence permet d'affirmer que $P(n)$ est vraie pour tout entier $n\ge n_0$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les deux puissances.**\nPour $n=8$, on a $2^n=2^8=256$ et $n^2=8^2=64$.

**Étape 2 — Calculer la différence.**\nOn obtient $2^n-n^2=256-64=192$.

**Étape 3 — Interpréter.**\nLa différence est positive, donc $8^2\le 2^8$, ce qui est cohérent avec l'inégalité $n^2\le 2^n$ valable pour tout $n\ge 4$. L'écart entre les deux membres augmente ensuite très vite.

> **Conclusion.** La différence vaut $\boxed{192}$.`,
    r`**Étape 1 — Écrire l'hypothèse de récurrence.**\nOn suppose que pour un certain entier $n\ge 1$, on a $P(n)$ : $1+3+\cdots+(2n-1)=n^2$.

**Étape 2 — Former $P(n+1)$.**\nLa somme au rang $n+1$ s'écrit $1+3+\cdots+(2n-1)+(2n+1)$. En utilisant l'hypothèse de récurrence, elle vaut $n^2+(2n+1)=(n+1)^2$. La propriété $P(n+1)$ est donc vraie.

**Étape 3 — Conclure.**\nL'hérédité consiste bien à supposer $P(n)$ pour un $n\ge 1$ quelconque puis à démontrer $P(n+1)$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « Supposer $1+3+\cdots+(2n-1)=n^2$ pour un certain $n\ge 1$, puis montrer $1+3+\cdots+(2n+1)=(n+1)^2$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**\nPour $a=0$, le membre de gauche vaut $(1+0)^n=1$ et le membre de droite vaut $1+n\times 0=1$. L'inégalité $1\ge 1$ est vraie pour tout $n\ge 1$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**\nB : c'est l'identité $1+3+\cdots+(2n-1)=n^2$, valable pour tout $n\ge 1$. Vraie.\nD : c'est le principe de récurrence : initialisation $P(n_0)$ et hérédité pour tout $n\ge n_0$ entraînent $P(n)$ pour tout $n\ge n_0$. Vraie.

**Étape 3 — Vérifier la proposition C.**\nC : pour $n=3$, on a $3^2=9>8=2^3$, donc l'inégalité $n^2\le 2^n$ est fausse au rang $3$. Elle n'est vraie que pour $n\ge 4$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a=0$ et $n\ge 1$, l'inégalité de Bernoulli donne $(1+0)^n\ge 1+n\times 0$. », la proposition B : « Pour tout $n\ge 1$, $1+3+\cdots+(2n-1)=n^2$. » et la proposition D : « Si $P(n_0)$ est vraie et si $P(n)$ implique $P(n+1)$ pour tout $n\ge n_0$, alors $P(n)$ est vraie pour tout $n\ge n_0$. ».`,
  ],
  "tle-suites-limites-p11-s6": [
    r`**Étape 1 — Identifier $n$ et $x$.**
Dans l'expression $1+nx$, on remplace $n$ par $4$ et $x$ par $2$.

**Étape 2 — Calculer.**
On obtient $1+nx=1+4\times 2=1+8$.

**Étape 3 — Conclure.**
Ainsi $1+nx=9$. La valeur cherchée est $9$. L'inégalité de Bernoulli affirme alors $(1+2)^4\ge 9$, c'est-à-dire $81\ge 9$, ce qui est vrai. Le membre de gauche se calcule en remarquant que $1+2=3$ et $3^4=81$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence.**
Pour démontrer que $P(n)$ est vraie pour tout $n\ge n_0$, on établit l'initialisation $P(n_0)$, l'hérédité $P(n)\Rightarrow P(n+1)$ pour tout $n\ge n_0$, puis on conclut.

**Étape 2 — Identifier la proposition.**
La proposition D mentionne les trois moments : initialisation, hérédité et conclusion. A et B n'en gardent qu'un seul et C omet l'hérédité.

**Étape 3 — Vérifier sur un exemple.**
Pour $P(n): 2^n\ge 1$, on vérifie $P(0)$, puis on suppose $P(n)$ vraie pour un $n\ge 0$ fixé et on montre $P(n+1)$, avant de conclure pour tout $n\ge 0$. C'est bien la démarche de D.

> **Conclusion.** La bonne réponse est la proposition D : « l'initialisation, l'hérédité et la conclusion ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=0$, le membre de gauche vaut $1$ et le membre de droite vaut $\frac{1-q}{1-q}=1$. L'égalité est vraie au rang $0$.

**Étape 2 — Vérifier l'hérédité.**
Si $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$, alors en ajoutant $q^{n+1}$ on obtient $\frac{1-q^{n+1}+q^{n+1}(1-q)}{1-q}=\frac{1-q^{n+2}}{1-q}$.

**Étape 3 — Conclure.**
Par le principe de récurrence, l'égalité est vraie pour tout $n\in\mathbb{N}$. La réponse est positive. La condition $q\ne 1$ assure que le dénominateur $1-q$ est non nul.

> **Conclusion.** La réponse est « oui » : pour $q\ne 1$, on a $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$ pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
On a $1+x=1+1=2$, donc $(1+x)^n=2^n$.

**Étape 2 — Remplacer $n$ par $0$.**
On obtient $2^0=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On vérifie que le membre de droite de Bernoulli vaut aussi $1+0\times 1=1$ : il y a égalité au rang $0$. Pour $n=1$, on obtient encore $2\ge 2$, tandis que pour $n=2$, on a $4\ge 3$ : l'inégalité devient stricte.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Bernoulli.**
Pour tout entier $n\in\mathbb{N}$ et tout réel $x\ge 0$, on a $(1+x)^n\ge 1+nx$.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cet énoncé. A donne l'inégalité inverse, C est une égalité fausse en général et D majore le second membre par une quantité plus grande.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=1$ et $n=2$, on a $(1+1)^2=4$ et $1+2\times 1=3$, donc $4\ge 3$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(1+x)^n\ge 1+nx$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $q=2$ et $n=3$. La somme vaut $S_3=1+2+2^2+2^3$.

**Étape 2 — Calculer les termes.**
On obtient $S_3=1+2+4+8$.

**Étape 3 — Additionner et vérifier.**
Ainsi $S_3=15$. La formule donne $\frac{1-2^4}{1-2}=\frac{1-16}{-1}=15$. La valeur cherchée est $15$. La somme comporte quatre termes, de $q^0=1$ à $q^3=8$, et la formule de la somme géométrique donne le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Rappeler le début de l'hérédité.**
Dans l'hérédité, on fixe un entier $n\ge 0$ et on suppose l'inégalité vraie au rang $n$ : $(1+x)^n\ge 1+nx$.

**Étape 2 — Identifier la proposition.**
La proposition A décrit cette démarche. B est l'initialisation, C est la conclusion que l'on cherche à atteindre et D est une hypothèse sans rapport avec le sujet.

**Étape 3 — Poursuivre le calcul.**
En multipliant par $1+x\ge 1>0$, on obtient $(1+x)^{n+1}\ge(1+nx)(1+x)=1+(n+1)x+nx^2\ge 1+(n+1)x$. On reconnaît bien l'hérédité décrite en A.

> **Conclusion.** La bonne réponse est la proposition A : « supposer l'inégalité vraie au rang $n$ et montrer l'inégalité au rang $n+1$ ».`,
    r`**Étape 1 — Rappeler l'hérédité.**
L'hérédité consiste à démontrer que, pour tout entier $n\ge n_0$, si $P(n)$ est vraie, alors $P(n+1)$ est vraie.

**Étape 2 — Justifier le quantificateur.**
Le quantificateur « pour tout $n\ge n_0$ » est indispensable : on ne doit pas se limiter à un rang particulier. Une vérification pour quelques valeurs ne prouve pas l'implication générale.

**Étape 3 — Conclure.**
La réponse est positive : l'hérédité doit être démontrée pour tout $n\ge n_0$. Par exemple, pour Bernoulli, le calcul est valable pour tout $n\ge 0$ sans exception.

> **Conclusion.** La réponse est « oui » : l'hérédité doit être démontrée pour tout $n\ge n_0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $n=0$, $(1+x)^0=1$ et $1+0\times x=1$, donc l'égalité est vraie : vrai. B : comme $x\ge 0$, $1+x\ge 1>0$ ; en multipliant l'hypothèse par $1+x$, on obtient l'inégalité annoncée : vrai.

**Étape 2 — Vérifier C et réfuter D.**
C est le développement de $(1+nx)(1+x)$ : $1+x+nx+nx^2=1+(n+1)x+nx^2$ : vrai. D est fausse : pour $x=0$, l'inégalité devient $1\ge 1$, qui est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elle est vraie au rang $n=0$ », la proposition B : « si $(1+x)^n\ge 1+nx$ et $x\ge 0$, alors $(1+x)^{n+1}\ge (1+nx)(1+x)$ » et la proposition C : « on a $(1+nx)(1+x)=1+(n+1)x+nx^2$ ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour $q\ne 1$, la somme des $n+1$ premiers termes de la suite géométrique de raison $q$ et de premier terme $1$ est $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à cette formule. A omet le terme $q^n$ (exposant $n$ au lieu de $n+1$), B est une expression sans rapport et D a un dénominateur erroné.

**Étape 3 — Vérifier sur un exemple.**
Pour $q=2$ et $n=3$, la formule donne $\frac{1-2^4}{1-2}=15$, ce qui correspond à $1+2+4+8=15$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1-q^{n+1}}{1-q}$ ».`,
    r`**Étape 1 — Identifier les termes.**
Pour $q=3$ et $n=2$, la somme vaut $S_2=1+3+3^2$.

**Étape 2 — Calculer.**
On obtient $S_2=1+3+9$.

**Étape 3 — Additionner et vérifier.**
Ainsi $S_2=13$. La formule donne $\frac{1-3^3}{1-3}=\frac{1-27}{-2}=13$. La valeur cherchée est $13$. La somme comporte trois termes, de $q^0=1$ à $q^2=9$, et la raison vaut $3$. Le calcul direct $1+3+9$ confirme bien le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Définir $S_n$.**
On pose $S_n=1+q+\cdots+q^n$. Alors $S_{n+1}=1+q+\cdots+q^n+q^{n+1}$.

**Étape 2 — Faire apparaître $S_n$.**
On reconnaît les termes de $S_n$ dans $S_{n+1}$ : $S_{n+1}=S_n+q^{n+1}$.

**Étape 3 — Identifier la proposition.**
La proposition D correspond à cette relation. A retranche le dernier terme, B est une expression fausse et C multiplierait toute la somme par $q$, ce qui ne correspond pas à $S_{n+1}$.

> **Conclusion.** La bonne réponse est la proposition D : « $S_{n+1}=S_n+q^{n+1}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
On a $1+x=1+0=1$, donc $(1+x)^n=1^n=1$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Calculer le membre de droite.**
On obtient $1+n\times 0=1$.

**Étape 3 — Comparer.**
On a bien $1\ge 1$ pour tout $n$. L'inégalité est donc vraie. La réponse est positive : il y a même égalité lorsque $x=0$.

> **Conclusion.** La réponse est « oui » : pour $x=0$, l'inégalité $(1+x)^n\ge 1+nx$ est vraie pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule du cours pour $q\ne 1$ : vraie. B est le cas $q=1$ : la somme vaut $n+1$ termes égaux à $1$ : vraie. D est vraie : la formule se démontre par récurrence sur $n$.

**Étape 2 — Réfuter C.**
C est fausse : elle utilise l'exposant $n$ au lieu de $n+1$ et oublie le terme $q^n$. Par exemple, pour $q=2$ et $n=1$, elle donne $\frac{1-2}{1-2}=1$ alors que $1+2=3$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $q\ne 1$, $S_n=\frac{1-q^{n+1}}{1-q}$ », la proposition B : « pour $q=1$, $S_n=n+1$ » et la proposition D : « l'égalité pour $q\ne 1$ se démontre par récurrence ».`,
    r`**Étape 1 — Remplacer $x$ par $3$.**
On a $1+x=1+3=4$, donc $(1+x)^n=4^n$.

**Étape 2 — Remplacer $n$ par $2$.**
On obtient $4^2$.

**Étape 3 — Calculer et vérifier.**
Ainsi $(1+x)^n=16$. La valeur cherchée est $16$. L'inégalité de Bernoulli donne $16\ge 1+2\times 3=7$, ce qui est bien vrai. On peut vérifier directement que $4^2=16$ et que $1+2\times 3=7$. Comme $16\ge 7$, l'inégalité est satisfaite.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Identifier $n$ et $x$.**
Dans $1+nx$, on remplace $n$ par $4$ et $x$ par $\frac12$.

**Étape 2 — Calculer.**
On obtient $1+nx=1+4\times\frac12=1+2$.

**Étape 3 — Conclure.**
Ainsi $1+nx=3$. La valeur cherchée est $3$. Bernoulli affirme alors $(1+\frac12)^4\ge 3$, c'est-à-dire $1{,}5^4\ge 3$, ce qui est vrai. On vérifie directement que $(1{,}5)^4=5{,}0625$, qui est bien supérieur à $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier $n$ et $x$.**
On a $n=2$ et $x=0{,}5$. L'inégalité de Bernoulli s'écrit $(1+0{,}5)^2\ge 1+2\times 0{,}5$.

**Étape 2 — Calculer les deux membres.**
Le membre de gauche vaut $(1{,}5)^2=2{,}25$ et le membre de droite vaut $1+1=2$. On obtient donc $2{,}25\ge 2$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B correspond à $(1{,}5)^2\ge 2$. A et C sont fausses car $2{,}25$ n'est pas inférieur à $2$ ni à $1{,}5$. D est fausse car $2{,}25<2{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $(1{,}5)^2\ge 2$ ».`,
    r`**Étape 1 — Examiner le dénominateur.**
Dans la formule $\frac{1-q^{n+1}}{1-q}$, le dénominateur vaut $1-q$. Pour $q=1$, il vaut $1-1=0$.

**Étape 2 — Conclure sur la définition.**
La division par $0$ n'est pas définie. La formule n'a donc pas de sens pour $q=1$.

**Étape 3 — Préciser le cas $q=1$.**
Lorsque $q=1$, la somme vaut $1+1+\cdots+1=n+1$, ce qui est la formule adaptée. La réponse est négative : la formule donnée n'est pas définie pour $q=1$.

> **Conclusion.** La réponse est « non » : pour $q=1$, la formule $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$ n'est pas définie.`,
    r`**Étape 1 — Vérifier A.**
A est l'initialisation d'une réciproque : il faut vérifier $P(n_0)$ : vrai.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : vérifier $P(n)$ à un seul rang autre que $n_0$ ne démarre pas la récurrence. C est vraie : on suppose $P(n)$ vraie pour un $n\ge n_0$ fixé. D est vraie : pour prouver l'hérédité, on démontre $P(n+1)$ en utilisant l'hypothèse $P(n)$.

**Étape 3 — Conclure.**
Les étapes A, C et D sont correctes, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « vérifier $P(n_0)$ », la proposition C : « supposer $P(n)$ vraie pour un $n\ge n_0$ fixé » et la proposition D : « démontrer $P(n+1)$ en utilisant $P(n)$ ».`,
    r`**Étape 1 — Identifier $n$ et $x$.**
Dans $1+nx$, on remplace $n$ par $5$ et $x$ par $1$.

**Étape 2 — Calculer.**
On obtient $1+nx=1+5\times 1=1+5$.

**Étape 3 — Conclure.**
Ainsi $1+nx=6$. La valeur cherchée est $6$. Bernoulli affirme alors $(1+1)^5\ge 6$, c'est-à-dire $32\ge 6$, ce qui est vrai. On vérifie directement que $(1+1)^5=2^5=32$ et que $1+5\times 1=6$. L'inégalité $32\ge 6$ est largement satisfaite.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
  ],
};
