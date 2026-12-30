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
  "tle-recurrence-inegalites-s0": [
    { title: r`Ce que l'on suppose dans l'hérédité`, prompt: r`Dans une démonstration par récurrence de $2^n\ge n+1$ pour tout $n\in\mathbb{N}$, que suppose-t-on dans l'étape d'hérédité ?`, type: "qcm", options: [r`on suppose $2^n\ge n+1$ pour un entier $n\in\mathbb{N}$ quelconque fixé, et on démontre $2^{n+1}\ge n+2$`, r`on suppose $2^{n+1}\ge n+2$ et on en déduit $2^n\ge n+1$`, r`on suppose l'inégalité vraie pour $n=0$ seulement`, r`on vérifie l'inégalité pour $n=0,1,2$ puis on conclut`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Évaluer le minorant dans l'hérédité`, prompt: r`Dans l'hérédité de la propriété $2^n\ge n+1$, on écrit $2^{n+1}=2\cdot2^n\ge2(n+1)$. Pour $n=4$, quelle valeur numérique obtient-on pour ce minorant $2(n+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Reconnaître l'étape d'hérédité`, prompt: r`Vrai ou faux : dans une démonstration par récurrence, l'hérédité consiste à vérifier la propriété au rang $n_0+1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Initialisation pour la factorielle`, prompt: r`Soit $P(n)$ la propriété : « $n!\ge2^{n-1}$ » pour $n\ge1$. Quelle initialisation est correcte ?`, type: "qcm", options: [r`$P(0)$ : $0!=0$ et $2^{0-1}=0$, donc $0\ge0$`, r`$P(2)$ : $2!=2$ et $2^{2-1}=4$, donc $2\ge4$`, r`$P(1)$ : $1!=1$ et $2^{1-1}=1$, donc $1\ge1$`, r`$P(1)$ : $1!=1$ et $2^{1-1}=2$, donc $1\ge2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Étapes correctes pour la factorielle`, prompt: r`Pour démontrer par récurrence que $n!\ge2^{n-1}$ pour tout $n\ge1$, quelles étapes sont correctes ?`, type: "multi", options: [r`Initialisation : au rang $1$, $1!=1\ge1=2^{1-1}$.`, r`Hérédité : si $n!\ge2^{n-1}$ pour un $n\ge1$ fixé, alors $(n+1)!=(n+1)\cdot n!\ge(n+1)2^{n-1}\ge2\cdot2^{n-1}=2^n$ car $n+1\ge2$.`, r`Conclusion : la propriété est vraie pour tout $n\ge1$ par le principe de récurrence.`, r`Hérédité : si $n!\ge2^{n-1}$, alors $(n+1)!=n!+1\ge2^{n-1}+1=2^n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Marge dans l'étape d'hérédité`, prompt: r`Dans l'hérédité de la propriété $2^n\ge n+1$, on compare $2(n+1)$ et $n+2$. Pour $n=5$, calculer la différence $2(n+1)-(n+2)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Propager une inégalité par une fonction croissante`, prompt: r`Pour une suite récurrente $u_{n+1}=f(u_n)$, comment propage-t-on une inégalité $u_n\le v_n$ d'un rang au suivant lorsque $f$ est croissante ?`, type: "qcm", options: [r`si $f$ est croissante, appliquer $f$ aux deux membres renverse l'ordre : $f(u_n)\ge f(v_n)$`, r`si $f$ est croissante, appliquer $f$ aux deux membres conserve l'ordre : $f(u_n)\le f(v_n)$`, r`il faut que $f$ soit décroissante pour conserver l'ordre`, r`on ne peut jamais appliquer $f$ à une inégalité`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Effet d'une fonction décroissante sur l'ordre`, prompt: r`Vrai ou faux : si $f$ est décroissante sur un intervalle stable $I$, alors l'ordre des inégalités est conservé par $f$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Hérédité correcte pour un encadrement`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\dfrac12u_n+1$. On veut montrer que $1\le u_n\le2$ pour tout $n\in\mathbb{N}$. Quelle hérédité est correcte ?`, type: "qcm", options: [r`si $1\le u_n\le2$, alors $u_{n+1}=\dfrac12u_n+1\ge\dfrac12\times2+1=2$`, r`si $1\le u_n\le2$, alors $\dfrac12\times1+1\le u_{n+1}\le\dfrac12\times2+1$, soit $\dfrac32\le u_{n+1}\le2$, donc $1\le u_{n+1}\le2$`, r`si $1\le u_n\le2$, alors $u_{n+1}=\dfrac12u_n+1\le\dfrac12\times1+1=\dfrac32$`, r`il suffit de vérifier $u_1$ et $u_2$ pour conclure par récurrence`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer un terme de la suite`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\dfrac12u_n+1$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 3 },
    { title: r`Intervalle stable et récurrence`, prompt: r`Vrai ou faux : si $f$ est croissante sur un intervalle $I$, si $f(I)\subset I$ et si $u_{n+1}=f(u_n)$ avec $u_0\in I$, alors on peut démontrer par récurrence que $u_n\in I$ pour tout $n\in\mathbb{N}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Affirmations sur le mécanisme de l'hérédité`, prompt: r`Parmi les affirmations suivantes sur l'hérédité d'une inégalité, lesquelles sont vraies ?`, type: "multi", options: [r`Pour démontrer $P(n)$ pour tout $n\ge n_0$, on suppose $P(n)$ vraie pour un entier $n\ge n_0$ quelconque, puis on démontre $P(n+1)$.`, r`Si $f$ est croissante sur un intervalle contenant $u_n$ et $v_n$, alors $u_n\le v_n$ entraîne $f(u_n)\le f(v_n)$.`, r`Si $f$ est décroissante, alors $u_n\le v_n$ entraîne $f(u_n)\le f(v_n)$.`, r`Il faut vérifier l'initialisation $P(n_0)$ en plus de l'hérédité.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Seuil pour l'inégalité deux puissance n contre n au carré plus un`, prompt: r`Déterminer le plus petit entier $n_0$ tel que l'inégalité $2^n\ge n^2+1$ soit vraie pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Étude d'une suite homographique croissante`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=\dfrac{2u_n+3}{u_n+2}$ pour tout $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $1\le u_n\le2$.`, r`La fonction $f(x)=\dfrac{2x+3}{x+2}$ est décroissante sur $[1\,;\,2]$.`, r`$f([1\,;\,2])=\left[\dfrac53\,;\,\dfrac74\right]$.`, r`Si $u_n\ge1$, alors $u_{n+1}\ge\dfrac53$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Composition de deux fonctions décroissantes`, prompt: r`Vrai ou faux : si $f$ est décroissante sur un intervalle stable $I$, alors $f\circ f$ est croissante sur $I$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Calculer u deux pour une suite homographique`, prompt: r`Soit $(u_n)$ définie par $u_0=\dfrac12$ et $u_{n+1}=\dfrac{1}{u_n+2}$. On écrit $u_2=\dfrac{p}{q}$ avec $p$ et $q$ entiers premiers entre eux. Calculer $p+q$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 4 },
    { title: r`Intervalle stable pour une fonction décroissante`, prompt: r`Soit $f(x)=\dfrac{1}{x+2}$, $I=\left[\dfrac13\,;\,\dfrac12\right]$ et $(u_n)$ définie par $u_0=\dfrac12$ et $u_{n+1}=f(u_n)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est croissante sur $I$ et $f(I)\subset I$.`, r`$f(I)=\left[\dfrac37\,;\,\dfrac25\right]$.`, r`$f$ est décroissante sur $I$ et $f(I)\not\subset I$.`, r`$f$ est décroissante sur $I$ et $f(I)=\left[\dfrac25\,;\,\dfrac37\right]\subset I$, donc $u_n\in I$ pour tout $n\in\mathbb{N}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Suites extraites par composition`, prompt: r`Soit $(u_n)$ définie par $u_0=\dfrac12$ et $u_{n+1}=\dfrac{1}{u_n+2}$, $f(x)=\dfrac{1}{x+2}$, $g=f\circ f$ et $I=\left[\dfrac13\,;\,\dfrac12\right]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $u_n\in I$.`, r`$g(x)=\dfrac{x+2}{2x+5}$ pour tout $x\in I$.`, r`$g$ est décroissante sur $I$.`, r`$g$ est croissante sur $I$ et $u_2<u_0$, donc la suite $(u_{2n})$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Équation limite pour une suite homographique`, prompt: r`Soit $(u_n)$ définie par $u_0=\dfrac12$ et $u_{n+1}=\dfrac{1}{u_n+2}$. On admet que $(u_n)$ converge vers un réel $\ell>0$. Déterminer $\ell^2+2\ell$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Sens de variation des suites extraites`, prompt: r`Soit $(u_n)$ définie par $u_0=\dfrac12$ et $u_{n+1}=\dfrac{1}{u_n+2}$, $f(x)=\dfrac{1}{x+2}$, $g=f\circ f$ et $I=\left[\dfrac13\,;\,\dfrac12\right]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$g$ est décroissante sur $I$.`, r`$g$ est croissante sur $I$ et $u_2<u_0$, $u_3>u_1$ : les suites $(u_{2n})$ et $(u_{2n+1})$ sont donc respectivement décroissante et croissante.`, r`$u_2=\dfrac{5}{12}>u_0$ et $u_3=\dfrac{12}{29}<u_1$ : les suites $(u_{2n})$ et $(u_{2n+1})$ sont respectivement croissante et décroissante.`, r`$u_2=\dfrac{5}{12}<u_0$ et $u_3=\dfrac{12}{29}>u_1$ : les suites $(u_{2n})$ et $(u_{2n+1})$ sont toutes deux décroissantes.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-recurrence-inegalites-s1": [
    { title: r`Énoncé de l'inégalité de Bernoulli`, prompt: r`Soit $a\ge-1$ un réel et $n\in\mathbb{N}$. Quelle inégalité est toujours vraie ?`, type: "qcm", options: [r`$(1+a)^n\ge1+na$`, r`$(1+a)^n\le1+na$`, r`$(1+a)^n\ge1+n^2a$`, r`$(1+a)^n\ge1+a^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Appliquer Bernoulli avec a égal à 0,1`, prompt: r`En utilisant l'inégalité de Bernoulli avec $a=0{,}1$ et $n=20$, calculer la valeur du minorant $1+na$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Comparer 1,02 puissance 100 et 3`, prompt: r`Vrai ou faux : d'après l'inégalité de Bernoulli, pour $a=0{,}02$ et $n=100$, on a $1{,}02^{100}\ge3$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Minoration de 1,05 puissance n`, prompt: r`Pour $a=0{,}05$, quelle minoration de $1{,}05^n$ donne l'inégalité de Bernoulli pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$1{,}05^n\le1+0{,}05n$`, r`$1{,}05^n\ge1+0{,}05^n$`, r`$1{,}05^n\ge1+0{,}05n$`, r`$1{,}05^n\ge n+0{,}05$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conséquences valides de Bernoulli`, prompt: r`Lesquelles des inégalités suivantes sont des conséquences valides de l'inégalité de Bernoulli ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $1{,}05^n\ge1+0{,}05n$.`, r`Pour tout $n\ge1$, $\left(1+\dfrac1n\right)^n\ge2$.`, r`Pour tout $a\ge-1$ et tout $n\in\mathbb{N}$, $(1+a)^n\le1+na$.`, r`Pour $a=0{,}02$ et $n=100$, $1{,}02^{100}\ge3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Seuil garanti par la minoration de Bernoulli`, prompt: r`À partir de quel entier $n$ la minoration $1+0{,}05n$ issue de l'inégalité de Bernoulli est-elle supérieure ou égale à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Étape clé de la démonstration de Bernoulli`, prompt: r`Dans la démonstration par récurrence de l'inégalité de Bernoulli, à quel moment utilise-t-on l'hypothèse de récurrence $(1+a)^n\ge1+na$ ?`, type: "qcm", options: [r`lors de l'initialisation, en calculant $(1+a)^0$`, r`en multipliant l'inégalité $(1+a)^n\ge1+na$ par $1+a\ge0$`, r`en ajoutant $na^2$ aux deux membres`, r`en remplaçant $a$ par $-a$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Bernoulli donne-t-elle une majoration ?`, prompt: r`Vrai ou faux : l'inégalité de Bernoulli permet de majorer $(1+a)^n$ lorsque $a>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Seuil garanti pour 1,1 puissance n`, prompt: r`En utilisant la minoration de Bernoulli $1+0{,}1n$, déterminer le plus petit entier $n$ tel que l'on soit certain que $1{,}1^n\ge5$.`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Bernoulli avec a égal à un sur n`, prompt: r`Pour $n\ge1$, quelle inégalité obtient-on en appliquant l'inégalité de Bernoulli à $a=\dfrac1n$ ?`, type: "qcm", options: [r`$\left(1+\dfrac1n\right)^n\ge2$`, r`$\left(1+\dfrac1n\right)^n\ge3$`, r`$\left(1+\dfrac1n\right)^n\le2$`, r`$\left(1+\dfrac1n\right)^n\ge n$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Bernoulli prouve-t-elle la convergence ?`, prompt: r`Vrai ou faux : la minoration $\left(1+\dfrac1n\right)^n\ge2$ permet à elle seule de démontrer que la suite $\left(1+\dfrac1n\right)^n$ converge. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Affirmations vraies pour 1,05 puissance n`, prompt: r`Pour $n\ge1$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$1{,}05^n\ge1+0{,}05n$`, r`$1{,}05^{10}\ge1{,}5$`, r`$1{,}05^n\ge1+n$`, r`La minoration $1+0{,}05n$ tend vers $+\infty$ quand $n$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Seuil d'une minoration à 1,03 puissance n`, prompt: r`Déterminer le plus petit entier $n$ tel que $1+0{,}03n\ge10^3$, c'est-à-dire tel que la minoration de Bernoulli garantisse $1{,}03^n\ge10^3$.`, type: "numeric", answer: { type: "numeric", value: 33300 }, difficulty: 4 },
    { title: r`Critiquer une minoration trop grossière`, prompt: r`Un élève veut démontrer que $0{,}98^{50}\ge0{,}3$. Il applique l'inégalité de Bernoulli avec $a=-0{,}02$ et $n=50$ et obtient $0{,}98^{50}\ge0$. Pourquoi son raisonnement ne permet-il pas de conclure ?`, type: "qcm", options: [r`parce que l'inégalité de Bernoulli ne s'applique pas lorsque $a<0$`, r`parce que $0{,}98^{50}$ est en fait inférieur à $0$`, r`parce qu'il faudrait appliquer Bernoulli avec $a=0{,}02$`, r`parce que $0{,}98^{50}\ge0$ n'entraîne pas $0{,}98^{50}\ge0{,}3$ : la minoration obtenue est trop grossière`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Propriétés de l'inégalité de Bernoulli`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $a\ge-1$ et $n\in\mathbb{N}$, $(1+a)^n\ge1+na$.`, r`Pour $a>0$ et $n\ge2$, l'inégalité de Bernoulli fournit une majoration de $(1+a)^n$.`, r`Pour $a>0$ et $n\ge2$, on a strictement $(1+a)^n>1+na$.`, r`Pour $a=-1$ et $n\ge1$, l'inégalité de Bernoulli donne $0\ge1-n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Ce que Bernoulli permet de prouver pour 1,02 puissance 100`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`L'inégalité de Bernoulli appliquée à $a=0{,}02$ et $n=100$ donne $1{,}02^{100}\ge3$, ce qui permet de prouver $1{,}02^{100}\ge7$.`, r`L'inégalité de Bernoulli appliquée à $a=0{,}02$ et $n=100$ donne $1{,}02^{100}\ge3$ ; elle ne permet pas de prouver $1{,}02^{100}\ge7$.`, r`L'inégalité de Bernoulli appliquée à $a=0{,}02$ et $n=100$ donne $1{,}02^{100}\le3$.`, r`L'inégalité de Bernoulli ne s'applique pas à $a=0{,}02$ car $a$ doit être négatif.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Justifier le caractère strict de l'inégalité`, prompt: r`Pour $a>0$ et $n\ge2$, on veut justifier que l'inégalité de Bernoulli est stricte : $(1+a)^n>1+na$. Quelle justification est correcte ?`, type: "qcm", options: [r`parce que l'inégalité de Bernoulli est toujours stricte pour $a\ge-1$`, r`parce que $(1+na)(1+a)=1+(n+1)a+na^2$ avec $na^2>0$, ce qui rend l'inégalité stricte au rang $n+1\ge2$`, r`parce que $1{,}02^n$ est un nombre décimal`, r`parce que l'inégalité de Bernoulli ne s'applique qu'aux entiers pairs`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas d'égalité et stricte inégalité`, prompt: r`Soit $a\ge-1$ et $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $a=0$, ou si $n=0$, ou si $n=1$, l'inégalité de Bernoulli est une égalité.`, r`Si $a>0$ et $n\ge2$, l'inégalité de Bernoulli est stricte.`, r`Si $-1<a<0$ et $n\ge2$, l'inégalité de Bernoulli peut être une égalité.`, r`Pour tout $a\ge-1$ et tout $n\ge1$, $(1+a)^n\ge1+na+a^2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Seuil d'une suite géométrique par Bernoulli`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=1{,}05\,u_n$ pour tout $n\in\mathbb{N}$. En utilisant l'inégalité de Bernoulli, déterminer le plus petit entier $N$ tel que la minoration obtenue garantisse $u_n\ge1000$ pour tout $n\ge N$.`, type: "numeric", answer: { type: "numeric", value: 19980 }, difficulty: 6 },
    { title: r`Conséquence de Bernoulli pour la suite 1 plus 1 sur n`, prompt: r`Soit $u_n=\left(1+\dfrac1n\right)^n$ pour $n\ge1$. Que peut-on affirmer d'après l'inégalité de Bernoulli ?`, type: "qcm", options: [r`Pour tout $n\ge1$, $u_n\ge2$, et cette minoration ne suffit pas à prouver que $(u_n)$ converge.`, r`Pour tout $n\ge1$, $u_n\le2$, donc $(u_n)$ converge.`, r`Pour tout $n\ge1$, $u_n\ge2$, et cette minoration prouve que $(u_n)$ tend vers $+\infty$.`, r`Pour tout $n\ge1$, $u_n\ge n$, donc $(u_n)$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-recurrence-inegalites-s2": [
    { title: r`Critère pour une fonction croissante`, prompt: r`Soit $f$ une fonction croissante sur un intervalle $[a\,;\,b]$ et $(u_n)$ la suite définie par $u_{n+1}=f(u_n)$. Pour montrer par récurrence que $a\le u_n\le b$ pour tout $n\ge 0$, il suffit de vérifier que $u_0\in[a\,;\,b]$ et que :`, type: "qcm", options: [r`$f(a)\ge a$ et $f(b)\le b$`, r`$f(a)\le a$ et $f(b)\ge b$`, r`$f(b)\ge a$ et $f(a)\le b$`, r`$f(a)\ge a$ et $f(b)\ge b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Stabilité de l'intervalle [0,1] par le carré`, prompt: r`Soit $f(x)=x^2$. L'intervalle $[0\,;\,1]$ est-il stable par $f$, c'est-à-dire a-t-on $f([0\,;\,1])\subset[0\,;\,1]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître un intervalle stable`, prompt: r`Soit $f(x)=\dfrac{x+3}{2}$. Parmi les quatre intervalles suivants, lequel est stable par $f$ ?`, type: "qcm", options: [r`$[4\,;\,6]$`, r`$[1\,;\,2]$`, r`$[0\,;\,1]$`, r`$[2\,;\,5]$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Image d'un intervalle par une fonction décroissante`, prompt: r`Soit $f(x)=\dfrac{6}{x+1}$, définie et strictement décroissante sur l'intervalle $I=[1\,;\,3]$. Quelle est la borne inférieure de l'intervalle image $f(I)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Critère pour une fonction décroissante`, prompt: r`Soit $f$ une fonction décroissante sur un intervalle $[a\,;\,b]$. Pour montrer que $f([a\,;\,b])\subset[a\,;\,b]$, il suffit de vérifier que :`, type: "qcm", options: [r`$f(a)\ge a$ et $f(b)\le b$`, r`$f(b)\ge a$ et $f(a)\le b$`, r`$f(a)\le a$ et $f(b)\ge b$`, r`$f(a)\ge b$ et $f(b)\le a$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Stabilité de l'intervalle un deux par l'inverse`, prompt: r`Soit $f(x)=\dfrac{1}{x}$ définie sur $[1\,;\,2]$. L'intervalle $[1\,;\,2]$ est-il stable par $f$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Borne supérieure d'une image par une fonction décroissante`, prompt: r`Soit $f(x)=\dfrac{3}{x+1}$ définie sur $[1\,;\,2]$. La fonction $f$ est décroissante sur $[1\,;\,2]$. Quelle est la borne supérieure de l'intervalle image $f([1\,;\,2])$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Intervalles stables par une fonction affine`, prompt: r`Soit $f(x)=\dfrac{x+5}{2}$. Lesquels des intervalles suivants sont stables par $f$ ?`, type: "multi", options: [r`$[1\,;\,3]$`, r`$[3\,;\,5]$`, r`$[2\,;\,6]$`, r`$[4\,;\,5]$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Stabilité de l'intervalle un deux par la racine`, prompt: r`Soit $f(x)=\sqrt{x+2}$ définie sur $[1\,;\,2]$. L'intervalle $[1\,;\,2]$ est-il stable par $f$ ?`, type: "qcm", options: [r`oui, car $f$ est croissante et $f([1\,;\,2])=[\sqrt3\,;\,2]\subset[1\,;\,2]$`, r`non, car $f(1)=\sqrt3<1$`, r`oui, car $f(2)=2$ seulement`, r`non, car $f(2)>2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Borne supérieure d'une image par une racine`, prompt: r`Soit $f(x)=\sqrt{x+3}$ définie sur $[1\,;\,6]$. La fonction $f$ est croissante sur $[1\,;\,6]$. Quelle est la borne supérieure de l'intervalle image $f([1\,;\,6])$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Stabilité par une fonction décroissante`, prompt: r`Soit $f$ une fonction décroissante sur $[1\,;\,3]$, avec $f(1)=2$ et $f(3)=1$. L'intervalle $[1\,;\,3]$ est-il stable par $f$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Critère de stabilité pour l'exemple du cours`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\dfrac{4}{u_n+2}$. On veut montrer que $1\le u_n\le2$ pour tout $n\in\mathbb{N}$. La fonction $f(x)=\dfrac{4}{x+2}$ est décroissante sur $[1\,;\,2]$. Quelle vérification suffit pour prouver que $f([1\,;\,2])\subset[1\,;\,2]$ ?`, type: "qcm", options: [r`$f(1)\ge1$ et $f(2)\le2$`, r`$f(1)\ge2$ et $f(2)\le1$`, r`$f(1)\le2$ et $f(2)\ge1$`, r`$f(1)\le1$ et $f(2)\ge2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer le terme u trois`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{4}{u_n+2}$ pour tout $n\in\mathbb{N}$. Calculer $u_3$.`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
    { title: r`Propriétés d'une image par une fonction décroissante`, prompt: r`Soit $f(x)=\dfrac{3}{x+1}$ et $I=[1\,;\,2]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f$ est décroissante sur $I$`, r`$f([1\,;\,2])=[1\,;\,\dfrac32]$`, r`$I$ est stable par $f$`, r`Pour tout $x\in I$, $f(x)\ge\dfrac32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Pourquoi la monotonie ne s'obtient pas directement`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{4}{u_n+2}$. Pourquoi ne peut-on pas conclure directement que $(u_n)$ est monotone ?`, type: "qcm", options: [r`$f(x)=\dfrac{4}{x+2}$ est décroissante sur $[1\,;\,2]$ : elle inverse l'ordre des inégalités`, r`$f$ n'est pas définie sur $[1\,;\,2]$`, r`la suite $(u_n)$ n'est pas bornée`, r`$f$ est croissante sur $[1\,;\,2]$ et $u_0\notin[1\,;\,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de l'exemple du cours par composition`, prompt: r`Soit $f(x)=\dfrac{4}{x+2}$ et $(u_n)$ définie par $u_0=1$ et $u_{n+1}=f(u_n)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f$ est décroissante sur $[1\,;\,2]$`, r`$f([1\,;\,2])=[1\,;\,2]$`, r`$f\circ f$ est croissante sur $[1\,;\,2]$`, r`les suites $(u_{2n})$ et $(u_{2n+1})$ sont toutes deux croissantes`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Limite d'une suite définie par une racine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge. Déterminer sa limite.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Suites extraites d'une récurrence alternée`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=1+\dfrac{1}{u_n}$ pour tout $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`pour tout $n\in\mathbb{N}$, $1\le u_n\le2$`, r`$f\circ f$ est croissante sur $[1\,;\,2]$, où $f(x)=1+\dfrac{1}{x}$`, r`la suite $(u_n)$ est monotone`, r`la suite $(u_{2n})$ est croissante et la suite $(u_{2n+1})$ est décroissante`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Rédaction rigoureuse d'un invariant`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n+3}{u_n+1}$ pour tout $n\in\mathbb{N}$, et $f(x)=\dfrac{x+3}{x+1}$. Quelle démonstration prouve rigoureusement que $1\le u_n\le2$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$f$ est croissante sur $[1\,;\,2]$, $f(1)=2\ge1$ et $f(2)=\dfrac53\le2$, donc $[1\,;\,2]$ est stable par $f$ ; par récurrence, $1\le u_n\le2$ pour tout $n\in\mathbb{N}$.`, r`$f$ est décroissante sur $[1\,;\,2]$, $f(1)=2$ et $f(2)=\dfrac53$ : ainsi $f([1\,;\,2])=\left[\dfrac53\,;\,2\right]\subset[1\,;\,2]$, et comme $u_0=1\in[1\,;\,2]$, la récurrence donne $1\le u_n\le2$ pour tout $n\in\mathbb{N}$.`, r`$f$ est décroissante sur $[1\,;\,2]$ et $f(1)=2\ge1$ : il suffit de vérifier $f(1)\ge1$ pour que $f([1\,;\,2])\subset[1\,;\,2]$, donc $1\le u_n\le2$ pour tout $n\in\mathbb{N}$.`, r`il suffit de calculer $u_1=2$ et $u_2=\dfrac53$, qui appartiennent à $[1\,;\,2]$, pour conclure que $1\le u_n\le2$ pour tout $n\in\mathbb{N}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Limite au carré d'une suite homographique`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n+3}{u_n+1}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge vers un réel $\ell>0$. Déterminer $\ell^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-recurrence-inegalites-s3": [
    { title: r`Propriété à démontrer pour la croissance`, prompt: r`Pour démontrer par récurrence qu'une suite $(u_n)$ est croissante, la propriété $P(n)$ que l'on doit établir pour tout $n\in\mathbb{N}$ est :`, type: "qcm", options: [r`$u_{n+1}\le u_n$`, r`$u_n\ge0$`, r`$u_{n+1}\ge u_n$`, r`$u_{n+1}=u_n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conclusion avec une fonction croissante`, prompt: r`Soit $(u_n)$ une suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$, où $f$ est croissante sur un intervalle stable $I$. On a vérifié $u_1\ge u_0$. Quel est le sens de variation de la suite $(u_n)$ ? Répondre par « croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 1 },
    { title: r`Initialisation d'une récurrence croissante`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=3-\dfrac{1}{u_n}$ pour tout $n\in\mathbb{N}$. Calculer $u_1$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=n^2+2n$. Exprimer $u_{n+1}-u_n$ en fonction de $n$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "2*n+3", variable: "n" }, difficulty: 1 },
    { title: r`Hérédité par une fonction croissante`, prompt: r`Soit $(u_n)$ une suite vérifiant $u_{n+1}=f(u_n)$, où $f$ est croissante sur un intervalle stable $I$ contenant tous les termes. Si $u_n\ge u_{n-1}$ pour un entier $n\ge1$, alors :`, type: "qcm", options: [r`$u_n\ge u_{n+1}$`, r`$u_{n+1}=f(u_n)\ge f(u_{n-1})=u_n$`, r`$u_{n+2}=f(u_{n+1})\le f(u_n)=u_{n+1}$`, r`$u_{n+1}\ge u_n$ ne peut être obtenu que si $u_{n+2}\ge u_{n+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Conséquences d'un intervalle stable`, prompt: r`Soit $f$ une fonction croissante sur un intervalle $I$ stable par $f$, et $(u_n)$ définie par $u_0\in I$ et $u_{n+1}=f(u_n)$, avec $u_1\ge u_0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $u_n\in I$.`, r`La suite $(u_n)$ est croissante.`, r`Il faut aussi vérifier $u_2\ge u_1$ pour conclure.`, r`L'hérédité applique $f$ à l'inégalité $u_n\ge u_{n-1}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Seuil de croissance d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb{N}$ par $u_n=n^2-10n+3$. Déterminer le plus petit entier $n$ tel que $u_{n+1}\ge u_n$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Composée d'une fonction homographique décroissante`, prompt: r`Soit $f(x)=\dfrac{x+3}{x+1}$ définie pour $x>-1$. Exprimer $(f\circ f)(x)$ sous forme d'une fraction de polynômes du premier degré, développée et réduite.`, type: "expression", answer: { type: "expression", expected: "(2*x+3)/(x+2)", variable: "x" }, difficulty: 2 },
    { title: r`Méthode pour une fonction décroissante`, prompt: r`Soit $f$ une fonction décroissante sur un intervalle $I$ stable par $f$, et $(u_n)$ définie par $u_0\in I$ et $u_{n+1}=f(u_n)$. Quelle méthode permet d'établir la monotonie de $(u_n)$ ?`, type: "qcm", options: [r`Appliquer directement $f$ à $u_n\ge u_{n-1}$ pour obtenir $u_{n+1}\ge u_n$.`, r`Étudier $u_{n+2}=f(f(u_n))$ par rapport à $u_n$ en utilisant la croissance de $f\circ f$ sur $I$.`, r`Conclure que $(u_n)$ est décroissante car $f$ est décroissante sur $I$.`, r`Vérifier seulement $u_2\le u_0$ sans utiliser la fonction $f\circ f$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Suite alternée définie par une fonction affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=2-\dfrac{u_n}{2}$. La suite $(u_n)$ est-elle monotone ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite d'une suite récurrente par racine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\sqrt{6+u_n}$ pour tout $n\in\mathbb{N}$. En justifiant que $(u_n)$ est croissante et majorée par $3$, déterminer sa limite.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriétés d'une récurrence affine croissante`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n+3}{2}$ pour tout $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $f$ est croissante sur $[1\,;\,3]$, qui est stable par $f$.`, r`La suite $(u_n)$ est croissante.`, r`La suite $(u_n)$ est majorée par $3$.`, r`La suite $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Rédaction pour une suite extraite paire`, prompt: r`Soit $f$ une fonction décroissante sur un intervalle $I$ stable par $f$, et $(u_n)$ la suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$. On veut montrer que la suite $(u_{2n})$ est croissante. Quelle rédaction est correcte ?`, type: "qcm", options: [r`$f\circ f$ est croissante sur $I$ et $u_2\ge u_0$, donc par récurrence $u_{2n+2}\ge u_{2n}$ pour tout $n\in\mathbb{N}$.`, r`$f$ est décroissante sur $I$ et $u_1\le u_0$, donc la suite $(u_n)$ est décroissante.`, r`$f\circ f$ est décroissante sur $I$ et $u_2\ge u_0$, donc $u_{2n+2}\le u_{2n}$.`, r`Il suffit de vérifier $u_2\ge u_0$ et $u_4\ge u_2$ pour conclure que $(u_{2n})$ est croissante.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Numérateur d'une différence de termes`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge1$ par $u_n=\dfrac{n}{n^2+1}$. En écrivant $u_{n+1}-u_n=\dfrac{N(n)}{(n^2+1)((n+1)^2+1)}$, donner l'expression développée et réduite du numérateur $N(n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-n-n^2", variable: "n" }, difficulty: 4 },
    { title: r`Convergence d'une récurrence homographique décroissante`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n+2}{u_n+1}$. Démontrer que $(u_n)$ converge vers un réel $\ell>0$, puis déterminer $\ell^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Critères généraux de monotonie`, prompt: r`Soit $I$ un intervalle stable par une fonction $f$, et $(u_n)$ la suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est croissante sur $I$ et $u_1\ge u_0$, $(u_n)$ est croissante.`, r`Si $f$ est décroissante sur $I$, $f\circ f$ est croissante sur $I$.`, r`Si $f$ est décroissante sur $I$ et $u_2\ge u_0$, $(u_{2n})$ est croissante.`, r`Si $f$ est décroissante sur $I$ et $u_1\ge u_0$, $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite d'une récurrence alternée`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac{2}{u_n+1}$ pour tout $n\in\mathbb{N}$. Démontrer que $(u_n)$ converge et déterminer sa limite.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Condition initiale pour une suite décroissante`, prompt: r`Soit $a>0$ et $(u_n)$ la suite définie par $u_0=a$ et $u_{n+1}=\dfrac{u_n^2+2}{2u_n}$. Pour quelles valeurs de $a$ la suite $(u_n)$ est-elle décroissante ?`, type: "qcm", options: [r`$]0\,;\,\sqrt2]$`, r`$]0\,;\,\sqrt2[$`, r`$]\sqrt2\,;\,+\infty[$`, r`$[\sqrt2\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Étude complète d'une suite de Héron`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac{4}{u_n}\right)$ pour tout $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $u_n\ge2$.`, r`Pour tout $n\in\mathbb{N}$, $u_{n+1}-u_n=\dfrac{4-u_n^2}{2u_n}$.`, r`La suite $(u_n)$ est décroissante.`, r`La suite $(u_n)$ converge vers $\sqrt2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Rédaction rigoureuse de la croissance`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. Quelle rédaction justifie rigoureusement que $(u_n)$ est croissante ?`, type: "qcm", options: [r`La fonction $f(x)=\sqrt{2+x}$ est croissante sur $\mathbb{R}$, donc la suite $(u_n)$ est croissante.`, r`Comme $u_0=0<2$ et $f(2)=2$, la suite $(u_n)$ est croissante et majorée par $2$.`, r`On a $u_1=\sqrt2>u_0$ et $f$ est croissante sur $[0\,;\,2]$, donc la suite est croissante sans avoir à vérifier que $u_n\in[0\,;\,2]$.`, r`On a $u_1=\sqrt2>u_0$ et $f(x)=\sqrt{2+x}$ est croissante sur $[0\,;\,2]$, intervalle stable par $f$ contenant $u_0$ ; par récurrence, $u_{n+1}\ge u_n$ pour tout $n\in\mathbb{N}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-recurrence-divisibilite-s0": [
    { title: r`Initialisation d'une récurrence de divisibilité`, prompt: r`Pour démontrer que $8$ divise $9^n - 1$ pour tout $n \in \mathbb{N}$, quelle vérification faut-il faire à l'initialisation, au rang $n = 0$ ?`, type: "qcm", options: [r`$9^1 - 1 = 8 = 8 \times 1$`, r`$9^{n+1} - 1 = 9(9^n - 1) + 8$`, r`$9^0 - 1 = 0 = 8 \times 0$`, r`$9^n - 1 = 8k$ avec $k \in \mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reste de la division de $7^{10}$ par $6$`, prompt: r`On sait que $6$ divise $7^n - 1$ pour tout $n \in \mathbb{N}$. Quel est le reste de la division euclidienne de $7^{10}$ par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Hypothèse de récurrence pour une divisibilité`, prompt: r`Pour démontrer que $a$ divise $u_n$ pour tout $n \ge n_0$, on suppose à l'hérédité qu'il existe un entier $k_n$ tel que $u_n = a\,k_n$. Vrai ou faux ?`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Écrire le rang suivant comme multiple de $5$`, prompt: r`On suppose que $u_n = 5k_n$ avec $k_n$ entier et que $u_{n+1} = 3u_n + 10$. On écrit $u_{n+1} = 5k_{n+1}$. Calculer $k_{n+1}$ lorsque $k_n = 4$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Techniques valables pour l'hérédité`, prompt: r`Parmi les techniques suivantes, lesquelles permettent de rédiger correctement l'hérédité d'une démonstration par récurrence de « $a$ divise $u_n$ » ?`, type: "multi", options: [r`Écrire $u_{n+1} = q\,u_n + R$ avec $q$ entier et $a$ qui divise $R$.`, r`Écrire $u_{n+1} = u_n + a\,m$ avec $m$ entier.`, r`Vérifier que $u_{n_0+1}$ est un multiple de $a$, puis conclure.`, r`Supposer $u_n = a\,k_n$ et chercher à écrire $u_{n+1} = a\,k_{n+1}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calculer $k_2$ pour une suite divisible par $3$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 3$ et $u_{n+1} = 4u_n + 6$. On admet que $3$ divise $u_n$ pour tout $n \in \mathbb{N}$ et on écrit $u_n = 3k_n$. Calculer $k_2$.`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Hérédité pour $7$ divisant $9^n - 2^n$`, prompt: r`On veut montrer par récurrence que $7$ divise $9^n - 2^n$ pour tout $n \in \mathbb{N}$. Si $9^n - 2^n = 7k$, laquelle des expressions suivantes de $9^{n+1} - 2^{n+1}$ permet de conclure à l'hérédité ?`, type: "qcm", options: [r`$9(9^n - 2^n) + 7 \times 2^n$`, r`$9(9^n - 2^n) - 7 \times 2^n$`, r`$2(9^n - 2^n) + 7 \times 2^n$`, r`$9(9^n - 2^n) + 2^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Exprimer $k_{n+1}$ en fonction de $k_n$`, prompt: r`On suppose que $u_n = 7k_n$ avec $k_n$ entier et que $u_{n+1} = 3u_n + 14$. Exprimer $k_{n+1}$ en fonction de $k_n$, où $k_{n+1}$ est l'entier tel que $u_{n+1} = 7k_{n+1}$ (on notera $k$ la variable $k_n$ dans la réponse).`, type: "expression", answer: { type: "expression", expected: "3*k+2", variable: "k" }, difficulty: 2 },
    { title: r`Propriété à démontrer par récurrence`, prompt: r`Pour montrer que $a$ divise $u_n$ pour tout $n \ge n_0$, quelle propriété $P(n)$ démontre-t-on par récurrence ?`, type: "qcm", options: [r`$a$ divise $n$.`, r`Il existe un entier $k_n$ tel que $u_n = a\,k_n$.`, r`$u_n$ est un multiple de $n$ pour tout $n \ge n_0$.`, r`$u_n \equiv a \pmod n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $3^{101}$ modulo $8$`, prompt: r`Quel est le reste de la division euclidienne de $3^{101}$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Affirmations sur les exemples du cours`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$6$ divise $7^n - 1$ pour tout $n \in \mathbb{N}$.`, r`$7$ divise $9^n - 2^n$ pour tout $n \in \mathbb{N}$.`, r`$9^n - 2^n \equiv 0 \pmod 7$ signifie que $7$ divise $9^n - 2^n$.`, r`$6$ divise $7^n - 1$ seulement pour $n \ge 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Exprimer $u_{n+1}$ en fonction de $u_n$`, prompt: r`Soit $u_n = 2^{2n+1} + 1$ pour $n \in \mathbb{N}$. On admet que $3$ divise $u_n$ pour tout $n$. Exprimer $u_{n+1}$ en fonction de $u_n$ (on notera $x$ la variable représentant $u_n$).`, type: "expression", answer: { type: "expression", expected: "4*x-3", variable: "x" }, difficulty: 3 },
    { title: r`Calculer $k_2$ pour $u_n = 3^{n+2} + 4^{2n+1}$`, prompt: r`Pour $n \in \mathbb{N}$, on pose $u_n = 3^{n+2} + 4^{2n+1}$. On admet que $13$ divise $u_n$ pour tout $n$ et on écrit $u_n = 13k_n$. On a $k_0 = 1$ et $u_{n+1} = 16u_n - 13 \times 3^{n+2}$, d'où $k_{n+1} = 16k_n - 3^{n+2}$. Calculer $k_2$.`, type: "numeric", answer: { type: "numeric", value: 85 }, difficulty: 4 },
    { title: r`Analyser une étape d'hérédité`, prompt: r`Un élève veut montrer que $5$ divise $u_n = 2^{4n} - 1$ pour tout $n \in \mathbb{N}$. Il obtient $u_{n+1} = 16u_n + 15$. Que peut-on en conclure ?`, type: "qcm", options: [r`Comme $5$ ne divise pas $16$, l'hérédité est fausse.`, r`Il faut remplacer $15$ par $5$ pour que l'hérédité fonctionne.`, r`Cette égalité prouve directement que $5$ divise $u_n$ pour tout $n$, sans initialisation.`, r`Comme $5$ divise $15$, si $5$ divise $u_n$ alors $5$ divise $u_{n+1}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Exprimer $u_{n+1}$ pour $u_n = 2^{6n+3} + 1$`, prompt: r`Pour tout $n \in \mathbb{N}$, on pose $u_n = 2^{6n+3} + 1$. On admet que $9$ divise $u_n$ pour tout $n$. Exprimer $u_{n+1}$ en fonction de $u_n$ (on notera $x$ la variable représentant $u_n$).`, type: "expression", answer: { type: "expression", expected: "64*x-63", variable: "x" }, difficulty: 4 },
    { title: r`Plus petit $n$ tel que $9$ divise $2^n - 1$`, prompt: r`Quel est le plus petit entier $n \ge 1$ tel que $9$ divise $2^n - 1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Quatre divisibilités à tester pour tout $n$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout $n \in \mathbb{N}$ ?`, type: "multi", options: [r`$8$ divise $3^{2n} - 1$.`, r`$7$ divise $2^{3n} - 1$.`, r`$13$ divise $5^{2n} - 1$.`, r`$6$ divise $5^{2n} - 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Reste de $7^{2026}$ dans la division par $9$`, prompt: r`Quel est le reste de la division euclidienne de $7^{2026}$ par $9$ ?`, type: "qcm", options: [r`$1$`, r`$4$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vrai ou faux : $17$ divise $2^{4n} + 1$`, prompt: r`Vrai ou faux : pour tout $n \in \mathbb{N}$, $17$ divise $2^{4n} + 1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 6 },
    { title: r`Vrai ou faux : $7$ divise $3^{2n+1} + 2^{n+2}$`, prompt: r`Vrai ou faux : pour tout $n \in \mathbb{N}$, $7$ divise $3^{2n+1} + 2^{n+2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
  ],
  "tle-recurrence-divisibilite-s1": [
    { title: r`Combinaison linéaire et divisibilité`, prompt: r`Soit $a$ un entier non nul et $(u_n)$ une suite telle que $a$ divise un terme $u_n$. Parmi les affirmations suivantes, laquelle est toujours vraie ?`, type: "qcm", options: [r`$a$ divise $u_{n+1}$`, r`$a$ divise $u_n+1$`, r`$a$ divise $q\,u_n$ pour tout entier $q$`, r`$a$ divise $q\,u_n$ seulement si $q$ est pair`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Terme correctif d'une puissance`, prompt: r`Soit $u_n = 4^{n+2}+3^{2n+2}$ pour tout $n \in \mathbb{N}$. On écrit $u_{n+1} = 4\,u_n + c \times 3^{2n+2}$ où $c$ est un entier constant. Déterminer $c$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Coefficients du terme correctif`, prompt: r`Soit $u_n = 3^n+2n-1$ pour tout $n \in \mathbb{N}$. On écrit $u_{n+1} = 3\,u_n + an + b$, où $a$ et $b$ sont des entiers constants. Déterminer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Initialisation d'une récurrence`, prompt: r`Soit $u_n = 5^n+4n-1$ pour tout $n \in \mathbb{N}$. Vrai ou faux : le nombre $8$ divise $u_0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Écriture favorable d'une combinaison linéaire`, prompt: r`Soit $(u_n)$ une suite telle que $5$ divise $u_n$ pour un certain rang $n$. Laquelle des écritures suivantes de $u_{n+1}$ permet de conclure que $5$ divise $u_{n+1}$ ?`, type: "qcm", options: [r`$u_{n+1}=2u_n+5\times 3^{n+1}$`, r`$u_{n+1}=2u_n+3^{n+1}$`, r`$u_{n+1}=2u_n-3$`, r`$u_{n+1}=5u_n+2^{n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Réduction de puissances de même base`, prompt: r`Pour tout $n \in \mathbb{N}$, on pose $u_n = 4^{n+1}+3\times 2^{2n}$. Exprimer $u_n$ en fonction de $n$ sous la forme $a\times 4^n$, où $a$ est un entier.`, type: "expression", answer: { type: "expression", expected: "7*4^n", variable: "n" }, difficulty: 2 },
    { title: r`Valeur d'une différence au rang deux`, prompt: r`Soit $u_n = 7^n+6n-1$ pour tout $n \in \mathbb{N}$. Exprimer $u_{n+1}-7u_n$ en fonction de $n$, puis donner la valeur de cette différence pour $n=2$.`, type: "numeric", answer: { type: "numeric", value: -60 }, difficulty: 2 },
    { title: r`Reconnaître un raisonnement par récurrence valide`, prompt: r`Soit $a$ un entier non nul et $(u_n)$ une suite telle que $a$ divise $u_n$ pour un certain rang $n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_{n+1}=2u_n+a\times 3^{n}$, alors $a$ divise $u_{n+1}$.`, r`Pour toute suite $(u_n)$, si $a$ divise $u_n$, alors $a$ divise $u_{n+1}$.`, r`Si $u_{n+1}=4u_n-a(2n-1)$, alors $a$ divise $u_{n+1}$.`, r`Si $u_{n+1}=3u_n+1$, alors $a$ divise $u_{n+1}$ dès que $a\ge 2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Somme des coefficients d'une réduction`, prompt: r`Soit $u_n = 12^{n+2}+5^{2n+2}$ pour tout $n \in \mathbb{N}$. On écrit $u_{n+1} = q\,u_n + r\times 5^{2n+2}$, où $q$ et $r$ sont des entiers constants. Calculer $q+r$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Repérer une erreur dans une récurrence`, prompt: r`Un élève veut montrer que $3$ divise $u_n = 4^{n+1}+5^{2n+1}$ pour tout $n \in \mathbb{N}$. Il écrit : « Supposons que $3$ divise $u_n$. Alors $3$ divise $4u_n$. Or $u_{n+1}=4u_n$, donc $3$ divise $u_{n+1}$. » Quelle est l'erreur commise ?`, type: "qcm", options: [r`L'initialisation est fausse car $3$ ne divise pas $u_0$.`, r`Si $3$ divise $u_n$, alors $3$ ne divise pas $4u_n$.`, r`Il faut multiplier $u_n$ par $25$ et non par $4$.`, r`L'égalité $u_{n+1}=4u_n$ est fausse : en réalité $u_{n+1}=4u_n+21\times 5^{2n+1}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Terme correctif en puissance de huit`, prompt: r`Soit $u_n = 3^{n+1}+2^{3n+1}$ pour tout $n \in \mathbb{N}$. Exprimer $u_{n+1}-3u_n$ sous la forme $a\times 8^n$, où $a$ est un entier.`, type: "expression", answer: { type: "expression", expected: "10*8^n", variable: "n" }, difficulty: 3 },
    { title: r`Quotient d'un terme par sept`, prompt: r`On pose $u_n = 4^{n+2}+5^{2n+1}$ pour tout $n \in \mathbb{N}$. Montrer que $7$ divise $u_n$ pour tout $n$, puis calculer $u_2$ et donner la valeur du quotient $u_2/7$.`, type: "numeric", answer: { type: "numeric", value: 483 }, difficulty: 3 },
    { title: r`Étapes d'une démonstration par récurrence`, prompt: r`Soit $u_n = 4^n+15n-1$ pour tout $n \in \mathbb{N}$. On veut montrer que $9$ divise $u_n$ pour tout $n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_0=0$, qui est bien divisible par $9$.`, r`Pour tout $n$, $u_{n+1}=4u_n-9(5n-2)$.`, r`Si $9$ divise $u_n$, alors $9$ divise $4u_n$ et $9(5n-2)$, donc $9$ divise $u_{n+1}$.`, r`$u_{n+1}=4u_n$ pour tout $n \in \mathbb{N}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Réduction d'une somme de puissances de deux`, prompt: r`On pose $u_n = 2^{n+3}+3\times 2^{n+1}$ pour tout $n \in \mathbb{N}$. Quelle est l'écriture la plus simple de $u_n$ ?`, type: "qcm", options: [r`$5\times 2^{n+4}$`, r`$7\times 2^{n+1}$`, r`$14\times 2^{2n+1}$`, r`$6\times 2^{n+2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Terme correctif d'une suite mixte`, prompt: r`Soit $u_n = 6^n+5n-1$ pour tout $n \in \mathbb{N}$. Exprimer $u_{n+1}-6u_n$ en fonction de $n$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "-25*n+10", variable: "n" }, difficulty: 4 },
    { title: r`Plus grand diviseur commun à tous les termes`, prompt: r`On pose $u_n = 9^n+8n-1$ pour tout $n \in \mathbb{N}$. Déterminer le plus grand entier naturel $a$ tel que $a$ divise $u_n$ pour tout $n \in \mathbb{N}$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Diviseur supérieur à sept`, prompt: r`Soit $u_n = 2^{n+3}+3^{2n+3}$ pour tout $n \in \mathbb{N}$. Vrai ou faux : il existe un entier naturel $a$ strictement supérieur à $7$ tel que $a$ divise $u_n$ pour tout $n \in \mathbb{N}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Divisibilité par cinq d'une suite paramétrée`, prompt: r`Soit $m$ un entier naturel. On pose $u_n = m\,3^{n+1}+2^{3n+1}$ pour tout $n \in \mathbb{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m=6$, alors $5$ divise $u_n$ pour tout $n \in \mathbb{N}$.`, r`Si $5$ divise $u_n$ pour tout $n \in \mathbb{N}$, alors $m \equiv 1 \pmod{5}$.`, r`Pour tout $m$, $u_{n+1}=3u_n+5\times 2^{3n+1}$.`, r`Si $m=2$, alors $5$ divise $u_n$ pour tout $n \in \mathbb{N}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Terme correctif en puissance de neuf`, prompt: r`Soit $u_n = 2^{n+5}+3^{2n+1}$ pour tout $n \in \mathbb{N}$. Exprimer $u_{n+1}-2u_n$ sous la forme $a\times 9^n$, où $a$ est un entier.`, type: "expression", answer: { type: "expression", expected: "21*9^n", variable: "n" }, difficulty: 6 },
    { title: r`Plus petit paramètre rendant la suite divisible`, prompt: r`Soit $m$ un entier naturel. On pose $u_n = m\,2^{n+2}+3^{2n+1}$ pour tout $n \in \mathbb{N}$. Déterminer le plus petit entier $m \ge 2$ tel que $7$ divise $u_n$ pour tout $n \in \mathbb{N}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "tle-recurrence-divisibilite-s2": [
    { title: r`Somme des entiers de 1 à 10`, prompt: r`La somme $1+2+\cdots+10$ vaut :`, type: "qcm", options: [r`$55$`, r`$50$`, r`$45$`, r`$100$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des entiers de 1 à 20`, prompt: r`Calculer $\sum_{k=1}^{20} k$.`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 1 },
    { title: r`Somme des premiers entiers impairs`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, $\sum_{k=1}^n (2k-1)=n^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme des carrés de 1 à 5`, prompt: r`La somme $\sum_{k=1}^{5} k^2$ vaut :`, type: "qcm", options: [r`$30$`, r`$55$`, r`$45$`, r`$35$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des cubes de 1 à 6`, prompt: r`Calculer $\sum_{k=1}^{6} k^3$.`, type: "numeric", answer: { type: "numeric", value: 441 }, difficulty: 2 },
    { title: r`Formules de sommes à reconnaître`, prompt: r`Parmi les formules suivantes, lesquelles sont vraies pour tout entier $n\ge1$ ?`, type: "multi", options: [r`$\sum_{k=1}^n k=\dfrac{n(n+1)}{2}$`, r`$\sum_{k=1}^n k^2=\dfrac{n(n+1)(2n+1)}{6}$`, r`$\sum_{k=1}^n k^3=\left(\dfrac{n(n+1)}{2}\right)^3$`, r`$\sum_{k=1}^n (2k-1)=n^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme des cubes et carré de la somme`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, $\sum_{k=1}^n k^3=\left(\frac{n(n+1)}{2}\right)^2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Somme des huit premiers nombres impairs`, prompt: r`Calculer $\sum_{k=1}^{8} (2k-1)$.`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 2 },
    { title: r`Hérédité de la somme des entiers`, prompt: r`Pour démontrer par récurrence que $\sum_{k=1}^n k=\frac{n(n+1)}{2}$, on écrit $\sum_{k=1}^{n+1} k=\frac{n(n+1)}{2}+(n+1)$. Après mise en facteur par $n+1$, cette expression vaut :`, type: "qcm", options: [r`$\dfrac{(n+1)(n+2)}{2}$`, r`$\dfrac{n(n+1)}{2}$`, r`$\dfrac{(n+1)(n+3)}{2}$`, r`$(n+1)(n+2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme d'une suite arithmétique`, prompt: r`Calculer $\sum_{k=1}^{10} (3k-1)$.`, type: "numeric", answer: { type: "numeric", value: 155 }, difficulty: 3 },
    { title: r`Somme des carrés jusqu'à sept`, prompt: r`La valeur de $\sum_{k=1}^{7} k^2$ est :`, type: "qcm", options: [r`$91$`, r`$49$`, r`$140$`, r`$196$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des entiers et des carrés`, prompt: r`Calculer $\sum_{k=1}^{12} (k^2+k)$.`, type: "numeric", answer: { type: "numeric", value: 728 }, difficulty: 3 },
    { title: r`Factorisation dans l'hérédité des cubes`, prompt: r`On démontre par récurrence que $\sum_{k=1}^n k^3=\frac{n^2(n+1)^2}{4}$. À l'hérédité, on écrit $\sum_{k=1}^{n+1} k^3=\frac{n^2(n+1)^2}{4}+(n+1)^3$ et on factorise par $(n+1)^2$. Le second facteur obtenu est :`, type: "qcm", options: [r`$\dfrac{n^2}{4}+1$`, r`$\dfrac{n^2}{4}+n+1$`, r`$\dfrac{n^2+1}{4}$`, r`$\dfrac{n^2}{4}+n$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des carrés jusqu'à quinze`, prompt: r`Calculer $\sum_{k=1}^{15} k^2$.`, type: "numeric", answer: { type: "numeric", value: 1240 }, difficulty: 4 },
    { title: r`Trois sommes à tester`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout entier $n\ge1$ ?`, type: "multi", options: [r`$\sum_{k=1}^n k=\dfrac{n(n+1)}{2}$`, r`$\sum_{k=1}^n (4k-3)=n(2n-1)$`, r`$\sum_{k=1}^n 2^k=2^{n+1}-1$`, r`$\sum_{k=1}^n \dfrac{1}{k(k+1)}=1-\dfrac{1}{n+1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme des puissances de deux`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, $\sum_{k=1}^n 2^k=2^{n+1}-1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Trouver le rang d'une somme donnée`, prompt: r`Déterminer l'entier $n\ge1$ tel que $\sum_{k=1}^n k=120$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Sommes classiques et carrés impairs`, prompt: r`Pour tout entier $n\ge1$, lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\sum_{k=1}^n k^3=\left(\dfrac{n(n+1)}{2}\right)^2$`, r`$\sum_{k=1}^n (2k-1)^2=\dfrac{n(4n^2-1)}{3}$`, r`$\sum_{k=1}^n k^2=\dfrac{n(n+1)(n+2)}{6}$`, r`$\sum_{k=1}^n k=\dfrac{n(n+1)}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Somme pondérée par les puissances de deux`, prompt: r`Calculer $\sum_{k=1}^{10} k\,2^k$.`, type: "numeric", answer: { type: "numeric", value: 18434 }, difficulty: 6 },
    { title: r`Somme de k plus un fois deux puissance k`, prompt: r`Pour tout entier $n\ge1$, la somme $\sum_{k=1}^n (k+1)2^k$ est égale à :`, type: "qcm", options: [r`$n\,2^{n+1}$`, r`$(n+1)\,2^{n+1}$`, r`$n\,2^{n+2}$`, r`$(n-1)\,2^{n+1}+2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-recurrence-divisibilite-s3": [
    { title: r`Formule de la somme géométrique`, prompt: r`Pour $q$ réel différent de $1$ et $n\in\mathbb{N}$, la somme $\sum_{k=0}^{n} q^k$ vaut :`, type: "qcm", options: [r`$\dfrac{1-q^{n+1}}{1-q}$`, r`$\dfrac{1-q^{n}}{1-q}$`, r`$\dfrac{1-q^{n+1}}{q-1}$`, r`$\dfrac{q^{n+1}}{1-q}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des puissances de deux de 0 à 5`, prompt: r`Calculer $\sum_{k=0}^{5} 2^k$.`, type: "numeric", answer: { type: "numeric", value: 63 }, difficulty: 1 },
    { title: r`Formule géométrique pour toute raison`, prompt: r`Vrai ou faux : pour tout réel $q\neq1$ et tout $n\in\mathbb{N}$, $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Demi-somme géométrique`, prompt: r`Calculer $\sum_{k=1}^{4} \frac{1}{2^k}$.`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 1 },
    { title: r`Somme des puissances de trois jusqu'à trois`, prompt: r`La somme $\sum_{k=0}^{3} 3^k$ vaut :`, type: "qcm", options: [r`$27$`, r`$81$`, r`$30$`, r`$40$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Télescopage des inverses de produits`, prompt: r`Calculer $\sum_{k=1}^{9} \frac{1}{k(k+1)}$.`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 2 },
    { title: r`Formule géométrique et raison égale à un`, prompt: r`Vrai ou faux : la formule $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$ reste valable lorsque $q=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Combinaison linéaire et somme géométrique`, prompt: r`Calculer $\sum_{k=0}^{4} (3\cdot2^k-1)$.`, type: "numeric", answer: { type: "numeric", value: 88 }, difficulty: 2 },
    { title: r`Somme géométrique de raison un tiers`, prompt: r`La somme $\sum_{k=0}^{2} \left(\frac{1}{3}\right)^k$ vaut :`, type: "qcm", options: [r`$\dfrac{13}{3}$`, r`$\dfrac{13}{9}$`, r`$\dfrac{4}{3}$`, r`$\dfrac{10}{9}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sommes alternées de puissances de moins un`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sum_{k=0}^{10}(-1)^k=1$`, r`$\sum_{k=0}^{7}(-1)^k=0$`, r`$\sum_{k=0}^{10}(-1)^k=-1$`, r`$\sum_{k=0}^{n}(-1)^k$ vaut $1$ si $n$ est pair et $0$ si $n$ est impair.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme télescopique simple`, prompt: r`Pour tout entier $n\ge1$, la somme $\sum_{k=1}^{n}\left(\frac{1}{k}-\frac{1}{k+1}\right)$ vaut :`, type: "qcm", options: [r`$1-\dfrac{1}{n}$`, r`$\dfrac{1}{n+1}$`, r`$1-\dfrac{1}{n+1}$`, r`$1+\dfrac{1}{n+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Télescopage de racines carrées`, prompt: r`Calculer $\sum_{k=1}^{15} \left(\sqrt{k+1}-\sqrt{k}\right)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Somme géométrique combinée à une constante`, prompt: r`Pour tout entier $n\ge0$, la somme $\sum_{k=0}^{n}(3\cdot2^k-1)$ vaut :`, type: "qcm", options: [r`$3\cdot2^{n+1}-n-3$`, r`$3\cdot2^{n}-n-4$`, r`$3\cdot2^{n+1}-n-4$`, r`$3\cdot2^{n+1}-n$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Télescopages classiques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout entier $n\ge1$ ?`, type: "multi", options: [r`$\sum_{k=1}^{n}\frac{1}{k(k+1)}=1-\frac{1}{n+1}$`, r`$\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{n}{n+1}$`, r`$\sum_{k=1}^{n}\left(\frac{1}{k}-\frac{1}{k+1}\right)=\frac{1}{n+1}$`, r`$\sum_{k=1}^{n}\left(\sqrt{k+1}-\sqrt{k}\right)=\sqrt{n+1}-1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme géométrique de raison moins deux`, prompt: r`Calculer $\sum_{k=0}^{8} (-2)^k$.`, type: "numeric", answer: { type: "numeric", value: 171 }, difficulty: 4 },
    { title: r`Forme fractionnaire d'une somme télescopique`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, $\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{n}{n+1}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Télescopage avec des carrés`, prompt: r`Calculer $\sum_{k=1}^{4} \frac{2k+1}{k^2(k+1)^2}$.`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 5 },
    { title: r`Somme des puissances de deux décalées`, prompt: r`Pour tout entier $n\ge1$, la somme $\sum_{k=1}^{n} 2^{k-1}$ vaut :`, type: "qcm", options: [r`$2^{n+1}-1$`, r`$2^{n}-1$`, r`$2^{n}-2$`, r`$2^{n-1}-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Différence de deux sommes géométriques`, prompt: r`Calculer $\sum_{k=0}^{9} (3^k-2^k)$.`, type: "numeric", answer: { type: "numeric", value: 28501 }, difficulty: 6 },
    { title: r`Télescopage avec des factorielles`, prompt: r`Pour tout entier $n\ge1$, la somme $\sum_{k=1}^{n}\frac{k}{(k+1)!}$ vaut :`, type: "qcm", options: [r`$1-\dfrac{1}{(n+1)!}$`, r`$1-\dfrac{1}{n!}$`, r`$\dfrac{1}{(n+1)!}$`, r`$1+\dfrac{1}{(n+1)!}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-recurrence-methodes-s0": [
    { title: r`Conditions du principe de récurrence`, prompt: r`Pour démontrer par récurrence qu'une propriété $P(n)$ est vraie pour tout entier $n\ge n_0$, il faut :`, type: "qcm", options: [r`vérifier $P(n_0)$ seulement`, r`démontrer l'hérédité pour tout $n\ge n_0$ seulement`, r`vérifier $P(n_0)$ et démontrer que, pour tout $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie`, r`vérifier $P(n)$ pour plusieurs valeurs de $n$ puis généraliser`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nom de l'étape initiale`, prompt: r`Dans une démonstration par récurrence, la vérification de la propriété au rang initial $n_0$ s'appelle l'... . Compléter par un seul mot.`, type: "short", answer: { type: "short", accepted: ["initialisation"] }, difficulty: 1 },
    { title: r`Rang initial pour l'inégalité n au carré`, prompt: r`On considère la propriété $P(n)$ : « $n^2\le 2^n$ ». On sait que $P(3)$ est fausse. Quel est le plus petit entier $n_0\ge3$ tel que $P(n)$ soit vraie pour tout $n\ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Portée de la conclusion`, prompt: r`On considère la suite $(u_n)$ définie par $u_1=1$ et $u_{n+1}=2u_n+1$. On vérifie que $u_n=2^n-1$ au rang $1$, puis on démontre que si $u_n=2^n-1$ alors $u_{n+1}=2^{n+1}-1$. Que peut-on conclure ?`, type: "qcm", options: [r`$u_n=2^n-1$ pour tout entier $n\ge1$`, r`$u_n=2^n-1$ pour tout entier $n\ge0$`, r`$u_n=2^n-1$ seulement pour $n=1$`, r`$u_n=2^n-1$ pour tout $n\ge1$, à condition de vérifier encore $u_2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rang initial pour la factorielle`, prompt: r`Quel est le plus petit entier $n_0$ tel que $n!>2^n$ pour tout entier $n\ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Un seul rang ne suffit pas`, prompt: r`Vrai ou faux : pour démontrer l'hérédité, il suffit de vérifier que $P(n)$ vraie entraîne $P(n+1)$ vraie pour un seul entier $n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Inégalité à établir dans l'hérédité`, prompt: r`Pour démontrer par récurrence que $2^n\ge n^2$ pour tout $n\ge4$, on suppose $2^n\ge n^2$ avec $n\ge4$. Comme $2^{n+1}=2\cdot2^n$, on obtient $2^{n+1}\ge2n^2$. Quelle inégalité suffit alors à démontrer ?`, type: "qcm", options: [r`$2n^2\ge n^2+1$`, r`$2n^2\ge(n+1)^2$`, r`$2n^2\ge n+1$`, r`$2n^2\ge2(n+1)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Affirmations sur la récurrence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(n_0)$ est vraie et si, pour tout $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout $n\ge n_0$.`, r`On peut initialiser une récurrence au rang $n_0=2$ et conclure pour tout entier $n\ge2$.`, r`Si l'hérédité est vraie pour tout $n\ge n_0$, alors $P(n_0)$ est vraie.`, r`Si $P(n_0)$ est vraie et l'hérédité vraie pour tout $n\ge n_0$, on ne peut rien conclure pour les entiers inférieurs à $n_0$ sans vérification supplémentaire.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Plus petit élément d'un ensemble`, prompt: r`L'ensemble $E$ des entiers $n\ge n_0$ tels que $P(n)$ est fausse est non vide. Que peut-on affirmer ?`, type: "qcm", options: [r`$E$ possède un plus grand élément`, r`$E$ est nécessairement infini`, r`$E$ possède un plus petit élément`, r`$E$ contient nécessairement $n_0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer u quatre`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=u_n+2n+1$ pour tout $n\in\mathbb{N}$. Calculer $u_4$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Hérédité valable seulement après un rang`, prompt: r`Vrai ou faux : si $P(2)$ est vraie et si, pour tout $n\ge5$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout entier $n\ge2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Hérédité de la somme des impairs`, prompt: r`On démontre par récurrence que pour tout $n\ge1$, $1+3+5+\cdots+(2n-1)=n^2$. À l'hérédité, on ajoute le terme suivant $2n+1$ à $n^2$. Quelle expression obtient-on ?`, type: "qcm", options: [r`$n^2+1$`, r`$n^2+2n$`, r`$n^2+2n+1=(n+1)^2$`, r`$n^2+n+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Repérer une faille dans une rédaction`, prompt: r`Un élève veut démontrer que $2^n>n$ pour tout $n\ge0$. Il vérifie $2^0=1>0$, puis suppose $2^n>n$ et écrit $2^{n+1}=2\cdot2^n>2n\ge n+1$ pour $n\ge1$. Quelle est la principale faiblesse de sa rédaction ?`, type: "qcm", options: [r`L'initialisation est fausse`, r`Il faudrait initialiser au rang $2$`, r`L'inégalité $2n\ge n+1$ est fausse pour tout $n\ge1$`, r`L'hérédité n'est établie que pour $n\ge1$ et ne couvre pas le passage du rang $0$ au rang $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rang initial d'une inégalité renforcée`, prompt: r`Soit $P(n)$ la propriété : « $2^n\ge n^2+1$ ». Déterminer le plus petit entier $n_0$ tel que $P(n)$ soit vraie pour tout $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Conséquence d'une hypothèse de récurrence`, prompt: r`Soit $P(n)$ une propriété telle que $P(5)$ est vraie et que, pour tout entier $n\ge5$, $P(n)$ vraie entraîne $P(n+1)$ vraie. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(6)$ est vraie`, r`$P(n)$ est vraie pour tout entier $n\ge5$`, r`$P(4)$ est nécessairement vraie`, r`$P(n)$ est vraie pour tout entier $n\ge0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Preuve par l'absurde et plus petit élément`, prompt: r`On suppose que l'ensemble $E$ des entiers $n\ge1$ tels que $P(n)$ est fausse est non vide, et on note $m$ son plus petit élément. Si $P(1)$ est vraie, que peut-on affirmer ?`, type: "qcm", options: [r`$m=1$ et $P(0)$ est fausse`, r`$m>1$ et $P(m-1)$ est vraie`, r`$m>1$ et $P(m-1)$ est fausse`, r`$m$ est nécessairement pair`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Unique entier où l'inégalité s'inverse`, prompt: r`Déterminer l'unique entier $n\ge0$ tel que $2^n<n^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Synthèse sur le principe de récurrence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $P(n_0)$ est vraie et si, pour tout $n\ge n_1$ avec $n_1>n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout $n\ge n_1$ à condition de vérifier $P(n)$ pour $n_0\le n<n_1$.`, r`Si $P(0)$ est vraie et si l'hérédité est vraie pour tout $n\ge0$, alors $P(n)$ est vraie pour tout $n\ge0$.`, r`Le principe de récurrence permet de démontrer une propriété pour tout réel $x\ge0$ à partir de l'initialisation en $x=0$.`, r`Toute partie non vide de $\mathbb{N}$ possède un plus petit élément.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Propriété non nécessairement vraie`, prompt: r`Un élève démontre que $P(2)$ est vraie et que, pour tout $n\ge2$, $P(n)$ vraie entraîne $P(n+1)$ vraie. Il conclut que $P(n)$ est vraie pour tout $n\ge2$. Laquelle des propriétés suivantes n'est pas nécessairement vraie ?`, type: "qcm", options: [r`$P(3)$`, r`$P(4)$`, r`$P(1)$`, r`$P(10)$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Rang initial pour deux puissance n contre n cube`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $2^n\ge n^3$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
  ],
  "tle-recurrence-methodes-s1": [
    { title: r`Phrase d'ouverture de l'hérédité`, prompt: r`Parmi les phrases suivantes, laquelle ouvre correctement l'hérédité d'une récurrence portant sur une propriété $P(n)$ définie pour $n\ge n_0$ ?`, type: "qcm", options: [r`« Pour tout $n\ge n_0$, supposons que $P(n)$ est vraie. »`, r`« Pour $n=n_0$, supposons $P(n)$ vraie et montrons $P(n+1)$. »`, r`« Soit $n\ge n_0$ un entier fixé tel que $P(n)$ soit vraie ; montrons que $P(n+1)$ est vraie. »`, r`« Supposons $P(n+1)$ vraie et montrons que $P(n)$ est vraie. »`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur particulière interdite`, prompt: r`Vrai ou faux : dans l'hérédité, on peut supposer $P(n)$ vraie pour une valeur particulière de $n$ choisie à l'avance. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Rang initial pour une inégalité stricte`, prompt: r`On veut démontrer par récurrence que $2^n>n^2$ pour tout entier $n\ge n_0$. Quel est le plus petit entier $n_0\ge1$ pour lequel l'initialisation est vraie et l'hérédité fonctionne pour tout $n\ge n_0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Formuler l'hypothèse de récurrence`, prompt: r`On démontre que pour tout $n\ge1$, $1+2+\cdots+n=\dfrac{n(n+1)}{2}$. Quelle affirmation constitue l'hypothèse de récurrence utilisée dans l'hérédité ?`, type: "qcm", options: [r`$\dfrac{n(n+1)}{2}$ est un entier naturel`, r`Pour tout $n\ge1$, $1+2+\cdots+n=\dfrac{n(n+1)}{2}$`, r`Pour un entier $n\ge1$ fixé, $1+2+\cdots+n=\dfrac{n(n+1)}{2}$`, r`$1+2+\cdots+(n+1)=\dfrac{(n+1)(n+2)}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Étape de calcul dans une hérédité`, prompt: r`On veut montrer que $3^n\ge1+2n$ pour tout $n\ge1$. On suppose $3^n\ge1+2n$ pour un entier $n\ge1$ fixé. Quelle suite de calcul permet de conclure pour le rang $n+1$ ?`, type: "qcm", options: [r`$3^{n+1}\ge3(1+2n)=3+6n\ge3+2n=1+2(n+1)$`, r`$3^{n+1}=3^n+3\ge(1+2n)+3=4+2n$`, r`$3^{n+1}\ge3(1+2n)=3+2n=1+2(n+1)$`, r`$3^{n+1}\ge3^n\ge1+2n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Partir du rang n plus un`, prompt: r`Vrai ou faux : pour démontrer l'hérédité, on part de l'expression au rang $n+1$ et on y fait apparaître l'expression au rang $n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Produit télescopique et récurrence`, prompt: r`Pour tout entier $n\ge1$, on considère le produit $A_n=\prod_{k=1}^{n}\left(1+\dfrac{1}{k}\right)$. Calculer $A_4$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Phrases correctes dans l'hérédité`, prompt: r`Parmi les phrases suivantes, lesquelles peuvent figurer dans une rédaction correcte de l'hérédité d'une récurrence ?`, type: "multi", options: [r`« Soit $n\ge n_0$ un entier fixé tel que $P(n)$ soit vraie. »`, r`« Pour $n=n_0$, supposons $P(n)$ vraie. »`, r`« Montrons que $P(n+1)$ est vraie. »`, r`« Par l'hypothèse de récurrence, $P(n)$ est vraie pour tout $n\ge n_0$. »`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Analyser une rédaction incomplète`, prompt: r`Un élève écrit : « Soit $n\ge1$ tel que $1+2+\cdots+n=\dfrac{n(n+1)}{2}$. Alors $1+2+\cdots+n+(n+1)=\dfrac{n(n+1)}{2}+(n+1)=(n+1)\left(\dfrac{n}{2}+1\right)=\dfrac{(n+1)(n+2)}{2}$. » Que peut-on dire de cette rédaction ?`, type: "qcm", options: [r`Elle est incomplète : il manque l'initialisation et la conclusion`, r`Elle est fausse : le calcul de l'hérédité est erroné`, r`Elle démontre à elle seule la propriété pour tout $n\ge1$`, r`Elle utilise l'hypothèse $P(n+1)$ pour démontrer $P(n+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calculer un terme d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=2u_n+3$ pour tout $n\in\mathbb{N}$. Calculer $u_4$.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 3 },
    { title: r`Hypothèse quantifiée ou non`, prompt: r`Vrai ou faux : dans l'hérédité, il est correct d'écrire comme hypothèse de récurrence « $P(n)$ est vraie pour tout $n\ge n_0$ ». Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Entier témoin dans une divisibilité`, prompt: r`Pour démontrer par récurrence que $4^n-1$ est divisible par $3$ pour tout $n\ge1$, on suppose que $4^n-1=3k$ avec $k\in\mathbb{Z}$. À l'hérédité, on écrit $4^{n+1}-1=4\cdot4^n-1=4(4^n-1)+3$. Quelle forme obtient-on pour l'entier témoin ?`, type: "qcm", options: [r`$4k$`, r`$4k+1$`, r`$3k+1$`, r`$4k+3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ce qui manque à une hérédité`, prompt: r`On veut montrer que pour tout $n\ge1$, $\dfrac{1}{1\cdot2}+\dfrac{1}{2\cdot3}+\cdots+\dfrac{1}{n(n+1)}=\dfrac{n}{n+1}$. Un élève écrit : « Supposons l'égalité vraie au rang $n$. Alors au rang $n+1$, $\dfrac{n}{n+1}+\dfrac{1}{(n+1)(n+2)}=\dfrac{n(n+2)+1}{(n+1)(n+2)}=\dfrac{(n+1)^2}{(n+1)(n+2)}=\dfrac{n+1}{n+2}$. » Que manque-t-il pour que la démonstration soit complète ?`, type: "qcm", options: [r`Rien, la démonstration est complète`, r`L'initialisation au rang $n=1$ seulement`, r`Préciser que $n$ est fixé, nommer l'hypothèse et ajouter la conclusion par le principe de récurrence`, r`L'initialisation au rang $n=1$ et les précisions de rédaction du choix C`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rang initial d'une inégalité quadratique`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $2^n\ge n^2+2n$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Rédactions correctes de l'hérédité`, prompt: r`Parmi les rédactions suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`« Soit $n\ge n_0$ fixé tel que $P(n)$ soit vraie. Montrons que $P(n+1)$ est vraie. »`, r`« On suppose $P(n)$ vraie pour tout $n\ge n_0$, puis on montre $P(n_0+1)$. »`, r`« Soit $n\ge n_0$ tel que $P(n)$ soit vraie. Alors ... donc $P(n+1)$ est vraie. Par le principe de récurrence, $P(n)$ est vraie pour tout $n\ge n_0$. »`, r`« Pour $n=2$, $P(2)$ est vraie, donc $P(n)$ est vraie pour tout $n\ge2$. »`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Justifier la multiplication d'une inégalité`, prompt: r`Soit $x\ge0$. Pour démontrer par récurrence que $(1+x)^n\ge1+nx$ pour tout $n\ge1$, on suppose $(1+x)^n\ge1+nx$. Quelle justification permet d'écrire $(1+x)^{n+1}\ge(1+nx)(1+x)$ ?`, type: "qcm", options: [r`$1+x$ est positif, donc multiplier une inégalité par $1+x$ conserve son sens`, r`$1+x$ est supérieur à $1$, donc on peut remplacer $n$ par $n+1$`, r`$(1+x)^n$ est positif, donc l'inégalité change de sens`, r`Le principe de récurrence autorise directement l'égalité`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Rang initial pour une factorielle contre trois puissance n`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $n!\ge3^n$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Bonnes pratiques de rédaction`, prompt: r`Lesquelles des pratiques suivantes sont correctes dans une rédaction par récurrence ?`, type: "multi", options: [r`Vérifier explicitement $P(n_0)$ par un calcul détaillé`, r`Écrire « Soit $n\ge n_0$ fixé tel que $P(n)$ soit vraie » avant de démontrer $P(n+1)$`, r`Faire apparaître l'expression de $P(n)$ pour appliquer l'hypothèse de récurrence`, r`Conclure pour tout $n\in\mathbb{N}$ dès que l'initialisation est faite à $n_0=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Conclusion trop large dans une récurrence`, prompt: r`Un élève démontre que $P(4)$ est vraie et que, pour tout $n\ge4$, $P(n)$ vraie entraîne $P(n+1)$ vraie. Il conclut : « Donc $P(n)$ est vraie pour tout $n\in\mathbb{N}$. » Quelle est l'erreur commise ?`, type: "qcm", options: [r`Aucune : la démonstration est complète`, r`L'initialisation est fausse car $P(4)$ ne vérifie pas l'inégalité`, r`La conclusion est trop large : on ne peut conclure que pour $n\ge4$, car $P(3)$ est fausse`, r`L'hérédité ne fonctionne que pour $n=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Somme des k fois k factorielle`, prompt: r`On admet que pour tout entier $n\ge1$, $\sum_{k=1}^{n} k\cdot k!=(n+1)!-1$. Calculer $\sum_{k=1}^{5} k\cdot k!$.`, type: "numeric", answer: { type: "numeric", value: 719 }, difficulty: 6 },
  ],
  "tle-recurrence-methodes-s2": [
    { title: r`Rang de l'initialisation`, prompt: r`Pour démontrer par récurrence qu'une propriété $P(n)$ est vraie pour tout entier $n\ge3$, à quel rang faut-il faire l'initialisation ?`, type: "qcm", options: [r`au rang $0$`, r`à un rang quelconque, la conclusion s'ajuste`, r`au rang $3$`, r`l'initialisation est inutile`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriété fausse avant le rang initial`, prompt: r`Vrai ou faux : si $P(2)$ est fausse, si $P(3)$ est vraie et si l'hérédité est vraie pour tout $n\ge3$, alors on peut conclure que $P(n)$ est vraie pour tout $n\ge3$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Premier rang où la factorielle dépasse`, prompt: r`Soit $P(n)$ la propriété : « $n!>2^n$ ». Quel est le plus petit entier $n\ge1$ pour lequel $P(n)$ est vraie ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Conséquence d'un rang initial égal à cinq`, prompt: r`Une propriété $P(n)$ est vraie pour tout $n\ge5$ et fausse pour $n=4$. Que peut-on affirmer ?`, type: "qcm", options: [r`$P(n)$ est vraie pour tout $n\in\mathbb{N}$`, r`$P(n)$ est fausse pour tout $n<5$`, r`l'initialisation doit être refaite au rang $0$`, r`le rang initial est $5$ et on ne peut rien conclure pour $n<5$ sans vérification supplémentaire`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Phrase de conclusion adaptée au rang`, prompt: r`Pour montrer que $P(n)$ est vraie pour tout $n\ge4$, on écrit : « Initialisation : $P(4)$ est vraie. Hérédité : soit $n\ge4$ tel que $P(n)$ soit vraie ; alors $P(n+1)$ est vraie. » Quelle phrase de conclusion est correcte ?`, type: "qcm", options: [r`Donc $P(n)$ est vraie pour tout $n\in\mathbb{N}$`, r`Donc $P(n)$ est vraie pour tout $n\ge4$`, r`Donc $P(n)$ est vraie pour tout $n\ge0$`, r`Donc $P(5)$ est vraie seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Seuil d'une inégalité avec carré`, prompt: r`Déterminer le plus petit entier $n\ge1$ tel que $2^n\ge n^2+2$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Beaucoup de rangs ne prouvent rien`, prompt: r`Vrai ou faux : la propriété « $n^2+n+41$ est un nombre premier » est vraie pour $n=0,1,\ldots,39$ mais fausse pour $n=40$. Elle montre qu'il ne suffit pas de vérifier de nombreux rangs pour démontrer une propriété. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Erreurs fréquentes en récurrence`, prompt: r`Parmi les propositions suivantes, lesquelles sont des erreurs fréquentes dans une démonstration par récurrence ?`, type: "multi", options: [r`Vérifier seulement quelques rangs puis conclure`, r`Omettre l'initialisation`, r`Démontrer l'hérédité pour une valeur particulière de $n$ au lieu d'un $n$ quelconque`, r`Rédiger l'initialisation par un calcul détaillé`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Contre-exemple au rang quarante`, prompt: r`Un élève affirme : « La propriété $P(n)$ est vraie pour $n=0,1,2,\ldots,10$, donc elle est vraie pour tout $n\in\mathbb{N}$. » Quelle propriété montre que ce raisonnement est faux ?`, type: "qcm", options: [r`« $n^2+n+41$ est premier » est vraie pour $n=0,1,\ldots,39$ mais fausse pour $n=40$`, r`« $2^n>0$ » est vraie pour tout $n\in\mathbb{N}$`, r`« $n(n+1)$ est pair » est vraie pour tout $n\in\mathbb{N}$`, r`« $2^n\ge n+1$ » est vraie pour tout $n\ge0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Premier terme dépassant cent`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=3u_n-1$ pour tout $n\in\mathbb{N}$. Déterminer le plus petit entier $n$ tel que $u_n>100$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Verifier les rangs antérieurs est inutile`, prompt: r`Vrai ou faux : dans une démonstration par récurrence à partir du rang $4$, il faut vérifier en plus $P(0)$, $P(1)$, $P(2)$ et $P(3)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Bonne rédaction pour la propriété deux puissance n`, prompt: r`Soit $P(n)$ : « $2^n\ge n^2$ ». On sait que $P(n)$ est vraie pour $n=0,1,2$, fausse pour $n=3$, puis vraie pour tout $n\ge4$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`initialisation au rang $0$, puis hérédité à partir de $n=0$`, r`initialisation au rang $3$, puis hérédité à partir de $n=3$`, r`initialisation au rang $4$, hérédité pour tout $n\ge4$, conclusion pour tout $n\ge4$`, r`initialisation au rang $0$, puis conclusion pour tout $n\in\mathbb{N}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Raisonnement circulaire`, prompt: r`Un élève écrit : « Montrons par récurrence que $P(n)$ est vraie pour tout $n\ge1$. Supposons $P(n+1)$ vraie. Alors, en utilisant cette hypothèse, on obtient $P(n+1)$. » Quelle erreur commet-il ?`, type: "qcm", options: [r`il oublie seulement l'initialisation`, r`il n'y a aucune erreur`, r`il conclut pour le mauvais rang`, r`il suppose $P(n+1)$ vraie, qui est précisément ce qu'il veut démontrer`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Seuil de trois puissance n contre n puissance quatre`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $3^n\ge n^4$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Vraies affirmations sur le rang initial`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La propriété « $n^2+n+41$ est premier » est vraie pour $n=0,1,\ldots,39$ et fausse pour $n=40$.`, r`Si $P(n)$ est vraie pour $n=0,1,\ldots,100$, alors $P(n)$ est vraie pour tout $n\in\mathbb{N}$.`, r`Si $P(n_0)$ est vraie et si l'hérédité est vraie pour tout $n\ge n_0$, alors $P(n)$ est vraie pour tout $n\ge n_0$.`, r`Si $P(4)$ est vraie, $P(3)$ fausse et si $P(n)$ vraie entraîne $P(n+1)$ vraie pour tout $n\ge4$, alors $P(n)$ est vraie pour tout $n\ge4$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Hérédité vérifiée pour une seule valeur`, prompt: r`Pour montrer que $2^n\ge n^2+1$ pour tout $n\ge5$, un élève suppose $2^n\ge n^2+1$ pour $n\ge5$ fixé et écrit $2^{n+1}=2\cdot2^n\ge2n^2+2$. Il remplace alors $n$ par $5$ et vérifie que $64\ge37$ pour conclure que $P(n+1)$ est vraie. Quelle est l'erreur commise ?`, type: "qcm", options: [r`aucune, la rédaction est correcte`, r`l'initialisation est fausse`, r`il vérifie l'hérédité pour la seule valeur $n=5$ au lieu de la démontrer pour tout $n\ge5$`, r`il utilise l'hypothèse $P(n)$ à tort`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Seuil pour factorielle contre n fois deux puissance n`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $n!\ge n\cdot2^n$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Situations qui permettent de conclure`, prompt: r`Soit $P(n)$ une propriété et $n_0$ un entier fixé. Lesquelles des situations suivantes permettent de conclure que $P(n)$ est vraie pour tout $n\ge n_0$ ?`, type: "multi", options: [r`$P(n_0)$ est vraie et, pour tout $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie.`, r`$P(n)$ est vraie pour $n_0,n_0+1,\ldots,n_0+10$.`, r`$P(n_0)$ et $P(n_0+1)$ sont vraies, et pour tout $n\ge n_0+1$, $P(n)$ vraie entraîne $P(n+1)$ vraie.`, r`Il existe un entier $N>n_0$ tel que $P(N)$ est vraie et l'hérédité est vraie pour tout $n\ge N$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Démarche rigoureuse pour une suite conjecturée`, prompt: r`On considère la suite $(u_n)$ définie par $u_0=1$ et $u_{n+1}=u_n+n+1$. On conjecture que $u_n=1+\dfrac{n(n+1)}{2}$ pour tout $n\ge0$. Quelle démarche est rigoureuse ?`, type: "qcm", options: [r`vérifier la formule pour $n=0,1,2,3$ puis conclure`, r`vérifier $u_0=1$, puis démontrer que si $u_n=1+\dfrac{n(n+1)}{2}$ alors $u_{n+1}=1+\dfrac{(n+1)(n+2)}{2}$, et conclure par le principe de récurrence`, r`démontrer l'hérédité seulement`, r`vérifier la formule pour $n=0$ et $n=1$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Seuil de trois puissance n contre n puissance cinq`, prompt: r`Déterminer le plus petit entier $n_0$ tel que $3^n\ge n^5$ pour tout entier $n\ge n_0$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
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
  "tle-recurrence-inegalites-s0": [
    r`**Étape 1 — Rappeler le principe de récurrence.**
Pour démontrer $P(n)$ pour tout $n\ge n_0$, on vérifie $P(n_0)$, puis on suppose $P(n)$ vraie pour un entier $n\ge n_0$ quelconque fixé et on démontre $P(n+1)$.
**Étape 2 — Appliquer à $P(n)$ : « $2^n\ge n+1$ ».**
L'hérédité consiste donc à supposer $2^n\ge n+1$ pour un $n\in\mathbb{N}$ fixé, puis à démontrer $2^{n+1}\ge(n+1)+1=n+2$. C'est la proposition A.
**Étape 3 — Écarter les autres propositions.**
La proposition B inverse le sens de l'implication : supposer $P(n+1)$ pour démontrer $P(n)$ n'est pas une hérédité. Les propositions C et D ne démontrent rien pour un rang $n$ quelconque.

> **Conclusion.** La bonne réponse est la proposition A : « on suppose $2^n\ge n+1$ pour un entier $n\in\mathbb{N}$ quelconque fixé, et on démontre $2^{n+1}\ge n+2$ ».`,
    r`**Étape 1 — Identifier l'expression à évaluer.**
Dans l'hérédité, on part de $2^n\ge n+1$ et on multiplie par $2>0$ : $2^{n+1}=2\cdot2^n\ge2(n+1)$. Le minorant obtenu est donc $2(n+1)$.
**Étape 2 — Remplacer $n$ par $4$.**
Pour $n=4$, ce minorant vaut $2(4+1)=2\times5=10$.
**Étape 3 — Interpréter.**
L'hérédité écrirait donc $2^5=32\ge10$. Comme le terme à atteindre est $n+2=6$, on a bien $10\ge6$, donc $2^5\ge6$ : le passage du rang $4$ au rang $5$ est validé.

> **Conclusion.** Le minorant vaut $\boxed{10}$.`,
    r`**Étape 1 — Rappeler ce qu'est l'hérédité.**
L'hérédité consiste à démontrer que, pour tout entier $n\ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie.
**Étape 2 — Comparer avec l'affirmation.**
Vérifier $P(n_0+1)$ revient seulement à tester un rang particulier : cela ne prouve nullement l'implication pour tout $n$. C'est l'initialisation qui vérifie $P(n_0)$, et non l'hérédité.
**Étape 3 — Conclure.**
L'affirmation confond vérification d'un rang et hérédité : elle est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier le premier rang.**
La propriété est demandée pour $n\ge1$ : l'initialisation doit donc être faite au rang $n_0=1$.
**Étape 2 — Calculer les deux membres au rang $1$.**
On a $1!=1$ et $2^{1-1}=2^0=1$. L'inégalité $1\ge1$ est vraie : c'est la proposition C.
**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $0!=1$ et non $0$, et $2^{0-1}=\frac12$ et non $0$. La proposition B est fausse car $2^{2-1}=2$ et non $4$. La proposition D est fausse car $2^{1-1}=1$ et non $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $P(1)$ : $1!=1$ et $2^{1-1}=1$, donc $1\ge1$ ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Au rang $1$, $1!=1$ et $2^{1-1}=2^0=1$, donc $1!\ge2^0$ : la proposition A est correcte.
**Étape 2 — Vérifier l'hérédité.**
Soit $n\ge1$ fixé tel que $n!\ge2^{n-1}$. Alors $(n+1)!=(n+1)\,n!\ge(n+1)2^{n-1}$. Comme $n\ge1$, on a $n+1\ge2$, donc $(n+1)2^{n-1}\ge2\cdot2^{n-1}=2^n$. Ainsi $(n+1)!\ge2^n$ : la proposition B est correcte.
**Étape 3 — Conclure et écarter D.**
Le principe de récurrence donne la propriété pour tout $n\ge1$ : la proposition C est correcte. La proposition D est fausse car $(n+1)!=(n+1)\cdot n!$ et non $n!+1$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Remplacer $n$ par $5$.**
On calcule séparément les deux membres : $2(n+1)=2\times6=12$ et $n+2=5+2=7$.
**Étape 2 — Effectuer la différence.**
On obtient $2(n+1)-(n+2)=12-7=5$.
**Étape 3 — Interpréter.**
La marge est positive : $2(n+1)\ge n+2$ pour $n=5$. Plus généralement, $2(n+1)-(n+2)=n\ge0$ pour tout $n\in\mathbb{N}$, donc $2(n+1)\ge n+2$ et l'hérédité de $2^n\ge n+1$ fonctionne à tous les rangs.

> **Conclusion.** La différence vaut $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la définition d'une fonction croissante.**
Si $f$ est croissante sur un intervalle contenant $u_n$ et $v_n$, alors $u_n\le v_n$ entraîne $f(u_n)\le f(v_n)$ : l'ordre est conservé.
**Étape 2 — Appliquer au rang suivant.**
Pour propager une inégalité entre deux suites $u_{n+1}=f(u_n)$ et $v_{n+1}=f(v_n)$, on applique $f$ aux deux membres de $u_n\le v_n$, ce qui donne $u_{n+1}\le v_{n+1}$. C'est la proposition B.
**Étape 3 — Écarter les autres.**
La proposition A décrit une fonction décroissante. La proposition C est fausse : une fonction décroissante renverse l'ordre. La proposition D est absurde, sous réserve que $f$ soit définie sur l'intervalle considéré.

> **Conclusion.** La bonne réponse est la proposition B : « si $f$ est croissante, appliquer $f$ aux deux membres conserve l'ordre : $f(u_n)\le f(v_n)$ ».`,
    r`**Étape 1 — Rappeler l'effet d'une fonction décroissante.**
Si $f$ est décroissante sur $I$ et si $a\le b$ dans $I$, alors $f(a)\ge f(b)$ : l'ordre est inversé.
**Étape 2 — Illustrer.**
Avec $f(x)=1-x$ sur $[0\,;\,1]$, on a $0\le1$ mais $f(0)=1\ge0=f(1)$. L'ordre n'est donc pas conservé.
**Étape 3 — Conclure.**
Une fonction décroissante renverse les inégalités ; l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la croissance de $f$.**
La fonction $f(x)=\dfrac12x+1$ est affine de coefficient directeur $\dfrac12>0$ : elle est croissante. Si $1\le u_n\le2$, alors $f(1)\le f(u_n)\le f(2)$.
**Étape 2 — Calculer les bornes.**
On a $f(1)=\dfrac12\times1+1=\dfrac32$ et $f(2)=\dfrac12\times2+1=2$. Ainsi $\dfrac32\le u_{n+1}\le2$. Comme $\dfrac32\ge1$, on obtient bien $1\le u_{n+1}\le2$. C'est la proposition B.
**Étape 3 — Écarter les autres.**
La proposition A conclut à $u_{n+1}\ge2$ à partir d'une minoration fausse. La proposition C renverse le sens de la croissance. La proposition D ne constitue pas une démonstration par récurrence.

> **Conclusion.** La bonne réponse est la proposition B : « si $1\le u_n\le2$, alors $\dfrac12\times1+1\le u_{n+1}\le\dfrac12\times2+1$, soit $\dfrac32\le u_{n+1}\le2$, donc $1\le u_{n+1}\le2$ ».`,
    r`**Étape 1 — Calculer $u_1$.**
Avec $u_0=1$, la relation $u_{n+1}=\dfrac12u_n+1$ donne $u_1=\dfrac12\times1+1=\dfrac32=1{,}5$.
**Étape 2 — Calculer $u_2$.**
On remplace $u_1$ par $1{,}5$ : $u_2=\dfrac12\times1{,}5+1=0{,}75+1=1{,}75=\dfrac74$.
**Étape 3 — Vérifier la cohérence.**
On a bien $1\le u_1=1{,}5\le2$ et $1\le u_2=1{,}75\le2$, conformément à l'encadrement $1\le u_n\le2$ que l'on démontre par récurrence pour tout $n\in\mathbb{N}$.

> **Conclusion.** On obtient $u_2=\boxed{1.75}$.`,
    r`**Étape 1 — Initialiser.**
Par hypothèse, $u_0\in I$.
**Étape 2 — Héréditer.**
Si $u_n\in I$, alors $u_{n+1}=f(u_n)\in f(I)$ ; or $f(I)\subset I$, donc $u_{n+1}\in I$.
**Étape 3 — Conclure.**
Le principe de récurrence donne $u_n\in I$ pour tout $n\in\mathbb{N}$. La croissance de $f$ n'est même pas nécessaire ici : seule l'inclusion $f(I)\subset I$ suffit. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Valider A et D.**
L'hérédité d'une récurrence consiste à fixer un entier $n\ge n_0$ quelconque, à supposer $P(n)$ vraie et à démontrer $P(n+1)$ : A est vraie. Il faut de plus vérifier l'initialisation $P(n_0)$ pour amorcer la récurrence : D est vraie.
**Étape 2 — Valider B.**
Si $f$ est croissante sur un intervalle contenant $u_n$ et $v_n$, l'ordre est conservé : $u_n\le v_n$ entraîne $f(u_n)\le f(v_n)$. B est vraie.
**Étape 3 — Réfuter C.**
Si $f$ est décroissante, l'ordre est inversé : $u_n\le v_n$ entraîne $f(u_n)\ge f(v_n)$. C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=0$ : $2^0=1\ge1$. Pour $n=1$ : $2\ge2$. Pour $n=2$ : $4<5$. Pour $n=3$ : $8<10$. Pour $n=4$ : $16<17$. Pour $n=5$ : $32\ge26$ : l'inégalité est vraie au rang $5$.
**Étape 2 — Démontrer l'hérédité à partir du rang $5$.**
Soit $n\ge5$ tel que $2^n\ge n^2+1$. Alors $2^{n+1}\ge2n^2+2$. Or $2n^2+2-\bigl((n+1)^2+1\bigr)=n^2-2n=n(n-2)\ge0$ pour $n\ge5$. Donc $2^{n+1}\ge(n+1)^2+1$.
**Étape 3 — Conclure.**
La propriété est vraie au rang $5$, héréditaire à partir de $5$, et fausse au rang $4$. Le plus petit entier convenable est donc $n_0=5$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x)=\dfrac{2x+3}{x+2}$ est dérivable sur $[1\,;\,2]$ et $f'(x)=\dfrac{2(x+2)-(2x+3)}{(x+2)^2}=\dfrac{1}{(x+2)^2}>0$. $f$ est croissante : la proposition B est fausse.
**Étape 2 — Calculer l'image de l'intervalle.**
$f(1)=\dfrac53\approx1{,}67$ et $f(2)=\dfrac74=1{,}75$. Comme $f$ est croissante, $f([1\,;\,2])=\left[\dfrac53\,;\,\dfrac74\right]$ : la proposition C est vraie.
**Étape 3 — Valider A et D.**
On a $1\le\dfrac53$ et $\dfrac74\le2$, donc $\left[\dfrac53\,;\,\dfrac74\right]\subset[1\,;\,2]$. Comme $u_0=2\in[1\,;\,2]$, la récurrence donne $u_n\in[1\,;\,2]$ pour tout $n$ : A est vraie. Si $u_n\ge1$, la croissance de $f$ donne $u_{n+1}=f(u_n)\ge f(1)=\dfrac53$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Rappeler la définition d'une fonction décroissante.**
Si $f$ est décroissante sur $I$, alors pour tous $a\le b$ dans $I$, on a $f(a)\ge f(b)$. L'hypothèse $f(I)\subset I$ assure que $f(a)$ et $f(b)$ sont encore dans $I$, donc que l'on peut appliquer $f$ une seconde fois.
**Étape 2 — Comparer $f\circ f$.**
Soient $a\le b$ dans $I$. On a $f(a)\ge f(b)$. En appliquant $f$, décroissante, à ces deux éléments, l'ordre s'inverse à nouveau : $f(f(a))\le f(f(b))$, c'est-à-dire $g(a)\le g(b)$.
**Étape 3 — Conclure.**
La fonction $g=f\circ f$ conserve l'ordre : elle est croissante sur $I$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_0=\dfrac12$, donc $u_1=\dfrac{1}{\dfrac12+2}=\dfrac{1}{\dfrac52}=\dfrac25$.
**Étape 2 — Calculer $u_2$.**
On remplace $u_1$ par $\dfrac25$ : $u_2=\dfrac{1}{\dfrac25+2}=\dfrac{1}{\dfrac{12}{5}}=\dfrac{5}{12}$.
**Étape 3 — Simplifier et additionner.**
Les entiers $5$ et $12$ sont premiers entre eux, donc $p=5$ et $q=12$, d'où $p+q=17$. On remarque que $u_2=\dfrac{5}{12}\approx0{,}417<u_0=\dfrac12$.

> **Conclusion.** On obtient $p+q=\boxed{17}$.`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x)=\dfrac{1}{x+2}$ est dérivable sur $I=\left[\dfrac13\,;\,\dfrac12\right]$ et $f'(x)=-\dfrac{1}{(x+2)^2}<0$ : $f$ est strictement décroissante sur $I$. La proposition A est fausse.
**Étape 2 — Calculer $f(I)$.**
$f\left(\dfrac13\right)=\dfrac{1}{\dfrac73}=\dfrac37$ et $f\left(\dfrac12\right)=\dfrac{1}{\dfrac52}=\dfrac25$. Comme $f$ est décroissante, $f(I)=\left[\dfrac25\,;\,\dfrac37\right]$ : les propositions B et C sont fausses.
**Étape 3 — Vérifier l'inclusion et conclure.**
On a $\dfrac25\ge\dfrac13$ et $\dfrac37\le\dfrac12$, donc $f(I)=\left[\dfrac25\,;\,\dfrac37\right]\subset I$. Ainsi $f$ est décroissante sur $I$ et $f(I)\subset I$ : la proposition D est vraie. Par récurrence, $u_0=\dfrac12\in I$ et $u_n\in I$ entraîne $u_{n+1}=f(u_n)\in I$.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est décroissante sur $I$ et $f(I)=\left[\dfrac25\,;\,\dfrac37\right]\subset I$, donc $u_n\in I$ pour tout $n\in\mathbb{N}$. ».`,
    r`**Étape 1 — Valider A.**
D'après l'exercice précédent, $f$ est décroissante sur $I$ et $f(I)\subset I$. Comme $u_0=\dfrac12\in I$, une récurrence immédiate donne : si $u_n\in I$, alors $u_{n+1}=f(u_n)\in f(I)\subset I$. Donc $u_n\in I$ pour tout $n$ : la proposition A est vraie.
**Étape 2 — Calculer la composée $g=f\circ f$.**
$g(x)=\dfrac{1}{\dfrac{1}{x+2}+2}=\dfrac{x+2}{1+2(x+2)}=\dfrac{x+2}{2x+5}$. La proposition B est vraie.
**Étape 3 — Variation de $g$ et suite extraite.**
Composée de deux fonctions décroissantes sur un intervalle stable, $g$ est croissante sur $I$ : la proposition C est fausse. De plus $u_2=g(u_0)=\dfrac{5}{12}<\dfrac12=u_0$. Si $u_{2n}\le u_{2n-2}$, la croissance de $g$ donne $u_{2n+2}=g(u_{2n})\le g(u_{2n-2})=u_{2n}$ : la suite $(u_{2n})$ est décroissante. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire l'équation de la limite.**
Si $(u_n)$ converge vers $\ell>0$, alors $u_{n+1}\to\ell$ et $u_n\to\ell$. Par continuité de $x\mapsto\dfrac{1}{x+2}$ en $\ell$, on obtient $\ell=\dfrac{1}{\ell+2}$.
**Étape 2 — Transformer l'égalité.**
En multipliant par $\ell+2>0$, on obtient $\ell(\ell+2)=1$, c'est-à-dire $\ell^2+2\ell=1$.
**Étape 3 — Conclure.**
La quantité demandée vaut donc $1$ (on peut vérifier que la solution positive est $\ell=-1+\sqrt2$).

> **Conclusion.** On obtient $\ell^2+2\ell=\boxed{1}$.`,
    r`**Étape 1 — Variation de $g$.**
$g=f\circ f$ est croissante sur $I$ d'après l'exercice précédent : la proposition A est fausse.
**Étape 2 — Calculer et comparer les termes.**
$u_1=\dfrac25$, $u_2=\dfrac{5}{12}$ et $u_3=\dfrac{1}{\dfrac{5}{12}+2}=\dfrac{12}{29}$. On a $u_2=\dfrac{5}{12}<\dfrac12=u_0$ et $u_3=\dfrac{12}{29}\approx0{,}414>\dfrac25=u_1$.
**Étape 3 — Identifier les suites extraites.**
Sur les rangs pairs, $u_2\le u_0$ et la croissance de $g$ se propage : $(u_{2n})$ est décroissante. Sur les rangs impairs, $u_3\ge u_1$ et la croissance de $g$ se propage : $(u_{2n+1})$ est croissante. C'est la proposition B. Les propositions C et D inversent ces conclusions.

> **Conclusion.** La bonne réponse est la proposition B : « $g$ est croissante sur $I$ et $u_2<u_0$, $u_3>u_1$ : les suites $(u_{2n})$ et $(u_{2n+1})$ sont donc respectivement décroissante et croissante. ».`,
  ],
  "tle-recurrence-inegalites-s1": [
    r`**Étape 1 — Énoncer l'inégalité de Bernoulli.**
Pour tout réel $a\ge-1$ et tout entier $n\in\mathbb{N}$, on a $(1+a)^n\ge1+na$. C'est exactement la proposition A.
**Étape 2 — Réfuter les autres propositions.**
Pour $a=0{,}5$ et $n=2$, on a $(1+a)^n=(1{,}5)^2=2{,}25$ et $1+na=2$. Donc la proposition B, qui affirme $2{,}25\le2$, est fausse. La proposition C donnerait $2{,}25\ge1+4\times0{,}5=3$, ce qui est faux. Pour la proposition D, prenons $a=-0{,}5$ et $n=2$ : $(1+a)^n=0{,}25$ alors que $1+a^n=1{,}25$, donc $0{,}25\ge1{,}25$ est faux.
**Étape 3 — Conclure.**
Seule la proposition A est vraie pour tout $a\ge-1$ et tout $n\in\mathbb{N}$.

> **Conclusion.** La bonne réponse est la proposition A : « $(1+a)^n\ge1+na$ ».`,
    r`**Étape 1 — Identifier $a$ et $n$.**
On a $a=0{,}1\ge-1$ et $n=20$ : les hypothèses de l'inégalité de Bernoulli sont bien vérifiées.
**Étape 2 — Calculer le minorant.**
Le membre de droite vaut $1+na=1+20\times0{,}1=1+2=3$. L'inégalité de Bernoulli s'écrit donc $1{,}1^{20}\ge3$.
**Étape 3 — Interpréter le résultat.**
La valeur exacte du minorant est $3$ : $1{,}1^{20}$ est au moins égal à ce nombre, et le minorant demandé vaut bien $3$.

> **Conclusion.** Le minorant vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
On a $a=0{,}02\ge-1$ et $n=100\in\mathbb{N}$. L'inégalité de Bernoulli s'applique donc.
**Étape 2 — Calculer le membre de droite.**
On obtient $1+na=1+100\times0{,}02=1+2=3$. L'inégalité donne donc $1{,}02^{100}\ge3$.
**Étape 3 — Conclure.**
L'inégalité de Bernoulli fournit bien la minoration annoncée : $1{,}02^{100}$ est supérieur ou égal à $3$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer Bernoulli.**
Pour $a=0{,}05\ge-1$ et $n\in\mathbb{N}$, l'inégalité de Bernoulli s'écrit $(1+0{,}05)^n\ge1+n\times0{,}05$, soit $1{,}05^n\ge1+0{,}05n$.
**Étape 2 — Écarter les autres propositions.**
La proposition A donne le sens inverse : elle est fausse pour $n=2$, car $1{,}05^2=1{,}1025>1{,}1=1+0{,}05\times2$. La proposition B est fausse pour $n=0$, car $1<2=1+0{,}05^0$. La proposition D est fausse pour $n=2$, car $1{,}1025<2{,}05$.
**Étape 3 — Conclure.**
La seule minoration correcte donnée par Bernoulli est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1{,}05^n\ge1+0{,}05n$ ».`,
    r`**Étape 1 — Valider les propositions A, B et D.**
Pour $a=0{,}05$, Bernoulli donne $1{,}05^n\ge1+0{,}05n$ : A est vraie. Pour $a=\dfrac1n$ avec $n\ge1$, on a $a\ge-1$ et $(1+\dfrac1n)^n\ge1+n\times\dfrac1n=2$ : B est vraie. Pour $a=0{,}02$ et $n=100$, on obtient $1{,}02^{100}\ge1+100\times0{,}02=3$ : D est vraie.
**Étape 2 — Réfuter la proposition C.**
L'inégalité de Bernoulli est une minoration : elle donne $(1+a)^n\ge1+na$ et non l'inverse. Pour $a=0{,}5$ et $n=2$, $(1+a)^n=2{,}25>2=1+na$, donc l'inégalité renversée est fausse. La proposition C est fausse.
**Étape 3 — Conclure.**
Les propositions A, B et D sont les seules conséquences valides.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Poser l'inéquation.**
On veut $1+0{,}05n\ge4$, c'est-à-dire $0{,}05n\ge3$.
**Étape 2 — Résoudre.**
En divisant par $0{,}05>0$, on obtient $n\ge\dfrac{3}{0{,}05}=60$. Le plus petit entier solution est donc $n=60$.
**Étape 3 — Vérifier.**
Pour $n=60$, $1+0{,}05\times60=1+3=4\ge4$. Pour $n=59$, $1+0{,}05\times59=3{,}95<4$. Le rang $60$ est bien le premier qui convient, et la minoration $1{,}05^{60}\ge4$ est ainsi garantie.

> **Conclusion.** Le plus petit entier cherché est $\boxed{60}$.`,
    r`**Étape 1 — Rappeler le principe de la démonstration.**
Initialisation : au rang $n=0$, $(1+a)^0=1$ et $1+0\times a=1$, donc l'égalité est vraie. Hérédité : on suppose $(1+a)^n\ge1+na$ pour un entier $n$ fixé.
**Étape 2 — Repérer l'utilisation de l'hypothèse.**
Comme $a\ge-1$, on a $1+a\ge0$. En multipliant les deux membres de l'hypothèse de récurrence par $1+a$, on obtient $(1+a)^{n+1}\ge(1+na)(1+a)=1+(n+1)a+na^2\ge1+(n+1)a$. C'est exactement la proposition B.
**Étape 3 — Écarter les autres propositions.**
L'initialisation n'utilise pas l'hypothèse (proposition A). L'ajout de $na^2$ n'est pas une opération de la démonstration (proposition C), et on ne remplace pas $a$ par $-a$ (proposition D).

> **Conclusion.** La bonne réponse est la proposition B : « en multipliant l'inégalité $(1+a)^n\ge1+na$ par $1+a\ge0$ ».`,
    r`**Étape 1 — Rappeler le sens de l'inégalité.**
L'inégalité de Bernoulli affirme $(1+a)^n\ge1+na$ pour $a\ge-1$ : le membre de gauche est minoré, jamais majoré par cette inégalité.
**Étape 2 — Montrer l'absence de majoration.**
Pour $a=0{,}5$ par exemple, la minoration $1+0{,}5n$ tend vers $+\infty$ quand $n$ grandit : elle n'apporte aucune information vers le haut. D'ailleurs $(1+a)^n$ tend vers $+\infty$ dès que $a>0$, donc aucune majoration universelle n'est possible.
**Étape 3 — Conclure.**
L'inégalité de Bernoulli ne permet pas de majorer $(1+a)^n$ lorsque $a>0$ : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition suffisante.**
D'après Bernoulli, $1{,}1^n\ge1+0{,}1n$. Pour être certain que $1{,}1^n\ge5$, il suffit donc que $1+0{,}1n\ge5$.
**Étape 2 — Résoudre l'inéquation.**
La condition $1+0{,}1n\ge5$ équivaut à $0{,}1n\ge4$, soit $n\ge40$.
**Étape 3 — Vérifier le seuil.**
Pour $n=40$, la minoration vaut $1+4=5$ ; pour $n=39$, elle vaut $4{,}9<5$. Le plus petit entier qui garantit la conclusion est donc $40$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{40}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $n\ge1$, on a $a=\dfrac1n>0\ge-1$. L'inégalité de Bernoulli s'applique donc.
**Étape 2 — Calculer le membre de droite.**
On obtient $1+na=1+n\times\dfrac1n=1+1=2$. Ainsi $\left(1+\dfrac1n\right)^n\ge2$.
**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse dès $n=1$ : $(1+1)^1=2<3$. La proposition C est fausse pour $n=2$ : $\left(1+\frac12\right)^2=2{,}25>2$. La proposition D est fausse pour $n=3$ : $\left(1+\frac13\right)^3=\frac{64}{27}\approx2{,}37<3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left(1+\dfrac1n\right)^n\ge2$ ».`,
    r`**Étape 1 — Identifier ce que fournit Bernoulli.**
Avec $a=\dfrac1n\ge-1$, l'inégalité de Bernoulli donne $\left(1+\dfrac1n\right)^n\ge1+n\times\dfrac1n=2$. C'est seulement une minoration.
**Étape 2 — Expliquer pourquoi cela ne suffit pas.**
Pour démontrer qu'une suite converge, il faut en général la montrer monotone et bornée (ou majorée) : une minoration par $2$ n'apporte aucune borne supérieure ni information sur les variations. Une suite croissante non majorée vérifie aussi $u_n\ge2$ sans converger.
**Étape 3 — Conclure.**
La minoration seule ne permet pas de conclure à la convergence : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Valider A et B.**
Pour $a=0{,}05$, Bernoulli donne $1{,}05^n\ge1+0{,}05n$ pour tout $n$ : A est vraie. Pour $n=10$, cette minoration vaut $1+10\times0{,}05=1{,}5$, donc $1{,}05^{10}\ge1{,}5$ : B est vraie.
**Étape 2 — Réfuter C.**
Pour $n=1$, $1{,}05^1=1{,}05<2=1+n$, donc l'inégalité $1{,}05^n\ge1+n$ est fausse : C est fausse.
**Étape 3 — Valider D.**
La fonction affine $n\mapsto1+0{,}05n$ a pour coefficient $0{,}05>0$ : elle tend vers $+\infty$ quand $n$ tend vers $+\infty$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Poser l'inéquation.**
On cherche le plus petit entier $n$ tel que $1+0{,}03n\ge1000$.
**Étape 2 — Résoudre.**
La condition $1+0{,}03n\ge1000$ équivaut à $0{,}03n\ge999$, puis $n\ge\dfrac{999}{0{,}03}=33300$.
**Étape 3 — Vérifier.**
Pour $n=33300$, $1+0{,}03\times33300=1+999=1000$ ; pour $n=33299$, on obtient $999{,}97<1000$. Ainsi $1{,}03^{33300}\ge10^3$ est garanti par Bernoulli, et $33300$ est le plus petit entier convenable.

> **Conclusion.** Le plus petit entier cherché est $\boxed{33300}$.`,
    r`**Étape 1 — Vérifier l'application de Bernoulli.**
Avec $a=-0{,}02\ge-1$ et $n=50$, l'inégalité de Bernoulli s'applique et donne $0{,}98^{50}\ge1+50\times(-0{,}02)=0$. La proposition A est donc fausse.
**Étape 2 — Analyser la minoration obtenue.**
La minoration $0$ est exacte mais très grossière : $0{,}98^{50}$ est en fait strictement positif (proposition B fausse). Savoir qu'un nombre est supérieur ou égal à $0$ ne permet pas de conclure qu'il est supérieur ou égal à $0{,}3$ : $0{,}1$ vérifie $0{,}1\ge0$ sans vérifier $0{,}1\ge0{,}3$.
**Étape 3 — Conclure.**
Le raisonnement est donc insuffisant, ce que décrit la proposition D. Appliquer Bernoulli avec $a=0{,}02$ étudierait $1{,}02^{50}$ et non $0{,}98^{50}$ (proposition C fausse).

> **Conclusion.** La bonne réponse est la proposition D : « parce que $0{,}98^{50}\ge0$ n'entraîne pas $0{,}98^{50}\ge0{,}3$ : la minoration obtenue est trop grossière ».`,
    r`**Étape 1 — Valider les propositions A et C.**
La proposition A est l'énoncé même de l'inégalité de Bernoulli. Pour $a>0$ et $n\ge2$, le développement du binôme donne $(1+a)^n=1+na+\sum_{k=2}^{n}\binom{n}{k}a^k$, et la somme des termes d'indice $k\ge2$ est strictement positive : donc $(1+a)^n>1+na$. La proposition C est vraie.
**Étape 2 — Réfuter B et valider D.**
Pour $a>0$, Bernoulli fournit une minoration et non une majoration : la proposition B est fausse. Pour $a=-1$ et $n\ge1$, $(1-1)^n=0$ et $1+n(-1)=1-n$, donc $0\ge1-n$ est vrai pour tout $n\ge1$ : la proposition D est vraie.
**Étape 3 — Conclure.**
Les propositions A, C et D sont vraies.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Appliquer Bernoulli.**
Avec $a=0{,}02\ge-1$ et $n=100$, on obtient $1{,}02^{100}\ge1+100\times0{,}02=3$.
**Étape 2 — Tester la minoration vers $7$.**
La minoration $1{,}02^{100}\ge3$ ne permet pas d'affirmer $1{,}02^{100}\ge7$ : être plus grand que $3$ ne signifie pas être plus grand que $7$. La proposition A est donc fausse, et la proposition C (sens inverse) est fausse puisque $1{,}02^{100}\ge3$.
**Étape 3 — Écarter D et conclure.**
La proposition D est fausse car $a=0{,}02\ge-1$ vérifie bien l'hypothèse de Bernoulli. La seule affirmation correcte est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « L'inégalité de Bernoulli appliquée à $a=0{,}02$ et $n=100$ donne $1{,}02^{100}\ge3$ ; elle ne permet pas de prouver $1{,}02^{100}\ge7$. ».`,
    r`**Étape 1 — Initialiser.**
Pour $n=1$, $(1+a)^1=1+a=1+1\times a$ : il y a égalité au rang $1$.
**Étape 2 — Établir l'hérédité stricte.**
Supposons $(1+a)^n\ge1+na$ pour un entier $n\ge1$. Comme $1+a>0$, en multipliant : $(1+a)^{n+1}\ge(1+na)(1+a)=1+(n+1)a+na^2$. Or $n\ge1$ et $a>0$, donc $na^2>0$, d'où $(1+a)^{n+1}>1+(n+1)a$. Le rang $n+1$ vérifie donc une inégalité stricte.
**Étape 3 — Conclure.**
Par récurrence, l'inégalité est stricte pour tout rang $m=n+1\ge2$. C'est la proposition B. La proposition A est fausse (égalité pour $a=0$), et les propositions C et D sont sans fondement.

> **Conclusion.** La bonne réponse est la proposition B : « parce que $(1+na)(1+a)=1+(n+1)a+na^2$ avec $na^2>0$, ce qui rend l'inégalité stricte au rang $n+1\ge2$ ».`,
    r`**Étape 1 — Valider A et B.**
Si $a=0$, les deux membres valent $1$ ; si $n=0$, $(1+a)^0=1=1+0\times a$ ; si $n=1$, $(1+a)^1=1+a$. La proposition A est vraie. Pour $a>0$ et $n\ge2$, le même calcul qu'à la question précédente montre que l'inégalité est stricte : la proposition B est vraie.
**Étape 2 — Réfuter C.**
Pour $-1<a<0$, on a encore $1+a>0$ et $a\ne0$. Au rang $2$, $(1+a)^2=1+2a+a^2>1+2a$ car $a^2>0$ ; l'hérédité multiplie ensuite une inégalité stricte par $1+a>0$, donc l'inégalité reste stricte pour tout $n\ge2$. Il ne peut pas y avoir égalité : C est fausse.
**Étape 3 — Réfuter D.**
Pour $a=0{,}1$ et $n=1$, $(1+a)^1=1{,}1$ alors que $1+na+a^2=1+0{,}1+0{,}01=1{,}11$ : l'inégalité est fausse. D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Exprimer $u_n$.**
La suite est géométrique de raison $1{,}05$ et de premier terme $u_0=1$, donc $u_n=1{,}05^n$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Appliquer Bernoulli.**
On écrit $u_n=(1+0{,}05)^n$. L'inégalité de Bernoulli, avec $a=0{,}05\ge-1$, donne $u_n\ge1+0{,}05n$.
**Étape 3 — Trouver un seuil suffisant.**
Pour garantir $u_n\ge1000$, il suffit d'imposer $1+0{,}05n\ge1000$, soit $0{,}05n\ge999$, c'est-à-dire $n\ge19980$. Le plus petit entier $N$ convenable est donc $N=19980$ : pour tout $n\ge19980$, la minoration dépasse $1000$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{19980}$.`,
    r`**Étape 1 — Appliquer Bernoulli.**
Pour $n\ge1$, posons $a=\dfrac1n>0\ge-1$. L'inégalité de Bernoulli donne $u_n=\left(1+\dfrac1n\right)^n\ge1+n\times\dfrac1n=2$. Donc $u_n\ge2$ pour tout $n\ge1$.
**Étape 2 — Analyser la portée de cette minoration.**
La suite $(u_n)$ est minorée par $2$, mais cela ne fournit aucune majoration : une suite peut être minorée par $2$ et tendre vers $+\infty$. Pour prouver la convergence de $(u_n)$, il faudrait par exemple montrer qu'elle est croissante et majorée, ce que Bernoulli ne donne pas ici.
**Étape 3 — Écarter les autres propositions.**
La proposition B affirme $u_n\le2$, ce que Bernoulli ne fournit pas (et $u_2=2{,}25>2$). La proposition C est fausse : une minoration par $2$ n'entraîne pas la divergence vers $+\infty$. La proposition D est fausse dès $n=3$ car $u_3=\frac{64}{27}\approx2{,}37<3$.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $n\ge1$, $u_n\ge2$, et cette minoration ne suffit pas à prouver que $(u_n)$ converge. ».`,
  ],
  "tle-recurrence-inegalites-s2": [
    r`**Étape 1 — Exploiter la croissance de $f$.**
Si $a\le u_n\le b$, la croissance de $f$ sur $[a\,;\,b]$ donne $f(a)\le f(u_n)\le f(b)$, c'est-à-dire $f(a)\le u_{n+1}\le f(b)$. Pour que $u_{n+1}$ reste dans $[a\,;\,b]$, il suffit donc que $f(a)\ge a$ et $f(b)\le b$.
**Étape 2 — Mettre en place la récurrence.**
L'initialisation $u_0\in[a\,;\,b]$ est supposée acquise. L'hérédité vient d'être établie : si $u_n\in[a\,;\,b]$, alors $u_{n+1}\in[a\,;\,b]$. Le principe de récurrence conclut que $a\le u_n\le b$ pour tout $n\ge0$.
**Étape 3 — Écarter les autres conditions.**
La proposition B renverse les inégalités et ne convient pas pour une fonction croissante. La proposition C ne relie pas correctement les bornes de l'image à celles de l'intervalle. La proposition D omet la condition $f(b)\le b$, indispensable pour majorer $u_{n+1}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(a)\ge a$ et $f(b)\le b$ ».`,
    r`**Étape 1 — Étudier $f$ sur $[0\,;\,1]$.**
La fonction $f(x)=x^2$ est croissante sur $[0\,;\,1]$. Son image de l'intervalle $[0\,;\,1]$ est donc $[f(0)\,;\,f(1)]=[0\,;\,1]$.
**Étape 2 — Conclure à la stabilité.**
On a $f([0\,;\,1])=[0\,;\,1]$, donc a fortiori $f([0\,;\,1])\subset[0\,;\,1]$ : l'intervalle $[0\,;\,1]$ est stable par $f$.
**Étape 3 — Interpréter.**
Pour toute suite vérifiant $u_{n+1}=u_n^2$ avec $u_0\in[0\,;\,1]$, la récurrence montre que $0\le u_n\le1$ pour tout $n\in\mathbb{N}$ : l'intervalle reste invariant.

> **Conclusion.** L'intervalle $[0\,;\,1]$ est stable par $f(x)=x^2$ : la réponse est « oui ».`,
    r`**Étape 1 — Caractériser les intervalles stables.**
La fonction $f(x)=\dfrac{x+3}{2}$ est croissante. Un intervalle $[a\,;\,b]$ est stable par $f$ si et seulement si $f(a)\ge a$ et $f(b)\le b$. Or $\dfrac{a+3}{2}\ge a$ équivaut à $a\le3$, et $\dfrac{b+3}{2}\le b$ équivaut à $b\ge3$. L'intervalle $[a\,;\,b]$ est donc stable exactement lorsqu'il contient $3$.
**Étape 2 — Tester les quatre intervalles.**
$[4\,;\,6]$ ne contient pas $3$ : $f(4)=3{,}5<4$, il n'est pas stable. $[1\,;\,2]$ et $[0\,;\,1]$ ne contiennent pas $3$ : $f(2)=2{,}5>2$ et $f(1)=2>1$. En revanche $[2\,;\,5]$ contient $3$ : $f(2)=2{,}5\ge2$ et $f(5)=4\le5$.
**Étape 3 — Conclure.**
Seul l'intervalle $[2\,;\,5]$ vérifie les deux conditions.

> **Conclusion.** La bonne réponse est la proposition D : « $[2\,;\,5]$ ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
La fonction $f(x)=\dfrac{6}{x+1}$ est dérivable sur $[1\,;\,3]$ et $f'(x)=-\dfrac{6}{(x+1)^2}<0$. Elle est donc strictement décroissante sur $[1\,;\,3]$.
**Étape 2 — Déterminer l'image.**
Pour une fonction décroissante, l'image de $[1\,;\,3]$ est $[f(3)\,;\,f(1)]$. On calcule $f(3)=\dfrac{6}{4}=\dfrac32$ et $f(1)=\dfrac{6}{2}=3$. Ainsi $f([1\,;\,3])=\left[\dfrac32\,;\,3\right]$.
**Étape 3 — Lire la borne inférieure.**
La borne inférieure de cet intervalle image est $\dfrac32=1{,}5$.

> **Conclusion.** La borne inférieure cherchée est $\boxed{1.5}$.`,
    r`**Étape 1 — Déterminer l'image de $[a\,;\,b]$.**
La fonction $f$ est décroissante sur $[a\,;\,b]$. Elle y inverse l'ordre : pour $a\le x\le b$, on a $f(b)\le f(x)\le f(a)$. L'image de l'intervalle est donc $f([a\,;\,b])=[f(b)\,;\,f(a)]$.
**Étape 2 — Traduire l'inclusion.**
Pour que $[f(b)\,;\,f(a)]\subset[a\,;\,b]$, il faut et il suffit que sa borne inférieure soit au moins $a$ et sa borne supérieure au plus $b$, c'est-à-dire $f(b)\ge a$ et $f(a)\le b$.
**Étape 3 — Écarter les autres propositions.**
La proposition A est le critère d'une fonction croissante. La proposition C n'assure pas que $f(b)\ge a$. La proposition D inverse les bornes et donnerait $f(a)\ge b$, ce qui est beaucoup trop fort.

> **Conclusion.** La bonne réponse est la proposition B : « $f(b)\ge a$ et $f(a)\le b$ ».`,
    r`**Étape 1 — Étudier $f$ sur $[1\,;\,2]$.**
La fonction $f(x)=\dfrac1x$ est dérivable et strictement décroissante sur $[1\,;\,2]$, car $f'(x)=-\dfrac{1}{x^2}<0$.
**Étape 2 — Calculer l'image de l'intervalle.**
Comme $f$ est décroissante, $f([1\,;\,2])=[f(2)\,;\,f(1)]=\left[\dfrac12\,;\,1\right]$.
**Étape 3 — Tester l'inclusion.**
On a $\dfrac12<1$, donc $\dfrac12\notin[1\,;\,2]$ : l'intervalle image n'est pas contenu dans $[1\,;\,2]$. Par exemple, $2\in[1\,;\,2]$ mais $f(2)=\dfrac12\notin[1\,;\,2]$. L'intervalle $[1\,;\,2]$ n'est donc pas stable par $f$.

> **Conclusion.** L'intervalle $[1\,;\,2]$ n'est pas stable par $f(x)=\dfrac1x$ : la réponse est « non ».`,
    r`**Étape 1 — Étudier $f$ sur $[1\,;\,2]$.**
La fonction $f(x)=\dfrac{3}{x+1}$ est dérivable sur $[1\,;\,2]$ et $f'(x)=-\dfrac{3}{(x+1)^2}<0$. Elle est donc strictement décroissante sur $[1\,;\,2]$.
**Étape 2 — Déterminer l'image.**
Pour une fonction décroissante, la borne supérieure de l'image est atteinte en la plus petite valeur de l'intervalle de départ : $f(1)=\dfrac{3}{2}$. La borne inférieure est $f(2)=1$. Ainsi $f([1\,;\,2])=\left[1\,;\,\dfrac32\right]$.
**Étape 3 — Conclure.**
La borne supérieure de l'intervalle image est donc $\dfrac32=1{,}5$.

> **Conclusion.** La borne supérieure cherchée est $\boxed{1.5}$.`,
    r`**Étape 1 — Caractériser la stabilité.**
La fonction $f(x)=\dfrac{x+5}{2}$ est croissante. Un intervalle $[a\,;\,b]$ est stable par $f$ si et seulement si $f(a)\ge a$ et $f(b)\le b$. Or $f(a)\ge a$ équivaut à $a\le5$, et $f(b)\le b$ équivaut à $b\ge5$. L'intervalle est donc stable exactement lorsqu'il contient $5$.
**Étape 2 — Tester chaque intervalle.**
$[1\,;\,3]$ ne contient pas $5$ : $f(3)=4>3$, il n'est pas stable. $[3\,;\,5]$ contient $5$ : $f(3)=4\ge3$ et $f(5)=5\le5$. $[2\,;\,6]$ contient $5$ : $f(2)=3{,}5\ge2$ et $f(6)=5{,}5\le6$. $[4\,;\,5]$ contient $5$ : $f(4)=4{,}5\ge4$ et $f(5)=5\le5$.
**Étape 3 — Conclure.**
Les intervalles $[3\,;\,5]$, $[2\,;\,6]$ et $[4\,;\,5]$ sont stables, tandis que $[1\,;\,3]$ ne l'est pas.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Étudier $f$ sur $[1\,;\,2]$.**
La fonction $f(x)=\sqrt{x+2}$ est composée de $x\mapsto x+2$, qui est croissante, et de la fonction racine carrée, qui est croissante sur $\mathbb{R}_+$. Elle est donc croissante sur $[1\,;\,2]$.
**Étape 2 — Déterminer l'image.**
Pour une fonction croissante, l'image de $[1\,;\,2]$ est $[f(1)\,;\,f(2)]$. On obtient $f(1)=\sqrt3$ et $f(2)=\sqrt4=2$, donc $f([1\,;\,2])=[\sqrt3\,;\,2]$.
**Étape 3 — Vérifier l'inclusion.**
On a $\sqrt3\approx1{,}73\ge1$, donc $[\sqrt3\,;\,2]\subset[1\,;\,2]$. L'intervalle $[1\,;\,2]$ est bien stable par $f$. Les propositions B et D sont fausses car $f$ ne peut pas dépasser $2$ sur $[1\,;\,2]$, et la proposition C est incomplète.

> **Conclusion.** La bonne réponse est la proposition A : « oui, car $f$ est croissante et $f([1\,;\,2])=[\sqrt3\,;\,2]\subset[1\,;\,2]$ ».`,
    r`**Étape 1 — Étudier $f$ sur $[1\,;\,6]$.**
La fonction $f(x)=\sqrt{x+3}$ est croissante sur $[1\,;\,6]$, comme composée de fonctions croissantes.
**Étape 2 — Déterminer l'image.**
L'image de l'intervalle $[1\,;\,6]$ est donc $[f(1)\,;\,f(6)]$. On calcule $f(1)=\sqrt4=2$ et $f(6)=\sqrt9=3$. Ainsi $f([1\,;\,6])=[2\,;\,3]$.
**Étape 3 — Conclure.**
La borne supérieure de cet intervalle image est $3$.

> **Conclusion.** La borne supérieure cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la décroissance de $f$.**
La fonction $f$ est décroissante sur $[1\,;\,3]$. Pour tout $x\in[1\,;\,3]$, on a donc $3\ge x\ge1$, d'où $f(3)\le f(x)\le f(1)$ en inversant l'ordre.
**Étape 2 — Déterminer l'image.**
Avec $f(3)=1$ et $f(1)=2$, l'image de $[1\,;\,3]$ est $f([1\,;\,3])=[f(3)\,;\,f(1)]=[1\,;\,2]$.
**Étape 3 — Vérifier l'inclusion.**
On a bien $[1\,;\,2]\subset[1\,;\,3]$ : tout $x\in[1\,;\,3]$ vérifie $f(x)\in[1\,;\,3]$. L'intervalle $[1\,;\,3]$ est donc stable par $f$.

> **Conclusion.** L'intervalle $[1\,;\,3]$ est stable par $f$ : la réponse est « oui ».`,
    r`**Étape 1 — Déterminer le sens de variation de $f$.**
La fonction $f(x)=\dfrac{4}{x+2}$ est dérivable sur $[1\,;\,2]$ et $f'(x)=-\dfrac{4}{(x+2)^2}<0$. Elle est donc strictement décroissante sur $[1\,;\,2]$.
**Étape 2 — Écrire la condition de stabilité.**
Pour une fonction décroissante sur $[1\,;\,2]$, on a $f([1\,;\,2])=[f(2)\,;\,f(1)]$. L'inclusion $f([1\,;\,2])\subset[1\,;\,2]$ équivaut donc à $f(2)\ge1$ et $f(1)\le2$.
**Étape 3 — Vérifier et choisir la proposition.**
On calcule $f(1)=\dfrac43$ et $f(2)=1$. On a bien $f(1)=\dfrac43\le2$ et $f(2)=1\ge1$, donc $f([1\,;\,2])=\left[1\,;\,\dfrac43\right]\subset[1\,;\,2]$. La proposition C est correcte. La proposition A est le critère d'une fonction croissante, la proposition B échange les bornes et la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $f(1)\le2$ et $f(2)\ge1$ ».`,
    r`**Étape 1 — Calculer $u_1$ et $u_2$.**
On a $u_0=1$, puis $u_1=\dfrac{4}{u_0+2}=\dfrac{4}{3}$. Ensuite $u_2=\dfrac{4}{u_1+2}=\dfrac{4}{\frac43+2}=\dfrac{4}{\frac{10}{3}}=\dfrac{12}{10}=\dfrac65$.
**Étape 2 — Calculer $u_3$.**
De même, $u_3=\dfrac{4}{u_2+2}=\dfrac{4}{\frac65+2}=\dfrac{4}{\frac{16}{5}}=\dfrac{20}{16}=\dfrac54$.
**Étape 3 — Donner la valeur décimale.**
On a $\dfrac54=1{,}25$. Les termes restent bien dans $[1\,;\,2]$, conformément à l'intervalle stable du cours.

> **Conclusion.** On obtient $u_3=\boxed{1.25}$.`,
    r`**Étape 1 — Valider la proposition A.**
La fonction $f(x)=\dfrac{3}{x+1}$ est dérivable sur $[1\,;\,2]$ et $f'(x)=-\dfrac{3}{(x+1)^2}<0$. Elle est donc strictement décroissante sur $I=[1\,;\,2]$. La proposition A est vraie.
**Étape 2 — Valider la proposition B.**
Comme $f$ est décroissante sur $[1\,;\,2]$, on a $f([1\,;\,2])=[f(2)\,;\,f(1)]$. Or $f(2)=\dfrac33=1$ et $f(1)=\dfrac32$. Ainsi $f([1\,;\,2])=\left[1\,;\,\dfrac32\right]$. La proposition B est vraie.
**Étape 3 — Valider C et réfuter D.**
On a $\left[1\,;\,\dfrac32\right]\subset[1\,;\,2]$, donc $I$ est stable par $f$ : la proposition C est vraie. En revanche, $f$ décroît de $\dfrac32$ à $1$, donc pour tout $x\in I$, $f(x)\le\dfrac32$ et non $f(x)\ge\dfrac32$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Étudier le sens de variation de $f$.**
La fonction $f(x)=\dfrac{4}{x+2}$ est dérivable sur $[1\,;\,2]$ et $f'(x)=-\dfrac{4}{(x+2)^2}<0$. Elle est donc strictement décroissante sur $[1\,;\,2]$.
**Étape 2 — Expliquer l'obstruction.**
Si $m\le u_n\le M$, la décroissance de $f$ donne $f(M)\le f(u_n)\le f(m)$ : l'ordre des inégalités est inversé. Une suite croissante peut donc devenir décroissante après application de $f$. On ne peut pas conclure directement à la monotonie ; il faut étudier $f\circ f$, qui est croissante.
**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse car $f$ est définie sur $[1\,;\,2]$ (le dénominateur y est au moins égal à $3$). La proposition C est fausse : le cours établit $1\le u_n\le2$. La proposition D est fausse : $f$ est décroissante et $u_0=1\in[1\,;\,2]$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)=\dfrac{4}{x+2}$ est décroissante sur $[1\,;\,2]$ : elle inverse l'ordre des inégalités ».`,
    r`**Étape 1 — Valider A et réfuter B.**
On a $f'(x)=-\dfrac{4}{(x+2)^2}<0$ sur $[1\,;\,2]$, donc $f$ est décroissante : la proposition A est vraie. Son image est $f([1\,;\,2])=[f(2)\,;\,f(1)]=\left[1\,;\,\dfrac43\right]$, qui est strictement contenu dans $[1\,;\,2]$ : la proposition B est fausse.
**Étape 2 — Étudier $f\circ f$.**
Pour $x\in[1\,;\,2]$, $f(x)\in\left[1\,;\,\dfrac43\right]\subset[1\,;\,2]$, donc $f\circ f$ est bien définie. On calcule $(f\circ f)(x)=\dfrac{4}{\frac{4}{x+2}+2}=\dfrac{2(x+2)}{x+4}$. Sa dérivée vaut $\dfrac{4}{(x+4)^2}>0$ : $f\circ f$ est croissante. La proposition C est vraie.
**Étape 3 — Réfuter D.**
On calcule $u_2=\dfrac65>1=u_0$ et $u_3=\dfrac54<\dfrac43=u_1$. Comme $f\circ f$ est croissante, la suite $(u_{2n})$ est croissante et la suite $(u_{2n+1})$ est décroissante : elles ne sont pas toutes deux croissantes. La proposition D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Établir un intervalle stable.**
Soit $f(x)=\sqrt{2+x}$. La fonction $f$ est croissante sur $[1\,;\,2]$, avec $f(1)=\sqrt3\ge1$ et $f(2)=2\le2$. Donc $f([1\,;\,2])=[\sqrt3\,;\,2]\subset[1\,;\,2]$. Comme $u_0=1\in[1\,;\,2]$, la récurrence donne $1\le u_n\le2$ pour tout $n\in\mathbb{N}$.
**Étape 2 — Justifier la convergence et localiser la limite.**
On a $u_1=\sqrt3>1=u_0$. Par hérédité, puisque $f$ est croissante, $u_{n+1}\ge u_n$ entraîne $u_{n+2}=f(u_{n+1})\ge f(u_n)=u_{n+1}$ : la suite est croissante et majorée par $2$. Sa limite $\ell$ appartient donc à $[1\,;\,2]$.
**Étape 3 — Résoudre l'équation limite.**
Par continuité de $f$ en $\ell$, on a $\ell=\sqrt{2+\ell}$, donc $\ell^2=2+\ell$, soit $\ell^2-\ell-2=0$. Les solutions sont $\ell=2$ et $\ell=-1$ ; comme $\ell\ge1$, on obtient $\ell=2$.

> **Conclusion.** La limite de la suite est $\boxed{2}$.`,
    r`**Étape 1 — Valider la proposition A.**
Soit $f(x)=1+\dfrac1x$. Sur $[1\,;\,2]$, $f$ est décroissante et $f([1\,;\,2])=[f(2)\,;\,f(1)]=\left[\dfrac32\,;\,2\right]\subset[1\,;\,2]$. Comme $u_0=1\in[1\,;\,2]$, si $1\le u_n\le2$, alors $1\le u_{n+1}=f(u_n)\le2$. Par récurrence, $1\le u_n\le2$ pour tout $n$ : la proposition A est vraie.
**Étape 2 — Étudier $f\circ f$.**
On calcule $(f\circ f)(x)=1+\dfrac{1}{1+\frac1x}=\dfrac{2x+1}{x+1}$, de dérivée $\dfrac{1}{(x+1)^2}>0$. Ainsi $f\circ f$ est croissante sur $[1\,;\,2]$ : la proposition B est vraie.
**Étape 3 — Analyser la monotonie.**
On a $u_0=1$, $u_1=2$ et $u_2=\dfrac32$ : comme $u_0<u_1$ et $u_1>u_2$, la suite $(u_n)$ n'est pas monotone, donc C est fausse. En revanche, $u_2=\dfrac32>u_0$ et $f\circ f$ est croissante, donc $(u_{2n})$ est croissante ; de même $u_3=\dfrac53<u_1=2$ entraîne que $(u_{2n+1})$ est décroissante. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Étudier $f$ sur $[1\,;\,2]$.**
On écrit $f(x)=\dfrac{x+3}{x+1}=1+\dfrac{2}{x+1}$. Sa dérivée est $f'(x)=-\dfrac{2}{(x+1)^2}<0$, donc $f$ est strictement décroissante sur $[1\,;\,2]$.
**Étape 2 — Déterminer l'image et vérifier la stabilité.**
On a $f(1)=\dfrac42=2$ et $f(2)=\dfrac53$. Comme $f$ est décroissante, $f([1\,;\,2])=\left[\dfrac53\,;\,2\right]$. Or $\dfrac53\ge1$ et $2\le2$, donc $\left[\dfrac53\,;\,2\right]\subset[1\,;\,2]$ : l'intervalle $[1\,;\,2]$ est stable par $f$.
**Étape 3 — Conclure par récurrence.**
On a $u_0=1\in[1\,;\,2]$. Si $1\le u_n\le2$, alors $u_{n+1}=f(u_n)\in f([1\,;\,2])\subset[1\,;\,2]$. Le principe de récurrence donne $1\le u_n\le2$ pour tout $n\in\mathbb{N}$. La proposition B est la seule rédaction rigoureuse : A utilise la croissance à tort, C omet la vérification en $2$, D ne vérifie que deux rangs.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est décroissante sur $[1\,;\,2]$, $f(1)=2$ et $f(2)=\dfrac53$ : ainsi $f([1\,;\,2])=\left[\dfrac53\,;\,2\right]\subset[1\,;\,2]$, et comme $u_0=1\in[1\,;\,2]$, la récurrence donne $1\le u_n\le2$ pour tout $n\in\mathbb{N}$. ».`,
    r`**Étape 1 — Exploiter la continuité de $f$.**
La fonction $f(x)=\dfrac{x+3}{x+1}$ est définie et continue sur $[1\,;\,2]$. La suite $(u_n)$ vérifie $u_{n+1}=f(u_n)$ et converge vers $\ell>0$. Par continuité de $f$ en $\ell$ (on sait même que $\ell\in[1\,;\,2]$), la limite vérifie $\ell=f(\ell)$.
**Étape 2 — Résoudre l'équation.**
On a donc $\ell=\dfrac{\ell+3}{\ell+1}$. Comme $\ell>0$, en multipliant par $\ell+1$ : $\ell(\ell+1)=\ell+3$, soit $\ell^2+\ell=\ell+3$, d'où $\ell^2=3$. Ainsi $\ell=\sqrt3$ (l'autre solution, $-\sqrt3$, est exclue car $\ell>0$).
**Étape 3 — Répondre à la question posée.**
L'énoncé demande $\ell^2$ et non $\ell$ : on obtient directement $\ell^2=3$.

> **Conclusion.** On obtient $\ell^2=\boxed{3}$.`,
  ],
  "tle-recurrence-inegalites-s3": [
    r`**Étape 1 — Traduire la croissance de la suite.**
Une suite $(u_n)$ est croissante lorsque, pour tout $n\in\mathbb{N}$, on a $u_{n+1}\ge u_n$. La propriété à démontrer par récurrence est donc $P(n)$ : « $u_{n+1}\ge u_n$ ».

**Étape 2 — Écarter les autres propositions.**
A traduit la décroissance ($u_{n+1}\le u_n$). B exprime seulement la positivité des termes, ce qui ne dit rien sur le sens de variation. D correspond au cas d'une suite constante. Seule C traduit la croissance.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+1}\ge u_n$ ».`,
    r`**Étape 1 — Initialisation.**
On a vérifié $u_1\ge u_0$ : la propriété $P(0)$ : « $u_1\ge u_0$ » est vraie. Comme $u_0\in I$ et que $I$ est stable par $f$, on a $u_1=f(u_0)\in I$.

**Étape 2 — Hérédité.**
Supposons que $u_n\ge u_{n-1}$ et que $u_{n-1},u_n\in I$ pour un entier $n\ge1$. La fonction $f$ étant croissante sur $I$, elle conserve l'ordre : $f(u_n)\ge f(u_{n-1})$, c'est-à-dire $u_{n+1}\ge u_n$. La propriété est héréditaire.

**Étape 3 — Conclure.**
Par le principe de récurrence, $u_{n+1}\ge u_n$ pour tout $n\in\mathbb{N}$. La suite est donc croissante.

> **Conclusion.** La suite $(u_n)$ est croissante.`,
    r`**Étape 1 — Calculer $u_1$.**
On remplace $n$ par $0$ dans la relation de récurrence :
$$u_1=3-\frac{1}{u_0}=3-\frac{1}{2}=\frac{6}{2}-\frac{1}{2}=\frac{5}{2}=2{,}5.$$

**Étape 2 — Vérifier l'initialisation.**
On constate que $u_1=2{,}5\ge2=u_0$. C'est l'initialisation nécessaire pour espérer une suite croissante.

**Étape 3 — Justifier la croissance.**
La fonction $f(x)=3-\frac{1}{x}$ est croissante sur $[2\,;\,3]$ car $f'(x)=\frac{1}{x^2}>0$. De plus $f(2)=2{,}5\ge2$ et $f(3)=\frac{8}{3}\le3$, donc $[2\,;\,3]$ est stable. Par récurrence, $u_{n+1}\ge u_n$ pour tout $n$.

> **Conclusion.** On obtient $u_1=\boxed{2.5}$.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
Pour tout $n\in\mathbb{N}$,
$$u_{n+1}=(n+1)^2+2(n+1)=n^2+2n+1+2n+2=n^2+4n+3.$$

**Étape 2 — Soustraire $u_n$.**
On a $u_n=n^2+2n$, donc
$$u_{n+1}-u_n=(n^2+4n+3)-(n^2+2n)=2n+3.$$

**Étape 3 — Interpréter le résultat.**
Pour tout $n\in\mathbb{N}$, $2n+3\ge3>0$. Ainsi $u_{n+1}-u_n>0$ : la suite $(u_n)$ est strictement croissante. On pouvait aussi écrire $(n+1)^2+2(n+1)-n^2-2n$.

> **Conclusion.** On obtient $u_{n+1}-u_n=\boxed{2n+3}$.`,
    r`**Étape 1 — Utiliser la croissance de $f$.**
On sait que $u_{n-1}\le u_n$ et que $u_{n-1},u_n\in I$. Comme $f$ est croissante sur $I$, elle conserve l'ordre des inégalités :
$$f(u_{n-1})\le f(u_n).$$
Or $f(u_{n-1})=u_n$ et $f(u_n)=u_{n+1}$ par définition de la suite.

**Étape 2 — Conclure l'hérédité.**
On obtient donc $u_n\le u_{n+1}$, c'est-à-dire $u_{n+1}\ge u_n$ : c'est exactement l'hérédité de la croissance.

**Étape 3 — Écarter les autres propositions.**
A inverse le sens de l'inégalité. C utilise une inégalité dans le mauvais sens pour une fonction croissante. D prétend à tort qu'une étape supplémentaire est nécessaire : la croissance de $f$ suffit à propager l'inégalité.

> **Conclusion.** La bonne réponse est la proposition B : « $u_{n+1}=f(u_n)\ge f(u_{n-1})=u_n$ ».`,
    r`**Étape 1 — Prouver A et D.**
Par stabilité de $I$ et récurrence, $u_0\in I$ entraîne $u_n\in I$ pour tout $n$ : A est vraie. Si $u_n\ge u_{n-1}$, la croissance de $f$ sur $I$ donne $u_{n+1}=f(u_n)\ge f(u_{n-1})=u_n$ : l'hérédité applique bien $f$ aux deux membres, D est vraie.

**Étape 2 — Prouver B.**
L'initialisation $u_1\ge u_0$ est donnée et l'hérédité vient d'être établie. Par récurrence, $u_{n+1}\ge u_n$ pour tout $n\in\mathbb{N}$ : la suite est croissante, B est vraie.

**Étape 3 — Réfuter C.**
Une fois $u_1\ge u_0$ vérifié, l'hérédité propage l'inégalité seule : vérifier aussi $u_2\ge u_1$ est inutile. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\in\mathbb{N}$, $u_n\in I$. », la proposition B : « La suite $(u_n)$ est croissante. » et la proposition D : « L'hérédité applique $f$ à l'inégalité $u_n\ge u_{n-1}$. ».`,
    r`**Étape 1 — Calculer la différence.**
Pour tout $n\in\mathbb{N}$,
$$u_{n+1}-u_n=\bigl((n+1)^2-10(n+1)+3\bigr)-(n^2-10n+3).$$
En développant : $u_{n+1}-u_n=(n^2+2n+1-10n-10+3)-(n^2-10n+3)=2n-9$.

**Étape 2 — Résoudre l'inégalité.**
On veut $u_{n+1}\ge u_n$, soit $2n-9\ge0$, c'est-à-dire $n\ge\dfrac92=4{,}5$. Les entiers $n\in\mathbb{N}$ qui conviennent sont donc les entiers $n\ge5$.

**Étape 3 — Vérifier.**
Pour $n=4$, $u_5-u_4=2\times4-9=-1<0$ ; pour $n=5$, $u_6-u_5=10-9=1>0$. Le plus petit entier cherché est bien $5$.

> **Conclusion.** Le plus petit entier solution est $\boxed{5}$.`,
    r`**Étape 1 — Écrire la composée.**
Pour $x>-1$,
$$(f\circ f)(x)=f\left(\frac{x+3}{x+1}\right)=\frac{\frac{x+3}{x+1}+3}{\frac{x+3}{x+1}+1}.$$

**Étape 2 — Simplifier.**
En multipliant numérateur et dénominateur par $x+1>0$ :
$$(f\circ f)(x)=\frac{x+3+3(x+1)}{x+3+(x+1)}=\frac{4x+6}{2x+4}=\frac{2x+3}{x+2}.$$

**Étape 3 — Interpréter.**
On calcule $(f\circ f)'(x)=\dfrac{2(x+2)-(2x+3)}{(x+2)^2}=\dfrac{1}{(x+2)^2}>0$ : la composée $f\circ f$ est croissante, alors que $f$ est décroissante. C'est l'outil utile pour une suite récurrente décroissante.

> **Conclusion.** On obtient $(f\circ f)(x)=\boxed{(2x+3)/(x+2)}$.`,
    r`**Étape 1 — Comprendre l'obstacle.**
La fonction $f$ est décroissante sur $I$ : elle inverse l'ordre des inégalités. Appliquer $f$ à $u_n\ge u_{n-1}$ donnerait donc $u_{n+1}\le u_n$, dans le mauvais sens pour une suite croissante. La méthode A est incorrecte.

**Étape 2 — Exploiter la composée $f\circ f$.**
La composée de deux fonctions décroissantes est croissante : $f\circ f$ est croissante sur $I$. On compare alors $u_{n+2}=f(f(u_n))$ à $u_n$. Si $u_{n+2}\ge u_n$, la croissance de $f\circ f$ donne $u_{n+4}\ge u_{n+2}$, et ainsi de suite. C'est la méthode B.

**Étape 3 — Écarter C et D.**
C est fausse car la décroissance de $f$ ne se transmet pas à la suite. D est fausse car vérifier deux rangs ne démontre pas l'hérédité.

> **Conclusion.** La bonne réponse est la proposition B : « Étudier $u_{n+2}=f(f(u_n))$ par rapport à $u_n$ en utilisant la croissance de $f\circ f$ sur $I$. »`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=1$, puis
$$u_1=2-\frac{1}{2}=\frac32=1{,}5,\qquad u_2=2-\frac{1{,}5}{2}=1{,}25.$$

**Étape 2 — Comparer les termes.**
$u_1-u_0=0{,}5>0$, donc $u_0<u_1$ : la suite ne peut pas être décroissante. $u_2-u_1=1{,}25-1{,}5=-0{,}25<0$, donc $u_1>u_2$ : la suite ne peut pas être croissante.

**Étape 3 — Interpréter avec $f$.**
Ici $f(x)=2-\dfrac{x}{2}$ est décroissante. Sa composée vérifie $(f\circ f)(x)=1+\dfrac{x}{4}$ et elle est croissante et $u_2=1{,}25\ge u_0$, donc les termes de rang pair augmentent tandis que ceux de rang impair diminuent. La suite alterne et n'est pas monotone.

> **Conclusion.** La suite $(u_n)$ n'est pas monotone : la réponse est « non ».`,
    r`**Étape 1 — Encadrer les termes.**
Soit $f(x)=\sqrt{6+x}$, croissante sur $[-6\,;\,+\infty[$. On a $f(0)=\sqrt6\ge0$ et $f(3)=\sqrt9=3$, donc $f([0\,;\,3])=[\sqrt6\,;\,3]\subset[0\,;\,3]$. Comme $u_0=0\in[0\,;\,3]$, une récurrence donne $0\le u_n\le3$ pour tout $n$.

**Étape 2 — Montrer la croissance.**
On a $u_1=\sqrt6>0=u_0$. Si $u_n\ge u_{n-1}$, la croissance de $f$ sur $[0\,;\,3]$ donne $u_{n+1}=f(u_n)\ge f(u_{n-1})=u_n$. Par récurrence, $(u_n)$ est croissante.

**Étape 3 — Déterminer la limite.**
Croissante et majorée par $3$, la suite converge vers un réel $\ell\in[0\,;\,3]$. Par continuité, $\ell=\sqrt{6+\ell}$, donc $\ell^2=6+\ell$, soit $\ell^2-\ell-6=0$. Les solutions sont $3$ et $-2$ ; comme $\ell\ge0$, on obtient $\ell=3$.

> **Conclusion.** La limite de la suite est $\boxed{3}$.`,
    r`**Étape 1 — Étudier $f$ et la stabilité.**
La fonction affine $f(x)=\dfrac{x+3}{2}$ est croissante sur $[1\,;\,3]$. Comme $f(1)=2\ge1$ et $f(3)=3\le3$, on a $f([1\,;\,3])=[2\,;\,3]\subset[1\,;\,3]$ : l'intervalle est stable, A est vraie.

**Étape 2 — Établir la croissance et le majorant.**
$u_0=1\in[1\,;\,3]$ et $u_1=2\ge u_0$. La croissance de $f$ sur cet intervalle stable propage alors $u_{n+1}\ge u_n$ par récurrence : la suite est croissante, B est vraie. La stabilité donne aussi $u_n\le3$ pour tout $n$, donc C est vraie.

**Étape 3 — Réfuter D.**
Comme $u_1>u_0$, la suite n'est pas décroissante : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f$ est croissante sur $[1\,;\,3]$, qui est stable par $f$. », la proposition B : « La suite $(u_n)$ est croissante. » et la proposition C : « La suite $(u_n)$ est majorée par $3$. ».`,
    r`**Étape 1 — Justifier la croissance de $f\circ f$.**
$f$ est décroissante sur $I$. La composée de deux fonctions décroissantes est croissante : pour $a\le b$ dans $I$, on a $f(a)\ge f(b)$ puis $f(f(a))\le f(f(b))$. Donc $f\circ f$ est croissante sur $I$.

**Étape 2 — Propager l'inégalité.**
Si $u_2\ge u_0$, la croissance de $f\circ f$ donne $u_4=f(f(u_2))\ge f(f(u_0))=u_2$. Par le même argument, $u_{2n+2}=f(f(u_{2n}))\ge u_{2n}$ pour tout $n$ : la suite $(u_{2n})$ est croissante. C'est la rédaction A.

**Étape 3 — Écarter les autres.**
B confond décroissance de $f$ et décroissance de la suite. C affirme à tort que $f\circ f$ est décroissante. D ne vérifie que deux rangs et ne démontre pas l'hérédité.

> **Conclusion.** La bonne réponse est la proposition A : « $f\circ f$ est croissante sur $I$ et $u_2\ge u_0$, donc par récurrence $u_{2n+2}\ge u_{2n}$ pour tout $n\in\mathbb{N}$. »`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $n\ge1$,
$$u_{n+1}-u_n=\frac{n+1}{(n+1)^2+1}-\frac{n}{n^2+1}=\frac{(n+1)(n^2+1)-n\bigl((n+1)^2+1\bigr)}{(n^2+1)((n+1)^2+1)}.$$

**Étape 2 — Développer le numérateur.**
$$(n+1)(n^2+1)-n(n^2+2n+2)=n^3+n^2+n+1-n^3-2n^2-2n=1-n-n^2.$$

**Étape 3 — Étudier le signe.**
Pour $n\ge1$, $1-n-n^2=-(n^2+n-1)\le-1<0$. Le dénominateur étant strictement positif, $u_{n+1}-u_n<0$ : la suite $(u_n)$ est strictement décroissante.

> **Conclusion.** Le numérateur vaut $N(n)=\boxed{1-n-n^2}$.`,
    r`**Étape 1 — Encadrer les termes.**
Soit $f(x)=\dfrac{x+2}{x+1}$. Sur $[1\,;\,2]$, $f'(x)=\dfrac{-1}{(x+1)^2}<0$, donc $f$ est décroissante et $f([1\,;\,2])=\left[\dfrac43\,;\,\dfrac32\right]\subset[1\,;\,2]$. Comme $u_0=1\in[1\,;\,2]$, la récurrence donne $1\le u_n\le2$.

**Étape 2 — Étudier les suites extraites.**
On calcule $f\circ f(x)=\dfrac{3x+4}{2x+3}$, de dérivée $\dfrac{1}{(2x+3)^2}>0$ : $f\circ f$ est croissante. Or $u_1=\dfrac32$, $u_2=\dfrac75>u_0$ et $u_3=\dfrac{17}{12}<u_1$. Ainsi $(u_{2n})$ est croissante et majorée par $2$, $(u_{2n+1})$ est décroissante et minorée par $1$ ; elles convergent.

**Étape 3 — Identifier la limite.**
Leur limite commune éventuelle $a$ vérifie $a=f(f(a))$, soit $a=\dfrac{3a+4}{2a+3}$. Donc $2a^2+3a=3a+4$, d'où $a^2=2$ et $a=\sqrt2$ car $a>0$. Ainsi $\ell=\sqrt2$ et $\ell^2=2$.

> **Conclusion.** On obtient $\ell^2=\boxed{2}$.`,
    r`**Étape 1 — Valider A.**
La croissance de $f$ sur $I$ propage $u_n\ge u_{n-1}$ en $u_{n+1}\ge u_n$ ; avec $u_1\ge u_0$, la récurrence donne A vraie.

**Étape 2 — Valider B et C.**
$f\circ f$ est croissante comme composée de deux fonctions décroissantes : B est vraie. Si $u_2\ge u_0$, alors $u_4\ge u_2$, puis $u_{2n+2}=f(f(u_{2n}))\ge u_{2n}$ : C est vraie.

**Étape 3 — Réfuter D.**
Contre-exemple : $I=[1\,;\,2]$, $f(x)=2-\dfrac{x}{2}$, $u_0=1$ donnent $u_1=1{,}5\ge u_0$ et $u_1>u_0$ exclut la décroissance : D est fausse.

> **Conclusion.** Bonnes réponses : la proposition A « Si $f$ est croissante sur $I$ et $u_1\ge u_0$, $(u_n)$ est croissante. », la proposition B « Si $f$ est décroissante sur $I$, $f\circ f$ est croissante sur $I$. » et la proposition C « Si $f$ est décroissante sur $I$ et $u_2\ge u_0$, $(u_{2n})$ est croissante. ».`,
    r`**Étape 1 — Encadrer les termes.**
Soit $f(x)=\dfrac{2}{x+1}$, décroissante sur $[2/3\,;\,2]$. On a $f(2/3)=\dfrac65\le2$ et $f(2)=\dfrac23$, donc $f([2/3\,;\,2])=[2/3\,;\,6/5]\subset[2/3\,;\,2]$. Avec $u_0=2$, la récurrence donne $\dfrac23\le u_n\le2$.

**Étape 2 — Étudier les suites extraites.**
On calcule $f\circ f(x)=\dfrac{2(x+1)}{x+3}$, de dérivée $\dfrac{4}{(x+3)^2}>0$, donc croissante. Or $u_1=\dfrac23$, $u_2=\dfrac65<u_0$ et $u_3=\dfrac{10}{11}>u_1$. Ainsi $(u_{2n})$ est décroissante et minorée par $2/3$, $(u_{2n+1})$ croissante et majorée par $2$ : elles convergent.

**Étape 3 — Identifier la limite.**
Leur limite commune éventuelle $a$ vérifie $a=f(f(a))$, soit $a=\dfrac{2a+2}{a+3}$, d'où $a^2+a-2=0$ : $a=1$ ou $a=-2$. Comme $a\in[2/3\,;\,2]$, $a=1$. Les deux suites extraites convergent vers $1$, donc $(u_n)$ aussi.

> **Conclusion.** La limite de la suite est $\boxed{1}$.`,
    r`**Étape 1 — Étudier $f$ et le point fixe.**
Soit $f(x)=\dfrac{x^2+2}{2x}$ pour $x>0$. On a $f'(x)=\dfrac{x^2-2}{2x^2}$, donc $f$ est croissante sur $[\sqrt2\,;\,+\infty[$ et décroissante sur $]0\,;\,\sqrt2]$. De plus $f(x)-x=\dfrac{2-x^2}{2x}$, qui est $\le0$ pour $x\ge\sqrt2$.

**Étape 2 — Cas $a\ge\sqrt2$.**
Si $a\ge\sqrt2$, alors $u_1=f(a)\le a$ et $u_1\ge\sqrt2$ car $x^2+2\ge2\sqrt2\,x$. La croissance de $f$ sur $[\sqrt2\,;\,+\infty[$ propage $u_n\ge u_{n+1}$ en $u_{n+1}\ge u_{n+2}$ : la suite est décroissante ; pour $a=\sqrt2$, elle est constante.

**Étape 3 — Cas $0<a<\sqrt2$.**
Si $0<a<\sqrt2$, alors $u_1=f(a)>a$ et $u_1\ge\sqrt2$ : la suite commence par augmenter, donc elle n'est pas décroissante. La condition cherchée est donc $a\ge\sqrt2$.

> **Conclusion.** La bonne réponse est la proposition D : « $[\sqrt2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Valider A.**
Pour $n=0$, $u_0=3\ge2$. Si $u_n\ge2$, alors $u_n>0$ et
$$u_{n+1}-2=\frac{u_n+4/u_n}{2}-2=\frac{(u_n-2)^2}{2u_n}\ge0.$$
Ainsi $u_{n+1}\ge2$ : par récurrence, $u_n\ge2$ pour tout $n$. A est vraie.

**Étape 2 — Valider B et C.**
On a $u_{n+1}-u_n=\dfrac{4-u_n^2}{2u_n}$ : B est vraie. Comme $u_n\ge2$, $4-u_n^2\le0$ et $u_n>0$, donc $u_{n+1}-u_n\le0$ : la suite est décroissante, C est vraie.

**Étape 3 — Réfuter D.**
Si $(u_n)$ converge vers $\ell>0$, la continuité donne $\ell=\dfrac12(\ell+4/\ell)$, soit $\ell^2=4$ et $\ell=2$. La limite est $2$, pas $\sqrt2$ : D est fausse.

> **Conclusion.** Bonnes réponses : la proposition A « Pour tout $n\in\mathbb{N}$, $u_n\ge2$. », la proposition B « Pour tout $n\in\mathbb{N}$, $u_{n+1}-u_n=\dfrac{4-u_n^2}{2u_n}$. » et la proposition C « La suite $(u_n)$ est décroissante. ».`,
    r`**Étape 1 — Stabilité et initialisation.**
Pour $f(x)=\sqrt{2+x}$, croissante sur $[0\,;\,2]$, $f([0\,;\,2])=[\sqrt2\,;\,2]\subset[0\,;\,2]$ : l'intervalle est stable et contient $u_0=0$. De plus $u_1=\sqrt2>u_0$.

**Étape 2 — Hérédité.**
Si $u_n\in[0\,;\,2]$ et $u_{n+1}\ge u_n$, la croissance de $f$ donne $u_{n+2}=f(u_{n+1})\ge f(u_n)=u_{n+1}$. La récurrence conclut : c'est la rédaction D.

**Étape 3 — Autres propositions.**
A est fausse car $f$ n'est définie que sur $[-2\,;\,+\infty[$ et la croissance ne suffit pas sans initialisation. B ne prouve pas l'hérédité. C omet de vérifier $u_n\in[0\,;\,2]$.

> **Conclusion.** La bonne réponse est la proposition D : « On a $u_1=\sqrt2>u_0$ et $f(x)=\sqrt{2+x}$ est croissante sur $[0\,;\,2]$, intervalle stable par $f$ contenant $u_0$ ; par récurrence, $u_{n+1}\ge u_n$ pour tout $n\in\mathbb{N}$. ».`,
  ],
  "tle-recurrence-divisibilite-s0": [
    r`**Étape 1 — Identifier le rang de départ.**
La propriété est « $8$ divise $9^n - 1$ » pour tout $n \in \mathbb{N}$. Le premier rang est donc $n = 0$, et l'initialisation consiste à vérifier $P(0)$.

**Étape 2 — Calculer $9^0 - 1$.**
$$9^0 - 1 = 1 - 1 = 0 = 8 \times 0.$$
Donc $8$ divise $9^0 - 1$ : la proposition C est correcte.

**Étape 3 — Éliminer les autres propositions.**
A vérifie le rang $n = 1$ et non le rang $n = 0$. B est l'étape d'hérédité : $9(9^n - 1) + 8 = 9^{n+1} - 1$. D est l'hypothèse de récurrence, pas l'initialisation.

> **Conclusion.** La bonne réponse est la proposition C : « $9^0 - 1 = 0 = 8 \times 0$ ».`,
    r`**Étape 1 — Traduire la divisibilité.**
« $6$ divise $7^{10} - 1$ » signifie qu'il existe un entier $k$ tel que $7^{10} - 1 = 6k$, soit $7^{10} = 6k + 1$.

**Étape 2 — Identifier le reste.**
Dans la division euclidienne de $7^{10}$ par $6$, on a donc $7^{10} = 6k + 1$ avec $0 \le 1 < 6$. Le reste est le nombre $1$.

**Étape 3 — Vérifier.**
On peut aussi utiliser $7 \equiv 1 \pmod 6$, donc $7^{10} \equiv 1^{10} = 1 \pmod 6$. Le reste est bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $7^{10}$ par $6$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence.**
Pour prouver que $a$ divise $u_n$ pour tout $n \ge n_0$, on démontre par récurrence la propriété $P(n)$ : « il existe un entier $k_n$ tel que $u_n = a\,k_n$ ».

**Étape 2 — Décrire l'hérédité.**
On suppose $P(n)$ vraie pour un rang $n \ge n_0$ : il existe donc un entier $k_n$ tel que $u_n = a\,k_n$. C'est exactement l'hypothèse de récurrence utilisée dans l'hérédité. On cherche ensuite à écrire $u_{n+1} = a\,k_{n+1}$ avec $k_{n+1}$ entier.

**Étape 3 — Conclure.**
L'affirmation décrit correctement l'hypothèse de l'hérédité : elle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $u_n$ par $5k_n$.**
On a $u_{n+1} = 3u_n + 10 = 3 \times 5k_n + 10 = 15k_n + 10$.

**Étape 2 — Factoriser par $5$.**
$$u_{n+1} = 5(3k_n + 2).$$
Ainsi $k_{n+1} = 3k_n + 2$.

**Étape 3 — Calculer pour $k_n = 4$.**
$$k_{n+1} = 3 \times 4 + 2 = 12 + 2 = 14.$$
On vérifie que $u_n = 5 \times 4 = 20$ donne $u_{n+1} = 3 \times 20 + 10 = 70 = 5 \times 14$.

> **Conclusion.** Lorsque $k_n = 4$, on obtient $k_{n+1} = \boxed{14}$.`,
    r`**Étape 1 — Analyser la décomposition $u_{n+1} = q\,u_n + R$.**
Si $u_n = a\,k_n$ et $u_{n+1} = q\,u_n + R$ avec $a$ qui divise $R$, alors $u_{n+1} = q\,a\,k_n + R = a(q\,k_n + R/a)$. Le quotient $q\,k_n + R/a$ est entier, donc $a$ divise $u_{n+1}$ : A est vraie.

**Étape 2 — Analyser le changement de base.**
Si $u_n = a\,k_n$, alors $u_{n+1} = u_n + a\,m = a(k_n + m)$, qui est bien un multiple de $a$ : B est vraie. De même, supposer $u_n = a\,k_n$ et chercher $u_{n+1} = a\,k_{n+1}$ est exactement le schéma de l'hérédité : D est vraie.

**Étape 3 — Éliminer C.**
Vérifier seulement que $u_{n_0+1}$ est un multiple de $a$ ne prouve rien pour les rangs suivants : il manque l'hérédité. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Écrire $u_{n+1} = q\,u_n + R$ avec $q$ entier et $a$ qui divise $R$. », la proposition B : « Écrire $u_{n+1} = u_n + a\,m$ avec $m$ entier. » et la proposition D : « Supposer $u_n = a\,k_n$ et chercher à écrire $u_{n+1} = a\,k_{n+1}$. ».`,
    r`**Étape 1 — Exprimer $k_{n+1}$ en fonction de $k_n$.**
Comme $u_n = 3k_n$, on a
$$u_{n+1} = 4u_n + 6 = 4 \times 3k_n + 6 = 12k_n + 6 = 3(4k_n + 2).$$
Donc $k_{n+1} = 4k_n + 2$.

**Étape 2 — Calculer $k_0$ puis $k_1$.**
$u_0 = 3 = 3 \times 1$, donc $k_0 = 1$. Alors $k_1 = 4 \times 1 + 2 = 6$.

**Étape 3 — Calculer $k_2$ et vérifier.**
$$k_2 = 4k_1 + 2 = 4 \times 6 + 2 = 26.$$
Vérification directe : $u_1 = 4 \times 3 + 6 = 18$ et $u_2 = 4 \times 18 + 6 = 78 = 3 \times 26$.

> **Conclusion.** On obtient $k_2 = \boxed{26}$.`,
    r`**Étape 1 — Décomposer $9^{n+1} - 2^{n+1}$.**
On écrit $9^{n+1} - 2^{n+1} = 9 \times 9^n - 2 \times 2^n$. Pour faire apparaître $9^n - 2^n$, on ajoute et on retranche $9 \times 2^n$ :
$$9 \times 9^n - 2 \times 2^n = 9(9^n - 2^n) + 9 \times 2^n - 2 \times 2^n = 9(9^n - 2^n) + 7 \times 2^n.$$
C'est l'expression de la proposition A.

**Étape 2 — Conclure à l'hérédité.**
Si $9^n - 2^n = 7k$, alors
$$9^{n+1} - 2^{n+1} = 9 \times 7k + 7 \times 2^n = 7(9k + 2^n),$$
qui est divisible par $7$. L'hérédité est établie.

**Étape 3 — Éliminer les autres propositions.**
B donne $9^{n+1} - 16 \times 2^n$, C donne $2 \times 9^n + 5 \times 2^n$ et D donne $9^{n+1} - 8 \times 2^n$ : aucune n'est égale à $9^{n+1} - 2^{n+1}$.

> **Conclusion.** La bonne réponse est la proposition A : « $9(9^n - 2^n) + 7 \times 2^n$ ».`,
    r`**Étape 1 — Remplacer $u_n$ par $7k_n$.**
On a
$$u_{n+1} = 3u_n + 14 = 3 \times 7k_n + 14 = 21k_n + 14.$$

**Étape 2 — Factoriser par $7$.**
$$21k_n + 14 = 7(3k_n + 2).$$
Comme $u_{n+1} = 7k_{n+1}$, on identifie $k_{n+1} = 3k_n + 2$.

**Étape 3 — Vérifier sur un exemple.**
Si $k_n = 1$, alors $u_n = 7$ et $u_{n+1} = 3 \times 7 + 14 = 35 = 7 \times 5$. Or $3 \times 1 + 2 = 5$ : la formule est cohérente. En notant $k$ la variable $k_n$, on obtient $k_{n+1} = 3k + 2$.

> **Conclusion.** L'expression demandée est $\boxed{3k+2}$.`,
    r`**Étape 1 — Relire la définition.**
Pour démontrer que $a$ divise $u_n$ pour tout $n \ge n_0$, on démontre par récurrence la propriété $P(n)$ : « il existe un entier $k_n$ tel que $u_n = a\,k_n$ ». C'est la traduction de « $u_n$ est un multiple de $a$ ».

**Étape 2 — Reconnaître la bonne proposition.**
La proposition B énonce exactement cette propriété. L'initialisation vérifie que $u_{n_0}$ est un multiple de $a$, puis l'hérédité construit $k_{n+1}$ à partir de $k_n$.

**Étape 3 — Éliminer les autres propositions.**
A confond $a$ et $n$ : c'est $a$ qui divise $u_n$, pas $n$. C parle de multiple de $n$, ce qui n'a pas de sens ici. D écrit une congruence modulo $n$ au lieu de modulo $a$.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un entier $k_n$ tel que $u_n = a\,k_n$. ».`,
    r`**Étape 1 — Calculer les premières puissances de $3$ modulo $8$.**
On a $3^2 = 9 = 8 + 1$, donc $3^2 \equiv 1 \pmod 8$.

**Étape 2 — Décomposer l'exposant $101$.**
Comme $101 = 2 \times 50 + 1$,
$$3^{101} = 3 \times (3^2)^{50} \equiv 3 \times 1^{50} = 3 \pmod 8.$$

**Étape 3 — Identifier le reste.**
Le reste de la division euclidienne par $8$ est l'entier compris entre $0$ et $7$ congru à $3^{101}$ modulo $8$. C'est $3$. On peut vérifier que $3^3 = 27 \equiv 3 \pmod 8$, ce qui confirme la cohérence du calcul.

> **Conclusion.** Le reste de la division euclidienne de $3^{101}$ par $8$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les deux exemples du cours.**
Pour $u_n = 7^n - 1$, $u_0 = 7^0 - 1 = 0 = 6 \times 0$ et $u_{n+1} = 7(7^n - 1) + 6 = 7u_n + 6$ : $6$ divise $u_n$ pour tout $n \in \mathbb{N}$, donc A est vraie et D est fausse.
Pour $v_n = 9^n - 2^n$, $v_0 = 0$ et $v_{n+1} = 9v_n + 7 \times 2^n$ : $7$ divise $v_n$ pour tout $n$, donc B est vraie.

**Étape 2 — Interpréter la congruence.**
Dire que $9^n - 2^n \equiv 0 \pmod 7$ signifie que $9^n - 2^n$ est un multiple de $7$, c'est-à-dire que $7$ divise $9^n - 2^n$ : C est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies ; D est contredite par le rang $n = 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $6$ divise $7^n - 1$ pour tout $n \in \mathbb{N}$. », la proposition B : « $7$ divise $9^n - 2^n$ pour tout $n \in \mathbb{N}$. » et la proposition C : « $9^n - 2^n \equiv 0 \pmod 7$ signifie que $7$ divise $9^n - 2^n$. ».`,
    r`**Étape 1 — Écrire $u_{n+1}$.**
On a $u_{n+1} = 2^{2(n+1)+1} + 1 = 2^{2n+3} + 1$.

**Étape 2 — Faire apparaître $u_n$.**
Or $2^{2n+3} = 2^2 \times 2^{2n+1} = 4 \times 2^{2n+1}$. Comme $u_n = 2^{2n+1} + 1$, on a $2^{2n+1} = u_n - 1$, d'où
$$u_{n+1} = 4(u_n - 1) + 1 = 4u_n - 4 + 1 = 4u_n - 3.$$

**Étape 3 — Vérifier.**
Pour $n = 0$ : $u_0 = 2^1 + 1 = 3$ et $u_1 = 2^3 + 1 = 9$. La formule donne $4 \times 3 - 3 = 9$. En notant $x = u_n$, on obtient $u_{n+1} = 4x - 3$.

> **Conclusion.** L'expression demandée est $\boxed{4x-3}$.`,
    r`**Étape 1 — Identifier la relation de récurrence.**
On sait que $u_{n+1} = 16u_n - 13 \times 3^{n+2}$ et $u_n = 13k_n$. En divisant par $13$ :
$$k_{n+1} = 16k_n - 3^{n+2}.$$
Le terme $3^{n+2}$ est bien entier : la formule est valable pour tout $n \in \mathbb{N}$.

**Étape 2 — Calculer $k_1$.**
Avec $k_0 = 1$ et $n = 0$ :
$$k_1 = 16 \times 1 - 3^{2} = 16 - 9 = 7.$$
On vérifie que $u_1 = 3^3 + 4^3 = 27 + 64 = 91 = 13 \times 7$.

**Étape 3 — Calculer $k_2$.**
Avec $n = 1$ :
$$k_2 = 16 \times 7 - 3^{3} = 112 - 27 = 85.$$
Vérification : $u_2 = 3^4 + 4^5 = 81 + 1024 = 1105 = 13 \times 85$.

> **Conclusion.** On obtient $k_2 = \boxed{85}$.`,
    r`**Étape 1 — Vérifier l'égalité de l'élève.**
On a $u_{n+1} = 2^{4(n+1)} - 1 = 16 \times 2^{4n} - 1$. Or $2^{4n} = u_n + 1$, donc
$$u_{n+1} = 16(u_n + 1) - 1 = 16u_n + 15.$$
L'égalité est exacte.

**Étape 2 — Exploiter la décomposition $u_{n+1} = 16u_n + 15$.**
Si $5$ divise $u_n$, alors $5$ divise $16u_n$ et, comme $5$ divise $15$, $5$ divise leur somme $16u_n + 15 = u_{n+1}$. C'est l'hérédité rédigée dans la proposition D. L'initialisation $u_0 = 2^0 - 1 = 0$ est vraie, donc la conclusion est valable.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : le coefficient $16$ n'a pas besoin d'être divisible par $5$, c'est $R = 15$ qui doit l'être. B est inutile. C oublie l'initialisation, indispensable dans un raisonnement par récurrence.

> **Conclusion.** La bonne réponse est la proposition D : « Comme $5$ divise $15$, si $5$ divise $u_n$ alors $5$ divise $u_{n+1}$. ».`,
    r`**Étape 1 — Écrire $u_{n+1}$.**
On a
$$u_{n+1} = 2^{6(n+1)+3} + 1 = 2^{6n+9} + 1.$$

**Étape 2 — Faire apparaître $2^{6n+3}$.**
Comme $2^{6n+9} = 2^6 \times 2^{6n+3} = 64 \times 2^{6n+3}$ et que $u_n = 2^{6n+3} + 1$ donne $2^{6n+3} = u_n - 1$, on obtient
$$u_{n+1} = 64(u_n - 1) + 1 = 64u_n - 64 + 1 = 64u_n - 63.$$

**Étape 3 — Vérifier.**
Pour $n = 0$ : $u_0 = 2^3 + 1 = 9$ et $u_1 = 2^9 + 1 = 513$. La formule donne $64 \times 9 - 63 = 576 - 63 = 513$. En notant $x = u_n$, on a $u_{n+1} = 64x - 63$.

> **Conclusion.** L'expression demandée est $\boxed{64x-63}$.`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $9$.**
On a $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv -1 \pmod 9$. Donc $2^6 = (2^3)^2 \equiv (-1)^2 = 1 \pmod 9$.

**Étape 2 — Vérifier les rangs précédents.**
Pour $1 \le n \le 5$, les restes de $2^n$ modulo $9$ sont $2$, $4$, $8$, $7$, $5$ : aucun n'est égal à $1$. Ainsi $9$ ne divise pas $2^n - 1$ pour $n = 1, 2, 3, 4, 5$.

**Étape 3 — Conclure pour $n = 6$.**
Pour $n = 6$, $2^6 - 1 = 64 - 1 = 63 = 9 \times 7$, donc $9$ divise $2^6 - 1$. Le plus petit entier convenable est donc $6$.

> **Conclusion.** Le plus petit entier $n \ge 1$ tel que $9$ divise $2^n - 1$ est $\boxed{6}$.`,
    r`**Étape 1 — Transformer chaque expression.**
A : $3^{2n} - 1 = 9^n - 1$. Comme $9 \equiv 1 \pmod 8$, $9^n \equiv 1 \pmod 8$, donc $8$ divise $3^{2n} - 1$ : A est vraie.
B : $2^{3n} - 1 = 8^n - 1$. Comme $8 \equiv 1 \pmod 7$, $7$ divise $2^{3n} - 1$ : B est vraie.

**Étape 2 — Tester les deux dernières.**
C : pour $n = 1$, $5^2 - 1 = 24$ n'est pas divisible par $13$. En fait $5^2 = 25 \equiv -1 \pmod{13}$, donc $5^{2n} \equiv (-1)^n \pmod{13}$ : C est fausse.
D : $5^{2n} - 1 = 25^n - 1$ et $25 \equiv 1 \pmod 6$, donc $6$ divise $5^{2n} - 1$ : D est vraie.

**Étape 3 — Rassembler.**
Les affirmations vraies pour tout $n \in \mathbb{N}$ sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $8$ divise $3^{2n} - 1$. », la proposition B : « $7$ divise $2^{3n} - 1$. » et la proposition D : « $6$ divise $5^{2n} - 1$. ».`,
    r`**Étape 1 — Chercher la période des puissances de $7$ modulo $9$.**
On calcule : $7^1 \equiv 7$, $7^2 = 49 \equiv 4$, $7^3 \equiv 4 \times 7 = 28 \equiv 1 \pmod 9$. La suite des restes se répète donc selon le cycle $7, 4, 1$ de longueur $3$.

**Étape 2 — Diviser l'exposant par $3$.**
On a $2026 = 3 \times 675 + 1$ (en effet $3 \times 675 = 2025$). Ainsi
$$7^{2026} = 7^{3 \times 675 + 1} = (7^3)^{675} \times 7 \equiv 1^{675} \times 7 = 7 \pmod 9.$$

**Étape 3 — Choisir la proposition.**
Le reste est $7$, ce qui correspond à la proposition C. Les valeurs $1$, $4$ et $8$ sont les distracteurs obtenus si l'on se trompe sur le reste de l'exposant.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Étudier les puissances de $2$ modulo $17$.**
On remarque que $2^4 = 16 \equiv -1 \pmod{17}$. Ainsi, pour $n \in \mathbb{N}$,
$$2^{4n} + 1 = (2^4)^n + 1 \equiv (-1)^n + 1 \pmod{17}.$$
**Étape 2 — Trouver un contre-exemple.**
Prenons $n = 0$ : on obtient $2^0 + 1 = 2$, qui n'est pas divisible par $17$ (le reste vaut $2$). De même, pour $n = 2$, $2^8 + 1 = 257 = 17 \times 15 + 2$. L'affirmation est donc fausse pour tout $n$ : elle n'est vraie que pour les $n$ impairs.

> **Conclusion.** L'affirmation est fausse pour $n = 0$ : la réponse est « faux ».`,
    r`**Étape 1 — Réduire chaque terme modulo $7$.**
On a $9 \equiv 2 \pmod 7$, donc $3^{2n+1} = 3 \times (3^2)^n = 3 \times 9^n \equiv 3 \times 2^n \pmod 7$. Par ailleurs, $2^{n+2} = 4 \times 2^n$.
**Étape 2 — Additionner et conclure.**
Ainsi,
$$3^{2n+1} + 2^{n+2} \equiv 3 \times 2^n + 4 \times 2^n = 7 \times 2^n \equiv 0 \pmod 7.$$
La somme est donc toujours un multiple de $7$, pour tout $n \in \mathbb{N}$. On peut vérifier pour $n = 0$ : $3 + 4 = 7$, et pour $n = 1$ : $27 + 8 = 35 = 7 \times 5$.

> **Conclusion.** L'affirmation est vraie pour tout $n \in \mathbb{N}$ : la réponse est « vrai ».`,
  ],
  "tle-recurrence-divisibilite-s1": [
    r`**Étape 1 — Traduire l'hypothèse.**
$a$ divise $u_n$ signifie qu'il existe un entier $k$ tel que $u_n = a\,k$.
**Étape 2 — Multiplier par un entier quelconque.**
Pour tout entier $q$, on a $q\,u_n = q(a\,k) = a(qk)$. Le produit $qk$ est un entier, donc $a$ divise $q\,u_n$ : la proposition C est vraie, y compris lorsque $q$ est impair, ce qui élimine D.
**Étape 3 — Écarter les autres propositions.**
Rien ne garantit que $a$ divise $u_{n+1}$ : par exemple $5$ divise $u_n = 5$ mais pas $u_{n+1} = 6$, donc A est fausse. Enfin $u_n+1 = ak+1$ n'est pas divisible par $a$ (le reste vaut $1$) : B est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $a$ divise $q\,u_n$ pour tout entier $q$ ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
On a $u_{n+1} = 4^{n+3}+3^{2n+4}$. Or $4^{n+3} = 4\times 4^{n+2}$ et $3^{2n+4} = 9\times 3^{2n+2}$.
**Étape 2 — Faire apparaître $u_n$.**
On ajoute et on retranche $4\times 3^{2n+2}$ :
$$u_{n+1} = 4\left(4^{n+2}+3^{2n+2}\right) + (9-4)\times 3^{2n+2} = 4u_n + 5\times 3^{2n+2}.$$
Le coefficient cherché est donc $c = 5$.
**Étape 3 — Vérifier.**
$u_0 = 16+9 = 25$ et $u_1 = 64+81 = 145$. La formule donne $4\times 25 + 5\times 9 = 100+45 = 145$, ce qui confirme le résultat.

> **Conclusion.** Le coefficient vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
$u_{n+1} = 3^{n+1}+2(n+1)-1 = 3^{n+1}+2n+1$.
**Étape 2 — Retrancher $3u_n$.**
On a $3u_n = 3^{n+1}+6n-3$. Donc
$$u_{n+1}-3u_n = (2n+1)-(6n-3) = -4n+4.$$
Ainsi $u_{n+1} = 3u_n-4n+4$, ce qui donne $a = -4$ et $b = 4$.
**Étape 3 — Conclure et vérifier.**
$a+b = -4+4 = 0$. Vérification au rang $n=0$ : $u_0 = 0$, $u_1 = 4$, et $3u_0-4\times 0+4 = 4$. Le terme correctif $-4n+4$ est de plus un multiple de $4$, ce qui permettra d'étudier la divisibilité par $4$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Calculer $u_0$.**
Pour $n=0$, on a $u_0 = 5^0+4\times 0-1 = 1+0-1 = 0$.
**Étape 2 — Étudier la divisibilité par $8$.**
Comme $0 = 8\times 0$, le nombre $8$ divise bien $0$. L'affirmation proposée est donc vraie.
**Étape 3 — Remarque sur la récurrence.**
C'est l'initialisation : on vérifie aussi que $u_{n+1} = 5u_n-8(2n-1)$. Le terme correctif est un multiple de $8$, donc si $8$ divise $u_n$, alors $8$ divise $u_{n+1}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'hypothèse.**
Si $5$ divise $u_n$, alors $5$ divise $2u_n$, car $2u_n$ est un multiple entier de $u_n$.
**Étape 2 — Examiner chaque écriture.**
A : $u_{n+1} = 2u_n + 5\times 3^{n+1}$. Le premier terme $2u_n$ est divisible par $5$, le second aussi puisqu'il contient le facteur $5$. Donc $5$ divise $u_{n+1}$ : A convient.
B : $3^{n+1}$ n'est pas divisible par $5$, on ne peut pas conclure.
C : $2u_n-3$ donne le reste $-3$, soit $2$, modulo $5$ : il n'est jamais divisible par $5$.
D : $5u_n$ est divisible par $5$, mais $2^{n+1}$ ne l'est pas, donc on ne peut pas conclure.
**Étape 3 — Choisir.**
Seule l'écriture A garantit la divisibilité de $u_{n+1}$ par $5$.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1}=2u_n+5\times 3^{n+1}$ ».`,
    r`**Étape 1 — Écrire chaque terme avec $4^n$.**
On a $4^{n+1} = 4\times 4^n$ et $2^{2n} = (2^2)^n = 4^n$.
**Étape 2 — Factoriser par $4^n$.**
$$u_n = 4\times 4^n + 3\times 4^n = (4+3)\times 4^n = 7\times 4^n.$$
Le coefficient demandé est donc $a = 7$.
**Étape 3 — Vérifier.**
Pour $n=1$ : $u_1 = 4^2+3\times 2^2 = 16+12 = 28 = 7\times 4$. Pour $n=2$ : $u_2 = 4^3+3\times 2^4 = 64+48 = 112 = 7\times 16$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{7 \times 4^n}$.`,
    r`**Étape 1 — Écrire $u_{n+1}$.**
On a $u_{n+1} = 7^{n+1}+6(n+1)-1 = 7^{n+1}+6n+5$.
**Étape 2 — Calculer la différence.**
D'une part $7u_n = 7^{n+1}+42n-7$. Donc
$$u_{n+1}-7u_n = (6n+5)-(42n-7) = -36n+12.$$
**Étape 3 — Évaluer pour $n=2$.**
On obtient $-36\times 2+12 = -72+12 = -60$. Vérification : $u_2 = 49+12-1 = 60$ et $u_3 = 343+18-1 = 360$, donc $u_3-7u_2 = 360-420 = -60$.

> **Conclusion.** La valeur de la différence pour $n=2$ est $\boxed{-60}$.`,
    r`**Étape 1 — Analyser les propositions A et C.**
Si $a$ divise $u_n$, alors $a$ divise $2u_n$ et $4u_n$. Dans A, $a\times 3^n$ est aussi un multiple de $a$, donc $a$ divise la somme $u_{n+1}$ : A est vraie. Dans C, $a(2n-1)$ est un multiple de $a$, donc $a$ divise la différence $4u_n-a(2n-1) = u_{n+1}$ : C est vraie.
**Étape 2 — Réfuter B et D.**
B est l'erreur classique : $a$ divise $u_n$ n'entraîne pas $a$ divise $u_{n+1}$ (par exemple $a=5$, $u_n=5$, $u_{n+1}=6$). Dans D, $3u_n+1$ est congru à $1$ modulo $a$, donc n'est pas divisible par $a$ dès que $a\ge 2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_{n+1}=2u_n+a\times 3^{n}$, alors $a$ divise $u_{n+1}$. » et la proposition C : « Si $u_{n+1}=4u_n-a(2n-1)$, alors $a$ divise $u_{n+1}$. ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
On a $u_{n+1} = 12^{n+3}+5^{2n+4} = 12\times 12^{n+2}+25\times 5^{2n+2}$.
**Étape 2 — Faire apparaître $u_n$.**
On écrit $12^{n+3} = 12\left(u_n-5^{2n+2}\right)$, d'où
$$u_{n+1} = 12u_n - 12\times 5^{2n+2}+25\times 5^{2n+2} = 12u_n+13\times 5^{2n+2}.$$
Ainsi $q = 12$ et $r = 13$.
**Étape 3 — Conclure et vérifier.**
$q+r = 12+13 = 25$. Vérification : $u_0 = 144+25 = 169$ et $u_1 = 1728+625 = 2353$. Or $12\times 169+13\times 25 = 2028+325 = 2353$, ce qui confirme la décomposition.

> **Conclusion.** On obtient $\boxed{25}$.`,
    r`**Étape 1 — Vérifier l'initialisation.**
$u_0 = 4^1+5^1 = 9$ est divisible par $3$ : la proposition A est donc fausse.
**Étape 2 — Calculer $u_{n+1}$ correctement.**
On a $u_{n+1} = 4^{n+2}+5^{2n+3} = 4\times 4^{n+1}+25\times 5^{2n+1}$. En écrivant $4\times 4^{n+1} = 4\left(u_n-5^{2n+1}\right)$, on obtient
$$u_{n+1} = 4u_n + 21\times 5^{2n+1}.$$
L'égalité $u_{n+1}=4u_n$ est donc fausse : il manque le terme correctif $21\times 5^{2n+1}$.
**Étape 3 — Écarter B et C.**
Multiplier un multiple de $3$ par $4$ donne encore un multiple de $3$ : B est fausse. Le facteur $4$ est bien celui de $4^{n+2}$, le problème n'est pas le choix entre $4$ et $25$ : C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « L'égalité $u_{n+1}=4u_n$ est fausse : en réalité $u_{n+1}=4u_n+21\times 5^{2n+1}$. ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
On a $u_{n+1} = 3^{n+2}+2^{3n+4} = 3\times 3^{n+1}+8\times 2^{3n+1}$.
**Étape 2 — Faire apparaître $u_n$.**
Comme $3^{n+1} = u_n-2^{3n+1}$, il vient
$$u_{n+1} = 3\left(u_n-2^{3n+1}\right)+8\times 2^{3n+1} = 3u_n+5\times 2^{3n+1}.$$
**Étape 3 — Passer à la puissance $8$.**
$2^{3n+1} = 2\times 2^{3n} = 2\times (2^3)^n = 2\times 8^n$. Donc $u_{n+1}-3u_n = 5\times 2\times 8^n = 10\times 8^n$. Vérification : $u_0 = 5$, $u_1 = 25$ et $25-3\times 5 = 10$ ; $u_2 = 155$ et $155-3\times 25 = 80 = 10\times 8$.

> **Conclusion.** L'expression demandée est $\boxed{10 \times 8^n}$.`,
    r`**Étape 1 — Initialisation.**
$u_0 = 4^2+5^1 = 16+5 = 21 = 7\times 3$, donc $7$ divise $u_0$.
**Étape 2 — Hérédité.**
On a $u_{n+1} = 4^{n+3}+5^{2n+3} = 4\times 4^{n+2}+25\times 5^{2n+1}$. En remplaçant $4^{n+2}$ par $u_n-5^{2n+1}$ :
$$u_{n+1} = 4u_n+21\times 5^{2n+1}.$$
Si $7$ divise $u_n$, alors $7$ divise $4u_n$ et $21\times 5^{2n+1}$ (car $21 = 7\times 3$), donc $7$ divise $u_{n+1}$. Par récurrence, $7$ divise $u_n$ pour tout $n$.
**Étape 3 — Calculer $u_2$.**
$u_2 = 4^4+5^5 = 256+3125 = 3381$, et $3381\div 7 = 483$ puisque $7\times 483 = 3381$.

> **Conclusion.** Le quotient vaut $\boxed{483}$.`,
    r`**Étape 1 — Vérifier A et B.**
$u_0 = 4^0+0-1 = 0 = 9\times 0$, donc A est vraie. Par ailleurs $4u_n = 4^{n+1}+60n-4$ et $u_{n+1} = 4^{n+1}+15n+14$. Alors $4u_n-u_{n+1} = 45n-18 = 9(5n-2)$, donc $u_{n+1}=4u_n-9(5n-2)$ : B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
Si $9$ divise $u_n$, alors $9$ divise $4u_n$ ; et $9(5n-2)$ est divisible par $9$. Donc $9$ divise leur différence $u_{n+1}$ : C est vraie. En revanche $4u_0 = 0$ tandis que $u_1 = 18$, donc $u_{n+1}\ne 4u_n$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=0$, qui est bien divisible par $9$. », la proposition B : « Pour tout $n$, $u_{n+1}=4u_n-9(5n-2)$. » et la proposition C : « Si $9$ divise $u_n$, alors $9$ divise $4u_n$ et $9(5n-2)$, donc $9$ divise $u_{n+1}$. ».`,
    r`**Étape 1 — Écrire chaque terme avec $2^n$.**
On a $2^{n+3} = 8\times 2^n$ et $3\times 2^{n+1} = 3\times 2\times 2^n = 6\times 2^n$.
**Étape 2 — Factoriser par $2^n$.**
$$u_n = (8+6)\times 2^n = 14\times 2^n = 7\times 2\times 2^n = 7\times 2^{n+1}.$$
La proposition B est donc la bonne.
**Étape 3 — Écarter les autres.**
A donnerait $5\times 2^{n+4} = 80\times 2^n$ ; C donnerait $14\times 2^{2n+1} = 28\times 4^n$ ; D donnerait $6\times 2^{n+2} = 24\times 2^n$. Aucune ne vaut $14\times 2^n$. Vérification à $n=0$ : $u_0 = 8+6 = 14 = 7\times 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $7\times 2^{n+1}$ ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
On a $u_{n+1} = 6^{n+1}+5(n+1)-1 = 6^{n+1}+5n+4$.
**Étape 2 — Retrancher $6u_n$.**
D'une part $6u_n = 6^{n+1}+30n-6$. Donc
$$u_{n+1}-6u_n = (5n+4)-(30n-6) = -25n+10.$$
**Étape 3 — Vérifier.**
Pour $n=0$ : $u_0 = 0$, $u_1 = 10$, et $-25\times 0+10 = 10$. Pour $n=1$ : $u_1 = 10$, $u_2 = 36+10-1 = 45$, et $45-6\times 10 = -15 = -25+10$. Les deux calculs concordent.

> **Conclusion.** L'expression demandée est $\boxed{-25n+10}$.`,
    r`**Étape 1 — Prouver que $16$ divise $u_n$.**
$u_0 = 1+0-1 = 0$ est divisible par $16$. Calculons :
$$u_{n+1}-9u_n = \left(9^{n+1}+8n+7\right)-\left(9^{n+1}+72n-9\right) = -64n+16 = -16(4n-1).$$
Ainsi $u_{n+1} = 9u_n-16(4n-1)$. Si $16$ divise $u_n$, alors $16$ divise $9u_n$ et $16(4n-1)$, donc $16$ divise $u_{n+1}$. Par récurrence, $16$ divise $u_n$ pour tout $n$.
**Étape 2 — Montrer qu'aucun diviseur plus grand ne convient.**
Si un entier $a$ divise $u_n$ pour tout $n$, il divise en particulier $u_1 = 9+8-1 = 16$. Donc $a$ est un diviseur de $16$ et $a\le 16$. Le plus grand possible est $16$, et il convient d'après l'étape 1.

> **Conclusion.** Le plus grand entier cherché est $\boxed{16}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_0 = 2^3+3^3 = 8+27 = 35$ et $u_1 = 2^4+3^5 = 16+243 = 259$.
**Étape 2 — Utiliser un diviseur commun.**
Si un entier $a$ divise $u_n$ pour tout $n$, alors $a$ divise $u_0 = 35$ et $u_1 = 259$. Or $35 = 5\times 7$ et $259 = 7\times 37$, donc le plus grand diviseur commun de $35$ et $259$ vaut $7$. Cela impose $a\le 7$.
**Étape 3 — Conclure.**
Aucun entier strictement supérieur à $7$ ne peut diviser tous les termes : l'affirmation est fausse. On vérifie d'ailleurs que $7$ convient : $u_{n+1} = 2u_n+7\times 3^{2n+3}$ et $7$ divise $u_0 = 35$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Réduire modulo $5$.**
$3^{n+1} = 3\times 3^n$ et $2^{3n+1} = 2\times 8^n \equiv 2\times 3^n \pmod{5}$ car $8\equiv 3$. Donc $u_n \equiv (3m+2)\times 3^n \pmod{5}$.
**Étape 2 — Étudier les paramètres.**
Pour $m=6$, $3m+2 = 20\equiv 0$ : A est vraie. Pour $m=2$, $u_0 = 8$ n'est pas multiple de $5$ : D est fausse. Si $5$ divise tous les $u_n$, il divise $u_0 = 3m+2$, d'où $3m\equiv 3$ et $m\equiv 1 \pmod{5}$ : B est vraie.
**Étape 3 — Vérifier C.**
$3u_n = m\,3^{n+2}+3\times 2^{3n+1}$ et $u_{n+1} = m\,3^{n+2}+8\times 2^{3n+1}$, d'où $u_{n+1} = 3u_n+5\times 2^{3n+1}$ : C est vraie.

> **Conclusion.** Bonnes réponses : la proposition A : « Si $m=6$, alors $5$ divise $u_n$ pour tout $n \in \mathbb{N}$. », la proposition B : « Si $5$ divise $u_n$ pour tout $n \in \mathbb{N}$, alors $m \equiv 1 \pmod{5}$. » et la proposition C : « Pour tout $m$, $u_{n+1}=3u_n+5\times 2^{3n+1}$. ».`,
    r`**Étape 1 — Développer $u_{n+1}$.**
On a $u_{n+1} = 2^{n+6}+3^{2n+3} = 2\times 2^{n+5}+9\times 3^{2n+1}$.
**Étape 2 — Faire apparaître $2u_n$.**
Comme $2\times 2^{n+5} = 2\left(u_n-3^{2n+1}\right)$, on obtient
$$u_{n+1} = 2u_n + (9-2)\times 3^{2n+1} = 2u_n+7\times 3^{2n+1}.$$
**Étape 3 — Passer à la puissance $9$.**
$3^{2n+1} = 3\times 3^{2n} = 3\times 9^n$, donc $7\times 3^{2n+1} = 21\times 9^n$. Ainsi $u_{n+1}-2u_n = 21\times 9^n$. Vérification à $n=0$ : $u_0 = 32+3 = 35$, $u_1 = 64+27 = 91$, et $91-2\times 35 = 21$.

> **Conclusion.** L'expression demandée est $\boxed{21 \times 9^n}$.`,
    r`**Étape 1 — Réduire modulo $7$.**
On a $2^{n+2} = 4\times 2^n$ et $3^{2n+1} = 3\times 9^n \equiv 3\times 2^n \pmod{7}$ car $9\equiv 2$. Donc
$$u_n \equiv (4m+3)\times 2^n \pmod{7}.$$
**Étape 2 — Condition sur $m$.**
Comme $2^n$ n'est jamais divisible par $7$, $7$ divise $u_n$ pour tout $n$ si et seulement si $7$ divise $4m+3$. Alors $4m\equiv -3\equiv 4 \pmod{7}$, donc $m\equiv 1 \pmod{7}$ (l'inverse de $4$ modulo $7$ est $2$).
**Étape 3 — Plus petit $m\ge 2$.**
Les entiers $m\equiv 1 \pmod 7$ sont $1, 8, 15, \ldots$ Le plus petit supérieur ou égal à $2$ est $m = 8$. Vérification : pour $m=8$, $u_0 = 32+3 = 35$ et $u_1 = 64+27 = 91$, tous deux divisibles par $7$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
  ],
  "tle-recurrence-divisibilite-s2": [
    r`**Étape 1 — Utiliser la formule de la somme des entiers.**
Pour tout entier $n\ge1$, la somme des $n$ premiers entiers vaut
$$\sum_{k=1}^n k=\frac{n(n+1)}{2}.$$
Pour $n=10$, on obtient $\frac{10\times11}{2}=55$.
**Étape 2 — Contrôler par un calcul astucieux.**
En regroupant les termes extrêmes, $1+10=11$, $2+9=11$, et ainsi de suite : il y a $5$ paires de somme $11$, donc $5\times11=55$. Les autres propositions correspondent à des erreurs classiques : oublier la division par $2$ donne $110$, ou prendre $n=9$ donne $45$.

> **Conclusion.** La bonne réponse est la proposition A : « $55$ ».`,
    r`**Étape 1 — Identifier la formule adaptée.**
La somme demandée est celle des $20$ premiers entiers : $\sum_{k=1}^{20} k=\frac{20\times21}{2}$.
**Étape 2 — Effectuer le calcul.**
On a $20\times21=420$, puis $\frac{420}{2}=210$. On peut aussi écrire $20\times\frac{21}{2}=10\times21=210$.
**Étape 3 — Vérifier l'ordre de grandeur.**
La moyenne des termes vaut $\frac{1+20}{2}=10{,}5$ et il y a $20$ termes, d'où $20\times10{,}5=210$, ce qui confirme le résultat.

> **Conclusion.** La somme vaut $\boxed{210}$.`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=1$, le membre de gauche vaut $2\times1-1=1$ et le membre de droite vaut $1^2=1$. La propriété $P(1)$ est donc vraie.
**Étape 2 — Rédiger l'hérédité.**
Supposons $P(n)$ vraie pour un entier $n\ge1$, c'est-à-dire $\sum_{k=1}^n (2k-1)=n^2$. Alors
$$\sum_{k=1}^{n+1} (2k-1)=n^2+\bigl(2(n+1)-1\bigr)=n^2+2n+1=(n+1)^2.$$
La propriété est donc vraie au rang $n+1$.
**Étape 3 — Conclure par récurrence.**
Par le principe de récurrence, l'égalité est vraie pour tout entier $n\ge1$.

> **Conclusion.** L'égalité est vraie pour tout $n\ge1$ : la réponse est « vrai ».`,
    r`**Étape 1 — Additionner les carrés.**
On calcule terme à terme : $1^2=1$, $2^2=4$, $3^2=9$, $4^2=16$ et $5^2=25$. Leur somme vaut $1+4+9+16+25=55$.
**Étape 2 — Retrouver le résultat par la formule.**
Pour $n=5$, la formule $\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6}$ donne $\frac{5\times6\times11}{6}=55$.
**Étape 3 — Choisir la proposition.**
La somme vaut $55$, ce qui correspond à la proposition B. Les autres valeurs sont des distracteurs obtenus en oubliant des termes ou en confondant avec d'autres sommes classiques.

> **Conclusion.** La bonne réponse est la proposition B : « $55$ ».`,
    r`**Étape 1 — Utiliser la formule de la somme des cubes.**
Pour tout entier $n\ge1$, $\sum_{k=1}^n k^3=\left(\frac{n(n+1)}{2}\right)^2$. Pour $n=6$, la somme des entiers vaut d'abord $\frac{6\times7}{2}=21$.
**Étape 2 — Élever au carré.**
On obtient $\sum_{k=1}^6 k^3=21^2=441$.
**Étape 3 — Vérifier directement.**
En détaillant : $1+8+27+64+125+216=441$, ce qui confirme le résultat.

> **Conclusion.** La somme vaut $\boxed{441}$.`,
    r`**Étape 1 — Reconnaître les formules classiques.**
La somme des $n$ premiers entiers vaut $\frac{n(n+1)}{2}$ : la proposition A est vraie. La somme des carrés vaut $\frac{n(n+1)(2n+1)}{6}$ : la proposition B est vraie.
**Étape 2 — Tester la somme des cubes.**
La somme des cubes vaut $\left(\frac{n(n+1)}{2}\right)^2$, et non puissance $3$ : pour $n=2$, $1^3+2^3=9$ tandis que $\left(\frac{2\times3}{2}\right)^3=27$. La proposition C est fausse.
**Étape 3 — Vérifier la somme des impairs.**
La somme des $n$ premiers nombres impairs vaut $n^2$, ce qui a été démontré par récurrence : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Initialiser la récurrence.**
Pour $n=1$, $\sum_{k=1}^1 k^3=1$ et $\left(\frac{1\times2}{2}\right)^2=1$. La propriété est vraie au rang $1$.
**Étape 2 — Démontrer l'hérédité.**
Supposons la formule vraie au rang $n\ge1$. Alors
$$\sum_{k=1}^{n+1} k^3=\frac{n^2(n+1)^2}{4}+(n+1)^3=(n+1)^2\left(\frac{n^2}{4}+n+1\right).$$
Or $\frac{n^2}{4}+n+1=\frac{n^2+4n+4}{4}=\frac{(n+2)^2}{4}$, donc la somme vaut $\frac{(n+1)^2(n+2)^2}{4}=\left(\frac{(n+1)(n+2)}{2}\right)^2$.
**Étape 3 — Conclure.**
La propriété est héréditaire et initialisée : elle est vraie pour tout $n\ge1$.

> **Conclusion.** La formule est vraie pour tout $n\ge1$ : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la somme des premiers impairs.**
La somme $\sum_{k=1}^{8} (2k-1)$ est la somme des $8$ premiers nombres impairs. D'après la formule démontrée par récurrence, elle vaut $n^2$ pour $n=8$.
**Étape 2 — Calculer.**
On obtient $8^2=64$.
**Étape 3 — Vérifier en détaillant.**
Les termes sont $1,3,5,7,9,11,13,15$ ; en regroupant $(1+15)+(3+13)+(5+11)+(7+9)=16\times4=64$.

> **Conclusion.** La somme vaut $\boxed{64}$.`,
    r`**Étape 1 — Mettre $n+1$ en facteur.**
On part de $\frac{n(n+1)}{2}+(n+1)=(n+1)\left(\frac{n}{2}+1\right)$.
**Étape 2 — Réduire le second facteur.**
Or $\frac{n}{2}+1=\frac{n+2}{2}$, donc l'expression vaut $\frac{(n+1)(n+2)}{2}$. On reconnaît la formule de la somme des entiers au rang $n+1$.
**Étape 3 — Choisir la proposition.**
La proposition A donne bien $\frac{(n+1)(n+2)}{2}$ ; la proposition B oublie le terme ajouté, la proposition C remplace $n+2$ par $n+3$ et la proposition D oublie la division par $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{(n+1)(n+2)}{2}$ ».`,
    r`**Étape 1 — Décomposer la somme.**
Par linéarité, $\sum_{k=1}^{10}(3k-1)=3\sum_{k=1}^{10}k-\sum_{k=1}^{10}1$.
**Étape 2 — Calculer chaque somme.**
On sait que $\sum_{k=1}^{10}k=\frac{10\times11}{2}=55$ et que la somme de $10$ termes égaux à $1$ vaut $10$. Ainsi la somme cherchée vaut $3\times55-10=165-10=155$.
**Étape 3 — Contrôler par la moyenne.**
Les termes forment la suite arithmétique de premier terme $2$ et de dernier terme $29$. La moyenne vaut $\frac{2+29}{2}=15{,}5$ et $10\times15{,}5=155$.

> **Conclusion.** La somme vaut $\boxed{155}$.`,
    r`**Étape 1 — Appliquer la formule des carrés.**
Pour $n=7$, $\sum_{k=1}^{7}k^2=\frac{7\times8\times15}{6}$.
**Étape 2 — Calculer.**
On a $\frac{7\times8\times15}{6}=7\times8\times\frac{15}{6}=56\times2{,}5=140$.
**Étape 3 — Vérifier et choisir.**
En détaillant : $1+4+9+16+25+36+49=140$. La proposition C correspond à $140$ ; $91$ est la somme des entiers de $1$ à $13$, $49$ est $7^2$ et $196$ est $14^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $140$ ».`,
    r`**Étape 1 — Séparer les deux sommes.**
On écrit $\sum_{k=1}^{12}(k^2+k)=\sum_{k=1}^{12}k^2+\sum_{k=1}^{12}k$.
**Étape 2 — Calculer la somme des carrés.**
$$\sum_{k=1}^{12}k^2=\frac{12\times13\times25}{6}=2\times13\times25=650.$$
**Étape 3 — Ajouter la somme des entiers.**
$$\sum_{k=1}^{12}k=\frac{12\times13}{2}=78.$$
Ainsi la somme demandée vaut $650+78=728$. Pour $n=1$, la même méthode donne $1+1=2$, ce qui est cohérent avec la formule générale.

> **Conclusion.** La somme vaut $\boxed{728}$.`,
    r`**Étape 1 — Mettre $(n+1)^2$ en facteur.**
On écrit $\frac{n^2(n+1)^2}{4}+(n+1)^3=(n+1)^2\left(\frac{n^2}{4}+(n+1)\right)$.
**Étape 2 — Réduire le second facteur.**
Le facteur entre parenthèses vaut $\frac{n^2}{4}+n+1$, ce qui correspond à la proposition B. On vérifie que $\frac{n^2}{4}+n+1=\frac{n^2+4n+4}{4}=\frac{(n+2)^2}{4}$, d'où $\frac{(n+1)^2(n+2)^2}{4}$.
**Étape 3 — Choisir la proposition.**
La proposition B est la seule correcte ; les autres oublient le terme $(n+1)$ ou se trompent dans la mise au même dénominateur.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{n^2}{4}+n+1$ ».`,
    r`**Étape 1 — Appliquer la formule des carrés.**
Pour $n=15$, $\sum_{k=1}^{15} k^2=\frac{15\times16\times31}{6}$.
**Étape 2 — Simplifier le calcul.**
Comme $15\times16=240$ et $\frac{240}{6}=40$, on obtient $40\times31=1240$.
**Étape 3 — Vérifier l'ordre de grandeur.**
La somme des carrés jusqu'à $15$ est voisine de $\frac{15\times15^2}{3}=1125$ ; la valeur $1240$ est cohérente. On peut aussi calculer directement : $15\times16\times31=7440$ et $\frac{7440}{6}=1240$.

> **Conclusion.** La somme vaut $\boxed{1240}$.`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
La proposition A est la formule de la somme des entiers : elle est vraie. Pour la proposition B, $\sum_{k=1}^n(4k-3)=4\frac{n(n+1)}{2}-3n=2n^2+2n-3n=2n^2-n=n(2n-1)$ : elle est vraie.
**Étape 2 — Tester la somme des puissances de deux.**
Pour la proposition C, $\sum_{k=1}^n 2^k=2+2^2+\cdots+2^n=2^{n+1}-2$. Pour $n=1$, on obtient $2$ alors que $2^{n+1}-1=3$ : la proposition C est fausse.
**Étape 3 — Vérifier l'égalité télescopique.**
Comme $\frac{1}{k(k+1)}=\frac{1}{k}-\frac{1}{k+1}$, la somme se téléscope :
$$\sum_{k=1}^n\left(\frac{1}{k}-\frac{1}{k+1}\right)=1-\frac{1}{n+1}.$$
La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $n=1$, la somme vaut $2^1=2$. Or la formule proposée donne $2^{1+1}-1=4-1=3$. Les deux valeurs diffèrent : l'égalité est donc fausse dès $n=1$.
**Étape 2 — Donner la formule correcte.**
La somme des $n$ premiers termes d'une suite géométrique de premier terme $2$ et de raison $2$ vaut
$$\sum_{k=1}^n 2^k=2\times\frac{2^n-1}{2-1}=2^{n+1}-2.$$
**Étape 3 — Expliquer l'erreur.**
La formule $2^{n+1}-1$ correspond à la somme $2^0+2^1+\cdots+2^n$, qui commence à $k=0$ et non à $k=1$, d'où le terme $2^0=1$ en plus.

> **Conclusion.** L'égalité proposée est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire la condition en équation.**
On sait que $\sum_{k=1}^n k=\frac{n(n+1)}{2}$. La condition $\sum_{k=1}^n k=120$ équivaut donc à $\frac{n(n+1)}{2}=120$, soit $n(n+1)=240$ et $n^2+n-240=0$.
**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant vaut $\Delta=1^2-4\times1\times(-240)=1+960=961=31^2$. Les solutions sont $n=\frac{-1-31}{2}=-16$ et $n=\frac{-1+31}{2}=15$.
**Étape 3 — Retenir la solution entière positive.**
Comme $n\ge1$, on retient $n=15$. Vérification : $\frac{15\times16}{2}=120$.

> **Conclusion.** L'entier cherché est $\boxed{15}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La proposition A est la formule de la somme des cubes : elle est vraie. La proposition D est la formule de la somme des entiers : elle est vraie.
**Étape 2 — Démontrer la formule des carrés impairs.**
On développe $(2k-1)^2=4k^2-4k+1$, puis on somme :
$$\sum_{k=1}^n(2k-1)^2=4\frac{n(n+1)(2n+1)}{6}-4\frac{n(n+1)}{2}+n=\frac{n(4n^2-1)}{3}.$$
La proposition B est donc vraie.
**Étape 3 — Réfuter la proposition C.**
Pour $n=2$, $\sum_{k=1}^2 k^2=1+4=5$, tandis que $\frac{2\times3\times4}{6}=4$. La proposition C est fausse : la bonne formule est $\frac{n(n+1)(2n+1)}{6}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Démontrer la formule par récurrence.**
Montrons que pour tout $n\ge1$, $S_n=\sum_{k=1}^n k\,2^k=(n-1)2^{n+1}+2$. Pour $n=1$, $S_1=2$ et $(1-1)2^2+2=2$ : l'initialisation est vraie. Si la formule vaut au rang $n$, alors
$$S_{n+1}=(n-1)2^{n+1}+2+(n+1)2^{n+1}=2n\,2^{n+1}+2=n\,2^{n+2}+2,$$
ce qui est bien la formule au rang $n+1$.
**Étape 2 — Appliquer à $n=10$.**
On obtient $S_{10}=9\times2^{11}+2=9\times2048+2=18432+2=18434$.

> **Conclusion.** La somme vaut $\boxed{18434}$.`,
    r`**Étape 1 — Séparer la somme en deux.**
On écrit $\sum_{k=1}^n (k+1)2^k=\sum_{k=1}^n k\,2^k+\sum_{k=1}^n 2^k$.
**Étape 2 — Utiliser les formules connues.**
La première somme vaut $(n-1)2^{n+1}+2$ et la seconde $2^{n+1}-2$. En additionnant :
$$\sum_{k=1}^n (k+1)2^k=(n-1)2^{n+1}+2+2^{n+1}-2=n\,2^{n+1}.$$
On peut aussi le vérifier directement par récurrence : pour $n=1$, $2\times2=4=1\times2^2$ ; si $T_n=n\,2^{n+1}$, alors $T_{n+1}=n\,2^{n+1}+(n+2)2^{n+1}=(2n+2)2^{n+1}=(n+1)2^{n+2}$.
**Étape 3 — Choisir la proposition.**
La proposition A correspond à $n\,2^{n+1}$.

> **Conclusion.** La bonne réponse est la proposition A : « $n\,2^{n+1}$ ».`,
  ],
  "tle-recurrence-divisibilite-s3": [
    r`**Étape 1 — Démontrer la formule par télescopage.**
Pour $q\neq1$, on multiplie la somme par $(1-q)$ :
$$(1-q)\sum_{k=0}^{n} q^k=\sum_{k=0}^{n} q^k-\sum_{k=0}^{n} q^{k+1}=1-q^{n+1},$$
car les termes $q,q^2,\ldots,q^n$ se compensent deux à deux.
**Étape 2 — Diviser par $1-q$.**
Comme $1-q\neq0$, on obtient $\sum_{k=0}^{n} q^k=\frac{1-q^{n+1}}{1-q}$. La proposition B omet le dernier terme, la proposition C change le signe du dénominateur et la proposition D oublie le $1$ : toutes trois sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1-q^{n+1}}{1-q}$ ».`,
    r`**Étape 1 — Appliquer la formule géométrique.**
La somme $\sum_{k=0}^{5} 2^k$ est une somme géométrique de raison $2$ et de premier terme $1$ :
$$\sum_{k=0}^{5} 2^k=\frac{1-2^{6}}{1-2}=\frac{1-64}{-1}=63.$$
**Étape 2 — Vérifier en détaillant.**
On a $1+2+4+8+16+32=3+4+8+16+32=63$. Le résultat est cohérent. On peut aussi noter que $2^{6}-1=64-1=63$, ce qui redonne la même valeur par une autre écriture.

> **Conclusion.** La somme vaut $\boxed{63}$.`,
    r`**Étape 1 — Démontrer l'identité par télescopage.**
Pour $q\neq1$, on écrit $(1-q)\sum_{k=0}^{n}q^k=\sum_{k=0}^{n}q^k-\sum_{k=0}^{n}q^{k+1}$. Les termes se compensent et il reste $1-q^{n+1}$.
**Étape 2 — Conclure la formule.**
En divisant par $1-q$, qui est non nul, on obtient $\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}$.
**Étape 3 — Vérifier sur un exemple.**
Pour $q=2$ et $n=2$, la formule donne $\frac{1-8}{-1}=7$ et la somme vaut $1+2+4=7$. La formule est donc vraie pour tout $q\neq1$ et tout $n\in\mathbb{N}$.

> **Conclusion.** La formule est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
La somme $\sum_{k=1}^{4}\frac{1}{2^k}$ vaut $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}$. C'est la somme de $4$ termes d'une suite géométrique de raison $\frac{1}{2}$ et de premier terme $\frac{1}{2}$.
**Étape 2 — Appliquer la formule.**
$$\sum_{k=1}^{4}\frac{1}{2^k}=\frac{1}{2}\times\frac{1-\left(\frac{1}{2}\right)^4}{1-\frac{1}{2}}=1-\frac{1}{16}=\frac{15}{16}.$$
**Étape 3 — Donner la valeur décimale.**
On a $\frac{15}{16}=0{,}9375$.

> **Conclusion.** La somme vaut $\boxed{\frac{15}{16}}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $q=3$ et $n=3$, la somme vaut $3^0+3^1+3^2+3^3=1+3+9+27$.
**Étape 2 — Additionner.**
On obtient $1+3=4$, $4+9=13$ et $13+27=40$.
**Étape 3 — Contrôler par la formule.**
La formule donne $\frac{1-3^{4}}{1-3}=\frac{1-81}{-2}=\frac{-80}{-2}=40$. La proposition D correspond à ce résultat. On peut aussi vérifier pour $n=2$ : $1+3+9=13=\frac{1-27}{-2}$.

> **Conclusion.** La bonne réponse est la proposition D : « $40$ ».`,
    r`**Étape 1 — Décomposer le terme général.**
Pour $k\ge1$, on a $\frac{1}{k(k+1)}=\frac{1}{k}-\frac{1}{k+1}$ : en effet $\frac{1}{k}-\frac{1}{k+1}=\frac{(k+1)-k}{k(k+1)}$.
**Étape 2 — Télescoper la somme.**
$$\sum_{k=1}^{9}\frac{1}{k(k+1)}=\sum_{k=1}^{9}\left(\frac{1}{k}-\frac{1}{k+1}\right)=1-\frac{1}{10}.$$
Les termes $\frac{1}{2},\ldots,\frac{1}{9}$ s'annulent deux à deux.
**Étape 3 — Calculer.**
On obtient $1-\frac{1}{10}=\frac{9}{10}=0{,}9$.

> **Conclusion.** La somme vaut $\boxed{0{,}9}$.`,
    r`**Étape 1 — Tester $q=1$.**
Lorsque $q=1$, chaque terme $q^k$ vaut $1$, donc $\sum_{k=0}^{n}q^k=n+1$. Or l'expression $\frac{1-q^{n+1}}{1-q}$ a un dénominateur nul : elle n'est pas définie.
**Étape 2 — Identifier la formule valable pour $q=1$.**
Pour $q=1$, la somme vaut simplement $n+1$, et non une fraction. La formule $\frac{1-q^{n+1}}{1-q}$ exige donc bien $q\neq1$.
**Étape 3 — Conclure.**
L'affirmation est fausse : la condition $q\neq1$ est indispensable.

> **Conclusion.** La formule n'est pas valable pour $q=1$ : la réponse est « faux ».`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=0}^{4}(3\cdot2^k-1)=3\sum_{k=0}^{4}2^k-\sum_{k=0}^{4}1$.
**Étape 2 — Calculer la somme géométrique.**
$$\sum_{k=0}^{4}2^k=\frac{1-2^5}{1-2}=31.$$
Il y a $5$ termes égaux à $1$, donc la somme cherchée vaut $3\times31-5=93-5=88$.
**Étape 3 — Vérifier en détaillant.**
Les termes sont $3-1=2$, $6-1=5$, $12-1=11$, $24-1=23$ et $48-1=47$ ; leur somme vaut $2+5+11+23+47=88$.

> **Conclusion.** La somme vaut $\boxed{88}$.`,
    r`**Étape 1 — Appliquer la formule géométrique.**
Pour $q=\frac{1}{3}$ et $n=2$, on a
$$\sum_{k=0}^{2}\left(\frac{1}{3}\right)^k=\frac{1-\left(\frac{1}{3}\right)^3}{1-\frac{1}{3}}=\frac{1-\frac{1}{27}}{\frac{2}{3}}.$$
**Étape 2 — Simplifier.**
Le quotient vaut $\frac{26}{27}\times\frac{3}{2}=\frac{78}{54}=\frac{13}{9}$.
**Étape 3 — Vérifier directement.**
En détaillant : $1+\frac{1}{3}+\frac{1}{9}=\frac{9}{9}+\frac{3}{9}+\frac{1}{9}=\frac{13}{9}$. La proposition B correspond à ce résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{13}{9}$ ».`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $n$ pair, les $n+1$ termes se regroupent en paires $(-1)^{2j}+(-1)^{2j+1}=1-1=0$, sauf le dernier terme $(-1)^n=1$. Ainsi $\sum_{k=0}^{10}(-1)^k=1$ (proposition A vraie) et non $-1$ (proposition C fausse).
**Étape 2 — Traiter le cas $n$ impair.**
Pour $n=7$, il y a $8$ termes, soit $4$ paires nulles : la somme vaut $0$ (proposition B vraie).
**Étape 3 — Généraliser.**
Pour tout $n\in\mathbb{N}$, la somme vaut $1$ si $n$ est pair et $0$ si $n$ est impair : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire la somme et observer le télescopage.**
$$\sum_{k=1}^{n}\left(\frac{1}{k}-\frac{1}{k+1}\right)=\left(1-\frac{1}{2}\right)+\left(\frac{1}{2}-\frac{1}{3}\right)+\cdots+\left(\frac{1}{n}-\frac{1}{n+1}\right).$$
Les termes $\frac{1}{2},\frac{1}{3},\ldots,\frac{1}{n}$ apparaissent une fois avec le signe plus et une fois avec le signe moins : ils s'annulent.
**Étape 2 — Identifier les termes restants.**
Il reste le premier terme $1$ et le dernier terme $-\frac{1}{n+1}$, donc la somme vaut $1-\frac{1}{n+1}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1-\dfrac{1}{n+1}$ ».`,
    r`**Étape 1 — Écrire les premiers termes.**
La somme commence par $(\sqrt{2}-1)+(\sqrt{3}-\sqrt{2})+(\sqrt{4}-\sqrt{3})+\cdots$.
**Étape 2 — Télescoper.**
Chaque terme $\sqrt{k+1}$ se simplifie avec le terme $-\sqrt{k+1}$ du rang suivant. Il reste le premier terme négatif $-1$ et le dernier terme positif $\sqrt{n+1}$ :
$$\sum_{k=1}^{n}\left(\sqrt{k+1}-\sqrt{k}\right)=\sqrt{n+1}-1.$$
**Étape 3 — Appliquer à $n=15$.**
On obtient $\sqrt{16}-1=4-1=3$.

> **Conclusion.** La somme vaut $\boxed{3}$.`,
    r`**Étape 1 — Séparer la somme.**
Par linéarité, $\sum_{k=0}^{n}(3\cdot2^k-1)=3\sum_{k=0}^{n}2^k-\sum_{k=0}^{n}1$.
**Étape 2 — Calculer chaque somme.**
La somme géométrique vaut $\sum_{k=0}^{n}2^k=\frac{1-2^{n+1}}{1-2}=2^{n+1}-1$ et il y a $n+1$ termes égaux à $1$. Ainsi la somme cherchée vaut $3(2^{n+1}-1)-(n+1)=3\cdot2^{n+1}-n-4$.
**Étape 3 — Choisir la proposition.**
La proposition C correspond à cette expression.

> **Conclusion.** La bonne réponse est la proposition C : « $3\cdot2^{n+1}-n-4$ ».`,
    r`**Étape 1 — Télescoper la première somme.**
Comme $\frac{1}{k(k+1)}=\frac{1}{k}-\frac{1}{k+1}$, on a $\sum_{k=1}^{n}\frac{1}{k(k+1)}=1-\frac{1}{n+1}$. La proposition A est vraie.
**Étape 2 — Mettre au même dénominateur.**
Or $1-\frac{1}{n+1}=\frac{n+1-1}{n+1}=\frac{n}{n+1}$ : la proposition B est vraie. La proposition C est fausse, car la somme vaut $1-\frac{1}{n+1}$ et non $\frac{1}{n+1}$.
**Étape 3 — Vérifier la somme de racines.**
Le même télescopage donne $\sum_{k=1}^{n}(\sqrt{k+1}-\sqrt{k})=\sqrt{n+1}-1$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Appliquer la formule géométrique.**
Pour $q=-2$ et $n=8$, la somme vaut
$$\sum_{k=0}^{8}(-2)^k=\frac{1-(-2)^{9}}{1-(-2)}.$$
**Étape 2 — Calculer.**
Comme $(-2)^9=-512$, on obtient $\frac{1+512}{3}=\frac{513}{3}=171$.
**Étape 3 — Contrôler les premiers termes.**
$1-2+4-8+16-32+64-128+256=(1-2)+(4-8)+(16-32)+(64-128)+256=-1-4-16-64+256=171$. La formule générale pour $q=-2$ s'écrit $\frac{1-(-2)^{n+1}}{3}$ ; pour $n=8$, elle redonne bien $171$.

> **Conclusion.** La somme vaut $\boxed{171}$.`,
    r`**Étape 1 — Décomposer le terme général.**
Pour $k\ge1$, $\frac{1}{k(k+1)}=\frac{1}{k}-\frac{1}{k+1}$. La somme devient $\sum_{k=1}^{n}\left(\frac{1}{k}-\frac{1}{k+1}\right)$.
**Étape 2 — Télescoper.**
Les termes intermédiaires s'annulent : il reste $1-\frac{1}{n+1}$.
**Étape 3 — Mettre au même dénominateur.**
$$1-\frac{1}{n+1}=\frac{n+1}{n+1}-\frac{1}{n+1}=\frac{n}{n+1}.$$
L'égalité annoncée est donc vraie pour tout $n\ge1$. On peut vérifier pour $n=2$ : $\frac{1}{2}+\frac{1}{6}=\frac{2}{3}=\frac{2}{2+1}$.

> **Conclusion.** L'égalité est vraie pour tout $n\ge1$ : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un télescopage.**
On remarque que $\frac{1}{k^2}-\frac{1}{(k+1)^2}=\frac{(k+1)^2-k^2}{k^2(k+1)^2}=\frac{2k+1}{k^2(k+1)^2}$.
**Étape 2 — Télescoper.**
Ainsi $\sum_{k=1}^{4}\frac{2k+1}{k^2(k+1)^2}=\sum_{k=1}^{4}\left(\frac{1}{k^2}-\frac{1}{(k+1)^2}\right)=1-\frac{1}{25}$.
**Étape 3 — Calculer.**
On obtient $1-\frac{1}{25}=\frac{24}{25}=0{,}96$.

> **Conclusion.** La somme vaut $\boxed{\frac{24}{25}}$.`,
    r`**Étape 1 — Réindexer la somme.**
On pose $j=k-1$. Lorsque $k$ varie de $1$ à $n$, $j$ varie de $0$ à $n-1$, donc $\sum_{k=1}^{n}2^{k-1}=\sum_{j=0}^{n-1}2^j$.
**Étape 2 — Appliquer la formule géométrique.**
$$\sum_{j=0}^{n-1}2^j=\frac{1-2^{n}}{1-2}=2^{n}-1.$$
**Étape 3 — Vérifier et choisir.**
Pour $n=1$, la somme vaut $2^0=1$ et $2^1-1=1$ ; pour $n=3$, $1+2+4=7=2^3-1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2^{n}-1$ ».`,
    r`**Étape 1 — Séparer les deux sommes géométriques.**
Par linéarité, $\sum_{k=0}^{9}(3^k-2^k)=\sum_{k=0}^{9}3^k-\sum_{k=0}^{9}2^k$.
**Étape 2 — Calculer chaque somme.**
$$\sum_{k=0}^{9}3^k=\frac{1-3^{10}}{1-3}=\frac{1-59049}{-2}=29524,\qquad \sum_{k=0}^{9}2^k=2^{10}-1=1023.$$
**Étape 3 — Soustraire.**
On obtient $29524-1023=28501$. On peut contrôler l'ordre de grandeur : la somme des puissances de $3$ domine largement celle des puissances de $2$, et la différence reste un entier positif cohérent avec les premiers termes ($1-1=0$, puis $3-2=1$, etc.).

> **Conclusion.** La somme vaut $\boxed{28501}$.`,
    r`**Étape 1 — Décomposer chaque terme.**
On remarque que $\frac{k}{(k+1)!}=\frac{(k+1)-1}{(k+1)!}=\frac{1}{k!}-\frac{1}{(k+1)!}$.
**Étape 2 — Télescoper.**
La somme devient
$$\sum_{k=1}^{n}\left(\frac{1}{k!}-\frac{1}{(k+1)!}\right)=1-\frac{1}{(n+1)!},$$
car les termes $\frac{1}{2!},\ldots,\frac{1}{n!}$ s'annulent deux à deux.
**Étape 3 — Vérifier et choisir.**
Pour $n=1$, $\frac{1}{2!}=\frac{1}{2}$ et $1-\frac{1}{2!}=\frac{1}{2}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1-\dfrac{1}{(n+1)!}$ ».`,
  ],
  "tle-recurrence-methodes-s0": [
    r`**Étape 1 — Rappeler le principe de récurrence.**
Soit $P(n)$ une propriété portant sur un entier $n\ge n_0$. Si $P(n_0)$ est vraie et si, pour tout entier $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout entier $n\ge n_0$.
**Étape 2 — Analyser chaque proposition.**
La proposition A oublie l'hérédité : une propriété peut être vraie à un rang sans être vraie ensuite. La proposition B oublie l'initialisation : l'hérédité seule ne démarre rien. La proposition D décrit une simple conjecture, qui ne constitue pas une démonstration. Seule la proposition C réunit les deux conditions exigées par le principe.
**Étape 3 — Rédiger la conclusion.**
Le principe comporte deux obligations : l'initialisation, qui démarre la chaîne, et l'hérédité, qui la propage de rang en rang.

> **Conclusion.** La bonne réponse est la proposition C : « vérifier $P(n_0)$ et démontrer que, pour tout $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie ».`,
    r`**Étape 1 — Se souvenir du vocabulaire.**
Une démonstration par récurrence comporte deux temps. Le premier consiste à vérifier que la propriété est vraie au rang de départ $n_0$ : c'est l'initialisation.
**Étape 2 — Nommer le second temps.**
Le second consiste à supposer $P(n)$ vraie pour un entier $n\ge n_0$ quelconque et à démontrer que $P(n+1)$ est alors vraie : c'est l'hérédité. Le mot attendu pour la vérification initiale est donc « initialisation ».
**Étape 3 — Vérifier l'orthographe.**
Le terme vient du verbe initialiser, avec un seul $n$ après le $i$ et un accent circonflexe sur le $e$ de la terminaison. Dans la rédaction, on écrira par exemple : « Initialisation : pour $n=n_0$, on a... ».

> **Conclusion.** La vérification de la propriété au rang initial s'appelle l'« initialisation ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=3$, $n^2=9$ et $2^n=8$, donc $P(3)$ est bien fausse. Pour $n=4$, $4^2=16$ et $2^4=16$ : $P(4)$ est vraie. Pour $n=5$, $25\le32$ : $P(5)$ est vraie.
**Étape 2 — Démontrer l'hérédité à partir du rang $4$.**
Supposons $P(n)$ vraie pour un entier $n\ge4$, c'est-à-dire $n^2\le2^n$. Alors $(n+1)^2=n^2+2n+1$. Or, pour $n\ge4$, on a $2n+1\le n^2$ (car $n^2-2n-1=(n-1)^2-2>0$), donc $(n+1)^2\le2n^2\le2\cdot2^n=2^{n+1}$. L'hérédité est établie pour tout $n\ge4$.
**Étape 3 — Conclure.**
Par le principe de récurrence, $P(n)$ est vraie pour tout entier $n\ge4$. Comme $P(3)$ est fausse, le plus petit rang initial possible est $n_0=4$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{4}$.`,
    r`**Étape 1 — Identifier les deux étapes vérifiées.**
L'initialisation est faite au rang $n=1$ : $u_1=1$ et $2^1-1=1$. L'hérédité est démontrée pour tout entier $n\ge1$ : si $u_n=2^n-1$, alors $u_{n+1}=2u_n+1=2(2^n-1)+1=2^{n+1}-1$.
**Étape 2 — Appliquer le principe de récurrence.**
Les deux conditions sont réunies avec $n_0=1$. On peut donc conclure que la propriété $P(n)$ : « $u_n=2^n-1$ » est vraie pour tout entier $n\ge1$. La proposition A est exacte.
**Étape 3 — Écarter les autres propositions.**
La suite n'est pas définie au rang $0$ : la proposition B n'a pas de sens ici. La proposition C oublie l'hérédité, qui étend la propriété à tous les rangs. La proposition D ajoute une vérification inutile : $u_2$ se déduit de $u_1$ par l'hérédité, $u_2=2\cdot1+1=3=2^2-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=2^n-1$ pour tout entier $n\ge1$ ».`,
    r`**Étape 1 — Tester les premiers entiers.**
Pour $n=1$ : $1!=1$ et $2^1=2$, donc $1!>2^1$ est faux. Pour $n=2$ : $2!=2<4=2^2$. Pour $n=3$ : $3!=6<8=2^3$. Pour $n=4$ : $4!=24>16=2^4$ : la propriété est vraie au rang $4$.
**Étape 2 — Démontrer l'hérédité à partir du rang $4$.**
Supposons que $n!>2^n$ pour un entier $n\ge4$. Alors $(n+1)!=(n+1)\cdot n!>(n+1)\cdot2^n$. Comme $n+1\ge5>2$, on obtient $(n+1)!>2\cdot2^n=2^{n+1}$. L'hérédité est donc vraie pour tout $n\ge4$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $4$ et héréditaire à partir de ce rang : elle est vraie pour tout $n\ge4$. Les rangs $1$, $2$ et $3$ ne conviennent pas.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{4}$.`,
    r`**Étape 1 — Comprendre ce qu'exige l'hérédité.**
L'hérédité consiste à démontrer l'implication : « pour tout entier $n\ge n_0$, si $P(n)$ est vraie, alors $P(n+1)$ est vraie ». Le quantificateur « pour tout $n\ge n_0$ » est essentiel : l'implication doit être établie pour chaque rang, sans exception.
**Étape 2 — Donner un contre-exemple à l'affirmation.**
Vérifier l'implication pour un seul entier ne permet pas de propager la propriété jusqu'à l'infini. Par exemple, la propriété $P(n)$ : « $n\le5$ » satisfait l'implication au rang $n=1$ (si $1\le5$, alors $2\le5$), mais elle devient fausse au rang $6$. Vérifier un seul rang ne prouve donc pas l'hérédité.
**Étape 3 — Conclure.**
L'affirmation est fausse : l'hérédité doit être démontrée pour tout entier $n\ge n_0$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Schématiser la chaîne d'inégalités.**
On suppose $2^n\ge n^2$ pour un entier $n\ge4$. En multipliant par $2$ (opération licite car $2>0$), on obtient $2^{n+1}=2\cdot2^n\ge2n^2$. Pour atteindre l'objectif $2^{n+1}\ge(n+1)^2$, il suffit donc de démontrer l'inégalité intermédiaire $2n^2\ge(n+1)^2$.
**Étape 2 — Justifier cette inégalité.**
On a $2n^2-(n+1)^2=2n^2-n^2-2n-1=n^2-2n-1=(n-1)^2-2$. Pour $n\ge4$, $(n-1)^2\ge9$, donc $(n-1)^2-2\ge7>0$. Ainsi $2n^2\ge(n+1)^2$ pour tout $n\ge4$, ce qui achève l'hérédité. C'est exactement la proposition B.
**Étape 3 — Écarter les autres inégalités.**
La proposition A, $2n^2\ge n^2+1$, ne fait pas apparaître $(n+1)^2$ et ne permet pas de conclure. La proposition C, $2n^2\ge n+1$, est vraie mais trop faible. La proposition D, $2n^2\ge2(n+1)^2$, est fausse dès $n=4$ car $32<50$.

> **Conclusion.** La bonne réponse est la proposition B : « $2n^2\ge(n+1)^2$ ».`,
    r`**Étape 1 — Analyser l'énoncé du principe.**
La proposition A est exactement le principe de récurrence : initialisation en $n_0$ et hérédité pour tout $n\ge n_0$. La proposition B est vraie car le rang initial peut être choisi librement : avec $n_0=2$, on conclut pour tout $n\ge2$ si les deux conditions sont vérifiées.
**Étape 2 — Réfuter la proposition C.**
L'hérédité ne dit rien sur le rang initial. Considérons $P(n)$ : « $n\ge3$ » et $n_0=1$. L'hérédité est vraie pour tout $n\ge1$ (si $n\ge3$, alors $n+1\ge3$), mais $P(1)$ est fausse. Donc l'hérédité seule n'entraîne pas $P(n_0)$ : la proposition C est fausse.
**Étape 3 — Valider la proposition D.**
Le principe permet de conclure uniquement pour les entiers $n\ge n_0$. Pour les entiers inférieurs à $n_0$, aucune information n'est fournie : une vérification supplémentaire est nécessaire si on s'y intéresse. La proposition D est donc vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Expliquer la propriété du plus petit élément.**
Toute partie non vide de $\mathbb{N}$ possède un plus petit élément. C'est cette propriété fondamentale de $\mathbb{N}$ qui fonde le principe de récurrence et permet le raisonnement par l'absurde sur un ensemble de rangs.
**Étape 2 — Analyser les propositions.**
La proposition C est vraie : $E$ est une partie non vide de $\mathbb{N}$ (ou d'une partie de $\mathbb{N}$ bornée inférieurement), donc elle admet un plus petit élément. La proposition A est fausse : $E$ peut être infini et sans plus grand élément, par exemple $E=\mathbb{N}$. La proposition B est fausse : $E$ peut être réduit à un seul élément.
**Étape 3 — Examiner la proposition D.**
Rien ne dit que $n_0$ appartient à $E$ : la propriété $P(n_0)$ pourrait être vraie tandis que $P(n_0+3)$ serait fausse. Par exemple, pour $n_0=1$ et $E=\{5\}$, $P(1)$ est vraie mais $1\notin E$. La proposition D est donc fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $E$ possède un plus petit élément ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On part de $u_0=1$. Pour $n=0$ : $u_1=u_0+2\times0+1=1+1=2$. Pour $n=1$ : $u_2=u_1+2\times1+1=2+3=5$. Pour $n=2$ : $u_3=u_2+2\times2+1=5+5=10$.
**Étape 2 — Calculer le terme demandé.**
Pour $n=3$ : $u_4=u_3+2\times3+1=10+7=17$.
**Étape 3 — Conjecturer une formule générale.**
On observe $u_0=1=0^2+1$, $u_1=2=1^2+1$, $u_2=5=2^2+1$, $u_3=10=3^2+1$, $u_4=17=4^2+1$. On conjecture $u_n=n^2+1$, formule que l'on pourrait démontrer par récurrence : si $u_n=n^2+1$, alors $u_{n+1}=n^2+1+2n+1=(n+1)^2+1$.

> **Conclusion.** On obtient $u_4=\boxed{17}$.`,
    r`**Étape 1 — Repérer le décalage entre les rangs.**
L'initialisation est faite au rang $2$ et l'hérédité ne fonctionne que pour $n\ge5$. La chaîne de progrès part donc du rang $5$ : $P(5)$ vraie entraîne $P(6)$ vraie, puis $P(7)$ vraie, et ainsi de suite. Rien ne relie $P(2)$ à $P(3)$, ni $P(3)$ à $P(4)$, ni $P(4)$ à $P(5)$.
**Étape 2 — Construire un contre-exemple.**
Définissons $P(n)$ par : « $n=2$ ou $n\ge5$ ». Alors $P(2)$ est vraie, et pour tout $n\ge5$, $P(n)$ vraie entraîne $P(n+1)$ vraie car $n+1\ge6\ge5$. Pourtant $P(3)$ et $P(4)$ sont fausses.
**Étape 3 — Conclure.**
Pour conclure que $P(n)$ est vraie pour tout $n\ge2$, il faudrait aussi vérifier $P(3)$, $P(4)$ et $P(5)$, ou prouver l'hérédité pour tout $n\ge2$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire l'hypothèse de récurrence.**
Au rang $n\ge1$, on suppose que la somme des $n$ premiers nombres impairs vaut $n^2$ :
$$1+3+5+\cdots+(2n-1)=n^2.$$
**Étape 2 — Ajouter le terme suivant.**
Le terme qui suit $2n-1$ est $2(n+1)-1=2n+1$. Donc la somme jusqu'au rang $n+1$ vaut $n^2+(2n+1)$. On reconnaît une identité remarquable :
$$n^2+2n+1=(n+1)^2.$$
**Étape 3 — Conclure l'hérédité et choisir.**
On obtient bien la formule au rang $n+1$, ce qui correspond à la proposition C. Les propositions A, B et D sont fausses car elles oublient un terme du développement.

> **Conclusion.** La bonne réponse est la proposition C : « $n^2+2n+1=(n+1)^2$ ».`,
    r`**Étape 1 — Suivre le raisonnement de l'élève.**
L'initialisation $2^0=1>0$ est correcte : $P(0)$ est vraie. Pour l'hérédité, il suppose $2^n>n$ et obtient $2^{n+1}>2n$. Il utilise ensuite $2n\ge n+1$, inégalité équivalente à $n\ge1$.
**Étape 2 — Localiser la faille.**
Le passage de $P(n)$ à $P(n+1)$ n'est donc justifié que pour $n\ge1$. Or, pour appliquer le principe à partir du rang $0$, il faut démontrer l'implication pour tout $n\ge0$, y compris $n=0$. Pour $n=0$, l'inégalité $2\times0\ge0+1$ est fausse : l'argument ne couvre pas le passage du rang $0$ au rang $1$.
**Étape 3 — Corriger la rédaction.**
La propriété $P(1)$ : $2>1$ est vraie ; on peut donc simplement initialiser au rang $1$, puis démontrer l'hérédité pour tout $n\ge1$. L'initialisation en $0$ était inutile, et l'hérédité ne lui correspondait pas. Les propositions A, B et C sont donc inexactes.

> **Conclusion.** La bonne réponse est la proposition D : « L'hérédité n'est établie que pour $n\ge1$ et ne couvre pas le passage du rang $0$ au rang $1$ ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=0$ : $2^0=1\ge0+1=1$ : $P(0)$ est vraie. Pour $n=1$ : $2\ge2$ : vraie. Pour $n=2$ : $4\ge5$ est faux. Pour $n=3$ : $8\ge10$ est faux. Pour $n=4$ : $16\ge17$ est faux. Pour $n=5$ : $32\ge26$ : $P(5)$ est vraie.
**Étape 2 — Démontrer l'hérédité à partir du rang $5$.**
Supposons $P(n)$ vraie pour $n\ge5$, soit $2^n\ge n^2+1$. Alors $2^{n+1}\ge2n^2+2$. Or
$$2n^2+2-\bigl((n+1)^2+1\bigr)=2n^2+2-n^2-2n-2=n^2-2n=n(n-2)\ge0$$
pour $n\ge5$. Donc $2^{n+1}\ge(n+1)^2+1$ : l'hérédité est vraie pour tout $n\ge5$.
**Étape 3 — Conclure.**
La propriété est vraie à partir du rang $5$ et héréditaire à partir de ce rang. Comme elle est fausse aux rangs $2$, $3$ et $4$, le plus petit rang initial est $5$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{5}$.`,
    r`**Étape 1 — Utiliser l'hérédité à partir du rang $5$.**
On sait que $P(5)$ est vraie. L'hérédité au rang $n=5$ donne : $P(5)$ vraie entraîne $P(6)$ vraie. La proposition A est donc vraie.
**Étape 2 — Enchaîner les rangs.**
De proche en proche, $P(6)$ entraîne $P(7)$, puis $P(7)$ entraîne $P(8)$, et ainsi de suite. Par le principe de récurrence, $P(n)$ est vraie pour tout entier $n\ge5$. La proposition B est vraie.
**Étape 3 — Examiner les rangs inférieurs.**
L'énoncé ne fournit aucune information sur $P(4)$ ni sur les rangs $0,1,2,3,4$. Par exemple, la propriété $P(n)$ : « $n\ge5$ » satisfait les hypothèses mais $P(4)$ est fausse. La proposition C est donc fausse, et la proposition D, qui affirme $P(n)$ pour tout $n\ge0$, est également fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Caractériser le plus petit élément $m$ de $E$.**
Par définition, $m\in E$, donc $P(m)$ est fausse. Comme $P(1)$ est vraie, $1\notin E$ et donc $m\neq1$. Or $m$ est un entier supérieur ou égal à $1$, d'où $m>1$.
**Étape 2 — Utiliser la minimalité de $m$.**
Puisque $m>1$, l'entier $m-1$ est supérieur ou égal à $1$. De plus $m-1<m$. Si $P(m-1)$ était fausse, alors $m-1$ appartiendrait à $E$ et serait un élément de $E$ strictement plus petit que $m$, ce qui contredit la définition de $m$ comme plus petit élément de $E$. Donc $P(m-1)$ est vraie.
**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse puisque $P(1)$ est vraie et $m>1$. La proposition C est fausse car on vient de démontrer que $P(m-1)$ est vraie. Rien n'oblige $m$ à être pair : dans le raisonnement par récurrence, $m$ est un entier quelconque dont on utilise uniquement la minimalité.

> **Conclusion.** La bonne réponse est la proposition B : « $m>1$ et $P(m-1)$ est vraie ».`,
    r`**Étape 1 — Résoudre l'inéquation aux petits rangs.**
Pour $n=0$ : $2^0=1$ et $0^2=0$, donc $2^n<n^2$ est faux. Pour $n=1$ : $2<1$ est faux. Pour $n=2$ : $4<4$ est faux. Pour $n=3$ : $8<9$ est vrai. Pour $n=4$ : $16<16$ est faux.
**Étape 2 — Montrer qu'il n'y a pas d'autre solution.**
Pour $n\ge5$, on a $2^n>n^2$. En effet, au rang $5$ : $32>25$. Si $2^n>n^2$ avec $n\ge5$, alors $2^{n+1}=2\cdot2^n>2n^2$, et $2n^2-(n+1)^2=n^2-2n-1>0$ pour $n\ge5$, donc $2^{n+1}>(n+1)^2$. Par récurrence, l'inégalité stricte $2^n>n^2$ est vraie pour tout $n\ge5$.
**Étape 3 — Conclure l'unicité.**
Les seuls entiers $n\ge0$ à tester sont donc $0,1,2,3,4$, et parmi eux seul $n=3$ vérifie $2^n<n^2$.

> **Conclusion.** L'unique entier solution est $n=\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : si $P(n_0)$ est vraie et si l'hérédité fonctionne pour tout $n\ge n_1$ avec $n_1>n_0$, on vérifie les rangs intermédiaires $n_0,n_0+1,\ldots,n_1-1$, puis la chaîne part du rang $n_1$ et couvre tous les rangs suivants. La proposition B est le principe de récurrence appliqué avec $n_0=0$ : elle est vraie.
**Étape 2 — Réfuter la proposition C.**
Le principe de récurrence ne s'applique qu'aux entiers : il permet de propager une propriété de $n$ à $n+1$, mais pas de $x$ à un réel quelconque. On ne peut pas conclure pour tout réel $x\ge0$ à partir du seul cas $x=0$ : la proposition C est fausse.
**Étape 3 — Valider la proposition D.**
La proposition D est vraie : c'est la propriété fondamentale de $\mathbb{N}$ (toute partie non vide possède un plus petit élément) qui justifie le principe de récurrence. En effet, si l'ensemble des rangs où $P(n)$ est fausse était non vide, son plus petit élément $m$ vérifierait $m>n_0$, et $P(m-1)$ vraie entraînerait $P(m)$ vraie, contradiction.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier ce que garantit l'énoncé.**
L'élève a établi $P(2)$ et l'hérédité pour tout $n\ge2$. Le principe de récurrence permet donc de conclure que $P(n)$ est vraie pour tout entier $n\ge2$.
**Étape 2 — Vérifier les rangs supérieurs ou égaux à $2$.**
Pour $n=3$ : $P(2)$ vraie entraîne $P(3)$ vraie par l'hérédité au rang $2$. De même $P(4)$ est vraie, puis $P(10)$ est vraie en enchaînant les rangs de $4$ à $10$. Les propositions A, B et D sont donc nécessairement vraies.
**Étape 3 — Examiner le rang $1$.**
Rien dans l'énoncé ne concerne le rang $1$. On peut imaginer une propriété $P$ vraie pour tout $n\ge2$ mais fausse en $1$ : par exemple $P(n)$ : « $n\ge2$ ». Cette propriété satisfait les hypothèses de l'élève, pourtant $P(1)$ est fausse. Donc $P(1)$ n'est pas nécessairement vraie.

> **Conclusion.** La propriété qui n'est pas nécessairement vraie est la proposition C : « $P(1)$ ».`,
    r`**Étape 1 — Tester les rangs voisins de la transition.**
Pour $n=9$ : $2^9=512$ et $9^3=729$, donc $2^9\ge9^3$ est faux. Pour $n=10$ : $2^{10}=1024$ et $10^3=1000$, donc $2^{10}\ge10^3$ est vrai. Tout rang initial $n_0\le9$ est donc exclu.
**Étape 2 — Démontrer l'hérédité à partir du rang $10$.**
Supposons $2^n\ge n^3$ pour un entier $n\ge10$. Alors $2^{n+1}=2\cdot2^n\ge2n^3$. Or
$$2n^3-(n+1)^3=2n^3-(n^3+3n^2+3n+1)=n^3-3n^2-3n-1.$$
Pour $n\ge10$, on a $n^3-3n^2-3n-1\ge1000-300-30-1=669>0$. Donc $2n^3\ge(n+1)^3$ et $2^{n+1}\ge(n+1)^3$ : l'hérédité est vraie pour tout $n\ge10$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $10$, héréditaire à partir de ce rang, et fausse au rang $9$. Le plus petit entier convenable est donc $n_0=10$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{10}$.`,
  ],
  "tle-recurrence-methodes-s1": [
    r`**Étape 1 — Comprendre le rôle de l'hérédité.**
L'initialisation vérifie $P(n_0)$. L'hérédité doit ensuite démontrer que, pour tout entier $n\ge n_0$, l'implication « $P(n)$ vraie entraîne $P(n+1)$ vraie » est vraie. On commence donc par fixer un entier $n\ge n_0$ quelconque, sans lui donner de valeur particulière, et on le suppose tel que $P(n)$ soit vraie.
**Étape 2 — Analyser les autres phrases.**
La proposition A quantifie « pour tout $n$ » : on ne peut pas supposer la propriété vraie pour tout $n$ puisqu'on cherche justement à la démontrer. La proposition B fixe $n=n_0$, ce qui ne prouve que le passage de $n_0$ à $n_0+1$. La proposition D renverse l'implication et constitue un raisonnement circulaire.
**Étape 3 — Conclure.**
Seule la proposition C adopte la formulation attendue : un entier $n\ge n_0$ fixé, l'hypothèse $P(n)$ vraie, puis la démonstration de $P(n+1)$.

> **Conclusion.** La bonne réponse est la proposition C : « Soit $n\ge n_0$ un entier fixé tel que $P(n)$ soit vraie ; montrons que $P(n+1)$ est vraie. »`,
    r`**Étape 1 — Rappeler le statut de $n$ dans l'hérédité.**
Dans l'hérédité, l'entier $n$ n'est pas une valeur concrète : c'est un entier quelconque supérieur ou égal à $n_0$, que l'on suppose satisfaire $P(n)$. On doit ensuite en déduire $P(n+1)$ sans utiliser d'autre information sur $n$ que $n\ge n_0$.
**Étape 2 — Montrer pourquoi une valeur particulière ne convient pas.**
Si l'on initialise au rang $1$ et que l'on ne démontre l'implication que pour $n=1$, on prouve seulement $P(1)\Rightarrow P(2)$, c'est-à-dire $P(2)$. On ne sait rien du passage de $2$ à $3$, de $3$ à $4$, etc. Pour couvrir tous les rangs, il faut que l'implication soit vraie pour chaque entier $n\ge n_0$.
**Étape 3 — Conclure.**
L'affirmation est donc fausse : supposer $P(n)$ vraie pour une valeur particulière ne démontre pas l'hérédité.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=3$ : $2^3=8<9=3^2$, donc l'inégalité stricte est fausse. Pour $n=4$ : $2^4=16=4^2$, l'égalité ne convient pas non plus puisque l'inégalité est stricte. Pour $n=5$ : $2^5=32>25=5^2$ : l'initialisation est vraie au rang $5$.
**Étape 2 — Démontrer l'hérédité à partir du rang $5$.**
Soit $n\ge5$ tel que $2^n>n^2$. Alors $2^{n+1}=2\cdot2^n>2n^2$. Or $2n^2-(n+1)^2=n^2-2n-1$. Pour $n\ge5$, $n^2-2n-1\ge25-10-1=14>0$, donc $2n^2>(n+1)^2$ et par suite $2^{n+1}>(n+1)^2$. L'hérédité est établie pour tout $n\ge5$.
**Étape 3 — Conclure.**
Par le principe de récurrence, $2^n>n^2$ pour tout $n\ge5$. Les rangs $3$ et $4$ ne conviennent pas, donc le plus petit rang initial est $n_0=5$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{5}$.`,
    r`**Étape 1 — Distinguer hypothèse et objectif.**
Dans l'hérédité, on commence par fixer un entier $n\ge1$ et par supposer que $P(n)$ est vraie pour cet entier-là : c'est l'hypothèse de récurrence. Ici, $P(n)$ s'écrit « $1+2+\cdots+n=\frac{n(n+1)}{2}$ » avec $n$ fixé. On cherche ensuite à démontrer $P(n+1)$.
**Étape 2 — Écarter les autres formulations.**
La proposition A ne comporte pas d'égalité : ce n'est pas la propriété $P(n)$. La proposition B quantifie « pour tout $n\ge1$ » : c'est la conclusion visée, pas l'hypothèse de récurrence. La proposition D est précisément la propriété au rang $n+1$, c'est-à-dire ce qu'il faut démontrer, et non ce que l'on suppose.
**Étape 3 — Conclure.**
Seule la proposition C exprime correctement l'hypothèse de récurrence : pour un entier $n\ge1$ fixé, l'égalité est supposée vraie.

> **Conclusion.** La bonne réponse est la proposition C : « Pour un entier $n\ge1$ fixé, $1+2+\cdots+n=\dfrac{n(n+1)}{2}$ ».`,
    r`**Étape 1 — Partir de l'hypothèse de récurrence.**
Soit $n\ge1$ fixé tel que $3^n\ge1+2n$. On veut démontrer que $3^{n+1}\ge1+2(n+1)=3+2n$.
**Étape 2 — Faire apparaître le rang $n$.**
On écrit $3^{n+1}=3\cdot3^n$. Comme $3>0$, la multiplication par $3$ conserve le sens de l'inégalité : $3^{n+1}\ge3(1+2n)=3+6n$.
**Étape 3 — Comparer au rang $n+1$.**
Pour tout $n\ge1$, $6n\ge2n$ (car $4n\ge0$), donc $3+6n\ge3+2n=1+2(n+1)$. Ainsi $3^{n+1}\ge1+2(n+1)$ : l'hérédité est établie. La proposition A donne exactement cette chaîne. La proposition B confond $3\cdot3^n$ avec $3^n+3$, la proposition C se trompe dans le calcul de $3\times2n$ et la proposition D n'atteint pas le rang $n+1$.

> **Conclusion.** La bonne réponse est la proposition A : « $3^{n+1}\ge3(1+2n)=3+6n\ge3+2n=1+2(n+1)$ ».`,
    r`**Étape 1 — Comprendre la stratégie de l'hérédité.**
Pour démontrer l'hérédité, on fixe $n\ge n_0$, on suppose $P(n)$ vraie, puis on veut établir $P(n+1)$. La démarche efficace consiste à écrire l'expression du rang $n+1$ et à la transformer pour faire apparaître l'expression du rang $n$.
**Étape 2 — Illustrer sur un exemple.**
Pour la propriété $1+2+\cdots+n=\frac{n(n+1)}{2}$, on part du rang $n+1$ : $1+2+\cdots+n+(n+1)$. On isole la somme jusqu'à $n$, qui vaut $\frac{n(n+1)}{2}$ par hypothèse de récurrence. On obtient alors $\frac{n(n+1)}{2}+(n+1)=\frac{(n+1)(n+2)}{2}$, soit l'expression au rang $n+1$.
**Étape 3 — Conclure.**
C'est bien en faisant apparaître l'expression de $P(n)$ dans celle de $P(n+1)$ que l'on peut utiliser l'hypothèse de récurrence. L'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le produit pour $n=4$.**
On a $A_4=\left(1+\frac11\right)\left(1+\frac12\right)\left(1+\frac13\right)\left(1+\frac14\right)=2\times\frac32\times\frac43\times\frac54$.
**Étape 2 — Simplifier par télescopage.**
Les numérateurs et dénominateurs se compensent : $2\times\frac32=3$, puis $3\times\frac43=4$, puis $4\times\frac54=5$. Donc $A_4=5$.
**Étape 3 — Conjecturer puis démontrer.**
On conjecture $A_n=n+1$. Initialisation : $A_1=2=1+1$. Hérédité : soit $n\ge1$ tel que $A_n=n+1$. Alors $A_{n+1}=A_n\times\left(1+\frac{1}{n+1}\right)=(n+1)\times\frac{n+2}{n+1}=n+2$. Par récurrence, $A_n=n+1$ pour tout $n\ge1$, ce qui confirme $A_4=5$.

> **Conclusion.** On obtient $A_4=\boxed{5}$.`,
    r`**Étape 1 — Analyser la proposition A.**
La phrase « Soit $n\ge n_0$ un entier fixé tel que $P(n)$ soit vraie » est la formulation correcte du début de l'hérédité : $n$ est quelconque mais fixé, et on suppose $P(n)$ vraie pour cet $n$. La proposition A est vraie.
**Étape 2 — Analyser les propositions B et D.**
La proposition B suppose $P(n)$ vraie pour la seule valeur $n=n_0$ : cela ne démontre que le passage de $n_0$ à $n_0+1$ et ne prouve pas l'hérédité pour tout $n\ge n_0$. La proposition D est encore plus incorrecte : écrire « par l'hypothèse de récurrence, $P(n)$ est vraie pour tout $n\ge n_0$ » revient à supposer ce que l'on veut démontrer. Ces deux propositions sont fausses.
**Étape 3 — Analyser la proposition C.**
Une fois $n$ fixé et $P(n)$ supposée vraie, on annonce ce que l'on veut établir : « Montrons que $P(n+1)$ est vraie. » Cette phrase fait partie d'une rédaction correcte de l'hérédité. La proposition C est vraie.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Vérifier le calcul de l'élève.**
L'élève suppose l'égalité vraie au rang $n$ et écrit la somme au rang $n+1$ comme la somme au rang $n$ augmentée de $(n+1)$. Le calcul est exact : $\frac{n(n+1)}{2}+(n+1)=(n+1)\left(\frac{n}{2}+1\right)=\frac{(n+1)(n+2)}{2}$. L'hérédité est donc correctement démontrée.
**Étape 2 — Repérer les éléments manquants.**
Une démonstration par récurrence commence par l'initialisation : ici, au rang $n=1$, $1=\frac{1\times2}{2}=1$. Elle se termine par une conclusion citant le principe de récurrence. L'élève ne fait ni l'un ni l'autre, et il ne précise pas que $n$ est fixé.
**Étape 3 — Choisir la bonne proposition.**
La rédaction est donc incomplète : il manque l'initialisation et la conclusion, ce qui correspond à la proposition A. La proposition B est fausse car le calcul est juste, la proposition C est fausse car il manque deux étapes, et la proposition D est fausse car l'élève utilise bien l'hypothèse $P(n)$ et non $P(n+1)$.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est incomplète : il manque l'initialisation et la conclusion ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On part de $u_0=0$. Pour $n=0$ : $u_1=2u_0+3=3$. Pour $n=1$ : $u_2=2u_1+3=2\times3+3=9$. Pour $n=2$ : $u_3=2u_2+3=2\times9+3=21$.
**Étape 2 — Calculer le terme demandé.**
Pour $n=3$ : $u_4=2u_3+3=2\times21+3=42+3=45$.
**Étape 3 — Conjecturer puis démontrer.**
On observe $u_1=3=3(2^1-1)$, $u_2=9=3(2^2-1)$, $u_3=21=3(2^3-1)$, $u_4=45=3(2^4-1)$. On conjecture $u_n=3(2^n-1)$. Initialisation : $u_0=0=3(2^0-1)$. Hérédité : si $u_n=3(2^n-1)$, alors $u_{n+1}=2u_n+3=6(2^n-1)+3=6\cdot2^n-3=3(2^{n+1}-1)$. La formule est donc vraie pour tout $n\in\mathbb{N}$.

> **Conclusion.** On obtient $u_4=\boxed{45}$.`,
    r`**Étape 1 — Rappeler ce que l'on suppose dans l'hérédité.**
Dans l'hérédité, on se place à un rang $n\ge n_0$ fixé, quelconque, et on suppose seulement que $P(n)$ est vraie pour ce rang-là. On ne suppose pas que $P(n)$ est vraie pour tous les rangs à la fois.
**Étape 2 — Montrer la confusion.**
Écrire « $P(n)$ est vraie pour tout $n\ge n_0$ » comme hypothèse revient à supposer la conclusion que l'on cherche à démontrer : le raisonnement devient circulaire. La bonne rédaction est : « Soit $n\ge n_0$ fixé tel que $P(n)$ soit vraie ; montrons que $P(n+1)$ est vraie. »
**Étape 3 — Conclure.**
L'affirmation est donc fausse : l'hypothèse de récurrence porte sur un rang $n$ fixé, et non sur tous les rangs simultanément.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'hypothèse de récurrence.**
On suppose qu'il existe un entier $k$ tel que $4^n-1=3k$ pour un rang $n\ge1$ fixé. On veut montrer que $4^{n+1}-1$ est lui aussi un multiple de $3$.
**Étape 2 — Faire apparaître $4^n-1$.**
On écrit $4^{n+1}-1=4\cdot4^n-1=4(4^n-1)+4-1=4(4^n-1)+3$. En remplaçant $4^n-1$ par $3k$, on obtient $4^{n+1}-1=4\times3k+3=3(4k+1)$.
**Étape 3 — Identifier l'entier témoin et choisir.**
L'entier témoin est donc $4k+1$, ce qui correspond à la proposition B. Comme $k$ est entier, $4k+1$ l'est aussi : $4^{n+1}-1$ est divisible par $3$. Les propositions A, C et D ne correspondent pas au calcul exact.

> **Conclusion.** La bonne réponse est la proposition B : « $4k+1$ ».`,
    r`**Étape 1 — Vérifier le calcul de l'élève.**
L'élève suppose l'égalité vraie au rang $n$ et écrit la somme au rang $n+1$ comme la somme au rang $n$ augmentée de $\frac{1}{(n+1)(n+2)}$. Le calcul est exact : $\frac{n}{n+1}+\frac{1}{(n+1)(n+2)}=\frac{n(n+2)+1}{(n+1)(n+2)}=\frac{(n+1)^2}{(n+1)(n+2)}=\frac{n+1}{n+2}$. L'hérédité est donc correctement démontrée.
**Étape 2 — Repérer les éléments manquants.**
Une démonstration par récurrence commence par l'initialisation : ici, au rang $n=1$, $\frac{1}{1\cdot2}=\frac12$ et $\frac{1}{1+1}=\frac12$. Elle se termine par une conclusion citant le principe de récurrence. L'élève ne fait ni l'un ni l'autre, et il ne précise pas que $n$ est fixé.
**Étape 3 — Choisir la bonne proposition.**
La proposition D regroupe les deux manques : l'initialisation au rang $1$ et les précisions de rédaction. Les propositions A, B et C sont donc incomplètes ou fausses.

> **Conclusion.** La bonne réponse est la proposition D : « L'initialisation au rang $n=1$ et les précisions de rédaction du choix C ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=5$ : $2^5=32$ et $5^2+2\times5=25+10=35$, donc l'inégalité est fausse au rang $5$. Pour $n=6$ : $2^6=64$ et $6^2+2\times6=36+12=48$, donc $P(6)$ est vraie.
**Étape 2 — Démontrer l'hérédité à partir du rang $6$.**
Soit $n\ge6$ tel que $2^n\ge n^2+2n$. Alors $2^{n+1}=2\cdot2^n\ge2n^2+4n$. Or
$$2n^2+4n-\bigl((n+1)^2+2(n+1)\bigr)=2n^2+4n-(n^2+4n+3)=n^2-3\ge0$$
pour $n\ge6$. Donc $2^{n+1}\ge(n+1)^2+2(n+1)$ : l'hérédité est vraie pour tout $n\ge6$.
**Étape 3 — Conclure.**
La propriété est vraie au rang $6$, héréditaire à partir de ce rang, et fausse au rang $5$. Le plus petit rang initial est donc $n_0=6$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{6}$.`,
    r`**Étape 1 — Analyser la proposition A.**
« Soit $n\ge n_0$ fixé tel que $P(n)$ soit vraie. Montrons que $P(n+1)$ est vraie. » Cette rédaction fixe un entier $n$ quelconque, nomme l'hypothèse de récurrence et annonce l'objectif : elle est correcte.
**Étape 2 — Réfuter la proposition B.**
Supposer $P(n)$ vraie pour tout $n\ge n_0$ revient à supposer ce que l'on veut démontrer : c'est un raisonnement circulaire. De plus, démontrer $P(n_0+1)$ ne couvre qu'un seul passage. La proposition B est incorrecte.
**Étape 3 — Analyser les propositions C et D.**
La proposition C est le gabarit complet d'une hérédité suivie de la conclusion par le principe de récurrence : elle est correcte. La proposition D vérifie un seul rang et généralise sans hérédité : c'est l'erreur classique de la conjecture hâtive. Elle est incorrecte.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Identifier le rôle de $x\ge0$.**
On suppose que $(1+x)^n\ge1+nx$ pour un $n\ge1$ fixé. Pour passer au rang $n+1$, on multiplie l'inégalité par $(1+x)$. Comme $x\ge0$, on a $1+x>0$ : multiplier les deux membres d'une inégalité par un nombre strictement positif conserve son sens. Donc $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)$.
**Étape 2 — Terminer l'hérédité.**
En développant, $(1+nx)(1+x)=1+(n+1)x+nx^2$. Comme $nx^2\ge0$, on obtient $(1+nx)(1+x)\ge1+(n+1)x$. Ainsi $(1+x)^{n+1}\ge1+(n+1)x$ : l'hérédité est établie.
**Étape 3 — Choisir la proposition.**
La proposition A est la seule justification correcte. La proposition B ne justifie rien, la proposition C énonce un changement de sens qui n'a pas lieu, et la proposition D invoque un théorème hors sujet.

> **Conclusion.** La bonne réponse est la proposition A : « $1+x$ est positif, donc multiplier une inégalité par $1+x$ conserve son sens ».`,
    r`**Étape 1 — Tester les rangs autour du seuil.**
Pour $n=5$ : $5!=120$ et $3^5=243$, donc $5!<3^5$. Pour $n=6$ : $6!=720$ et $3^6=729$, donc $6!<3^6$ : l'inégalité échoue encore de peu. Pour $n=7$ : $7!=5040$ et $3^7=2187$, donc $7!\ge3^7$ : l'initialisation est vraie au rang $7$.
**Étape 2 — Démontrer l'hérédité à partir du rang $7$.**
Soit $n\ge7$ tel que $n!\ge3^n$. Alors $(n+1)!=(n+1)\cdot n!\ge(n+1)\cdot3^n$. Or $n+1\ge8\ge3$, donc $(n+1)\cdot3^n\ge3\cdot3^n=3^{n+1}$. Ainsi $(n+1)!\ge3^{n+1}$ : l'hérédité est vraie pour tout $n\ge7$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $7$, héréditaire à partir de ce rang, et fausse au rang $6$. Le plus petit entier convenable est donc $n_0=7$.

> **Conclusion.** Le plus petit entier cherché est $n_0=\boxed{7}$.`,
    r`**Étape 1 — Valider les pratiques A et B.**
Vérifier explicitement $P(n_0)$ par un calcul détaillé est indispensable : c'est l'initialisation, qui ancre la chaîne de récurrence. Ouvrir l'hérédité par « Soit $n\ge n_0$ fixé tel que $P(n)$ soit vraie » est la formulation rigoureuse : on ne raisonne jamais sur une valeur particulière de $n$. Les pratiques A et B sont correctes.
**Étape 2 — Valider la pratique C.**
Pour appliquer l'hypothèse de récurrence, il faut que l'expression de $P(n)$ apparaisse dans le calcul au rang $n+1$. On transforme donc l'expression du rang $n+1$ (factorisation, mise au même dénominateur, ajout du terme suivant) pour y lire $P(n)$, puis on substitue. La pratique C est correcte.
**Étape 3 — Réfuter la pratique D.**
L'initialisation au rang $4$ ne permet de conclure que pour $n\ge4$, et non pour tout $n\in\mathbb{N}$ : les rangs $0,1,2,3$ ne sont pas couverts. La pratique D est incorrecte.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Rappeler la portée du principe de récurrence.**
Si $P(4)$ est vraie et si, pour tout $n\ge4$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors le principe de récurrence permet de conclure que $P(n)$ est vraie pour tout entier $n\ge4$. Il ne permet rien pour les rangs $0,1,2,3$.
**Étape 2 — Vérifier le contre-exemple au rang $3$.**
Pour la propriété $P(n)$ : « $2^n\ge n^2$ », on a $P(4)$ vraie car $16\ge16$, et l'hérédité fonctionne pour tout $n\ge4$. Pourtant $P(3)$ est fausse : $2^3=8<9=3^2$. La conclusion « pour tout $n\in\mathbb{N}$ » est donc fausse.
**Étape 3 — Identifier l'erreur.**
L'erreur est dans la conclusion : elle est trop large. L'élève devait écrire « pour tout $n\ge4$ ». Les propositions A, B et D sont fausses : l'initialisation est correcte, l'hérédité fonctionne pour tout $n\ge4$, et il y a bien une erreur de conclusion.

> **Conclusion.** La bonne réponse est la proposition C : « La conclusion est trop large : on ne peut conclure que pour $n\ge4$, car $P(3)$ est fausse ».`,
    r`**Étape 1 — Calculer chaque terme $k\cdot k!$.**
Pour $k=1$ : $1\times1=1$. Pour $k=2$ : $2\times2=4$. Pour $k=3$ : $3\times6=18$. Pour $k=4$ : $4\times24=96$. Pour $k=5$ : $5\times120=600$.
**Étape 2 — Additionner.**
On obtient $\sum_{k=1}^{5}k\cdot k!=1+4+18+96+600=5+18+96+600=23+96+600=119+600=719$.
**Étape 3 — Contrôler par la formule.**
La formule donne $(5+1)!-1=6!-1=720-1=719$, ce qui confirme le résultat. On peut aussi démontrer cette formule par récurrence : le passage de $n$ à $n+1$ ajoute $(n+1)\cdot(n+1)!$ à $(n+1)!-1$, soit $(n+1)!(1+n+1)-1=(n+2)(n+1)!-1=(n+2)!-1$.

> **Conclusion.** On obtient $\sum_{k=1}^{5}k\cdot k!=\boxed{719}$.`,
  ],
  "tle-recurrence-methodes-s2": [
    r`**Étape 1 — Comprendre le rôle de l'initialisation.**
L'initialisation consiste à vérifier que la propriété est vraie au premier rang à partir duquel on veut l'affirmer. Ici, l'énoncé demande de démontrer $P(n)$ pour tout entier $n\ge3$ : le premier rang concerné est donc $n_0=3$.
**Étape 2 — Écarter les autres rangs.**
Initialiser au rang $0$ ne servirait à rien : les rangs $0,1,2$ ne font pas partie de la conclusion, et l'hérédité pourrait très bien ne pas fonctionner pour $n=0,1,2$. Initialiser « à un rang quelconque » n'a pas de sens : le rang initial doit être précisément celui de la conclusion. Enfin, sans initialisation, l'hérédité seule ne démarre aucune chaîne.
**Étape 3 — Conclure.**
On vérifie donc $P(3)$, puis on démontre que pour tout $n\ge3$, $P(n)$ vraie entraîne $P(n+1)$ vraie.

> **Conclusion.** La bonne réponse est la proposition C : « au rang $3$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
On dispose de $P(3)$ vraie et de l'implication $P(n)\Rightarrow P(n+1)$ pour tout $n\ge3$. Ces deux éléments sont exactement les hypothèses du principe de récurrence avec $n_0=3$.
**Étape 2 — Dérouler la chaîne.**
Comme $P(3)$ est vraie, l'hérédité au rang $3$ donne $P(4)$ vraie. Puis l'hérédité au rang $4$ donne $P(5)$ vraie, et ainsi de suite : $P(n)$ est vraie pour tout entier $n\ge3$.
**Étape 3 — Comprendre le statut de $P(2)$.**
Le fait que $P(2)$ soit fausse ne gêne en rien : le principe de récurrence ne demande rien sur les rangs inférieurs au rang initial. Il affirme seulement que la propriété est vraie à partir de $n_0=3$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=1$ : $1!=1$ et $2^1=2$, donc $P(1)$ est fausse. Pour $n=2$ : $2!=2<4=2^2$. Pour $n=3$ : $3!=6<8=2^3$. Pour $n=4$ : $4!=24>16=2^4$ : la propriété est vraie au rang $4$.
**Étape 2 — Vérifier que le seuil tient ensuite.**
Si $n!>2^n$ avec $n\ge4$, alors $(n+1)!=(n+1)\cdot n!>(n+1)\cdot2^n$. Comme $n+1\ge5>2$, on obtient $(n+1)!>2\cdot2^n=2^{n+1}$. L'hérédité fonctionne donc à partir du rang $4$.
**Étape 3 — Conclure.**
Les rangs $1$, $2$ et $3$ ne conviennent pas, et le rang $4$ est le premier où la propriété est vraie tout en lançant la récurrence. Le plus petit entier demandé est donc $4$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{4}$.`,
    r`**Étape 1 — Exploiter l'information sur les rangs.**
On sait que $P(n)$ est vraie pour tout $n\ge5$. Le principe de récurrence s'applique donc à partir du rang initial $5$. La proposition D est exacte.
**Étape 2 — Réfuter les autres affirmations.**
La proposition A est fausse puisque $P(4)$ est fausse : la propriété n'est pas vraie pour tout $n\in\mathbb{N}$. La proposition B est fausse : savoir que $P(4)$ est fausse ne dit rien des rangs $0,1,2,3$, qui pourraient être vrais ou faux. La proposition C est fausse : réinitialiser au rang $0$ ne convient pas puisque $P(0)$ n'est pas connue et que l'hérédité n'est pas démontrée pour tout $n\ge0$.
**Étape 3 — Conclure.**
La seule affirmation garantie est que le rang initial est $5$ et que les rangs inférieurs exigeraient une étude particulière.

> **Conclusion.** La bonne réponse est la proposition D : « le rang initial est $5$ et on ne peut rien conclure pour $n<5$ sans vérification supplémentaire ».`,
    r`**Étape 1 — Rappeler le principe de récurrence.**
Si $P(n_0)$ est vraie et si, pour tout $n\ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout $n\ge n_0$. La conclusion reprend exactement le rang à partir duquel l'initialisation et l'hérédité ont été établies.
**Étape 2 — Appliquer avec $n_0=4$.**
Ici, l'initialisation est faite au rang $4$ et l'hérédité est démontrée pour tout $n\ge4$. La conclusion correcte est donc « $P(n)$ est vraie pour tout $n\ge4$ », ce qui correspond à la proposition B.
**Étape 3 — Écarter les autres conclusions.**
La proposition A affirme la propriété pour tout $n\in\mathbb{N}$, ce qui n'est pas justifié pour $n<4$. La proposition C agrandit encore le domaine sans preuve. La proposition D est trop faible : la récurrence donne toutes les valeurs $n\ge4$, pas seulement $P(5)$.

> **Conclusion.** La bonne réponse est la proposition B : « Donc $P(n)$ est vraie pour tout $n\ge4$ ».`,
    r`**Étape 1 — Tester les premiers rangs.**
Pour $n=1$ : $2^1=2$ et $1^2+2=3$, donc l'inégalité est fausse. Pour $n=2$ : $4<6$. Pour $n=3$ : $8<11$. Pour $n=4$ : $16<18$. Pour $n=5$ : $2^5=32$ et $5^2+2=27$, donc $P(5)$ est vraie.
**Étape 2 — Démontrer l'hérédité à partir du rang $5$.**
Soit $n\ge5$ tel que $2^n\ge n^2+2$. Alors $2^{n+1}=2\cdot2^n\ge2n^2+4$. Or
$$2n^2+4-\bigl((n+1)^2+2\bigr)=2n^2+4-(n^2+2n+3)=n^2-2n+1=(n-1)^2\ge0.$$
Donc $2^{n+1}\ge(n+1)^2+2$ : l'hérédité est vraie pour tout $n\ge5$.
**Étape 3 — Conclure.**
La propriété est vraie au rang $5$, héréditaire à partir de ce rang, et fausse aux rangs $1,2,3,4$. Le plus petit entier convenable est donc $5$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier le contre-exemple du rang $40$.**
Pour $n=40$, on obtient $40^2+40+41=1600+40+41=1681$. Or $1681=41^2$, donc ce nombre n'est pas premier : la propriété est fausse au rang $40$.
**Étape 2 — Comprendre la portée de l'exemple.**
La propriété est vraie pour les $40$ premiers rangs $n=0,1,\ldots,39$ (fait classique d'Euler), ce qui montre qu'une vérification sur un grand nombre de valeurs ne constitue jamais une démonstration.
**Étape 3 — Conclure.**
Une propriété peut être vraie sur de nombreux rangs consécutifs puis tomber en défaut. Cet exemple illustre l'insuffisance de la vérification de quelques cas, et l'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier les erreurs classiques.**
Vérifier seulement quelques rangs puis conclure est l'erreur de la conjecture hâtive : le cas $n^2+n+41$ montre qu'une propriété peut échouer après $40$ vérifications successives. La proposition A est donc bien une erreur. Omettre l'initialisation en est une autre : sans point de départ, l'hérédité ne prouve rien, comme le montre l'implication « $n=n+1$ » qui est héréditaire mais fausse partout. La proposition B est une erreur.
**Étape 2 — Analyser la proposition C.**
Démontrer l'hérédité pour une valeur particulière de $n$ ne prouve que le passage d'un rang au suivant, pas l'implication pour tout $n\ge n_0$. C'est une erreur fréquente de rédaction : la proposition C en est une.
**Étape 3 — Analyser la proposition D.**
Rédiger l'initialisation par un calcul détaillé n'est pas une erreur : c'est au contraire une bonne pratique qui évite les affirmations non justifiées. La proposition D ne fait pas partie des erreurs.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Comprendre la faiblesse du raisonnement.**
Dix vérifications, même exactes, ne démontrent pas une propriété pour tous les entiers : il faudrait une infinité de vérifications. Pour réfuter le raisonnement, il suffit donc d'exhiber une propriété vraie pour $n=0,1,\ldots,10$ mais fausse pour un rang plus grand.
**Étape 2 — Vérifier la propriété proposée.**
La propriété « $n^2+n+41$ est premier » est vraie pour $n=0,1,\ldots,39$, donc en particulier pour $n=0,1,\ldots,10$. Pourtant, pour $n=40$, on a $40^2+40+41=1681=41^2$, qui n'est pas premier. La propriété A est donc fausse au rang $40$ : c'est le contre-exemple cherché.
**Étape 3 — Écarter les autres propositions.**
Les propriétés B, C et D sont vraies pour tout $n$ (la dernière par récurrence) : elles ne peuvent pas montrer que le raisonnement de l'élève est faux.

> **Conclusion.** La bonne réponse est la proposition A : « « $n^2+n+41$ est premier » est vraie pour $n=0,1,\ldots,39$ mais fausse pour $n=40$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
On part de $u_0=2$. Pour $n=0$ : $u_1=3u_0-1=6-1=5$. Pour $n=1$ : $u_2=3u_1-1=15-1=14$. Pour $n=2$ : $u_3=3u_2-1=42-1=41$.
**Étape 2 — Dépasser le seuil.**
Pour $n=3$ : $u_4=3u_3-1=123-1=122$. On a $u_3=41\le100$ et $u_4=122>100$. Le plus petit entier $n$ tel que $u_n>100$ est donc $n=4$.
**Étape 3 — Justifier la croissance.**
On peut démontrer par récurrence que $u_n=\frac{3^{n+1}+1}{2}$ : c'est vrai au rang $0$ car $\frac{3+1}{2}=2$, et si $u_n=\frac{3^{n+1}+1}{2}$, alors $u_{n+1}=3u_n-1=\frac{3^{n+2}+3}{2}-1=\frac{3^{n+2}+1}{2}$. De plus $u_{n+1}-u_n=2u_n-1>0$ pour $n\ge0$ : la suite est croissante, donc aucun rang ultérieur ne redescend sous $100$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{4}$.`,
    r`**Étape 1 — Distinguer ce qui est demandé.**
Pour conclure que $P(n)$ est vraie pour tout $n\ge n_0$, le principe de récurrence exige deux choses : l'initialisation $P(n_0)$, et l'hérédité pour tout $n\ge n_0$ (et non pour un nombre fini de rangs).
**Étape 2 — Analyser l'affirmation.**
Dans une démonstration à partir du rang $4$, on vérifie $P(4)$, puis on démontre que pour tout $n\ge4$, $P(n)$ vraie entraîne $P(n+1)$ vraie. Les rangs $0,1,2,3$ sont hors du domaine couvert par la conclusion « pour tout $n\ge4$ » : il est inutile de les vérifier.
**Étape 3 — Conclure.**
Ajouter la vérification de $P(0)$ à $P(3)$ n'est pas nécessaire — et si l'une d'elles est fausse, cela n'empêche pas la conclusion à partir de $n\ge4$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Analyser la situation de la propriété.**
La propriété $P(n)$ : « $2^n\ge n^2$ » est vraie aux rangs $0,1,2$, fausse au rang $3$, puis vraie pour tout $n\ge4$. L'hérédité ne peut donc pas être démontrée pour tout $n\ge0$ : le passage du rang $2$ au rang $3$ échoue, car $2^2\ge2^2$ mais $2^3<3^2$.
**Étape 2 — Choisir le bon rang initial.**
On initialise au rang $4$ (vérification : $2^4=16\ge16=4^2$), puis on démontre l'hérédité pour tout $n\ge4$, et on conclut que $P(n)$ est vraie pour tout $n\ge4$. C'est exactement la proposition C.
**Étape 3 — Écarter les autres rédactions.**
La proposition A est incorrecte car l'hérédité est fausse de $2$ à $3$. La proposition B est incorrecte car $P(3)$ est fausse. La proposition D est incorrecte car la conclusion pour tout $n\in\mathbb{N}$ est fausse en $n=3$.

> **Conclusion.** La bonne réponse est la proposition C : « initialisation au rang $4$, hérédité pour tout $n\ge4$, conclusion pour tout $n\ge4$ ».`,
    r`**Étape 1 — Repérer la structure de l'hérédité.**
Dans une démonstration par récurrence, l'hérédité consiste à fixer un entier $n\ge n_0$, à supposer $P(n)$ vraie, puis à démontrer $P(n+1)$ vraie. L'hypothèse porte donc sur le rang $n$, jamais sur le rang $n+1$.
**Étape 2 — Identifier l'erreur de l'élève.**
L'élève suppose $P(n+1)$ vraie puis « obtient » $P(n+1)$ : il utilise comme hypothèse ce qu'il doit précisément démontrer. C'est un raisonnement circulaire, qui ne prouve rien. L'initialisation n'est d'ailleurs même pas mentionnée.
**Étape 3 — Choisir la proposition.**
La proposition D décrit exactement cette erreur. Les propositions A, B et C ne correspondent pas au problème : l'élève ne se contente pas d'oublier l'initialisation, sa démarche n'est pas valide, et la conclusion n'est pas l'objet de l'erreur.

> **Conclusion.** La bonne réponse est la proposition D : « il suppose $P(n+1)$ vraie, qui est précisément ce qu'il veut démontrer ».`,
    r`**Étape 1 — Tester les rangs autour du seuil.**
Pour $n=7$ : $3^7=2187$ et $7^4=2401$, donc $3^7<7^4$ : la propriété est fausse au rang $7$. Pour $n=8$ : $3^8=6561$ et $8^4=4096$, donc $3^8\ge8^4$ : l'initialisation est vraie au rang $8$.
**Étape 2 — Démontrer l'hérédité à partir du rang $8$.**
Soit $n\ge8$ tel que $3^n\ge n^4$. Alors $3^{n+1}=3\cdot3^n\ge3n^4$. Or, pour $n\ge8$,
$$\left(\frac{n+1}{n}\right)^4=\left(1+\frac1n\right)^4\le\left(\frac98\right)^4=\frac{6561}{4096}<3,$$
car la fonction $x\mapsto(1+1/x)^4$ est décroissante sur $]0,+\infty[$. Donc $(n+1)^4\le3n^4$ et $3^{n+1}\ge(n+1)^4$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $8$, héréditaire à partir de ce rang, et fausse au rang $7$. Le plus petit entier convenable est donc $n_0=8$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
    r`**Étape 1 — Valider la proposition A.**
Pour $n=40$, $40^2+40+41=1681=41^2$, donc la propriété « $n^2+n+41$ est premier » est fausse au rang $40$. Il est par ailleurs classique qu'elle soit vraie pour $n=0,\ldots,39$. La proposition A est vraie.
**Étape 2 — Réfuter la proposition B.**
Vérifier $101$ rangs ne prouve pas une propriété pour tous les entiers : la propriété $n^2+n+41$ est vraie pour $n=0,\ldots,39$ mais fausse en $40$, et on peut construire des exemples analogues avec un seuil plus élevé. La proposition B est fausse.
**Étape 3 — Valider les propositions C et D.**
La proposition C est exactement le principe de récurrence : elle est vraie. Pour la proposition D, $P(4)$ est vraie et l'hérédité fonctionne pour tout $n\ge4$ ; le principe de récurrence donne donc $P(n)$ vraie pour tout $n\ge4$, que $P(3)$ soit fausse ou non. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Suivre le début du raisonnement.**
L'élève suppose $2^n\ge n^2+1$ pour un $n\ge5$ fixé. Il en déduit correctement $2^{n+1}=2\cdot2^n\ge2n^2+2$. Pour conclure $2^{n+1}\ge(n+1)^2+1$, il faudrait démontrer $2n^2+2\ge(n+1)^2+1$ pour tout $n\ge5$.
**Étape 2 — Localiser l'erreur.**
Au lieu de démontrer cette inégalité pour tout $n\ge5$, l'élève remplace $n$ par $5$ et vérifie $2^{6}=64\ge37=6^2+1$. Il n'a donc établi $P(n+1)$ que pour la seule valeur $n=5$ : l'implication $P(n)\Rightarrow P(n+1)$ n'est pas prouvée pour $n=6,7,\ldots$.
**Étape 3 — Corriger.**
On aurait dû écrire : $2n^2+2-\bigl((n+1)^2+1\bigr)=n^2-2n=n(n-2)\ge0$ pour tout $n\ge5$, ce qui achève l'hérédité. La proposition C décrit exactement l'erreur commise.

> **Conclusion.** La bonne réponse est la proposition C : « il vérifie l'hérédité pour la seule valeur $n=5$ au lieu de la démontrer pour tout $n\ge5$ ».`,
    r`**Étape 1 — Tester les rangs autour du seuil.**
Pour $n=5$ : $5!=120$ et $5\times2^5=5\times32=160$, donc $5!<5\cdot2^5$. Pour $n=6$ : $6!=720$ et $6\times2^6=6\times64=384$, donc $6!\ge6\cdot2^6$ : l'initialisation est vraie au rang $6$.
**Étape 2 — Démontrer l'hérédité à partir du rang $6$.**
Soit $n\ge6$ tel que $n!\ge n\cdot2^n$. Alors $(n+1)!=(n+1)\cdot n!\ge(n+1)\cdot n\cdot2^n$. Or, pour $n\ge6$, on a $n\ge2$, donc $(n+1)\cdot n\cdot2^n\ge(n+1)\cdot2\cdot2^n=(n+1)2^{n+1}$. Ainsi $(n+1)!\ge(n+1)2^{n+1}$ : l'hérédité est vraie pour tout $n\ge6$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $6$, héréditaire à partir de ce rang, et fausse au rang $5$ (ainsi qu'aux rangs $1$ à $4$). Le plus petit entier convenable est donc $n_0=6$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Reconnaître la situation A.**
La proposition A réunit l'initialisation $P(n_0)$ et l'hérédité pour tout $n\ge n_0$ : c'est exactement l'énoncé du principe de récurrence. Elle permet donc de conclure. La proposition A est vraie.
**Étape 2 — Réfuter les propositions B et D.**
La proposition B ne vérifie qu'un nombre fini de rangs : comme le montre l'exemple $n^2+n+41$, une propriété peut être vraie sur de nombreux rangs puis fausse ensuite. Elle ne permet pas de conclure. La proposition D ne donne l'initialisation qu'à un rang $N>n_0$ : rien n'est connu pour les rangs $n_0,n_0+1,\ldots,N-1$, donc on ne peut pas conclure pour tout $n\ge n_0$. Ces deux propositions sont fausses.
**Étape 3 — Valider la proposition C.**
La proposition C vérifie deux rangs consécutifs, $P(n_0)$ et $P(n_0+1)$, puis l'hérédité pour tout $n\ge n_0+1$. On conclut d'abord $P(n)$ pour tout $n\ge n_0+1$, et comme $P(n_0)$ est vraie, la propriété vaut pour tout $n\ge n_0$. La proposition C est vraie.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=0$, $u_0=1$ et $1+\frac{0\times1}{2}=1$ : l'initialisation est vraie. La proposition B commence par cette vérification.
**Étape 2 — Démontrer l'hérédité.**
Soit $n\ge0$ tel que $u_n=1+\frac{n(n+1)}{2}$. Alors
$$u_{n+1}=u_n+n+1=1+\frac{n(n+1)}{2}+n+1=1+\frac{n^2+n+2n+2}{2}=1+\frac{(n+1)(n+2)}{2}.$$
L'hérédité est établie pour tout $n\ge0$.
**Étape 3 — Conclure et écarter les autres démarches.**
Par le principe de récurrence, la formule est vraie pour tout $n\ge0$. Les vérifications sur $4$ rangs ou $2$ rangs (propositions A et D) ne constituent pas une démonstration, et l'hérédité seule (proposition C), sans initialisation, ne suffit pas. La proposition B est la seule démarche rigoureuse.

> **Conclusion.** La bonne réponse est la proposition B : « vérifier $u_0=1$, puis démontrer que si $u_n=1+\dfrac{n(n+1)}{2}$ alors $u_{n+1}=1+\dfrac{(n+1)(n+2)}{2}$, et conclure par le principe de récurrence ».`,
    r`**Étape 1 — Tester les rangs autour du seuil.**
Pour $n=10$ : $3^{10}=59049$ et $10^5=100000$, donc $3^{10}<10^5$. Pour $n=11$ : $3^{11}=177147$ et $11^5=161051$, donc $3^{11}\ge11^5$ : l'initialisation est vraie au rang $11$.
**Étape 2 — Démontrer l'hérédité à partir du rang $11$.**
Soit $n\ge11$ tel que $3^n\ge n^5$. Alors $3^{n+1}=3\cdot3^n\ge3n^5$. Or, pour $n\ge11$,
$$\left(\frac{n+1}{n}\right)^5=\left(1+\frac1n\right)^5\le\left(\frac{12}{11}\right)^5=\frac{248832}{161051}<3,$$
car la fonction $x\mapsto(1+1/x)^5$ est décroissante sur $]0,+\infty[$. Donc $(n+1)^5\le3n^5$ et $3^{n+1}\ge(n+1)^5$.
**Étape 3 — Conclure.**
La propriété est initialisée au rang $11$, héréditaire à partir de ce rang, et fausse au rang $10$. Le plus petit entier convenable est donc $n_0=11$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{11}$.`,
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
