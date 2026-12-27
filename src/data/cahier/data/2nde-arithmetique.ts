import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-arithmetique (Arithmétique : multiples, diviseurs et nombres premiers). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-arithmetique-p0-s0": [
    { title: r`Objet d'étude de l'arithmétique`, prompt: r`L'arithmétique est la branche des mathématiques qui étudie principalement un certain type de nombres. Lequel ?`, type: "qcm", options: [r`Les nombres réels et les intervalles`, r`Les nombres entiers, leurs diviseurs et leurs restes`, r`Les figures du plan et de l'espace`, r`Les fonctions et leurs dérivées`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reste de la division euclidienne de 147 par 6`, prompt: r`En effectuant la division euclidienne de $147$ par $6$, quel reste obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître un multiple de 3`, prompt: r`Parmi les nombres suivants, lequel est divisible par $3$ ?`, type: "qcm", options: [r`$1\,234$`, r`$2\,345$`, r`$4\,152$`, r`$7\,031$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Définition d'un nombre premier`, prompt: r`Comment appelle-t-on un entier naturel strictement supérieur à $1$ qui possède exactement deux diviseurs positifs : $1$ et lui-même ?`, type: "short", answer: { type: "short", accepted: ["premier", "nombre premier", "un nombre premier"] }, difficulty: 1 },
    { title: r`Nombres premiers parmi quatre entiers`, prompt: r`Parmi les nombres suivants, lesquels sont des nombres premiers ?`, type: "multi", options: [r`$21$`, r`$23$`, r`$25$`, r`$29$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Division euclidienne d'un entier négatif`, prompt: r`La division euclidienne de $-37$ par $7$ s'écrit $-37 = 7q + r$ avec $q \in \mathbb{Z}$ et $0 \le r < 7$. Quel couple $(q\,;\,r)$ convient ?`, type: "qcm", options: [r`$(-5\,;\,-2)$`, r`$(-5\,;\,2)$`, r`$(-6\,;\,5)$`, r`$(-6\,;\,-5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reste de la division de -100 par 13`, prompt: r`Quel est le reste de la division euclidienne de $-100$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Le nombre 1 est-il premier ?`, prompt: r`Le nombre $1$ est-il un nombre premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 2 },
    { title: r`Facteurs premiers distincts de 84`, prompt: r`On décompose $84$ en produit de facteurs premiers. Combien de facteurs premiers distincts apparaissent dans cette décomposition ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Fraction irréductible obtenue par le PGCD`, prompt: r`La fraction $\frac{84}{126}$ est simplifiée en divisant numérateur et dénominateur par $\operatorname{PGCD}(84\,;\,126)$. Quelle fraction irréductible obtient-on ?`, type: "qcm", options: [r`$\frac{3}{2}$`, r`$\frac{2}{3}$`, r`$\frac{3}{4}$`, r`$\frac{5}{6}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de diviseurs positifs de 360`, prompt: r`Combien de diviseurs positifs l'entier $360$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 3 },
    { title: r`Combinaison linéaire éliminant n`, prompt: r`Pour éliminer $n$ entre $A = 3n+2$ et $B = 2n+1$, on cherche des entiers $u$ et $v$ tels que $uA + vB$ soit constant. Quelle égalité fait apparaître cette constante ?`, type: "qcm", options: [r`$2(3n+2)-3(2n+1)=1$`, r`$3(3n+2)-2(2n+1)=5n+4$`, r`$(3n+2)-(2n+1)=n+1$`, r`$2(3n+2)+3(2n+1)=12n+7$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Seul nombre premier pair`, prompt: r`Quel est le seul nombre premier $p$ qui soit pair ?`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 4 },
    { title: r`Reste de 3 puissance 2026 par 5`, prompt: r`Quel est le reste de la division euclidienne de $3^{2026}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`PPCM connaissant PGCD et produit`, prompt: r`Deux entiers strictement positifs $a$ et $b$ vérifient $\operatorname{PGCD}(a\,;\,b) = 6$ et $ab = 540$. Que vaut $\operatorname{PPCM}(a\,;\,b)$ ?`, type: "qcm", options: [r`$60$`, r`$534$`, r`$3\,240$`, r`$90$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Pourquoi 6x+15y=7 n'a pas de solution`, prompt: r`Pourquoi l'équation $6x + 15y = 7$ n'admet-elle aucune solution avec $x$ et $y$ entiers ?`, type: "qcm", options: [r`Parce que $6$ et $15$ sont tous les deux pairs`, r`Parce que $x$ et $y$ devraient être négatifs`, r`Parce que $7$ est un nombre premier`, r`Parce que $3$ divise $6x+15y$ pour tous entiers $x$ et $y$, mais $3$ ne divise pas $7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Affirmations d'arithmétique à trier`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $d$ divise $a$ et $b$, alors $d$ divise $a-b$`, r`Si $a$ divise $bc$, alors $a$ divise $b$ ou $a$ divise $c$`, r`Tout entier naturel supérieur ou égal à $2$ se décompose en produit de facteurs premiers, à l'ordre près`, r`Le nombre $1$ est un nombre premier`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Reste de 2 puissance 100 par 7`, prompt: r`Quel est le reste de la division euclidienne de $2^{100}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Diviseurs carrés parfaits d'un entier composé`, prompt: r`On considère l'entier $N = 2^4 \times 3^3 \times 5^2$. Combien de ses diviseurs positifs sont des carrés parfaits ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Simplifier la racine carrée de 180`, prompt: r`En décomposant $180$ en produit de facteurs premiers, simplifier $\sqrt{180}$ sous la forme $a\sqrt{b}$, où $a$ et $b$ sont des entiers positifs et $b$ est le plus petit possible. Donner l'expression obtenue.`, type: "expression", answer: { type: "expression", expected: "6*sqrt(5)" }, difficulty: 6 },
  ],
  "2nde-arithmetique-p1-s0": [
    { title: r`Reconnaître une divisibilité`, prompt: r`Parmi les quatre assertions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$5 \mid 12$`, r`$7 \mid 42$`, r`$8 \mid 30$`, r`$9 \mid 48$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminer le quotient avec un diviseur négatif`, prompt: r`Quel entier $k$ vérifie l'égalité $35 = (-5) \times k$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Tester une divisibilité par le reste`, prompt: r`Vrai ou faux : $6 \mid 45$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Diviseur universel de tout entier`, prompt: r`Pour tout entier relatif $n$, lequel des entiers suivants divise toujours $n$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$n+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître les diviseurs de 60`, prompt: r`Parmi les entiers suivants, lesquels sont des diviseurs de $60$ ?`, type: "multi", options: [r`$3$`, r`$4$`, r`$7$`, r`$15$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Compter des diviseurs dans un petit intervalle`, prompt: r`Combien d'entiers $n$ de l'intervalle $[-3\,;\,3]$ sont des diviseurs de $12$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Interpréter un reste non nul`, prompt: r`La division euclidienne de $78$ par $5$ s'écrit $78 = 5 \times 15 + 3$. Que peut-on en conclure ?`, type: "qcm", options: [r`$5 \mid 78$`, r`$5 \nmid 78$`, r`$78 \mid 5$`, r`$3 \mid 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Plus grand multiple avant 100`, prompt: r`Quel est le plus grand entier inférieur ou égal à $100$ qui est un multiple de $13$ ?`, type: "numeric", answer: { type: "numeric", value: 91 }, difficulty: 2 },
    { title: r`Repérer un non-multiple`, prompt: r`Parmi les nombres suivants, lequel n'est pas un multiple de $12$ ?`, type: "qcm", options: [r`$48$`, r`$60$`, r`$72$`, r`$80$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Diviseurs d'un entier négatif`, prompt: r`Parmi les entiers suivants, lesquels divisent $-36$ ?`, type: "multi", options: [r`$4$`, r`$6$`, r`$9$`, r`$8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Compter les multiples de 12 dans un intervalle centré`, prompt: r`Combien d'entiers relatifs $n$ vérifient $-50 \le n \le 50$ et $12 \mid n$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Traduire « 18 est un multiple de n »`, prompt: r`Soit $n$ un entier non nul. La proposition « $18$ est un multiple de $n$ » équivaut à :`, type: "qcm", options: [r`$n \mid 18$`, r`$18 \mid n$`, r`$n = 18k$ avec $k \in \mathbb{Z}$`, r`$18 = n + k$ avec $k \in \mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petit entier tel que 11 divise n² - 1`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $11 \mid (n^2 - 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Divisibilité de zéro`, prompt: r`Vrai ou faux : $12 \mid 0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Propriétés vraies pour tout entier`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$1 \mid n$ pour tout entier $n$`, r`$0 \mid n$ pour tout entier $n$`, r`$n \mid 0$ pour tout entier $n$ non nul`, r`$n \mid n$ pour tout entier $n$ non nul`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Compter des restes égaux à 3`, prompt: r`Pour combien d'entiers $n$ compris entre $1$ et $200$ le reste de la division euclidienne de $n$ par $7$ est-il égal à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 4 },
    { title: r`Parité du produit de deux entiers consécutifs`, prompt: r`Pour tout entier relatif $n$, que peut-on affirmer à propos de $n(n+1)$ ?`, type: "qcm", options: [r`$2$ ne divise jamais $n(n+1)$.`, r`$2$ divise $n(n+1)$ pour tout entier $n$.`, r`$2$ divise $n(n+1)$ seulement lorsque $n$ est pair.`, r`$2$ divise $n(n+1)$ seulement lorsque $n$ est impair.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Plus petit entier n tel que 7 divise n² + n - 2`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $7 \mid (n^2 + n - 2)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Compter les diviseurs d'un entier`, prompt: r`Combien d'entiers relatifs $n$ sont des diviseurs de $10$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Manipuler une divisibilité`, prompt: r`Soit $a$ et $b$ deux entiers avec $b \ne 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $b \mid a$, alors $-b \mid a$.`, r`Si $b \mid a$, alors $b \mid (-a)$.`, r`Si $b \mid a$, alors $b^2 \mid a$.`, r`Si $b \mid a$, alors $b \mid 2a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p1-s1": [
    { title: r`Appliquer la transitivité`, prompt: r`On sait que $4 \mid 12$ et que $12 \mid 60$. Quelle conclusion peut-on en déduire ?`, type: "qcm", options: [r`$4 \mid 60$`, r`$60 \mid 4$`, r`$12 \mid 4$`, r`$4 \nmid 60$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer un quotient d'une somme`, prompt: r`On sait que $5 \mid 35$ et $5 \mid 15$. Quel est le quotient de $35 + 15$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Antisymétrie : tester l'égalité`, prompt: r`Vrai ou faux : si $a \mid b$ et $b \mid a$ avec $a$ et $b$ non nuls, alors nécessairement $a = b$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Trouver un diviseur commun`, prompt: r`Parmi les nombres suivants, lequel divise à la fois $24$ et $36$ ?`, type: "qcm", options: [r`$5$`, r`$8$`, r`$12$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Combinaisons linéaires de deux multiples`, prompt: r`Soit $d$ un entier non nul tel que $d \mid a$ et $d \mid b$. Lesquels des nombres suivants sont nécessairement divisibles par $d$ ?`, type: "multi", options: [r`$a+b$`, r`$a-b$`, r`$2a+3b$`, r`$ab+1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grand diviseur commun de 15 et 25`, prompt: r`Quel est le plus grand entier strictement positif $d$ tel que $d \mid 15$ et $d \mid 25$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Passage au multiple par 2`, prompt: r`On sait que $a \mid b$. Laquelle des divisibilités suivantes est toujours vraie ?`, type: "qcm", options: [r`$a^2 \mid b$`, r`$a \mid 2b$`, r`$b \mid 2a$`, r`$2a \mid b$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les diviseurs positifs de 36`, prompt: r`Combien d'entiers strictement positifs divisent $36$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Passage au multiple et distracteurs`, prompt: r`Soit $a$ et $b$ deux entiers et $c$ un entier non nul. Si $a \mid b$, alors :`, type: "qcm", options: [r`$ac \mid bc$`, r`$a+c \mid b+c$`, r`$a \mid (b+c)$ pour tout entier $c$`, r`$c \mid ab$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vraies propriétés pour tous entiers`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous entiers $a$, $b$, $c$ non nuls ?`, type: "multi", options: [r`Si $a \mid b$, alors $a \mid (b+c)$ pour tout entier $c$.`, r`Si $a \mid b$ et $b \mid c$, alors $a \mid c$.`, r`Si $a \mid b$, alors $a \mid (b \times c)$.`, r`Si $a \mid b$ et $a \mid c$, alors $a \mid (b-c)$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Compter des entiers tels que 3 divise n + 2`, prompt: r`Combien y a-t-il d'entiers $n$ compris entre $11$ et $20$ tels que $3 \mid (n+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Éliminer le terme en trop`, prompt: r`On veut démontrer que $d \mid b$ sachant que $d \mid a$ et $d \mid (a+b)$. Quelle égalité utilise-t-on ?`, type: "qcm", options: [r`$b = (a+b) - a$`, r`$b = (a+b) + a$`, r`$d = (a+b) - b$`, r`$a = (a+b) + b$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Parité de n(n+3) : calcul pour n = 11`, prompt: r`Pour tout entier $n$, le produit $n(n+3)$ est pair. Pour $n = 11$, combien vaut $\dfrac{n(n+3)}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 77 }, difficulty: 4 },
    { title: r`Réflexivité de la divisibilité`, prompt: r`Vrai ou faux : pour tout entier $a$ non nul, on a $a \mid a$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Faire apparaître b par combinaison`, prompt: r`Soit $d$, $a$ et $b$ des entiers avec $d \ne 0$. Dans lesquelles des situations suivantes peut-on conclure que $d \mid b$ ?`, type: "multi", options: [r`$d \mid a$ et $d \mid (a+b)$`, r`$d \mid a$ et $d \mid (b-a)$`, r`$d \mid a$ et $d \mid ab$`, r`$d \mid (2a+b)$ et $d \mid a$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petit n tel que 12 divise n² - n`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $12 \mid (n^2 - n)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Divisibilité non garantie par bc + 1`, prompt: r`Soit $a$, $b$, $c$ des entiers avec $a \ne 0$. Laquelle des divisibilités suivantes n'est pas nécessairement vraie lorsque $a \mid b$ et $a \mid c$ ?`, type: "qcm", options: [r`$a \mid (b+c)$`, r`$a \mid (b-c)$`, r`$a \mid (2b+3c)$`, r`$a \mid (bc+1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Multiples communs de 5 et 7`, prompt: r`Combien d'entiers $n$ compris entre $1$ et $100$ vérifient à la fois $5 \mid (n+1)$ et $7 \mid (n+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Éliminer n pour obtenir une constante`, prompt: r`On suppose que $d$ est un entier strictement positif tel que $d \mid (2n+3)$ et $d \mid (n+1)$ pour un certain entier $n$. En combinant ces deux divisibilités, $d$ divise $2(n+1) - (2n+3) = -1$. Quelle est la valeur de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Synthèse des propriétés de divisibilité`, prompt: r`Soit $a$, $b$, $c$ des entiers non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \mid b$ et $b \mid a$, alors $a = b$ ou $a = -b$.`, r`Si $a \mid b$ et $b \mid c$, alors $c \mid a$.`, r`Si $a \mid b$, alors $a \mid (-b)$.`, r`Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$ et $a \mid (b-c)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p1-s2": [
    { title: r`Analyser la divisibilité d'un produit`, prompt: r`On sait que $6 \mid (2 \times 3)$. Que peut-on en conclure ?`, type: "qcm", options: [r`$6 \mid 2$ ou $6 \mid 3$`, r`$6 \mid 2$ et $6 \mid 3$`, r`$6$ ne divise ni $2$ ni $3$`, r`$6 \mid (2 + 3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Le piège du produit : vrai ou faux`, prompt: r`Vrai ou faux : si $a \mid bc$, alors $a \mid b$ ou $a \mid c$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Deux diviseurs ne donnent pas le produit`, prompt: r`On sait que $4 \mid 12$ et que $6 \mid 12$. Peut-on conclure que $24 \mid 12$ ?`, type: "qcm", options: [r`Oui, car $4$ et $6$ divisent $12$.`, r`Non, car $12$ n'est pas un multiple de $24$.`, r`Oui, car $4 \times 6 = 24$.`, r`Non, car $4 \times 6$ ne vaut pas $24$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petit multiple commun de 4 et 6`, prompt: r`Quel est le plus petit entier strictement positif divisible à la fois par $4$ et par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Test de divisibilités sur des produits`, prompt: r`Parmi les assertions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$9 \mid (3 \times 3)$`, r`$9 \mid 3$`, r`$6 \mid (4 \times 9)$`, r`$8 \mid (4 \times 6)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Compter les multiples communs jusqu'à 20`, prompt: r`Parmi les entiers $c$ tels que $1 \le c \le 20$, combien vérifient $4 \mid c$ et $6 \mid c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Repérer l'implication fausse`, prompt: r`Parmi les quatre affirmations suivantes, laquelle est fausse ?`, type: "qcm", options: [r`Si $a \mid b$, alors $a \mid bc$.`, r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`Si $a \mid b$ et $b \mid c$, alors $a \mid c$.`, r`Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de 60 dans la division par 24`, prompt: r`On a $4 \mid 60$ et $6 \mid 60$. En revanche, $24$ ne divise pas $60$. Quel est le reste de la division euclidienne de $60$ par $24$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Reconnaître l'affirmation vraie`, prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`Si $a \mid c$ et $b \mid c$, alors $ab \mid c$.`, r`Si $a \mid b$ et $b \mid c$, alors $a \mid c$.`, r`Si $a \mid b$, alors $b \mid a$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vraies affirmations sur les pièges`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe des entiers $a$, $b$, $c$ tels que $a \mid bc$ sans que $a \mid b$ ni $a \mid c$.`, r`Il existe des entiers $a$, $b$, $c$ tels que $a \mid c$ et $b \mid c$ sans que $ab \mid c$.`, r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`Si $a \mid b$, alors $a \mid bc$ pour tout entier $c$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Couples dont le produit est divisible par 6`, prompt: r`Combien de couples $(b\,;\,c)$ d'entiers de $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ vérifient $6 \mid bc$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Choisir un contre-exemple pour la division du produit`, prompt: r`Parmi les triplets suivants, lequel fournit un contre-exemple à l'affirmation « si $a \mid bc$, alors $a \mid b$ ou $a \mid c$ » ?`, type: "qcm", options: [r`$(a\,;\,b\,;\,c) = (6\,;\,4\,;\,5)$`, r`$(a\,;\,b\,;\,c) = (6\,;\,4\,;\,9)$`, r`$(a\,;\,b\,;\,c) = (6\,;\,12\,;\,3)$`, r`$(a\,;\,b\,;\,c) = (6\,;\,7\,;\,2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Entiers b tels que 6 divise 4b`, prompt: r`Combien d'entiers $b$ de $\{1\,;\,2\,;\,\ldots\,;\,30\}$ vérifient $6 \mid 4b$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Choisir un contre-exemple pour deux diviseurs`, prompt: r`Parmi les triplets suivants, lequel fournit un contre-exemple à l'affirmation « si $a \mid c$ et $b \mid c$, alors $ab \mid c$ » ?`, type: "qcm", options: [r`$(a\,;\,b\,;\,c) = (6\,;\,9\,;\,18)$`, r`$(a\,;\,b\,;\,c) = (4\,;\,6\,;\,24)$`, r`$(a\,;\,b\,;\,c) = (4\,;\,6\,;\,16)$`, r`$(a\,;\,b\,;\,c) = (4\,;\,6\,;\,30)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vraies propriétés autour des pièges`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \mid b$, alors $a \mid bc$.`, r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`$6 \mid (2 \times 3)$, mais $6$ ne divise ni $2$ ni $3$.`, r`$4 \mid 60$ et $6 \mid 60$, mais $24 \nmid 60$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Couples dont le produit est divisible par 8`, prompt: r`Combien de couples $(b\,;\,c)$ d'entiers de $\{1\,;\,2\,;\,\ldots\,;\,10\}$ vérifient $8 \mid bc$ sans que $8 \mid b$ ni $8 \mid c$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Analyser le cas a = 12, b = 15, c = 20`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$ pour tous entiers $a$, $b$, $c$.`, r`Si $a \mid c$ et $b \mid c$, alors $ab \mid c$ pour tous entiers $a$, $b$, $c$.`, r`Pour $a = 12$, $b = 15$ et $c = 20$, on a $a \mid bc$ sans que $a \mid b$ ni $a \mid c$.`, r`Pour $a = 12$, $b = 15$ et $c = 20$, on a $a \mid c$ et $b \mid c$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Plus petit entier au-delà de 100 non multiple de 24`, prompt: r`Quel est le plus petit entier strictement supérieur à $100$ divisible par $4$ et par $6$, mais pas par $24$ ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 5 },
    { title: r`Implication toujours vraie`, prompt: r`Soit $a$, $b$, $c$ trois entiers non nuls. Parmi les implications suivantes, laquelle est toujours vraie ?`, type: "qcm", options: [r`Si $a \mid c$ et $b \mid c$, alors $ab \mid c$.`, r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`Si $a \mid b$ et $b \mid c$, alors $a \mid c$.`, r`Si $ab \mid c$, alors $a^2 \mid c$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Divisibles par 4 et 6 sans l'être par 24`, prompt: r`Parmi les entiers $c$ suivants, lesquels vérifient $4 \mid c$ et $6 \mid c$ sans que $24 \mid c$ ?`, type: "multi", options: [r`$12$`, r`$24$`, r`$36$`, r`$48$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p2-s0": [
    { title: r`Reconnaître l'écriture d'une division euclidienne`, prompt: r`Parmi les quatre écritures suivantes, laquelle est celle de la division euclidienne de $187$ par $13$ ?`, type: "qcm", options: [r`$187 = 13 \times 14 + 5$`, r`$187 = 13 \times 15 - 8$`, r`$187 = 13 \times 13 + 18$`, r`$187 = 13 \times 16 - 21$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quotient de la division de $257$ par $9$`, prompt: r`Calculer le quotient de la division euclidienne de $257$ par $9$.`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 1 },
    { title: r`Reste de la division de $1000$ par $7$`, prompt: r`Quel est le reste de la division euclidienne de $1000$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Reste et diviseur : égalité impossible`, prompt: r`Vrai ou faux : dans une division euclidienne $a = bq + r$, le reste $r$ peut être égal au diviseur $b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Propriétés du quotient et du reste`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le reste $r$ de la division euclidienne de $a$ par $b$ vérifie $0 \le r < b$.`, r`Si $a$ est négatif, le quotient $q$ peut être négatif.`, r`Le couple $(q\,;\,r)$ est unique.`, r`Le reste $r$ peut être négatif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Division euclidienne d'un entier négatif`, prompt: r`Quel est le couple $(q\,;\,r)$ tel que $-100 = 7q + r$ avec $0 \le r < 7$ ?`, type: "qcm", options: [r`$(-14\,;\,-2)$`, r`$(-15\,;\,5)$`, r`$(-15\,;\,-5)$`, r`$(-14\,;\,2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de la division de $-2024$ par $17$`, prompt: r`Quel est le reste de la division euclidienne de $-2024$ par $17$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Vérifier une écriture avec reste positif`, prompt: r`Vrai ou faux : l'égalité $-7 = 3 \times (-3) + 2$ est l'écriture de la division euclidienne de $-7$ par $3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Cas particuliers du théorème`, prompt: r`Soit $a$ un entier et $b$ un entier naturel non nul. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0 \le a < b$, alors le quotient de la division euclidienne de $a$ par $b$ est $0$ et le reste est $a$.`, r`Si le reste est $0$, alors $b$ divise $a$.`, r`Pour $a = -7$ et $b = 3$, on a $q = -2$ et $r = -1$.`, r`Le quotient $q$ est toujours positif ou nul.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Retrouver le dividende`, prompt: r`La division euclidienne d'un entier $a$ par $13$ a pour quotient $7$ et pour reste $5$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 3 },
    { title: r`Reste de $n+10$ modulo $7$`, prompt: r`Soit $n$ un entier dont la division euclidienne par $7$ a pour reste $5$. Quel est le reste de la division euclidienne de $n+10$ par $7$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reste du triple modulo $11$`, prompt: r`Soit $n$ un entier dont la division euclidienne par $11$ a pour reste $7$. Quel est le reste de la division euclidienne de $3n$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Reste de l'opposé modulo $8$`, prompt: r`Le reste de la division euclidienne de $a$ par $8$ est $5$. Quel est le reste de la division euclidienne de $-a$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Parité d'un entier dont le reste vaut $4$`, prompt: r`Soit $a$ un entier dont la division euclidienne par $6$ a pour reste $4$. Le nombre $a$ est-il divisible par $2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés d'un entier dont le reste vaut $3$ modulo $5$`, prompt: r`Soit $a$ un entier dont la division euclidienne par $5$ a pour reste $3$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a + 2$ est divisible par $5$.`, r`$2a$ a pour reste $1$ dans la division euclidienne par $5$.`, r`$a^2$ a pour reste $4$ dans la division euclidienne par $5$.`, r`$a + 3$ est divisible par $5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit entier vérifiant deux restes imposés`, prompt: r`Quel est le plus petit entier naturel $n$ dont la division euclidienne par $7$ a pour reste $3$ et dont la division euclidienne par $9$ a pour reste $5$ ?`, type: "numeric", answer: { type: "numeric", value: 59 }, difficulty: 4 },
    { title: r`Ramener un reste trop grand dans le bon intervalle`, prompt: r`On donne $a = 17 \times 25 + 23$. Quel est le reste de la division euclidienne de $a$ par $17$ ?`, type: "qcm", options: [r`$23$`, r`$5$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Quotient de la division de $-1000$ par $13$`, prompt: r`Quel est le quotient de la division euclidienne de $-1000$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: -77 }, difficulty: 5 },
    { title: r`Nombre de couples quotient-reste`, prompt: r`Soit $a$ un entier et $b$ un entier naturel non nul. Combien de couples $(q\,;\,r)$ d'entiers vérifient $a = bq + r$ et $0 \le r < b$ ?`, type: "qcm", options: [r`aucun couple`, r`exactement deux couples`, r`une infinité de couples`, r`exactement un couple`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Restes par $12$, par $6$ et par $3$`, prompt: r`Soit $n$ un entier. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le reste de la division euclidienne de $n$ par $4$ appartient à $\{0\,;\,1\,;\,2\,;\,3\}$.`, r`Si le reste de la division euclidienne de $n$ par $12$ est $7$, alors le reste de la division euclidienne de $n$ par $3$ est $1$.`, r`Si le reste de la division euclidienne de $n$ par $6$ est $4$, alors le reste de la division euclidienne de $n$ par $3$ est $1$.`, r`Si le reste de la division euclidienne de $n$ par $3$ est $1$, alors le reste de la division euclidienne de $n$ par $6$ est $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p2-s1": [
    { title: r`Écriture d'un entier impair`, prompt: r`Tout entier impair s'écrit, pour un certain entier $k$ :`, type: "qcm", options: [r`$2k$`, r`$2k+1$`, r`$2k+2$`, r`$3k+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de formes selon le reste modulo $3$`, prompt: r`Lorsqu'on écrit un entier $n$ sous la forme $n = 3k + r$ avec $0 \le r < 3$, combien de valeurs différentes le reste $r$ peut-il prendre ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Écriture d'un entier pair`, prompt: r`Vrai ou faux : tout entier pair s'écrit $2k$ pour un certain entier $k$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Écritures par les restes et carrés`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout entier s'écrit $2k$ ou $2k+1$ avec $k \in \mathbb{Z}$.`, r`Tout entier s'écrit $3k$, $3k+1$ ou $3k+2$ avec $k \in \mathbb{Z}$.`, r`Le carré d'un entier est toujours de la forme $4k$ avec $k \in \mathbb{N}$.`, r`Un entier de la forme $4k+3$ n'est jamais le carré d'un entier.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reconnaître une forme $3k+2$`, prompt: r`Parmi les nombres suivants, lequel s'écrit $3k+2$ avec $k$ entier ?`, type: "qcm", options: [r`$14$`, r`$15$`, r`$16$`, r`$18$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste modulo $4$ d'un nombre $4k+3$`, prompt: r`Un entier $n$ s'écrit $n = 4k + 3$ avec $k \in \mathbb{Z}$. Quel est le reste de la division euclidienne de $n$ par $4$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Carré d'un entier pair modulo $4$`, prompt: r`Soit $n$ un entier pair. Quel est le reste de la division euclidienne de $n^2$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Parité du produit de deux impairs`, prompt: r`Si $a$ et $b$ sont deux entiers impairs, le produit $ab$ est-il impair ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Parités et divisibilités`, prompt: r`Soit $n$ un entier. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $n$ est pair, alors $n^2$ est divisible par $4$.`, r`Si $n$ est impair, alors $n^2$ est impair.`, r`Le produit de deux entiers consécutifs est pair.`, r`La somme de deux entiers impairs est impaire.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de restes possibles d'un carré modulo $4$`, prompt: r`Lorsque $n$ parcourt $\mathbb{Z}$, combien de valeurs différentes le reste de la division euclidienne de $n^2$ par $4$ peut-il prendre ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Restes possibles d'un carré modulo $8$`, prompt: r`L'ensemble des restes possibles de la division euclidienne de $n^2$ par $8$, lorsque $n$ parcourt $\mathbb{Z}$, est :`, type: "qcm", options: [r`$\{0\,;\,1\,;\,2\,;\,3\}$`, r`$\{0\,;\,1\,;\,4\}$`, r`$\{0\,;\,1\,;\,2\,;\,4\}$`, r`$\{0\,;\,1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Carré d'un entier dont le reste vaut $2$ modulo $3$`, prompt: r`Soit $n$ un entier dont la division euclidienne par $3$ a pour reste $2$. Quel est le reste de la division euclidienne de $n^2$ par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Somme de trois entiers consécutifs`, prompt: r`La somme de trois entiers consécutifs est-elle toujours divisible par $3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Carrés et restes modulo $3$`, prompt: r`Soit $n$ un entier. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $n = 3k+1$, alors $n^2$ s'écrit $3k'+1$ pour un certain entier $k'$.`, r`Si $n = 3k+2$, alors $n^2$ a pour reste $1$ dans la division euclidienne par $3$.`, r`Aucun carré d'entier n'est de la forme $3k+2$.`, r`Si $n^2$ a pour reste $1$ dans la division euclidienne par $3$, alors $n$ a pour reste $1$ dans la division euclidienne par $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $n^2-1$ modulo $8$ pour $n$ impair`, prompt: r`Soit $n$ un entier impair. Quel est le reste de la division euclidienne de $n^2 - 1$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Nombre de restes possibles d'un cube modulo $9$`, prompt: r`Lorsque $n$ parcourt $\mathbb{Z}$, combien de valeurs différentes le reste de la division euclidienne de $n^3$ par $9$ peut-il prendre ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$9$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Reste de $2^{2025}$ modulo $3$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2025}$ par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Parité de $n^2+n$`, prompt: r`Pour tout entier $n$, le nombre $n^2+n$ est-il pair ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Produits, parités et somme de quatre entiers`, prompt: r`Soit $n$ un entier. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le produit de trois entiers consécutifs est divisible par $6$.`, r`Le produit de deux entiers consécutifs est divisible par $2$.`, r`Les nombres $n^2$ et $n$ ont la même parité.`, r`La somme de quatre entiers consécutifs est divisible par $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Carré d'un entier pair non divisible par $4$`, prompt: r`Soit $n$ un entier pair qui n'est pas divisible par $4$. Quel est le reste de la division euclidienne de $n^2$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p3-s0": [
    { title: r`Reste de 2025 par 7`, prompt: r`Quel est le reste de la division euclidienne de $2025$ par $7$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reste de 3 puissance 10 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $3^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Congruence avec un entier négatif`, prompt: r`Vrai ou faux : $-1 \equiv 8 \pmod{9}$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Définition de la congruence`, prompt: r`Soit $n$ un entier tel que $n \ge 1$ et $a$, $b$ deux entiers. La relation $a \equiv b \pmod{n}$ signifie que :`, type: "qcm", options: [r`$n$ divise $a + b$`, r`$n$ divise $ab$`, r`$n$ divise $a - b$`, r`le reste de la division de $a$ par $n$ est égal à $b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quatre congruences à vérifier`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$25 \equiv 4 \pmod{7}$`, r`$-3 \equiv 7 \pmod{10}$`, r`$48 \equiv 2 \pmod{5}$`, r`$12 \equiv 2 \pmod{4}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Chiffre des unités de 3 puissance 2025`, prompt: r`Quel est le chiffre des unités de $3^{2025}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Reste de 10 puissance 100 modulo 9`, prompt: r`Quel est le reste de la division euclidienne de $10^{100}$ par $9$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$4$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de 2 puissance 100 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^{100}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Peut-on simplifier par 3 modulo 6 ?`, prompt: r`On a $2 \times 3 \equiv 4 \times 3 \pmod{6}$. Peut-on simplifier par $3$ pour en déduire $2 \equiv 4 \pmod{6}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Propriétés des congruences`, prompt: r`Soit $n \ge 1$ et $a$, $b$, $c$, $d$, $k$ des entiers. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors $ac \equiv bd \pmod{n}$.`, r`Si $a \equiv b \pmod{n}$, alors $a + k \equiv b + k \pmod{n}$.`, r`Si $a \equiv b \pmod{n}$, alors $ka \equiv kb \pmod{n}$.`, r`Si $ac \equiv bc \pmod{n}$, alors $a \equiv b \pmod{n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de 3 puissance 2025 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $3^{2025}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Plus grand diviseur universel de n cube moins n`, prompt: r`Quel est le plus grand entier qui divise $n^3 - n$ pour tout entier $n$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Chiffre des unités de 7 puissance 2024`, prompt: r`Quel est le chiffre des unités de $7^{2024}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Carré d'un entier impair modulo 4`, prompt: r`Si $n$ est un entier impair, quel est le reste de la division euclidienne de $n^2$ par $4$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les carrés modulo n`, prompt: r`Soit $n \ge 1$ et $a$, $b$ des entiers. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$.`, r`Si $a^2 \equiv b^2 \pmod{n}$, alors $a \equiv b \pmod{n}$.`, r`$a \equiv b \pmod{n}$ si et seulement si $a$ et $b$ ont le même reste dans la division euclidienne par $n$.`, r`Si $a \equiv b \pmod{n}$, alors $a - b \equiv 0 \pmod{n}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Somme des puissances 2025 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $1^{2025} + 2^{2025} + 3^{2025} + 4^{2025}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Reste de 2 puissance 2025 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $2^{2025}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Reste de 3 puissance 2024 modulo 17`, prompt: r`Quel est le reste de la division euclidienne de $3^{2024}$ par $17$ ?`, type: "qcm", options: [r`$1$`, r`$8$`, r`$15$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Carrés parfaits et congruences`, prompt: r`Parmi les nombres suivants, lesquels ne peuvent pas être le carré d'un entier ? (On pourra examiner leurs restes modulo $4$, $8$ ou $16$.)`, type: "multi", options: [r`$2023$`, r`$2024$`, r`$2025$`, r`$2026$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Reste de la somme des factorielles modulo 15`, prompt: r`On pose $N = 1! + 2! + 3! + \cdots + 100!$. Quel est le reste de la division euclidienne de $N$ par $15$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s0": [
    { title: r`Reconnaître un nombre premier`, prompt: r`Parmi les nombres suivants, lequel est premier ?`, type: "qcm", options: [r`$21$`, r`$27$`, r`$29$`, r`$33$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de diviseurs d'un nombre premier`, prompt: r`Combien de diviseurs positifs possède un nombre premier $p$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`L'entier 1 est-il premier ?`, prompt: r`L'entier $n = 1$ est-il un nombre premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Trouver le nombre non premier`, prompt: r`Lequel de ces entiers n'est pas un nombre premier ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$17$`, r`$13$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quatre entiers à tester`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$23$`, r`$39$`, r`$43$`, r`$51$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compter les nombres premiers jusqu'à 20`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $20$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Définition exacte d'un nombre premier`, prompt: r`Un entier $n \ge 2$ est un nombre premier si et seulement si :`, type: "qcm", options: [r`il est impair`, r`il possède exactement deux diviseurs positifs : $1$ et lui-même`, r`il est divisible par $1$ et par lui-même`, r`il possède au moins trois diviseurs positifs`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Le plus petit entier non premier`, prompt: r`Quel est le plus petit entier $n \ge 2$ qui n'est pas un nombre premier ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Parité d'un nombre premier`, prompt: r`Vrai ou faux : tout nombre premier strictement supérieur à $2$ est impair. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Premières propriétés des nombres premiers`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un nombre premier possède exactement deux diviseurs positifs.`, r`Si $p$ est premier et $p = ab$ avec $a$ et $b$ entiers positifs, alors $a = 1$ ou $b = 1$.`, r`Tout entier $n \ge 2$ est soit premier, soit possède un diviseur $d$ tel que $2 \le d \le n - 1$.`, r`Si un entier $n \ge 2$ n'est pas premier, alors $n$ est pair.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Diviseurs du carré d'un nombre premier`, prompt: r`Soit $p$ un nombre premier. Combien de diviseurs positifs possède $p^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Diviseurs du produit de deux nombres premiers distincts`, prompt: r`Soit $p$ et $q$ deux nombres premiers distincts. Combien de diviseurs positifs possède le produit $pq$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Premier nombre premier après 100`, prompt: r`Quel est le plus petit nombre premier strictement supérieur à $100$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 4 },
    { title: r`Trois diviseurs pour le carré d'un premier`, prompt: r`Vrai ou faux : pour tout nombre premier $p$, le nombre $p^2$ possède exactement trois diviseurs positifs. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nombres premiers autour de 120`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$113$`, r`$119$`, r`$127$`, r`$133$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Combien de premiers p tels que p carré plus 1 soit premier`, prompt: r`Combien existe-t-il de nombres premiers $p$ tels que $p^2 + 1$ soit un nombre premier ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reconnaître un entier à trois diviseurs`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie pour tout entier $n \ge 2$ ?`, type: "qcm", options: [r`Si $n$ n'est pas premier, alors $n$ possède exactement trois diviseurs positifs.`, r`Si $n$ possède exactement trois diviseurs positifs, alors $n$ est le carré d'un nombre premier.`, r`Tout entier impair $n \ge 3$ est premier.`, r`Si $n$ n'est divisible par aucun nombre premier $p \le 10$, alors $n$ est premier.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Nombres premiers autour de 200`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$191$`, r`$201$`, r`$213$`, r`$199$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Un nombre premier est-il décomposable ?`, prompt: r`Un nombre premier peut-il être le produit de deux entiers strictement supérieurs à $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Plus petit premier p tel que p, p plus 2 et p plus 6 soient premiers`, prompt: r`Quel est le plus petit nombre premier $p$ tel que $p + 2$ et $p + 6$ soient aussi des nombres premiers ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s1": [
    { title: r`Le plus petit nombre premier`, prompt: r`Quel est le plus petit nombre premier ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de nombres premiers pairs`, prompt: r`Combien existe-t-il de nombres premiers pairs $p$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Zéro est-il premier ?`, prompt: r`Vrai ou faux : $0$ est un nombre premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Compter les nombres premiers inférieurs à 10`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $10$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premiers constats sur les nombres premiers`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$0$ n'est pas un nombre premier.`, r`$1$ n'est pas un nombre premier.`, r`$2$ est le seul nombre premier pair.`, r`Tout nombre entier impair est premier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de nombres premiers inférieurs à 50`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Trouver un nombre premier entre 50 et 100`, prompt: r`Parmi les nombres suivants, lequel est premier ?`, type: "qcm", options: [r`$57$`, r`$89$`, r`$91$`, r`$87$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Plus grand nombre premier inférieur à 50`, prompt: r`Quel est le plus grand nombre premier inférieur à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 47 }, difficulty: 2 },
    { title: r`Le nombre 2 est-il un nombre premier pair ?`, prompt: r`Vrai ou faux : $2$ est un nombre premier pair. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Nombres premiers entre 30 et 60`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$31$`, r`$41$`, r`$49$`, r`$59$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de nombres premiers inférieurs à 100`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $100$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Repérer le nombre non premier autour de 80`, prompt: r`Parmi les nombres suivants, lequel n'est pas premier ?`, type: "qcm", options: [r`$93$`, r`$67$`, r`$71$`, r`$79$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombres premiers impairs inférieurs à 20`, prompt: r`Parmi les nombres premiers inférieurs à $20$, combien sont impairs ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Parité des nombres composés`, prompt: r`Vrai ou faux : tout entier pair strictement supérieur à $2$ n'est pas un nombre premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nombres premiers entre 80 et 100`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$83$`, r`$91$`, r`$97$`, r`$99$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombres premiers inférieurs à 100 se terminant par 9`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $100$ dont le chiffre des unités est égal à $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Repérer l'affirmation vraie sur les nombres premiers`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Il existe un nombre premier pair autre que $2$.`, r`Tout entier impair supérieur à $1$ est premier.`, r`La somme de deux nombres premiers pairs est un nombre premier.`, r`Tout nombre premier supérieur à $2$ s'écrit $2k + 1$ avec $k$ un entier naturel non nul.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Premier nombre premier après 50`, prompt: r`Quel est le plus petit nombre premier strictement supérieur à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 53 }, difficulty: 5 },
    { title: r`Deux nombres premiers consécutifs`, prompt: r`Vrai ou faux : $2$ et $3$ sont les deux seuls nombres premiers consécutifs (c'est-à-dire qui se suivent). Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
    { title: r`Nombres premiers dans les années 70`, prompt: r`Combien existe-t-il de nombres premiers inférieurs à $100$ dont le chiffre des dizaines est égal à $7$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s2": [
    { title: r`Ce qu'affirme le lemme`, prompt: r`Soit $n \ge 2$ un entier. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$n$ possède au moins un diviseur premier.`, r`$n$ possède exactement un diviseur premier.`, r`Si $n$ est impair, $n$ ne possède aucun diviseur premier.`, r`$n$ possède un diviseur premier strictement supérieur à $n$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit diviseur premier de 15`, prompt: r`Quel est le plus petit diviseur premier de $15$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vrai ou faux sur le lemme`, prompt: r`Vrai ou faux : tout entier $n \ge 2$ possède au moins un diviseur premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Plus petit diviseur premier de 49`, prompt: r`Quel est le plus petit diviseur premier de $49$ ?`, type: "qcm", options: [r`$1$`, r`$7$`, r`$49$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Diviseurs premiers de 60`, prompt: r`Parmi les nombres suivants, lesquels sont des diviseurs premiers de $60$ ?`, type: "multi", options: [r`$2$`, r`$3$`, r`$5$`, r`$6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus petit diviseur premier de 91`, prompt: r`Quel est le plus petit diviseur premier de $91$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Pourquoi le plus petit diviseur est-il premier ?`, prompt: r`Dans la démonstration du lemme, on considère l'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$ et on note $p$ le plus petit d'entre eux. Pourquoi $p$ est-il premier ?`, type: "qcm", options: [r`Parce que si $p = ab$ avec $1 < a < p$, alors $a$ divise $n$ et contredit la minimalité de $p$.`, r`Parce que $p$ est impair.`, r`Parce que $p$ divise $n$.`, r`Parce que $n$ est premier.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grand diviseur premier de 42`, prompt: r`Quel est le plus grand diviseur premier de $42$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Diviseur premier de 8`, prompt: r`Quel est le seul diviseur premier de $8$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`Conséquences du lemme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout entier $n \ge 2$ possède au moins un diviseur premier.`, r`Le plus petit diviseur supérieur ou égal à $2$ d'un entier $n \ge 2$ est un nombre premier.`, r`Tout entier $n \ge 2$ possède un diviseur premier impair.`, r`Si $n \ge 2$ n'est pas premier, alors $n$ possède un diviseur premier strictement inférieur à $n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus petit diviseur premier de 323`, prompt: r`Quel est le plus petit diviseur premier de $323$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Nombre de diviseurs premiers de 210`, prompt: r`Combien de diviseurs premiers (distincts) possède le nombre $210$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$4$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus petit composé dont le plus petit diviseur premier est 5`, prompt: r`Quel est le plus petit entier composé dont le plus petit diviseur premier est $5$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Diviseur premier d'un nombre premier`, prompt: r`Un nombre premier $p$ possède-t-il un diviseur premier autre que lui-même ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Décomposition en produit de nombres premiers`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout entier $n \ge 2$ s'écrit comme produit de nombres premiers.`, r`Le plus petit diviseur strictement supérieur à $1$ d'un entier $n \ge 2$ est premier.`, r`Si les seuls diviseurs premiers de $n$ sont $2$ et $3$, alors $n = 6$.`, r`Tout entier $n \ge 2$ possède au moins un diviseur premier.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petit composé dont le plus petit diviseur premier est 7`, prompt: r`Quel est le plus petit entier composé dont le plus petit diviseur premier est $7$ ?`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 4 },
    { title: r`Plus petit diviseur premier de 1023`, prompt: r`Quel est le plus petit diviseur premier de $1023$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Diviseurs premiers de 100 factorielle`, prompt: r`Combien de diviseurs premiers (distincts) possède le nombre $100! = 1 \times 2 \times \cdots \times 100$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Quatre entiers consécutifs composés`, prompt: r`Quel est le plus petit entier $n$ tel que les quatre entiers $n$, $n + 1$, $n + 2$ et $n + 3$ soient tous composés (c'est-à-dire non premiers) ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
    { title: r`Propriété du plus petit diviseur premier`, prompt: r`Soit $n \ge 2$ un entier et $p$ le plus petit nombre premier qui divise $n$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$p^2 \le n$`, r`$p \le \sqrt{n}$`, r`$p = n$`, r`Si $n$ est composé, alors $p^2 \le n$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s3": [
    { title: r`Condition d'arrêt du test de primalité`, prompt: r`Pour savoir si un entier $n \ge 2$ est premier, il suffit de tester sa divisibilité par les nombres premiers $p$ tels que :`, type: "qcm", options: [r`$p \le n$`, r`$p^2 \le n$`, r`$p \le n/2$`, r`$p^2 \ge n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grand diviseur premier à tester pour 97`, prompt: r`Pour montrer que $97$ est premier, on teste les nombres premiers $p$ tels que $p^2 \le 97$. Quel est le plus grand d'entre eux ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Tester 97`, prompt: r`Vrai ou faux : pour montrer que $97$ est premier, il suffit de tester les nombres premiers $2$, $3$, $5$ et $7$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Le nombre 87 est-il premier ?`, prompt: r`Le nombre $87$ est-il un nombre premier ?`, type: "qcm", options: [r`Non, il est divisible par $7$.`, r`Non, il est divisible par $11$.`, r`Non, il est divisible par $3$.`, r`Oui, $87$ est premier.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quatre nombres à tester`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$61$`, r`$87$`, r`$91$`, r`$97$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Borne du test pour montrer qu'un nombre est composé`, prompt: r`Pour démontrer qu'un entier $n \ge 2$ n'est pas premier, il suffit de trouver un diviseur premier $p$ de $n$ tel que :`, type: "qcm", options: [r`$p \ge \sqrt{n}$`, r`$p = n$`, r`$p \le n/3$`, r`$p \le \sqrt{n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus petit premier dont le carré dépasse 100`, prompt: r`Quel est le plus petit nombre premier $p$ tel que $p^2 > 100$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Plus grand nombre premier à tester pour 143`, prompt: r`Pour savoir si $143$ est premier, on teste les nombres premiers $p$ tels que $p^2 \le 143$. Quel est le plus grand d'entre eux ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Le nombre 91 est-il premier ?`, prompt: r`Vrai ou faux : $91$ est un nombre premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Nombres premiers entre 100 et 135`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$101$`, r`$111$`, r`$121$`, r`$131$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Plus grand nombre premier à tester pour 197`, prompt: r`Pour savoir si $197$ est premier, on teste les nombres premiers $p$ tels que $p^2 \le 197$. Quel est le plus grand d'entre eux ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Reconnaître le bon critère de primalité`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie pour tout entier $n \ge 2$ ?`, type: "qcm", options: [r`Si $n$ n'est divisible par aucun nombre premier $p$ tel que $p^2 \le n$, alors $n$ est premier.`, r`Pour montrer que $n$ est premier, il faut tester tous les entiers de $2$ à $n - 1$.`, r`Si $n$ possède un diviseur $d$ tel que $2 \le d \le \sqrt{n}$, alors $n$ est premier.`, r`Tout nombre composé $n$ possède un diviseur premier $p$ tel que $p \ge \sqrt{n}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Diviseurs premiers testés pour 97`, prompt: r`Pour montrer que $97$ est premier, on teste les nombres premiers $2$, $3$, $5$ et $7$. Combien de ces nombres divisent $97$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Diviseur premier inférieur à la racine`, prompt: r`Vrai ou faux : si $n \ge 2$ possède un diviseur premier $p$ tel que $p \le \sqrt{n}$, alors $n$ n'est pas premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nombres premiers entre 160 et 190`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$163$`, r`$169$`, r`$173$`, r`$187$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus petit diviseur premier de 2047`, prompt: r`Le nombre $2047 = 2^{11} - 1$ est composé. Quel est son plus petit diviseur premier ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 4 },
    { title: r`Plus petit premier dont le carré dépasse 1000`, prompt: r`Quel est le plus petit nombre premier $p$ tel que $p^2 > 1000$ ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 5 },
    { title: r`Nombre de tests pour montrer que 211 est premier`, prompt: r`Combien de nombres premiers faut-il tester au maximum pour montrer que $211$ est premier ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Nombres premiers dont le carré est inférieur à 500`, prompt: r`Combien existe-t-il de nombres premiers $p$ tels que $p^2 \le 500$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Bilan sur le test de primalité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier $n \ge 2$ est composé si et seulement s'il possède un diviseur premier $p$ tel que $p \le \sqrt{n}$.`, r`Pour tester la primalité de $n$, il suffit de tester les nombres premiers $p$ tels que $p^2 \le n$.`, r`Si $n = ab$ avec $2 \le a \le b$, alors $a \le \sqrt{n}$.`, r`Si $n$ est composé, alors $n$ possède un diviseur premier $p$ tel que $p \ge \sqrt{n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s4": [
    { title: r`Première étape du crible d'Ératosthène`, prompt: r`Dans le crible d'Ératosthène, on conserve $2$ puis on raye :`, type: "qcm", options: [r`tous les nombres impairs`, r`tous les multiples de $2$ autres que $2$`, r`tous les multiples de $3$`, r`tous les nombres premiers`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier nombre rayé par le crible`, prompt: r`Dans le crible d'Ératosthène, quel est le plus petit nombre $n \ge 2$ qui est rayé (c'est-à-dire le plus petit nombre composé) ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Raye-t-on le nombre 2 ?`, prompt: r`Vrai ou faux : dans le crible d'Ératosthène, on raye le nombre $2$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Premier nombre conservé après 2`, prompt: r`Dans le crible d'Ératosthène, après avoir conservé $2$ et rayé tous les autres multiples de $2$, quel est le premier nombre qui reste non rayé ?`, type: "qcm", options: [r`$3$`, r`$1$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombres rayés jusqu'à 30`, prompt: r`Dans le crible d'Ératosthène jusqu'à $30$, quels nombres sont rayés (c'est-à-dire ne sont pas premiers) ?`, type: "multi", options: [r`$9$`, r`$15$`, r`$17$`, r`$25$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Nombre de nombres premiers jusqu'à 30`, prompt: r`Combien existe-t-il de nombres premiers inférieurs ou égaux à $30$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Où arrêter le crible jusqu'à 100 ?`, prompt: r`Dans le crible d'Ératosthène jusqu'à $100$, quels nombres premiers suffit-il de considérer pour que tous les nombres composés soient rayés ?`, type: "qcm", options: [r`$2$, $3$, $5$, $7$, $11$`, r`$2$, $3$, $5$, $7$`, r`$2$, $3$, $5$, $7$, $11$, $13$`, r`tous les nombres premiers inférieurs à $100$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de nombres rayés jusqu'à 50`, prompt: r`Dans le crible d'Ératosthène jusqu'à $50$, combien de nombres sont rayés ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 2 },
    { title: r`Faut-il rayer les multiples de 11 jusqu'à 100 ?`, prompt: r`Vrai ou faux : dans le crible d'Ératosthène jusqu'à $100$, il est inutile de rayer les multiples de $11$ autres que $11$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Nombres qui restent jusqu'à 50`, prompt: r`Dans le crible d'Ératosthène jusqu'à $50$, quels nombres restent non rayés à la fin ?`, type: "multi", options: [r`$2$`, r`$39$`, r`$41$`, r`$49$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nombre de nombres rayés jusqu'à 60`, prompt: r`Dans le crible d'Ératosthène jusqu'à $60$, combien de nombres sont rayés ?`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 3 },
    { title: r`Critère d'arrêt du crible`, prompt: r`Dans le crible d'Ératosthène jusqu'à une borne $N$, on peut s'arrêter dès que le nombre premier $p$ que l'on vient de conserver vérifie :`, type: "qcm", options: [r`$p \ge N/2$`, r`$p^2 < N$`, r`$p^2 > N$`, r`$p = N$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Première étape qui raye 77`, prompt: r`Dans le crible d'Ératosthène, par lequel des nombres premiers $2$, $3$, $5$ ou $7$ le nombre $77$ est-il rayé pour la première fois ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Le nombre 1 figure-t-il dans le crible ?`, prompt: r`Le nombre $1$ figure-t-il dans la liste des entiers que l'on écrit au départ du crible d'Ératosthène ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Nombres qui restent jusqu'à 60`, prompt: r`Dans le crible d'Ératosthène jusqu'à $60$, quels nombres restent non rayés à la fin ?`, type: "multi", options: [r`$51$`, r`$43$`, r`$53$`, r`$57$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Nombre total de nombres rayés jusqu'à 100`, prompt: r`Dans le crible d'Ératosthène jusqu'à $100$, combien de nombres sont rayés au total ?`, type: "numeric", answer: { type: "numeric", value: 74 }, difficulty: 4 },
    { title: r`Nombres rayés à l'étape du 7 jusqu'à 100`, prompt: r`Dans le crible d'Ératosthène jusqu'à $100$, combien de nombres sont rayés lors de l'étape du $7$ (c'est-à-dire les multiples de $7$ qui n'ont pas encore été rayés par $2$, $3$ ou $5$) ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Nombres rayés à l'étape du 5 jusqu'à 100`, prompt: r`Dans le crible d'Ératosthène jusqu'à $100$, combien de nombres sont rayés lors de l'étape du $5$ (c'est-à-dire les multiples de $5$ autres que $5$ qui n'ont pas encore été rayés par $2$ ou $3$) ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Où arrêter le crible jusqu'à 120 ?`, prompt: r`On effectue le crible d'Ératosthène jusqu'à $N = 120$. Jusqu'à quel nombre premier convient-il de poursuivre pour être certain d'avoir rayé tous les nombres composés ?`, type: "qcm", options: [r`$7$`, r`$11$`, r`$13$`, r`$17$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Bilan sur le crible d'Ératosthène`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans le crible jusqu'à $N$, on peut arrêter le crible dès que $p^2 > N$.`, r`Tout nombre composé $n$ tel que $2 \le n \le N$ est rayé par le crible jusqu'à $N$.`, r`Le nombre $0$ reste non rayé à la fin du crible.`, r`Les nombres qui restent à la fin sont exactement les nombres premiers inférieurs ou égaux à $N$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p4-s5": [
    { title: r`Contradiction dans la preuve d'Euclide`, prompt: r`Dans la démonstration du théorème d'Euclide, on suppose par l'absurde qu'il n'existe qu'un nombre fini de nombres premiers $p_1, \ldots, p_r$ et on pose $N = p_1 p_2 \cdots p_r + 1$. Quelle contradiction obtient-on ?`, type: "qcm", options: [r`$N$ est pair.`, r`Un nombre premier divise $1$.`, r`$N = 1$.`, r`$p_1$ divise $N$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer 2 fois 3 fois 5 fois 7 plus 1`, prompt: r`Calculer $N = 2 \times 3 \times 5 \times 7 + 1$.`, type: "numeric", answer: { type: "numeric", value: 211 }, difficulty: 1 },
    { title: r`Le nombre N d'Euclide est-il toujours premier ?`, prompt: r`Vrai ou faux : la démonstration d'Euclide montre que le nombre $N = p_1 p_2 \cdots p_r + 1$ est premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Pourquoi le nombre premier q divise-t-il 1 ?`, prompt: r`Dans la démonstration du théorème d'Euclide, le nombre premier $q$ divise $N = p_1 p_2 \cdots p_r + 1$. Pourquoi en déduit-on que $q$ divise $1$ ?`, type: "qcm", options: [r`Parce que $q$ divise $N$ et $q$ divise $p_1 p_2 \cdots p_r$, donc $q$ divise leur différence $N - p_1 p_2 \cdots p_r = 1$.`, r`Parce que $N = 1$.`, r`Parce que $q = 1$.`, r`Parce que $q$ est pair.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Premiers constats autour d'Euclide`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe une infinité de nombres premiers.`, r`Le nombre $N = 2 \times 3 \times 5 + 1 = 31$ est premier.`, r`Tout nombre de la forme $p_1 p_2 \cdots p_r + 1$ est premier.`, r`Le nombre $2047 = 2^{11} - 1$ est premier.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Calculer 2 fois 3 fois 5 fois 7 fois 11 plus 1`, prompt: r`Calculer $N = 2 \times 3 \times 5 \times 7 \times 11 + 1$.`, type: "numeric", answer: { type: "numeric", value: 2311 }, difficulty: 2 },
    { title: r`Pourquoi N possède-t-il un diviseur premier ?`, prompt: r`Dans la démonstration du théorème d'Euclide, pourquoi le nombre $N = p_1 p_2 \cdots p_r + 1$ possède-t-il un diviseur premier $q$ ?`, type: "qcm", options: [r`Parce que $N$ est pair.`, r`Parce que $N \ge 3 > 1$ et que le lemme affirme que tout entier $n \ge 2$ possède au moins un diviseur premier.`, r`Parce que $N$ est premier.`, r`Parce que $q = p_1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Diviseur premier de N quand la liste est 2, 3, 5`, prompt: r`On suppose que les seuls nombres premiers sont $2$, $3$ et $5$, et on pose $N = 2 \times 3 \times 5 + 1 = 31$. Quel diviseur premier de $N$ contredit cette hypothèse ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 2 },
    { title: r`Le nombre N est-il au moins égal à 3 ?`, prompt: r`Vrai ou faux : dans la démonstration du théorème d'Euclide, le nombre $N = p_1 p_2 \cdots p_r + 1$ vérifie $N \ge 3$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Ce qui se passerait si la liste était complète`, prompt: r`Si $p_1, \ldots, p_r$ étaient tous les nombres premiers, quelles affirmations seraient vraies ?`, type: "multi", options: [r`$N = p_1 p_2 \cdots p_r + 1$ possède au moins un diviseur premier $q$.`, r`Ce diviseur premier $q$ serait nécessairement l'un des $p_i$.`, r`Alors $p_i$ diviserait $N$ et $p_1 p_2 \cdots p_r$, donc aussi leur différence $1$.`, r`$N$ serait nécessairement un nombre premier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de 2311 par 13`, prompt: r`On pose $N = 2 \times 3 \times 5 \times 7 \times 11 + 1 = 2311$. Quel est le reste de la division euclidienne de $N$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Le nombre 2047 est-il premier ?`, prompt: r`À propos du nombre $2047 = 2^{11} - 1$, quelle affirmation est vraie ?`, type: "qcm", options: [r`Il est premier car $11$ est premier.`, r`Il est premier car il est de la forme $2^n - 1$.`, r`Il n'est pas premier car $2047 = 23 \times 89$.`, r`Il n'est pas premier car il est pair.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Combien de nombres de Mersenne composés pour p inférieur ou égal à 11`, prompt: r`On admet que $2^2 - 1$, $2^3 - 1$, $2^5 - 1$ et $2^7 - 1$ sont premiers. Parmi les nombres premiers $p \le 11$, combien sont tels que $2^p - 1$ ne soit pas premier ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`La forme 2 puissance p moins 1 donne-t-elle toujours un premier ?`, prompt: r`Vrai ou faux : pour tout nombre premier $p$, le nombre $2^p - 1$ est premier. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Quatre nombres à tester autour des nombres de Mersenne`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$127$`, r`$2047$`, r`$31$`, r`$2041$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus petit diviseur premier de 510511`, prompt: r`On pose $N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 \times 17 + 1 = 510511$. Quel est le plus petit diviseur premier de $N$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 4 },
    { title: r`Plus petit diviseur premier de 7 factorielle plus 1`, prompt: r`On pose $N = 7! + 1 = 5040 + 1 = 5041$. Quel est le plus petit diviseur premier de $N$ ?`, type: "numeric", answer: { type: "numeric", value: 71 }, difficulty: 5 },
    { title: r`Plus petit nombre premier pouvant diviser 11 factorielle plus 1`, prompt: r`On pose $N = 11! + 1$. Quel est le plus petit nombre premier qui peut diviser $N$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 5 },
    { title: r`Affirmation vraie sur le diviseur premier q`, prompt: r`Dans la démonstration du théorème d'Euclide, laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$N = p_1 p_2 \cdots p_r + 1$ est toujours un nombre premier.`, r`Le diviseur premier $q$ de $N$ est toujours strictement inférieur à $N/2$.`, r`$q$ peut être égal à l'un des $p_i$ si le nombre $r$ est assez grand.`, r`$q$ ne peut être aucun des $p_i$, car $p_i$ divise $p_1 p_2 \cdots p_r$ mais pas $N$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Bilan sur le théorème d'Euclide`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe une infinité de nombres premiers.`, r`La démonstration d'Euclide fournit une liste explicite de tous les nombres premiers.`, r`Le nombre $2^{11} - 1$ n'est pas premier bien que $11$ soit premier.`, r`Pour toute liste de nombres premiers distincts $p_1, \ldots, p_r$, le nombre $p_1 \cdots p_r + 1$ possède un diviseur premier qui ne figure pas dans la liste.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p5-s0": [
    { title: r`Énoncé du théorème fondamental`, prompt: r`Le théorème fondamental de l'arithmétique affirme que :`, type: "qcm", options: [r`Tout entier $n\ge 2$ s'écrit comme une somme de nombres premiers, de manière unique à l'ordre près.`, r`Tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers, de manière unique à l'ordre près.`, r`Tout entier $n\ge 2$ possède exactement deux diviseurs positifs, qui sont $1$ et lui-même.`, r`Tout entier $n\ge 2$ est soit un nombre premier, soit un carré parfait.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Exposant de 2 dans la décomposition de 96`, prompt: r`Soit $n=96$. Donner l'exposant du nombre premier $2$ dans la décomposition en produit de facteurs premiers de $n$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Existence de la décomposition`, prompt: r`Vrai ou faux : tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Décomposition en facteurs premiers de 126`, prompt: r`Parmi les écritures suivantes, laquelle est la décomposition en produit de facteurs premiers de $126$ ?`, type: "qcm", options: [r`$126=2\times 3\times 21$`, r`$126=2\times 9\times 7$`, r`$126=2\times 3^2\times 7$`, r`$126=6\times 21$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus grand facteur premier de 275`, prompt: r`Soit $n=275$. Donner le plus grand nombre premier qui divise $n$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Somme des exposants de la décomposition de 396`, prompt: r`Soit $n=396$. Donner la somme des exposants apparaissant dans la décomposition en produit de facteurs premiers de $n$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Pourquoi 1 n'a pas de décomposition`, prompt: r`Pourquoi l'entier $1$ n'admet-il pas de décomposition en produit de facteurs premiers ?`, type: "qcm", options: [r`Parce qu'un produit de nombres premiers est toujours supérieur ou égal à $2$, alors que $1<2$.`, r`Parce que $1$ est un nombre premier et qu'un nombre premier ne se décompose pas.`, r`Parce que $1$ ne possède aucun diviseur positif, donc aucune décomposition possible.`, r`Parce que $1$ est impair et que tout produit de nombres premiers est pair.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Écritures qui sont des décompositions en facteurs premiers`, prompt: r`Parmi les écritures suivantes, lesquelles sont des décompositions en produit de facteurs premiers ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$2^2\times 3\times 5$`, r`$2\times 3\times 9$`, r`$5\times 7\times 11$`, r`$4\times 13$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Même décomposition et égalité`, prompt: r`Vrai ou faux : si deux entiers $n$ et $m$, avec $n\ge 2$ et $m\ge 2$, ont la même décomposition en produit de facteurs premiers, alors $n=m$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Valeur de 2⁴ × 3 × 7`, prompt: r`Soit $n=2^4\times 3\times 7$. Calculer $n$.`, type: "numeric", answer: { type: "numeric", value: 336 }, difficulty: 3 },
    { title: r`Somme des facteurs premiers de 1001`, prompt: r`Soit $n=1001$. Donner la somme des nombres premiers, comptés avec leur multiplicité, qui apparaissent dans la décomposition en produit de facteurs premiers de $n$.`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 3 },
    { title: r`Décomposition en facteurs premiers de 588`, prompt: r`Quelle est la décomposition en produit de facteurs premiers de $588$ ?`, type: "qcm", options: [r`$588=2\times 3\times 7^2$`, r`$588=2^2\times 3^2\times 7$`, r`$588=2^2\times 7^2$`, r`$588=2^2\times 3\times 7^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vraies affirmations sur le théorème fondamental`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Tout entier $n\ge 2$ admet une décomposition en produit de facteurs premiers.`, r`La décomposition en produit de facteurs premiers d'un entier $n\ge 2$ est unique à l'ordre des facteurs près.`, r`Si $n$ est un nombre premier, sa décomposition en produit de facteurs premiers est réduite à un seul facteur.`, r`Tout entier relatif non nul s'écrit comme un produit de nombres premiers.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Étape de la démonstration de l'existence`, prompt: r`Vrai ou faux : dans la démonstration de l'existence, si $n$ est le plus petit entier $n\ge 2$ qui ne s'écrit pas comme produit de nombres premiers, alors $n$ s'écrit $n=ab$ avec $2\le a<n$ et $2\le b<n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Retrouver p et q à partir de 75`, prompt: r`Un entier $n$ s'écrit $n=p^2\times q$, où $p$ et $q$ sont deux nombres premiers distincts. On sait que $n=75$. Calculer $p+q$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Unicité et exposants inconnus`, prompt: r`On considère un entier $n\ge 2$ qui admet les deux écritures $n=2^3\times 3^a\times 5$ et $n=2^b\times 3^2\times 5^c$, où $a$, $b$ et $c$ sont des entiers strictement positifs. Déterminer $a+b+c$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Étape clé de la démonstration de l'existence`, prompt: r`Dans la démonstration de l'existence du théorème fondamental de l'arithmétique, on suppose qu'il existe un entier $n\ge 2$ qui ne s'écrit pas comme produit de nombres premiers et on choisit le plus petit un tel $n$. Laquelle des affirmations suivantes est exacte ?`, type: "qcm", options: [r`$n$ est nécessairement premier, ce qui donne immédiatement une contradiction avec l'hypothèse.`, r`$n$ est composé et s'écrit $n=ab$ avec $2\le a<n$ et $2\le b<n$.`, r`$n$ ne possède aucun diviseur positif autre que $1$ et $n$, donc $n$ est premier.`, r`$n$ s'écrit comme un produit de deux nombres premiers, ce qui contredit le choix de $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur le théorème fondamental`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers.`, r`L'entier $1$ s'écrit comme un produit de nombres premiers.`, r`L'écriture $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, avec $p_1<\cdots<p_r$ premiers distincts et $\alpha_i\ge 1$, est unique.`, r`Un entier $n\ge 2$ peut posséder plusieurs décompositions en produit de facteurs premiers, différentes à l'ordre des facteurs près.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Somme des facteurs premiers de 1023`, prompt: r`On pose $n=2^{10}-1=1023$. Donner la somme des nombres premiers, comptés avec leur multiplicité, qui apparaissent dans la décomposition en produit de facteurs premiers de $n$.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 6 },
    { title: r`Conditions de l'écriture du théorème`, prompt: r`Dans l'écriture $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$ donnée par le théorème fondamental de l'arithmétique, laquelle de ces conditions est exigée ?`, type: "qcm", options: [r`$p_1<\cdots<p_r$ sont des nombres premiers distincts et les $\alpha_i$ sont des entiers strictement positifs.`, r`$p_1,\ldots,p_r$ sont des nombres premiers deux à deux distincts et les $\alpha_i$ sont des entiers naturels.`, r`$p_1<\cdots<p_r$ sont des nombres premiers et les $\alpha_i$ sont des entiers strictement positifs.`, r`$p_1,\ldots,p_r$ sont des entiers premiers entre eux deux à deux et les $\alpha_i$ sont strictement positifs.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p5-s1": [
    { title: r`Énoncé du lemme d'Euclide`, prompt: r`Soit $p$ un nombre premier et $a$, $b$ deux entiers. Le lemme d'Euclide affirme que si $p\mid ab$, alors :`, type: "qcm", options: [r`$p\mid a$ et $p\mid b$`, r`$p\mid a$ ou $p\mid b$`, r`$p\mid a+b$`, r`$ab\mid p$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Trouver le coefficient v dans -11 + 4v = 1`, prompt: r`On considère $p=11$ et $a=4$. On vérifie que $-11+v\times 4=1$ pour un certain entier $v$. Déterminer $v$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`« et » ou « ou » dans le lemme`, prompt: r`Vrai ou faux : si $p$ est un nombre premier et si $p$ divise $ab$, alors $p$ divise $a$ et $p$ divise $b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Nom du lemme`, prompt: r`Le résultat « si $p$ est un nombre premier et si $p\mid ab$, alors $p\mid a$ ou $p\mid b$ » porte un nom. Quel est-il ?`, type: "short", answer: { type: "short", accepted: ["lemme d'Euclide", "Euclide"] }, difficulty: 1 },
    { title: r`Quel facteur de 12 × 15 est divisible par 5 ?`, prompt: r`Le nombre premier $5$ divise le produit $12\times 15$. Parmi les facteurs $12$ et $15$, lequel est divisible par $5$ ? Donner ce facteur.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Situations qui donnent la divisibilité de b par p`, prompt: r`Soit $p$ un nombre premier. Dans lesquelles des situations suivantes peut-on affirmer que $p$ divise $b$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$p\mid ab$ et $p\mid a$`, r`$p\mid ab$ et $p\nmid a$`, r`$p\mid ab$ seulement`, r`$p^2\mid ab$ et $p\nmid a$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Contre-exemple avec 6`, prompt: r`Pourquoi le lemme d'Euclide est-il faux si l'on remplace l'hypothèse « $p$ est un nombre premier » par « $p=6$ » ?`, type: "qcm", options: [r`Parce que $6$ divise $2\times 3$, sans diviser $2$ ni $3$.`, r`Parce que $6$ ne divise aucun produit d'entiers.`, r`Parce que $6$ est pair, donc il divise toujours l'un des deux facteurs.`, r`Parce que $6$ divise $2\times 3$ et divise aussi $2$ et $3$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus petit multiple de 11`, prompt: r`Déterminer le plus petit entier naturel non nul $n$ tel que $11$ divise $n\times 6$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Divisibilité de a² par p`, prompt: r`Vrai ou faux : si $p$ est un nombre premier et si $p\mid a^2$, alors $p\mid a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Coefficient u dans 5u + 12v = 1`, prompt: r`On cherche des entiers $u$ et $v$ tels que $5u+12v=1$. Déterminer l'entier $u$ tel que $0\le u<12$ qui convient.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Retrouver le nombre premier p`, prompt: r`Soit $p$ un nombre premier et $n$ un entier naturel non nul tels que $p\mid 12n$ et $p\nmid 12$. On sait que la plus petite valeur possible de $n$ est $5$. Déterminer $p$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Conséquence directe du lemme`, prompt: r`Soit $p$ un nombre premier et $a$, $b$ des entiers. Si $p\mid ab$ et $p\nmid a$, que peut-on affirmer ?`, type: "qcm", options: [r`$p$ ne divise pas $b$`, r`$a$ divise $p$`, r`$p$ divise $a-b$`, r`$p$ divise $b$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissances et divisibilité par p`, prompt: r`Soit $p$ un nombre premier et $n\ge 1$ un entier. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $p\mid a^2$, alors $p\mid a$.`, r`Si $p\mid a^2$, alors $p^2\mid a$.`, r`Si $p\mid ab$ et $p$ ne divise pas $a$, alors $p\mid b$.`, r`Si $p\mid ab$, alors $p\mid a$ et $p\mid b$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Divisibilité d'une somme par p`, prompt: r`Vrai ou faux : si $p$ est un nombre premier et si $p$ divise $a+b$, alors $p$ divise $a$ ou $p$ divise $b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Valeurs possibles de p lorsque b = 20`, prompt: r`Soit $p$ un nombre premier tel que $p\mid ab$, $p\nmid a$ et $b=20$. Quelles sont les valeurs possibles pour $p$ ? Donner la somme de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Bézout avec 23 et 17`, prompt: r`Déterminer deux entiers $u$ et $v$ tels que $23u+17v=1$ avec $0<u<17$. Donner $u+v$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Étape clé de la démonstration du lemme`, prompt: r`Dans la démonstration du lemme d'Euclide, on considère l'ensemble $S=\{up+va\mid u,v\in\mathbb{Z}\text{ et }up+va>0\}$ et on note $d=u_0p+v_0a$ son plus petit élément. Laquelle des affirmations suivantes est exacte ?`, type: "qcm", options: [r`$d$ est strictement supérieur à $p$, car l'ensemble $S$ contient $p$.`, r`Le reste $r$ de la division euclidienne de $a$ par $d$ s'écrit $r=(-qu_0)p+(1-qv_0)a$ ; si $r>0$, alors $r\in S$ et $r<d$, ce qui contredit la minimalité de $d$.`, r`On montre que $d$ divise $a$ et $d$ divise $p$, puis on conclut que $d=p$, car $p$ est premier.`, r`L'ensemble $S$ ne contient aucun multiple de $p$, car $p$ est premier.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur le lemme d'Euclide`, prompt: r`Soit $p$ un nombre premier. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $p\mid ab$, alors $p\mid a$ ou $p\mid b$.`, r`Si $p\nmid a$, il existe des entiers $u$ et $v$ tels que $up+va=1$.`, r`Si $p\mid a^2$, alors $p\mid a$.`, r`Si $p\mid a+b$, alors $p\mid a$ ou $p\mid b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Erreur de raisonnement quand p divise a`, prompt: r`Vrai ou faux : si $p$ est un nombre premier, si $p\mid ab$ et si $p\mid a$, alors $p\mid b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 6 },
    { title: r`Plus petit entier qui divise un produit sans ses facteurs`, prompt: r`Déterminer le plus petit entier $n\ge 2$ pour lequel il existe des entiers $a$ et $b$ tels que $n\mid ab$ sans que $n\mid a$ ni $n\mid b$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p5-s2": [
    { title: r`Formule du nombre de diviseurs`, prompt: r`Soit $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$ la décomposition en produit de facteurs premiers de $n$, avec $p_1,\ldots,p_r$ premiers distincts et $\alpha_1,\ldots,\alpha_r$ entiers strictement positifs. Combien de diviseurs positifs possède $n$ ?`, type: "qcm", options: [r`$(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_r+1)$`, r`$\alpha_1\alpha_2\cdots\alpha_r$`, r`$\alpha_1+\alpha_2+\cdots+\alpha_r$`, r`$(\alpha_1-1)(\alpha_2-1)\cdots(\alpha_r-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de diviseurs de 24`, prompt: r`Soit $n=24$. Donner le nombre de diviseurs positifs de $n$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Nombre de diviseurs de 100`, prompt: r`Combien de diviseurs positifs possède l'entier $100$ ?`, type: "qcm", options: [r`$6$`, r`$9$`, r`$10$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de diviseurs de 7 puissance 4`, prompt: r`Vrai ou faux : le nombre $7^4$ possède exactement $5$ diviseurs positifs. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Carrés parfaits parmi quatre entiers`, prompt: r`Parmi les nombres suivants, lesquels sont des carrés parfaits ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$144$`, r`$200$`, r`$441$`, r`$392$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nombre de diviseurs de 48`, prompt: r`Soit $n=48$. Donner le nombre de diviseurs positifs de $n$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Diviseurs positifs de 2³ × 5²`, prompt: r`Combien de diviseurs positifs possède l'entier $2^3\times 5^2$ ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$12$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Diviseurs de 2² × 3³ × 5`, prompt: r`Soit $n=2^2\times 3^3\times 5$. Donner le nombre de diviseurs positifs de $n$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`48 est-il un carré parfait ?`, prompt: r`Vrai ou faux : $48$ est un carré parfait. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Plus petit k tel que 20k soit un carré`, prompt: r`Déterminer le plus petit entier $k\ge 1$ tel que $20k$ soit un carré parfait.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Nombre de diviseurs de 180`, prompt: r`Soit $n=180$. Donner le nombre de diviseurs positifs de $n$.`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 3 },
    { title: r`Décomposition possible avec 6 diviseurs`, prompt: r`Un entier $n\ge 2$ possède exactement $6$ diviseurs positifs. Dans les propositions suivantes, $p$ et $q$ désignent deux nombres premiers distincts. Laquelle de ces décompositions peut être celle de $n$ ?`, type: "qcm", options: [r`$p^3\times q$`, r`$p^2\times q$`, r`$p\times q$`, r`$p^4\times q$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus petit entier avec 6 diviseurs`, prompt: r`Déterminer le plus petit entier $n\ge 1$ possédant exactement $6$ diviseurs positifs.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Propriétés des diviseurs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $p$ est un nombre premier et $\alpha\ge 1$, le nombre $p^{\alpha}$ possède $\alpha+1$ diviseurs positifs.`, r`Tout nombre premier qui divise un diviseur positif $d$ de $n$ figure parmi les nombres premiers de la décomposition de $n$.`, r`Si $n=2^3\times 5$, alors $2^2\times 5^2$ est un diviseur positif de $n$.`, r`Un entier $n\ge 1$ est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petit k tel que 75k soit un carré`, prompt: r`Déterminer le plus petit entier $k\ge 1$ tel que $75k$ soit un carré parfait.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus petit entier avec 8 diviseurs`, prompt: r`Déterminer le plus petit entier $n\ge 2$ possédant exactement $8$ diviseurs positifs.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Nombre de diviseurs de 2⁴ × 3² × 5`, prompt: r`Combien de diviseurs positifs possède l'entier $2^4\times 3^2\times 5$ ?`, type: "qcm", options: [r`$24$`, r`$15$`, r`$40$`, r`$30$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nombres ayant un nombre impair de diviseurs`, prompt: r`Parmi les nombres suivants, lesquels possèdent un nombre impair de diviseurs positifs ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$36$`, r`$16$`, r`$12$`, r`$64$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Plus petit k tel que 450k soit un carré`, prompt: r`Déterminer le plus petit entier $k\ge 1$ tel que $450k$ soit un carré parfait.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Plus petit entier avec 10 diviseurs`, prompt: r`Déterminer le plus petit entier $n\ge 2$ possédant exactement $10$ diviseurs positifs.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p6-s0": [
    { title: r`Définition du PGCD`, prompt: r`Soient $a$ et $b$ deux entiers non tous les deux nuls. Le PGCD de $a$ et $b$ est :`, type: "qcm", options: [r`le plus petit diviseur positif commun à $a$ et $b$`, r`le plus grand diviseur positif commun à $a$ et $b$`, r`le plus grand multiple commun à $a$ et $b$`, r`la somme de tous les diviseurs communs à $a$ et $b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\mathrm{PGCD}(12\,;\,18)$`, prompt: r`Calculer $\mathrm{PGCD}(12\,;\,18)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`PGCD de $0$ et de $7$`, prompt: r`D'après la convention du cours, que vaut $\mathrm{PGCD}(0\,;\,7)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`PGCD de $-18$ et de $12$`, prompt: r`Que vaut $\mathrm{PGCD}(-18\,;\,12)$ ?`, type: "qcm", options: [r`$0$`, r`$18$`, r`$-6$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Diviseurs communs à $24$ et $36$`, prompt: r`Parmi les nombres suivants, lesquels sont des diviseurs communs à $24$ et à $36$ ?`, type: "multi", options: [r`$3$`, r`$4$`, r`$5$`, r`$8$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Plus grand carré pavant un rectangle $20 \times 30$`, prompt: r`Un rectangle de dimensions $20$ cm et $30$ cm est entièrement pavé par des carrés identiques dont le côté mesure un nombre entier de centimètres, sans découpe. Quelle est la plus grande longueur possible du côté d'un carré ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`PGCD de $0$ et de $0$`, prompt: r`Que peut-on dire de $\mathrm{PGCD}(0\,;\,0)$ ?`, type: "qcm", options: [r`$\mathrm{PGCD}(0\,;\,0)$ n'est pas défini`, r`$\mathrm{PGCD}(0\,;\,0) = 0$`, r`$\mathrm{PGCD}(0\,;\,0) = 1$`, r`$\mathrm{PGCD}(0\,;\,0) = +\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés élémentaires du PGCD`, prompt: r`Soient $a$ et $b$ deux entiers non tous les deux nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b) \ge 1$`, r`$\mathrm{PGCD}(a\,;\,b)$ divise $a$ et divise $b$`, r`$\mathrm{PGCD}(a\,;\,b) \le 0$`, r`$\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calculer $\mathrm{PGCD}(14\,;\,25)$`, prompt: r`Calculer $\mathrm{PGCD}(14\,;\,25)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Reconnaître des nombres premiers entre eux`, prompt: r`Parmi les couples suivants, lequel est un couple de nombres premiers entre eux ?`, type: "qcm", options: [r`$12$ et $18$`, r`$21$ et $49$`, r`$15$ et $35$`, r`$14$ et $25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus grand carré pavant un rectangle $48 \times 60$`, prompt: r`Un rectangle de dimensions $48$ cm et $60$ cm est pavé par des carrés identiques dont le côté est un entier en centimètres, sans découpe. Quelle est la plus grande longueur possible du côté d'un carré ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Nombres premiers entre eux avec $30$`, prompt: r`Parmi les nombres suivants, lesquels sont premiers entre eux avec $30$ ?`, type: "multi", options: [r`$7$`, r`$9$`, r`$14$`, r`$49$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`PGCD de $n$ et de $n+1$`, prompt: r`Soit $n$ un entier. Que vaut $\mathrm{PGCD}(n\,;\,n+1)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$n$`, r`Cela dépend de $n$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Entiers $b$ tels que $\mathrm{PGCD}(40\,;\,b) = 8$`, prompt: r`Combien y a-t-il d'entiers $b$ tels que $1 \le b \le 40$ et $\mathrm{PGCD}(40\,;\,b) = 8$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Conséquence de $\mathrm{PGCD}(a\,;\,b) = 1$`, prompt: r`Soient $a$ et $b$ deux entiers non nuls tels que $\mathrm{PGCD}(a\,;\,b) = 1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$a$ et $b$ sont tous les deux des nombres premiers`, r`$a$ et $b$ sont premiers entre eux`, r`$a$ et $b$ sont impairs`, r`L'un au moins des deux nombres est premier`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`PGCD de $2n+1$ et de $3n+2$`, prompt: r`Pour tout entier $n$, que vaut $\mathrm{PGCD}(2n+1\,;\,3n+2)$ ?`, type: "qcm", options: [r`$n + 1$`, r`$3n + 2$`, r`$1$`, r`Cela dépend de la parité de $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter des couples premiers entre eux`, prompt: r`Combien y a-t-il de couples $(a\,;\,b)$ d'entiers tels que $1 \le a < b \le 10$ et $\mathrm{PGCD}(a\,;\,b) = 1$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 5 },
    { title: r`Vraies affirmations sur le PGCD`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b)$ est toujours un entier strictement positif lorsque $a$ et $b$ ne sont pas tous les deux nuls.`, r`$\mathrm{PGCD}(a\,;\,b)$ peut être négatif lorsque $a$ et $b$ sont négatifs.`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors $a$ et $b$ sont premiers entre eux.`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors $a$ et $b$ sont des nombres premiers.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Valeur maximale de $\mathrm{PGCD}(n\,;\,n+2)$`, prompt: r`Pour $n \ge 1$, on pose $d_n = \mathrm{PGCD}(n\,;\,n+2)$. Quelle est la plus grande valeur possible de $d_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`PGCD de $n$ et de $n+2$ égal à $2$`, prompt: r`Pour quels entiers naturels $n$ non nuls a-t-on $\mathrm{PGCD}(n\,;\,n+2) = 2$ ?`, type: "qcm", options: [r`Lorsque $n$ est impair`, r`Lorsque $n$ est pair`, r`Lorsque $n$ est multiple de $4$`, r`Pour aucun entier naturel $n$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p6-s1": [
    { title: r`Définition du PPCM`, prompt: r`Soient $a$ et $b$ deux entiers non nuls. Le PPCM de $a$ et $b$ est :`, type: "qcm", options: [r`le plus petit multiple strictement positif commun à $a$ et $b$`, r`le plus grand multiple commun à $a$ et $b$`, r`le plus petit diviseur commun à $a$ et $b$`, r`le produit $ab$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $\mathrm{PPCM}(4\,;\,6)$`, prompt: r`Calculer $\mathrm{PPCM}(4\,;\,6)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Calculer $\mathrm{PPCM}(6\,;\,8)$`, prompt: r`Calculer $\mathrm{PPCM}(6\,;\,8)$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`PPCM de deux nombres égaux`, prompt: r`Que vaut $\mathrm{PPCM}(7\,;\,7)$ ?`, type: "qcm", options: [r`$1$`, r`$14$`, r`$49$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Multiples communs à $6$ et $8$`, prompt: r`Parmi les nombres suivants, lesquels sont des multiples communs à $6$ et à $8$ ?`, type: "multi", options: [r`$24$`, r`$32$`, r`$48$`, r`$54$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Deux bus toutes les $12$ et $18$ minutes`, prompt: r`Deux lignes de bus partent en même temps à $7$ h $00$. La première passe toutes les $12$ minutes et la seconde toutes les $18$ minutes. Dans combien de minutes au minimum repartiront-elles ensemble ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 2 },
    { title: r`Propriété du PPCM`, prompt: r`Soient $a$ et $b$ deux entiers non nuls. Le PPCM de $a$ et $b$ est :`, type: "qcm", options: [r`toujours strictement inférieur à $a$ et à $b$`, r`un multiple de $a$ et de $b$`, r`un diviseur de $a$ et de $b$`, r`toujours égal au produit $ab$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés élémentaires du PPCM`, prompt: r`Soient $a$ et $b$ deux entiers non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PPCM}(a\,;\,b) \ge 1$`, r`$\mathrm{PPCM}(a\,;\,b)$ est divisible par $a$ et par $b$`, r`$\mathrm{PPCM}(a\,;\,b) \le |a|$`, r`$\mathrm{PPCM}(a\,;\,b) = \mathrm{PPCM}(b\,;\,a)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calculer $\mathrm{PPCM}(10\,;\,15)$`, prompt: r`Calculer $\mathrm{PPCM}(10\,;\,15)$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`PPCM égal au produit`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Si $\mathrm{PPCM}(a\,;\,b) = ab$, alors :`, type: "qcm", options: [r`$a$ et $b$ sont tous les deux des nombres premiers`, r`$a$ et $b$ sont impairs`, r`$a$ et $b$ sont égaux`, r`$a$ et $b$ sont premiers entre eux`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux roues dentées de $24$ et $18$ dents`, prompt: r`Deux roues dentées, l'une de $24$ dents et l'autre de $18$ dents, engrènent. Elles sont repérées dans une position initiale. Quel est le nombre minimal de dents qui doivent défiler pour que les deux roues retrouvent simultanément leur position initiale ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 3 },
    { title: r`Calculer $\mathrm{PPCM}(8\,;\,12)$`, prompt: r`Que vaut $\mathrm{PPCM}(8\,;\,12)$ ?`, type: "qcm", options: [r`$4$`, r`$48$`, r`$24$`, r`$96$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Multiples communs à $12$ et $15$`, prompt: r`Parmi les nombres suivants, lesquels sont des multiples communs à $12$ et à $15$ ?`, type: "multi", options: [r`$60$`, r`$90$`, r`$120$`, r`$180$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Trois sonneries toutes les $6$, $8$ et $10$ minutes`, prompt: r`Trois sonneries retentissent respectivement toutes les $6$, $8$ et $10$ minutes. Elles sonnent ensemble à $8$ h $00$. Dans combien de minutes au minimum sonneront-elles à nouveau ensemble ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 4 },
    { title: r`Égalité toujours vraie avec le PPCM`, prompt: r`Soient $a$ et $b$ deux entiers non nuls. Laquelle des égalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$\mathrm{PPCM}(a\,;\,b) = ab$`, r`$\mathrm{PPCM}(a\,;\,b) = \mathrm{PPCM}(-a\,;\,b)$`, r`$\mathrm{PPCM}(a\,;\,b) = \mathrm{PGCD}(a\,;\,b)$`, r`$\mathrm{PPCM}(a\,;\,b) = a + b$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Entiers $b$ tels que $\mathrm{PPCM}(12\,;\,b) = 60$`, prompt: r`Combien y a-t-il d'entiers $b$ tels que $1 \le b \le 60$ et $\mathrm{PPCM}(12\,;\,b) = 60$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Comparer PPCM et produit`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Laquelle des affirmations suivantes est toujours vraie ?`, type: "qcm", options: [r`$\mathrm{PPCM}(a\,;\,b) \le ab$`, r`$\mathrm{PPCM}(a\,;\,b) < ab$`, r`$\mathrm{PPCM}(a\,;\,b) \ge ab$`, r`$\mathrm{PPCM}(a\,;\,b) = a + b$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Vraies affirmations sur le PPCM`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PPCM}(a\,;\,b) = ab$.`, r`Si $a$ divise $b$, alors $\mathrm{PPCM}(a\,;\,b) = b$.`, r`$\mathrm{PPCM}(a\,;\,a) = 1$.`, r`Tout multiple commun à $a$ et $b$ est un multiple de $\mathrm{PPCM}(a\,;\,b)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Compter les couples de PPCM $12$`, prompt: r`Combien y a-t-il de couples $(a\,;\,b)$ d'entiers strictement positifs tels que $\mathrm{PPCM}(a\,;\,b) = 12$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
    { title: r`Condition $\mathrm{PPCM}(a\,;\,b) = a$`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Quand a-t-on $\mathrm{PPCM}(a\,;\,b) = a$ ?`, type: "qcm", options: [r`Lorsque $a$ divise $b$`, r`Lorsque $b$ divise $a$`, r`Lorsque $a = b$ uniquement`, r`Lorsque $a$ et $b$ sont premiers entre eux`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p6-s2": [
    { title: r`Décomposition de $36$ en facteurs premiers`, prompt: r`Quelle est la décomposition en produit de facteurs premiers de $36$ ?`, type: "qcm", options: [r`$4 \times 9$`, r`$2^2 \times 3^2$`, r`$2 \times 3 \times 6$`, r`$6^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`PGCD de $36$ et $60$ par décomposition`, prompt: r`Calculer $\mathrm{PGCD}(36\,;\,60)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`PPCM de $12$ et $18$ par décomposition`, prompt: r`Calculer $\mathrm{PPCM}(12\,;\,18)$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Règle des exposants pour le PGCD`, prompt: r`Pour calculer le PGCD de deux entiers par leurs décompositions en facteurs premiers, on prend pour chaque nombre premier :`, type: "qcm", options: [r`le minimum des exposants`, r`le maximum des exposants`, r`la somme des exposants`, r`le produit des exposants`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reconnaître une décomposition en facteurs premiers`, prompt: r`Parmi les écritures suivantes, lesquelles sont des décompositions en produit de facteurs premiers ?`, type: "multi", options: [r`$2^2 \times 3 \times 5$`, r`$4 \times 9$`, r`$2 \times 5^2 \times 7$`, r`$2 \times 15$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`PGCD avec des exposants`, prompt: r`Soient $a = 2^3 \times 3^2 \times 5$ et $b = 2^2 \times 3^4$. Calculer $\mathrm{PGCD}(a\,;\,b)$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 2 },
    { title: r`PPCM avec des exposants`, prompt: r`Soient $a = 2^4 \times 3 \times 5^2$ et $b = 2^2 \times 3^3 \times 7$. Calculer $\mathrm{PPCM}(a\,;\,b)$.`, type: "numeric", answer: { type: "numeric", value: 75600 }, difficulty: 2 },
    { title: r`PPCM de $2^3 \times 3^2 \times 5$ et $2^2 \times 3^4$`, prompt: r`Soient $a = 2^3 \times 3^2 \times 5$ et $b = 2^2 \times 3^4$. Que vaut $\mathrm{PPCM}(a\,;\,b)$ ?`, type: "qcm", options: [r`$2^2 \times 3^2 = 36$`, r`$2^3 \times 3^2 \times 5 = 360$`, r`$2^2 \times 3^4 = 324$`, r`$2^3 \times 3^4 \times 5 = 3240$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Exposants minimaux et maximaux`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b)$ s'obtient avec les exposants minimaux.`, r`$\mathrm{PPCM}(a\,;\,b)$ s'obtient avec les exposants maximaux.`, r`$\mathrm{PGCD}(a\,;\,b)$ peut contenir un nombre premier absent de la décomposition de $a$.`, r`$\mathrm{PPCM}(a\,;\,b)$ est un multiple de $\mathrm{PGCD}(a\,;\,b)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`PPCM de $84$ et $126$`, prompt: r`Calculer $\mathrm{PPCM}(84\,;\,126)$.`, type: "numeric", answer: { type: "numeric", value: 252 }, difficulty: 3 },
    { title: r`Somme du PGCD et du PPCM`, prompt: r`Soient $a = 2^3 \times 3^2 \times 5$ et $b = 2^2 \times 3 \times 7$. Calculer $\mathrm{PGCD}(a\,;\,b) + \mathrm{PPCM}(a\,;\,b)$.`, type: "numeric", answer: { type: "numeric", value: 2532 }, difficulty: 3 },
    { title: r`PGCD de $p^2 q^3$ et de $p^4 q r^2$`, prompt: r`Soient $p$, $q$ et $r$ des nombres premiers distincts. Que vaut $\mathrm{PGCD}(p^2 q^3\,;\,p^4 q r^2)$ ?`, type: "qcm", options: [r`$p^2 q$`, r`$p^4 q^3$`, r`$p^2 q^3 r^2$`, r`$p^4 q r^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`PGCD et PPCM de $2^3 \times 5^2 \times 7$ et $2^2 \times 3 \times 5^3$`, prompt: r`Soient $a = 2^3 \times 5^2 \times 7$ et $b = 2^2 \times 3 \times 5^3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b) = 100$`, r`$\mathrm{PPCM}(a\,;\,b) = 21\,000$`, r`$\mathrm{PGCD}(a\,;\,b) = 2^2 \times 5^3 = 500$`, r`$\mathrm{PPCM}(a\,;\,b)$ est divisible par $a$ et par $b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`PGCD de $2^5 \times 3^2 \times 11$ et $2^3 \times 3^4 \times 5$`, prompt: r`Soient $a = 2^5 \times 3^2 \times 11$ et $b = 2^3 \times 3^4 \times 5$. Que vaut $\mathrm{PGCD}(a\,;\,b)$ ?`, type: "qcm", options: [r`$144$`, r`$216$`, r`$72$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Aucun facteur premier commun`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs dont les décompositions en facteurs premiers n'ont aucun nombre premier en commun. Alors :`, type: "qcm", options: [r`$\mathrm{PGCD}(a\,;\,b) = ab$ et $\mathrm{PPCM}(a\,;\,b) = 1$`, r`$\mathrm{PGCD}(a\,;\,b) = 0$ et $\mathrm{PPCM}(a\,;\,b) = ab$`, r`$\mathrm{PGCD}(a\,;\,b) = 1$ et $\mathrm{PPCM}(a\,;\,b) = ab$`, r`$\mathrm{PGCD}(a\,;\,b) = 1$ et $\mathrm{PPCM}(a\,;\,b) = a + b$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Retrouver $b$ à partir du PGCD et du PPCM`, prompt: r`On sait que $a = 2^4 \times 3^2 \times 7$, $\mathrm{PGCD}(a\,;\,b) = 2^3 \times 3^2$ et $\mathrm{PPCM}(a\,;\,b) = 2^4 \times 3^3 \times 5 \times 7$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 1080 }, difficulty: 4 },
    { title: r`Quotient PPCM sur PGCD`, prompt: r`Soient $a = 2^4 \times 3^2 \times 5^3$ et $b = 2^2 \times 3^5 \times 5$. Calculer le quotient $\frac{\mathrm{PPCM}(a\,;\,b)}{\mathrm{PGCD}(a\,;\,b)}$.`, type: "numeric", answer: { type: "numeric", value: 2700 }, difficulty: 5 },
    { title: r`Divisibilité du PGCD et du PPCM`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si un nombre premier $p$ divise $\mathrm{PGCD}(a\,;\,b)$, alors $p$ divise $a$ et $b$.`, r`Si un nombre premier $p$ divise $\mathrm{PPCM}(a\,;\,b)$, alors $p$ divise $a$ ou $p$ divise $b$.`, r`$\mathrm{PGCD}(a\,;\,b)$ et $\mathrm{PPCM}(a\,;\,b)$ sont toujours premiers entre eux.`, r`$\mathrm{PPCM}(a\,;\,b)$ divise $ab$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Égalité du PGCD et du PPCM`, prompt: r`Pour quels entiers strictement positifs $a$ et $b$ a-t-on $\mathrm{PGCD}(a\,;\,b) = \mathrm{PPCM}(a\,;\,b)$ ?`, type: "qcm", options: [r`Lorsque $a$ et $b$ sont premiers entre eux`, r`Lorsque $a = b$`, r`Lorsque $a$ divise $b$`, r`Pour aucun couple d'entiers strictement positifs`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Retrouver $b$ avec $360$`, prompt: r`Déterminer l'entier strictement positif $b$ tel que $\mathrm{PGCD}(360\,;\,b) = 12$ et $\mathrm{PPCM}(360\,;\,b) = 2520$.`, type: "numeric", answer: { type: "numeric", value: 84 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p6-s3": [
    { title: r`Principe de l'algorithme d'Euclide`, prompt: r`Dans l'algorithme d'Euclide appliqué à deux entiers strictement positifs $a$ et $b$, le PGCD de $a$ et $b$ est :`, type: "qcm", options: [r`le dernier reste non nul`, r`le premier reste obtenu`, r`le dernier quotient calculé`, r`le reste nul final`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $\mathrm{PGCD}(48\,;\,18)$ par Euclide`, prompt: r`Calculer $\mathrm{PGCD}(48\,;\,18)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Calculer $\mathrm{PGCD}(35\,;\,12)$ par Euclide`, prompt: r`Calculer $\mathrm{PGCD}(35\,;\,12)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Encadrement du reste`, prompt: r`Dans la division euclidienne de $a$ par $b$ (avec $b>0$), le reste $r$ vérifie :`, type: "qcm", options: [r`$0 \le r < b$`, r`$0 < r \le b$`, r`$r \le 0$`, r`$b \le r < 2b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Propriétés des restes dans Euclidean`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Dans l'algorithme d'Euclide, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Les restes successifs forment une suite strictement décroissante d'entiers naturels.`, r`Le PGCD de $a$ et $b$ est le dernier reste non nul.`, r`L'algorithme se poursuit jusqu'à obtenir un reste nul.`, r`Le PGCD est le dernier quotient obtenu.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer $\mathrm{PGCD}(221\,;\,91)$`, prompt: r`Calculer $\mathrm{PGCD}(221\,;\,91)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Calculer $\mathrm{PGCD}(1071\,;\,462)$`, prompt: r`Calculer $\mathrm{PGCD}(1071\,;\,462)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Nombre de divisions pour $1540$ et $84$`, prompt: r`Combien de divisions euclidiennes effectue-t-on pour calculer $\mathrm{PGCD}(1540\,;\,84)$ par l'algorithme d'Euclide ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Arrêt immédiat de l'algorithme`, prompt: r`Soient $a>b>0$ deux entiers tels que $b$ divise $a$. L'algorithme d'Euclide s'arrête :`, type: "qcm", options: [r`dès la première division`, r`après exactement deux divisions`, r`après $b$ divisions`, r`jamais, il faut poursuivre`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Restes possibles modulo $17$`, prompt: r`Parmi les nombres suivants, lesquels peuvent être le reste de la division euclidienne d'un entier par $17$ ?`, type: "multi", options: [r`$0$`, r`$16$`, r`$17$`, r`$18$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Calculer $\mathrm{PGCD}(6327\,;\,1829)$`, prompt: r`Calculer $\mathrm{PGCD}(6327\,;\,1829)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Calculer $\mathrm{PGCD}(1485\,;\,765)$`, prompt: r`Calculer $\mathrm{PGCD}(1485\,;\,765)$ avec l'algorithme d'Euclide.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 3 },
    { title: r`Premier reste de $391$ par $299$`, prompt: r`Dans l'algorithme d'Euclide appliqué à $391$ et $299$, quel est le premier reste obtenu ?`, type: "qcm", options: [r`$79$`, r`$90$`, r`$92$`, r`$99$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Divisions pour $144$ et $89$`, prompt: r`Combien de divisions euclidiennes sont nécessaires pour calculer $\mathrm{PGCD}(144\,;\,89)$ par l'algorithme d'Euclide ?`, type: "qcm", options: [r`$8$`, r`$9$`, r`$10$`, r`$11$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Égalités vraies dans l'algorithme d'Euclide`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$`, r`Si $a = bq + r$ avec $0 \le r < b$, alors $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,r)$.`, r`Si $r$ est le reste de la division euclidienne de $a$ par $b$, alors $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(a\,;\,r)$.`, r`Le PGCD de $a$ et $b$ est le dernier reste non nul dans l'algorithme d'Euclide.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus grand carré pavant un rectangle $2079 \times 945$`, prompt: r`Un rectangle de dimensions $2079$ mm et $945$ mm est entièrement pavé par des carrés identiques dont le côté mesure un nombre entier de millimètres, sans découpe. Quelle est la plus grande longueur possible du côté d'un carré ?`, type: "numeric", answer: { type: "numeric", value: 189 }, difficulty: 4 },
    { title: r`PGCD de $10^{10}-1$ et $10^5-1$`, prompt: r`Calculer $\mathrm{PGCD}(10^{10}-1\,;\,10^5-1)$.`, type: "numeric", answer: { type: "numeric", value: 99999 }, difficulty: 5 },
    { title: r`PGCD de $n^2+n$ et $n^2+1$ pour $n$ impair`, prompt: r`Pour $n$ entier naturel impair, que vaut $\mathrm{PGCD}(n^2+n\,;\,n^2+1)$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$n$`, r`$n + 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Diviseurs et restes successifs`, prompt: r`Soient $a>b>0$ deux entiers et appliquons l'algorithme d'Euclide à $a$ et $b$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout diviseur commun à $a$ et $b$ divise le dernier reste non nul.`, r`Le dernier reste non nul divise $a$ et $b$.`, r`Le PGCD de $a$ et $b$ peut être strictement supérieur à $b$.`, r`Le premier reste obtenu est strictement inférieur à $b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`PGCD de $2^{100}-1$ et $2^{50}-1$`, prompt: r`Que vaut $\mathrm{PGCD}(2^{100}-1\,;\,2^{50}-1)$ ?`, type: "qcm", options: [r`$2^{25} - 1$`, r`$2^{100} - 1$`, r`$1$`, r`$2^{50} - 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p6-s4": [
    { title: r`Relation fondamentale`, prompt: r`Pour deux entiers strictement positifs $a$ et $b$, laquelle des égalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a + b$`, r`$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a \times b$`, r`$\mathrm{PGCD}(a\,;\,b) + \mathrm{PPCM}(a\,;\,b) = a \times b$`, r`$\mathrm{PGCD}(a\,;\,b) = a \times b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`PPCM de $12$ et $18$ par la relation`, prompt: r`On sait que $\mathrm{PGCD}(12\,;\,18) = 6$. En utilisant la relation entre PGCD et PPCM, calculer $\mathrm{PPCM}(12\,;\,18)$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`PPCM de $15$ et $20$ par la relation`, prompt: r`On sait que $\mathrm{PGCD}(15\,;\,20) = 5$. En utilisant la relation entre PGCD et PPCM, calculer $\mathrm{PPCM}(15\,;\,20)$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`Cas de nombres premiers entre eux`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs tels que $\mathrm{PGCD}(a\,;\,b) = 1$. Alors $\mathrm{PPCM}(a\,;\,b)$ est égal à :`, type: "qcm", options: [r`$ab$`, r`$a + b$`, r`$1$`, r`$a - b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Formules équivalentes`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab$`, r`$\mathrm{PPCM}(a\,;\,b) = \frac{ab}{\mathrm{PGCD}(a\,;\,b)}$`, r`$\mathrm{PGCD}(a\,;\,b) = \frac{ab}{\mathrm{PPCM}(a\,;\,b)}$`, r`$\mathrm{PGCD}(a\,;\,b) + \mathrm{PPCM}(a\,;\,b) = ab$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Produit $ab$ avec PGCD $8$ et PPCM $120$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $8$ et pour PPCM $120$. Que vaut le produit $ab$ ?`, type: "numeric", answer: { type: "numeric", value: 960 }, difficulty: 2 },
    { title: r`Retrouver $b$ avec PGCD $6$, PPCM $72$ et $a = 18$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ vérifient $\mathrm{PGCD}(a\,;\,b) = 6$, $\mathrm{PPCM}(a\,;\,b) = 72$ et $a = 18$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`PPCM avec PGCD $12$ et produit $2160$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $12$ et pour produit $ab = 2160$. Que vaut $\mathrm{PPCM}(a\,;\,b)$ ?`, type: "qcm", options: [r`$90$`, r`$180$`, r`$252$`, r`$25\,920$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nature du quotient PPCM sur PGCD`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Le quotient $\frac{\mathrm{PPCM}(a\,;\,b)}{\mathrm{PGCD}(a\,;\,b)}$ est :`, type: "qcm", options: [r`toujours un entier`, r`toujours égal à $1$`, r`toujours égal à $ab$`, r`jamais un entier`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Couples de PGCD $6$ et de PPCM $36$`, prompt: r`Parmi les couples d'entiers strictement positifs suivants, lesquels ont pour PGCD $6$ et pour PPCM $36$ ?`, type: "multi", options: [r`$(6\,;\,36)$`, r`$(12\,;\,18)$`, r`$(9\,;\,24)$`, r`$(12\,;\,36)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Retrouver le plus grand nombre par somme et produit`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $14$, pour PPCM $84$ et pour somme $a + b = 70$. Quel est le plus grand des deux entiers ?`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 3 },
    { title: r`Retrouver $b$ avec PGCD $9$, PPCM $108$ et $a = 27$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ vérifient $\mathrm{PGCD}(a\,;\,b) = 9$, $\mathrm{PPCM}(a\,;\,b) = 108$ et $a = 27$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`PPCM possible avec PGCD $10$ et somme $70$`, prompt: r`Deux entiers strictement positifs ont pour PGCD $10$ et pour somme $70$. Lequel des nombres suivants peut être leur PPCM ?`, type: "qcm", options: [r`$70$`, r`$100$`, r`$140$`, r`$280$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Quotient PPCM sur PGCD pour $18$ et $30$`, prompt: r`On pose $a = 18$ et $b = 30$. Que vaut le quotient $\frac{\mathrm{PPCM}(a\,;\,b)}{\mathrm{PGCD}(a\,;\,b)}$ ?`, type: "qcm", options: [r`$5$`, r`$6$`, r`$15$`, r`$24$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vraies affirmations sur PGCD et PPCM`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors $\mathrm{PPCM}(a\,;\,b) = ab$.`, r`$\mathrm{PPCM}(a\,;\,b)$ est un multiple de $\mathrm{PGCD}(a\,;\,b)$.`, r`$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b)$ est toujours un carré parfait.`, r`Si $a = b$, alors $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a^2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petite somme avec PGCD $12$ et PPCM $180$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $12$ et pour PPCM $180$. Quelle est la plus petite valeur possible de la somme $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 4 },
    { title: r`Retrouver le plus grand nombre avec PGCD $10$, PPCM $420$ et somme $130$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $10$, pour PPCM $420$ et pour somme $130$. Quel est le plus grand des deux entiers ?`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 5 },
    { title: r`PPCM avec $a = ga'$ et $b = gb'$`, prompt: r`Soient $g = \mathrm{PGCD}(a\,;\,b)$ et $a = g a'$, $b = g b'$ avec $\mathrm{PGCD}(a'\,;\,b') = 1$. Alors $\mathrm{PPCM}(a\,;\,b)$ est égal à :`, type: "qcm", options: [r`$g^2 a' b'$`, r`$a' b'$`, r`$g a' b'$`, r`$g(a' + b')$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Applications numériques de la relation`, prompt: r`Soient $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 12$ et $\mathrm{PPCM}(a\,;\,b) = 72$, alors $ab = 864$.`, r`Si $a = 14$ et $b = 21$, alors $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = 294$.`, r`Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a^2 b^2$.`, r`Si $\mathrm{PGCD}(a\,;\,b) = 7$ et $ab = 490$, alors $\mathrm{PPCM}(a\,;\,b) = 70$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Couple de PGCD $18$ et de PPCM $216$`, prompt: r`Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $18$ et pour PPCM $216$. Lequel des couples suivants peut être $(a\,;\,b)$ ?`, type: "qcm", options: [r`$(36\,;\,108)$`, r`$(54\,;\,72)$`, r`$(18\,;\,108)$`, r`$(24\,;\,162)$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p7-s0": [
    { title: r`Critère de divisibilité par 2`, prompt: r`Un entier naturel est divisible par $2$ si et seulement si :`, type: "qcm", options: [r`Son chiffre des unités est pair`, r`La somme de ses chiffres est paire`, r`Son chiffre des dizaines est pair`, r`Son chiffre des unités vaut $0$ ou $5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Chiffre des unités d'un entier`, prompt: r`Quel est le chiffre des unités de l'entier $3\,748$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Divisibilité par 10 de 4730`, prompt: r`L'entier $4\,730$ est-il divisible par $10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Multiples de 5 parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $5$ ?`, type: "multi", options: [r`$120$`, r`$205$`, r`$314$`, r`$795$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Ni divisible par 2 ni par 5`, prompt: r`Parmi les nombres suivants, lequel n'est divisible ni par $2$ ni par $5$ ?`, type: "qcm", options: [r`$1\,320$`, r`$2\,455$`, r`$3\,702$`, r`$4\,713$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Compter les multiples de 5 jusqu'à 100`, prompt: r`Combien de nombres entiers de $1$ à $100$ inclus sont divisibles par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Reste de la division de 7459 par 5`, prompt: r`Quel est le reste de la division euclidienne de $7\,459$ par $5$ ?`, type: "qcm", options: [r`$0$`, r`$4$`, r`$5$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Divisible par 10 donc par 2 et par 5`, prompt: r`Si un entier est divisible par $10$, est-il toujours divisible par $2$ et par $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Chiffre des unités pour être multiple de 5`, prompt: r`Quel chiffre $x$ peut-on mettre à la place du chiffre des unités de l'entier $2\,34x$ pour qu'il soit divisible par $5$ ? Donner la plus grande valeur possible de $x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Pourquoi le reste modulo 2 est le chiffre des unités`, prompt: r`On écrit $N = 10q + a_0$, où $a_0$ est le chiffre des unités de $N$. Pourquoi $N$ et $a_0$ ont-ils le même reste dans la division par $2$ ?`, type: "qcm", options: [r`Parce que $10q$ est pair, donc $10q \equiv 0 \pmod{2}$`, r`Parce que $10q \equiv 1 \pmod{2}$`, r`Parce que $a_0$ est toujours pair`, r`Parce que $N$ et $a_0$ sont tous les deux impairs`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombres pairs non multiples de 5`, prompt: r`Combien de nombres entiers de $1$ à $500$ inclus sont divisibles par $2$ sans être divisibles par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 3 },
    { title: r`Reste modulo 5 d'une écriture décimale développée`, prompt: r`On pose $N = 5 \times 10^3 + 2 \times 10^2 + 8 \times 10 + 3$. Quel est le reste de la division euclidienne de $N$ par $5$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Chiffre des unités d'un multiple de 10`, prompt: r`Le chiffre des unités d'un entier $N$ divisible par $2$ et par $5$ est noté $x$. Donner la seule valeur possible de $x$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Un multiple de 5 peut-il être impair ?`, prompt: r`Un entier divisible par $5$ peut-il être impair ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Plus petit entier à trois chiffres divisible par 2 et 5 mais pas par 4`, prompt: r`Quel est le plus petit entier naturel à trois chiffres divisible par $2$ et par $5$, mais pas par $4$ ?`, type: "qcm", options: [r`$100$`, r`$110$`, r`$120$`, r`$130$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Divisibles par 2 ou par 5 jusqu'à 1000`, prompt: r`Combien de nombres entiers de $1$ à $1\,000$ inclus sont divisibles par $2$ ou par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 600 }, difficulty: 4 },
    { title: r`Affirmations sur les critères de 2, 5 et 10`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $10$ si et seulement s'il est divisible par $2$ et par $5$`, r`Un entier est divisible par $2$ et par $5$ si et seulement si son chiffre des unités est $0$`, r`Tout entier divisible par $10$ est divisible par $20$`, r`Un entier dont le chiffre des unités est $5$ est divisible par $2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Multiples de 10 non multiples de 20`, prompt: r`Combien de nombres entiers de $1$ à $1\,000$ inclus sont divisibles par $10$ sans être divisibles par $20$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 5 },
    { title: r`Plus petit entier à chiffres distincts divisible par 10`, prompt: r`Quel est le plus petit entier naturel à trois chiffres, dont les chiffres sont distincts, dont le chiffre des centaines est $3$ et qui est divisible par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 310 }, difficulty: 6 },
    { title: r`Congruence modulo 10 d'un entier écrit 10q + a0`, prompt: r`Pour tout entier naturel $N = 10q + a_0$, où $a_0$ est le chiffre des unités, quelle congruence est vraie modulo $10$ ?`, type: "qcm", options: [r`$N \equiv a_0 \pmod{10}$`, r`$N \equiv 10a_0 \pmod{10}$`, r`$N \equiv q \pmod{10}$`, r`$N \equiv a_0 + q \pmod{10}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p7-s1": [
    { title: r`Critère de divisibilité par 4`, prompt: r`Un entier naturel est divisible par $4$ si et seulement si :`, type: "qcm", options: [r`Le nombre formé par ses deux derniers chiffres est divisible par $4$`, r`Son chiffre des unités est divisible par $4$`, r`La somme de ses chiffres est divisible par $4$`, r`Le nombre formé par ses trois derniers chiffres est divisible par $4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deux derniers chiffres de 7316`, prompt: r`Quel nombre forme-t-on avec les deux derniers chiffres de l'entier $7\,316$ pour tester sa divisibilité par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Divisibilité par 4 de 5128`, prompt: r`L'entier $5\,128$ est-il divisible par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Multiples de 4 parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $4$ ?`, type: "multi", options: [r`$3\,412$`, r`$5\,026$`, r`$7\,184$`, r`$9\,130$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Reconnaître un multiple de 8`, prompt: r`Parmi les nombres suivants, lequel est divisible par $8$ ?`, type: "qcm", options: [r`$1\,236$`, r`$2\,416$`, r`$3\,140$`, r`$4\,012$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de la division de 4318 par 4`, prompt: r`Quel est le reste de la division euclidienne de $4\,318$ par $4$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Chiffre des unités pour être multiple de 4`, prompt: r`Quel est le plus petit chiffre $x$ que l'on peut placer à la place du chiffre des unités de l'entier $7\,32x$ pour qu'il soit divisible par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Multiples de 8 et multiples de 4`, prompt: r`Tout entier divisible par $8$ est-il divisible par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Compter les multiples de 8 jusqu'à 100`, prompt: r`Combien de nombres entiers de $1$ à $100$ inclus sont divisibles par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Justification du critère de 8`, prompt: r`Pourquoi peut-on remplacer un entier $N$ par ses trois derniers chiffres pour tester sa divisibilité par $8$ ?`, type: "qcm", options: [r`Parce que $1\,000 \equiv 0 \pmod{8}$`, r`Parce que $100 \equiv 0 \pmod{8}$`, r`Parce que $10 \equiv 0 \pmod{8}$`, r`Parce que $8$ divise $10$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Chiffre des unités pour être multiple de 8`, prompt: r`Quel chiffre $x$ faut-il placer dans l'entier $3\,47x$ pour qu'il soit divisible par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Multiples de 4 non multiples de 8 jusqu'à 500`, prompt: r`Combien de nombres entiers de $1$ à $500$ inclus sont divisibles par $4$ sans être divisibles par $8$ ?`, type: "qcm", options: [r`$62$`, r`$63$`, r`$125$`, r`$187$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus grand chiffre pour que 24x6 soit divisible par 8`, prompt: r`Quel est le plus grand chiffre $x$ tel que l'entier $2\,4x6$ soit divisible par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Multiple de 4 non multiple de 8`, prompt: r`Un entier divisible par $4$ peut-il ne pas être divisible par $8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Justification du reste modulo 4 par les deux derniers chiffres`, prompt: r`On écrit $N = 100q + r$, où $r$ est le nombre formé par les deux derniers chiffres de $N$. Pourquoi $N$ est-il divisible par $4$ si et seulement si $r$ l'est ?`, type: "qcm", options: [r`Parce que $100 \equiv 0 \pmod{4}$, donc $N \equiv r \pmod{4}$`, r`Parce que $100 \equiv 1 \pmod{4}$, donc $N \equiv q + r \pmod{4}$`, r`Parce que $r$ est toujours divisible par $4$`, r`Parce que $10 \equiv 0 \pmod{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Divisibles par 4 ou par 8 jusqu'à 1000`, prompt: r`Combien de nombres entiers de $1$ à $1\,000$ inclus sont divisibles par $4$ ou par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 250 }, difficulty: 4 },
    { title: r`Trois derniers chiffres 24a et divisibilité par 8`, prompt: r`Un entier $N$ a pour trois derniers chiffres $2\,4\,a$, où $a$ est un chiffre. Quelles valeurs de $a$ rendent $N$ divisible par $8$ ?`, type: "qcm", options: [r`$0$ seulement`, r`$4$ ou $8$`, r`Tous les chiffres pairs`, r`$0$ ou $8$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Plus petit entier à quatre chiffres distincts divisible par 8`, prompt: r`Quel est le plus petit entier naturel à quatre chiffres, dont les quatre chiffres sont distincts, et qui est divisible par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 1024 }, difficulty: 5 },
    { title: r`Affirmations sur les critères de 4 et de 8`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout entier dont les deux derniers chiffres forment un nombre divisible par $4$ est divisible par $4$`, r`Tout entier divisible par $8$ est divisible par $4$`, r`Tout entier divisible par $4$ est divisible par $8$`, r`Pour tester la divisibilité par $8$, il suffit de regarder le chiffre des unités`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Chiffre x pour que 1234x soit divisible par 8`, prompt: r`Quel chiffre $x$ faut-il placer à la place du chiffre des unités de l'entier $12\,34x$ pour qu'il soit divisible par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p7-s2": [
    { title: r`Critère de divisibilité par 3`, prompt: r`Un entier naturel est divisible par $3$ si et seulement si :`, type: "qcm", options: [r`La somme de ses chiffres est divisible par $3$`, r`Son chiffre des unités est divisible par $3$`, r`La somme de ses chiffres est divisible par $9$`, r`Le nombre formé par ses deux derniers chiffres est divisible par $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des chiffres de 4815`, prompt: r`Quelle est la somme des chiffres de l'entier $4\,815$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 1 },
    { title: r`Divisibilité par 3 de 2345`, prompt: r`L'entier $2\,345$ est-il divisible par $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Multiples de 9 parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $9$ ?`, type: "multi", options: [r`$5\,328$`, r`$6\,453$`, r`$7\,124$`, r`$8\,235$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Divisible par 3 mais pas par 9`, prompt: r`Parmi les nombres suivants, lequel est divisible par $3$ mais pas par $9$ ?`, type: "qcm", options: [r`$1\,236$`, r`$4\,815$`, r`$7\,218$`, r`$9\,999$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de la division de 4318 par 3`, prompt: r`Quel est le reste de la division euclidienne de $4\,318$ par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Reste de la division de 7526 par 9`, prompt: r`Quel est le reste de la division euclidienne de $7\,526$ par $9$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Multiples de 9 et multiples de 3`, prompt: r`Tout entier divisible par $9$ est-il divisible par $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Chiffre manquant dans 42x pour être multiple de 9`, prompt: r`Quel chiffre $x$ faut-il placer dans l'entier $42x$ pour qu'il soit divisible par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Pourquoi 10 est congru à 1 modulo 3`, prompt: r`Pourquoi la somme des chiffres d'un entier a-t-elle le même reste modulo $3$ que l'entier lui-même ?`, type: "qcm", options: [r`Parce que $10 \equiv 1 \pmod{3}$`, r`Parce que $10 \equiv 0 \pmod{3}$`, r`Parce que $3 \equiv 1 \pmod{10}$`, r`Parce que $10 \equiv -1 \pmod{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Multiples de 3 non multiples de 9 jusqu'à 200`, prompt: r`Combien de nombres entiers de $1$ à $200$ inclus sont divisibles par $3$ sans être divisibles par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 44 }, difficulty: 3 },
    { title: r`Reste de 10 puissance 5 par 9`, prompt: r`Quel est le reste de la division euclidienne de $10^5$ par $9$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chiffre manquant dans 57x pour être multiple de 9`, prompt: r`Quel chiffre $x$ faut-il placer à la place du chiffre des unités de l'entier $57x$ pour qu'il soit divisible par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Somme des chiffres égale à 27`, prompt: r`Un entier dont la somme des chiffres vaut $27$ est-il divisible par $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Chiffre manquant dans 27x4 divisible par 9`, prompt: r`L'entier $2\,7x4$, où $x$ est un chiffre, est divisible par $9$. Quelle est la valeur de $x$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Divisibles par 3 ou par 9 jusqu'à 1000`, prompt: r`Combien de nombres entiers de $1$ à $1\,000$ inclus sont divisibles par $3$ ou par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 333 }, difficulty: 4 },
    { title: r`Somme des chiffres d'un multiple de 3 non multiple de 9`, prompt: r`Un entier $N$ est divisible par $3$ mais pas par $9$. Que peut-on dire de la somme $S$ de ses chiffres ?`, type: "qcm", options: [r`$S$ est divisible par $9$`, r`$S$ n'est pas divisible par $3$`, r`$S$ est divisible par $27$`, r`$S$ est divisible par $3$ mais pas par $9$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Nombres de trois chiffres divisibles par 9`, prompt: r`Combien de nombres entiers de trois chiffres (de $100$ à $999$) sont divisibles par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 5 },
    { title: r`Affirmations sur les critères de 3 et de 9`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$`, r`Un entier divisible par $3$ est toujours divisible par $9$`, r`Si la somme des chiffres d'un entier vaut $18$, alors cet entier est divisible par $9$`, r`Pour tester la divisibilité par $9$, il suffit de regarder le chiffre des unités`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Entier 73xy divisible par 9 et par 5 sans être divisible par 10`, prompt: r`Un entier de quatre chiffres s'écrit $7\,3xy$, où $x$ est le chiffre des dizaines et $y$ le chiffre des unités. Il est divisible par $9$ et par $5$, mais pas par $10$. Quel est cet entier ?`, type: "numeric", answer: { type: "numeric", value: 7335 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p7-s3": [
    { title: r`Critère de divisibilité par 11`, prompt: r`Un entier naturel est divisible par $11$ si et seulement si :`, type: "qcm", options: [r`La somme alternée de ses chiffres, en partant de la droite, est divisible par $11$`, r`La somme de ses chiffres est divisible par $11$`, r`Le nombre formé par ses deux derniers chiffres est divisible par $11$`, r`Son chiffre des unités est divisible par $11$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme alternée des chiffres de 47218`, prompt: r`Pour l'entier $47\,218$, calculer la somme alternée de ses chiffres en partant de la droite : $8 - 1 + 2 - 7 + 4$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Divisibilité par 11 de 4719`, prompt: r`L'entier $4\,719$ est-il divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Multiples de 11 parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $11$ ?`, type: "multi", options: [r`$1\,342$`, r`$2\,583$`, r`$5\,236$`, r`$7\,458$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Nombre non divisible par 11`, prompt: r`Parmi les nombres suivants, lequel n'est pas divisible par $11$ ?`, type: "qcm", options: [r`$2\,673$`, r`$4\,851$`, r`$6\,149$`, r`$8\,236$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reste de la division de 52436 par 11`, prompt: r`Quel est le reste de la division euclidienne de $52\,436$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Reste de la division de 47218 par 11`, prompt: r`Quel est le reste de la division euclidienne de $47\,218$ par $11$ ?`, type: "qcm", options: [r`$0$`, r`$3$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Un multiple de 11 est-il toujours impair ?`, prompt: r`Un entier divisible par $11$ est-il toujours impair ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 2 },
    { title: r`Chiffre manquant dans 34x pour être multiple de 11`, prompt: r`Quel chiffre $x$ faut-il placer dans l'entier $34x$ pour qu'il soit divisible par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Puissance cinquième de 10 modulo 11`, prompt: r`On a $10 \equiv -1 \pmod{11}$. Que vaut $10^5$ modulo $11$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chiffre manquant dans 72x8 pour être multiple de 11`, prompt: r`Quel chiffre $x$ faut-il placer à la place du chiffre des dizaines de l'entier $7\,2x8$ pour qu'il soit divisible par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Compter les multiples de 11 jusqu'à 200`, prompt: r`Combien de nombres entiers de $1$ à $200$ inclus sont divisibles par $11$ ?`, type: "qcm", options: [r`$17$`, r`$18$`, r`$19$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chiffre manquant dans 63x5 pour être multiple de 11`, prompt: r`L'entier $6\,3x5$, où $x$ est le chiffre des dizaines, est divisible par $11$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme alternée égale à 22`, prompt: r`Un entier dont la somme alternée des chiffres (en partant de la droite) vaut $22$ est-il divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Reste de 3527 par 11 par réduction des puissances de 10`, prompt: r`On pose $N = 3 \times 10^3 + 5 \times 10^2 + 2 \times 10 + 7$. Quel est le reste de la division euclidienne de $N$ par $11$ ?`, type: "qcm", options: [r`$0$`, r`$3$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Multiples impairs de 11 jusqu'à 999`, prompt: r`Combien de nombres entiers de $1$ à $999$ inclus sont divisibles par $11$ et impairs ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Chiffre manquant dans 64x35 divisible par 11`, prompt: r`L'entier $6\,4x35$, où $x$ est le chiffre des dizaines, est divisible par $11$. Quelle est la valeur de $x$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Reste de 45316 par 7 par blocs de trois chiffres`, prompt: r`En utilisant $1\,000 \equiv -1 \pmod{7}$ et en découpant $45\,316$ en blocs de trois chiffres à partir de la droite, quel est le reste de la division euclidienne de $45\,316$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Affirmations sur le critère de 11`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$`, r`Pour tester la divisibilité par $11$, on calcule la somme des chiffres puis on la divise par $11$`, r`$10 \equiv -1 \pmod{11}$`, r`Un entier divisible par $11$ est toujours divisible par $22$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Chiffre x tel que 47x2 soit divisible par 9 et par 11`, prompt: r`Un entier s'écrit $4\,7x2$, où $x$ est un chiffre. Il est divisible par $9$ et par $11$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s0": [
    { title: r`Reconnaître une identité de Bézout`, prompt: r`Parmi les égalités suivantes, laquelle est une identité de Bézout pour le couple $(17\,;\,12)$ ?`, type: "qcm", options: [r`$17 \times 5 + 12 \times (-7) = 1$`, r`$17 \times 5 + 12 \times 7 = 1$`, r`$17 \times (-7) + 12 \times 5 = 1$`, r`$17 \times 1 + 12 \times 1 = 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Trouver un coefficient dans une identité de Bézout`, prompt: r`On a l'égalité $3 \times 2 + 5 \times v = 1$, où $v$ est un entier. Quelle est la valeur de $v$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Valeur du second membre pour des entiers premiers entre eux`, prompt: r`Si $a$ et $b$ sont premiers entre eux, il existe des entiers $u$ et $v$ tels que $au + bv = ...$ . Compléter par un nombre.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Déduire un PGCD d'une identité de Bézout`, prompt: r`On donne $13 \times 2 + 5 \times (-5) = 1$. Que peut-on en déduire pour $\mathrm{PGCD}(13\,;\,5)$ ?`, type: "qcm", options: [r`$\mathrm{PGCD}(13\,;\,5) = 5$`, r`$\mathrm{PGCD}(13\,;\,5) = 13$`, r`$\mathrm{PGCD}(13\,;\,5) = 1$`, r`$\mathrm{PGCD}(13\,;\,5) = -1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compléter une égalité de Bézout`, prompt: r`On a l'égalité $8 \times 2 + 5 \times v = 1$, où $v$ est un entier. Quelle est la valeur de $v$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Trouver un couple de coefficients de Bézout`, prompt: r`Quel couple $(u\,;\,v)$ d'entiers vérifie l'égalité $13u + 8v = 1$ ?`, type: "qcm", options: [r`$(5\,;\,8)$`, r`$(8\,;\,5)$`, r`$(5\,;\,-8)$`, r`$(-5\,;\,-8)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Retrouver un coefficient de Bézout par le calcul`, prompt: r`On a l'égalité $13 \times u + 8 \times (-8) = 1$, où $u$ est un entier. Quelle est la valeur de $u$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Ce que divise le PGCD dans une combinaison linéaire`, prompt: r`Si $au + bv = 2$ pour certains entiers $u$ et $v$, alors $\mathrm{PGCD}(a\,;\,b)$ divise ... . Compléter par un nombre.`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Reconnaître une preuve de coprimalité`, prompt: r`Parmi les égalités suivantes, laquelle prouve que $\mathrm{PGCD}(18\,;\,25) = 1$ ?`, type: "qcm", options: [r`$18 \times 2 + 25 \times (-1) = 11$`, r`$18 \times 5 + 25 \times (-3) = 15$`, r`$25 \times (-1) + 18 \times 2 = 11$`, r`$18 \times 7 + 25 \times (-5) = 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Remonter l'algorithme d'Euclide pour $34$ et $21$`, prompt: r`En remontant l'algorithme d'Euclide pour $34$ et $21$, on obtient l'égalité $34 \times u + 21 \times 13 = 1$. Quelle est la valeur de $u$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Utiliser une combinaison linéaire pour trouver un PGCD`, prompt: r`On donne l'égalité $15 \times 4 + 21 \times (-2) = 18$. Quelle est la valeur de $\mathrm{PGCD}(15\,;\,21)$ ?`, type: "qcm", options: [r`$1$`, r`$18$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient de Bézout pour $48$ et $35$`, prompt: r`En remontant l'algorithme d'Euclide pour $48$ et $35$, on obtient $48 \times (-8) + 35 \times v = 1$. Quelle est la valeur de l'entier $v$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Domaine d'application du théorème de Bézout`, prompt: r`Pour quels entiers $a$ et $b$ le théorème de Bézout assure-t-il l'existence d'entiers $u$ et $v$ tels que $au + bv = \mathrm{PGCD}(a\,;\,b)$ ?`, type: "qcm", options: [r`Pour tous les entiers $a$ et $b$ sans exception`, r`Pour les entiers $a$ et $b$ non tous les deux nuls`, r`Seulement pour les entiers $a$ et $b$ premiers entre eux`, r`Seulement pour les entiers $a$ et $b$ positifs`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Unicité des coefficients de Bézout`, prompt: r`Les entiers $u$ et $v$ d'une identité de Bézout $au + bv = \mathrm{PGCD}(a\,;\,b)$ sont-ils uniques ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les combinaisons linéaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $au + bv = 1$ pour certains entiers $u$ et $v$, alors $\mathrm{PGCD}(a\,;\,b) = 1$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors pour tous entiers $u$ et $v$ on a $au + bv = 1$`, r`Si $17 \times 5 + 12 \times (-7) = 1$, alors $\mathrm{PGCD}(17\,;\,12) = 1$`, r`Si $au + bv = 4$, alors $\mathrm{PGCD}(a\,;\,b) = 4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Fabriquer une nouvelle identité de Bézout`, prompt: r`On part de $17 \times 5 + 12 \times (-7) = 1$. Pour obtenir une nouvelle identité $17 \times (5 + 12k) + 12 \times (-7 - 17k) = 1$, quelle valeur de l'entier $k$ donne un coefficient de $17$ égal à $-7$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Décrire tous les coefficients de Bézout`, prompt: r`L'ensemble des couples $(u\,;\,v)$ d'entiers vérifiant $17u + 12v = 1$ est :`, type: "qcm", options: [r`$\{(5 + 12k\,;\,-7 - 17k) \mid k \in \mathbb{Z}\}$`, r`$\{(5 + 17k\,;\,-7 - 12k) \mid k \in \mathbb{Z}\}$`, r`$\{(5 + 12k\,;\,-7 + 17k) \mid k \in \mathbb{Z}\}$`, r`$\{(5 - 12k\,;\,-7 - 17k) \mid k \in \mathbb{Z}\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés du PGCD et des combinaisons linéaires`, prompt: r`Soient $a$ et $b$ deux entiers non tous les deux nuls et $d = \mathrm{PGCD}(a\,;\,b)$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Il existe des entiers $u$ et $v$ tels que $au + bv = d$`, r`Si $au + bv = 1$, alors $a$ et $b$ sont premiers entre eux`, r`Le PGCD de $a$ et $b$ divise $au + bv$ pour tous entiers $u$ et $v$`, r`Si $au + bv = 2$, alors $\mathrm{PGCD}(a\,;\,b) = 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Choisir un coefficient de Bézout réduit`, prompt: r`Quel entier $u$ compris entre $0$ et $7$ permet d'écrire $13u + 8v = 1$ pour un certain entier $v$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Ce que dit une combinaison linéaire valant $5$`, prompt: r`Soient $a$ et $b$ deux entiers non tous les deux nuls et $d = \mathrm{PGCD}(a\,;\,b)$. Si $au + bv = 5$ pour certains entiers $u$ et $v$, alors :`, type: "qcm", options: [r`$d = 5$`, r`$d$ divise $5$`, r`$d$ est un multiple de $5$`, r`$d = 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s1": [
    { title: r`Énoncé du lemme de Gauss`, prompt: r`Soient $a$, $b$ et $c$ trois entiers tels que $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$. Que peut-on affirmer ?`, type: "qcm", options: [r`$a \mid b$`, r`$b \mid c$`, r`$\mathrm{PGCD}(a\,;\,c) = 1$`, r`$a \mid c$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Appliquer le lemme de Gauss pour $11$ et $5$`, prompt: r`On sait que $11 \mid 5c$. Le lemme de Gauss permet d'écrire $c = 11k$ pour un entier $k$. Que vaut $c$ lorsque $k = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 1 },
    { title: r`Compléter l'énoncé du lemme de Gauss`, prompt: r`Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors le lemme de Gauss affirme que $a$ divise l'entier ... . Répondre par une lettre.`, type: "short", answer: { type: "short", accepted: ["c"] }, difficulty: 1 },
    { title: r`Reconnaître des entiers premiers entre eux`, prompt: r`Pour quel couple $(a\,;\,b)$ d'entiers peut-on appliquer directement le lemme de Gauss pour déduire de $a \mid bc$ que $a \mid c$ ?`, type: "qcm", options: [r`$(5\,;\,7)$`, r`$(6\,;\,9)$`, r`$(8\,;\,12)$`, r`$(4\,;\,6)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminer $c$ dans un intervalle`, prompt: r`On sait que $9 \mid 4c$ et que $c$ est un entier compris entre $10$ et $25$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Conclure d'une divisibilité par $13$`, prompt: r`On sait que $13 \mid 4c$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$4 \mid c$`, r`$c = 52$`, r`$13 \mid 4$`, r`$13 \mid c$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus petit $c$ tel que $13$ divise $4c$`, prompt: r`Quel est le plus petit entier naturel non nul $c$ tel que $13 \mid 4c$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Vérifier l'hypothèse de coprimalité`, prompt: r`Peut-on déduire de $4 \mid 6c$ que $4 \mid c$ en appliquant le lemme de Gauss ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Retrouver l'hypothèse manquante`, prompt: r`Dans l'énoncé « si $a \mid bc$ et ... , alors $a \mid c$ », quelle hypothèse manque-t-il pour obtenir le lemme de Gauss ?`, type: "qcm", options: [r`$b$ est un nombre premier`, r`$\mathrm{PGCD}(a\,;\,c) = 1$`, r`$\mathrm{PGCD}(a\,;\,b) = 1$`, r`$a \mid b$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Repérer les applications correctes de Gauss`, prompt: r`Parmi les raisonnements suivants, lesquels sont corrects ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $5 \mid 3c$ et $\mathrm{PGCD}(5\,;\,3) = 1$, alors $5 \mid c$`, r`Si $12 \mid 5c$ et $\mathrm{PGCD}(12\,;\,5) = 1$, alors $12 \mid c$`, r`Si $8 \mid 6c$ et $\mathrm{PGCD}(8\,;\,6) = 1$, alors $8 \mid c$`, r`Si $7 \mid 2c$ et $\mathrm{PGCD}(7\,;\,2) = 1$, alors $7 \mid c$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Contre-exemple sans l'hypothèse de coprimalité`, prompt: r`Pour montrer que l'hypothèse $\mathrm{PGCD}(a\,;\,b) = 1$ est indispensable, on prend $a = 4$ et $b = 6$. Quelle valeur de $c$ vérifie $4 \mid 6c$ sans que $4 \mid c$ ?`, type: "qcm", options: [r`$c = 1$`, r`$c = 2$`, r`$c = 3$`, r`$c = 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Simplifier avant d'appliquer Gauss`, prompt: r`Quel est le plus petit entier naturel non nul $c$ tel que $18 \mid 12c$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Justifier une étape de la démonstration`, prompt: r`Dans la démonstration du lemme de Gauss, on écrit $c = acu + bcv$. Pourquoi $a$ divise-t-il le terme $bcv$ ?`, type: "qcm", options: [r`Parce que $a \mid b$`, r`Parce que $a \mid bc$`, r`Parce que $b \mid c$`, r`Parce que $a \mid c$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Pourquoi Gauss ne s'applique pas directement`, prompt: r`Pourquoi ne peut-on pas appliquer directement le lemme de Gauss pour déduire de $6 \mid 4c$ que $6 \mid c$ ?`, type: "qcm", options: [r`Parce que $\mathrm{PGCD}(6\,;\,4) = 2 \neq 1$`, r`Parce que $4$ ne divise pas $6$`, r`Parce que $6$ n'est pas un nombre premier`, r`Parce que $c$ est nécessairement impair`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vrai ou faux sur le lemme de Gauss`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors $a \mid c$`, r`Si $a \mid bc$ et $a \mid c$, alors $\mathrm{PGCD}(a\,;\,b) = 1$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $b \mid ac$, alors $b \mid c$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 2$ et $a \mid bc$, alors $a \mid c$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Compter les solutions sous une contrainte`, prompt: r`On sait que $12 \mid 5c$ et que $c$ est un entier positif tel que $5c < 100$. Combien de valeurs de $c$ sont possibles ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Deux conditions de divisibilité simultanées`, prompt: r`Quel est le plus petit entier naturel non nul $n$ tel que $14 \mid 3n$ et $15 \mid 4n$ ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 5 },
    { title: r`Exprimer $10n$ après application de Gauss`, prompt: r`Soit $n$ un entier tel que $21 \mid 10n$. Le lemme de Gauss donne $n = 21k$ pour un certain entier $k$. Exprimer $10n$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "210*k", variable: "k" }, difficulty: 5 },
    { title: r`Analyser les conséquences pour $8 \mid 3c$`, prompt: r`On sait que $8 \mid 3c$ et que $c$ est un entier compris entre $1$ et $30$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$8 \mid c$`, r`$c = 12$ est une solution possible`, r`$c = 24$ est une solution possible`, r`$c$ est nécessairement pair`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Multiples de $15$ dans $15 \mid 8c$`, prompt: r`On sait que $15 \mid 8c$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$c$ est un multiple de $8$`, r`$c$ est un multiple de $120$`, r`$c$ est un multiple de $15$`, r`$c = 15$ uniquement`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s2": [
    { title: r`Énoncé du corollaire du lemme de Gauss`, prompt: r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, que peut-on affirmer ?`, type: "qcm", options: [r`$a + b \mid c$`, r`$a \mid b$`, r`$b \mid a$`, r`$ab \mid c$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Plus petit multiple de $3$ et de $5$`, prompt: r`Quel est le plus petit entier naturel non nul divisible à la fois par $3$ et par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Compléter la conclusion du corollaire`, prompt: r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors ... divise $c$. Compléter par le produit des deux entiers $a$ et $b$.`, type: "short", answer: { type: "short", accepted: ["ab", "ba"] }, difficulty: 1 },
    { title: r`Reconnaître un couple auquel appliquer le corollaire`, prompt: r`Pour quel couple $(a\,;\,b)$ le corollaire « $a \mid c$ et $b \mid c \Rightarrow ab \mid c$ » s'applique-t-il directement ?`, type: "qcm", options: [r`$(9\,;\,10)$`, r`$(4\,;\,6)$`, r`$(6\,;\,8)$`, r`$(12\,;\,15)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit multiple de $4$ et de $3$`, prompt: r`Quel est le plus petit entier naturel non nul $n$ tel que $4 \mid n$ et $3 \mid n$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Appliquer le corollaire avec $6$ et $5$`, prompt: r`On sait que $6 \mid c$ et $5 \mid c$. Que peut-on en déduire ?`, type: "qcm", options: [r`$11 \mid c$`, r`$20 \mid c$`, r`$30 \mid c$`, r`$60 \mid c$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deux feux clignotants`, prompt: r`Deux feux clignotent : le premier s'allume toutes les $5$ secondes, le second toutes les $7$ secondes. Ils viennent de s'allumer ensemble. Au bout de combien de secondes s'allumeront-ils à nouveau ensemble pour la première fois ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 2 },
    { title: r`Tester la condition de coprimalité`, prompt: r`Si $\mathrm{PGCD}(a\,;\,b) = 2$, $a \mid c$ et $b \mid c$, peut-on conclure que $ab \mid c$ comme dans le corollaire ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Justifier l'étape clé de la démonstration`, prompt: r`Dans la démonstration du corollaire, on écrit $c = ak$ et on sait que $b \mid ak$. Pourquoi peut-on affirmer que $b \mid k$ ?`, type: "qcm", options: [r`Parce que $b$ est un nombre premier`, r`Parce que $\mathrm{PGCD}(a\,;\,b) = 1$, donc le lemme de Gauss s'applique`, r`Parce que $a \mid k$`, r`Parce que $ab \mid c$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vrai ou faux sur le corollaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$`, r`Si $a \mid c$ et $b \mid c$, alors $ab \mid c$ quels que soient $a$ et $b$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 2$, $a \mid c$ et $b \mid c$, alors $ab \mid c$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $ab \mid c$, alors $a \mid c$ et $b \mid c$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Contre-exemple avec $4$ et $6$`, prompt: r`On prend $a = 4$ et $b = 6$. Quelle valeur de $c$ vérifie $4 \mid c$ et $6 \mid c$ sans que $24 \mid c$ ?`, type: "qcm", options: [r`$c = 8$`, r`$c = 12$`, r`$c = 24$`, r`$c = 18$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus petit multiple de $9$ et $4$ au-delà de $100$`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $100$ divisible par $9$ et par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 3 },
    { title: r`Retrouver la méthode de démonstration`, prompt: r`Quelle méthode permet de démontrer le corollaire « si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$ » ?`, type: "qcm", options: [r`On écrit $c = ak$, puis $a \mid k$ par le corollaire`, r`On utilise Bézout pour écrire $c = au + bv$`, r`On écrit $c = ak$, puis $b \mid k$ par le lemme de Gauss`, r`On écrit $c = ab$ puisque $a$ et $b$ divisent $c$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les multiples communs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $ab \mid c$, alors $a \mid c$ et $b \mid c$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $a + b \mid c$`, r`Si $4 \mid 12$ et $6 \mid 12$, alors $24 \mid 12$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Tester le corollaire avec $6$ et $10$`, prompt: r`Peut-on affirmer que si $6 \mid c$ et $10 \mid c$, alors $60 \mid c$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Plus petit multiple de $12$ et $5$ au-delà de $100$`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $100$ divisible par $12$ et par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 4 },
    { title: r`Déterminer $n$ dans un intervalle`, prompt: r`On sait que $4 \mid n$, $9 \mid n$ et $120 < n < 150$. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 144 }, difficulty: 5 },
    { title: r`Exprimer $n^2$ en fonction de $k$`, prompt: r`On sait que $14 \mid n$ et $15 \mid n$. Le corollaire donne $n = 210k$ pour un certain entier $k$. Exprimer $n^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "44100*k^2", variable: "k" }, difficulty: 5 },
    { title: r`Analyser les conséquences du corollaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $c$ est un multiple de $ab$`, r`Pour $a = 4$ et $b = 9$, si $4 \mid c$ et $9 \mid c$, alors $36 \mid c$`, r`Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $c = ab$`, r`Si $a = 6$ et $b = 10$, alors $6 \mid c$ et $10 \mid c$ impliquent $60 \mid c$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Conclusion pour $8 \mid c$ et $9 \mid c$`, prompt: r`On sait que $8 \mid c$ et $9 \mid c$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$72 \mid c$`, r`$17 \mid c$`, r`$c = 72$ uniquement`, r`$144 \mid c$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s3": [
    { title: r`Critère d'existence de solutions entières`, prompt: r`Soient $a$ et $b$ deux entiers non nuls, $d = \mathrm{PGCD}(a\,;\,b)$ et $c$ un entier. L'équation $ax + by = c$ admet des solutions entières si et seulement si :`, type: "qcm", options: [r`$a \mid c$`, r`$d \mid c$`, r`$c \mid d$`, r`$b \mid c$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer le PGCD dans une équation`, prompt: r`Pour l'équation $10x + 14y = 18$, quelle est la valeur de $d = \mathrm{PGCD}(10\,;\,14)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Tester l'existence de solutions`, prompt: r`L'équation $4x + 6y = 10$ admet-elle des solutions entières ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Repérer une équation sans solution`, prompt: r`Parmi les équations suivantes, laquelle n'admet aucune solution entière ?`, type: "qcm", options: [r`$4x + 6y = 7$`, r`$3x + 5y = 7$`, r`$2x + 3y = 5$`, r`$5x + 7y = 12$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit second membre possible`, prompt: r`Quel est le plus petit entier naturel non nul $c$ tel que l'équation $6x + 9y = c$ admette des solutions entières ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Simplifier une équation par son PGCD`, prompt: r`On considère l'équation $14x + 21y = 35$. Après avoir divisé les deux membres par $7$, quelle équation obtient-on ?`, type: "qcm", options: [r`$7x + 3y = 5$`, r`$2x + 3y = 7$`, r`$2x + 3y = 35$`, r`$2x + 3y = 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Compléter une solution particulière`, prompt: r`Quel entier $y$ vérifie l'égalité $5 \times 2 + 3y = 1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Décider de l'existence de solutions`, prompt: r`L'équation $9x + 15y = 22$ admet-elle des solutions entières ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Justifier l'absence de solutions`, prompt: r`Pourquoi l'équation $6x + 10y = 7$ n'admet-elle pas de solution entière ?`, type: "qcm", options: [r`Parce que $6$ et $10$ sont plus grands que $7$`, r`Parce que $7$ est impair`, r`Parce que $\mathrm{PGCD}(6\,;\,10) = 2$ ne divise pas $7$`, r`Parce que le second membre devrait être nul`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reconnaître les équations solubles`, prompt: r`Parmi les équations suivantes, lesquelles admettent au moins une solution entière ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$3x + 6y = 9$`, r`$4x + 10y = 7$`, r`$8x + 12y = 20$`, r`$15x + 25y = 12$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Reconnaître une solution particulière`, prompt: r`On veut résoudre l'équation $7x + 5y = 3$. Quel couple est une solution particulière ?`, type: "qcm", options: [r`$(-1\,;\,2)$`, r`$(1\,;\,-1)$`, r`$(2\,;\,-2)$`, r`$(0\,;\,1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Multiplier une identité de Bézout`, prompt: r`On sait que $13 \times 2 + 5 \times (-5) = 1$. En multipliant cette égalité par $3$, quelle valeur de $x$ obtient-on dans une solution de $13x + 5y = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Analyser l'équation $12x + 18y = 6$`, prompt: r`Que peut-on affirmer de l'équation $12x + 18y = 6$ ?`, type: "qcm", options: [r`L'équation n'a pas de solution`, r`L'équation admet des solutions, par exemple $(-1\,;\,1)$`, r`L'équation admet des solutions, par exemple $(1\,;\,-1)$`, r`L'équation n'a pas de solution car $6$ n'est pas divisible par $12$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Trouver $y$ dans une solution`, prompt: r`Quel entier $y$ vérifie l'égalité $4 \times (-2) + 9y = 1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Vrai ou faux sur le critère de résolution`, prompt: r`Soient $a$ et $b$ deux entiers non nuls, $d = \mathrm{PGCD}(a\,;\,b)$ et $c$ un entier. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'équation $ax + by = c$ a des solutions entières si et seulement si $d \mid c$`, r`Si $d \mid c$, on obtient une solution en multipliant une identité de Bézout par $\frac{c}{d}$`, r`Si $(x\,;\,y)$ est une solution de $ax + by = c$, alors $d$ divise $c$`, r`L'équation $ax + by = c$ admet toujours des solutions entières`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Compter les seconds membres favorables`, prompt: r`Combien y a-t-il d'entiers $c$ compris entre $1$ et $20$ tels que l'équation $6x + 10y = c$ admette des solutions entières ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Analyser l'équation $21x + 14y = 8$`, prompt: r`Que peut-on dire de l'équation $21x + 14y = 8$ ?`, type: "qcm", options: [r`Elle n'a pas de solution entière car $8$ n'est pas divisible par $7$`, r`Elle admet une solution car $8$ est pair`, r`Elle admet une solution car $21$ et $14$ sont des multiples de $7$`, r`Elle admet exactement une solution entière`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Diviser une équation par son PGCD`, prompt: r`Après avoir divisé les deux membres de l'équation $20x + 12y = 16$ par $4$, on obtient $5x + 3y = k$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Sélectionner les seconds membres valables`, prompt: r`L'équation $12x + 18y = c$ admet des solutions entières. Quelles valeurs de $c$ conviennent ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$c = 8$`, r`$c = 12$`, r`$c = 21$`, r`$c = 30$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
    { title: r`Compter les $c$ entre $-5$ et $5$`, prompt: r`Combien y a-t-il d'entiers $c$ dans l'ensemble $\{-5\,;\,-4\,;\,\ldots\,;\,4\,;\,5\}$ tels que l'équation $8x + 12y = c$ admette des solutions entières ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s4": [
    { title: r`Structure des solutions de $5x + 7y = 1$`, prompt: r`Le couple $(3\,;\,-2)$ est une solution de l'équation $5x + 7y = 1$. Laquelle des familles suivantes donne toutes les solutions entières ?`, type: "qcm", options: [r`$x = 3 + 5t$, $y = -2 - 7t$`, r`$x = 3 + 7t$, $y = -2 - 5t$`, r`$x = 3 + 7t$, $y = -2 + 5t$`, r`$x = 3 - 7t$, $y = -2 - 5t$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $x$ pour une valeur de $t$`, prompt: r`On sait que $3 \times (-1) + 4 \times 1 = 1$. Les solutions de $3x + 4y = 1$ sont $x = -1 + 4t$ et $y = 1 - 3t$, avec $t \in \mathbb{Z}$. Quelle est la valeur de $x$ pour $t = 2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Nature du paramètre $t$`, prompt: r`Dans la formule $x = x_0 + \frac{b}{d}t$, $y = y_0 - \frac{a}{d}t$ donnant toutes les solutions de $ax + by = c$, à quel ensemble appartient le paramètre $t$ ? Répondre par un symbole usuel.`, type: "short", answer: { type: "short", accepted: ["Z", "ZZ"] }, difficulty: 1 },
    { title: r`Obtenir une solution avec $t = 3$`, prompt: r`Pour l'équation $2x + 5y = 7$, le couple $(1\,;\,1)$ est une solution. Les solutions sont $x = 1 + 5t$ et $y = 1 - 2t$, avec $t \in \mathbb{Z}$. Quel couple obtient-on pour $t = 3$ ?`, type: "qcm", options: [r`$(16\,;\,-5)$`, r`$(16\,;\,7)$`, r`$(11\,;\,-5)$`, r`$(7\,;\,-4)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Variation de $y$ avec le paramètre`, prompt: r`On a $5 \times 1 + 2 \times (-1) = 3$. Les solutions de $5x + 2y = 3$ sont $x = 1 + 2t$ et $y = -1 - 5t$, avec $t \in \mathbb{Z}$. Quelle est la valeur de $x$ pour $t = -1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Structure des solutions de $4x + 6y = 10$`, prompt: r`Le couple $(1\,;\,1)$ vérifie $4x + 6y = 10$. Laquelle des familles suivantes donne toutes les solutions entières de cette équation ?`, type: "qcm", options: [r`$x = 1 + 6t$, $y = 1 - 4t$`, r`$x = 1 + 2t$, $y = 1 - 3t$`, r`$x = 1 + 3t$, $y = 1 - 2t$`, r`$x = 1 + 3t$, $y = 1 + 2t$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Application numérique avec $6x + 15y = 9$`, prompt: r`Le couple $(-1\,;\,1)$ est une solution de $6x + 15y = 9$. Les solutions sont $x = -1 + 5t$ et $y = 1 - 2t$, avec $t \in \mathbb{Z}$. Quelle est la valeur de $x$ pour $t = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Pas d'avancement en $x$`, prompt: r`Dans la structure des solutions de $ax + by = c$, avec $d = \mathrm{PGCD}(a\,;\,b)$, de combien $x$ augmente-t-il lorsque $t$ augmente de $1$ ? Donner l'expression littérale.`, type: "short", answer: { type: "short", accepted: ["b/d", "b sur d"] }, difficulty: 2 },
    { title: r`Effet d'une augmentation de $t$`, prompt: r`Soit $(x_0\,;\,y_0)$ une solution particulière de $ax + by = c$, de PGCD $d$. Les solutions sont $x = x_0 + \frac{b}{d}t$ et $y = y_0 - \frac{a}{d}t$. Lorsque $t$ augmente de $1$, comment varient $x$ et $y$ ?`, type: "qcm", options: [r`$x$ augmente de $\frac{a}{d}$ et $y$ diminue de $\frac{b}{d}$`, r`$x$ augmente de $\frac{b}{d}$ et $y$ diminue de $\frac{a}{d}$`, r`$x$ diminue de $\frac{b}{d}$ et $y$ augmente de $\frac{a}{d}$`, r`$x$ augmente de $\frac{b}{d}$ et $y$ augmente de $\frac{a}{d}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés de la structure des solutions`, prompt: r`Soit $(x_0\,;\,y_0)$ une solution particulière de $ax + by = c$, où $a$ et $b$ sont non nuls et $d = \mathrm{PGCD}(a\,;\,b)$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tout $t \in \mathbb{Z}$, le couple $\left(x_0 + \frac{b}{d}t\,;\,y_0 - \frac{a}{d}t\right)$ est solution`, r`Toutes les solutions s'obtiennent avec un même entier $t$ dans cette formule`, r`Le paramètre $t$ peut être n'importe quel nombre réel`, r`En remplaçant $t$ par $t + 1$, $x$ augmente de $\frac{b}{a}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Reconnaître une solution de $8x + 12y = 20$`, prompt: r`Parmi les couples suivants, lequel est solution de l'équation $8x + 12y = 20$ ?`, type: "qcm", options: [r`$(10\,;\,1)$`, r`$(4\,;\,1)$`, r`$(-2\,;\,1)$`, r`$(7\,;\,-3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Trouver le paramètre pour dépasser $20$`, prompt: r`Pour l'équation $10x + 15y = 25$, le couple $(1\,;\,1)$ est une solution et les solutions sont $x = 1 + 3t$, $y = 1 - 2t$, avec $t \in \mathbb{Z}$. Quel est le plus petit entier $t$ tel que $x \ge 20$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Calculer un couple pour $t = 3$`, prompt: r`Le couple $(-1\,;\,2)$ est une solution de $9x + 12y = 15$. Les solutions sont $x = -1 + 4t$ et $y = 2 - 3t$, avec $t \in \mathbb{Z}$. Quel couple obtient-on pour $t = 3$ ?`, type: "qcm", options: [r`$(11\,;\,-7)$`, r`$(-13\,;\,-7)$`, r`$(11\,;\,11)$`, r`$(8\,;\,-7)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vérifier des couples de $12x + 18y = 30$`, prompt: r`L'équation $12x + 18y = 30$ admet le couple $(1\,;\,1)$ comme solution, et ses solutions sont $x = 1 + 3t$, $y = 1 - 2t$, avec $t \in \mathbb{Z}$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(4\,;\,-1)$ est une solution`, r`$(-2\,;\,3)$ est une solution`, r`$(7\,;\,-3)$ est une solution`, r`$(10\,;\,-3)$ est une solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Choisir la bonne famille pour $7x + 5y = 4$`, prompt: r`Soit $(x_0\,;\,y_0)$ une solution particulière de $7x + 5y = 4$. Laquelle des familles suivantes donne toutes les solutions entières ?`, type: "qcm", options: [r`$x = x_0 + 7t$, $y = y_0 - 5t$`, r`$x = x_0 + 5t$, $y = y_0 + 7t$`, r`$x = x_0 + 5t$, $y = y_0 - 7t$`, r`$x = x_0 + 7t$, $y = y_0 + 5t$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus petit $x$ positif pour $14x + 21y = 35$`, prompt: r`On considère l'équation $14x + 21y = 35$. Le couple $(-2\,;\,3)$ est une solution et les solutions sont $x = -2 + 3t$, $y = 3 - 2t$, avec $t \in \mathbb{Z}$. Quel est le plus petit entier naturel non nul $x$ parmi les abscisses des solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Seuil sur le paramètre dans $15x + 25y = 40$`, prompt: r`Le couple $(1\,;\,1)$ est une solution de $15x + 25y = 40$. Les solutions sont $x = 1 + 5t$, $y = 1 - 3t$, avec $t \in \mathbb{Z}$. Quel est le plus petit entier $t$ tel que $x > 30$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Exprimer $x + 2y$ en fonction de $t$`, prompt: r`Le couple $(-1\,;\,2)$ est une solution de $6x + 10y = 14$. Les solutions s'écrivent $x = -1 + 5t$ et $y = 2 - 3t$, avec $t \in \mathbb{Z}$. Exprimer $x + 2y$ en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "3-t", variable: "t" }, difficulty: 5 },
    { title: r`Interpréter le vecteur de déplacement`, prompt: r`Soit $(x_0\,;\,y_0)$ une solution particulière de $ax + by = c$, avec $a$ et $b$ non nuls et $d = \mathrm{PGCD}(a\,;\,b)$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Toutes les solutions s'obtiennent en ajoutant des multiples du vecteur $\left(\frac{b}{d}\,;\,-\frac{a}{d}\right)$ à une solution particulière`, r`Deux solutions distinctes ont toujours la même abscisse`, r`Pour $t = -1$, on obtient $x = x_0 - \frac{b}{d}$ et $y = y_0 + \frac{a}{d}$`, r`L'équation admet un nombre fini de solutions`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Structure complète de $10x + 12y = 8$`, prompt: r`Le couple $(2\,;\,-1)$ vérifie $10x + 12y = 8$. Laquelle des familles suivantes donne toutes les solutions entières de cette équation ?`, type: "qcm", options: [r`$x = 2 + 5t$, $y = -1 - 6t$`, r`$x = 2 + 6t$, $y = -1 - 5t$`, r`$x = 2 + 6t$, $y = -1 + 5t$`, r`$x = 2 + 12t$, $y = -1 - 10t$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s5": [
    { title: r`Factorisation de $x^2 - y^2$`, prompt: r`Pour tous réels $x$ et $y$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$x^2 - y^2 = (x - y)^2$`, r`$x^2 - y^2 = (x - y)(x + y)$`, r`$x^2 - y^2 = (x + y)^2$`, r`$x^2 - y^2 = x(x - y)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer une différence de carrés`, prompt: r`En utilisant l'identité $x^2 - y^2 = (x - y)(x + y)$, calculer $7^2 - 4^2$.`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 1 },
    { title: r`Résoudre $x^2 - y^2 = 0$`, prompt: r`L'équation $x^2 - y^2 = 0$ admet-elle des solutions entières naturelles autres que les couples de la forme $(x\,;\,x)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reconnaître une solution de $x^2 - y^2 = 7$`, prompt: r`Parmi les couples d'entiers naturels suivants, lequel vérifie $x^2 - y^2 = 7$ avec $x > y$ ?`, type: "qcm", options: [r`$(5\,;\,2)$`, r`$(3\,;\,2)$`, r`$(7\,;\,1)$`, r`$(4\,;\,3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Résoudre $x^2 - y^2 = 11$`, prompt: r`Quel est l'entier naturel $y$ dans l'unique solution en entiers naturels $x > y \ge 0$ de l'équation $x^2 - y^2 = 11$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Reconnaître une solution de $x^2 - y^2 = 8$`, prompt: r`Parmi les couples d'entiers naturels suivants, lequel vérifie $x^2 - y^2 = 8$ ?`, type: "qcm", options: [r`$(4\,;\,2)$`, r`$(5\,;\,3)$`, r`$(3\,;\,1)$`, r`$(6\,;\,2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter les solutions de $x^2 - y^2 = 45$`, prompt: r`Combien de couples $(x\,;\,y)$ d'entiers naturels tels que $x > y > 0$ vérifient $x^2 - y^2 = 45$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Existence de solutions pour $x^2 - y^2 = 6$`, prompt: r`L'équation $x^2 - y^2 = 6$ admet-elle des solutions entières ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Justifier l'absence de solution modulo $4$`, prompt: r`Pourquoi l'équation $x^2 - y^2 = 10$ n'admet-elle aucune solution entière ?`, type: "qcm", options: [r`Parce que $10$ est pair`, r`Parce que $10 \equiv 2 \pmod{4}$, alors qu'un carré est congru à $0$ ou $1$ modulo $4$`, r`Parce que $10$ n'est pas un carré parfait`, r`Parce que $x^2 - y^2$ est toujours négatif`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Repérer les équations qui ont des solutions`, prompt: r`Parmi les équations suivantes, lesquelles admettent au moins une solution entière ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x^2 - y^2 = 12$`, r`$x^2 - y^2 = 20$`, r`$x^2 - y^2 = 18$`, r`$x^2 - y^2 = 16$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des abscisses pour $x^2 - y^2 = 24$`, prompt: r`On considère les couples d'entiers naturels $(x\,;\,y)$ tels que $x > y > 0$ et $x^2 - y^2 = 24$. Quelle est la somme de toutes les valeurs possibles de $x$ ?`, type: "qcm", options: [r`$12$`, r`$10$`, r`$14$`, r`$24$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus grande valeur de $y$ pour $x^2 - y^2 = 32$`, prompt: r`Parmi toutes les solutions en entiers naturels $x > y > 0$ de l'équation $x^2 - y^2 = 32$, quelle est la plus grande valeur possible de $y$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^2 - y^2 = 16$`, prompt: r`Combien de couples $(x\,;\,y)$ d'entiers naturels tels que $x > y > 0$ vérifient $x^2 - y^2 = 16$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés de la factorisation`, prompt: r`Pour l'équation $x^2 - y^2 = N$, on pose $u = x - y$ et $v = x + y$ avec $x > y > 0$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`On a $uv = N$`, r`Les entiers $u$ et $v$ ont la même parité`, r`Si $N \equiv 2 \pmod{4}$, il n'y a aucune solution entière`, r`On peut choisir $u$ et $v$ de parités différentes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver $x$ et $y$ à partir de $x - y = 2$`, prompt: r`On cherche les entiers naturels $x > y > 0$ tels que $x^2 - y^2 = 28$ et $x - y = 2$. Quel couple obtient-on ?`, type: "qcm", options: [r`$(16\,;\,2)$`, r`$(6\,;\,8)$`, r`$(7\,;\,3)$`, r`$(8\,;\,6)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Entiers qui ne sont pas une différence de carrés`, prompt: r`Parmi les entiers $N$ tels que $1 \le N \le 20$, combien ne peuvent pas s'écrire sous la forme $x^2 - y^2$ avec $x$ et $y$ entiers ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Compter les solutions de $x^2 - y^2 = 60$`, prompt: r`Combien de couples $(x\,;\,y)$ d'entiers naturels tels que $x > y > 0$ vérifient $x^2 - y^2 = 60$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Exprimer une différence de carrés consécutifs`, prompt: r`Soit $k$ un entier naturel non nul. On pose $x = k + 1$ et $y = k$. Exprimer $x^2 - y^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "2*k+1", variable: "k" }, difficulty: 5 },
    { title: r`Analyser les solutions de $x^2 - y^2 = 72$`, prompt: r`On considère l'équation $x^2 - y^2 = 72$ en entiers naturels $x > y > 0$. Quelles affirmations sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Le couple $(9\,;\,3)$ est solution`, r`Le couple $(11\,;\,7)$ est solution`, r`Le couple $(19\,;\,17)$ est solution`, r`L'équation admet exactement deux couples solutions`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Critère de représentation comme différence de carrés`, prompt: r`Un entier $N$ s'écrit comme différence de deux carrés d'entiers si et seulement si :`, type: "qcm", options: [r`$N$ n'est pas congru à $2$ modulo $4$`, r`$N$ est nécessairement impair`, r`$N$ est un carré parfait`, r`$N$ est divisible par $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p8-s6": [
    { title: r`Reste d'un carré modulo $4$`, prompt: r`Pour tout entier $n$, quel est le reste possible de $n^2$ dans la division euclidienne par $4$ ?`, type: "qcm", options: [r`$0$ uniquement`, r`$1$ uniquement`, r`$0$ ou $1$`, r`$0$, $1$, $2$ ou $3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer un reste modulo $4$`, prompt: r`Quel est le reste de $2031$ dans la division euclidienne par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Existence pour $x^2 + y^2 = 2027$`, prompt: r`L'équation $x^2 + y^2 = 2027$ admet-elle des solutions entières ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reste interdit pour une somme de deux carrés`, prompt: r`Parmi les restes suivants modulo $4$, lequel ne peut jamais être celui de $x^2 + y^2$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reste de $x^2 + y^2$ modulo $4$`, prompt: r`Quel est le reste modulo $4$ de $x^2 + y^2$ lorsque $x = 5$ et $y = 7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Justifier l'absence de solution pour $x^2 + y^2 = 2035$`, prompt: r`Pourquoi l'équation $x^2 + y^2 = 2035$ n'admet-elle aucune solution entière ?`, type: "qcm", options: [r`Parce que $2035$ est trop grand`, r`Parce que $2035 \equiv 3 \pmod{4}$ et qu'une somme de deux carrés n'est jamais congrue à $3$ modulo $4$`, r`Parce que $2035$ est impair`, r`Parce que $x^2 + y^2$ est toujours pair`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste lorsque $x$ est impair et $y$ pair`, prompt: r`On suppose que $x$ est impair et que $y$ est pair. À quel reste modulo $4$ est congrue la somme $x^2 + y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Existence pour $x^2 + y^2 = 100$`, prompt: r`L'équation $x^2 + y^2 = 100$ admet-elle des solutions entières ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reste d'un carré impair modulo $8$`, prompt: r`Pour tout entier impair $n$, à quel reste modulo $8$ est congru $n^2$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$7$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Repérer les équations sans solution`, prompt: r`Parmi les équations suivantes, lesquelles n'ont aucune solution entière ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x^2 + y^2 = 2027$`, r`$x^2 + y^2 = 2025$`, r`$x^2 + y^2 = 2031$`, r`$x^2 + y^2 = 2000$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Restes possibles d'un carré modulo $8$`, prompt: r`Modulo $8$, quels sont les restes possibles d'un carré $n^2$ ?`, type: "qcm", options: [r`$0$, $1$ ou $4$`, r`$0$ ou $1$`, r`$0$, $1$, $2$ ou $4$`, r`$0$, $1$, $4$ ou $7$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de restes possibles modulo $8$ pour $x^2 + y^2$`, prompt: r`Combien de valeurs distinctes modulo $8$ la somme $x^2 + y^2$ peut-elle prendre lorsque $x$ et $y$ parcourent les entiers ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Justifier l'absence de solution pour $x^2 + y^2 = 2038$`, prompt: r`Pourquoi l'équation $x^2 + y^2 = 2038$ n'admet-elle aucune solution entière ?`, type: "qcm", options: [r`Parce que $2038 \equiv 1 \pmod{8}$`, r`Parce que $2038$ est pair`, r`Parce que $2038 \equiv 6 \pmod{8}$, or une somme de deux carrés n'est jamais congrue à $6$ modulo $8$`, r`Parce que $2038 \equiv 2 \pmod{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Restes d'un carré modulo $9$`, prompt: r`Parmi les restes suivants modulo $9$, lesquels peuvent être le reste d'un carré $n^2$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$0$`, r`$2$`, r`$4$`, r`$7$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Preuve par le modulo $9$ pour $x^2 + y^2 = 2049$`, prompt: r`Quel argument permet de prouver que l'équation $x^2 + y^2 = 2049$ n'a aucune solution entière ?`, type: "qcm", options: [r`$2049 \equiv 1 \pmod{4}$, ce qui est impossible pour une somme de deux carrés`, r`$2049 \equiv 6 \pmod{9}$, or une somme de deux carrés n'est jamais congrue à $6$ modulo $9$`, r`$2049$ est impair`, r`$2049 \equiv 1 \pmod{8}$, ce qui est impossible pour une somme de deux carrés`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de restes possibles modulo $9$ pour $x^2 + y^2$`, prompt: r`Combien de valeurs distinctes modulo $9$ la somme $x^2 + y^2$ peut-elle prendre lorsque $x$ et $y$ parcourent les entiers ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Compter les entiers exclus modulo $4$`, prompt: r`Combien d'entiers $N$ tels que $1 \le N \le 50$ vérifient $N \equiv 3 \pmod{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Développer le carré d'un entier impair`, prompt: r`Développer l'expression $(2n + 1)^2$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4*n^2+4*n+1", variable: "n" }, difficulty: 5 },
    { title: r`Synthèse sur les congruences des carrés`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{4}$`, r`Une somme de deux carrés n'est jamais congrue à $3$ modulo $4$`, r`Modulo $8$, un carré peut être congru à $6$`, r`Modulo $9$, une somme de deux carrés n'est jamais congrue à $3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Choisir le bon test modulo pour $x^2 + y^2 = 2121$`, prompt: r`On veut prouver que l'équation $x^2 + y^2 = 2121$ n'a aucune solution entière. Quel test modulo permet de le faire ?`, type: "qcm", options: [r`Modulo $2$`, r`Modulo $4$`, r`Modulo $9$`, r`Modulo $5$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p9-s0": [
    { title: r`Reste de la division euclidienne de $-143$ par $7$`, prompt: r`Dans la division euclidienne de $-143$ par $7$, le reste est :`, type: "qcm", options: [r`$-3$`, r`$4$`, r`$3$`, r`$-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reste de $145$ par $12$`, prompt: r`Quel est le reste de la division euclidienne de $145$ par $12$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Le nombre $1$ est-il premier ?`, prompt: r`Le nombre $1$ est-il un nombre premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Lire la notation $7 \mid 42$`, prompt: r`L'écriture $7 \mid 42$ se lit :`, type: "qcm", options: [r`$7$ est un multiple de $42$`, r`$42$ divise $7$`, r`$7$ divise $42$`, r`$42$ n'est pas un multiple de $7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compter les nombres premiers jusqu'à $5$`, prompt: r`Combien y a-t-il de nombres premiers parmi $1$, $2$, $3$, $4$ et $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Repérer une écriture fausse`, prompt: r`Laquelle de ces écritures est fausse ?`, type: "qcm", options: [r`$7 \mid 42$`, r`$42 \mid 7$`, r`$3 \mid 42$`, r`$42 = 7 \times 6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Le nombre $2$ est-il premier ?`, prompt: r`Le nombre $2$ est-il un nombre premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Plus petit nombre premier`, prompt: r`Quel est le plus petit entier $p \ge 2$ qui est un nombre premier ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Test de primalité de $323$`, prompt: r`Pour tester si $323$ est un nombre premier, jusqu'à quel nombre premier faut-il essayer de diviser ?`, type: "qcm", options: [r`$7$`, r`$11$`, r`$13$`, r`$17$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Pièges sur $1$, $2$ et les nombres premiers`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le nombre $1$ n'est pas premier.`, r`Le nombre $2$ est premier.`, r`Tout nombre pair est composé.`, r`Tout nombre premier est impair.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Que conclure de $6 \mid 2 \times 3$ ?`, prompt: r`On sait que $6 \mid 2 \times 3$. Que peut-on en conclure ?`, type: "qcm", options: [r`$6 \mid 2$ ou $6 \mid 3$`, r`$a \mid bc$ n'entraîne pas $a \mid b$ ou $a \mid c$ en général`, r`$6 \mid 2$`, r`$6 \mid 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de diviseurs de $72$`, prompt: r`Combien de diviseurs positifs possède le nombre $72$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`$4 \mid 12$ et $6 \mid 12$`, prompt: r`On a $4 \mid 12$ et $6 \mid 12$. Que peut-on en conclure pour $24 \mid 12$ ?`, type: "qcm", options: [r`oui, car $4$ et $6$ divisent $12$`, r`oui, car $4 \times 6 = 24$`, r`non : $24$ ne divise pas $12$, car $\mathrm{PGCD}(4,6) = 2 \neq 1$`, r`non, car $6$ ne divise pas $4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`PPCM de $12$ et $18$`, prompt: r`Quel est le plus petit commun multiple de $12$ et de $18$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Piège des signes dans $\mathrm{PGCD} \times \mathrm{PPCM}$`, prompt: r`L'égalité $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$ est-elle vraie avec $a = -12$ et $b = 18$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Simplifier une congruence par $3$`, prompt: r`On a $2 \times 3 \equiv 4 \times 3 \pmod{6}$. Peut-on simplifier par $3$ pour obtenir $2 \equiv 4 \pmod{6}$ ?`, type: "qcm", options: [r`oui, car $3$ est non nul`, r`oui, car $3$ divise $6$`, r`non, car $3$ n'est pas premier avec le module $6$`, r`non, car $2$ et $4$ sont pairs`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Reste de $2^{10}$ par $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Coefficient de Bézout pour $35$ et $18$`, prompt: r`Quel entier $u$, choisi parmi $-1$, $0$ et $1$, vérifie $35u + 18v = 1$ pour un certain entier $v$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Vraies affirmations d'arithmétique`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $d$ est un diviseur commun de $a$ et $b$, alors $d$ divise $a+b$.`, r`Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$.`, r`Si $a \mid c$ et $b \mid c$, alors $ab \mid c$.`, r`Dans une division euclidienne, le reste peut être négatif.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Reste d'un carré modulo $4$`, prompt: r`Quelles sont les valeurs possibles du reste d'un carré $x^2$ dans la division euclidienne par $4$ ?`, type: "qcm", options: [r`$0$ ou $1$`, r`$0$ ou $2$`, r`$1$ ou $2$`, r`$0$, $1$, $2$ ou $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s0": [
    { title: r`Reste de 10 puissance 3 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $10^3$ par $7$ ?`, type: "qcm", options: [r`$0$`, r`$6$`, r`$1$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient de 1001 par 7`, prompt: r`Quel est le quotient de la division euclidienne de $1\,001$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 143 }, difficulty: 1 },
    { title: r`Divisibilité de 1001 par 13`, prompt: r`Vrai ou faux : $1\,001$ est divisible par $13$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Appliquer le critère à 47 235`, prompt: r`Quel est le reste de la division euclidienne de $47\,235$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Reconnaître les multiples de 11`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $11$ ?`, type: "multi", options: [r`$1\,001$`, r`$3\,456$`, r`$5\,313$`, r`$8\,008$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Reste de 1 234 567 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $1\,234\,567$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Congruence de la somme alternée modulo 1001`, prompt: r`Soit $N$ un entier dont les blocs de trois chiffres, lus de la droite vers la gauche, sont $B_0$, $B_1$, $B_2$, \ldots. On pose $S = B_0 - B_1 + B_2 - B_3 + \cdots$. À quoi $N$ est-il congru modulo $1\,001$ ?`, type: "qcm", options: [r`$S$`, r`$-S$`, r`$0$`, r`$B_0 + B_1 + B_2 + \cdots$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de 4 518 372 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $4\,518\,372$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Tester 58 487 par 7, 11 et 13`, prompt: r`Soit $N = 58\,487$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$7 \mid N$ seulement`, r`$11 \mid N$ et $13 \mid N$`, r`$13 \mid N$ seulement`, r`$N$ n'est divisible par aucun des trois nombres $7$, $11$, $13$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reconnaître les multiples de 7`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $7$ ?`, type: "multi", options: [r`$2\,002$`, r`$4\,893$`, r`$7\,315$`, r`$3\,517$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme alternée sur quatre blocs`, prompt: r`Quel est le reste de la division euclidienne de $12\,345\,678\,901$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reste de 555 444 333 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $555\,444\,333$ par $13$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les nombres de type abcabc`, prompt: r`Combien de nombres entiers de six chiffres s'écrivent avec deux blocs identiques de trois chiffres, c'est-à-dire de la forme $\overline{abc\,abc}$ avec $a \ne 0$ ?`, type: "qcm", options: [r`$90$`, r`$900$`, r`$999$`, r`$9\,000$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Compter les multiples de 7, 11 ou 13 jusqu'à 1000`, prompt: r`Combien d'entiers compris entre $1$ et $1\,000$ sont divisibles par $7$, par $11$ ou par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 280 }, difficulty: 4 },
    { title: r`Reconnaître les multiples de 13`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $13$ ?`, type: "multi", options: [r`$1\,001$`, r`$4\,628$`, r`$5\,837$`, r`$9\,107$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Puissance de 10 et critère par blocs`, prompt: r`Quel est le reste de la division euclidienne de $10^{2025}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Reste d'un grand nombre modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $2\,025\,202\,520\,252$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Multiples simultanés de 7, 11 et 13 à six chiffres`, prompt: r`Combien de nombres entiers de six chiffres (compris entre $100\,000$ et $999\,999$) sont divisibles à la fois par $7$, par $11$ et par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 900 }, difficulty: 5 },
    { title: r`Reconnaître les multiples de 1001`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles à la fois par $7$, par $11$ et par $13$ ?`, type: "multi", options: [r`$123\,123$`, r`$456\,456$`, r`$1\,001\,001$`, r`$999\,999$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Multiples de 77 non multiples de 13`, prompt: r`Combien d'entiers compris entre $1$ et $10\,000$ sont divisibles par $7$ et par $11$, mais pas par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s1": [
    { title: r`Appliquer la méthode de l'inverse modulo 7`, prompt: r`La congruence $3x \equiv 4 \pmod 7$ a pour unique solution modulo $7$ :`, type: "qcm", options: [r`$1$`, r`$4$`, r`$6$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus petite solution positive modulo 9`, prompt: r`Quelle est la plus petite solution strictement positive de la congruence $2x \equiv 6 \pmod 9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Tester l'existence d'une solution`, prompt: r`Vrai ou faux : la congruence $4x \equiv 1 \pmod 6$ possède des solutions. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Compter les solutions modulo 9`, prompt: r`Combien de solutions la congruence $6x \equiv 3 \pmod 9$ possède-t-elle modulo $9$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Trouver l'inverse de 5 modulo 8`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $5x \equiv 1 \pmod 8$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Résoudre une congruence avec pgcd 2`, prompt: r`Quelle est la plus petite solution strictement positive de la congruence $6x \equiv 2 \pmod{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Étudier une congruence non résoluble`, prompt: r`La congruence $4x \equiv 3 \pmod{10}$ :`, type: "qcm", options: [r`n'a aucune solution`, r`a exactement une solution modulo $10$`, r`a exactement deux solutions modulo $10$`, r`a exactement cinq solutions modulo $10$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des solutions modulo 12`, prompt: r`Quelle est la somme des solutions modulo $12$ de la congruence $4x \equiv 8 \pmod{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Décrire l'ensemble solution modulo 8`, prompt: r`L'ensemble des solutions modulo $8$ de la congruence $2x \equiv 4 \pmod 8$ est :`, type: "qcm", options: [r`$\{2\}$`, r`$\{2\,;\,6\}$`, r`$\{4\}$`, r`$\{0\,;\,4\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reconnaître les congruences solvables`, prompt: r`Parmi les congruences suivantes, lesquelles possèdent au moins une solution ?`, type: "multi", options: [r`$4x \equiv 1 \pmod 6$`, r`$6x \equiv 9 \pmod{15}$`, r`$8x \equiv 6 \pmod{12}$`, r`$10x \equiv 5 \pmod{15}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Résoudre une congruence modulo 17`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $7x \equiv 3 \pmod{17}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Nombre de solutions modulo 18`, prompt: r`Combien de solutions la congruence $12x \equiv 6 \pmod{18}$ possède-t-elle modulo $18$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre 35x congru à 10 modulo 50`, prompt: r`Quelle est la plus petite solution strictement positive de la congruence $35x \equiv 10 \pmod{50}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Simplifier par le pgcd 3`, prompt: r`La congruence $15x \equiv 12 \pmod{21}$ équivaut à :`, type: "qcm", options: [r`$x \equiv 5 \pmod 7$`, r`$x \equiv 4 \pmod 7$`, r`$x \equiv 5 \pmod{21}$`, r`$x \equiv 2 \pmod 7$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Congruences à quatre solutions modulo 24`, prompt: r`Parmi les congruences suivantes modulo $24$, lesquelles possèdent exactement $4$ solutions modulo $24$ ?`, type: "multi", options: [r`$4x \equiv 8 \pmod{24}$`, r`$4x \equiv 6 \pmod{24}$`, r`$4x \equiv 12 \pmod{24}$`, r`$20x \equiv 12 \pmod{24}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Trouver l'inverse de 43 modulo 97`, prompt: r`Quel est l'entier $x$ compris entre $1$ et $96$ tel que $43x \equiv 1 \pmod{97}$ ?`, type: "numeric", answer: { type: "numeric", value: 88 }, difficulty: 4 },
    { title: r`Nombre de solutions modulo 60`, prompt: r`Combien de solutions la congruence $36x \equiv 12 \pmod{60}$ possède-t-elle modulo $60$ ?`, type: "qcm", options: [r`$0$`, r`$4$`, r`$12$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Compter les solutions dans un intervalle`, prompt: r`Pour combien d'entiers $x$ de $\{0\,;\,1\,;\,\ldots\,;\,99\}$ a-t-on $12x \equiv 8 \pmod{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Résoudre une congruence modulo 31`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $13x \equiv 7 \pmod{31}$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 6 },
    { title: r`Trouver l'inverse de 11 modulo 1000`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $11x \equiv 5 \pmod{1\,000}$ ?`, type: "numeric", answer: { type: "numeric", value: 455 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s2": [
    { title: r`Énoncer le petit théorème de Fermat`, prompt: r`Si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors $a^{p-1}$ est congru modulo $p$ à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$p-1$`, r`$a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer 2 puissance 12 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $2^{12}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Vérifier des congruences modulo 7`, prompt: r`Parmi les congruences suivantes modulo $7$, lesquelles sont vraies ?`, type: "multi", options: [r`$2^6 \equiv 1 \pmod 7$`, r`$3^6 \equiv 1 \pmod 7$`, r`$5^6 \equiv 1 \pmod 7$`, r`$7^6 \equiv 1 \pmod 7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Seconde forme du théorème pour p = 5`, prompt: r`Vrai ou faux : pour tout entier relatif $a$, on a $a^5 \equiv a \pmod 5$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calculer 5 puissance 16 modulo 17`, prompt: r`Quel est le reste de la division euclidienne de $5^{16}$ par $17$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$5$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Réduire l'exposant 101 modulo 12`, prompt: r`Quel est le reste de la division euclidienne de $2^{101}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Réduire l'exposant 100 modulo 6`, prompt: r`Quel est le reste de la division euclidienne de $3^{100}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reste de 2 puissance 2023 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $2^{2023}$ par $11$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reste de 5 puissance 17 modulo 17`, prompt: r`Quel est le reste de la division euclidienne de $5^{17}$ par $17$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reconnaître les applications valides`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$.`, r`Pour tout entier $a$ et tout nombre premier $p$, $a^p \equiv a \pmod p$.`, r`$2^{10} \equiv 1 \pmod{11}$`, r`$7^{6} \equiv 1 \pmod 7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de 3 puissance 2024 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $3^{2024}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste de 7 puissance 222 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $7^{222}$ par $13$ ?`, type: "qcm", options: [r`$1$`, r`$7$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reste de 5 puissance 2025 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $5^{2025}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Justifier l'unicité des restes dans la démonstration`, prompt: r`Dans la démonstration du petit théorème de Fermat, pourquoi les restes de $a$, $2a$, \ldots, $(p-1)a$ modulo $p$ sont-ils deux à deux distincts ?`, type: "qcm", options: [r`Parce que $p$ est premier, $p \nmid a$ et $0 < j-i < p$ pour $1 \le i < j \le p-1$.`, r`Parce que $a$ est un nombre premier.`, r`Parce que $p$ est nécessairement impair.`, r`Parce que les multiples $a$, $2a$, \ldots, $(p-1)a$ sont distincts comme entiers.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reste de 6 puissance 25 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $6^{25}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Puissance géante : 2 puissance 3 puissance 100 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $2^{3^{100}}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reste de 3 puissance 2025 modulo 17`, prompt: r`Quel est le reste de la division euclidienne de $3^{2025}$ par $17$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 5 },
    { title: r`Utiliser la contraposée de Fermat`, prompt: r`Soit $p$ un nombre premier et $a$ un entier. Si $a^{p-1} \not\equiv 1 \pmod p$, que peut-on en déduire ?`, type: "qcm", options: [r`$p \mid a$`, r`$p \nmid a$`, r`$p = 2$`, r`$a = 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Calcul modulo 101 avec un exposant 2024`, prompt: r`On sait que $101$ est un nombre premier. Quel est le reste de la division euclidienne de $2^{2024}$ par $101$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Reste de 3 puissance 2025 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $3^{2025}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s3": [
    { title: r`Reste de 4 factorielle modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $4!$ par $5$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$4$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient de 4 factorielle plus 1 par 5`, prompt: r`Quel est le quotient de la division euclidienne de $4! + 1$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Wilson pour p = 7`, prompt: r`Vrai ou faux : $6! \equiv -1 \pmod 7$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Reste de 5 factorielle modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $5!$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître les congruences de Wilson`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$3! \equiv -1 \pmod 4$`, r`$4! \equiv -1 \pmod 5$`, r`$5! \equiv -1 \pmod 6$`, r`$6! \equiv -1 \pmod 7$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Reste de 10 factorielle modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $10!$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Reste de 4 factorielle modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $4!$ par $7$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Contraposée du théorème de Wilson`, prompt: r`Vrai ou faux : si $n \ge 4$ n'est pas premier, alors $(n-1)! \equiv 0 \pmod n$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reste de 9 factorielle modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $9!$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Reconnaître les énoncés de Wilson`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p$ est premier, alors $(p-1)! \equiv -1 \pmod p$.`, r`Si $(p-1)! \equiv -1 \pmod p$, alors $p$ est premier.`, r`$4$ est premier car $3! \equiv -1 \pmod 4$.`, r`$11$ est premier et $10! \equiv -1 \pmod{11}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reste de 10 factorielle modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $10!$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Reste de 16 factorielle modulo 17`, prompt: r`Quel est le reste de la division euclidienne de $16!$ par $17$ ?`, type: "qcm", options: [r`$16$`, r`$1$`, r`$0$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reste de 8 factorielle modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $8!$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Congruence de p moins 2 factorielle modulo p`, prompt: r`Soit $p$ un nombre premier. À quoi est congru $(p-2)!$ modulo $p$ ?`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$p$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vraies congruences factorielles`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$8! \equiv 5 \pmod{11}$`, r`$5! \equiv 1 \pmod 7$`, r`$9! \equiv 1 \pmod{11}$`, r`$6! \equiv 1 \pmod 7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit composé dont la factorielle est nulle`, prompt: r`Quel est le plus petit entier $n \ge 4$ non premier tel que $(n-1)! \equiv 0 \pmod n$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Divisibilité de 18 factorielle plus 1`, prompt: r`On pose $N = 18! + 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$17 \mid N$`, r`$19 \mid N$`, r`$N$ est premier`, r`$18 \mid N$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Reste de 20 factorielle modulo 23`, prompt: r`Quel est le reste de la division euclidienne de $20!$ par $23$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Applications du théorème de Wilson`, prompt: r`Parmi les assertions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout nombre premier $p \ge 2$, $(p-1)! \equiv -1 \pmod p$.`, r`$19 \mid (18! + 1)$.`, r`$4 \mid (3! + 1)$.`, r`$23 \mid (22! + 1)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Factorielle des n moins 1 non premiers`, prompt: r`Soit $n \ge 6$ un entier non premier. Que peut-on affirmer de $(n-1)!$ modulo $n$ ?`, type: "qcm", options: [r`$(n-1)! \equiv -1 \pmod n$`, r`$(n-1)! \equiv 0 \pmod n$`, r`$(n-1)! \equiv 1 \pmod n$`, r`$(n-1)! \equiv 2 \pmod n$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s4": [
    { title: r`Unicité modulo le produit des modules`, prompt: r`Le système $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$ possède une unique solution modulo :`, type: "qcm", options: [r`$12$`, r`$35$`, r`$70$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petite solution de deux congruences`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 1 \pmod 3$ et $x \equiv 2 \pmod 5$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Existence pour des modules premiers entre eux`, prompt: r`Vrai ou faux : si $m$ et $n$ sont premiers entre eux, le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ possède toujours au moins une solution. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Système modulo 3 et modulo 4`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 2 \pmod 3$ et $x \equiv 3 \pmod 4$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Reconnaître les solutions d'un système`, prompt: r`Parmi les entiers suivants, lesquels sont solutions du système $x \equiv 1 \pmod 4$, $x \equiv 2 \pmod 3$ ?`, type: "multi", options: [r`$5$`, r`$17$`, r`$26$`, r`$41$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Système modulo 7 et modulo 9`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 3 \pmod 7$ et $x \equiv 4 \pmod 9$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 2 },
    { title: r`Système avec des modules non premiers entre eux`, prompt: r`Le système $x \equiv 1 \pmod 6$, $x \equiv 3 \pmod{10}$ a pour ensemble de solutions :`, type: "qcm", options: [r`$x \equiv 13 \pmod{30}$`, r`$x \equiv 13 \pmod{60}$`, r`$x \equiv 7 \pmod{30}$`, r`$x \equiv 23 \pmod{30}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Système modulo 9 et modulo 11`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 2 \pmod 9$ et $x \equiv 5 \pmod{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 2 },
    { title: r`Système modulo 7 et modulo 5`, prompt: r`Quel est l'ensemble des solutions du système $x \equiv 4 \pmod 7$, $x \equiv 1 \pmod 5$ ?`, type: "qcm", options: [r`$x \equiv 21 \pmod{35}$`, r`$x \equiv 11 \pmod{35}$`, r`$x \equiv 4 \pmod{12}$`, r`$x \equiv 11 \pmod{70}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Solutions d'un système modulo 5 et modulo 8`, prompt: r`Parmi les entiers suivants, lesquels vérifient $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 8$ ?`, type: "multi", options: [r`$27$`, r`$67$`, r`$52$`, r`$91$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Trois congruences modulo 3, 5 et 7`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$ ?`, type: "numeric", answer: { type: "numeric", value: 52 }, difficulty: 3 },
    { title: r`Compter les solutions jusqu'à 1000`, prompt: r`Combien y a-t-il d'entiers $x$ tels que $1 \le x \le 1\,000$, $x \equiv 2 \pmod 7$ et $x \equiv 3 \pmod{11}$ ?`, type: "qcm", options: [r`$12$`, r`$13$`, r`$14$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trois congruences avec modules non premiers entre eux`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 3 \pmod 4$, $x \equiv 5 \pmod 6$ et $x \equiv 1 \pmod 7$ ?`, type: "numeric", answer: { type: "numeric", value: 71 }, difficulty: 4 },
    { title: r`Condition de compatibilité modulo 12 et 18`, prompt: r`Soient $a$ et $b$ deux entiers. Le système $x \equiv a \pmod{12}$, $x \equiv b \pmod{18}$ possède des solutions si et seulement si :`, type: "qcm", options: [r`$a \equiv b \pmod 6$`, r`$a \equiv b \pmod 2$`, r`$a \equiv b \pmod{12}$`, r`$a \equiv b \pmod{18}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Systèmes compatibles ou incompatibles`, prompt: r`Parmi les systèmes de congruences suivants, lesquels possèdent au moins une solution ?`, type: "multi", options: [r`$x \equiv 1 \pmod 4$ et $x \equiv 3 \pmod 6$`, r`$x \equiv 2 \pmod 6$ et $x \equiv 5 \pmod 9$`, r`$x \equiv 1 \pmod 4$ et $x \equiv 2 \pmod 6$`, r`$x \equiv 0 \pmod 6$ et $x \equiv 3 \pmod 9$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Système modulo 20 et modulo 27`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 13 \pmod{20}$ et $x \equiv 7 \pmod{27}$ ?`, type: "numeric", answer: { type: "numeric", value: 493 }, difficulty: 4 },
    { title: r`Compter les solutions modulo 840`, prompt: r`Combien y a-t-il d'entiers $x$ tels que $0 \le x < 840$, $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$ et $x \equiv 4 \pmod 8$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$280$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Quatre congruences emboîtées`, prompt: r`Quel est le plus petit entier strictement positif $N$ tel que $N \equiv 1 \pmod 3$, $N \equiv 2 \pmod 5$, $N \equiv 3 \pmod 7$ et $N \equiv 4 \pmod{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 367 }, difficulty: 5 },
    { title: r`Forme générale des solutions d'un système`, prompt: r`Quelle est la forme générale des solutions du système $x \equiv 2 \pmod 6$, $x \equiv 5 \pmod 9$ ?`, type: "qcm", options: [r`$x \equiv 5 \pmod{18}$`, r`$x \equiv 14 \pmod{54}$`, r`$x \equiv 2 \pmod{18}$`, r`$x \equiv 14 \pmod{18}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Reconnaître les solutions de trois congruences`, prompt: r`Parmi les entiers suivants, lesquels vérifient $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$ ?`, type: "multi", options: [r`$52$`, r`$157$`, r`$262$`, r`$104$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p10-s5": [
    { title: r`Valeur de 2 puissance 4 moins 1`, prompt: r`Le nombre $2^4 - 1$ est égal à :`, type: "qcm", options: [r`$7$`, r`$15$`, r`$16$`, r`$17$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reste de 2 puissance 6 moins 1 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^6 - 1$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Contraposée du critère de Mersenne`, prompt: r`Vrai ou faux : si $n \ge 2$ n'est pas premier, alors $2^n - 1$ n'est pas premier. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Plus petit nombre premier de Mersenne`, prompt: r`Quel est le plus petit nombre premier de la forme $2^n - 1$ avec $n \ge 2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître les nombres premiers de Mersenne`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$2^2 - 1$`, r`$2^3 - 1$`, r`$2^4 - 1$`, r`$2^5 - 1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Plus petit n tel que 7 divise 2 puissance n moins 1`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $7 \mid (2^n - 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Pourquoi 2 puissance 9 moins 1 n'est pas premier`, prompt: r`Pourquoi $2^9 - 1$ n'est-il pas premier ?`, type: "qcm", options: [r`Parce que $9$ n'est pas premier et $2^9 - 1 = (2^3)^3 - 1$ est divisible par $2^3 - 1 = 7$.`, r`Parce que $2^9 - 1$ est pair.`, r`Parce que $2^9 - 1$ est divisible par $5$.`, r`Parce que $9$ est impair.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus petit diviseur premier de 2 puissance 11 moins 1`, prompt: r`Quel est le plus petit diviseur premier de $2^{11} - 1$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Conséquence de la primalité de 2 puissance n moins 1`, prompt: r`Si $2^n - 1$ est premier avec $n \ge 2$, alors :`, type: "qcm", options: [r`$n$ est premier`, r`$n$ est pair`, r`$n$ est impair`, r`$n = 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vraies affirmations sur les nombres de Mersenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$2^4 - 1 = 3 \times 5$`, r`$2^6 - 1 = 63$ est divisible par $9$`, r`$2^{10} - 1$ est premier`, r`$2^3 - 1 = 7$ est premier`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus grand diviseur premier de 2 puissance 12 moins 1`, prompt: r`Quel est le plus grand diviseur premier de $2^{12} - 1$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Nombre de facteurs premiers de 2 puissance 15 moins 1`, prompt: r`Combien de nombres premiers distincts divisent $2^{15} - 1$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus petit n tel que 31 divise 2 puissance n moins 1`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $31 \mid (2^n - 1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Nature du nombre 2047`, prompt: r`Le nombre $2^{11} - 1 = 2\,047$ :`, type: "qcm", options: [r`est premier`, r`est divisible par $23$`, r`est divisible par $11$`, r`est divisible par $13$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reconnaître les nombres composés`, prompt: r`Parmi les nombres suivants, lesquels sont composés ?`, type: "multi", options: [r`$2^8 - 1$`, r`$2^9 - 1$`, r`$2^{11} - 1$`, r`$2^{13} - 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus grand diviseur premier de 2 puissance 20 moins 1`, prompt: r`Quel est le plus grand diviseur premier de $2^{20} - 1$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 4 },
    { title: r`Diviseur issu d'une factorisation de l'exposant`, prompt: r`Soit $n \ge 2$ et écrivons $n = ab$ avec $a \ge 2$ et $b \ge 2$. Alors $2^n - 1$ est divisible par :`, type: "qcm", options: [r`$2^a - 1$`, r`$2^a + 1$`, r`$2^b + 1$`, r`$2^{ab} + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Compter les nombres de Mersenne premiers jusqu'à 20`, prompt: r`Combien y a-t-il d'entiers $n \le 20$ tels que $n$ soit premier et $2^n - 1$ soit premier ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Somme de puissances de 8`, prompt: r`Combien vaut la somme $1 + 2^3 + 2^6 + 2^9 + 2^{12}$ ?`, type: "qcm", options: [r`$5\,461$`, r`$4\,680$`, r`$1\,023$`, r`$4\,681$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Reconnaître les nombres premiers parmi les nombres de Mersenne`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$2^5 - 1$`, r`$2^7 - 1$`, r`$2^{11} - 1$`, r`$2^{13} - 1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s0": [
    { title: r`Définition de la divisibilité`, prompt: r`Soit $a$ et $b$ deux entiers avec $b \neq 0$. Dire que $b$ divise $a$ signifie qu'il existe un entier $k$ tel que :`, type: "qcm", options: [r`$a = kb$`, r`$b = ka$`, r`$a = k + b$`, r`$a = kb + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Trouver un quotient entier`, prompt: r`Quel entier $k$ vérifie l'égalité $42 = 7k$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Zéro est-il un diviseur ?`, prompt: r`Vrai ou faux : l'entier $0$ divise l'entier $5$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Reconnaître un diviseur de 60`, prompt: r`Parmi les nombres suivants, lequel divise $60$ ?`, type: "qcm", options: [r`$7$`, r`$9$`, r`$12$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de diviseurs de 12`, prompt: r`Combien de diviseurs positifs l'entier $12$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Transitivité et combinaisons`, prompt: r`Soit $a$, $b$ et $c$ des entiers tels que $a \mid b$ et $b \mid c$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a \mid c$`, r`$c \mid a$`, r`$a \mid 2c$`, r`$c \mid 2a$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Divisibilité mutuelle`, prompt: r`Soit $a$ et $b$ deux entiers non nuls tels que $a \mid b$ et $b \mid a$. Alors :`, type: "qcm", options: [r`$a = b$`, r`$a = -b$`, r`$a = b$ ou $a = -b$`, r`$a = 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus grand diviseur commun`, prompt: r`On sait que $d \mid 18$ et $d \mid 30$. Quel est le plus grand entier positif $d$ possible ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Divisibilité d'une somme`, prompt: r`Vrai ou faux : si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Combinaisons linéaires et carrés`, prompt: r`Soit $a$, $b$ et $d$ des entiers. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $d \mid a$ et $d \mid b$, alors $d \mid (5a-3b)$.`, r`Si $d \mid a$, alors $d \mid a^2$.`, r`Si $d \mid (a+b)$, alors $d \mid a$ et $d \mid b$.`, r`Si $d \mid a$ et $d \mid b$, alors $d \mid (a-b)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Trouver un entier divisible par 7`, prompt: r`Quel entier $n$ compris entre $1$ et $6$ vérifie $7 \mid (3n-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Diviseur commun et multiple`, prompt: r`Soit $d$ un entier non nul tel que $d \mid 12$ et $d \mid 18$. Laquelle des affirmations suivantes est toujours vraie ?`, type: "qcm", options: [r`$d \mid 5$`, r`$d \mid 42$`, r`$d \mid 7$`, r`$d \mid 10$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés de la divisibilité`, prompt: r`Soit $a$, $b$ et $c$ des entiers non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$.`, r`Si $a \mid (b+c)$, alors $a \mid b$ et $a \mid c$.`, r`Si $a \mid b$ et $b \mid a$, alors $a = b$ ou $a = -b$.`, r`Si $a \mid b$ et $b \mid c$, alors $a \mid c$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Plus petit multiple imposé`, prompt: r`Soit $n$ un entier tel que $15 \mid 4n$. Quel est le plus petit entier $n > 0$ possible ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Un diviseur parmi quatre`, prompt: r`Soit $a$ et $b$ deux entiers avec $a \mid b$ et $a \neq 0$. Laquelle des affirmations suivantes est toujours vraie ?`, type: "qcm", options: [r`$a \mid (b+1)$`, r`$a \mid (-b)$`, r`$a \mid (b^2+1)$`, r`$a \mid (2b+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de diviseurs de 60`, prompt: r`Combien de diviseurs positifs l'entier $60$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Divisibilité et combinaisons`, prompt: r`Soit $a$, $b$ et $d$ des entiers avec $d \neq 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $d \mid a$ et $d \mid b$, alors $d^2 \mid ab$.`, r`Si $d \mid (a+b)$ et $d \mid (a-b)$, alors $d \mid a$ et $d \mid b$.`, r`Si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$ et $d \mid (a-b)$.`, r`Si $d \mid (au+bv)$ pour tous entiers $u$ et $v$, alors $d \mid a$ et $d \mid b$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Divisibilité mutuelle : bon exemple`, prompt: r`Soit $a$ et $b$ deux entiers non nuls tels que $a \mid b$ et $b \mid a$. Parmi les couples suivants, lequel est impossible ?`, type: "qcm", options: [r`$a = 5$, $b = -5$`, r`$a = 3$, $b = 3$`, r`$a = 4$, $b = 8$`, r`$a = -7$, $b = -7$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Plus petit entier vérifiant une division`, prompt: r`Quel est le plus petit entier $n > 0$ tel que $11 \mid (2n+3)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Synthèse sur la divisibilité`, prompt: r`Soit $a$, $b$ et $c$ des entiers non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \mid b$ et $a \mid c$, alors $a \mid (b^2+c^2)$.`, r`Si $a \mid b^2$, alors $a \mid b$.`, r`Si $a \mid b$ et $b \mid c$, alors $a^2 \mid c$.`, r`Si $a \mid b$ et $b \mid a$, alors $a^2 = b^2$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s1": [
    { title: r`Encadrement du reste`, prompt: r`Dans la division euclidienne d'un entier $a$ par un entier $b > 0$, le reste $r$ vérifie :`, type: "qcm", options: [r`$0 \le r < b$`, r`$0 < r \le b$`, r`$0 \le r \le b$`, r`$r$ peut être quelconque`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quotient de 47 par 5`, prompt: r`Quel est le quotient de la division euclidienne de $47$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Reste de 47 par 5`, prompt: r`Quel est le reste de la division euclidienne de $47$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier une division euclidienne`, prompt: r`Vrai ou faux : le reste de la division euclidienne de $20$ par $6$ est $2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Lire une division euclidienne`, prompt: r`On écrit $35 = 4 \times 8 + 3$. Dans la division euclidienne de $35$ par $4$, le quotient est :`, type: "qcm", options: [r`$3$`, r`$8$`, r`$9$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste d'un entier négatif`, prompt: r`Quel est le reste de la division euclidienne de $-17$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Division euclidienne de -23 par 7`, prompt: r`Le couple $(q,r)$ de la division euclidienne de $-23$ par $7$ est :`, type: "qcm", options: [r`$(-3\,;\,-2)$`, r`$(-4\,;\,5)$`, r`$(-3\,;\,5)$`, r`$(4\,;\,-5)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Quotient d'un entier négatif`, prompt: r`Quel est le quotient de la division euclidienne de $-17$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Reste de -7 par 3`, prompt: r`Vrai ou faux : le reste de la division euclidienne de $-7$ par $3$ est $2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Propriétés du couple quotient-reste`, prompt: r`Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Dans la division euclidienne de $a$ par $b$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le quotient $q$ est un entier relatif.`, r`Le reste $r$ est un entier naturel.`, r`$0 \le r < b$.`, r`$a = bq + r$ avec $0 \le r \le b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver le quotient`, prompt: r`Dans la division euclidienne de $n$ par $7$, le reste vaut $5$. Si $n = 61$, quel est le quotient ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Retrouver le dividende`, prompt: r`Dans la division euclidienne d'un entier naturel $a$ par $7$, le quotient vaut $3$ et le reste vaut $5$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Reste de 100 par 13`, prompt: r`Quel est le reste de la division euclidienne de $100$ par $13$ ?`, type: "qcm", options: [r`$7$`, r`$4$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Reconnaître une division euclidienne`, prompt: r`Soit $q \in \mathbb{N}$ et $n = 7q + 9$. Dans la division euclidienne de $n$ par $7$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le quotient est $q$.`, r`Le reste est $9$.`, r`Le quotient est $q+1$.`, r`Le reste est $2$.`], answer: { type: "multi", correct: [2, 3] }, difficulty: 4 },
    { title: r`Reste trop grand`, prompt: r`Vrai ou faux : si $n = 15q + 20$ avec $q \in \mathbb{N}$, alors le reste de la division euclidienne de $n$ par $15$ est $20$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Reste d'une puissance de 2`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reste du double`, prompt: r`Soit $n \in \mathbb{N}$ dont le reste dans la division euclidienne par $9$ est $4$. Quel est le reste de la division euclidienne de $2n$ par $9$ ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Compter des entiers négatifs`, prompt: r`Combien d'entiers $a$ vérifient $-30 \le a < 0$ et ont pour reste $4$ dans la division euclidienne par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Unicité et cas particuliers`, prompt: r`Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le couple $(q,r)$ tel que $a = bq + r$ et $0 \le r < b$ est unique.`, r`Il existe plusieurs couples $(q,r)$ vérifiant $a = bq + r$ et $0 \le r < b$.`, r`Si $r = 0$, alors $b \mid a$.`, r`Si $b \mid a$, alors $r = 0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Plus petit entier au-delà de 50`, prompt: r`Quel est le plus petit entier naturel $n > 50$ dont le reste dans la division euclidienne par $11$ est $7$ ?`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s2": [
    { title: r`Définition d'une congruence`, prompt: r`Soit $n \in \mathbb{N}^*$. Dire que $a \equiv b \pmod{n}$ signifie que :`, type: "qcm", options: [r`$n \mid (a-b)$`, r`$n \mid (a+b)$`, r`$a \mid (b-n)$`, r`$n \mid ab$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 17 modulo 5`, prompt: r`Quel est le reste de $17$ dans la division euclidienne par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier une congruence`, prompt: r`Vrai ou faux : $18 \equiv 3 \pmod{5}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Repérer un non-congru`, prompt: r`Parmi les nombres suivants, lequel n'est pas congru à $2$ modulo $7$ ?`, type: "qcm", options: [r`$9$`, r`$16$`, r`$23$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reste d'un nombre négatif`, prompt: r`Quel est le plus petit entier naturel congru à $-3$ modulo $8$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Congruence d'un carré`, prompt: r`Si $a \equiv 3 \pmod{10}$, alors $a^2 \equiv ? \pmod{10}$. Le reste cherché est :`, type: "qcm", options: [r`$9$`, r`$6$`, r`$3$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Carré d'une congruence`, prompt: r`Si $x \equiv 4 \pmod{9}$, quel est le reste de $x^2$ dans la division euclidienne par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Simplification risquée`, prompt: r`Vrai ou faux : si $ac \equiv bc \pmod{n}$, alors on peut toujours simplifier par $c$ pour obtenir $a \equiv b \pmod{n}$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Inverse de 3 modulo 7`, prompt: r`Quel entier $u$ compris entre $1$ et $6$ vérifie $3u \equiv 1 \pmod{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Opérations sur les congruences`, prompt: r`Soit $a$, $b$, $c$ et $n$ des entiers avec $n > 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \equiv b \pmod{n}$, alors $a+c \equiv b+c \pmod{n}$.`, r`Si $a \equiv b \pmod{n}$, alors $ac \equiv bc \pmod{n}$.`, r`Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$.`, r`Si $ac \equiv bc \pmod{n}$, alors $a \equiv b \pmod{n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de $2^{10}$ modulo 10`, prompt: r`Quel est le reste de $2^{10}$ dans la division euclidienne par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste de $3^4$ modulo 5`, prompt: r`Le reste de $3^4$ dans la division euclidienne par $5$ est :`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Chiffre des unités de $7^{20}$`, prompt: r`Quel est le chiffre des unités de $7^{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Simplification par 3 modulo 6`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$4 \times 3 \equiv 2 \times 3 \pmod{6}$`, r`$4 \equiv 2 \pmod{6}$`, r`On peut simplifier par $3$ dans $4 \times 3 \equiv 2 \times 3 \pmod{6}$ pour obtenir $4 \equiv 2 \pmod{6}$.`, r`$\mathrm{PGCD}(3,6) \neq 1$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Résoudre $5x \equiv 3$ modulo 7`, prompt: r`Quel est le plus petit entier naturel $x$ solution de $5x \equiv 3 \pmod{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Chiffre des unités de $123^{2025}$`, prompt: r`Quel est le chiffre des unités de $123^{2025}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Produit de congruences`, prompt: r`Si $a \equiv 2 \pmod{5}$ et $b \equiv 3 \pmod{5}$, alors $ab \equiv ? \pmod{5}$. Le reste cherché est :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Reste de $7^{100}$ modulo 5`, prompt: r`Quel est le reste de $7^{100}$ dans la division euclidienne par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Équivalences de congruences`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$2x \equiv 4 \pmod{6} \iff x \equiv 2 \pmod{3}$`, r`$3x \equiv 3 \pmod{6} \iff x \equiv 1 \pmod{2}$`, r`$2x \equiv 3 \pmod{6}$ n'a aucune solution entière.`, r`$4x \equiv 2 \pmod{6} \iff x \equiv 1 \pmod{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Reste de $5^{2025}$ modulo 11`, prompt: r`Quel est le reste de $5^{2025}$ dans la division euclidienne par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s3": [
    { title: r`Définition d'un nombre premier`, prompt: r`Un entier $n \ge 2$ est premier si et seulement si :`, type: "qcm", options: [r`ses seuls diviseurs positifs sont $1$ et $n$`, r`il possède exactement deux diviseurs dans $\mathbb{Z}$`, r`il est divisible par $1$ et par $2$`, r`il n'est divisible par aucun entier positif`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit nombre premier`, prompt: r`Quel est le plus petit entier $p > 1$ qui soit un nombre premier ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Statut de l'entier 1`, prompt: r`Vrai ou faux : l'entier $1$ est un nombre premier.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Seul nombre premier pair`, prompt: r`Quel est le seul nombre premier pair ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$4$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petit diviseur de 35`, prompt: r`Quel est le plus petit diviseur strictement supérieur à $1$ de l'entier $35$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Premières propriétés`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout nombre premier est impair.`, r`$2$ est le seul nombre premier pair.`, r`$1$ n'est pas un nombre premier.`, r`Pour $n \ge 2$, si aucun nombre premier $p \le \sqrt{n}$ ne divise $n$, alors $n$ est premier.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Premier qui suit 30`, prompt: r`Quel est le plus petit nombre premier strictement supérieur à $30$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 2 },
    { title: r`Primalité de 119`, prompt: r`Vrai ou faux : l'entier $119$ est un nombre premier.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Diviseur premier de 221`, prompt: r`Quel est le plus petit diviseur premier de l'entier $221$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Reconnaître des nombres premiers`, prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`, type: "multi", options: [r`$87$`, r`$89$`, r`$93$`, r`$97$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Borné par la racine carrée de 143`, prompt: r`Pour établir que $143$ est composé à l'aide du critère du cours, on cherche un diviseur premier $p$ de $143$ tel que :`, type: "qcm", options: [r`$p \le 9$`, r`$p \le 10$`, r`$p \le 11$`, r`$p \le 13$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus grand premier jusqu'à 100`, prompt: r`Quel est le plus grand nombre premier inférieur ou égal à $100$ ?`, type: "numeric", answer: { type: "numeric", value: 97 }, difficulty: 3 },
    { title: r`Preuve d'Euclide`, prompt: r`Dans la preuve d'Euclide de l'infinitude des nombres premiers, on suppose la liste finie $p_1, \ldots, p_r$ et on pose $N = p_1 \cdots p_r + 1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$N$ n'est divisible par aucun des nombres $p_i$ de la liste.`, r`$N$ est nécessairement un nombre premier.`, r`$N$ admet un diviseur premier $q$ absent de la liste $p_1, \ldots, p_r$.`, r`Cette contradiction prouve qu'il existe une infinité de nombres premiers.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Compter les premiers jusqu'à 30`, prompt: r`Combien de nombres premiers sont inférieurs ou égaux à $30$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Critère de primalité`, prompt: r`Vrai ou faux : pour tout entier $n \ge 2$, si $n$ n'est divisible par aucun nombre premier $p \le \sqrt{n}$, alors $n$ est premier.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Triplet de premiers espacés de 2`, prompt: r`Quel est le plus petit entier $n \ge 2$ tel que $n$, $n+2$ et $n+4$ soient tous premiers ?`, type: "qcm", options: [r`$5$`, r`$7$`, r`$11$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombres premiers jumeaux après 5`, prompt: r`Quel est le plus petit nombre premier $p > 5$ tel que $p+2$ soit aussi premier ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Propriétés d'un entier composé`, prompt: r`Soit $n \ge 2$ un entier composé. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$n$ admet un diviseur premier $p$ tel que $p \le \sqrt{n}$.`, r`Si $n$ n'est pas divisible par $2$, alors $n$ est premier.`, r`Pour savoir si $n$ est premier, il suffit de tester les nombres premiers $p \le \sqrt{n}$.`, r`$n$ possède au moins trois diviseurs positifs distincts.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Compter les premiers jusqu'à 50`, prompt: r`Combien de nombres premiers sont inférieurs ou égaux à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
    { title: r`Premier qui dépasse 200`, prompt: r`Quel est le plus petit nombre premier strictement supérieur à $200$ ?`, type: "numeric", answer: { type: "numeric", value: 211 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s4": [
    { title: r`Décomposer 36`, prompt: r`Quelle est la décomposition en produit de facteurs premiers de l'entier $36$ ?`, type: "qcm", options: [r`$2^2 \times 3^2$`, r`$4 \times 9$`, r`$2^3 \times 3$`, r`$6^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Exposant de 2 dans 40`, prompt: r`Dans la décomposition en produit de facteurs premiers de $40$, quel est l'exposant de $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Exposant de 3 dans 54`, prompt: r`Dans la décomposition en produit de facteurs premiers de $54$, quel est l'exposant de $3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Diviseurs de $p^3$`, prompt: r`Soit $p$ un nombre premier. Combien de diviseurs positifs l'entier $p^3$ possède-t-il ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré parfait ou non`, prompt: r`Vrai ou faux : l'entier $12$ est un carré parfait.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Nombre de diviseurs de 72`, prompt: r`Combien de diviseurs positifs l'entier $72$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Nombre de diviseurs de 180`, prompt: r`Combien de diviseurs positifs l'entier $180$ possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`144 est-il un carré parfait ?`, prompt: r`Vrai ou faux : l'entier $144$ est un carré parfait.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Repérer un carré parfait`, prompt: r`Parmi les entiers suivants, lequel est un carré parfait ?`, type: "qcm", options: [r`$48$`, r`$72$`, r`$108$`, r`$196$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître une décomposition valide`, prompt: r`Parmi les égalités suivantes, lesquelles donnent la décomposition en produit de facteurs premiers de l'entier considéré ?`, type: "multi", options: [r`$60 = 2^2 \times 3 \times 5$`, r`$84 = 4 \times 3 \times 7$`, r`$90 = 2 \times 3^2 \times 5$`, r`$126 = 2 \times 9 \times 7$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus petit entier à 6 diviseurs`, prompt: r`Quel est le plus petit entier $n \ge 2$ possédant exactement $6$ diviseurs positifs ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Diviseurs de $2^4 \times 3^3$`, prompt: r`Combien de diviseurs positifs l'entier $2^4 \times 3^3$ possède-t-il ?`, type: "qcm", options: [r`$12$`, r`$16$`, r`$20$`, r`$24$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus petit carré parfait multiple de 24`, prompt: r`Quel est le plus petit carré parfait strictement positif divisible par $24$ ?`, type: "numeric", answer: { type: "numeric", value: 144 }, difficulty: 4 },
    { title: r`Propriétés de $2^3 \times 3^2 \times 5$`, prompt: r`On pose $n = 2^3 \times 3^2 \times 5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$n$ admet $24$ diviseurs positifs.`, r`$n$ est un carré parfait.`, r`$n^2$ admet $105$ diviseurs positifs.`, r`Le nombre de diviseurs positifs de $n$ est pair.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Parité du nombre de diviseurs`, prompt: r`Vrai ou faux : si $n$ est un carré parfait, alors le nombre de diviseurs positifs de $n$ est impair.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Plus petit entier à 10 diviseurs`, prompt: r`Quel est le plus petit entier $n \ge 2$ possédant exactement $10$ diviseurs positifs ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 4 },
    { title: r`Carré parfait au-delà de 100`, prompt: r`Quel est le plus petit entier $n > 100$ dont le nombre de diviseurs positifs est impair ?`, type: "numeric", answer: { type: "numeric", value: 121 }, difficulty: 5 },
    { title: r`Synthèse sur la décomposition`, prompt: r`Soit $n \ge 2$ et notons $\tau(n)$ le nombre de diviseurs positifs de $n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $n = p^a q^b$ avec $p$ et $q$ premiers distincts et $a, b \ge 1$, alors $\tau(n) = (a+1)(b+1)$.`, r`$\tau(n)$ est impair si et seulement si $n$ est un carré parfait.`, r`Si $n$ est un cube parfait, alors tous les exposants de sa décomposition sont multiples de $3$.`, r`Deux entiers distincts peuvent avoir la même décomposition en produit de facteurs premiers.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus petit entier à 8 diviseurs`, prompt: r`Quel est le plus petit entier $n \ge 2$ possédant exactement $8$ diviseurs positifs ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
    { title: r`Diviseurs de 3600`, prompt: r`Combien de diviseurs positifs l'entier $3600$ possède-t-il ?`, type: "qcm", options: [r`$30$`, r`$36$`, r`$45$`, r`$60$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s5": [
    { title: r`PGCD de 12 et 18`, prompt: r`Quel est le plus grand commun diviseur de $12$ et $18$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`PGCD de 36 et 48`, prompt: r`Calculer $\mathrm{PGCD}(36,48)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`PPCM de 4 et 6`, prompt: r`Calculer $\mathrm{PPCM}(4,6)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`PGCD de 17 et 25`, prompt: r`Quel est le $\mathrm{PGCD}(17,25)$ ?`, type: "qcm", options: [r`$1$`, r`$5$`, r`$17$`, r`$25$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Caractérisation des nombres premiers entre eux`, prompt: r`Vrai ou faux : deux entiers $a$ et $b$ sont premiers entre eux si et seulement si $\mathrm{PGCD}(a,b) = 1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`PGCD de 84 et 126`, prompt: r`Calculer $\mathrm{PGCD}(84,126)$.`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 2 },
    { title: r`PPCM de 18 et 24`, prompt: r`Calculer $\mathrm{PPCM}(18,24)$.`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 2 },
    { title: r`Retrouver le PPCM`, prompt: r`Soit $a$ et $b$ deux entiers strictement positifs tels que $\mathrm{PGCD}(a,b) = 12$ et $ab = 1440$. Que vaut $\mathrm{PPCM}(a,b)$ ?`, type: "qcm", options: [r`$12$`, r`$120$`, r`$144$`, r`$17280$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Entiers consécutifs`, prompt: r`Vrai ou faux : pour tout entier $n$, $\mathrm{PGCD}(n,n+1) = 1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Couples premiers entre eux`, prompt: r`Parmi les couples suivants, lesquels sont premiers entre eux ?`, type: "multi", options: [r`$(14\,;\,21)$`, r`$(15\,;\,28)$`, r`$(9\,;\,16)$`, r`$(12\,;\,18)$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`PPCM imposé égal à 60`, prompt: r`Quel est le plus petit entier $n > 0$ tel que $\mathrm{PPCM}(6,n) = 60$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Algorithme d'Euclide pour 135 et 84`, prompt: r`En utilisant l'algorithme d'Euclide, déterminer $\mathrm{PGCD}(135,84)$.`, type: "qcm", options: [r`$6$`, r`$9$`, r`$21$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`PGCD de puissances`, prompt: r`Calculer $\mathrm{PGCD}(2^5 \times 3^4 \times 5^2\,;\,2^3 \times 3^6 \times 5)$.`, type: "numeric", answer: { type: "numeric", value: 3240 }, difficulty: 4 },
    { title: r`PGCD et PPCM de deux décompositions`, prompt: r`On pose $a = 2^3 \times 3 \times 5^2$ et $b = 2^2 \times 3^2 \times 7$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a,b) = 2^2 \times 3$`, r`$\mathrm{PPCM}(a,b) = 2^3 \times 3^2 \times 5^2 \times 7$`, r`$a$ et $b$ sont premiers entre eux.`, r`$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`PPCM et nombres premiers entre eux`, prompt: r`Vrai ou faux : si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PPCM}(a,b) = ab$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`PGCD égal à 14 au-delà de 100`, prompt: r`Quel est le plus petit entier $n > 100$ tel que $\mathrm{PGCD}(n,84) = 14$ ?`, type: "numeric", answer: { type: "numeric", value: 154 }, difficulty: 4 },
    { title: r`Compter les couples imposés`, prompt: r`Combien de couples ordonnés $(a,b)$ d'entiers strictement positifs vérifient $\mathrm{PGCD}(a,b) = 6$ et $\mathrm{PPCM}(a,b) = 180$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Propriétés générales du PGCD et du PPCM`, prompt: r`Soit $a$ et $b$ deux entiers strictement positifs. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$`, r`$\mathrm{PGCD}(a,b)$ divise $a$ et $b$.`, r`$\mathrm{PPCM}(a,b)$ est un multiple de $a$ et de $b$.`, r`Il est possible que $\mathrm{PGCD}(a,b) > \mathrm{PPCM}(a,b)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`PPCM de trois entiers`, prompt: r`Calculer $\mathrm{PPCM}(12,18,30)$.`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 6 },
    { title: r`PGCD de $2n+1$ et $6n+3$`, prompt: r`Soit $n$ un entier naturel. Que vaut $\mathrm{PGCD}(2n+1,6n+3)$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2n+1$`, r`$6n+3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s6": [
    { title: r`Énoncé du théorème de Bézout`, prompt: r`Soit $a$ et $b$ deux entiers non tous nuls. D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que :`, type: "qcm", options: [r`$au+bv = 0$`, r`$au+bv = ab$`, r`$au+bv = \mathrm{PGCD}(a,b)$`, r`$au+bv = 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient de Bézout pour 7 et 5`, prompt: r`En remontant l'algorithme d'Euclide pour $7$ et $5$, on obtient $1 = 3 \times 5 - 2 \times 7$. Dans l'égalité $7u + 5v = 1$, quel est l'entier $u$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Bézout lorsque le PGCD vaut 1`, prompt: r`Vrai ou faux : si $\mathrm{PGCD}(a,b) = 1$, alors il existe des entiers $u$ et $v$ tels que $au+bv = 1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Appliquer le lemme de Gauss`, prompt: r`Soit $a$, $b$ et $c$ des entiers. Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors :`, type: "qcm", options: [r`$a \mid c$`, r`$a \mid b$`, r`$b \mid c$`, r`$ab \mid c$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Diviseur garanti par Gauss`, prompt: r`On sait que $5 \mid 3c$ et que $\mathrm{PGCD}(5,3) = 1$. Quel entier divise alors certainement $c$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équations diophantiennes solvables`, prompt: r`Parmi les équations suivantes, lesquelles admettent des solutions entières $(x,y)$ ?`, type: "multi", options: [r`$6x+9y = 12$`, r`$10x+15y = 7$`, r`$8x+12y = 20$`, r`$14x+21y = 35$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Inverse de 5 modulo 7`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $5x \equiv 1 \pmod{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Solution particulière de $12x+18y=6$`, prompt: r`Parmi les couples suivants, lequel est solution de l'équation $12x+18y = 6$ ?`, type: "qcm", options: [r`$(1\,;\,-1)$`, r`$(-1\,;\,1)$`, r`$(1\,;\,1)$`, r`$(2\,;\,-2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Solvabilité de $6x+10y=7$`, prompt: r`Vrai ou faux : l'équation $6x+10y = 7$ admet des solutions entières.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Plus petit $x$ solution de $4x+7y=1$`, prompt: r`Quel est le plus petit entier strictement positif $x$ pour lequel il existe un entier $y$ tel que $4x+7y = 1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Appliquer Gauss au-delà de 100`, prompt: r`Quel est le plus petit entier $n > 100$ tel que $15 \mid 4n$ ?`, type: "numeric", answer: { type: "numeric", value: 105 }, difficulty: 3 },
    { title: r`Conséquence de Gauss pour deux diviseurs`, prompt: r`Soit $a$, $b$ et $c$ des entiers tels que $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$. Alors :`, type: "qcm", options: [r`$ab = c$`, r`$a+b \mid c$`, r`$c \mid ab$`, r`$ab \mid c$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compter les solutions de $3x+5y=100$`, prompt: r`Combien de couples d'entiers $(x,y)$ vérifient $3x+5y = 100$ avec $0 \le x \le 10$ et $y \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Bézout et Gauss : synthèse`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$.`, r`Si $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$.`, r`L'équation $ax+by = c$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a,b) \mid c$.`, r`Si $\mathrm{PGCD}(a,b) = 1$, il existe un unique couple d'entiers $(u,v)$ tel que $au+bv = 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Bézout pour des nombres premiers entre eux`, prompt: r`Vrai ou faux : si $a$ et $b$ sont premiers entre eux, alors il existe des entiers $u$ et $v$ tels que $au+bv = 1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Nature des solutions de $15x+25y=10$`, prompt: r`Parmi les affirmations suivantes concernant l'équation $15x+25y = 10$, laquelle est vraie ?`, type: "qcm", options: [r`Elle n'admet aucune solution entière car $5 \nmid 10$.`, r`Elle admet des solutions entières car $\mathrm{PGCD}(15,25) = 5$ divise $10$.`, r`Elle admet des solutions entières car $\mathrm{PGCD}(15,25) = 1$ divise $10$.`, r`Elle admet exactement une solution entière.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Inverse de 17 modulo 13`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel qu'il existe un entier $y$ vérifiant $17x+13y = 1$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Système de congruences au-delà de 100`, prompt: r`Quel est le plus petit entier $n > 100$ tel que $5 \mid (3n+1)$ et $7 \mid (2n+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 5 },
    { title: r`Gauss et divisibilité`, prompt: r`Soit $a$, $b$ et $c$ des entiers non nuls. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \mid bc$ et $\mathrm{PGCD}(a,b) = 1$, alors $a \mid c$.`, r`Si $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$.`, r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, r`Si $\mathrm{PGCD}(a,b) = 1$ et $\mathrm{PGCD}(a,c) = 1$, alors $\mathrm{PGCD}(a,bc) = 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Compter les solutions de $35x+21y=14$`, prompt: r`Combien de couples d'entiers $(x,y)$ vérifient $35x+21y = 14$ avec $0 \le x \le 20$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s7": [
    { title: r`Critère de divisibilité par 5`, prompt: r`Un entier naturel est divisible par $5$ si et seulement si son chiffre des unités est :`, type: "qcm", options: [r`$0$ ou $5$`, r`$0$ seulement`, r`$5$ seulement`, r`un chiffre pair`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 1234 par 5`, prompt: r`Quel est le reste de la division euclidienne de $1234$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Divisibilité de 234 par 9`, prompt: r`Vrai ou faux : l'entier $234$ est divisible par $9$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Pourquoi 316 est divisible par 4`, prompt: r`L'entier $316$ est divisible par $4$. Quelle raison correspond au critère de divisibilité par $4$ ?`, type: "qcm", options: [r`$3+1+6 = 10$`, r`$6$ est pair`, r`$16$ est divisible par $4$`, r`$31$ est impair`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reste de 572 par 8`, prompt: r`Quel est le reste de la division euclidienne de $572$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reste de 4721 par 9`, prompt: r`Quel est le reste de la division euclidienne de $4721$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Repérer un multiple de 8`, prompt: r`Parmi les entiers suivants, lequel est divisible par $8$ ?`, type: "qcm", options: [r`$1234$`, r`$2316$`, r`$3452$`, r`$4568$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Divisibilité de 2319 par 11`, prompt: r`Vrai ou faux : l'entier $2319$ est divisible par $11$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Chiffre manquant pour la divisibilité par 9`, prompt: r`Quel chiffre $x$ faut-il placer dans le nombre $45x2$ pour qu'il soit divisible par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Reconnaître les multiples de 3`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $3$ ?`, type: "multi", options: [r`$1234$`, r`$2517$`, r`$4002$`, r`$5111$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Reste de 987654 par 11`, prompt: r`Quel est le reste de la division euclidienne de $987654$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Repérer un multiple de 11`, prompt: r`Parmi les nombres suivants, lequel est divisible par $11$ ?`, type: "qcm", options: [r`$12345$`, r`$2728$`, r`$31415$`, r`$45454$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de 1234567 par 7`, prompt: r`Quel est le reste de la division euclidienne de $1234567$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Critères classiques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.`, r`Un entier est divisible par $8$ si et seulement si le nombre formé par ses trois derniers chiffres est divisible par $8$.`, r`Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.`, r`Un entier est divisible par $6$ si et seulement si son chiffre des unités est pair.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Divisibilité de 4865 par 5`, prompt: r`Vrai ou faux : l'entier $4865$ est divisible par $5$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Divisible par 8 et somme des chiffres`, prompt: r`Quel est le plus petit entier naturel $n > 100$ divisible par $8$ et dont la somme des chiffres vaut $9$ ?`, type: "numeric", answer: { type: "numeric", value: 144 }, difficulty: 4 },
    { title: r`Multiple de 11 à somme de chiffres imposée`, prompt: r`Quel est le plus grand nombre de trois chiffres divisible par $11$ dont la somme des chiffres vaut $14$ ?`, type: "numeric", answer: { type: "numeric", value: 770 }, difficulty: 5 },
    { title: r`Critères de 11, 7 et 9`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$.`, r`Pour tester la divisibilité par $7$, on peut découper le nombre en blocs de trois chiffres à partir de la droite et calculer la somme alternée de ces blocs.`, r`Si la somme des chiffres d'un entier est divisible par $9$, alors cet entier est divisible par $9$.`, r`Tout entier divisible par $3$ est divisible par $9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Reste de 29876543 par 7`, prompt: r`Quel est le reste de la division euclidienne de $29876543$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Repérer un multiple de 7`, prompt: r`Parmi les nombres suivants, lequel est divisible par $7$ ?`, type: "qcm", options: [r`$23456$`, r`$98765$`, r`$123456$`, r`$3000004$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-arithmetique-p11-s8": [
    { title: r`Petit théorème de Fermat`, prompt: r`Soit $p$ un nombre premier et $a$ un entier tel que $p \nmid a$. Que vaut $a^{p-1}$ modulo $p$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$-1$`, r`$a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de $2^6$ modulo 7`, prompt: r`Quel est le reste de $2^6$ dans la division euclidienne par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Théorème de Wilson`, prompt: r`Vrai ou faux : si $p$ est un nombre premier, alors $(p-1)! \equiv -1 \pmod{p}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Critère de solvabilité d'une congruence`, prompt: r`Soit $n \ge 2$ et $a$, $b$ des entiers. La congruence $ax \equiv b \pmod{n}$ admet des solutions entières si et seulement si :`, type: "qcm", options: [r`$a \mid b$`, r`$n \mid b$`, r`$\mathrm{PGCD}(a,n) = 1$`, r`$\mathrm{PGCD}(a,n) \mid b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Plus petite solution de $3x \equiv 6$ modulo 9`, prompt: r`Quel est le plus petit entier strictement positif $x$ solution de $3x \equiv 6 \pmod{9}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reste de $3^{10}$ modulo 11`, prompt: r`Quel est le reste de $3^{10}$ dans la division euclidienne par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Conséquence pour les nombres de Mersenne`, prompt: r`Vrai ou faux : si $2^n - 1$ est un nombre premier, alors $n$ est un nombre premier.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Reste de $3^7$ modulo 7`, prompt: r`Quel est le reste de $3^7$ dans la division euclidienne par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Congruence de $6!$ modulo 7`, prompt: r`Vrai ou faux : $6! \equiv 1 \pmod{7}$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Synthèse des théorèmes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod{p}$.`, r`Si $p$ est premier, alors $(p-1)! \equiv -1 \pmod{p}$.`, r`Si $2^n - 1$ est premier, alors $n$ est premier.`, r`Si $n$ est premier, alors $2^n - 1$ est premier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Système de restes chinois`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $x \equiv 2 \pmod{5}$ et $x \equiv 3 \pmod{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Solution d'un système modulo 15`, prompt: r`Quelle est la solution modulo $15$ du système $x \equiv 2 \pmod{5}$ et $x \equiv 1 \pmod{3}$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$7$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $6x \equiv 9$ modulo 12`, prompt: r`Combien de solutions modulo $12$ la congruence $6x \equiv 9 \pmod{12}$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Résoudre $5x \equiv 7$ modulo 12`, prompt: r`Quelle est la solution modulo $12$ de la congruence $5x \equiv 7 \pmod{12}$ ?`, type: "qcm", options: [r`$1$`, r`$5$`, r`$7$`, r`$11$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Propriétés des congruences linéaires`, prompt: r`Soit $n \ge 2$ et $a$, $b$ des entiers. Parmi les affirmations suivantes sur la congruence $ax \equiv b \pmod{n}$, lesquelles sont vraies ?`, type: "multi", options: [r`Elle admet des solutions si et seulement si $\mathrm{PGCD}(a,n)$ divise $b$.`, r`Si $\mathrm{PGCD}(a,n)$ ne divise pas $b$, elle n'admet aucune solution.`, r`Si elle admet une solution, alors elle admet exactement une solution modulo $n$.`, r`Si $\mathrm{PGCD}(a,n) = 1$, alors elle admet une unique solution modulo $n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Reste de $2^{100}$ modulo 101`, prompt: r`Quel est le reste de $2^{100}$ dans la division euclidienne par $101$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de $3^{2026}$ modulo 2027`, prompt: r`On admet que $2027$ est un nombre premier. Quel est le reste de $3^{2026}$ dans la division euclidienne par $2027$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Factorielle et congruences`, prompt: r`Quel est le reste de $11!$ dans la division euclidienne par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Choisir les systèmes chinois`, prompt: r`Pour lesquels des systèmes suivants le théorème des restes chinois garantit-il une unique solution modulo le produit des deux modules ?`, type: "multi", options: [r`$x \equiv 1 \pmod{4}$ et $x \equiv 2 \pmod{6}$`, r`$x \equiv 1 \pmod{3}$ et $x \equiv 2 \pmod{5}$`, r`$x \equiv 2 \pmod{7}$ et $x \equiv 1 \pmod{9}$`, r`$x \equiv 3 \pmod{8}$ et $x \equiv 1 \pmod{12}$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
    { title: r`Réciproque mise en défaut pour $2^n-1$`, prompt: r`Parmi les entiers $n$ suivants, lequel est premier alors que $2^n - 1$ n'est pas premier ?`, type: "qcm", options: [r`$5$`, r`$11$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-arithmetique-p0-s0": [
    r`**Étape 1 — Se reporter à la définition du cours.**
L'arithmétique est la branche des mathématiques consacrée aux nombres entiers, c'est-à-dire aux éléments de $\mathbb{Z}$ : elle étudie leurs diviseurs, les restes de leurs divisions, leur décomposition en facteurs premiers et les équations que l'on résout en nombres entiers.

**Étape 2 — Écarter les autres domaines.**
La proposition A parle des nombres réels et des intervalles : c'est de l'analyse. La proposition C concerne les figures du plan et de l'espace : c'est de la géométrie. La proposition D évoque les fonctions et leurs dérivées : c'est encore de l'analyse.

**Étape 3 — Conclure.**
Seule la proposition B décrit le bon objet d'étude, avec les trois mots clés du chapitre : entiers, diviseurs, restes.

> **Conclusion.** La bonne réponse est la proposition B : « Les nombres entiers, leurs diviseurs et leurs restes ».`,
    r`**Étape 1 — Encadrer 147 par deux multiples consécutifs de 6.**
On calcule $6 \times 24 = 144$ et $6 \times 25 = 150$. On a donc l'encadrement
$$6 \times 24 \le 147 < 6 \times 25.$$

**Étape 2 — Écrire la division euclidienne.**
En retranchant $144$ à $147$, on obtient $147 - 144 = 3$. Ainsi
$$147 = 6 \times 24 + 3,$$
avec un quotient $q = 24$ et un reste $r = 3$.

**Étape 3 — Vérifier la condition sur le reste.**
Le reste doit vérifier $0 \le r < 6$ : ici $0 \le 3 < 6$ est bien satisfait. On contrôle aussi $6 \times 24 + 3 = 144 + 3 = 147$.

> **Conclusion.** Le reste de la division euclidienne de $147$ par $6$ est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 3.**
Un entier est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$.

**Étape 2 — Appliquer le critère à chaque proposition.**
A : $1+2+3+4 = 10$, or $10$ n'est pas divisible par $3$. B : $2+3+4+5 = 14$, qui n'est pas divisible par $3$. C : $4+1+5+2 = 12 = 3 \times 4$, donc $4\,152$ est divisible par $3$. D : $7+0+3+1 = 11$, qui n'est pas divisible par $3$.

**Étape 3 — Contrôler par la division.**
On vérifie que $4\,152 = 3 \times 1\,384$. Les trois autres nombres donnent un reste non nul dans la division par $3$ : aucun n'est divisible par $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $4\,152$ ».`,
    r`**Étape 1 — Relire la définition d'un nombre premier.**
Un nombre premier est un entier naturel strictement supérieur à $1$ qui n'admet que deux diviseurs positifs : $1$ et lui-même.

**Étape 2 — Reconnaître la notion dans l'énoncé.**
L'énoncé décrit exactement cette définition : « exactement deux diviseurs positifs, $1$ et lui-même ». Le mot attendu est donc « premier ».

**Étape 3 — Vérifier sur des exemples.**
Les nombres $2$, $3$, $5$, $7$, $11$ sont premiers : par exemple les diviseurs de $7$ sont $1$ et $7$. En revanche $4 = 2 \times 2$ possède trois diviseurs ($1$, $2$, $4$) et n'est pas premier ; $1$ n'a qu'un seul diviseur et n'est pas premier non plus.

> **Conclusion.** La réponse est « premier » : un tel entier est appelé un nombre premier.`,
    r`**Étape 1 — Tester 21 et 25.**
$21 = 3 \times 7$ possède un diviseur autre que $1$ et lui-même : $21$ n'est pas premier (proposition A fausse). $25 = 5 \times 5$ est divisible par $5$ : $25$ n'est pas premier (proposition C fausse).

**Étape 2 — Tester 23.**
Pour savoir si $23$ est premier, il suffit de tester les nombres premiers $p$ tels que $p \le \sqrt{23}$. Comme $\sqrt{23} < 5$, on teste $2$ et $3$ : $23$ est impair donc non divisible par $2$, et $2+3 = 5$ n'est pas divisible par $3$ donc $23$ n'est pas divisible par $3$. Ainsi $23$ est premier (proposition B vraie).

**Étape 3 — Tester 29.**
De même $\sqrt{29} < 6$ : on teste $2$, $3$ et $5$. $29$ est impair, $2+9 = 11$ n'est pas divisible par $3$, et $29$ ne se termine ni par $0$ ni par $5$. Donc $29$ est premier (proposition D vraie).

> **Conclusion.** Les bonnes réponses sont la proposition B : « $23$ » et la proposition D : « $29$ ».`,
    r`**Étape 1 — Imposer la condition sur le reste.**
Dans une division euclidienne par $7$, le reste $r$ doit vérifier $0 \le r < 7$. Les couples A et D proposent des restes négatifs ($r = -2$ et $r = -5$) : ils sont donc impossibles, même si $7 \times (-5) + (-2) = -37$ pour A.

**Étape 2 — Tester les couples restants par le calcul.**
Pour B : $7 \times (-5) + 2 = -35 + 2 = -33 \ne -37$. Pour C : $7 \times (-6) + 5 = -42 + 5 = -37$ : l'égalité est vérifiée.

**Étape 3 — Vérifier l'encadrement.**
Avec $q = -6$, on a bien $7 \times (-6) = -42 \le -37 < -35 = 7 \times (-5)$, ce qui confirme que $q = -6$ est le quotient euclidien et $r = 5$ le reste.

> **Conclusion.** La bonne réponse est la proposition C : « $(-6\,;\,5)$ ».`,
    r`**Étape 1 — Chercher le multiple de 13 qui précède -100.**
On calcule $13 \times (-8) = -104$ et $13 \times (-7) = -91$. On a donc l'encadrement
$$13 \times (-8) \le -100 < 13 \times (-7).$$

**Étape 2 — Écrire la division euclidienne.**
On retranche : $-100 - (-104) = 4$, donc
$$-100 = 13 \times (-8) + 4.$$
Le quotient euclidien est $q = -8$ et le reste est $r = 4$.

**Étape 3 — Contrôler le reste.**
On vérifie $0 \le 4 < 13$ et $13 \times (-8) + 4 = -104 + 4 = -100$. Le reste est bien positif, comme l'exige la division euclidienne.

> **Conclusion.** Le reste de la division euclidienne de $-100$ par $13$ est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la définition.**
Un nombre premier est un entier naturel strictement supérieur à $1$ qui possède exactement deux diviseurs positifs : $1$ et lui-même.

**Étape 2 — Compter les diviseurs de 1.**
Les diviseurs positifs de $1$ se limitent à $1$ : il n'y en a qu'un seul, et non deux. La condition « strictement supérieur à $1$ » n'est pas non plus remplie.

**Étape 3 — Situer 1 parmi les entiers.**
Le nombre $1$ n'est donc ni premier ni composé : c'est un cas à part. Les plus petits nombres premiers sont $2$, $3$, $5$, $7$. La réponse à la question est négative.

> **Conclusion.** La réponse est « non » : $1$ n'est pas un nombre premier.`,
    r`**Étape 1 — Diviser successivement par les plus petits nombres premiers.**
On a $84 = 2 \times 42$, puis $42 = 2 \times 21$, puis $21 = 3 \times 7$, et $7$ est premier. En regroupant :
$$84 = 2 \times 2 \times 3 \times 7 = 2^2 \times 3 \times 7.$$

**Étape 2 — Identifier les facteurs premiers distincts.**
La décomposition fait apparaître les nombres premiers $2$, $3$ et $7$. Le nombre $2$ est répété deux fois, mais on demande les facteurs premiers distincts : il y en a donc $3$.

**Étape 3 — Vérifier.**
On contrôle $2^2 \times 3 \times 7 = 4 \times 3 \times 7 = 12 \times 7 = 84$. La décomposition compte $4$ facteurs premiers avec multiplicité, mais seulement $3$ facteurs premiers distincts.

> **Conclusion.** Le nombre de facteurs premiers distincts est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le PGCD de 84 et 126.**
On applique l'algorithme d'Euclide : $126 = 84 \times 1 + 42$, puis $84 = 42 \times 2 + 0$. Le dernier reste non nul est $42$, donc $\operatorname{PGCD}(84\,;\,126) = 42$.

**Étape 2 — Diviser numérateur et dénominateur par le PGCD.**
On obtient
$$\frac{84}{126} = \frac{84/42}{126/42} = \frac{2}{3}.$$

**Étape 3 — Vérifier l'irréductibilité.**
Les entiers $2$ et $3$ n'ont pas de diviseur commun autre que $1$ : la fraction $\frac{2}{3}$ est irréductible. On contrôle aussi $42 \times 2 = 84$ et $42 \times 3 = 126$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{2}{3}$ ».`,
    r`**Étape 1 — Décomposer 360 en produit de facteurs premiers.**
On a $360 = 36 \times 10 = (2^2 \times 3^2) \times (2 \times 5) = 2^3 \times 3^2 \times 5$.

**Étape 2 — Compter les diviseurs.**
Un diviseur positif de $360$ s'écrit $2^i \times 3^j \times 5^k$ avec $0 \le i \le 3$, $0 \le j \le 2$ et $0 \le k \le 1$. Il y a donc $4$ choix pour $i$, $3$ choix pour $j$ et $2$ choix pour $k$, soit
$$(3+1)(2+1)(1+1) = 4 \times 3 \times 2 = 24.$$

**Étape 3 — Vérifier la formule.**
Chaque triplet $(i\,;\,j\,;\,k)$ donne un diviseur différent, et tout diviseur s'obtient ainsi : le décompte est exact. On a bien $360 = 2^3 \times 3^2 \times 5$.

> **Conclusion.** Le nombre de diviseurs positifs de $360$ est $\boxed{24}$.`,
    r`**Étape 1 — Exploiter la propriété de la combinaison linéaire.**
Si un entier $d$ divise $A = 3n+2$ et $B = 2n+1$, alors $d$ divise toute combinaison linéaire $uA + vB$ avec $u$ et $v$ entiers. Pour éliminer $n$, on choisit $u$ et $v$ tels que $3u + 2v = 0$.

**Étape 2 — Choisir les coefficients.**
Le choix le plus simple est $u = 2$ et $v = -3$, car $3 \times 2 + 2 \times (-3) = 6 - 6 = 0$. On calcule alors
$$2(3n+2) - 3(2n+1) = 6n + 4 - 6n - 3 = 1.$$
C'est l'égalité de la proposition A.

**Étape 3 — Écarter les autres propositions.**
B donne $9n+6-4n-2 = 5n+4$, C donne $(3n+2)-(2n+1) = n+1$ et D donne $6n+4+6n+3 = 12n+7$ : aucune de ces expressions n'est constante. Au passage, on a montré que tout diviseur commun de $A$ et $B$ divise $1$, donc $A$ et $B$ sont premiers entre eux.

> **Conclusion.** La bonne réponse est la proposition A : « $2(3n+2)-3(2n+1)=1$ ».`,
    r`**Étape 1 — Étudier un nombre pair strictement supérieur à 2.**
Soit $n$ un entier pair avec $n > 2$. Alors $n = 2k$ avec $k \ge 2$. Le nombre $n$ est donc divisible par $2$, qui est distinct de $1$ et de $n$ : il possède au moins trois diviseurs positifs et n'est pas premier.

**Étape 2 — Vérifier le cas de 2.**
Le nombre $2$ est pair, mais ses seuls diviseurs positifs sont $1$ et $2$ : il vérifie donc la définition d'un nombre premier.

**Étape 3 — Conclure sur l'unicité.**
Tout nombre premier pair autre que $2$ serait pair et strictement supérieur à $2$, donc non premier : c'est impossible. Le seul nombre premier pair est donc $2$.

> **Conclusion.** La réponse est « 2 » : c'est le seul nombre premier pair.`,
    r`**Étape 1 — Calculer les puissances de 3 modulo 5.**
On remplace chaque puissance par son reste dans la division par $5$ :
$$3^1 \equiv 3, \quad 3^2 = 9 \equiv 4, \quad 3^3 \equiv 3 \times 4 = 12 \equiv 2, \quad 3^4 \equiv 2 \times 3 = 6 \equiv 1 \pmod 5.$$
Les restes forment un cycle de longueur $4$ : $3$, $4$, $2$, $1$.

**Étape 2 — Réduire l'exposant modulo 4.**
On effectue la division euclidienne de $2026$ par $4$ : $2026 = 4 \times 506 + 2$. Ainsi
$$3^{2026} = (3^4)^{506} \times 3^2 \equiv 1^{506} \times 4 = 4 \pmod 5.$$

**Étape 3 — Conclure sur le reste.**
Le reste de $3^{2026}$ par $5$ est donc $4$. On vérifie la cohérence : $2026$ est pair, et $3^{2026}$ est un entier impair dont le reste modulo $5$ vaut $4$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2026}$ par $5$ est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la relation entre PGCD, PPCM et produit.**
Pour deux entiers strictement positifs $a$ et $b$, on a
$$\operatorname{PGCD}(a\,;\,b) \times \operatorname{PPCM}(a\,;\,b) = a \times b.$$
En effet, en écrivant $a = d a'$ et $b = d b'$ avec $d = \operatorname{PGCD}(a\,;\,b)$ et $\operatorname{PGCD}(a'\,;\,b') = 1$, le PPCM vaut $d a' b' = \frac{ab}{d}$.

**Étape 2 — Calculer le PPCM.**
On en déduit
$$\operatorname{PPCM}(a\,;\,b) = \frac{a \times b}{\operatorname{PGCD}(a\,;\,b)} = \frac{540}{6} = 90.$$

**Étape 3 — Vérifier la cohérence et les distracteurs.**
Un exemple de couple est $a = 6$ et $b = 90$ : leur PGCD vaut $6$, leur produit $540$ et leur PPCM $90$. L'option C ($3\,240$) multiplie par $6$ au lieu de diviser, A ($60$) et B ($534$) ne correspondent à aucune opération correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $90$ ».`,
    r`**Étape 1 — Mettre en évidence un diviseur commun des coefficients.**
On a $6 = 3 \times 2$ et $15 = 3 \times 5$. Pour tous entiers $x$ et $y$,
$$6x + 15y = 3 \times (2x + 5y).$$
Le membre de gauche est donc toujours divisible par $3$.

**Étape 2 — Comparer avec le second membre.**
Si l'équation $6x+15y = 7$ avait une solution entière, alors $3$ diviserait $7$. Or $7 = 3 \times 2 + 1$, donc le reste de la division de $7$ par $3$ est $1 \ne 0$ : $3$ ne divise pas $7$. C'est la contradiction annoncée par la proposition D.

**Étape 3 — Écarter les autres propositions.**
A est fausse car $15$ est impair (et la parité n'est pas l'obstruction). B est fausse : le signe de $x$ et $y$ n'est pas en cause, c'est la divisibilité par $3$ qui bloque. C est fausse : $7$ est premier, mais cela n'empêche pas une somme d'être égale à $7$ ; par exemple $2x+3y = 7$ admet la solution $x = 2$, $y = 1$. Plus généralement, une équation $ax+by = c$ n'a de solution entière que si $\operatorname{PGCD}(a\,;\,b)$ divise $c$ ; ici $\operatorname{PGCD}(6\,;\,15) = 3$ ne divise pas $7$.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que $3$ divise $6x+15y$ pour tous entiers $x$ et $y$, mais $3$ ne divise pas $7$ ».`,
    r`**Étape 1 — Valider la proposition A.**
Si $d$ divise $a$ et $d$ divise $b$, il existe des entiers $q$ et $p$ tels que $a = dq$ et $b = dp$. Alors $a - b = d(q-p)$, avec $q-p \in \mathbb{Z}$, donc $d$ divise $a-b$. A est vraie.

**Étape 2 — Réfuter la proposition B.**
Le contre-exemple classique est $a = 6$, $b = 2$, $c = 3$ : on a $6 \mid (2 \times 3)$ car $2 \times 3 = 6$, mais $6$ ne divise ni $2$ ni $3$. La proposition B est donc fausse.

**Étape 3 — Valider C et réfuter D.**
C est le théorème fondamental de l'arithmétique : tout entier supérieur ou égal à $2$ s'écrit de manière unique, à l'ordre près, comme produit de nombres premiers. C est vraie. D est fausse : $1$ n'a qu'un seul diviseur positif, il n'est donc pas premier (ni composé).

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $d$ divise $a$ et $b$, alors $d$ divise $a-b$ » et la proposition C : « Tout entier naturel supérieur ou égal à $2$ se décompose en produit de facteurs premiers, à l'ordre près ».`,
    r`**Étape 1 — Chercher une puissance de 2 congrue à 1 modulo 7.**
On calcule $2^1 = 2$, $2^2 = 4$ et $2^3 = 8 = 7 \times 1 + 1$. Donc $2^3 \equiv 1 \pmod{7}$ : les puissances de $2$ modulo $7$ se répètent avec la période $3$ (restes $2$, $4$, $1$).

**Étape 2 — Décomposer l'exposant 100 par 3.**
On effectue la division euclidienne : $100 = 3 \times 33 + 1$. On isole les blocs de trois facteurs :
$$2^{100} = 2^{3 \times 33 + 1} = (2^3)^{33} \times 2.$$

**Étape 3 — Conclure sur le reste.**
Modulo $7$, on obtient $(2^3)^{33} \times 2 \equiv 1^{33} \times 2 = 2$. Le reste est donc $2$, qui vérifie bien $0 \le 2 < 7$. On contrôle aussi que $2^{100} - 2 = 2((2^3)^{33} - 1)$ est divisible par $7$, car $2^3 - 1 = 7$ divise $8^{33} - 1$.

> **Conclusion.** Le reste de la division euclidienne de $2^{100}$ par $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Écrire la forme générale d'un diviseur de N.**
Les diviseurs positifs de $N = 2^4 \times 3^3 \times 5^2$ sont les entiers de la forme $d = 2^i \times 3^j \times 5^k$ avec $0 \le i \le 4$, $0 \le j \le 3$ et $0 \le k \le 2$.

**Étape 2 — Traduire la condition « carré parfait ».**
Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. Il faut donc que $i$, $j$ et $k$ soient pairs, avec $i \in \{0\,;\,2\,;\,4\}$, $j \in \{0\,;\,2\}$ et $k \in \{0\,;\,2\}$.

**Étape 3 — Compter les possibilités.**
Il y a $3$ choix pour $i$, $2$ choix pour $j$ et $2$ choix pour $k$, soit
$$3 \times 2 \times 2 = 12$$
diviseurs carrés parfaits, par exemple $1$, $2^2 = 4$, $3^2 = 9$, $2^2 \times 3^2 = 36$. À titre de contrôle, $N$ admet au total $5 \times 4 \times 3 = 60$ diviseurs positifs, dont $12$ sont des carrés.

> **Conclusion.** Le nombre de diviseurs positifs de $N$ qui sont des carrés parfaits est $\boxed{12}$.`,
    r`**Étape 1 — Décomposer 180 en produit de facteurs premiers.**
On a $180 = 18 \times 10 = (2 \times 3^2) \times (2 \times 5) = 2^2 \times 3^2 \times 5$.

**Étape 2 — Extraire les carrés parfaits de la racine.**
Pour $a \ge 0$ et $b \ge 0$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$. On regroupe les exposants pairs :
$$\sqrt{180} = \sqrt{2^2 \times 3^2 \times 5} = \sqrt{(2 \times 3)^2 \times 5} = 6\sqrt{5}.$$

**Étape 3 — Vérifier la forme demandée.**
On contrôle $(6\sqrt{5})^2 = 36 \times 5 = 180$. De plus $5$ est sans facteur carré : le plus grand carré divisant $180$ est $2^2 \times 3^2 = 36$, donc $b = 5$ est bien le plus petit possible et $a = 6$.

> **Conclusion.** La forme simplifiée est $\boxed{6\sqrt{5}}$.`,
  ],
  "2nde-arithmetique-p1-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour $b \ne 0$, $b \mid a$ signifie qu'il existe un entier $k$ tel que $a = bk$.

**Étape 2 — Tester chaque proposition.**
- A : $12 = 5 \times 2 + 2$, le reste est non nul, donc $5 \nmid 12$.
- B : $42 = 7 \times 6$ avec $k = 6 \in \mathbb{Z}$, donc $7 \mid 42$.
- C : $30 = 8 \times 3 + 6$, donc $8 \nmid 30$.
- D : $48 = 9 \times 5 + 3$, donc $9 \nmid 48$.

**Étape 3 — Conclure.**
Seule la proposition B présente un quotient entier exact.

> **Conclusion.** La bonne réponse est la proposition B : « $7 \mid 42$ ».`,
    r`**Étape 1 — Écrire la définition.**
Dire que $-5$ divise $35$ signifie qu'il existe un entier $k$ tel que $35 = (-5) \times k$.

**Étape 2 — Calculer $k$.**
On isole $k$ en divisant par $-5 \ne 0$ :
$$k = \frac{35}{-5} = -7.$$
Le résultat est bien un entier relatif.

**Étape 3 — Vérifier.**
On recalcule $(-5) \times (-7) = 35$ : le produit de deux nombres négatifs est positif, donc l'égalité est bien vérifiée.

> **Conclusion.** L'entier cherché est $\boxed{-7}$.`,
    r`**Étape 1 — Écrire la définition.**
$6 \mid 45$ signifierait qu'il existe un entier $k$ tel que $45 = 6k$.

**Étape 2 — Effectuer la division euclidienne.**
On a $6 \times 7 = 42$ et $6 \times 8 = 48$, donc
$$45 = 6 \times 7 + 3.$$
Le reste vaut $3$, qui est non nul et compris entre $0$ et $5$.

**Étape 3 — Conclure.**
Aucun entier $k$ ne convient : $6 \times 7 = 42 < 45 < 48 = 6 \times 8$. Donc $6$ ne divise pas $45$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier la proposition C.**
Pour tout entier relatif $n$, on a $n = 1 \times n$, donc $1 \mid n$. La proposition C est vraie.

**Étape 2 — Éliminer les autres propositions.**
- A : $0$ ne peut pas être un diviseur, car la définition impose un diviseur non nul ; de plus $0 \times k = 0$, qui n'est pas égal à $n$ lorsque $n \ne 0$.
- B : $2$ ne divise pas les entiers impairs, par exemple $2 \nmid 3$.
- D : $n+1$ ne divise pas $n$ en général ; pour $n = 2$, $n+1 = 3$ et $3 \nmid 2$.

**Étape 3 — Conclure.**
Le seul diviseur universel est $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Tester $3$, $4$ et $15$.**
On cherche un entier $k$ tel que $60 = d \times k$.
- $60 = 3 \times 20$, donc $3 \mid 60$ : A est vraie.
- $60 = 4 \times 15$, donc $4 \mid 60$ : B est vraie.
- $60 = 15 \times 4$, donc $15 \mid 60$ : D est vraie.

**Étape 2 — Tester $7$.**
On a $7 \times 8 = 56$ et $7 \times 9 = 63$, donc
$$60 = 7 \times 8 + 4.$$
Le reste $4$ est non nul, donc $7 \nmid 60$. La proposition C est fausse.

**Étape 3 — Conclure.**
Les diviseurs de $60$ parmi les propositions sont $3$, $4$ et $15$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3$ », la proposition B : « $4$ » et la proposition D : « $15$ ».`,
    r`**Étape 1 — Lister les diviseurs de $12$.**
Les diviseurs positifs de $12$ sont $1$, $2$, $3$, $4$, $6$ et $12$. Les diviseurs négatifs correspondants sont $-1$, $-2$, $-3$, $-4$, $-6$ et $-12$.

**Étape 2 — Garder ceux de l'intervalle $[-3\,;\,3]$.**
Parmi cette liste, ceux qui vérifient $-3 \le n \le 3$ sont
$$-3,\quad -2,\quad -1,\quad 1,\quad 2,\quad 3.$$
L'entier $0$ n'est pas un diviseur de $12$ : $0 \times k = 0 \ne 12$ pour tout entier $k$.

**Étape 3 — Compter et vérifier.**
Il y a $6$ entiers. On contrôle par exemple $12 = (-3) \times (-4) = 2 \times 6 = 3 \times 4$, donc chaque valeur de la liste divise bien $12$.

> **Conclusion.** Il y a $\boxed{6}$ entiers $n$ de $[-3\,;\,3]$ qui divisent $12$.`,
    r`**Étape 1 — Lire l'égalité de la division euclidienne.**
L'énoncé donne $78 = 5 \times 15 + 3$, avec un reste $3$ vérifiant $0 \le 3 < 5$.

**Étape 2 — Utiliser la définition de la divisibilité.**
Si $5 \mid 78$, il existerait un entier $k$ tel que $78 = 5k$. Or l'écriture $78 = 5 \times 15 + 3$ montre que $78$ n'est pas un multiple de $5$ : le reste de la division par $5$ est $3 \ne 0$. Donc $5 \nmid 78$.

**Étape 3 — Éliminer les autres propositions.**
A est en contradiction avec ce qui précède. C est fausse : $5 = 78 \times 0 + 5$, donc $78$ ne divise pas $5$ (un multiple de $78$ est nul ou de valeur au moins $78$). D est fausse car $5 = 3 \times 1 + 2$, donc $3 \nmid 5$.

> **Conclusion.** La bonne réponse est la proposition B : « $5 \nmid 78$ ».`,
    r`**Étape 1 — Lister les multiples de $13$ proches de $100$.**
On a $13 \times 6 = 78$, $13 \times 7 = 91$ et $13 \times 8 = 104$.

**Étape 2 — Encadrer $100$.**
Comme $91 \le 100 < 104$, le plus grand multiple de $13$ inférieur ou égal à $100$ est $91$. Tout multiple plus grand est au moins $13 \times 8 = 104 > 100$.

**Étape 3 — Vérifier.**
On a bien $91 = 13 \times 7$, et $91$ est un entier inférieur à $100$.

> **Conclusion.** Le plus grand multiple de $13$ inférieur ou égal à $100$ est $\boxed{91}$.`,
    r`**Étape 1 — Vérifier les trois premiers nombres.**
- $48 = 12 \times 4$, donc $48$ est un multiple de $12$.
- $60 = 12 \times 5$, donc $60$ est un multiple de $12$.
- $72 = 12 \times 6$, donc $72$ est un multiple de $12$.

**Étape 2 — Tester $80$.**
On a $12 \times 6 = 72$ et $12 \times 7 = 84$, donc
$$80 = 12 \times 6 + 8.$$
Le reste $8$ est non nul, donc $80$ n'est pas un multiple de $12$.

**Étape 3 — Conclure.**
Le seul nombre qui n'est pas un multiple de $12$ est $80$.

> **Conclusion.** La bonne réponse est la proposition D : « $80$ ».`,
    r`**Étape 1 — Tester $4$, $6$ et $9$.**
On cherche un entier $k$ tel que $-36 = d \times k$.
- $-36 = 4 \times (-9)$, donc $4 \mid (-36)$ : A est vraie.
- $-36 = 6 \times (-6)$, donc $6 \mid (-36)$ : B est vraie.
- $-36 = 9 \times (-4)$, donc $9 \mid (-36)$ : C est vraie.

**Étape 2 — Tester $8$.**
On a $36 = 8 \times 4 + 4$, donc $8 \nmid 36$. Si $8$ divisait $-36$, il existerait un entier $k$ tel que $-36 = 8k$, d'où $36 = 8 \times (-k)$, ce qui dirait que $8 \mid 36$ : contradiction. Donc $8 \nmid (-36)$.

**Étape 3 — Conclure.**
Les diviseurs de $-36$ parmi les propositions sont $4$, $6$ et $9$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4$ », la proposition B : « $6$ » et la proposition C : « $9$ ».`,
    r`**Étape 1 — Traduire la condition.**
$12 \mid n$ signifie qu'il existe un entier $k$ tel que $n = 12k$.

**Étape 2 — Encadrer $k$.**
La condition $-50 \le n \le 50$ devient
$$-50 \le 12k \le 50.$$
En divisant par $12 > 0$, on obtient $-\frac{50}{12} \le k \le \frac{50}{12}$, c'est-à-dire environ $-4{,}17 \le k \le 4{,}17$. Les entiers $k$ possibles sont donc $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$ et $4$.

**Étape 3 — Compter et vérifier.**
Il y a $9$ valeurs de $k$, donc $9$ valeurs de $n$ : $-48$, $-36$, $-24$, $-12$, $0$, $12$, $24$, $36$ et $48$. Toutes sont bien comprises entre $-50$ et $50$.

> **Conclusion.** Il y a $\boxed{9}$ entiers relatifs $n$ tels que $-50 \le n \le 50$ et $12 \mid n$.`,
    r`**Étape 1 — Traduire la phrase avec la définition.**
« $18$ est un multiple de $n$ » signifie qu'il existe un entier $k$ tel que $18 = n \times k$. C'est exactement la définition de $n \mid 18$. La proposition A est donc la bonne.

**Étape 2 — Éliminer les autres propositions.**
- B : $18 \mid n$ signifie que $n$ est un multiple de $18$, c'est-à-dire l'inverse de ce que l'on veut.
- C : $n = 18k$ signifie également que $n$ est un multiple de $18$, donc $18 \mid n$.
- D : $18 = n + k$ avec $k = 18 - n$ est vrai pour tout entier $n$, par exemple $n = 5$ et $k = 13$, alors que $5 \nmid 18$. Ce n'est donc pas la bonne traduction.

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 6$, on a $18 = 6 \times 3$, donc $18$ est bien un multiple de $6$, et $6 \mid 18$.

> **Conclusion.** La bonne réponse est la proposition A : « $n \mid 18$ ».`,
    r`**Étape 1 — Factoriser l'expression.**
On reconnaît une différence de deux carrés :
$$n^2 - 1 = (n - 1)(n + 1).$$

**Étape 2 — Tester les entiers à partir de $n = 2$.**
On calcule $n^2 - 1$ puis son reste dans la division par $11$ :
- $n = 2$ : $3$, non divisible par $11$ ;
- $n = 3$ : $8$, non ;
- $n = 4$ : $15 = 11 + 4$, non ;
- $n = 5$ : $24 = 22 + 2$, non ;
- $n = 6$ : $35 = 33 + 2$, non ;
- $n = 7$ : $48 = 44 + 4$, non ;
- $n = 8$ : $63 = 55 + 8$, non ;
- $n = 9$ : $80 = 77 + 3$, non.

**Étape 3 — Tester $n = 10$.**
Pour $n = 10$, $n^2 - 1 = 100 - 1 = 99 = 11 \times 9$. Donc $11 \mid (10^2 - 1)$, et aucun entier plus petit que $10$ (avec $n \ge 2$) ne convient.

> **Conclusion.** Le plus petit entier $n \ge 2$ tel que $11 \mid (n^2 - 1)$ est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la définition.**
$12 \mid 0$ signifie qu'il existe un entier $k$ tel que $0 = 12 \times k$.

**Étape 2 — Trouver $k$.**
On choisit $k = 0$ : le produit $12 \times 0$ est bien égal à $0$. L'entier $k$ existe et appartient à $\mathbb{Z}$, donc la divisibilité est établie.

**Étape 3 — Interpréter.**
Plus généralement, tout entier non nul $b$ divise $0$, car $0 = b \times 0$. C'est une conséquence directe de la définition, et non une exception. En revanche, $0$ ne divise aucun entier, pas même $0$, car le diviseur doit être non nul.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout entier $n$, $n = 1 \times n$ avec $k = n \in \mathbb{Z}$, donc $1 \mid n$. A est vraie.

**Étape 2 — Vérifier C et D.**
- C : pour tout entier $n$ non nul, $0 = n \times 0$, donc $n \mid 0$. C est vraie.
- D : pour tout entier $n$ non nul, $n = n \times 1$, donc $n \mid n$. D est vraie.

**Étape 3 — Réfuter B.**
La définition de « $b$ divise $a$ » exige $b \ne 0$ : $0$ n'est jamais un diviseur. De plus, pour tout entier $k$, $0 \times k = 0$, et $0$ n'est pas égal à un entier $n$ non nul quelconque. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1 \mid n$ pour tout entier $n$ », la proposition C : « $n \mid 0$ pour tout entier $n$ non nul » et la proposition D : « $n \mid n$ pour tout entier $n$ non nul ».`,
    r`**Étape 1 — Traduire « reste égal à $3$ ».**
Dire que le reste de la division euclidienne de $n$ par $7$ vaut $3$ signifie que
$$n = 7q + 3$$
pour un certain entier $q$.

**Étape 2 — Encadrer $q$.**
La condition $1 \le n \le 200$ donne
$$1 \le 7q + 3 \le 200.$$
En retranchant $3$ : $-2 \le 7q \le 197$. Comme $q$ est entier, $q \ge 0$ (car $q = -1$ donnerait $7q = -7 < -2$). Ensuite $7 \times 28 = 196 \le 197$ et $7 \times 29 = 203 > 197$, donc $q \le 28$.

**Étape 3 — Compter et vérifier.**
Les valeurs possibles de $q$ sont $0$, $1$, \ldots, $28$, soit $28 - 0 + 1 = 29$ valeurs. Elles donnent les entiers $n$ de $3$ (pour $q = 0$) à $199 = 7 \times 28 + 3$ (pour $q = 28$), tous compris entre $1$ et $200$.

> **Conclusion.** Il y a $\boxed{29}$ entiers $n$ compris entre $1$ et $200$ dont le reste de la division par $7$ vaut $3$.`,
    r`**Étape 1 — Traiter le cas $n$ pair.**
Si $n$ est pair, alors $n = 2k$ avec $k \in \mathbb{Z}$. Donc
$$n(n+1) = 2k(2k+1) = 2 \times k(2k+1),$$
qui est bien divisible par $2$.

**Étape 2 — Traiter le cas $n$ impair.**
Si $n$ est impair, alors $n = 2k + 1$ et $n + 1 = 2k + 2 = 2(k+1)$. Donc
$$n(n+1) = (2k+1) \times 2(k+1) = 2 \times (2k+1)(k+1),$$
qui est encore divisible par $2$.

**Étape 3 — Éliminer les autres propositions.**
Les deux cas recouvrent tous les entiers, donc $2$ divise toujours $n(n+1)$ : B est vraie. A est fausse (par exemple $n = 1$ donne $2$). C et D sont fausses séparément car le produit est pair pour $n$ pair comme pour $n$ impair : $n = 2$ donne $6$, $n = 1$ donne $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ divise $n(n+1)$ pour tout entier $n$. ».`,
    r`**Étape 1 — Factoriser l'expression.**
On remarque que
$$n^2 + n - 2 = (n - 1)(n + 2),$$
car $(n-1)(n+2) = n^2 + 2n - n - 2 = n^2 + n - 2$.

**Étape 2 — Tester les petites valeurs à partir de $n = 2$.**
- $n = 2$ : $(2-1)(2+2) = 1 \times 4 = 4$, et $4$ n'est pas divisible par $7$.
- $n = 3$ : $2 \times 5 = 10 = 7 + 3$, non divisible par $7$.
- $n = 4$ : $3 \times 6 = 18 = 14 + 4$, non divisible par $7$.

**Étape 3 — Tester $n = 5$.**
Pour $n = 5$ : $(5-1)(5+2) = 4 \times 7 = 28 = 7 \times 4$. Donc $7 \mid (5^2 + 5 - 2)$. Aucun entier $n \ge 2$ plus petit ne convient.

> **Conclusion.** Le plus petit entier $n \ge 2$ tel que $7 \mid (n^2 + n - 2)$ est $\boxed{5}$.`,
    r`**Étape 1 — Lister les diviseurs positifs de $10$.**
On cherche les entiers $n$ tels que $10 = n \times k$ avec $k \in \mathbb{Z}$. Pour $n > 0$, les diviseurs de $10$ sont $1$, $2$, $5$ et $10$, car
$$10 = 1 \times 10 = 2 \times 5 = 5 \times 2 = 10 \times 1.$$

**Étape 2 — Ajouter les diviseurs négatifs.**
Si $10 = n \times k$, alors $10 = (-n) \times (-k)$, donc l'opposé d'un diviseur est aussi un diviseur. Les diviseurs négatifs sont donc $-1$, $-2$, $-5$ et $-10$.

**Étape 3 — Compter.**
La liste complète est $-10$, $-5$, $-2$, $-1$, $1$, $2$, $5$, $10$, soit $2 \times 4 = 8$ entiers. Aucun autre entier ne convient, car si $10 = nk$ alors $n$ divise $10$ et $n > 0$ ou $n < 0$ selon le signe de $k$.

> **Conclusion.** $10$ possède $\boxed{8}$ diviseurs entiers relatifs.`,
    r`**Étape 1 — Écrire la divisibilité.**
Soit $b \mid a$ avec $b \ne 0$. Il existe un entier $k$ tel que $a = bk$.

**Étape 2 — Vérifier A, B et D.**
- A : $a = bk = (-b) \times (-k)$. Comme $-k \in \mathbb{Z}$, on a $-b \mid a$. A est vraie.
- B : $-a = -(bk) = b \times (-k)$, donc $b \mid (-a)$. B est vraie.
- D : $2a = 2bk = b \times (2k)$, donc $b \mid 2a$. D est vraie.

**Étape 3 — Réfuter C.**
Prenons $b = 3$ et $a = 6$ : on a bien $3 \mid 6$, mais $b^2 = 9$ ne divise pas $6$ (car $6 = 9 \times 0 + 6$). Donc $b^2 \mid a$ n'est pas vrai en général. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $b \mid a$, alors $-b \mid a$. », la proposition B : « Si $b \mid a$, alors $b \mid (-a)$. » et la proposition D : « Si $b \mid a$, alors $b \mid 2a$. ».`,
  ],
  "2nde-arithmetique-p1-s1": [
    r`**Étape 1 — Rappeler la transitivité.**
Si $a \mid b$ et $b \mid c$, alors $a \mid c$. Ici $a = 4$, $b = 12$ et $c = 60$, donc la transitivité donne directement $4 \mid 60$.

**Étape 2 — Vérifier par le calcul des quotients.**
On a $12 = 4 \times 3$ et $60 = 12 \times 5$, donc
$$60 = (4 \times 3) \times 5 = 4 \times 15.$$
Comme $15 \in \mathbb{Z}$, on a bien $4 \mid 60$.

**Étape 3 — Éliminer les autres propositions.**
B est impossible car $60 > 4$. C est fausse car $4 = 12 \times 0 + 4$, donc $12 \nmid 4$. D contredit le résultat $4 \mid 60$.

> **Conclusion.** La bonne réponse est la proposition A : « $4 \mid 60$ ».`,
    r`**Étape 1 — Écrire chaque nombre comme un multiple de $5$.**
On a $35 = 5 \times 7$ et $15 = 5 \times 3$.

**Étape 2 — Calculer la somme puis le quotient.**
$$35 + 15 = 50 = 5 \times 10.$$
Le quotient de $50$ par $5$ est donc $10$.

**Étape 3 — Interpréter avec la propriété du cours.**
Si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$ : ici $5$ divise bien $35 + 15 = 50$, et le quotient obtenu est la somme des quotients $7 + 3 = 10$.

> **Conclusion.** Le quotient de $35 + 15$ par $5$ est $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la propriété d'antisymétrie.**
Si $a \mid b$ et $b \mid a$ avec $a$ et $b$ non nuls, alors $a = b$ ou $a = -b$. L'égalité $a = b$ n'est donc pas la seule possibilité.

**Étape 2 — Donner un contre-exemple.**
Prenons $a = 2$ et $b = -2$. On a $-2 = 2 \times (-1)$, donc $2 \mid (-2)$, et $2 = (-2) \times (-1)$, donc $-2 \mid 2$. Pourtant $2 \ne -2$ : les deux nombres sont opposés.

**Étape 3 — Conclure.**
L'affirmation qui exige $a = b$ est donc fausse : il manque le cas $a = -b$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester $5$ et $8$.**
- $24 = 5 \times 4 + 4$, donc $5 \nmid 24$.
- $36 = 8 \times 4 + 4$, donc $8 \nmid 36$.
Ni $5$ ni $8$ ne divise les deux nombres à la fois.

**Étape 2 — Tester $12$ et $16$.**
- $24 = 12 \times 2$ et $36 = 12 \times 3$, donc $12$ divise bien $24$ et $36$.
- $24 = 16 \times 1 + 8$, donc $16 \nmid 24$.

**Étape 3 — Conclure.**
Le seul nombre de la liste qui divise à la fois $24$ et $36$ est $12$.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Écrire les hypothèses.**
Comme $d \mid a$ et $d \mid b$, il existe des entiers $k$ et $\ell$ tels que $a = dk$ et $b = d\ell$.

**Étape 2 — Vérifier les trois premières expressions.**
- $a + b = dk + d\ell = d(k+\ell)$, donc $d \mid (a+b)$ : A est vraie.
- $a - b = dk - d\ell = d(k-\ell)$, donc $d \mid (a-b)$ : B est vraie.
- $2a + 3b = 2dk + 3d\ell = d(2k+3\ell)$, donc $d \mid (2a+3b)$ : C est vraie.

**Étape 3 — Réfuter D.**
$ab + 1 = d^2k\ell + 1 = d(dk\ell) + 1$. Le reste de la division par $d$ vaut $1$, qui est non nul (pour $d \ne \pm 1$). Par exemple, avec $d = 2$, $a = 2$ et $b = 4$, on a $ab + 1 = 9$, qui est impair, donc $2 \nmid 9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+b$ », la proposition B : « $a-b$ » et la proposition C : « $2a+3b$ ».`,
    r`**Étape 1 — Lister les diviseurs de $15$ et de $25$.**
Les diviseurs positifs de $15$ sont $1$, $3$, $5$ et $15$. Ceux de $25$ sont $1$, $5$ et $25$.

**Étape 2 — Chercher les diviseurs communs.**
Les diviseurs strictement positifs communs à $15$ et $25$ sont $1$ et $5$. Le plus grand d'entre eux est donc $5$.

**Étape 3 — Vérifier.**
On contrôle que $15 = 5 \times 3$ et $25 = 5 \times 5$, donc $5$ divise bien les deux nombres. Aucun entier plus grand que $5$ ne peut diviser $15$ et $25$ d'après la liste précédente.

> **Conclusion.** Le plus grand entier strictement positif $d$ tel que $d \mid 15$ et $d \mid 25$ est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la définition et le passage au multiple.**
Si $a \mid b$, il existe un entier $k$ tel que $b = ak$. En multipliant par $2$ :
$$2b = a \times (2k),$$
et $2k \in \mathbb{Z}$, donc $a \mid 2b$. La proposition B est vraie.

**Étape 2 — Éliminer A, C et D.**
- A : avec $a = 2$ et $b = 2$, $a^2 = 4$ ne divise pas $b = 2$.
- C : avec $a = 2$ et $b = 6$, $b = 6$ ne divise pas $2a = 4$ (car $6 > 4$).
- D : avec $a = 2$ et $b = 2$, $2a = 4$ ne divise pas $b = 2$.

**Étape 3 — Conclure.**
Seule la divisibilité $a \mid 2b$ est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $a \mid 2b$ ».`,
    r`**Étape 1 — Chercher les diviseurs par paires.**
On regroupe les diviseurs de $36$ en produits : $36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$.

**Étape 2 — Lister les diviseurs.**
La liste complète des diviseurs strictement positifs est
$$1,\ 2,\ 3,\ 4,\ 6,\ 9,\ 12,\ 18,\ 36.$$
On vérifie que $36 = 6 \times 6$ ne fournit qu'un seul diviseur, $6$, car c'est un carré parfait.

**Étape 3 — Compter.**
Il y a $9$ diviseurs. Aucun autre entier positif ne divise $36$ : un diviseur $d$ de $36$ vérifie $d \le 36$, et la liste par paires épuise tous les cas.

> **Conclusion.** $36$ possède $\boxed{9}$ diviseurs strictement positifs.`,
    r`**Étape 1 — Démontrer la proposition A.**
Comme $a \mid b$, il existe $k \in \mathbb{Z}$ tel que $b = ak$. En multipliant par $c$ :
$$bc = (ak)c = (ac) \times k.$$
Comme $k \in \mathbb{Z}$, on obtient $ac \mid bc$. La proposition A est vraie.

**Étape 2 — Éliminer B et C.**
- B : avec $a = 2$, $b = 4$ et $c = 1$, on a $2 \mid 4$ mais $a+c = 3$ ne divise pas $b+c = 5$.
- C : avec $a = 2$, $b = 4$ et $c = 1$, $a \mid b$ mais $a = 2$ ne divise pas $b+c = 5$.

**Étape 3 — Éliminer D.**
La proposition D est fausse en général : avec $a = 2$, $b = 4$ et $c = 3$, $c = 3$ ne divise pas $ab = 8$. Seule A est donc correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $ac \mid bc$ ».`,
    r`**Étape 1 — Vérifier la transitivité (B).**
Si $a \mid b$ et $b \mid c$, écrivons $b = ak$ et $c = b\ell$. Alors $c = (ak)\ell = a(k\ell)$, donc $a \mid c$. B est vraie.

**Étape 2 — Vérifier C et D.**
- C : si $a \mid b$, $b = ak$, donc $bc = a(kc)$ et $a \mid (bc)$. C est vraie.
- D : si $a \mid b$ et $a \mid c$, $b = ak$ et $c = a\ell$, d'où $b - c = a(k - \ell)$ et $a \mid (b-c)$. D est vraie.

**Étape 3 — Réfuter A.**
Prenons $a = 2$, $b = 4$ et $c = 1$ : $2 \mid 4$, mais $b + c = 5$ et $2 \nmid 5$. A est donc fausse : on ne peut pas ajouter n'importe quel entier $c$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $a \mid b$ et $b \mid c$, alors $a \mid c$. », la proposition C : « Si $a \mid b$, alors $a \mid (b \times c)$. » et la proposition D : « Si $a \mid b$ et $a \mid c$, alors $a \mid (b-c)$. ».`,
    r`**Étape 1 — Traduire la condition.**
$3 \mid (n+2)$ signifie que $n+2$ est un multiple de $3$. Pour $11 \le n \le 20$, on a
$$13 \le n+2 \le 22.$$

**Étape 2 — Lister les multiples de $3$ dans cet intervalle.**
Les multiples de $3$ compris entre $13$ et $22$ sont $15$, $18$ et $21$.

**Étape 3 — Revenir à $n$ et compter.**
On retranche $2$ : $n = 13$, $n = 16$ ou $n = 19$. Ces trois entiers sont bien compris entre $11$ et $20$. On vérifie : $13+2 = 15$, $16+2 = 18$ et $19+2 = 21$, tous divisibles par $3$.

> **Conclusion.** Il y a $\boxed{3}$ entiers $n$ compris entre $11$ et $20$ tels que $3 \mid (n+2)$.`,
    r`**Étape 1 — Isoler $b$ à partir de $a$ et $a+b$.**
On a l'égalité
$$b = (a+b) - a.$$

**Étape 2 — Utiliser la combinaison linéaire.**
On sait que $d \mid (a+b)$ et $d \mid a$. En prenant $u = 1$ et $v = -1$ dans la propriété $d \mid (au+bv)$, on obtient
$$d \mid \bigl((a+b) - a\bigr),$$
c'est-à-dire $d \mid b$.

**Étape 3 — Éliminer les autres égalités.**
B donne $b = (a+b)+a$, qui ne permet pas d'éliminer $a$. C exprime $d$ et non $b$, avec un membre de droite qui contient $b$ lui-même. D est une égalité fausse en général. Seule A fait apparaître $b$ comme combinaison de $a+b$ et de $a$.

> **Conclusion.** La bonne réponse est la proposition A : « $b = (a+b) - a$ ».`,
    r`**Étape 1 — Remplacer $n$ par $11$.**
On a
$$n(n+3) = 11 \times (11+3) = 11 \times 14 = 154.$$

**Étape 2 — Diviser par $2$.**
$$\frac{n(n+3)}{2} = \frac{154}{2} = 77.$$

**Étape 3 — Vérifier la parité.**
Comme $11$ est impair, $11+3 = 14$ est pair : le produit $11 \times 14$ est bien pair, et le quotient $77$ est entier. On contrôle aussi $77 \times 2 = 154$.

> **Conclusion.** Pour $n = 11$, $\dfrac{n(n+3)}{2} = \boxed{77}$.`,
    r`**Étape 1 — Appliquer la définition.**
$a \mid a$ signifie qu'il existe un entier $k$ tel que $a = a \times k$.

**Étape 2 — Trouver $k$.**
Comme $a$ est non nul, on peut choisir $k = 1$, et l'égalité $a = a \times 1$ est vraie. Ainsi $a$ divise $a$ pour tout entier $a$ non nul.

**Étape 3 — Interpréter.**
C'est la propriété de réflexivité de la divisibilité. Elle reste vraie pour $a$ négatif, par exemple $-7 = (-7) \times 1$, donc $(-7) \mid (-7)$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier la situation A.**
Si $d \mid (a+b)$ et $d \mid a$, alors $d$ divise leur différence :
$$b = (a+b) - a,$$
donc $d \mid b$. La situation A permet bien de conclure.

**Étape 2 — Justifier B et D.**
- B : on a $b = (b-a) + a$. Comme $d \mid (b-a)$ et $d \mid a$, la somme est divisible par $d$, donc $d \mid b$.
- D : on a $b = (2a+b) - 2a$. Comme $d \mid a$, on a $d \mid 2a$ ; avec $d \mid (2a+b)$, on obtient $d \mid b$.

**Étape 3 — Réfuter C.**
Prenons $d = 4$, $a = 4$ et $b = 2$. On a $4 \mid 4$ et $4 \mid (4 \times 2) = 8$, mais $4 \nmid 2$. La situation C ne permet donc pas de conclure $d \mid b$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d \mid a$ et $d \mid (a+b)$ », la proposition B : « $d \mid a$ et $d \mid (b-a)$ » et la proposition D : « $d \mid (2a+b)$ et $d \mid a$ ».`,
    r`**Étape 1 — Factoriser l'expression.**
On a
$$n^2 - n = n(n - 1).$$

**Étape 2 — Tester les petites valeurs à partir de $n = 2$.**
- $n = 2$ : $2 \times 1 = 2$, et $12 \nmid 2$.
- $n = 3$ : $3 \times 2 = 6$, et $12 \nmid 6$.
- $n = 4$ : $4 \times 3 = 12 = 12 \times 1$, donc $12 \mid 12$.

**Étape 3 — Conclure.**
Le plus petit entier $n \ge 2$ qui convient est donc $4$. On vérifie que $12 \nmid 2$ et $12 \nmid 6$, qui sont strictement compris entre $0$ et $12$.

> **Conclusion.** Le plus petit entier $n \ge 2$ tel que $12 \mid (n^2 - n)$ est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Comme $a \mid b$ et $a \mid c$, il existe des entiers $k$ et $\ell$ tels que $b = ak$ et $c = a\ell$.
- $b + c = a(k+\ell)$, donc $a \mid (b+c)$ : A est vraie.
- $b - c = a(k-\ell)$, donc $a \mid (b-c)$ : B est vraie.
- $2b + 3c = a(2k+3\ell)$, donc $a \mid (2b+3c)$ : C est vraie.

**Étape 2 — Étudier D.**
On a $bc + 1 = a^2k\ell + 1 = a(ak\ell) + 1$. Le reste de la division par $a$ vaut $1$, non nul, donc $a$ ne divise pas $bc + 1$ en général.

**Étape 3 — Donner un contre-exemple.**
Prenons $a = 2$, $b = 4$, $c = 6$ : $2 \mid 4$ et $2 \mid 6$, mais $bc + 1 = 25$ est impair, donc $2 \nmid 25$. La divisibilité D n'est pas nécessairement vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $a \mid (bc+1)$ ».`,
    r`**Étape 1 — Caractériser $n+1$.**
Pour $1 \le n \le 100$, on a $2 \le n+1 \le 101$. Les conditions signifient que $n+1$ est un multiple de $5$ et un multiple de $7$.

**Étape 2 — Lister les multiples de $7$ et garder ceux qui sont divisibles par $5$.**
Les multiples de $7$ jusqu'à $101$ sont $7$, $14$, $21$, $28$, $35$, $42$, $49$, $56$, $63$, $70$, $77$, $84$, $91$, $98$. Ceux qui sont divisibles par $5$ se terminent par $0$ ou $5$ : il s'agit de $35$ et $70$.

**Étape 3 — Revenir à $n$ et compter.**
On obtient $n = 34$ et $n = 69$, tous deux dans $[1\,;\,100]$. Il y a donc $2$ valeurs de $n$.

> **Conclusion.** Il y a $\boxed{2}$ entiers $n$ compris entre $1$ et $100$ tels que $5 \mid (n+1)$ et $7 \mid (n+1)$.`,
    r`**Étape 1 — Appliquer la combinaison linéaire.**
On sait que $d \mid (n+1)$ et $d \mid (2n+3)$. Donc $d$ divise toute combinaison linéaire de ces deux entiers :
$$d \mid \bigl(2(n+1) - (2n+3)\bigr).$$

**Étape 2 — Calculer la combinaison.**
$$2(n+1) - (2n+3) = 2n + 2 - 2n - 3 = -1.$$
Ainsi $d \mid (-1)$, c'est-à-dire qu'il existe un entier $k$ tel que $-1 = dk$.

**Étape 3 — Conclure avec $d > 0$.**
Les seuls diviseurs de $-1$ sont $1$ et $-1$. Comme $d$ est strictement positif, on obtient $d = 1$. On vérifie que $1$ divise bien $2n+3$ et $n+1$ pour tout entier $n$.

> **Conclusion.** La valeur de $d$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A (antisymétrie).**
Si $a \mid b$ et $b \mid a$ avec $a$ et $b$ non nuls, alors $b = ak$ et $a = b\ell$, d'où $a = a k\ell$ et, comme $a \ne 0$, $k\ell = 1$. Donc $k = \ell = 1$ ou $k = \ell = -1$, ce qui donne $a = b$ ou $a = -b$. A est vraie.

**Étape 2 — Vérifier C et D.**
- C : si $a \mid b$, $b = ak$, donc $-b = a(-k)$ avec $-k \in \mathbb{Z}$ : $a \mid (-b)$. C est vraie.
- D : $b = ak$ et $c = a\ell$ donnent $b+c = a(k+\ell)$ et $b-c = a(k-\ell)$, donc $a$ divise les deux. D est vraie.

**Étape 3 — Réfuter B.**
Prenons $a = 2$, $b = 4$ et $c = 8$ : $2 \mid 4$ et $4 \mid 8$, mais $8 \nmid 2$. La transitivité donne $a \mid c$, pas $c \mid a$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \mid b$ et $b \mid a$, alors $a = b$ ou $a = -b$. », la proposition C : « Si $a \mid b$, alors $a \mid (-b)$. » et la proposition D : « Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$ et $a \mid (b-c)$. ».`,
  ],
  "2nde-arithmetique-p1-s2": [
    r`**Étape 1 — Calculer le produit.**
On a $2 \times 3 = 6$, donc $6 \mid (2 \times 3)$ est vrai : cela ne nous apprend rien sur la divisibilité de $2$ ou de $3$ prise séparément.

**Étape 2 — Tester $6 \mid 2$ et $6 \mid 3$.**
Les multiples de $6$ sont $0$, $6$, $12$, etc. Aucun d'eux n'est égal à $2$ ni à $3$. Donc $6 \nmid 2$ et $6 \nmid 3$ : la proposition C est vraie, A et B sont fausses.

**Étape 3 — Éliminer D.**
La proposition D affirme $6 \mid (2+3)$, c'est-à-dire $6 \mid 5$, ce qui est faux car $5 = 6 \times 0 + 5$. Une divisibilité d'un produit ne permet pas de conclure à la divisibilité d'une somme.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ne divise ni $2$ ni $3$ ».`,
    r`**Étape 1 — Énoncer ce qu'il faudrait prouver.**
L'affirmation « si $a \mid bc$, alors $a \mid b$ ou $a \mid c$ » serait vraie si, pour tous entiers $a$, $b$, $c$, la divisibilité de $bc$ par $a$ forçait celle de l'un des facteurs. Il suffit d'un contre-exemple pour la réfuter.

**Étape 2 — Construire un contre-exemple.**
Prenons $a = 6$, $b = 2$ et $c = 3$. Alors $bc = 6$, donc $a \mid bc$ puisque $6 = 6 \times 1$. En revanche, $6$ ne divise ni $2$ ni $3$ : les multiples de $6$ sont $0$, $6$, $12$, et aucun n'est égal à $2$ ou $3$.

**Étape 3 — Conclure.**
On a bien $a \mid bc$ sans avoir $a \mid b$ ni $a \mid c$. L'implication est donc fausse en général.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les deux hypothèses.**
On a $12 = 4 \times 3$ et $12 = 6 \times 2$, donc $4 \mid 12$ et $6 \mid 12$.

**Étape 2 — Tester $24 \mid 12$.**
Si $24 \mid 12$, il existerait un entier $k$ tel que $12 = 24k$. Or pour $k = 0$ on obtient $0$ et pour $k = 1$ on obtient $24$ : aucun entier $k$ ne donne $12$. Donc $24 \nmid 12$.

**Étape 3 — Éliminer les autres propositions.**
A est faux puisque la conclusion $24 \mid 12$ est fausse. C est faux : le produit de deux diviseurs d'un nombre n'est pas nécessairement un diviseur de ce nombre. D est faux car $4 \times 6 = 24$, l'affirmation avancée est arithmétiquement fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Non, car $12$ n'est pas un multiple de $24$. ».`,
    r`**Étape 1 — Lister les multiples de $4$ et de $6$.**
Les multiples strictement positifs de $4$ sont $4$, $8$, $12$, $16$, \ldots. Ceux de $6$ sont $6$, $12$, $18$, \ldots.

**Étape 2 — Repérer le plus petit commun.**
Le premier nombre qui apparaît dans les deux listes est $12$. On a en effet
$$12 = 4 \times 3 \qquad\text{et}\qquad 12 = 6 \times 2.$$

**Étape 3 — Vérifier qu'aucun plus petit ne convient.**
Les entiers strictement positifs inférieurs à $12$ sont $1$, $2$, \ldots, $11$. Aucun n'est divisible à la fois par $4$ et par $6$ : les multiples de $6$ plus petits que $12$ sont $6$, et $4 \nmid 6$.

> **Conclusion.** Le plus petit entier strictement positif divisible à la fois par $4$ et par $6$ est $\boxed{12}$.`,
    r`**Étape 1 — Tester A.**
$3 \times 3 = 9$, et $9 = 9 \times 1$, donc $9 \mid (3 \times 3)$ : A est vraie.

**Étape 2 — Tester B et C.**
- B : $9 \mid 3$ est faux, car $3 < 9$ et $3 \ne 0$.
- C : $4 \times 9 = 36$ et $36 = 6 \times 6$, donc $6 \mid 36$ : C est vraie.

**Étape 3 — Tester D.**
$4 \times 6 = 24$ et $24 = 8 \times 3$, donc $8 \mid 24$ : D est vraie. Il n'est pas nécessaire que $8$ divise l'un des facteurs $4$ ou $6$ pour diviser leur produit.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $9 \mid (3 \times 3)$ », la proposition C : « $6 \mid (4 \times 9)$ » et la proposition D : « $8 \mid (4 \times 6)$ ».`,
    r`**Étape 1 — Caractériser les entiers divisibles par $4$ et par $6$.**
Un entier $c$ tel que $4 \mid c$ et $6 \mid c$ doit être un multiple de $4$ et de $6$. Les multiples de $4$ jusqu'à $20$ sont $4$, $8$, $12$, $16$, $20$.

**Étape 2 — Garder ceux qui sont aussi multiples de $6$.**
Parmi ces nombres, on teste la divisibilité par $6$ :
- $4$, $8$, $16$, $20$ ne sont pas divisibles par $6$ ;
- $12 = 6 \times 2$, donc $12$ convient.

**Étape 3 — Compter et vérifier.**
Il n'y a que $c = 12$, soit $1$ entier. On vérifie que $4 \mid 12$ et $6 \mid 12$. L'entier suivant divisible par $4$ et $6$ serait $24 > 20$.

> **Conclusion.** Il y a $\boxed{1}$ entier $c$ tel que $1 \le c \le 20$, $4 \mid c$ et $6 \mid c$.`,
    r`**Étape 1 — Réfuter B par un contre-exemple.**
Prenons $a = 6$, $b = 2$ et $c = 3$. Alors $bc = 6$, donc $6 \mid bc$, mais $6 \nmid 2$ et $6 \nmid 3$. L'affirmation B est donc fausse.

**Étape 2 — Vérifier A, C et D.**
- A : si $a \mid b$, alors $b = ak$, donc $bc = a(kc)$ et $a \mid bc$. Vraie.
- C : c'est la transitivité : si $a \mid b$ et $b \mid c$, alors $a \mid c$. Vraie.
- D : si $a \mid b$ et $a \mid c$, alors $a$ divise la combinaison linéaire $b + c$ (prendre $u = v = 1$). Vraie.

**Étape 3 — Conclure.**
La seule affirmation fausse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$. ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $60$ par $24$.**
On calcule les multiples de $24$ : $24 \times 2 = 48$ et $24 \times 3 = 72 > 60$. On a donc
$$60 = 24 \times 2 + 12.$$

**Étape 2 — Lire le reste.**
Le reste $12$ vérifie bien $0 \le 12 < 24$. C'est le reste de la division euclidienne de $60$ par $24$.

**Étape 3 — Interpréter.**
Comme le reste $12$ est non nul, $24$ ne divise pas $60$, ce qui illustre le second piège : $4$ et $6$ divisent $60$, mais leur produit $24$ ne divise pas $60$. On vérifie $4 \mid 60$ ($60 = 4 \times 15$) et $6 \mid 60$ ($60 = 6 \times 10$).

> **Conclusion.** Le reste de la division euclidienne de $60$ par $24$ est $\boxed{12}$.`,
    r`**Étape 1 — Réfuter A et B.**
- A est fausse : avec $a = 6$, $b = 2$, $c = 3$, on a $6 \mid (2 \times 3)$ mais $6 \nmid 2$ et $6 \nmid 3$.
- B est fausse : avec $a = 4$, $b = 6$ et $c = 12$, on a $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$.

**Étape 2 — Vérifier C.**
C'est la transitivité de la divisibilité : si $a \mid b$ et $b \mid c$, alors $a \mid c$. On l'écrit $b = ak$ et $c = b\ell$, d'où $c = a(k\ell)$. C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : avec $a = 2$ et $b = 4$, on a $2 \mid 4$ mais $4 \nmid 2$. La divisibilité n'est pas symétrique.

> **Conclusion.** La bonne réponse est la proposition C : « Si $a \mid b$ et $b \mid c$, alors $a \mid c$. ».`,
    r`**Étape 1 — Prouver A et B.**
- A : prenons $a = 6$, $b = 2$, $c = 3$. Alors $bc = 6$, donc $6 \mid bc$, tandis que $6 \nmid 2$ et $6 \nmid 3$. A est vraie.
- B : prenons $a = 4$, $b = 6$, $c = 12$. Alors $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$. B est vraie.

**Étape 2 — Réfuter C.**
Le même exemple $a = 6$, $b = 2$, $c = 3$ montre que $a \mid bc$ n'entraîne pas $a \mid b$ ou $a \mid c$. C est fausse.

**Étape 3 — Prouver D.**
Si $a \mid b$, il existe $k \in \mathbb{Z}$ tel que $b = ak$. Alors, pour tout entier $c$,
$$bc = (ak)c = a(kc),$$
avec $kc \in \mathbb{Z}$, donc $a \mid bc$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe des entiers $a$, $b$, $c$ tels que $a \mid bc$ sans que $a \mid b$ ni $a \mid c$. », la proposition B : « Il existe des entiers $a$, $b$, $c$ tels que $a \mid c$ et $b \mid c$ sans que $ab \mid c$. » et la proposition D : « Si $a \mid b$, alors $a \mid bc$ pour tout entier $c$. ».`,
    r`**Étape 1 — Condition pour que $6$ divise $bc$.**
On a $6 = 2 \times 3$. Pour que $6 \mid bc$, il faut que $bc$ soit divisible par $3$ et par $2$. Or, dans $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$, le seul multiple de $3$ est $3$ : l'un des facteurs $b$ ou $c$ doit donc être égal à $3$.

**Étape 2 — Le second facteur doit être pair.**
Si $b = 3$, alors $bc = 3c$ est divisible par $6$ si et seulement si $c$ est pair. Les entiers pairs de $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ sont $2$ et $4$. On obtient les couples $(3\,;\,2)$ et $(3\,;\,4)$.

**Étape 3 — Symétrie et total.**
Si $c = 3$, de même $b \in \{2\,;\,4\}$, d'où les couples $(2\,;\,3)$ et $(4\,;\,3)$. En tout, il y a $2 + 2 = 4$ couples. On vérifie : $3 \times 2 = 6$, $3 \times 4 = 12$, $2 \times 3 = 6$, $4 \times 3 = 12$, tous divisibles par $6$.

> **Conclusion.** Il y a $\boxed{4}$ couples $(b\,;\,c)$ d'entiers de $\{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ tels que $6 \mid bc$.`,
    r`**Étape 1 — Tester le premier triplet.**
Pour A, $b = 4$ et $c = 5$, donc $bc = 20$. Or $6 \nmid 20$ (car $20 = 6 \times 3 + 2$). L'hypothèse $a \mid bc$ n'est pas vérifiée : ce triplet n'est pas un contre-exemple.

**Étape 2 — Tester le deuxième triplet.**
Pour B, $b = 4$ et $c = 9$, donc $bc = 36$. On a $36 = 6 \times 6$, donc $6 \mid 36$. En revanche, $6 \nmid 4$ et $6 \nmid 9$. Les deux conclusions de l'implication sont donc fausses alors que son hypothèse est vraie : c'est un contre-exemple valable.

**Étape 3 — Éliminer C et D.**
Pour C, $bc = 36$ est divisible par $6$, mais $6 \mid 12$ : la conclusion « $a \mid b$ ou $a \mid c$ » est vraie. Pour D, $bc = 14$, et $6 \nmid 14$. Seul B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(a\,;\,b\,;\,c) = (6\,;\,4\,;\,9)$ ».`,
    r`**Étape 1 — Simplifier la condition.**
On cherche les entiers $b$ tels que $6 \mid 4b$. Comme $4b$ est toujours pair, il reste à imposer que $3$ divise $4b$.

**Étape 2 — Étudier $b$ modulo $3$.**
- Si $b = 3k$, alors $4b = 4 \times 3k = 12k = 6 \times (2k)$, donc $6 \mid 4b$.
- Si $b = 3k+1$, alors $4b = 12k+4 = 6(2k) + (2k+4)$ n'est pas concluant directement ; testons les restes : $4b \equiv 4 \equiv 1 \pmod 3$, donc $3 \nmid 4b$.
- Si $b = 3k+2$, alors $4b \equiv 8 \equiv 2 \pmod 3$, donc $3 \nmid 4b$.

**Étape 3 — Compter les multiples de $3$.**
Les entiers $b$ de $\{1\,;\,\ldots\,;\,30\}$ divisibles par $3$ sont $3$, $6$, \ldots, $30$, soit $30 / 3 = 10$ valeurs. On vérifie par exemple $b = 1$ : $4b = 4$, non divisible par $6$ ; $b = 3$ : $4b = 12$, divisible par $6$.

> **Conclusion.** Il y a $\boxed{10}$ entiers $b$ de $\{1\,;\,2\,;\,\ldots\,;\,30\}$ tels que $6 \mid 4b$.`,
    r`**Étape 1 — Vérifier le premier triplet.**
Pour A, $a = 6$, $b = 9$ et $c = 18$. On a $18 = 6 \times 3$ et $18 = 9 \times 2$, donc $a \mid c$ et $b \mid c$. En revanche, $ab = 6 \times 9 = 54$, et $54 \nmid 18$ : en effet $18 < 54$ et $18 \ne 0$. C'est un contre-exemple valable.

**Étape 2 — Tester le deuxième triplet.**
Pour B, $a = 4$, $b = 6$ et $c = 24$. On a $4 \mid 24$ et $6 \mid 24$, et $ab = 24$ divise bien $24$. La conclusion est vraie : B n'est pas un contre-exemple.

**Étape 3 — Éliminer C et D.**
Pour C, $c = 16$ : $4 \mid 16$, mais $6 \nmid 16$ ($16 = 6 \times 2 + 4$). L'hypothèse est fausse. Pour D, $c = 30$ : $6 \mid 30$, mais $4 \nmid 30$ ($30 = 4 \times 7 + 2$). Seul A est un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition A : « $(a\,;\,b\,;\,c) = (6\,;\,9\,;\,18)$ ».`,
    r`**Étape 1 — Vérifier A et C.**
- A : si $a \mid b$, alors $b = ak$, d'où $bc = a(kc)$ et $a \mid bc$, pour tout entier $c$. A est vraie.
- C : $2 \times 3 = 6$, donc $6 \mid 6$ ; en revanche $6 \nmid 2$ et $6 \nmid 3$. C est vraie.

**Étape 2 — Vérifier D.**
On a $60 = 4 \times 15$, donc $4 \mid 60$, et $60 = 6 \times 10$, donc $6 \mid 60$. Or $60 = 24 \times 2 + 12$ : le reste est $12 \ne 0$, donc $24 \nmid 60$. D est vraie.

**Étape 3 — Réfuter B.**
B est l'implication piège : elle est fausse, comme le montre l'exemple de C ($6 \mid (2 \times 3)$ mais $6$ ne divise ni $2$ ni $3$). La bonne réponse regroupe donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \mid b$, alors $a \mid bc$. », la proposition C : « $6 \mid (2 \times 3)$, mais $6$ ne divise ni $2$ ni $3$. » et la proposition D : « $4 \mid 60$ et $6 \mid 60$, mais $24 \nmid 60$. ».`,
    r`**Étape 1 — Écarter les multiples de $8$.**
On cherche $b$ et $c$ dans $\{1\,;\,2\,;\,\ldots\,;\,10\}$ tels que $8 \mid bc$, mais $8 \nmid b$ et $8 \nmid c$. Le seul multiple de $8$ dans cet ensemble est $8$ : $b$ et $c$ ne peuvent donc pas être égaux à $8$.

**Étape 2 — Analyser les facteurs $2$.**
Pour que $8 = 2^3$ divise $bc$, il faut que le produit contienne au moins trois facteurs $2$. Parmi les entiers de $1$ à $10$ autres que $8$, seul $4$ apporte deux facteurs $2$ ; $2$, $6$ et $10$ en apportent un, les autres aucun. Si ni $b$ ni $c$ n'est égal à $4$, le produit contient au plus deux facteurs $2$ et n'est pas divisible par $8$. L'un des deux nombres doit donc être $4$.

**Étape 3 — Compter les couples.**
Si $b = 4$, alors $4c$ est divisible par $8$ exactement lorsque $c$ est pair : $c \in \{2\,;\,4\,;\,6\,;\,10\}$, soit $4$ couples. Si $c = 4$ et $b \ne 4$, alors $b \in \{2\,;\,6\,;\,10\}$, soit $3$ couples de plus. Au total, $4 + 3 = 7$ couples.

> **Conclusion.** Il y a $\boxed{7}$ couples $(b\,;\,c)$ d'entiers de $\{1\,;\,2\,;\,\ldots\,;\,10\}$ tels que $8 \mid bc$ sans que $8 \mid b$ ni $8 \mid c$.`,
    r`**Étape 1 — Vérifier la proposition C.**
Avec $a = 12$, $b = 15$ et $c = 20$, on a
$$bc = 15 \times 20 = 300 = 12 \times 25,$$
donc $12 \mid bc$. En revanche, $12 \nmid 15$ (car $15 = 12 \times 1 + 3$) et $12 \nmid 20$ (car $20 = 12 \times 1 + 8$). La proposition C est vraie.

**Étape 2 — Réfuter A et B.**
A est l'implication piège : le cas $a = 12$, $b = 15$, $c = 20$ la contredit déjà, puisque $12 \mid 300$ sans que $12$ divise $15$ ou $20$. B est fausse aussi : avec $a = 4$, $b = 6$ et $c = 12$, on a $4 \mid 12$ et $6 \mid 12$ mais $24 \nmid 12$.

**Étape 3 — Réfuter D.**
On a $12 \nmid 20$, donc la conclusion « $a \mid c$ et $b \mid c$ » est fausse pour ces valeurs : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Pour $a = 12$, $b = 15$ et $c = 20$, on a $a \mid bc$ sans que $a \mid b$ ni $a \mid c$. ».`,
    r`**Étape 1 — Caractériser les multiples de $4$ et $6$.**
Un entier divisible par $4$ et par $6$ est divisible par $4$ et par $3$ (car $6 \mid c$ entraîne $3 \mid c$). Comme $4 \equiv 1 \pmod 3$, la condition $3 \mid 4k$ impose $3 \mid k$ quand on écrit $c = 4k$. Ainsi $c$ est un multiple de $12$.

**Étape 2 — Chercher au-delà de $100$.**
On a $12 \times 8 = 96 < 100$ et $12 \times 9 = 108 > 100$. Le premier multiple de $12$ strictement supérieur à $100$ est donc $108$.

**Étape 3 — Vérifier la condition « pas par $24$ ».**
On a $108 = 4 \times 27 = 6 \times 18$, donc $4 \mid 108$ et $6 \mid 108$. Ensuite $108 = 24 \times 4 + 12$ : le reste est $12 \ne 0$, donc $24 \nmid 108$. Le nombre $108$ convient.

> **Conclusion.** Le plus petit entier strictement supérieur à $100$ divisible par $4$ et par $6$, mais pas par $24$, est $\boxed{108}$.`,
    r`**Étape 1 — Réfuter A et B.**
- A est fausse : avec $a = 4$, $b = 6$ et $c = 12$, on a $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$.
- B est fausse : avec $a = 6$, $b = 2$ et $c = 3$, on a $6 \mid (2 \times 3)$ mais $6 \nmid 2$ et $6 \nmid 3$.

**Étape 2 — Vérifier C.**
Si $a \mid b$ et $b \mid c$, écrivons $b = ak$ et $c = b\ell$. Alors $c = a(k\ell)$, donc $a \mid c$. C'est la transitivité : C est vraie.

**Étape 3 — Réfuter D.**
Prenons $a = 2$, $b = 1$ et $c = 2$. Alors $ab = 2$ divise $c = 2$, mais $a^2 = 4$ ne divise pas $2$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « Si $a \mid b$ et $b \mid c$, alors $a \mid c$. ».`,
    r`**Étape 1 — Tester chaque entier.**
- $c = 12$ : $4 \mid 12$ ($12 = 4 \times 3$), $6 \mid 12$ ($12 = 6 \times 2$), et $24 \nmid 12$. Il convient.
- $c = 24$ : $4 \mid 24$ et $6 \mid 24$, mais $24 \mid 24$. Il ne convient pas.
- $c = 36$ : $4 \mid 36$ ($36 = 4 \times 9$), $6 \mid 36$ ($36 = 6 \times 6$), et $36 = 24 \times 1 + 12$, donc $24 \nmid 36$. Il convient.
- $c = 48$ : $4 \mid 48$ et $6 \mid 48$, mais $48 = 24 \times 2$, donc $24 \mid 48$. Il ne convient pas.

**Étape 2 — Conclure.**
Les entiers qui vérifient les deux divisibilités sans être multiples de $24$ sont $12$ et $36$. Ce sont les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $12$ » et la proposition C : « $36$ ».`,
  ],
  "2nde-arithmetique-p2-s0": [
    r`**Étape 1 — Calculer le quotient entier de $187$ par $13$.**
On a $13 \times 14 = 182$ et $13 \times 15 = 195$. Donc $q = 14$ et $r = 187 - 182 = 5$.

**Étape 2 — Vérifier la condition sur le reste.**
On a bien $0 \le 5 < 13$. L'écriture de la division euclidienne est donc $187 = 13 \times 14 + 5$.

**Étape 3 — Éliminer les autres écritures.**
- B et D ont un reste négatif ($-8$ et $-21$), ce qui est interdit.
- C a pour reste $18$, or $18 \ge 13$ : ce n'est pas un reste euclidien. On peut d'ailleurs le « ramener » en écrivant $187 = 13 \times 14 + 5$.

> **Conclusion.** La bonne réponse est la proposition A : « $187 = 13 \times 14 + 5$ ».`,
    r`**Étape 1 — Encadrer $257$ par des multiples de $9$.**
On a $9 \times 28 = 252$ et $9 \times 29 = 261$. Comme $252 \le 257 < 261$, le quotient entier est $28$.

**Étape 2 — Calculer le reste.**
$r = 257 - 252 = 5$. On vérifie $0 \le 5 < 9$.

**Étape 3 — Écrire l'égalité de la division.**
$$257 = 9 \times 28 + 5.$$
Le quotient est bien le nombre $28$, et non le reste $5$.

> **Conclusion.** Le quotient vaut $\boxed{28}$.`,
    r`**Étape 1 — Chercher le plus grand multiple de $7$ inférieur ou égal à $1000$.**
On a $7 \times 142 = 994$ et $7 \times 143 = 1001 > 1000$. Donc $q = 142$.

**Étape 2 — Calculer le reste.**
$$r = 1000 - 7 \times 142 = 1000 - 994 = 6.$$
On a bien $0 \le 6 < 7$.

**Étape 3 — Vérifier l'égalité.**
$7 \times 142 + 6 = 994 + 6 = 1000$ : l'écriture $1000 = 7 \times 142 + 6$ est correcte.

> **Conclusion.** Le reste vaut $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la condition sur le reste.**
Dans la division euclidienne de $a$ par $b$, le reste $r$ vérifie $0 \le r < b$, où l'inégalité de droite est stricte.

**Étape 2 — Conclure.**
Le reste ne peut donc jamais être égal au diviseur $b$. Si l'on avait $r = b$, c'est que le quotient était trop petit de $1$ et qu'il fallait encore retrancher un multiple de $b$.

**Étape 3 — Exemple.**
Pour $a = 23$ et $b = 5$, on ne doit pas écrire $23 = 5 \times 3 + 8$ car $8 \ge 5$ ; l'écriture correcte est $23 = 5 \times 4 + 3$, avec un reste $3 < 5$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Le théorème de la division euclidienne énonce l'existence et l'unicité du couple $(q\,;\,r)$ avec $0 \le r < b$ : A est vraie et C est vraie. Si $a$ est négatif, le quotient $q$ peut être négatif : par exemple $-143 = 7 \times (-21) + 4$ avec $q = -21$. B est vraie.

**Étape 2 — Éliminer D.**
La condition $0 \le r < b$ impose $r \ge 0$ : le reste n'est jamais négatif. Par exemple $-143 = 7 \times (-20) - 3$ n'est pas une division euclidienne. D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le reste $r$ de la division euclidienne de $a$ par $b$ vérifie $0 \le r < b$. », la proposition B : « Si $a$ est négatif, le quotient $q$ peut être négatif. » et la proposition C : « Le couple $(q\,;\,r)$ est unique. ».`,
    r`**Étape 1 — Chercher le quotient.**
On cherche $q$ entier tel que $7q \le -100 < 7(q+1)$. Comme $7 \times (-15) = -105$ et $7 \times (-14) = -98$, on a $-105 \le -100 < -98$, donc $q = -15$.

**Étape 2 — Calculer le reste.**
$$r = -100 - 7 \times (-15) = -100 + 105 = 5.$$
On a bien $0 \le 5 < 7$. Ainsi $-100 = 7 \times (-15) + 5$, ce qui donne le couple $(-15\,;\,5)$.

**Étape 3 — Éliminer les autres couples.**
- A donne $7 \times (-14) - 2 = -100$, mais le reste $-2$ est négatif : interdit.
- C a un reste $-5$ négatif : interdit.
- D donne $7 \times (-14) + 2 = -98 + 2 = -96 \neq -100$ : l'égalité n'est même pas vérifiée. En effet, avec $q = -14$ et $0 \le r < 7$, on obtient $-98 \le 7q + r < -91$, intervalle qui ne contient pas $-100$.

> **Conclusion.** La bonne réponse est la proposition B : « $(-15\,;\,5)$ ».`,
    r`**Étape 1 — Diviser $2024$ par $17$.**
On a $17 \times 119 = 2023$, donc $2024 = 17 \times 119 + 1$, avec pour reste $1$.

**Étape 2 — Passer à l'opposé.**
En multipliant par $-1$, $-2024 = 17 \times (-119) - 1$. Le reste $-1$ n'est pas autorisé ; on ajoute et retranche $17$ :
$$-2024 = 17 \times (-120) + 16.$$

**Étape 3 — Vérifier.**
$17 \times (-120) + 16 = -2040 + 16 = -2024$ et $0 \le 16 < 17$. Le reste est donc $16$.

> **Conclusion.** Le reste vaut $\boxed{16}$.`,
    r`**Étape 1 — Vérifier l'égalité numérique.**
On calcule $3 \times (-3) + 2 = -9 + 2 = -7$. L'égalité $-7 = 3 \times (-3) + 2$ est donc exacte.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste annoncé est $r = 2$ et le diviseur est $b = 3$. On a bien $0 \le 2 < 3$.

**Étape 3 — Reconnaître l'unicité.**
Le théorème de la division euclidienne assure qu'il existe un unique couple $(q\,;\,r)$ vérifiant l'égalité et l'encadrement. Comme $(-3\,;\,2)$ convient, c'est le couple de la division euclidienne de $-7$ par $3$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser A.**
Si $0 \le a < b$, écrivons $a = b \times 0 + a$. Le reste $a$ vérifie bien $0 \le a < b$ : par unicité, le quotient est $0$ et le reste est $a$. A est vraie.

**Étape 2 — Analyser B.**
Si le reste est $0$, l'égalité de la division euclidienne devient $a = bq$, avec $q$ entier : $b$ divise donc $a$. B est vraie.

**Étape 3 — Éliminer C et D.**
Pour $a = -7$ et $b = 3$, on a $-7 = 3 \times (-3) + 2$ avec $0 \le 2 < 3$, donc $q = -3$ et $r = 2$. Le couple proposé $q = -2$, $r = -1$ est faux (et son reste est négatif) : C est fausse. Le quotient d'un entier négatif peut être négatif, comme ici $q = -3$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 \le a < b$, alors le quotient de la division euclidienne de $a$ par $b$ est $0$ et le reste est $a$. » et la proposition B : « Si le reste est $0$, alors $b$ divise $a$. ».`,
    r`**Étape 1 — Écrire l'égalité de la division.**
Si le quotient est $7$ et le reste $5$ dans la division par $13$, alors
$$a = 13 \times 7 + 5.$$

**Étape 2 — Calculer.**
$13 \times 7 = 91$, donc $a = 91 + 5 = 96$.

**Étape 3 — Vérifier que le reste est valide.**
On a $0 \le 5 < 13$ : le couple quotient-reste est bien cohérent. Par ailleurs $13 \times 7 = 91 \le 96 < 98 = 13 \times 8$, ce qui confirme le quotient $7$.

> **Conclusion.** $a = \boxed{96}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Dire que le reste de la division de $n$ par $7$ est $5$ signifie qu'il existe un entier $k$ tel que
$$n = 7k + 5.$$

**Étape 2 — Écrire $n + 10$.**
$$n + 10 = 7k + 15 = 7k + 7 \times 2 + 1 = 7(k + 2) + 1.$$

**Étape 3 — Lire le reste et éliminer les distracteurs.**
Comme $0 \le 1 < 7$, le reste est $1$. Les réponses $3$ et $6$ ne correspondent à aucun calcul correct, et $8$ n'est pas un reste possible modulo $7$ car $8 \ge 7$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Écrire $n$.**
Le reste de la division de $n$ par $11$ est $7$, donc il existe un entier $k$ tel que $n = 11k + 7$.

**Étape 2 — Multiplier par $3$.**
$$3n = 3(11k + 7) = 33k + 21 = 11 \times 3k + 11 + 10 = 11(3k + 1) + 10.$$

**Étape 3 — Conclure et vérifier.**
Comme $0 \le 10 < 11$, le reste de la division euclidienne de $3n$ par $11$ est $10$. Contrôle sur un exemple : pour $n = 7$, on a $3n = 21 = 11 \times 1 + 10$ ; pour $n = 18$, $3n = 54 = 11 \times 4 + 10$.

> **Conclusion.** Le reste vaut $\boxed{10}$.`,
    r`**Étape 1 — Écrire $a$.**
Le reste de la division de $a$ par $8$ est $5$, donc $a = 8k + 5$ pour un certain entier $k$.

**Étape 2 — Écrire $-a$ et rendre le reste positif.**
$$-a = -8k - 5 = 8(-k) - 5 = 8(-k - 1) + 8 - 5 = 8(-k - 1) + 3.$$

**Étape 3 — Vérifier.**
On a $0 \le 3 < 8$ : le reste de la division euclidienne de $-a$ par $8$ est donc $3$. Contrôle sur un exemple : pour $a = 5$, $-a = -5 = 8 \times (-1) + 3$.

> **Conclusion.** Le reste vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire $a$.**
Le reste de la division euclidienne de $a$ par $6$ est $4$, donc il existe un entier $k$ tel que $a = 6k + 4$.

**Étape 2 — Factoriser par $2$.**
$$a = 6k + 4 = 2(3k + 2).$$
Le nombre $3k + 2$ est entier, donc $a$ est pair : il est divisible par $2$.

**Étape 3 — Vérifier sur des exemples.**
Pour $k = 0$, $a = 4$ est pair ; pour $k = 1$, $a = 10$ est pair ; pour $k = 2$, $a = 16$ est pair. En effet, $a = 2(3k+2)$ ne dépend pas de la parité de $k$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire $a$ en fonction de son reste modulo $5$.**
Le reste de la division euclidienne de $a$ par $5$ est $3$, donc il existe un entier $k$ tel que
$$a = 5k + 3.$$

**Étape 2 — Tester A, B et C.**
- $a + 2 = 5k + 5 = 5(k + 1)$ est divisible par $5$ : A est vraie.
- $2a = 10k + 6 = 5(2k + 1) + 1$ avec $0 \le 1 < 5$ : B est vraie.
- $a^2 = (5k + 3)^2 = 25k^2 + 30k + 9 = 5(5k^2 + 6k + 1) + 4$ avec $0 \le 4 < 5$ : C est vraie.

**Étape 3 — Éliminer D.**
$a + 3 = 5k + 6 = 5(k + 1) + 1$ a pour reste $1$ dans la division par $5$, il n'est donc pas divisible par $5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a + 2$ est divisible par $5$. », la proposition B : « $2a$ a pour reste $1$ dans la division euclidienne par $5$. » et la proposition C : « $a^2$ a pour reste $4$ dans la division euclidienne par $5$. ».`,
    r`**Étape 1 — Traduire les deux conditions.**
Chercher $n$ dont les restes par $7$ et par $9$ valent respectivement $3$ et $5$ revient à chercher un entier $n$ tel que
$$n = 7k + 3 \quad \text{et} \quad n = 9\ell + 5$$
pour certains entiers $k$ et $\ell$.

**Étape 2 — Tester les nombres de la forme $7k + 3$ dans l'ordre croissant.**
Pour $k = 0, 1, 2, \ldots$, les valeurs sont $3, 10, 17, 24, 31, 38, 45, 52, 59, \ldots$. On calcule leurs restes modulo $9$ : $3$, $1$, $8$, $6$, $4$, $2$, $0$, $7$, puis $5$.

**Étape 3 — Conclure et vérifier.**
Le premier entier donnant le reste $5$ est $n = 59$. En effet, $59 = 7 \times 8 + 3$ et $59 = 9 \times 6 + 5$, avec $0 \le 3 < 7$ et $0 \le 5 < 9$. Aucun entier plus petit ne convient d'après l'énumération.

> **Conclusion.** Le plus petit entier cherché est $\boxed{59}$.`,
    r`**Étape 1 — Isoler le terme qui gêne.**
On a $a = 17 \times 25 + 23$. Le nombre $23$ n'est pas un reste acceptable pour le diviseur $17$, car $23 \ge 17$.

**Étape 2 — Ramener $23$ dans l'intervalle $[0\,;\,17[$.**
On effectue la division euclidienne de $23$ par $17$ : $23 = 17 \times 1 + 6$. Ainsi
$$a = 17 \times 25 + 17 \times 1 + 6 = 17 \times 26 + 6.$$

**Étape 3 — Lire le reste et éliminer les distracteurs.**
Comme $0 \le 6 < 17$, le reste est $6$. La proposition A ($23$) est le reste non réduit ; $5$ et $7$ ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Diviser $1000$ par $13$.**
On a $13 \times 76 = 988$ et $13 \times 77 = 1001$. Donc $1000 = 13 \times 77 - 1$.

**Étape 2 — Passer à l'opposé et corriger le reste.**
En multipliant par $-1$ : $-1000 = 13 \times (-77) + 1$. Le reste $1$ vérifie bien $0 \le 1 < 13$.

**Étape 3 — Vérifier et conclure.**
$13 \times (-77) + 1 = -1001 + 1 = -1000$. Le quotient de la division euclidienne de $-1000$ par $13$ est donc $-77$.

> **Conclusion.** Le quotient vaut $\boxed{-77}$.`,
    r`**Étape 1 — Se reporter au théorème.**
Le théorème de la division euclidienne affirme que, pour tout entier $a$ et tout entier $b \ge 1$, il existe **un unique** couple d'entiers $(q\,;\,r)$ tel que $a = bq + r$ et $0 \le r < b$.

**Étape 2 — Éliminer les autres propositions.**
Dire qu'il existe « aucun couple » ou « une infinité de couples » contredit le théorème. S'il y avait « exactement deux couples », l'unicité serait mise en défaut : c'est précisément la condition $0 \le r < b$ qui garantit qu'il n'y en a qu'un.

**Étape 3 — Conclure.**
Le nombre de couples est exactement $1$.

> **Conclusion.** La bonne réponse est la proposition D : « exactement un couple ».`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, le reste de la division par $4$ est un entier compris entre $0$ et $3$ : il appartient bien à $\{0\,;\,1\,;\,2\,;\,3\}$. A est vraie. Si $n = 12k + 7$, alors $n = 3(4k + 2) + 1$ avec $0 \le 1 < 3$ : le reste modulo $3$ est $1$. B est vraie.

**Étape 2 — Vérifier C.**
Si $n = 6k + 4$, alors $n = 3(2k + 1) + 1$ avec $0 \le 1 < 3$ : le reste modulo $3$ est $1$. C est vraie.

**Étape 3 — Éliminer D.**
La réciproque est fausse. Prenons $n = 4$ : $4 = 3 \times 1 + 1$ a pour reste $1$ modulo $3$, mais $4 = 6 \times 0 + 4$ a pour reste $4$ modulo $6$, et non $1$. D est fausse. Un autre contre-exemple est $n = 10$ : $10 = 3 \times 3 + 1$ a pour reste $1$ modulo $3$, mais $10 = 6 \times 1 + 4$ a pour reste $4$ modulo $6$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le reste de la division euclidienne de $n$ par $4$ appartient à $\{0\,;\,1\,;\,2\,;\,3\}$. », la proposition B : « Si le reste de la division euclidienne de $n$ par $12$ est $7$, alors le reste de la division euclidienne de $n$ par $3$ est $1$. » et la proposition C : « Si le reste de la division euclidienne de $n$ par $6$ est $4$, alors le reste de la division euclidienne de $n$ par $3$ est $1$. ».`,
  ],
  "2nde-arithmetique-p2-s1": [
    r`**Étape 1 — Utiliser le reste de la division par $2$.**
Un entier impair n'est pas divisible par $2$. Sa division euclidienne par $2$ a donc pour reste $1$ : il existe un entier $k$ tel que l'entier s'écrive $2k+1$.

**Étape 2 — Éliminer les autres propositions.**
- A : $2k$ est pair, ce n'est jamais un impair.
- C : $2k+2 = 2(k+1)$ est pair.
- D : $3k+1$ n'est pas toujours impair ; par exemple pour $k = 1$, $3 \times 1 + 1 = 4$ est pair. Cette forme ne caractérise pas les impairs.

**Étape 3 — Vérifier.**
Avec $k = 0$, $2k+1 = 1$ est impair ; avec $k = 7$, $2 \times 7 + 1 = 15$ est impair. La forme $2k+1$ convient bien.

> **Conclusion.** La bonne réponse est la proposition B : « $2k+1$ ».`,
    r`**Étape 1 — Rappeler la condition sur le reste.**
Dans la division euclidienne de $n$ par $3$, le reste $r$ est un entier vérifiant $0 \le r < 3$.

**Étape 2 — Lister les valeurs possibles.**
Les seuls entiers compris entre $0$ et $3$, $3$ exclu, sont $0$, $1$ et $2$. Il y a donc trois valeurs possibles.

**Étape 3 — Illustrer.**
On retrouve ainsi les trois formes $n = 3k$, $n = 3k+1$ et $n = 3k+2$ : par exemple $12 = 3 \times 4$, $13 = 3 \times 4 + 1$ et $14 = 3 \times 4 + 2$.

> **Conclusion.** Le reste peut prendre $\boxed{3}$ valeurs différentes.`,
    r`**Étape 1 — Traduire la parité.**
Un entier pair est un entier divisible par $2$. Sa division euclidienne par $2$ a donc pour reste $0$.

**Étape 2 — Écrire l'égalité de la division.**
Il existe donc un entier $k$ tel que l'entier s'écrive $2k + 0$, c'est-à-dire $2k$.

**Étape 3 — Vérifier.**
Ainsi $8 = 2 \times 4$, $0 = 2 \times 0$ et $-6 = 2 \times (-3)$ sont bien de la forme $2k$ avec $k$ entier. L'écriture $2k$ caractérise exactement les entiers pairs.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
Par la division euclidienne par $2$, tout entier s'écrit $2k$ (reste $0$) ou $2k+1$ (reste $1$) avec $k \in \mathbb{Z}$ : A est vraie. Par la division euclidienne par $3$, tout entier s'écrit $3k$, $3k+1$ ou $3k+2$ : B est vraie.

**Étape 2 — Éliminer C.**
Si $n$ est pair, $n^2$ est divisible par $4$ ; mais si $n$ est impair, $n = 2m+1$ donne $n^2 = 4m^2 + 4m + 1 = 4(m^2+m) + 1$, qui n'est pas de la forme $4k$. Par exemple $3^2 = 9 = 4 \times 2 + 1$. C est fausse.

**Étape 3 — Vérifier D.**
Les restes de $n^2$ par $4$ sont donc seulement $0$ et $1$. Un entier de la forme $4k+3$ a pour reste $3$ par $4$ : il ne peut pas être un carré. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier s'écrit $2k$ ou $2k+1$ avec $k \in \mathbb{Z}$. », la proposition B : « Tout entier s'écrit $3k$, $3k+1$ ou $3k+2$ avec $k \in \mathbb{Z}$. » et la proposition D : « Un entier de la forme $4k+3$ n'est jamais le carré d'un entier. ».`,
    r`**Étape 1 — Effectuer la division euclidienne par $3$.**
On calcule :
- $14 = 3 \times 4 + 2$, reste $2$ ;
- $15 = 3 \times 5 + 0$, reste $0$ ;
- $16 = 3 \times 5 + 1$, reste $1$ ;
- $18 = 3 \times 6 + 0$, reste $0$.

**Étape 2 — Conclure.**
Seul $14$ s'écrit $3k+2$ avec $k = 4$ entier. Les trois autres nombres ont pour reste $0$ ou $1$ dans la division par $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $14$ ».`,
    r`**Étape 1 — Interpréter l'écriture $n = 4k+3$.**
L'égalité $n = 4k+3$ avec $k$ entier est exactement l'écriture de la division euclidienne de $n$ par $4$, puisque $0 \le 3 < 4$.

**Étape 2 — Lire le reste.**
Le quotient est $k$ et le reste est donc $3$. Par exemple, avec $k = 5$, $n = 23 = 4 \times 5 + 3$.

**Étape 3 — Éliminer les autres valeurs.**
$1$ et $2$ ne sont pas le reste dans cette écriture ; quant à $4$, il ne peut jamais être un reste dans la division par $4$ car la condition $r < 4$ est stricte.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Écrire $n$ comme entier pair.**
Si $n$ est pair, il existe un entier $k$ tel que $n = 2k$.

**Étape 2 — Calculer $n^2$.**
$$n^2 = (2k)^2 = 4k^2.$$
Ainsi $n^2 = 4 \times k^2 + 0$, où $k^2$ est un entier.

**Étape 3 — Lire le reste.**
Comme $0 \le 0 < 4$, le reste de la division euclidienne de $n^2$ par $4$ est $0$. Par exemple, pour $n = 6$, $n^2 = 36 = 4 \times 9 + 0$.

> **Conclusion.** Le reste vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire deux entiers impairs.**
Soit $a$ et $b$ deux entiers impairs. Il existe des entiers $k$ et $l$ tels que $a = 2k+1$ et $b = 2l+1$.

**Étape 2 — Développer le produit.**
$$ab = (2k+1)(2l+1) = 4kl + 2k + 2l + 1 = 2(2kl + k + l) + 1.$$

**Étape 3 — Conclure.**
Le nombre $2kl + k + l$ est entier, donc $ab$ s'écrit $2K+1$ avec $K = 2kl + k + l$ : il est impair. Exemple : $3 \times 5 = 15$ est impair.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A, B et C.**
- A : si $n = 2k$, alors $n^2 = 4k^2$ est divisible par $4$. Vraie.
- B : si $n = 2k+1$, alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair. Vraie.
- C : parmi deux entiers consécutifs $n$ et $n+1$, l'un est pair ; leur produit est donc pair. Vraie.

**Étape 2 — Éliminer D.**
La somme de deux impairs $2k+1$ et $2l+1$ vaut $2(k+l+1)$, qui est pair. Par exemple $3 + 5 = 8$ n'est pas impair. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n$ est pair, alors $n^2$ est divisible par $4$. », la proposition B : « Si $n$ est impair, alors $n^2$ est impair. » et la proposition C : « Le produit de deux entiers consécutifs est pair. ».`,
    r`**Étape 1 — Étudier le cas $n$ pair.**
Si $n = 2k$, alors $n^2 = 4k^2 = 4 \times k^2 + 0$ : le reste par $4$ est $0$.

**Étape 2 — Étudier le cas $n$ impair.**
Si $n = 2k+1$, alors $n^2 = 4k^2 + 4k + 1 = 4(k^2+k) + 1$ : le reste par $4$ est $1$.

**Étape 3 — Compter les valeurs atteintes.**
Les restes possibles sont donc seulement $0$ et $1$, et tous deux sont atteints : $0^2 = 0$ donne le reste $0$, $1^2 = 1$ donne le reste $1$. Il y a donc exactement deux valeurs possibles.

> **Conclusion.** Le reste peut prendre $\boxed{2}$ valeurs différentes.`,
    r`**Étape 1 — Étudier le cas pair.**
Si $n = 2m$, alors $n^2 = 4m^2$. Si $m$ est pair, $m^2$ est divisible par $4$ et $n^2$ par $16$, donc le reste par $8$ est $0$. Si $m$ est impair, $m = 2p+1$ donc $n^2 = 4(4p^2+4p+1) = 16p^2 + 16p + 4$, de reste $4$ par $8$. Les carrés pairs donnent donc les restes $0$ et $4$.

**Étape 2 — Étudier le cas impair.**
Si $n = 2m+1$, alors $n^2 = 4m^2 + 4m + 1 = 4m(m+1) + 1$. Le produit $m(m+1)$ est pair, donc $4m(m+1)$ est divisible par $8$ : le reste par $8$ est $1$.

**Étape 3 — Conclure.**
L'ensemble des restes possibles est $\{0\,;\,1\,;\,4\}$, et ces trois restes sont atteints : $0^2 = 0$, $1^2 = 1$, $2^2 = 4$. Les propositions A, C et D contiennent des restes impossibles.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,1\,;\,4\}$ ».`,
    r`**Étape 1 — Écrire $n$.** 
Le reste de la division euclidienne de $n$ par $3$ est $2$, donc il existe un entier $k$ tel que $n = 3k+2$.

**Étape 2 — Élever au carré.** 
$$n^2 = (3k+2)^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1.$$

**Étape 3 — Lire le reste.** 
Comme $0 \le 1 < 3$, le reste de la division euclidienne de $n^2$ par $3$ est $1$. Contrôle : pour $n = 5$, $n^2 = 25 = 3 \times 8 + 1$.

> **Conclusion.** Le reste vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire trois entiers consécutifs.** 
Trois entiers consécutifs s'écrivent $n-1$, $n$ et $n+1$ pour un certain entier $n$.

**Étape 2 — Calculer la somme.** 
$$(n-1) + n + (n+1) = 3n.$$ 
Cette somme est le produit de $3$ par l'entier $n$ : elle est donc divisible par $3$.

**Étape 3 — Vérifier.** 
Pour $4, 5, 6$, la somme vaut $15 = 3 \times 5$ ; pour $10, 11, 12$, elle vaut $33 = 3 \times 11$. La propriété vaut pour toute position des trois entiers, y compris avec des entiers négatifs.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $(3k+1)^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, de la forme $3k'+1$ avec $k' = 3k^2 + 2k$. Vraie.
- B : $(3k+2)^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$ avec $0 \le 1 < 3$. Vraie.

**Étape 2 — Vérifier C.** 
Tout entier $n$ s'écrit $3k$, $3k+1$ ou $3k+2$. Son carré a donc pour reste $0$ dans le premier cas, $1$ dans les deux autres d'après ce qui précède. Aucun carré n'a pour reste $2$ : il n'est jamais de la forme $3k+2$. C est vraie.

**Étape 3 — Éliminer D.** 
La réciproque est fausse : si $n = 2$, alors $n^2 = 4 = 3 \times 1 + 1$ a pour reste $1$ modulo $3$, mais $n = 2$ a pour reste $2$ modulo $3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n = 3k+1$, alors $n^2$ s'écrit $3k'+1$ pour un certain entier $k'$. », la proposition B : « Si $n = 3k+2$, alors $n^2$ a pour reste $1$ dans la division euclidienne par $3$. » et la proposition C : « Aucun carré d'entier n'est de la forme $3k+2$. ».`,
    r`**Étape 1 — Écrire $n$.** 
L'entier $n$ est impair, donc $n = 2k+1$ pour un certain entier $k$.

**Étape 2 — Calculer $n^2 - 1$.** 
$$n^2 - 1 = (2k+1)^2 - 1 = 4k^2 + 4k + 1 - 1 = 4k(k+1).$$

**Étape 3 — Utiliser la parité de $k(k+1)$.** 
Parmi les deux entiers consécutifs $k$ et $k+1$, l'un est pair : $k(k+1)$ est donc divisible par $2$. Ainsi $4k(k+1)$ est divisible par $8$, et le reste de la division euclidienne de $n^2 - 1$ par $8$ est $0$.

**Étape 4 — Vérifier.** 
Pour $n = 3$, $n^2 - 1 = 8 = 8 \times 1 + 0$ ; pour $n = 5$, $n^2 - 1 = 24 = 8 \times 3 + 0$.

> **Conclusion.** Le reste vaut $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le reste modulo $9$.** 
Tout entier $n$ s'écrit $n = 9q + r$ avec $r \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$. En développant le cube, tous les termes contenant $q$ sont multiples de $9$, donc $n^3$ a le même reste modulo $9$ que $r^3$.

**Étape 2 — Calculer les restes de $r^3$ modulo $9$.** 
- Pour $r = 0, 3, 6$ : $r^3$ vaut $0, 27, 216$, tous divisibles par $9$, reste $0$.
- Pour $r = 1, 4, 7$ : $r^3$ vaut $1, 64, 343$, de reste $1$ modulo $9$.
- Pour $r = 2, 5, 8$ : $r^3$ vaut $8, 125, 512$, de reste $8$ modulo $9$ (car $125 = 9 \times 13 + 8$ et $512 = 9 \times 56 + 8$).

**Étape 3 — Conclure.** 
Les restes possibles sont donc $0$, $1$ et $8$ : il y en a exactement trois. Les distracteurs $2$, $4$ et $9$ ne correspondent pas au nombre de valeurs distinctes.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Utiliser le reste de $2$ modulo $3$.** 
On a $2 = 3 \times 0 + 2$, donc $2 \equiv -1$ modulo $3$.

**Étape 2 — Élever à la puissance $2025$.** 
$$2^{2025} = (2^2)^{1012} \times 2 = 4^{1012} \times 2.$$
Or $4 \equiv 1$ modulo $3$, donc $4^{1012} \equiv 1^{1012} = 1$ modulo $3$, et $2^{2025} \equiv 1 \times 2 = 2$ modulo $3$.

**Étape 3 — Vérifier.** 
On pouvait aussi écrire $2 \equiv -1$ d'où $2^{2025} \equiv (-1)^{2025} = -1 \equiv 2 \pmod{3}$. Contrôle sur les premières puissances : $2^1 = 2$, $2^3 = 8 = 3 \times 2 + 2$, $2^5 = 32 = 3 \times 10 + 2$ : les puissances impaires donnent toutes le reste $2$.

> **Conclusion.** Le reste vaut $\boxed{2}$.`,
    r`**Étape 1 — Factoriser $n^2 + n$.** 
Pour tout entier $n$, $n^2 + n = n(n+1)$. Les deux facteurs $n$ et $n+1$ sont deux entiers consécutifs.

**Étape 2 — Montrer que le produit est pair.** 
Parmi deux entiers consécutifs, l'un est pair : soit $n$ est pair, soit $n+1$ est pair. Le produit $n(n+1)$ est donc divisible par $2$, autrement dit pair.

**Étape 3 — Vérifier par les restes modulo $2$.** 
Si $n = 2k$, alors $n^2 + n = 4k^2 + 2k = 2(2k^2 + k)$, pair. Si $n = 2k+1$, alors $n^2+n = 4k^2 + 6k + 2 = 2(2k^2 + 3k + 1)$, pair. Exemples : $3^2 + 3 = 12$ et $4^2 + 4 = 20$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : parmi trois entiers consécutifs, l'un est pair et l'un est divisible par $3$. Leur produit est donc divisible par $2$ et par $3$, et comme $2$ et $3$ sont premiers entre eux, il est divisible par $6$. Vraie.
- B : parmi deux entiers consécutifs, l'un est pair : leur produit est divisible par $2$. Vraie.

**Étape 2 — Vérifier C.** 
$n^2 - n = n(n-1)$ est le produit de deux entiers consécutifs, donc pair. Ainsi $n^2$ et $n$ ont la même parité : tous deux pairs si $n$ est pair, tous deux impairs si $n$ est impair. C est vraie.

**Étape 3 — Éliminer D.** 
La somme de quatre entiers consécutifs vaut $n + (n+1) + (n+2) + (n+3) = 4n + 6 = 4(n+1) + 2$, de reste $2$ dans la division par $4$ : elle n'est jamais divisible par $4$. Par exemple $1+2+3+4 = 10$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le produit de trois entiers consécutifs est divisible par $6$. », la proposition B : « Le produit de deux entiers consécutifs est divisible par $2$. » et la proposition C : « Les nombres $n^2$ et $n$ ont la même parité. ».`,
    r`**Étape 1 — Écrire $n$.** 
L'entier $n$ est pair mais n'est pas divisible par $4$. Sa division euclidienne par $4$ a donc pour reste $2$ : il existe un entier $m$ tel que
$$n = 4m + 2.$$

**Étape 2 — Calculer $n^2$.** 
$$n^2 = (4m+2)^2 = 16m^2 + 16m + 4 = 8(2m^2 + 2m) + 4.$$

**Étape 3 — Lire le reste.** 
Comme $0 \le 4 < 8$, le reste de la division euclidienne de $n^2$ par $8$ est $4$. Contrôle : pour $n = 2$, $n^2 = 4 = 8 \times 0 + 4$ ; pour $n = 6$, $n^2 = 36 = 8 \times 4 + 4$.

> **Conclusion.** Le reste vaut $\boxed{4}$.`,
  ],
  "2nde-arithmetique-p3-s0": [
    r`**Étape 1 — Effectuer la division euclidienne de $2025$ par $7$.**\nOn calcule $7 \times 289 = 2023$ (car $7 \times 300 = 2100$ et $7 \times 11 = 77$, donc $7 \times 289 = 2100 - 77 = 2023$). Ainsi\n$$2025 = 7 \times 289 + 2.$$\nLe reste est $2$, et l'on vérifie bien $0 \le 2 < 7$.

**Étape 2 — Contrôler le calcul.**\n$7 \times 289 + 2 = 2023 + 2 = 2025$. Le quotient $289$ et le reste $2$ sont donc corrects.

**Étape 3 — Éliminer les autres propositions.**\nUn reste dans la division par $7$ vaut $0, 1, 2, 3, 4, 5$ ou $6$. Si le reste était $1$, on aurait $2025 - 1 = 2024 = 7 \times 289 + 1$, qui n'est pas divisible par $7$. De même $2025 - 3 = 2022 = 7 \times 288 + 6$ et $2025 - 4 = 2021 = 7 \times 288 + 5$ ne sont pas divisibles par $7$. Seul le reste $2$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Trouver une puissance de $3$ congrue à $1$ modulo $7$.**\nOn calcule $3^2 = 9 \equiv 2 \pmod{7}$, puis $3^3 = 27 \equiv 6 \pmod{7}$ et $3^6 = (3^3)^2 \equiv 6^2 = 36 \equiv 1 \pmod{7}$. Plus directement, $3^6 = 729 = 7 \times 104 + 1$, donc $3^6 \equiv 1 \pmod{7}$.

**Étape 2 — Décomposer l'exposant $10$.**\nOn écrit $10 = 6 + 4$. Alors\n$$3^{10} = 3^6 \times 3^4 \equiv 1 \times 3^4 \pmod{7}.$$\nOr $3^4 = 81 = 7 \times 11 + 4$, donc $3^4 \equiv 4 \pmod{7}$ et finalement $3^{10} \equiv 4 \pmod{7}$.

**Étape 3 — Vérifier directement.**\nOn a $3^{10} = 59049$. La division par $7$ donne $7 \times 8435 = 59045$, donc $59049 = 7 \times 8435 + 4$. Le reste est bien $4$.

> **Conclusion.** Le reste de la division de $3^{10}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Revenir à la définition.**\nPar définition, $-1 \equiv 8 \pmod{9}$ signifie que $9$ divise la différence $-1 - 8 = -9$.

**Étape 2 — Vérifier la divisibilité.**\nOn a $-9 = 9 \times (-1)$, donc $9$ divise bien $-9$. La congruence $-1 \equiv 8 \pmod{9}$ est vraie.

**Étape 3 — Interpréter avec les restes.**\nDans la division euclidienne par $9$, on peut écrire $-1 = 9 \times (-1) + 8$ avec $0 \le 8 < 9$ : le reste de $-1$ par $9$ est $8$. Le nombre $8$ s'écrit $8 = 9 \times 0 + 8$, son reste est également $8$. Les deux nombres ont le même reste modulo $9$, ce qui confirme la congruence.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Énoncer la définition.**\nSoit $n \ge 1$. Par définition, $a \equiv b \pmod{n}$ signifie que $n$ divise la différence $a - b$. C'est exactement la proposition C.

**Étape 2 — Éliminer les propositions A et B.**\nPrenons $a = 17$, $b = 2$ et $n = 5$. On a bien $17 \equiv 2 \pmod{5}$ car $17 - 2 = 15 = 5 \times 3$. Pourtant $n$ ne divise ni $a + b = 19$ (car $5 \times 3 = 15$ et $5 \times 4 = 20$) ni $ab = 34$ (car $5 \times 6 = 30$ et $5 \times 7 = 35$). Les propositions A et B ne sont donc pas équivalentes à la congruence.

**Étape 3 — Éliminer la proposition D.**\nLa proposition D exigerait que $b$ soit le reste de $a$ modulo $n$, ce qui impose en particulier $0 \le b < n$. Or la congruence ne demande pas cela : avec $a = 17$, $b = 7$ et $n = 5$, on a $17 - 7 = 10 = 5 \times 2$, donc $17 \equiv 7 \pmod{5}$, alors que le reste de $17$ par $5$ est $2$, pas $7$. Seule la proposition C traduit correctement la définition.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ divise $a - b$ ».`,
    r`**Étape 1 — Vérifier A et B.**\nPour A : $25 - 4 = 21 = 7 \times 3$, donc $7$ divise $25 - 4$ et $25 \equiv 4 \pmod{7}$ : A est vraie.\nPour B : $-3 - 7 = -10 = 10 \times (-1)$, donc $10$ divise $-3 - 7$ et $-3 \equiv 7 \pmod{10}$ : B est vraie.

**Étape 2 — Vérifier C et D.**\nPour C : $48 - 2 = 46$. Or $5 \times 9 = 45$, donc $46$ n'est pas divisible par $5$ (il s'écrit $5 \times 9 + 1$). Ainsi $48 \not\equiv 2 \pmod{5}$ : C est fausse. On peut aussi comparer les restes : $48 = 5 \times 9 + 3$ a pour reste $3$, tandis que $2$ a pour reste $2$.\nPour D : $12 - 2 = 10$, et $10 = 4 \times 2 + 2$ n'est pas divisible par $4$. Donc $12 \not\equiv 2 \pmod{4}$ : D est fausse. Là encore, $12$ a pour reste $0$ modulo $4$ et $2$ a pour reste $2$.

**Étape 3 — Conclure.**\nSeules les congruences A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $25 \equiv 4 \pmod{7}$ » et B : « $-3 \equiv 7 \pmod{10}$ ».`,
    r`**Étape 1 — Ramener le chiffre des unités à un reste modulo $10$.**\nLe chiffre des unités d'un entier est son reste dans la division euclidienne par $10$. On calcule donc les puissances de $3$ modulo $10$ :\n$$3^1 \equiv 3, \quad 3^2 = 9 \equiv 9, \quad 3^3 = 27 \equiv 7, \quad 3^4 = 81 \equiv 1 \pmod{10}.$$

**Étape 2 — Repérer la période.**\nComme $3^4 \equiv 1 \pmod{10}$, en multipliant par $3$ on retrouve $3^5 \equiv 3 \pmod{10}$, puis $3^6 \equiv 9$, $3^7 \equiv 7$, $3^8 \equiv 1$ : la suite des restes $3, 9, 7, 1$ se répète avec la période $4$.

**Étape 3 — Utiliser la division euclidienne de l'exposant.**\nOn a $2025 = 4 \times 506 + 1$. Donc\n$$3^{2025} = (3^4)^{506} \times 3 \equiv 1^{506} \times 3 = 3 \pmod{10}.$$\nLe chiffre des unités de $3^{2025}$ est donc $3$.

> **Conclusion.** Le chiffre des unités de $3^{2025}$ est $\boxed{3}$.`,
    r`**Étape 1 — Trouver une congruence simple de $10$ modulo $9$.**\nOn a $10 - 1 = 9$, donc $10 \equiv 1 \pmod{9}$.

**Étape 2 — Élever à la puissance $100$.**\nLa propriété des puissances donne, pour tout entier $k \ge 1$ : si $a \equiv b \pmod{n}$, alors $a^k \equiv b^k \pmod{n}$. Ici\n$$10^{100} \equiv 1^{100} = 1 \pmod{9}.$$\nComme $0 \le 1 < 9$, le reste de la division de $10^{100}$ par $9$ est $1$.

**Étape 3 — Éliminer les autres propositions.**\nLe nombre $10^{100}$ s'écrit avec un $1$ suivi de $100$ zéros ; la somme de ses chiffres vaut $1$, donc il n'est pas divisible par $3$ : le reste $0$ est impossible. Les restes $4$ et $8$ ne conviennent pas puisque $10^{100} \equiv 1 \pmod{9}$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Chercher une petite puissance de $2$ congrue à $1$ modulo $7$.**\nOn a $2^3 = 8 = 7 \times 1 + 1$, donc $2^3 \equiv 1 \pmod{7}$.

**Étape 2 — Décomposer l'exposant $100$ par $3$.**\nLa division euclidienne de $100$ par $3$ donne $100 = 3 \times 33 + 1$. Ainsi\n$$2^{100} = 2^{3 \times 33 + 1} = (2^3)^{33} \times 2 \equiv 1^{33} \times 2 = 2 \pmod{7}.$$

**Étape 3 — Lire le reste.**\nOn a $2^{100} \equiv 2 \pmod{7}$ et $0 \le 2 < 7$, donc le reste de la division euclidienne de $2^{100}$ par $7$ est $2$. On peut le vérifier sur $2^6 = 64 \equiv 1 \pmod{7}$ : $100 = 6 \times 16 + 4$ et $2^4 = 16 \equiv 2 \pmod{7}$, ce qui redonne $2$.

> **Conclusion.** Le reste de la division de $2^{100}$ par $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la congruence de départ.**\nOn a $2 \times 3 = 6$ et $4 \times 3 = 12$. La différence vaut $12 - 6 = 6$, qui est divisible par $6$. Donc $2 \times 3 \equiv 4 \times 3 \pmod{6}$ est bien vraie.

**Étape 2 — Examiner la congruence obtenue après simplification.**\nSi l'on simplifiait par $3$, on obtiendrait $2 \equiv 4 \pmod{6}$. Or $2 - 4 = -2$, et $6$ ne divise pas $-2$ (les multiples de $6$ sont $0, \pm 6, \pm 12, \ldots$). De plus, les restes modulo $6$ sont $2$ pour $2$ et $4$ pour $4$, ils sont différents. La congruence $2 \equiv 4 \pmod{6}$ est donc fausse.

**Étape 3 — Comprendre pourquoi.**\nOn ne peut pas simplifier une congruence par un entier $c$ arbitraire : ce qui est vrai, c'est que $ac \equiv bc \pmod{n}$ équivaut à $a \equiv b \pmod{n / \mathrm{PGCD}(c, n)}$. Ici $\mathrm{PGCD}(3, 6) = 3$, et l'on obtient seulement $2 \equiv 4 \pmod{2}$, ce qui est vrai. La simplification par $3$ modulo $6$ n'est donc pas légitime.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A (multiplication).**\nSupposons $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$. Il existe des entiers $u$ et $v$ tels que $a - b = nu$ et $c - d = nv$. Alors\n$$ac - bd = ac - bc + bc - bd = c(a - b) + b(c - d) = n(cu + bv),$$\ndonc $n$ divise $ac - bd$ et $ac \equiv bd \pmod{n}$. A est vraie.

**Étape 2 — Justifier B et C (addition et multiplication par un entier).**\nPour B : on a $k \equiv k \pmod{n}$ ; en additionnant cette congruence à $a \equiv b \pmod{n}$ on obtient $a + k \equiv b + k \pmod{n}$. Pour C : on a $k \equiv k \pmod{n}$ ; en multipliant cette congruence par $a \equiv b \pmod{n}$ on obtient $ka \equiv kb \pmod{n}$. B et C sont vraies.

**Étape 3 — Réfuter D.**\nLa simplification est interdite en général. Prenons $a = 2$, $b = 4$, $c = 3$ et $n = 6$. Alors $ac = 6$ et $bc = 12$, avec $12 - 6 = 6$ divisible par $6$, donc $ac \equiv bc \pmod{6}$. Pourtant $2 - 4 = -2$ n'est pas divisible par $6$, donc $a \not\equiv b \pmod{6}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors $ac \equiv bd \pmod{n}$. », B : « Si $a \equiv b \pmod{n}$, alors $a + k \equiv b + k \pmod{n}$. » et C : « Si $a \equiv b \pmod{n}$, alors $ka \equiv kb \pmod{n}$. ».`,
    r`**Étape 1 — Trouver une puissance de $3$ congrue à $1$ modulo $7$.**\nOn calcule $3^2 = 9 \equiv 2 \pmod{7}$ et $3^3 = 27 \equiv 6 \equiv -1 \pmod{7}$. En élevant au carré : $3^6 = (3^3)^2 \equiv (-1)^2 = 1 \pmod{7}$. En effet $3^6 = 729 = 7 \times 104 + 1$.

**Étape 2 — Décomposer $2025$ par $6$.**\nOn a $2025 = 6 \times 337 + 3$ (car $6 \times 337 = 2022$). Donc\n$$3^{2025} = (3^6)^{337} \times 3^3 \equiv 1^{337} \times 27 \equiv 27 \equiv 6 \pmod{7}.$$

**Étape 3 — Conclure sur le reste.**\nOn a obtenu $3^{2025} \equiv 6 \pmod{7}$, c'est-à-dire $3^{2025} \equiv -1 \pmod{7}$. Comme $0 \le 6 < 7$, le reste de la division euclidienne de $3^{2025}$ par $7$ est $6$.

> **Conclusion.** Le reste de la division de $3^{2025}$ par $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Factoriser $n^3 - n$.**\nPour tout entier $n$ :\n$$n^3 - n = n(n^2 - 1) = n(n - 1)(n + 1) = (n - 1) \times n \times (n + 1).$$\nC'est le produit de trois entiers consécutifs.

**Étape 2 — Montrer que $6$ divise toujours $n^3 - n$.**\nParmi trois entiers consécutifs, l'un au moins est pair, donc le produit est divisible par $2$. L'un des trois entiers (exactement) est divisible par $3$, donc le produit est divisible par $3$. Comme $2$ et $3$ sont premiers entre eux, le produit est divisible par $2 \times 3 = 6$.

**Étape 3 — Montrer que $6$ est le plus grand possible.**\nPour $n = 2$, on obtient $n^3 - n = 8 - 2 = 6$. Tout entier qui divise $n^3 - n$ pour tout entier $n$ doit donc diviser $6$ : il est au plus égal à $6$. Comme $6$ convient pour tout $n$, le plus grand entier cherché est $6$. En particulier $12$ ne convient pas (il ne divise pas $6$), et $2$, $3$ ne sont pas les plus grands. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Calculer les puissances de $7$ modulo $10$.**\nLe chiffre des unités de $7^{2024}$ est le reste de $7^{2024}$ modulo $10$. Or\n$$7^1 \equiv 7, \quad 7^2 = 49 \equiv 9, \quad 7^3 \equiv 9 \times 7 = 63 \equiv 3, \quad 7^4 \equiv 3 \times 7 = 21 \equiv 1 \pmod{10}.$$\nOn retrouve ensuite $7^5 \equiv 7$, etc. : la suite $7, 9, 3, 1$ est périodique de période $4$.

**Étape 2 — Décomposer l'exposant $2024$ par $4$.**\nOn a $2024 = 4 \times 506$. Donc\n$$7^{2024} = (7^4)^{506} \equiv 1^{506} = 1 \pmod{10}.$$

**Étape 3 — Conclure.**\nOn a $7^{2024} \equiv 1 \pmod{10}$ et $0 \le 1 < 10$ : le chiffre des unités de $7^{2024}$ est $1$. On peut le vérifier sur $7^4 = 2401$, qui se termine bien par $1$.

> **Conclusion.** Le chiffre des unités de $7^{2024}$ est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la parité de $n$ en congruence modulo $4$.**\nSi $n$ est impair, alors dans la division par $4$, son reste est $1$ ou $3$. Autrement dit, $n \equiv 1 \pmod{4}$ ou $n \equiv 3 \equiv -1 \pmod{4}$.

**Étape 2 — Élever au carré.**\nSi $n \equiv 1 \pmod{4}$, alors $n^2 \equiv 1^2 = 1 \pmod{4}$. Si $n \equiv -1 \pmod{4}$, alors $n^2 \equiv (-1)^2 = 1 \pmod{4}$. Dans les deux cas, $n^2 \equiv 1 \pmod{4}$.

**Étape 3 — Lire le reste.**\nComme $0 \le 1 < 4$, le reste de la division euclidienne de $n^2$ par $4$ est $1$. Exemples : $3^2 = 9 = 4 \times 2 + 1$ et $5^2 = 25 = 4 \times 6 + 1$. Remarquons que c'est faux pour un entier pair : $2^2 = 4 \equiv 0 \pmod{4}$.

> **Conclusion.** La réponse est « 1 ».`,
    r`**Étape 1 — Justifier A et D.**\nPour A : si $a \equiv b \pmod{n}$, la propriété des puissances (avec $k = 2$) donne $a^2 \equiv b^2 \pmod{n}$. A est vraie. Pour D : $a \equiv b \pmod{n}$ signifie que $n$ divise $a - b$, ce qui s'écrit encore $a - b \equiv 0 \pmod{n}$. D est vraie.

**Étape 2 — Justifier C.**\nC'est l'équivalence fondamentale du cours : deux entiers sont congrus modulo $n$ si et seulement s'ils ont le même reste dans la division euclidienne par $n$. C est vraie.

**Étape 3 — Réfuter B.**\nLa réciproque de A est fausse. Prenons $n = 5$, $a = 1$ et $b = 4$. Alors $a^2 = 1$ et $b^2 = 16 = 5 \times 3 + 1$, donc $a^2 \equiv b^2 \pmod{5}$. Pourtant $a - b = 1 - 4 = -3$ n'est pas divisible par $5$, donc $1 \not\equiv 4 \pmod{5}$. B est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$. », C : « $a \equiv b \pmod{n}$ si et seulement si $a$ et $b$ ont le même reste dans la division euclidienne par $n$. » et D : « Si $a \equiv b \pmod{n}$, alors $a - b \equiv 0 \pmod{n}$. ».`,
    r`**Étape 1 — Réduire chaque base modulo $5$.**\nOn a $1 \equiv 1$, $2 \equiv 2$, $3 \equiv 3$ et $4 \equiv -1 \pmod{5}$. Donc\n$$1^{2025} + 2^{2025} + 3^{2025} + 4^{2025} \equiv 1 + 2^{2025} + 3^{2025} + (-1)^{2025} \pmod{5}.$$

**Étape 2 — Calculer les puissances modulo $5$.**\nD'une part $(-1)^{2025} = -1 \equiv 4 \pmod{5}$. D'autre part $2^4 = 16 \equiv 1 \pmod{5}$ et $3^4 = 81 \equiv 1 \pmod{5}$. Or $2025 = 4 \times 506 + 1$, donc\n$$2^{2025} = (2^4)^{506} \times 2 \equiv 2 \pmod{5}, \qquad 3^{2025} = (3^4)^{506} \times 3 \equiv 3 \pmod{5}.$$

**Étape 3 — Additionner.**\nLa somme est congrue à\n$$1 + 2 + 3 + 4 = 10 \equiv 0 \pmod{5}.$$\nComme $0 \le 0 < 5$, le reste de la division euclidienne par $5$ est $0$.

> **Conclusion.** Le reste de la division de $1^{2025} + 2^{2025} + 3^{2025} + 4^{2025}$ par $5$ est $\boxed{0}$.`,
    r`**Étape 1 — Trouver une puissance de $2$ congrue à $1$ modulo $13$.**\nOn calcule $2^{10} = 1024 = 13 \times 78 + 10$, puis $2^{12} = 4096$. Or $13 \times 315 = 4095$, donc $2^{12} = 13 \times 315 + 1$ et $2^{12} \equiv 1 \pmod{13}$.

**Étape 2 — Décomposer $2025$ par $12$.**\nOn a $2025 = 12 \times 168 + 9$ (car $12 \times 168 = 2016$). Donc\n$$2^{2025} = (2^{12})^{168} \times 2^9 \equiv 1^{168} \times 2^9 = 2^9 \pmod{13}.$$

**Étape 3 — Calculer $2^9$ modulo $13$.**\nOn a $2^9 = 512$ et $13 \times 39 = 507$, donc $512 = 13 \times 39 + 5$. Ainsi $2^{2025} \equiv 5 \pmod{13}$, et comme $0 \le 5 < 13$, le reste cherché est $5$.

> **Conclusion.** Le reste de la division de $2^{2025}$ par $13$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $3^8$ modulo $17$.**\nOn a $3^4 = 81 = 17 \times 4 + 13$, donc $3^8 \equiv 13^2 = 169 \pmod{17}$. Or $17 \times 9 = 153$, donc $169 = 17 \times 9 + 16$, d'où $3^8 \equiv 16 \equiv -1 \pmod{17}$.\nVérification directe : $3^8 = 6561$ et $17 \times 385 = 6545$, donc $6561 = 17 \times 385 + 16$.

**Étape 2 — En déduire $3^{16}$ puis décomposer $2024$.**\nEn élevant au carré : $3^{16} = (3^8)^2 \equiv (-1)^2 = 1 \pmod{17}$. De plus $2024 = 16 \times 126 + 8$ (car $16 \times 126 = 2016$). Ainsi\n$$3^{2024} = (3^{16})^{126} \times 3^8 \equiv 1^{126} \times (-1) = -1 \equiv 16 \pmod{17}.$$

**Étape 3 — Identifier la proposition et éliminer les autres.**\nLe reste est $16$, donc la proposition D. La proposition A (reste $1$) serait obtenue si l'exposant était multiple de $16$, ce qui n'est pas le cas puisque $2024 \equiv 8 \pmod{16}$. Les valeurs $8$ et $15$ ne sont pas congrues à $-1$ modulo $17$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Utiliser les restes modulo $4$.**\nLe carré d'un entier pair est divisible par $4$ : $(2k)^2 = 4k^2 \equiv 0 \pmod{4}$. Le carré d'un entier impair est congru à $1$ modulo $4$ (voir l'exercice sur $n^2$ impair). Ainsi un carré parfait est toujours congru à $0$ ou $1$ modulo $4$.\nOr $2023 = 4 \times 505 + 3 \equiv 3 \pmod{4}$ et $2026 = 4 \times 506 + 2 \equiv 2 \pmod{4}$ : ni $2023$, ni $2026$ ne peuvent être un carré. Donc A et D sont à cocher.

**Étape 2 — Utiliser les restes modulo $16$.**\nLes carrés modulo $16$ des entiers $0, 1, \ldots, 7$ sont $0, 1, 4, 9, 0, 9, 4, 1$ (car $4^2 = 16 \equiv 0$, $5^2 = 25 \equiv 9$, $6^2 = 36 \equiv 4$, $7^2 = 49 \equiv 1$). Un carré parfait est donc congru à $0, 1, 4$ ou $9$ modulo $16$. Or $2024 = 16 \times 126 + 8 \equiv 8 \pmod{16}$ : $2024$ ne peut pas être un carré. Donc B est à cocher.

**Étape 3 — Vérifier que $2025$ est un carré.**\nOn a $45^2 = 2025$. Donc $2025$ peut être le carré d'un entier : C ne doit pas être coché. Les nombres qui ne peuvent pas être des carrés sont $2023$, $2024$ et $2026$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2023$ », B : « $2024$ » et D : « $2026$ ».`,
    r`**Étape 1 — Montrer que $k!$ est divisible par $15$ pour $k \ge 5$.**\nPour $k \ge 5$, le produit $k! = 1 \times 2 \times \cdots \times k$ contient les facteurs $3$ et $5$ (par exemple $5! = 120 = 15 \times 8$). Comme $3$ et $5$ sont premiers entre eux, $15$ divise $3 \times 5$, donc $15$ divise $k!$. Ainsi $k! \equiv 0 \pmod{15}$ pour tout $k \ge 5$.

**Étape 2 — Réduire la somme modulo $15$.**\nTous les termes à partir de $5!$ sont nuls modulo $15$, donc\n$$N = 1! + 2! + 3! + 4! + 5! + \cdots + 100! \equiv 1! + 2! + 3! + 4! \pmod{15}.$$

**Étape 3 — Calculer la somme des quatre premiers termes.**\nOn a $1! = 1$, $2! = 2$, $3! = 6$ et $4! = 24 \equiv 9 \pmod{15}$. Donc\n$$N \equiv 1 + 2 + 6 + 24 = 33 \equiv 3 \pmod{15}.$$\nComme $0 \le 3 < 15$, le reste est $3$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
  ],
  "2nde-arithmetique-p4-s0": [
    r`**Étape 1 — Tester $21$ et $27$.**\n$21 = 3 \times 7$ et $27 = 3 \times 9$. Ces deux nombres possèdent un diviseur autre que $1$ et eux-mêmes : ils ne sont pas premiers.

**Étape 2 — Tester $29$ et $33$.**\n$33 = 3 \times 11$ n'est pas premier. Pour $29$, les seuls diviseurs premiers possibles sont $2$, $3$ et $5$ (car $5^2 = 25 \le 29 < 49 = 7^2$). Or $29$ est impair, la somme de ses chiffres vaut $11$ (non divisible par $3$) et il ne se termine pas par $0$ ni par $5$. Aucun de ces nombres ne divise $29$ : $29$ est premier.

**Étape 3 — Conclure.**\nSeul $29$ est premier, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $29$ ».`,
    r`**Étape 1 — Relire la définition.**\nUn nombre premier $p$ possède exactement deux diviseurs positifs : $1$ et $p$ lui-même.

**Étape 2 — Vérifier sur des exemples.**\nLes diviseurs positifs de $2$ sont $1$ et $2$ ; ceux de $3$ sont $1$ et $3$ ; ceux de $7$ sont $1$ et $7$. Dans chaque cas il y en a exactement deux.

**Étape 3 — Conclure.**\nLe nombre de diviseurs positifs d'un nombre premier est donc toujours $2$.

> **Conclusion.** Un nombre premier possède $\boxed{2}$ diviseurs positifs.`,
    r`**Étape 1 — Compter les diviseurs positifs de $1$.**\nLes diviseurs positifs de $1$ sont les entiers positifs $d$ tels que $d$ divise $1$. Le seul est $1$ : il y en a un seul.

**Étape 2 — Comparer à la définition.**\nUn nombre premier doit posséder exactement deux diviseurs positifs. Or $1$ n'en possède qu'un : ce n'est donc pas un nombre premier.

**Étape 3 — Conclure.**\nLa réponse à la question est non. Le plus petit nombre premier est $2$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier $2$, $17$ et $13$.**\n$2$ est premier (ses seuls diviseurs positifs sont $1$ et $2$). $13$ est premier : aucun entier entre $2$ et $12$ ne le divise. $17$ est premier : il n'est divisible ni par $2$, ni par $3$ ($1 + 7 = 8$), ni par $5$ ; et $5^2 = 25 > 17$ borne les tests.

**Étape 2 — Examiner $1$.**\nLe nombre $1$ n'a qu'un seul diviseur positif, lui-même. Il ne possède pas exactement deux diviseurs positifs : $1$ n'est pas premier.

**Étape 3 — Conclure.**\nLe seul entier non premier parmi les quatre propositions est $1$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Tester $23$ et $39$.**\nPour $23$, on teste $2$, $3$ (somme des chiffres $5$) : aucun ne divise, et $5^2 = 25 > 23$, donc $23$ est premier.\n$39 = 3 \times 13$ n'est pas premier.

**Étape 2 — Tester $43$ et $51$.**\nPour $43$, on teste $2$, $3$ ($4 + 3 = 7$), $5$ ; et $7^2 = 49 > 43$, donc $43$ est premier.\n$51 = 3 \times 17$ n'est pas premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $23$ et $43$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $23$ » et C : « $43$ ».`,
    r`**Étape 1 — Lister les nombres premiers un à un.**\nOn teste les entiers à partir de $2$ : $2$, $3$, $5$, $7$ sont premiers. Puis $11$, $13$, $17$ et $19$ sont premiers (aucun n'a de diviseur autre que $1$ et lui-même). Les autres entiers de $2$ à $19$ sont composés : $4 = 2^2$, $6 = 2 \times 3$, $8 = 2^4$, $9 = 3^2$, $10 = 2 \times 5$, $12 = 2 \times 6$, $14 = 2 \times 7$, $15 = 3 \times 5$, $16 = 2^8$, $18 = 2 \times 9$.

**Étape 2 — Compter.**\nLa liste est $2, 3, 5, 7, 11, 13, 17, 19$, qui contient $8$ nombres.

**Étape 3 — Conclure.**\nIl existe $8$ nombres premiers inférieurs à $20$.

> **Conclusion.** Il existe $\boxed{8}$ nombres premiers inférieurs à $20$.`,
    r`**Étape 1 — Éliminer les mauvaises définitions.**\nA : être impair ne suffit pas, $9$ est impair mais $9 = 3 \times 3$. C : tout entier est divisible par $1$ et par lui-même, y compris $1$ ou $6$, qui ne sont pas premiers : cette condition est nécessaire mais pas suffisante. D : avoir au moins trois diviseurs positifs caractérise les nombres composés, pas les nombres premiers (par exemple $4$ a trois diviseurs : $1$, $2$, $4$).

**Étape 2 — Vérifier la bonne définition.**\nLa définition du cours est exactement : $p$ est premier si et seulement s'il possède exactement deux diviseurs positifs, qui sont $1$ et $p$. C'est la proposition B.

**Étape 3 — Conclure.**\nLa bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « il possède exactement deux diviseurs positifs : $1$ et lui-même »`,
    r`**Étape 1 — Écarter $2$ et $3$.**\n$2$ est premier et $3$ est premier.

**Étape 2 — Examiner $4$.**\nLes diviseurs positifs de $4$ sont $1$, $2$ et $4$. Il possède un diviseur $2$ différent de $1$ et de $4$, donc $4$ n'est pas premier.

**Étape 3 — Conclure.**\nComme $2$ et $3$ sont premiers et que $4$ ne l'est pas, le plus petit entier $n \ge 2$ non premier est $4$.

> **Conclusion.** Le plus petit entier $n \ge 2$ non premier est $\boxed{4}$.`,
    r`**Étape 1 — Prendre un nombre premier $p > 2$.**\nSupposons $p$ premier et $p > 2$.

**Étape 2 — Raisonner par l'absurde sur la parité.**\nSi $p$ était pair, il s'écrirait $p = 2k$ avec $k \ge 2$. Alors $2$ diviserait $p$ et serait différent de $1$ et de $p$, ce qui contredit la définition d'un nombre premier. Donc $p$ est impair.

**Étape 3 — Conclure.**\nTout nombre premier strictement supérieur à $2$ est impair : l'affirmation est vraie. On note au passage que $2$ est le seul nombre premier pair.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier A et B.**\nA est la définition même d'un nombre premier. Pour B : si $p$ est premier et $p = ab$ avec $a, b$ entiers positifs, alors $a$ divise $p$. Les seuls diviseurs positifs de $p$ étant $1$ et $p$, on a $a = 1$ ou $a = p$ ; dans le second cas $b = 1$. Donc $a = 1$ ou $b = 1$.

**Étape 2 — Justifier C.**\nSoit $n \ge 2$. Si $n$ n'est pas premier, il possède un diviseur positif autre que $1$ et $n$ : c'est un entier $d$ tel que $2 \le d \le n - 1$. C est vraie.

**Étape 3 — Réfuter D.**\n$9$ n'est pas premier ($9 = 3 \times 3$) et pourtant $9$ est impair. D est fausse. Les réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un nombre premier possède exactement deux diviseurs positifs. », B : « Si $p$ est premier et $p = ab$ avec $a$ et $b$ entiers positifs, alors $a = 1$ ou $b = 1$. » et C : « Tout entier $n \ge 2$ est soit premier, soit possède un diviseur $d$ tel que $2 \le d \le n - 1$. ».`,
    r`**Étape 1 — Lister les diviseurs de $p^2$.**\nComme $p$ est premier, les diviseurs positifs de $p^2$ sont $1$, $p$ et $p^2$. En effet, si $d$ divise $p^2$ et si $d$ n'est pas $1$, alors $d$ possède un diviseur premier qui ne peut être que $p$ (car $p^2$ n'a pas d'autre diviseur premier), donc $d$ est $p$ ou $p^2$.

**Étape 2 — Vérifier qu'ils sont distincts.**\nOn a $1 < p < p^2$ car $p \ge 2$.

**Étape 3 — Conclure.**\nLe nombre $p^2$ possède exactement trois diviseurs positifs : $1$, $p$ et $p^2$.

> **Conclusion.** Le nombre $p^2$ possède $\boxed{3}$ diviseurs positifs.`,
    r`**Étape 1 — Lister les diviseurs évidents.**\nComme $p$ et $q$ sont premiers et distincts, les nombres $1$, $p$, $q$ et $pq$ divisent tous $pq$.

**Étape 2 — Montrer qu'il n'y en a pas d'autres.**\nSoit $d$ un diviseur positif de $pq$. Tout diviseur premier de $d$ divise $pq$, donc est égal à $p$ ou à $q$ (car les seuls diviseurs premiers de $pq$ sont $p$ et $q$). On ne peut pas avoir $p$ et $q$ à la fois dans $d$ sans que $d$ soit multiple de $pq$. Ainsi $d \in \{1, p, q, pq\}$.

**Étape 3 — Compter.**\nLes quatre nombres $1$, $p$, $q$, $pq$ sont distincts, donc $pq$ possède exactement $4$ diviseurs positifs. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Écarter les entiers de $101$ à $110$.**\n$102$, $104$, $106$, $108$, $110$ sont pairs et supérieurs à $2$ : ils ne sont pas premiers. $105$ et $111$ sont divisibles par $3$ ; $105$ aussi par $5$. $100 = 2^2 \times 5^2$ et $110 = 2 \times 5 \times 11$.

**Étape 2 — Tester $101$.**\nPour $101$, on teste les diviseurs premiers $p$ tels que $p^2 \le 101$, c'est-à-dire $p \in \{2, 3, 5, 7\}$. $101$ est impair, la somme de ses chiffres vaut $2$, il ne se termine ni par $0$ ni par $5$, et $7 \times 14 = 98$, $7 \times 15 = 105$. Aucun de ces nombres ne divise $101$ : $101$ est premier.

**Étape 3 — Conclure.**\nLe plus petit nombre premier supérieur à $100$ est donc $101$.

> **Conclusion.** Le plus petit nombre premier strictement supérieur à $100$ est $\boxed{101}$.`,
    r`**Étape 1 — Trouver les diviseurs de $p^2$.**\nLes diviseurs positifs de $p^2$ sont $1$, $p$ et $p^2$. En effet, tout diviseur $d > 1$ de $p^2$ admet un diviseur premier, qui divise $p^2$ et donc $p^2$ n'a pas d'autre diviseur premier que $p$ ; ainsi $d = p$ ou $d = p^2$.

**Étape 2 — Vérifier qu'ils sont distincts.**\nComme $p \ge 2$, on a $1 < p < p^2$. Il y a donc exactement trois diviseurs positifs distincts.

**Étape 3 — Conclure.**\nL'affirmation est vraie pour tout nombre premier $p$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier $113$ et $119$.**\n$113$ : $\sqrt{113} \approx 10{,}6$, on teste $2, 3, 5, 7$ : impair, somme des chiffres $5$, ne finit pas par $5$, et $7 \times 16 = 112$, $7 \times 17 = 119$. Aucun diviseur : $113$ est premier.\n$119 = 7 \times 17$ n'est pas premier.

**Étape 2 — Étudier $127$ et $133$.**\n$127$ : $\sqrt{127} \approx 11{,}3$, on teste $2, 3, 5, 7, 11$ : somme des chiffres $10$, $7 \times 18 = 126$, $11 \times 11 = 121$ et $11 \times 12 = 132$. Aucun diviseur : $127$ est premier.\n$133 = 7 \times 19$ n'est pas premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $113$ et $127$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $113$ » et C : « $127$ ».`,
    r`**Étape 1 — Traiter le cas $p = 2$.**\nPour $p = 2$, on a $p^2 + 1 = 4 + 1 = 5$, qui est premier. Le nombre $p = 2$ convient.

**Étape 2 — Traiter le cas $p > 2$.**\nSi $p$ est un nombre premier supérieur à $2$, alors $p$ est impair. Son carré $p^2$ est donc impair, et $p^2 + 1$ est pair. De plus $p^2 + 1 \ge 3^2 + 1 = 10 > 2$. Un nombre pair strictement supérieur à $2$ n'est pas premier : $p^2 + 1$ n'est jamais premier pour $p > 2$.

**Étape 3 — Conclure.**\nIl existe un seul nombre premier $p$ tel que $p^2 + 1$ soit premier, à savoir $p = 2$.

> **Conclusion.** Il existe $\boxed{1}$ nombre premier $p$ tel que $p^2 + 1$ soit premier.`,
    r`**Étape 1 — Étudier les propositions A et B.**\nA est fausse : $6$ n'est pas premier et possède quatre diviseurs positifs ($1, 2, 3, 6$).\nB est vraie : si $n \ge 2$ possède exactement trois diviseurs positifs, alors $n$ n'est pas premier. Il s'écrit donc $n = ab$ avec $2 \le a \le b$. Les nombres $1$, $a$, $b$ et $n$ sont des diviseurs positifs de $n$. Comme il n'y en a que trois, $a = b$ et les diviseurs sont $1$, $a$, $a^2$ : ainsi $n = a^2$. De plus $a$ n'a pas de diviseur $d$ avec $2 \le d < a$, sinon $d$ serait un quatrième diviseur de $n$. Donc $a$ est premier.

**Étape 2 — Réfuter C et D.**\nC est fausse : $9 = 3 \times 3$ est impair mais n'est pas premier. D est fausse : $143 = 11 \times 13$ n'est divisible par aucun nombre premier $p \le 10$ (ses seuls diviseurs premiers sont $11$ et $13$), pourtant $143$ n'est pas premier.

**Étape 3 — Conclure.**\nLa seule proposition vraie est B.

> **Conclusion.** La bonne réponse est la proposition B : « Si $n$ possède exactement trois diviseurs positifs, alors $n$ est le carré d'un nombre premier. »`,
    r`**Étape 1 — Tester $191$ et $201$.**\nPour $191$, on teste les nombres premiers $p$ tels que $p^2 \le 191$, soit $p \le 13$ : $2, 3, 5, 7, 11, 13$. $191$ est impair, $1 + 9 + 1 = 11$, ne finit pas par $5$, $7 \times 27 = 189$, $11 \times 17 = 187$, $13 \times 14 = 182$ et $13 \times 15 = 195$. Aucun ne divise $191$ : $191$ est premier.\n$201 = 3 \times 67$ n'est pas premier.

**Étape 2 — Tester $213$ et $199$.**\n$213 = 3 \times 71$ n'est pas premier.\nPour $199$, on teste $2, 3, 5, 7, 11, 13$ : impair, $1 + 9 + 9 = 19$, ne finit pas par $5$, $7 \times 28 = 196$, $11 \times 18 = 198$, $13 \times 15 = 195$. Aucun ne divise $199$ : $199$ est premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $191$ et $199$, propositions A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $191$ » et D : « $199$ ».`,
    r`**Étape 1 — Raisonner par l'absurde.**\nSupposons qu'un nombre premier $p$ s'écrive $p = ab$ avec $a > 1$ et $b > 1$.

**Étape 2 — Contredire la définition.**\nAlors $a$ est un diviseur positif de $p$, distinct de $1$ (car $a > 1$) et distinct de $p$ (car $b > 1$ donc $a < p$). Le nombre $p$ posséderait donc un diviseur positif autre que $1$ et lui-même, ce qui contredit la définition d'un nombre premier.

**Étape 3 — Conclure.**\nUn nombre premier ne peut pas être le produit de deux entiers strictement supérieurs à $1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Tester $p = 2$ et $p = 3$.**\nPour $p = 2$ : $p + 2 = 4$, qui n'est pas premier. Pour $p = 3$ : $p + 2 = 5$ est premier, mais $p + 6 = 9 = 3 \times 3$ n'est pas premier. Ni $2$, ni $3$ ne conviennent.

**Étape 2 — Tester $p = 5$.**\nPour $p = 5$ : $p + 2 = 7$ et $p + 6 = 11$. Les trois nombres $5$, $7$ et $11$ sont premiers : $5$ convient.

**Étape 3 — Conclure.**\nComme $5$ est le premier entier strictement supérieur à $3$ à être premier, et que $2$ et $3$ ne conviennent pas, le plus petit nombre premier $p$ cherché est $5$.

> **Conclusion.** Le plus petit nombre premier $p$ tel que $p$, $p + 2$ et $p + 6$ soient premiers est $\boxed{5}$.`,
  ],
  "2nde-arithmetique-p4-s1": [
    r`**Étape 1 — Écarter $0$ et $1$.**\n$0$ n'est pas premier car il possède une infinité de diviseurs positifs. $1$ n'est pas premier car il ne possède qu'un seul diviseur positif, lui-même. Ni $0$ ni $1$ n'a exactement deux diviseurs positifs.

**Étape 2 — Examiner $2$ et $3$.**\nLes diviseurs positifs de $2$ sont $1$ et $2$ : $2$ est premier. Les diviseurs positifs de $3$ sont $1$ et $3$ : $3$ est premier aussi.

**Étape 3 — Conclure.**\nLe plus petit nombre premier est donc $2$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Vérifier que $2$ est un nombre premier pair.**\n$2$ est pair (il est divisible par $2$) et possède exactement deux diviseurs positifs, $1$ et $2$ : c'est un nombre premier pair.

**Étape 2 — Montrer qu'aucun autre nombre pair n'est premier.**\nSoit $n$ un nombre pair supérieur à $2$. Alors $n = 2k$ avec $k \ge 2$. Le nombre $2$ divise $n$, est différent de $1$ et est différent de $n$ (car $n \ge 4$). Donc $n$ possède un diviseur autre que $1$ et lui-même : $n$ n'est pas premier.

**Étape 3 — Conclure.**\nLe seul nombre premier pair est $2$ : il en existe exactement un.

> **Conclusion.** Il existe $\boxed{1}$ nombre premier pair.`,
    r`**Étape 1 — Rappeler ce qu'est la division par $0$.**\nUn diviseur de $0$ est un entier $d$ tel que $0 = d \times k$ pour un certain entier $k$. Pour tout entier $d$, on a $0 = d \times 0$, donc tout entier $d \ne 0$ divise $0$.

**Étape 2 — Comparer à la définition.**\n$0$ possède donc une infinité de diviseurs positifs et non exactement deux. Il n'est pas premier.

**Étape 3 — Conclure.**\nL'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lister les nombres premiers inférieurs à $10$.**\n$2$, $3$, $5$ et $7$ sont premiers : pour chacun, les seuls diviseurs positifs sont $1$ et lui-même. Les nombres $4 = 2^2$, $6 = 2 \times 3$, $8 = 2^4$ et $9 = 3^2$ ne sont pas premiers, et $1$ ne l'est pas non plus.

**Étape 2 — Compter.**\nLa liste $2, 3, 5, 7$ contient $4$ nombres.

**Étape 3 — Conclure.**\nIl existe $4$ nombres premiers inférieurs à $10$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Justifier A et B.**\n$0$ n'est pas premier : tous les entiers non nuls le divisent, il a une infinité de diviseurs positifs. $1$ n'est pas premier : son seul diviseur positif est $1$. A et B sont vraies.

**Étape 2 — Justifier C.**\n$2$ est pair est premier (diviseurs $1$ et $2$). Si $n > 2$ est pair, alors $n = 2k$ avec $k \ge 2$, donc $2$ divise $n$ sans être égal à $1$ ni à $n$ : $n$ n'est pas premier. Donc $2$ est le seul nombre premier pair. C est vraie.

**Étape 3 — Réfuter D.**\n$9 = 3 \times 3$ est impair mais n'est pas premier : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $0$ n'est pas un nombre premier. », B : « $1$ n'est pas un nombre premier. » et C : « $2$ est le seul nombre premier pair. ».`,
    r`**Étape 1 — Utiliser la liste des nombres premiers inférieurs à $50$.**\nLes nombres premiers inférieurs à $50$ sont $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$, $43$ et $47$.

**Étape 2 — Compter.**\nEn les rangeant par tranches : $2, 3, 5, 7$ (quatre), $11, 13, 17, 19$ (quatre), $23, 29$ (deux), $31, 37$ (deux), $41, 43, 47$ (trois). Total : $4 + 4 + 2 + 2 + 3 = 15$.

**Étape 3 — Conclure.**\nIl existe $15$ nombres premiers inférieurs à $50$.

> **Conclusion.** Il existe $\boxed{15}$ nombres premiers inférieurs à $50$.`,
    r`**Étape 1 — Éliminer $57$, $87$ et $91$.**\n$57 = 3 \times 19$, $87 = 3 \times 29$ et $91 = 7 \times 13$ : ces trois nombres ne sont pas premiers.

**Étape 2 — Tester $89$.**\nPour $89$, il suffit de tester les diviseurs premiers $p$ tels que $p^2 \le 89$, soit $p \le 9$ : $2$, $3$, $5$, $7$. Le nombre $89$ est impair, la somme de ses chiffres vaut $17$ (non divisible par $3$), il ne se termine ni par $0$ ni par $5$, et $7 \times 12 = 84$, $7 \times 13 = 91$. Aucun de ces nombres ne divise $89$ : $89$ est premier.

**Étape 3 — Conclure.**\nSeul $89$ est premier, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $89$ ».`,
    r`**Étape 1 — Écarter $49$ et $48$.**\n$48$, $49$ et $50$ ne sont pas premiers : $48 = 2 \times 24$, $49 = 7 \times 7$ et $50 = 2 \times 25$.

**Étape 2 — Tester $47$.**\nPour $47$, on teste les diviseurs premiers $p$ tels que $p^2 \le 47$, soit $p \in \{2, 3, 5\}$ ($7^2 = 49 > 47$). Le nombre $47$ est impair, la somme de ses chiffres vaut $11$, il ne se termine pas par $0$ ou $5$. Aucun de $2$, $3$, $5$ ne le divise : $47$ est premier.

**Étape 3 — Conclure.**\nLe plus grand nombre premier inférieur à $50$ est $47$.

> **Conclusion.** Le plus grand nombre premier inférieur à $50$ est $\boxed{47}$.`,
    r`**Étape 1 — Vérifier la parité de $2$.**\n$2 = 2 \times 1$ est un nombre pair.

**Étape 2 — Vérifier que $2$ est premier.**\nLes seuls diviseurs positifs de $2$ sont $1$ et $2$. Il possède exactement deux diviseurs positifs, donc $2$ est premier.

**Étape 3 — Conclure.**\n$2$ est à la fois pair et premier : l'affirmation est vraie. C'est d'ailleurs le seul nombre premier pair.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier $31$ et $41$.**\n$31$ : on teste $2$, $3$ ($3 + 1 = 4$), $5$ ; et $7^2 = 49 > 31$, donc $31$ est premier.\n$41$ : on teste $2$, $3$ ($4 + 1 = 5$), $5$ ; et $7^2 = 49 > 41$, donc $41$ est premier.

**Étape 2 — Vérifier $49$ et $59$.**\n$49 = 7 \times 7$ n'est pas premier. Pour $59$, on teste $2$, $3$ ($5 + 9 = 14$), $5$, $7$ ($7 \times 8 = 56$, $7 \times 9 = 63$) ; et $7^2 = 49 \le 59 < 121 = 11^2$. Donc $59$ est premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $31$, $41$ et $59$, soit les propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $31$ », B : « $41$ » et D : « $59$ ».`,
    r`**Étape 1 — Compter par dizaines.**\nOn utilise la liste du cours : les nombres premiers inférieurs à $100$ sont au nombre de $25$. On peut les retrouver par tranches : $2, 3, 5, 7$ (quatre); $11, 13, 17, 19$ (quatre); $23, 29$ (deux); $31, 37$ (deux); $41, 43, 47$ (trois); $53, 59$ (deux); $61, 67$ (deux); $71, 73, 79$ (trois); $83, 89$ (deux); $97$ (un).

**Étape 2 — Sommer.**\n$4 + 4 + 2 + 2 + 3 + 2 + 2 + 3 + 2 + 1 = 25$.

**Étape 3 — Conclure.**\nIl existe $25$ nombres premiers inférieurs à $100$.

> **Conclusion.** Il existe $\boxed{25}$ nombres premiers inférieurs à $100$.`,
    r`**Étape 1 — Étudier $93$.**\nLa somme des chiffres de $93$ vaut $9 + 3 = 12$, divisible par $3$. Donc $93 = 3 \times 31$ et $93$ n'est pas premier.

**Étape 2 — Vérifier que $67$, $71$ et $79$ sont premiers.**\n$67$ : $\sqrt{67} < 9$, on teste $2, 3, 5, 7$ ; $67$ est impair, $6 + 7 = 13$, ne finit pas par $5$, $7 \times 9 = 63$ et $7 \times 10 = 70$ : premier.\n$71$ : on teste $2, 3, 5, 7$ ; $7 + 1 = 8$, $7 \times 10 = 70$ : premier.\n$79$ : on teste $2, 3, 5, 7$ ; $7 + 9 = 16$, $7 \times 11 = 77$ : premier.

**Étape 3 — Conclure.**\nLe seul nombre non premier est $93$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $93$ ».`,
    r`**Étape 1 — Lister les nombres premiers inférieurs à $20$.**\nOn teste les entiers de $2$ à $19$. Les nombres $4, 6, 8, 10, 12, 14, 16, 18$ sont pairs et supérieurs à $2$ : ils ne sont pas premiers. Les nombres $9 = 3^2$ et $15 = 3 \times 5$ sont divisibles par $3$. Enfin $1$ n'est pas premier. Les nombres premiers inférieurs à $20$ sont donc $2$, $3$, $5$, $7$, $11$, $13$, $17$ et $19$, soit $8$ nombres.

**Étape 2 — Repérer les nombres impairs.**\nParmi eux, seul $2$ est pair. Tous les autres sont impairs : $3$, $5$, $7$, $11$, $13$, $17$, $19$.

**Étape 3 — Compter.**\nIl y en a $8 - 1 = 7$.

> **Conclusion.** Il y a $\boxed{7}$ nombres premiers impairs inférieurs à $20$.`,
    r`**Étape 1 — Écrire un entier pair supérieur à $2$.**\nSoit $n$ un entier pair avec $n > 2$. Alors $n = 2k$ pour un entier $k$, et comme $n > 2$, on a $k \ge 2$.

**Étape 2 — Exhiber un diviseur autre que $1$ et $n$.**\nLe nombre $2$ divise $n$. De plus $2 \ne 1$ et $2 \ne n$ puisque $n \ge 4$. Ainsi $n$ possède un diviseur positif distinct de $1$ et de lui-même : $n$ n'est pas premier.

**Étape 3 — Conclure.**\nL'affirmation est vraie : le seul nombre premier pair est $2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester $83$ et $91$.**\nPour $83$ : $\sqrt{83} < 10$, on teste $2, 3, 5, 7$ ; $8 + 3 = 11$, ne finit pas par $5$, $7 \times 11 = 77$ et $7 \times 12 = 84$ : $83$ est premier.\n$91 = 7 \times 13$ n'est pas premier.

**Étape 2 — Tester $97$ et $99$.**\n$99 = 9 \times 11$ n'est pas premier. Pour $97$ : $\sqrt{97} < 10$, on teste $2, 3, 5, 7$ ; $9 + 7 = 16$, ne finit pas par $5$, $7 \times 13 = 91$ et $7 \times 14 = 98$ : $97$ est premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $83$ et $97$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $83$ » et C : « $97$ ».`,
    r`**Étape 1 — Recenser les nombres inférieurs à $100$ se terminant par $9$.**\nCe sont $9$, $19$, $29$, $39$, $49$, $59$, $69$, $79$, $89$ et $99$.

**Étape 2 — Éliminer les nombres composés.**\n$9 = 3^2$, $39 = 3 \times 13$, $49 = 7^2$, $69 = 3 \times 23$ et $99 = 9 \times 11$ ne sont pas premiers.

**Étape 3 — Vérifier les survivants.**\n$19$, $29$, $59$, $79$ et $89$ sont premiers : on le vérifie en testant les diviseurs premiers $p$ tels que $p^2 \le n$ ($2, 3, 5$ pour $19$ et $29$ ; $2, 3, 5, 7$ pour $59$, $79$ et $89$). Il y en a donc exactement $5$.

> **Conclusion.** Il existe $\boxed{5}$ nombres premiers inférieurs à $100$ dont le chiffre des unités est $9$.`,
    r`**Étape 1 — Réfuter A et B.**\nA est fausse : $2$ est le seul nombre premier pair, car tout pair $n > 2$ s'écrit $n = 2k$ avec $k \ge 2$ et est divisible par $2$. B est fausse : $9$ est impair et n'est pas premier.

**Étape 2 — Réfuter C.**\nLe seul nombre premier pair est $2$, donc la seule somme de deux nombres premiers pairs est $2 + 2 = 4$, qui n'est pas premier. C est fausse.

**Étape 3 — Justifier D.**\nSoit $p$ un nombre premier supérieur à $2$. Alors $p$ est impair (sinon $p = 2k$ avec $k \ge 2$ serait divisible par $2$). Tout entier impair s'écrit $p = 2k + 1$ pour un entier $k$. Comme $p \ge 3$, on a $2k + 1 \ge 3$, donc $k \ge 1$ : $k$ est un entier naturel non nul. D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Tout nombre premier supérieur à $2$ s'écrit $2k + 1$ avec $k$ un entier naturel non nul. »`,
    r`**Étape 1 — Tester les entiers qui suivent $50$.**\n$51 = 3 \times 17$ n'est pas premier. $52$ est pair et supérieur à $2$, donc n'est pas premier.

**Étape 2 — Tester $53$.**\nPour $53$, on teste les diviseurs premiers $p$ tels que $p^2 \le 53$, soit $p \in \{2, 3, 5, 7\}$ (car $7^2 = 49 \le 53 < 121 = 11^2$). $53$ est impair, la somme de ses chiffres vaut $8$, il ne se termine pas par $0$ ou $5$, et $7 \times 7 = 49$, $7 \times 8 = 56$. Aucun de ces nombres ne divise $53$ : $53$ est premier.

**Étape 3 — Conclure.**\nLe plus petit nombre premier strictement supérieur à $50$ est donc $53$.

> **Conclusion.** Le plus petit nombre premier strictement supérieur à $50$ est $\boxed{53}$.`,
    r`**Étape 1 — Vérifier que $2$ et $3$ conviennent.**\n$2$ et $3$ sont premiers et se suivent : ce sont deux nombres premiers consécutifs.

**Étape 2 — Montrer qu'il n'y en a pas d'autres.**\nSoit $p$ et $p + 1$ deux entiers consécutifs supérieurs ou égaux à $2$. L'un des deux est pair. Si $p \ge 3$, alors l'entier pair parmi $p$ et $p + 1$ est supérieur ou égal à $4$ : il n'est pas premier. Ainsi, pour $p \ge 3$, $p$ et $p + 1$ ne peuvent pas être tous les deux premiers.

**Étape 3 — Conclure.**\nLa seule paire de nombres premiers consécutifs est donc $2$ et $3$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Lister les nombres de $70$ à $79$.**\nCe sont $70$, $71$, $72$, $73$, $74$, $75$, $76$, $77$, $78$ et $79$.

**Étape 2 — Éliminer les nombres composés.**\n$70$, $72$, $74$, $76$, $78$ sont pairs et supérieurs à $2$. $75 = 3 \times 25$ est divisible par $3$ et par $5$. $77 = 7 \times 11$.

**Étape 3 — Vérifier les survivants.**\n$71$, $73$ et $79$ sont premiers : on teste $2, 3, 5, 7$ (car $7^2 = 49 \le 79 < 121 = 11^2$) ; aucun de ces nombres ne les divise. Il y a donc $3$ nombres premiers dont le chiffre des dizaines est $7$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
  ],
  "2nde-arithmetique-p4-s2": [
    r`**Étape 1 — Énoncer le lemme.**\nPour tout entier $n \ge 2$, considérons l'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$. Il est non vide car il contient $n$. Soit $p$ son plus petit élément. Si $p$ n'était pas premier, il s'écrirait $p = ab$ avec $1 < a < p$ ; alors $a$ diviserait $n$ et $2 \le a < p$, contredisant la minimalité de $p$. Donc $p$ est premier : $n$ possède au moins un diviseur premier.

**Étape 2 — Éliminer les autres propositions.**\nB est fausse : $6$ possède deux diviseurs premiers distincts, $2$ et $3$. C est fausse : $9$ est impair et possède le diviseur premier $3$. D est fausse : un diviseur positif de $n$ ne peut pas dépasser $n$.

**Étape 3 — Conclure.**\nLa seule affirmation toujours vraie est A.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ possède au moins un diviseur premier. »`,
    r`**Étape 1 — Écarter $2$.**\nLe nombre $15$ est impair, donc $2$ ne le divise pas.

**Étape 2 — Tester $3$.**\nLa somme des chiffres de $15$ vaut $1 + 5 = 6$, qui est divisible par $3$. Donc $3$ divise $15$, avec $15 = 3 \times 5$. Comme $3$ est un nombre premier, $3$ est un diviseur premier de $15$.

**Étape 3 — Conclure.**\nAucun nombre premier plus petit que $3$ (seul candidat : $2$) ne divise $15$. Le plus petit diviseur premier de $15$ est donc $3$.

> **Conclusion.** Le plus petit diviseur premier de $15$ est $\boxed{3}$.`,
    r`**Étape 1 — Relire la preuve du lemme.**\nPour $n \ge 2$, l'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$ est non vide (il contient $n$). Son plus petit élément $p$ est nécessairement premier : sinon $p = ab$ avec $1 < a < p$, et $a$ serait un diviseur de $n$ plus petit que $p$ et supérieur ou égal à $2$, ce qui est absurde.

**Étape 2 — Appliquer à un exemple.**\nPour $n = 12$, les diviseurs supérieurs ou égaux à $2$ sont $2, 3, 4, 6, 12$ ; le plus petit est $2$, qui est premier. Pour $n = 49$, ce plus petit élément est $7$, qui est premier.

**Étape 3 — Conclure.**\nLe lemme est donc vrai pour tout entier $n \ge 2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écarter $1$ et $49$.**\n$1$ n'est pas premier. $49$ n'est pas premier non plus, car $49 = 7 \times 7$ possède le diviseur $7$ distinct de $1$ et de $49$.

**Étape 2 — Tester $7$ et $11$.**\nOn a $49 = 7 \times 7$, donc $7$ divise $49$. Le nombre $7$ est premier (ses seuls diviseurs positifs sont $1$ et $7$), c'est donc un diviseur premier de $49$. En revanche $11$ ne divise pas $49$ ($11 \times 4 = 44$, $11 \times 5 = 55$).

**Étape 3 — Conclure.**\nLe plus petit diviseur premier de $49$ est $7$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Décomposer $60$ en facteurs.**\nOn a $60 = 2 \times 30 = 2 \times 2 \times 15 = 2^2 \times 3 \times 5$. Les diviseurs premiers de $60$ sont donc $2$, $3$ et $5$.

**Étape 2 — Vérifier chaque proposition.**\n$2$ divise $60$ et $2$ est premier : A vraie. $3$ divise $60$ et $3$ est premier : B vraie. $5$ divise $60$ et $5$ est premier : C vraie. Enfin $6$ divise bien $60$ ($60 = 6 \times 10$), mais $6$ n'est pas premier ($6 = 2 \times 3$) : $6$ est un diviseur de $60$, pas un diviseur premier. D est fausse.

**Étape 3 — Conclure.**\nLes diviseurs premiers de $60$ parmi les propositions sont $2$, $3$ et $5$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2$ », B : « $3$ » et C : « $5$ ».`,
    r`**Étape 1 — Écarter $2$, $3$ et $5$.**\n$91$ est impair, donc $2$ ne le divise pas. La somme de ses chiffres vaut $9 + 1 = 10$, non divisible par $3$. Il ne se termine ni par $0$ ni par $5$, donc $5$ ne le divise pas.

**Étape 2 — Tester $7$.**\nOn a $7 \times 13 = 91$, donc $7$ divise $91$. Comme $7$ est premier, c'est un diviseur premier de $91$.

**Étape 3 — Conclure.**\nLes nombres premiers plus petits que $7$ ($2$, $3$, $5$) ne divisent pas $91$. Le plus petit diviseur premier de $91$ est donc $7$.

> **Conclusion.** Le plus petit diviseur premier de $91$ est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler le début de la preuve du lemme.**\nL'ensemble des diviseurs de $n$ supérieurs ou égaux à $2$ est non vide (il contient $n$). On note $p$ son plus petit élément. Supposons que $p$ ne soit pas premier.

**Étape 2 — Utiliser la minimalité de $p$.**\nAlors $p$ possède un diviseur $a$ tel que $1 < a < p$. Comme $a$ divise $p$ et que $p$ divise $n$, la transitivité de la divisibilité donne que $a$ divise $n$. Mais $2 \le a < p$, ce qui contredit le fait que $p$ est le plus petit diviseur de $n$ supérieur ou égal à $2$.

**Étape 3 — Conclure.**\nL'hypothèse est absurde : $p$ est premier. C'est exactement l'argument de la proposition A. Les propositions B, C et D ne sont pas des raisons valables : $p$ pourrait être $2$ (pair), et le fait que $p$ divise $n$ ou que $n$ soit premier ne prouve rien.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que si $p = ab$ avec $1 < a < p$, alors $a$ divise $n$ et contredit la minimalité de $p$. »`,
    r`**Étape 1 — Décomposer $42$.**\nOn a $42 = 2 \times 21 = 2 \times 3 \times 7$. Les diviseurs premiers de $42$ sont $2$, $3$ et $7$.

**Étape 2 — Vérifier que ce sont les seuls.**\nTout diviseur premier de $42$ figure dans sa décomposition en produit de facteurs premiers : $42 = 2 \times 3 \times 7$. Les nombres $2$, $3$ et $7$ sont premiers, et aucun autre nombre premier ne divise $42$.

**Étape 3 — Conclure.**\nLe plus grand diviseur premier de $42$ est $7$.

> **Conclusion.** Le plus grand diviseur premier de $42$ est $\boxed{7}$.`,
    r`**Étape 1 — Lister les diviseurs positifs de $8$.**\nOn a $8 = 2^3$. Ses diviseurs positifs sont $1$, $2$, $4$ et $8$.

**Étape 2 — Reconnaître les diviseurs premiers.**\nParmi $1$, $2$, $4$, $8$ : $1$ n'est pas premier ; $2$ est premier ; $4 = 2^2$ et $8 = 2^3$ ne sont pas premiers. Le seul diviseur premier de $8$ est donc $2$.

**Étape 3 — Conclure.**\nPlus généralement, si un nombre premier $q$ divise $2^3$, alors $q = 2$. La réponse est donc $2$.

> **Conclusion.** Le seul diviseur premier de $8$ est $\boxed{2}$.`,
    r`**Étape 1 — Justifier A et B.**\nA est le lemme : tout entier $n \ge 2$ possède au moins un diviseur premier. B est le contenu de la preuve : le plus petit diviseur de $n$ supérieur ou égal à $2$ est premier, car s'il s'écrivait $ab$ avec $1 < a < p$, le nombre $a$ serait un diviseur de $n$ plus petit que $p$. A et B sont vraies.

**Étape 2 — Réfuter C.**\n$n = 8$ possède pour seul diviseur premier $2$, qui est pair : C est fausse.

**Étape 3 — Justifier D.**\nSi $n \ge 2$ n'est pas premier, il s'écrit $n = ab$ avec $2 \le a \le b$. Le lemme appliqué à $a$ fournit un diviseur premier $p$ de $a$. Alors $p$ divise $n$ et $p \le a < n$ (car $b \ge 2$). D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Tout entier $n \ge 2$ possède au moins un diviseur premier. », B : « Le plus petit diviseur supérieur ou égal à $2$ d'un entier $n \ge 2$ est un nombre premier. » et D : « Si $n \ge 2$ n'est pas premier, alors $n$ possède un diviseur premier strictement inférieur à $n$. ».`,
    r`**Étape 1 — Écarter les petits nombres premiers.**\n$323$ est impair, donc $2$ ne le divise pas. La somme de ses chiffres vaut $3 + 2 + 3 = 8$, non divisible par $3$. Il ne se termine pas par $0$ ou $5$, donc $5$ ne le divise pas. Pour $7$ : $7 \times 46 = 322$, reste $1$. Pour $11$ : $11 \times 29 = 319$, reste $4$. Pour $13$ : $13 \times 24 = 312$ et $13 \times 25 = 325$, donc $13$ ne divise pas $323$.

**Étape 2 — Tester $17$.**\nOn a $17 \times 19 = 17 \times 20 - 17 = 340 - 17 = 323$. Donc $17$ divise $323$, et $17$ est premier.

**Étape 3 — Conclure.**\nAucun nombre premier inférieur à $17$ ne divise $323$ : le plus petit diviseur premier de $323$ est $17$.

> **Conclusion.** Le plus petit diviseur premier de $323$ est $\boxed{17}$.`,
    r`**Étape 1 — Décomposer $210$ en facteurs premiers.**\nOn a $210 = 21 \times 10 = 3 \times 7 \times 2 \times 5 = 2 \times 3 \times 5 \times 7$.

**Étape 2 — Lister les diviseurs premiers.**\nLes nombres $2$, $3$, $5$ et $7$ sont premiers et divisent $210$. Ce sont les seuls : tout diviseur premier de $210$ doit apparaître dans sa décomposition en facteurs premiers.

**Étape 3 — Compter.**\nIl y a $4$ diviseurs premiers distincts : $2$, $3$, $5$ et $7$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Traduire la condition.**\nSi le plus petit diviseur premier de $n$ est $5$, alors $n$ est divisible par $5$, mais $n$ n'est divisible ni par $2$, ni par $3$. En particulier $n$ est un multiple de $5$ plus grand que $5$ (car $n$ est composé) et il n'est pas divisible par $2$ ni par $3$.

**Étape 2 — Chercher le plus petit candidat.**\nLes multiples de $5$ supérieurs à $5$ sont $10, 15, 20, 25, 30, \ldots$. Les nombres $10$ et $20$ sont pairs ; $15$ et $30$ sont divisibles par $3$. Le premier qui n'est divisible ni par $2$ ni par $3$ est $25 = 5 \times 5$.

**Étape 3 — Vérifier.**\n$25$ est composé, son plus petit diviseur premier est bien $5$ (ses diviseurs premiers se réduisent à $5$). C'est donc le plus petit entier composé demandé.

> **Conclusion.** Le plus petit entier composé dont le plus petit diviseur premier est $5$ est $\boxed{25}$.`,
    r`**Étape 1 — Rappeler les diviseurs d'un nombre premier.**\nSoit $p$ un nombre premier. Par définition, $p$ possède exactement deux diviseurs positifs : $1$ et $p$.

**Étape 2 — Chercher un diviseur premier autre que $p$.**\nUn diviseur premier $q$ de $p$ est un diviseur positif de $p$ qui est premier. Il vaut donc $1$ ou $p$. Or $1$ n'est pas premier, donc $q = p$. Il n'existe aucun diviseur premier de $p$ autre que $p$ lui-même.

**Étape 3 — Conclure.**\nLa réponse est donc non : le seul diviseur premier d'un nombre premier $p$ est $p$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**\nMontrons par récurrence forte sur $n \ge 2$ que tout entier $n$ s'écrit comme produit de nombres premiers. Si $n$ est premier, c'est un produit à un seul facteur. Sinon $n = ab$ avec $2 \le a, b < n$ ; par hypothèse de récurrence, $a$ et $b$ sont chacun produits de nombres premiers, donc $n = ab$ aussi. A est vraie.

**Étape 2 — Justifier B et D.**\nB est exactement la preuve du lemme : si $p$ est le plus petit diviseur de $n$ supérieur ou égal à $2$ et si $p = ab$ avec $1 < a < p$, alors $a$ divise $n$, ce qui contredit la minimalité de $p$. D est l'énoncé du lemme. B et D sont vraies.

**Étape 3 — Réfuter C.**\n$12 = 2^2 \times 3$ a pour seuls diviseurs premiers $2$ et $3$, mais $12 \ne 6$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Tout entier $n \ge 2$ s'écrit comme produit de nombres premiers. », B : « Le plus petit diviseur strictement supérieur à $1$ d'un entier $n \ge 2$ est premier. » et D : « Tout entier $n \ge 2$ possède au moins un diviseur premier. ».`,
    r`**Étape 1 — Analyser la condition.**\nSi le plus petit diviseur premier de $n$ est $7$, alors $n$ est divisible par $7$ mais n'est divisible ni par $2$, ni par $3$, ni par $5$. De plus $n$ est composé, donc $n > 7$ et $n$ s'écrit $n = 7 \times k$ avec $k \ge 2$.

**Étape 2 — Chercher le plus petit candidat.**\nLe plus petit multiple de $7$ strictement supérieur à $7$ est $14$, mais $14$ est pair (plus petit diviseur premier $2$). Vient ensuite $21 = 7 \times 3$, divisible par $3$, puis $28$ (pair), $35 = 7 \times 5$ (divisible par $5$), $42$ (pair). Le suivant est $49 = 7 \times 7$.

**Étape 3 — Vérifier.**\n$49$ est composé et ses seuls diviseurs premiers se réduisent à $7$ : son plus petit diviseur premier est bien $7$. C'est le plus petit entier composé satisfaisant la condition.

> **Conclusion.** Le plus petit entier composé dont le plus petit diviseur premier est $7$ est $\boxed{49}$.`,
    r`**Étape 1 — Écarter $2$.**\nLe nombre $1023$ est impair, donc $2$ ne le divise pas.

**Étape 2 — Tester $3$.**\nLa somme des chiffres de $1023$ vaut $1 + 0 + 2 + 3 = 6$, qui est divisible par $3$. Donc $3$ divise $1023$. On peut vérifier : $1023 = 3 \times 341$.

**Étape 3 — Conclure.**\nLe nombre $3$ est premier et divise $1023$, et aucun nombre premier plus petit que $3$ (seul candidat : $2$) ne divise $1023$. Le plus petit diviseur premier de $1023$ est donc $3$.

> **Conclusion.** Le plus petit diviseur premier de $1023$ est $\boxed{3}$.`,
    r`**Étape 1 — Caractériser les diviseurs premiers de $100!$.**\nComme $100! = 1 \times 2 \times \cdots \times 100$, tout nombre premier $p \le 100$ figure parmi les facteurs, donc divise $100!$. Réciproquement, si un nombre premier $q$ divise le produit $1 \times 2 \times \cdots \times 100$, il divise l'un des facteurs $k \le 100$, donc $q \le k \le 100$. Les diviseurs premiers de $100!$ sont donc exactement les nombres premiers inférieurs ou égaux à $100$.

**Étape 2 — Compter ces nombres premiers.**\nLa liste est $2, 3, 5, 7$, puis $11, 13, 17, 19$, puis $23, 29$, puis $31, 37$, puis $41, 43, 47$, puis $53, 59$, puis $61, 67$, puis $71, 73, 79$, puis $83, 89$, puis $97$.

**Étape 3 — Sommer.**\n$4 + 4 + 2 + 2 + 3 + 2 + 2 + 3 + 2 + 1 = 25$. Le nombre $100!$ possède donc $25$ diviseurs premiers distincts.

> **Conclusion.** Le nombre $100!$ possède $\boxed{25}$ diviseurs premiers distincts.`,
    r`**Étape 1 — Vérifier $n = 24$.**\nOn a $24 = 2^3 \times 3$, $25 = 5^2$, $26 = 2 \times 13$ et $27 = 3^3$. Les quatre entiers $24$, $25$, $26$, $27$ sont donc composés.

**Étape 2 — Montrer qu'aucun entier plus petit ne convient.**\nLes nombres premiers inférieurs à $24$ sont $2, 3, 5, 7, 11, 13, 17, 19, 23$. Entre deux nombres premiers consécutifs, les seules suites d'entiers composés sont : $8, 9, 10$ (entre $7$ et $11$), $14, 15, 16$ (entre $13$ et $17$) et $20, 21, 22$ (entre $19$ et $23$). Ces suites ont au plus $3$ termes. Toute suite de $4$ entiers consécutifs commençant avant $24$ contient donc l'un des nombres premiers de la liste.

**Étape 3 — Conclure.**\nLe plus petit entier $n$ tel que $n$, $n+1$, $n+2$, $n+3$ soient tous composés est donc $24$.

> **Conclusion.** Le plus petit entier $n$ tel que $n$, $n + 1$, $n + 2$ et $n + 3$ soient tous composés est $\boxed{24}$.`,
    r`**Étape 1 — Étudier les propositions A et B.**\nSi $n$ est premier, alors $p = n$ (le seul diviseur premier de $n$ est $n$ lui-même). Alors $p^2 = n^2 > n$ pour $n \ge 2$, et $p = n > \sqrt{n}$. Les propositions A ($p^2 \le n$) et B ($p \le \sqrt{n}$) sont donc fausses en général, comme le montre $n = 7$.

**Étape 2 — Étudier la proposition C.**\nSi $n$ est composé, alors $p < n$ : en effet $n = ab$ avec $2 \le a, b < n$, et $a$ possède un diviseur premier $q \le a < n$, donc $p \le q < n$. C est fausse (par exemple $n = 6$, $p = 2$).

**Étape 3 — Démontrer la proposition D.**\nSupposons $n$ composé : $n = ab$ avec $2 \le a \le b$. Le nombre $a \ge 2$ possède un diviseur premier $q \le a$ (lemme). Alors $q$ divise $n$, donc $p \le q$ par minimalité de $p$. Ainsi $p \le q \le a \le b$, d'où $p^2 \le ab = n$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Si $n$ est composé, alors $p^2 \le n$. »`,
  ],
  "2nde-arithmetique-p4-s3": [
    r`**Étape 1 — Énoncer le théorème.**\nLe test de primalité affirme qu'un entier $n \ge 2$ est composé si et seulement s'il possède un diviseur premier $p$ tel que $p \le \sqrt{n}$. En pratique, pour savoir si $n$ est premier, il suffit donc de tester les diviseurs premiers $p$ tels que $p^2 \le n$.

**Étape 2 — Comprendre la condition $p^2 \le n$.**\nLa condition $p \le \sqrt{n}$ équivaut, pour des nombres positifs, à $p^2 \le n$. Si $n = ab$ avec $2 \le a \le b$, alors $a^2 \le ab = n$, donc le plus petit facteur $a$ vérifie $a \le \sqrt{n}$.

**Étape 3 — Conclure.**\nLa bonne condition est $p^2 \le n$, proposition B. Tester tous les $p \le n$ (A) ou $p \le n/2$ (C) fonctionne mais n'est pas la condition d'arrêt du théorème ; $p^2 \ge n$ (D) ne teste que les grands nombres, ce qui ne prouve rien.

> **Conclusion.** La bonne réponse est la proposition B : « $p^2 \le n$ ».`,
    r`**Étape 1 — Écarter $11$ et les nombres plus grands.**\nOn a $11^2 = 121 > 97$. Tout nombre premier $p \ge 11$ vérifie donc $p^2 \ge 121 > 97$ : il ne faut pas le tester.

**Étape 2 — Vérifier $7$.**\nOn a $7^2 = 49 \le 97$ et $7$ est premier. Ainsi $7$ fait partie des nombres premiers à tester.

**Étape 3 — Conclure.**\nLes nombres premiers à tester sont $2$, $3$, $5$ et $7$ : le plus grand est $7$.

> **Conclusion.** Le plus grand nombre premier à tester pour $97$ est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier la borne du théorème.**\nPour $n = 97$, on a $9^2 = 81 \le 97 < 121 = 11^2$. Donc les nombres premiers $p$ tels que $p^2 \le 97$ sont ceux qui vérifient $p \le 9$, c'est-à-dire $2$, $3$, $5$ et $7$.

**Étape 2 — Vérifier qu'aucun ne divise $97$.**\n$97$ est impair, donc $2$ ne le divise pas. La somme de ses chiffres vaut $9 + 7 = 16$, non divisible par $3$. Il ne se termine ni par $0$ ni par $5$. Enfin $7 \times 13 = 91$ et $7 \times 14 = 98$, donc $7$ ne divise pas $97$.

**Étape 3 — Conclure.**\nD'après le théorème, si $97$ était composé, il aurait un diviseur premier $p \le \sqrt{97}$. Aucun des nombres $2, 3, 5, 7$ ne divise $97$, donc $97$ est premier. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester $3$.**\nLa somme des chiffres de $87$ vaut $8 + 7 = 15$, qui est divisible par $3$. Donc $3$ divise $87$, avec $87 = 3 \times 29$.

**Étape 2 — Conclure que $87$ n'est pas premier.**\n$87$ possède le diviseur $3$, distinct de $1$ et de $87$ : $87$ n'est donc pas un nombre premier.

**Étape 3 — Éliminer les autres propositions.**\n$87$ est impair donc $2$ ne le divise pas ; il n'est pas divisible par $7$ ($7 \times 12 = 84$, $7 \times 13 = 91$) ni par $11$ ($11 \times 7 = 77$, $11 \times 8 = 88$). La bonne raison est la divisibilité par $3$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Non, il est divisible par $3$. ».`,
    r`**Étape 1 — Tester $61$ et $87$.**\n$61$ : $\sqrt{61} < 8$, on teste $2$, $3$ ($6 + 1 = 7$), $5$ et $7$ ($7 \times 8 = 56$, $7 \times 9 = 63$) : aucun ne divise, donc $61$ est premier.\n$87 = 3 \times 29$ n'est pas premier.

**Étape 2 — Tester $91$ et $97$.**\n$91 = 7 \times 13$ n'est pas premier.\n$97$ : $\sqrt{97} < 10$, on teste $2$, $3$ ($9 + 7 = 16$), $5$ et $7$ ($7 \times 13 = 91$, $7 \times 14 = 98$) : aucun ne divise, donc $97$ est premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $61$ et $97$, propositions A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $61$ » et D : « $97$ ».`,
    r`**Étape 1 — Énoncer le théorème.**\nSi $n$ est composé, alors $n = ab$ avec $2 \le a \le b$. Le nombre $a$ possède un diviseur premier $p \le a$, et $p$ divise $n$. Comme $a^2 \le ab = n$, on a $p \le a \le \sqrt{n}$. Réciproquement, si un diviseur premier $p$ de $n$ vérifie $p \le \sqrt{n}$, alors $p \le \sqrt{n} < n$ pour $n \ge 2$, donc $n$ n'est pas premier.

**Étape 2 — Éliminer les autres propositions.**\nB : $p = n$ est le cas où $n$ est premier, pas composé. C : $p \le n/3$ suffirait parfois, mais ce n'est pas la condition générale du théorème (par exemple $n = 15$, $p = 5$ et $5 > 15/3$).

**Étape 3 — Conclure.**\nLa bonne réponse est la proposition D : « $p \le \sqrt{n}$ ».

> **Conclusion.** La bonne réponse est la proposition D : « $p \le \sqrt{n}$ ».`,
    r`**Étape 1 — Tester les carrés des nombres premiers.**\nOn calcule les carrés des nombres premiers successifs : $2^2 = 4$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$, $11^2 = 121$.

**Étape 2 — Comparer à $100$.**\nOn a $7^2 = 49 \le 100$ et $11^2 = 121 > 100$. Les nombres premiers $p$ tels que $p^2 \le 100$ sont $2, 3, 5, 7$ ; $11$ est le premier à avoir $p^2 > 100$.

**Étape 3 — Conclure.**\nLe plus petit nombre premier $p$ tel que $p^2 > 100$ est $11$.

> **Conclusion.** Le plus petit nombre premier tel que $p^2 > 100$ est $\boxed{11}$.`,
    r`**Étape 1 — Encadrer $143$ par des carrés.**\nOn a $11^2 = 121 \le 143$ et $13^2 = 169 > 143$. Donc les nombres premiers $p$ vérifiant $p^2 \le 143$ sont ceux tels que $p \le 11$.

**Étape 2 — Lister ces nombres premiers.**\nCe sont $2$, $3$, $5$, $7$ et $11$.

**Étape 3 — Conclure.**\nLe plus grand nombre premier à tester est $11$. On observe d'ailleurs que $143 = 11 \times 13$ n'est pas premier : le test aurait permis de le démontrer dès la division par $11$.

> **Conclusion.** Le plus grand nombre premier à tester pour $143$ est $\boxed{11}$.`,
    r`**Étape 1 — Chercher un diviseur de $91$.**\nOn teste les nombres premiers $p$ tels que $p^2 \le 91$, c'est-à-dire $p \le 9$ : $2$, $3$, $5$, $7$.

**Étape 2 — Trouver le diviseur.**\n$91$ est impair ; somme des chiffres $9 + 1 = 10$ ; il ne se termine pas par $5$. En revanche $91 = 7 \times 13$ : $7$ divise $91$.

**Étape 3 — Conclure.**\n$91$ possède un diviseur $7$ autre que $1$ et lui-même : $91$ n'est pas premier. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester $101$ et $111$.**\nPour $101$ : $\sqrt{101} \approx 10$, on teste $2$, $3$ ($1 + 0 + 1 = 2$), $5$, $7$ ($7 \times 14 = 98$, $7 \times 15 = 105$) : aucun ne divise, donc $101$ est premier.\n$111 = 3 \times 37$ n'est pas premier.

**Étape 2 — Tester $121$ et $131$.**\n$121 = 11 \times 11$ n'est pas premier.\nPour $131$ : $\sqrt{131} \approx 11{,}4$, on teste $2$, $3$ ($1 + 3 + 1 = 5$), $5$, $7$ ($7 \times 18 = 126$, $7 \times 19 = 133$) et $11$ ($11 \times 11 = 121$, $11 \times 12 = 132$) : aucun ne divise, donc $131$ est premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $101$ et $131$, propositions A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $101$ » et D : « $131$ ».`,
    r`**Étape 1 — Encadrer $197$ par des carrés.**\nOn a $13^2 = 169 \le 197$ et $17^2 = 289 > 197$. De plus $14^2 = 196 \le 197 < 225 = 15^2$, donc $\sqrt{197} \approx 14{,}04$.

**Étape 2 — Lister les nombres premiers à tester.**\nLes nombres premiers $p$ tels que $p^2 \le 197$ sont ceux tels que $p \le 14$ (car $p$ premier ne peut pas être $14$) : $2$, $3$, $5$, $7$, $11$, $13$.

**Étape 3 — Conclure.**\nLe plus grand d'entre eux est $13$. On peut vérifier que $197$ est bien premier : aucun de ces six nombres ne le divise.

> **Conclusion.** Le plus grand nombre premier à tester pour $197$ est $\boxed{13}$.`,
    r`**Étape 1 — Justifier A.**\nC'est la contraposée du théorème : si $n \ge 2$ était composé, il posséderait un diviseur premier $p \le \sqrt{n}$, c'est-à-dire tel que $p^2 \le n$. Donc si aucun nombre premier $p$ tel que $p^2 \le n$ ne divise $n$, alors $n$ est premier. A est vraie.

**Étape 2 — Réfuter B et C.**\nB est fausse : le théorème permet de s'arrêter à $\sqrt{n}$, inutile de tester jusqu'à $n - 1$. C est fausse : si $n$ a un diviseur $d$ tel que $2 \le d \le \sqrt{n}$, alors $n = d \times (n/d)$ avec $n/d \ge \sqrt{n} \ge 2$, donc $n$ est composé, pas premier.

**Étape 3 — Réfuter D.**\nD est fausse : le théorème assure l'existence d'un diviseur premier $p \le \sqrt{n}$, pas $p \ge \sqrt{n}$. Par exemple $n = 6$ est composé et ses diviseurs premiers $2$ et $3$ vérifient $2 < \sqrt{6} < 3$.

> **Conclusion.** La bonne réponse est la proposition A : « Si $n$ n'est divisible par aucun nombre premier $p$ tel que $p^2 \le n$, alors $n$ est premier. »`,
    r`**Étape 1 — Tester $2$.**\n$97$ est impair, donc $2$ ne divise pas $97$.

**Étape 2 — Tester $3$, $5$ et $7$.**\nLa somme des chiffres de $97$ vaut $9 + 7 = 16$, non divisible par $3$, donc $3$ ne divise pas $97$. Le nombre $97$ ne se termine ni par $0$ ni par $5$, donc $5$ ne le divise pas. Enfin $7 \times 13 = 91$ et $7 \times 14 = 98$, donc $7$ ne le divise pas non plus.

**Étape 3 — Conclure.**\nAucun des quatre nombres premiers $2$, $3$, $5$, $7$ ne divise $97$ : il y en a $0$.

> **Conclusion.** Aucun de ces nombres premiers ne divise $97$ : la réponse est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le théorème.**\nLe théorème affirme qu'un entier $n \ge 2$ est composé si et seulement s'il possède un diviseur premier $p$ tel que $p \le \sqrt{n}$.

**Étape 2 — Raisonner dans le bon sens.**\nIci, on suppose que $n \ge 2$ possède un diviseur premier $p$ tel que $p \le \sqrt{n}$. Pour $n \ge 2$, on a $\sqrt{n} < n$ (car $n^2 > n$ pour $n \ge 2$). Donc $p < n$ et $p \ge 2$. Ainsi $p$ est un diviseur de $n$ distinct de $1$ et de $n$ : $n$ n'est pas premier.

**Étape 3 — Conclure.**\nL'implication est vraie : c'est le sens réciproque du test de primalité.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester $163$ et $169$.**\nPour $163$ : $\sqrt{163} \approx 12{,}8$, on teste $2$, $3$ ($1 + 6 + 3 = 10$), $5$, $7$ ($7 \times 23 = 161$), $11$ ($11 \times 14 = 154$, $11 \times 15 = 165$) : aucun ne divise, donc $163$ est premier.\n$169 = 13 \times 13$ n'est pas premier.

**Étape 2 — Tester $173$ et $187$.**\nPour $173$ : $\sqrt{173} \approx 13{,}1$, on teste $2$, $3$ ($1 + 7 + 3 = 11$), $5$, $7$ ($7 \times 24 = 168$, $7 \times 25 = 175$), $11$ ($11 \times 15 = 165$, $11 \times 16 = 176$), $13$ ($13 \times 13 = 169$, $13 \times 14 = 182$) : aucun ne divise, donc $173$ est premier.\n$187 = 11 \times 17$ n'est pas premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $163$ et $173$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $163$ » et C : « $173$ ».`,
    r`**Étape 1 — Bornes du test pour $2047$.**\nOn a $\sqrt{2047} \approx 45{,}2$ (car $45^2 = 2025 \le 2047 < 2116 = 46^2$). Il suffit donc de tester les nombres premiers $p \le 45$.

**Étape 2 — Écarter les petits nombres premiers.**\n$2047$ est impair (donc $2$ ne divise pas). La somme de ses chiffres vaut $2 + 0 + 4 + 7 = 13$, non divisible par $3$. Il ne se termine pas par $0$ ou $5$. On teste alors $7$ : $7 \times 292 = 2044$, reste $3$. Puis $11$ : $11 \times 186 = 2046$, reste $1$. Puis $13$ : $13 \times 157 = 2041$, reste $6$. Puis $17$ : $17 \times 120 = 2040$, reste $7$. Puis $19$ : $19 \times 107 = 2033$, reste $14$.

**Étape 3 — Tester $23$.**\nOn a $23 \times 89 = 23 \times 90 - 23 = 2070 - 23 = 2047$. Donc $23$ divise $2047$, et $23$ est premier. Aucun nombre premier plus petit que $23$ ne divise $2047$ : le plus petit diviseur premier de $2047$ est $23$.

> **Conclusion.** Le plus petit diviseur premier de $2047$ est $\boxed{23}$.`,
    r`**Étape 1 — Encadrer $\sqrt{1000}$.**\nOn a $31^2 = 961 \le 1000 < 1024 = 32^2$, donc $31 < \sqrt{1000} < 32$.

**Étape 2 — Chercher le premier nombre premier après $31$.**\nLe nombre $31$ est premier et $31^2 = 961 \le 1000$, il ne convient donc pas. Les entiers $32$, $33 = 3 \times 11$, $34$, $35 = 5 \times 7$ et $36$ ne sont pas premiers. Le nombre $37$ est premier (ses seuls diviseurs sont $1$ et $37$).

**Étape 3 — Vérifier la condition.**\nOn a $37^2 = 1369 > 1000$. C'est le plus petit nombre premier dont le carré dépasse $1000$.

> **Conclusion.** Le plus petit nombre premier $p$ tel que $p^2 > 1000$ est $\boxed{37}$.`,
    r`**Étape 1 — Déterminer la borne.**\nPour $211$, on a $14^2 = 196 \le 211 < 225 = 15^2$, donc $\sqrt{211} \approx 14{,}5$. Il suffit de tester les nombres premiers $p$ tels que $p \le 14$.

**Étape 2 — Lister ces nombres premiers.**\n Les nombres premiers inférieurs ou égaux à $14$ sont $2$, $3$, $5$, $7$, $11$ et $13$ : il y en a $6$.

**Étape 3 — Conclure.**\nIl faut donc tester au maximum $6$ nombres premiers ($2, 3, 5, 7, 11, 13$) pour montrer que $211$ est premier : proposition C. En effet $17^2 = 289 > 211$, donc $17$ n'est pas à tester.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Traduire la condition sur $p$.**\nPour un nombre premier $p$, on a $p^2 \le 500$ si et seulement si $p \le \sqrt{500}$. Or $22^2 = 484 \le 500 < 529 = 23^2$, donc $\sqrt{500} \approx 22{,}36$, et la condition équivaut à $p \le 22$.

**Étape 2 — Lister les nombres premiers inférieurs ou égaux à $22$.**\nCe sont $2$, $3$, $5$, $7$, $11$, $13$, $17$ et $19$. En effet $21 = 3 \times 7$, $22$ est pair, et les autres entiers non listés sont composés ($4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20$).

**Étape 3 — Compter.**\nIl y a $8$ nombres premiers $p$ tels que $p^2 \le 500$.

> **Conclusion.** Il existe $\boxed{8}$ nombres premiers $p$ tels que $p^2 \le 500$.`,
    r`**Étape 1 — Justifier A et B.**\nA est l'énoncé du théorème : $n \ge 2$ est composé si et seulement s'il possède un diviseur premier $p \le \sqrt{n}$. B en est la traduction pratique : $p \le \sqrt{n}$ équivaut à $p^2 \le n$, donc il suffit de tester les nombres premiers $p$ tels que $p^2 \le n$. A et B sont vraies.

**Étape 2 — Justifier C.**\nSi $n = ab$ avec $2 \le a \le b$, alors $a^2 \le ab = n$ (car $a \le b$ et $a > 0$), donc $a \le \sqrt{n}$. C est vraie.

**Étape 3 — Réfuter D.**\nD est fausse : le théorème fournit un diviseur premier $p \le \sqrt{n}$, pas $p \ge \sqrt{n}$. Par exemple $n = 15$ est composé et ses diviseurs premiers sont $3$ et $5$ ; $3 \le \sqrt{15}$ mais $5 > \sqrt{15}$. Les réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un entier $n \ge 2$ est composé si et seulement s'il possède un diviseur premier $p$ tel que $p \le \sqrt{n}$. », B : « Pour tester la primalité de $n$, il suffit de tester les nombres premiers $p$ tels que $p^2 \le n$. » et C : « Si $n = ab$ avec $2 \le a \le b$, alors $a \le \sqrt{n}$. ».`,
  ],
  "2nde-arithmetique-p4-s4": [
    r`**Étape 1 — Rappeler la première étape du crible.**\nOn écrit tous les entiers de $2$ à $N$. On conserve $2$, qui est premier, puis on raye tous les multiples de $2$ autres que $2$ : $4$, $6$, $8$, $10$, etc. Cela revient à rayer tous les nombres pairs supérieurs à $2$.

**Étape 2 — Éliminer les autres propositions.**\nA est fausse : les nombres impairs $3$, $5$, $7$ sont premiers et ne doivent pas être rayés. C est fausse : rayer seulement les multiples de $3$ laisserait $4$, $10$, $14$, etc. D est fausse : on raye justement les nombres composés, pas les nombres premiers.

**Étape 3 — Conclure.**\nLa bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « tous les multiples de $2$ autres que $2$ ».`,
    r`**Étape 1 — Dérouler le début du crible.**\nOn écrit $2, 3, 4, 5, 6, \ldots$. On conserve $2$ (premier) et l'on raye ses multiples autres que $2$ : le premier rayé est $2 \times 2 = 4$, puis $6$, $8$, etc.

**Étape 2 — Vérifier que c'est le plus petit nombre composé.**\nAvant $4$, il n'y a que $2$ et $3$, qui sont premiers. Le nombre $4 = 2 \times 2$ possède le diviseur $2$ distinct de $1$ et de $4$ : il n'est pas premier. C'est donc le plus petit entier composé, donc le premier rayé.

**Étape 3 — Conclure.**\nLe plus petit nombre rayé par le crible est $4$.

> **Conclusion.** Le plus petit nombre rayé par le crible est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le principe du crible.**\nLe crible d'Ératosthène consiste à écrire les entiers de $2$ à $N$, puis à conserver les nombres premiers et à rayer leurs multiples.

**Étape 2 — Appliquer à $2$.**\nLe nombre $2$ est premier (ses seuls diviseurs positifs sont $1$ et $2$). On le conserve donc, et on raye ses multiples autres que $2$. On ne raye jamais $2$ lui-même.

**Étape 3 — Conclure.**\nL'affirmation « on raye le nombre $2$ » est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Observer ce qui reste après l'étape du $2$.**\nAprès avoir rayé les multiples de $2$ autres que $2$, les nombres rayés sont $4, 6, 8, 10, \ldots$, c'est-à-dire tous les nombres pairs supérieurs à $2$.

**Étape 2 — Chercher le premier nombre non rayé.**\nLe nombre $3$ n'a pas été rayé : il est impair, donc n'est pas un multiple de $2$. C'est le plus petit nombre non rayé de la liste, puisque $2$ a été conservé et que $4, 6, 8, \ldots$ sont rayés.

**Étape 3 — Conclure.**\nOn conserve alors $3$ et on raye ses multiples autres que lui. Le premier nombre restant après $2$ était donc $3$, proposition A. (Le nombre $1$ ne figure pas dans la liste.)

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Reconnaître les nombres composés.**\nUn nombre est rayé par le crible si et seulement s'il n'est pas premier. On examine les quatre nombres.

**Étape 2 — Vérifier chacun.**\n$9 = 3 \times 3$ : $9$ est multiple de $3$ autre que $3$, il est rayé.\n$15 = 3 \times 5$ : $15$ est multiple de $3$ autre que $3$, il est rayé.\n$17$ est premier (aucun diviseur entre $2$ et $16$, et $\sqrt{17} < 5$, seuls $2$ et $3$ à tester) : il n'est pas rayé.\n$25 = 5 \times 5$ : $25$ est multiple de $5$ autre que $5$, il est rayé.

**Étape 3 — Conclure.**\nLes nombres rayés sont $9$, $15$ et $25$, propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $9$ », B : « $15$ » et D : « $25$ ».`,
    r`**Étape 1 — Lister les nombres premiers inférieurs ou égaux à $30$.**\nOn écrit les entiers de $2$ à $30$ et on retire les composés : $4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30$.

**Étape 2 — Écrire la liste des survivants.**\nLes nombres premiers inférieurs ou égaux à $30$ sont $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$ et $29$.

**Étape 3 — Compter.**\nIl y en a $10$.

> **Conclusion.** Il existe $\boxed{10}$ nombres premiers inférieurs ou égaux à $30$.`,
    r`**Étape 1 — Appliquer le critère d'arrêt.**\nDans le crible, on peut s'arrêter dès que le nombre premier $p$ conservé vérifie $p^2 > N$ : tout nombre composé $n \le N$ possède en effet un diviseur premier $q \le \sqrt{n} \le \sqrt{N}$ et a donc déjà été rayé.

**Étape 2 — Vérifier pour $N = 100$.**\nOn calcule les carrés : $2^2 = 4 \le 100$, $3^2 = 9 \le 100$, $5^2 = 25 \le 100$, $7^2 = 49 \le 100$, mais $11^2 = 121 > 100$. On raye donc les multiples de $2$, $3$, $5$ et $7$ (autres que ces nombres) : cela suffit.

**Étape 3 — Conclure.**\nLes nombres premiers à considérer sont $2$, $3$, $5$, $7$ : proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$, $3$, $5$, $7$ ».`,
    r`**Étape 1 — Compter les nombres écrits au départ.**\nOn écrit les entiers de $2$ à $50$ : il y en a $50 - 2 + 1 = 49$.

**Étape 2 — Compter ceux qui ne sont pas rayés.**\nLes nombres qui restent à la fin sont les nombres premiers inférieurs ou égaux à $50$. D'après le cours, il y en a $15$ : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$.

**Étape 3 — Soustraire.**\nLes nombres rayés sont tous les autres : $49 - 15 = 34$. On peut aussi vérifier en comptant les nombres composés de $2$ à $50$.

> **Conclusion.** Dans le crible jusqu'à $50$, $\boxed{34}$ nombres sont rayés.`,
    r`**Étape 1 — Se ramener au critère d'arrêt.**\nOn a $11^2 = 121 > 100$. D'après le critère d'arrêt du crible, lorsque le nombre premier $p$ conservé vérifie $p^2 > N$, tous les nombres composés inférieurs ou égaux à $N$ sont déjà rayés : il est inutile de rayer les multiples de $p$.

**Étape 2 — Le vérifier directement sur les multiples de $11$.**\nLes multiples de $11$ autres que $11$ et inférieurs ou égaux à $100$ sont $22, 33, 44, 55, 66, 77, 88, 99$, soit $11 \times k$ avec $2 \le k \le 9$. Chacun de ces $k$ possède un diviseur premier parmi $2$, $3$, $5$, $7$ : ces nombres sont donc déjà rayés lors des étapes précédentes.

**Étape 3 — Conclure.**\nL'affirmation est vraie : on peut arrêter le crible après l'étape du $7$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les nombres qui restent.**\nÀ la fin du crible jusqu'à $50$, les nombres non rayés sont exactement les nombres premiers inférieurs ou égaux à $50$.

**Étape 2 — Vérifier chaque proposition.**\n$2$ est premier : il reste (A).\n$39 = 3 \times 13$ est composé : il est rayé.\n$41$ est premier (on teste $2, 3, 5$ et $7$ : $7 \times 5 = 35$, $7 \times 6 = 42$ ; $\sqrt{41} < 7$) : il reste (C).\n$49 = 7 \times 7$ est composé : il est rayé.

**Étape 3 — Conclure.**\nLes nombres qui restent sont $2$ et $41$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2$ » et C : « $41$ ».`,
    r`**Étape 1 — Compter les nombres écrits au départ.**\nOn écrit les entiers de $2$ à $60$ : il y en a $60 - 2 + 1 = 59$.

**Étape 2 — Compter les nombres premiers inférieurs ou égaux à $60$.**\nOutre les $15$ nombres premiers inférieurs à $50$, on trouve $53$ et $59$ : il y en a donc $17$. On peut les lister : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59$.

**Étape 3 — Soustraire.**\nLes nombres rayés sont les $59 - 17 = 42$ autres nombres.

> **Conclusion.** Dans le crible jusqu'à $60$, $\boxed{42}$ nombres sont rayés.`,
    r`**Étape 1 — Justifier le critère d'arrêt.**\nLe test de primalité affirme que tout entier composé $n$ possède un diviseur premier $q$ tel que $q \le \sqrt{n}$. Dans le crible jusqu'à $N$, si un nombre premier $p$ vérifie $p^2 > N$, alors pour tout $n \le N$ on a $\sqrt{n} \le \sqrt{N} < p$, donc le diviseur premier $q$ de $n$ est strictement inférieur à $p$ : il a déjà été traité et $n$ a déjà été rayé.

**Étape 2 — Éliminer les autres conditions.**\n$p \ge N/2$ ou $p = N$ sont beaucoup trop tardifs : on aurait déjà traité inutilement de nombreux nombres. La condition $p^2 < N$ ne permet pas de s'arrêter, puisque c'est justement quand $p^2 \le N$ qu'il faut encore rayer les multiples de $p$.

**Étape 3 — Conclure.**\nOn s'arrête dès que $p^2 > N$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $p^2 > N$ ».`,
    r`**Étape 1 — Écarter $2$, $3$ et $5$.**\n$77$ est impair, donc $2$ ne le divise pas. La somme de ses chiffres vaut $7 + 7 = 14$, non divisible par $3$. Il ne se termine ni par $0$ ni par $5$, donc $5$ ne le divise pas.

**Étape 2 — Tester $7$.**\nOn a $77 = 7 \times 11$, donc $7$ divise $77$. Comme $7$ est premier, $77$ est rayé lors de l'étape du $7$ (c'est-à-dire quand on raye les multiples de $7$ autres que $7$).

**Étape 3 — Conclure.**\n$77$ est rayé pour la première fois par le nombre premier $7$.

> **Conclusion.** Le nombre $77$ est rayé pour la première fois par $\boxed{7}$.`,
    r`**Étape 1 — Décrire le point de départ du crible.**\nPour obtenir les nombres premiers jusqu'à $N$, le crible d'Ératosthène commence par écrire tous les entiers de $2$ à $N$ : $2, 3, 4, \ldots, N$.

**Étape 2 — Expliquer pourquoi $1$ est absent.**\nLe nombre $1$ n'est pas premier (il ne possède qu'un seul diviseur positif, lui-même). Il ne fait donc pas partie de la liste initiale, qui commence à $2$.

**Étape 3 — Conclure.**\nNon, le nombre $1$ ne figure pas dans la liste de départ du crible.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier les nombres non rayés.**\nÀ la fin du crible jusqu'à $60$, les nombres non rayés sont exactement les nombres premiers inférieurs ou égaux à $60$.

**Étape 2 — Vérifier chaque proposition.**\n$51 = 3 \times 17$ est composé : il est rayé.\n$43$ est premier ($\sqrt{43} < 7$, on teste $2, 3, 5$ ; $7 \times 6 = 42$) : il reste (B).\n$53$ est premier ($\sqrt{53} < 8$, on teste $2, 3, 5, 7$ ; $7 \times 7 = 49$) : il reste (C).\n$57 = 3 \times 19$ est composé : il est rayé.

**Étape 3 — Conclure.**\nLes nombres qui restent sont $43$ et $53$, propositions B et C.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $43$ » et C : « $53$ ».`,
    r`**Étape 1 — Compter les nombres écrits au départ.**\nOn écrit les entiers de $2$ à $100$ : il y en a $100 - 2 + 1 = 99$.

**Étape 2 — Compter les nombres non rayés.**\nLes nombres qui restent à la fin sont les nombres premiers inférieurs ou égaux à $100$ ; d'après le cours, il y en a $25$.

**Étape 3 — Soustraire.**\nLes nombres rayés sont les $99 - 25 = 74$ autres nombres.

**Étape 4 — Vérification par étapes.**\nÉtape du $2$ : les $49$ nombres pairs autres que $2$. Étape du $3$ : les multiples impairs de $3$ autres que $3$, il y en a $16$ (de $9$ à $99$). Étape du $5$ : $25, 35, 55, 65, 85, 95$, soit $6$. Étape du $7$ : $49, 77, 91$, soit $3$. Total : $49 + 16 + 6 + 3 = 74$. Le résultat est confirmé.

> **Conclusion.** Dans le crible jusqu'à $100$, $\boxed{74}$ nombres sont rayés.`,
    r`**Étape 1 — Écrire les multiples de $7$ à considérer.**\nLes multiples de $7$ inférieurs ou égaux à $100$ sont $7 \times k$ pour $2 \le k \le 14$ (car $7 \times 14 = 98 \le 100 < 105 = 7 \times 15$). Ceux qui n'ont pas encore été rayés par $2$, $3$ ou $5$ sont ceux pour lesquels $k$ n'est divisible ni par $2$, ni par $3$, ni par $5$ (car $7$ est premier avec ces nombres).

**Étape 2 — Sélectionner les valeurs de $k$.**\nParmi $2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14$, on retire les multiples de $2$ ($2, 4, 6, 8, 10, 12, 14$), de $3$ ($3, 6, 9, 12$) et de $5$ ($5, 10$). Il reste $k \in \{7, 11, 13\}$.

**Étape 3 — Lister les nombres correspondants.**\nOn obtient $7 \times 7 = 49$, $7 \times 11 = 77$ et $7 \times 13 = 91$ : il y a donc $3$ nombres rayés lors de l'étape du $7$.

> **Conclusion.** Lors de l'étape du $7$, $\boxed{3}$ nombres sont rayés.`,
    r`**Étape 1 — Écrire les multiples de $5$ à considérer.**\nLes multiples de $5$ autres que $5$ et inférieurs ou égaux à $100$ sont $5 \times k$ pour $2 \le k \le 20$. Ceux qui n'ont pas encore été rayés par $2$ ou $3$ sont ceux pour lesquels $k$ n'est divisible ni par $2$ ni par $3$.

**Étape 2 — Sélectionner les valeurs de $k$.**\nParmi $2, 3, \ldots, 20$, on retire les multiples de $2$ et de $3$. Il reste les entiers premiers avec $6$ : $k \in \{5, 7, 11, 13, 17, 19\}$. En effet $k = 1$ donnerait $5$ lui-même, qui est conservé et non rayé.

**Étape 3 — Lister les nombres correspondants.**\nOn obtient $5 \times 5 = 25$, $5 \times 7 = 35$, $5 \times 11 = 55$, $5 \times 13 = 65$, $5 \times 17 = 85$ et $5 \times 19 = 95$ : il y a donc $6$ nombres. On vérifie directement : les nombres $5, 25, 35, 55, 65, 85, 95$ sont les seuls multiples de $5$ non divisibles par $2$ ni par $3$, et $5$ est conservé, d'où $6$ nombres rayés.

> **Conclusion.** Lors de l'étape du $5$, $\boxed{6}$ nombres sont rayés.`,
    r`**Étape 1 — Appliquer le critère d'arrêt.**\nDans le crible jusqu'à $N = 120$, on s'arrête dès que le nombre premier $p$ conservé vérifie $p^2 > N$. Il suffit donc de considérer les nombres premiers $p$ tels que $p \le \sqrt{120}$.

**Étape 2 — Encadrer $\sqrt{120}$.**\nOn a $10^2 = 100 \le 120 < 121 = 11^2$, donc $10 < \sqrt{120} < 11$ (plus précisément $\sqrt{120} \approx 10{,}95$).

**Étape 3 — Conclure.**\nLes nombres premiers $p$ tels que $p^2 \le 120$ sont $2$, $3$, $5$ et $7$ (car $7^2 = 49 \le 120$ et $11^2 = 121 > 120$). On poursuit donc jusqu'à $7$ : proposition A. Tout nombre composé $n \le 120$ possède un diviseur premier $q \le \sqrt{n} \le 10{,}95$, donc $q \in \{2, 3, 5, 7\}$, et a déjà été rayé.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Justifier A.**\nC'est le critère d'arrêt du crible : tout nombre composé $n \le N$ possède un diviseur premier $q \le \sqrt{n} \le \sqrt{N}$. Dès que le nombre premier $p$ conservé vérifie $p^2 > N$, on a $p > \sqrt{N}$, donc tous les diviseurs premiers $q$ possibles ont déjà été traités. A est vraie.

**Étape 2 — Justifier B et D.**\nTout nombre composé $n \le N$ possède un diviseur premier $q \le \sqrt{n} \le \sqrt{N} < n$. Lors de l'étape du nombre $q$, on raye tous les multiples de $q$ autres que $q$, donc $n$ est rayé : B est vraie. Réciproquement, un nombre qui reste n'a été rayé par aucun nombre premier : s'il était composé, il aurait été rayé d'après B. Les nombres qui restent sont donc exactement les nombres premiers inférieurs ou égaux à $N$ : D est vraie.

**Étape 3 — Réfuter C.**\nLe nombre $0$ n'est pas écrit dans le crible, qui commence à $2$ ; il n'est donc pas « resté non rayé ». De plus $0$ n'est pas premier. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Dans le crible jusqu'à $N$, on peut arrêter le crible dès que $p^2 > N$. », B : « Tout nombre composé $n$ tel que $2 \le n \le N$ est rayé par le crible jusqu'à $N$. » et D : « Les nombres qui restent à la fin sont exactement les nombres premiers inférieurs ou égaux à $N$. ».`,
  ],
  "2nde-arithmetique-p4-s5": [
    r`**Étape 1 — Dérouler la preuve d'Euclide.**\nOn suppose que les seuls nombres premiers sont $p_1, \ldots, p_r$. On considère $N = p_1 p_2 \cdots p_r + 1$, qui vérifie $N \ge 3$. D'après le lemme, $N$ possède un diviseur premier $q$. Sous l'hypothèse faite, $q$ est l'un des $p_i$.

**Étape 2 — Obtenir la contradiction.**\nAlors $p_i$ divise $N$ et $p_i$ divise le produit $p_1 p_2 \cdots p_r$. Par différence, $p_i$ divise $N - p_1 p_2 \cdots p_r = 1$. C'est impossible, car $p_i \ge 2$ : un nombre premier ne peut pas diviser $1$.

**Étape 3 — Éliminer les autres propositions.**\nA est fausse : $N$ est impair (le produit contient $2$, donc $N = 2A + 1$). C est fausse : $N \ge 3$. D est fausse : $p_1$ divise le produit, donc $N = p_1 A + 1$ n'est pas divisible par $p_1$. La contradiction est bien « un nombre premier divise $1$ ».

> **Conclusion.** La bonne réponse est la proposition B : « Un nombre premier divise $1$. »`,
    r`**Étape 1 — Calculer le produit pas à pas.**\nOn a $2 \times 3 = 6$, puis $6 \times 5 = 30$, puis $30 \times 7 = 210$.

**Étape 2 — Ajouter $1$.**\n$$N = 2 \times 3 \times 5 \times 7 + 1 = 210 + 1 = 211.$$

**Étape 3 — Remarquer le lien avec Euclide.**\nSi $2, 3, 5, 7$ étaient les seuls nombres premiers, ce nombre $N = 211$ devrait posséder un diviseur premier parmi $2, 3, 5, 7$, ce qui est faux puisque $N$ donne le reste $1$ dans la division par chacun d'eux. On peut vérifier que $211$ est premier ($\sqrt{211} \approx 14{,}5$, on teste $2, 3, 5, 7, 11, 13$). C'est le nouveau nombre premier fourni par la construction.

> **Conclusion.** On a $N = \boxed{211}$.`,
    r`**Étape 1 — Ce que montre réellement la démonstration.**\nEuclide ne cherche pas à montrer que $N = p_1 p_2 \cdots p_r + 1$ est premier. Il montre que $N$ possède un diviseur premier $q$, et que ce $q$ ne peut être aucun des $p_i$ (car $N$ divisé par $p_i$ donne le reste $1$). Cela contredit l'hypothèse que la liste $p_1, \ldots, p_r$ contenait tous les nombres premiers.

**Étape 2 — Donner un contre-exemple.**\nAvec $p_1 = 2$, $p_2 = 3$, $p_3 = 5$, $p_4 = 7$, $p_5 = 11$, $p_6 = 13$ :\n$$N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30030 + 1 = 30031.$$\nOr $30031 = 59 \times 509$ : ce nombre n'est pas premier.

**Étape 3 — Conclure.**\nL'affirmation « $N$ est premier » est donc fausse en général. Le diviseur premier $q$ fourni par le lemme existe, mais il n'est pas nécessairement égal à $N$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'hypothèse de l'absurde.**\nSous l'hypothèse que $p_1, \ldots, p_r$ sont tous les nombres premiers, le diviseur premier $q$ de $N$ fourni par le lemme est l'un des $p_i$.

**Étape 2 — Comparer les deux divisibilités.**\nComme $q = p_i$ est un facteur du produit, $q$ divise $p_1 p_2 \cdots p_r$. Par ailleurs $q$ divise $N$. Donc $q$ divise la différence\n$$N - p_1 p_2 \cdots p_r = (p_1 p_2 \cdots p_r + 1) - p_1 p_2 \cdots p_r = 1.$$

**Étape 3 — Éliminer les autres propositions.**\nB est fausse : $N = p_1 \cdots p_r + 1 \ge 3$, donc $N \ne 1$. C est fausse : un nombre premier $q$ vérifie $q \ge 2$, donc $q \ne 1$. D est fausse : $q$ peut être impair, et la parité n'a aucun rôle dans la divisibilité de $1$. Seule la proposition A donne la bonne raison.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $q$ divise $N$ et $q$ divise $p_1 p_2 \cdots p_r$, donc $q$ divise leur différence $N - p_1 p_2 \cdots p_r = 1$. »`,
    r`**Étape 1 — Justifier A et B.**\nA est le théorème d'Euclide : il existe une infinité de nombres premiers. B : $2 \times 3 \times 5 = 30$, donc $N = 31$ ; le nombre $31$ est premier (aucun diviseur entre $2$ et $\sqrt{31} < 6$, on teste $2$, $3$ et $5$) : B est vraie.

**Étape 2 — Réfuter C.**\nAvec $p_1 = 2$, $p_2 = 3$, $p_3 = 5$, $p_4 = 7$, $p_5 = 11$, $p_6 = 13$, on obtient $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031$. Or $30031 = 59 \times 509$ n'est pas premier. C est fausse.

**Étape 3 — Réfuter D.**\nOn a $2047 = 23 \times 89$ : en effet $23 \times 90 = 2070$ et $2070 - 23 = 2047$. Donc $2047$ n'est pas premier, bien que $11$ le soit. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il existe une infinité de nombres premiers. » et B : « Le nombre $N = 2 \times 3 \times 5 + 1 = 31$ est premier. ».`,
    r`**Étape 1 — Multiplier progressivement.**\n$$2 \times 3 = 6, \qquad 6 \times 5 = 30, \qquad 30 \times 7 = 210, \qquad 210 \times 11 = 2310.$$

**Étape 2 — Ajouter $1$.**\n$$N = 2310 + 1 = 2311.$$

**Étape 3 — Vérification.**\nOn peut regrouper autrement : $2 \times 3 \times 5 = 30$ et $7 \times 11 = 77$, donc le produit vaut $30 \times 77 = 30 \times 70 + 30 \times 7 = 2100 + 210 = 2310$. On retrouve bien $N = 2311$.

> **Conclusion.** On a $N = \boxed{2311}$.`,
    r`**Étape 1 — Vérifier que $N$ est un entier supérieur ou égal à $2$.**\nLa liste $p_1, \ldots, p_r$ contient au moins un nombre premier, donc le produit $p_1 \cdots p_r$ vaut au moins $2$, et $N = p_1 \cdots p_r + 1 \ge 3 > 1$.

**Étape 2 — Appliquer le lemme.**\nLe lemme affirme que tout entier $n \ge 2$ possède au moins un diviseur premier. Appliqué à $N \ge 2$, il fournit un nombre premier $q$ tel que $q$ divise $N$. C'est exactement la proposition B.

**Étape 3 — Éliminer les autres propositions.**\nA : le produit contient le facteur $2$, donc $p_1 \cdots p_r$ est pair et $N$ est impair : $N$ n'est pas pair. C : $N$ n'est pas nécessairement premier, par exemple $30031 = 59 \times 509$. D : $q$ est fourni par le lemme, il n'est pas choisi égal à $p_1$ a priori (et $p_1$ ne divise pas $N$).

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $N \ge 3 > 1$ et que le lemme affirme que tout entier $n \ge 2$ possède au moins un diviseur premier. »`,
    r`**Étape 1 — Calculer $N$.**\nOn a $2 \times 3 \times 5 = 30$, donc $N = 30 + 1 = 31$.

**Étape 2 — Reconnaître le diviseur premier.**\nLe nombre $31$ n'est divisible ni par $2$ (il est impair), ni par $3$ ($3 + 1 = 4$), ni par $5$ (il ne se termine pas par $5$), et $7^2 = 49 > 31$. Donc $31$ est premier. Comme $31$ divise $31$, le diviseur premier fourni par le lemme est $q = 31$.

**Étape 3 — Constater la contradiction.**\nLe nombre $31$ ne figure pas dans la liste $2, 3, 5$. Si $2, 3, 5$ étaient les seuls nombres premiers, $N = 31$ n'aurait aucun diviseur premier parmi eux, ce qui contredit le fait que $31$ est premier. L'hypothèse est donc fausse.

> **Conclusion.** Le diviseur premier qui contredit l'hypothèse est $\boxed{31}$.`,
    r`**Étape 1 — Encadrer $N$.**\nSous l'hypothèse de l'absurde, la liste $p_1, \ldots, p_r$ est non vide et contient au moins un nombre premier, donc $p_1 p_2 \cdots p_r \ge 2$.

**Étape 2 — Ajouter $1$.**\nOn en déduit $N = p_1 p_2 \cdots p_r + 1 \ge 2 + 1 = 3$. En particulier $N \ge 3$.

**Étape 3 — Conclure.**\nL'affirmation $N \ge 3$ est vraie. C'est d'ailleurs pour cela que l'on peut appliquer le lemme à $N$ : $N$ est bien un entier supérieur ou égal à $2$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier A.**\n$N = p_1 \cdots p_r + 1 \ge 3 \ge 2$. D'après le lemme, tout entier supérieur ou égal à $2$ possède au moins un diviseur premier : A est vraie.

**Étape 2 — Justifier B et C.**\nSous l'hypothèse que $p_1, \ldots, p_r$ sont tous les nombres premiers, le diviseur premier $q$ de $N$ doit être l'un des $p_i$ : B est vraie. Alors $q = p_i$ divise $p_1 \cdots p_r$, et $q$ divise $N$, donc $q$ divise $N - p_1 \cdots p_r = 1$ : C est vraie.

**Étape 3 — Réfuter D.**\n$N$ n'est pas nécessairement premier : avec $2, 3, 5, 7, 11, 13$, on obtient $N = 30031 = 59 \times 509$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $N = p_1 p_2 \cdots p_r + 1$ possède au moins un diviseur premier $q$. », B : « Ce diviseur premier $q$ serait nécessairement l'un des $p_i$. » et C : « Alors $p_i$ diviserait $N$ et $p_1 p_2 \cdots p_r$, donc aussi leur différence $1$. ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $2311$ par $13$.**\nOn calcule $13 \times 177 = 13 \times 100 + 13 \times 77 = 1300 + 1001 = 2301$. Alors $2311 - 2301 = 10$, avec $0 \le 10 < 13$. Donc\n$$2311 = 13 \times 177 + 10.$$

**Étape 2 — Contrôler le quotient.**\nOn a $13 \times 178 = 2301 + 13 = 2314 > 2311$, donc le quotient entier est bien $177$.

**Étape 3 — Conclure.**\nLe reste de la division euclidienne de $N = 2311$ par $13$ est $10$. On remarque que $13$ ne figure pas dans le produit $2 \times 3 \times 5 \times 7 \times 11$ : rien n'oblige $N$ à être congru à $1$ modulo $13$.

> **Conclusion.** Le reste de la division de $2311$ par $13$ est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier la factorisation de $2047$.**\nOn a $23 \times 89 = 23 \times 90 - 23 = 2070 - 23 = 2047$. Donc $2047 = 23 \times 89$.

**Étape 2 — Vérifier que $23$ et $89$ sont premiers.**\n$23$ est premier (aucun diviseur entre $2$ et $4$). Pour $89$, $\sqrt{89} < 10$ : on teste $2$, $3$ ($8 + 9 = 17$), $5$ et $7$ ($7 \times 12 = 84$, $7 \times 13 = 91$), aucun ne divise : $89$ est premier.

**Étape 3 — Conclure et éliminer les autres propositions.**\n$2047$ possède un diviseur $23$ distinct de $1$ et de lui-même : il n'est pas premier. A et B sont donc fausses : le fait que $11$ soit premier ne garantit rien pour $2^{11} - 1$. D est fausse car $2047$ est impair. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « Il n'est pas premier car $2047 = 23 \times 89$. ».`,
    r`**Étape 1 — Lister les nombres premiers $p \le 11$.**\nLes nombres premiers inférieurs ou égaux à $11$ sont $2$, $3$, $5$, $7$ et $11$.

**Étape 2 — Examiner chaque nombre $2^p - 1$.**\nPour $p = 2$, $3$, $5$ et $7$, l'énoncé donne que $2^p - 1$ est premier. Pour $p = 11$ : $2^{11} = 2048$, donc $2^{11} - 1 = 2047$, et $2047 = 23 \times 89$ n'est pas premier.

**Étape 3 — Compter.**\nIl y a donc un seul nombre premier $p \le 11$ tel que $2^p - 1$ ne soit pas premier : $p = 11$.

> **Conclusion.** Il existe $\boxed{1}$ nombre premier $p \le 11$ tel que $2^p - 1$ ne soit pas premier.`,
    r`**Étape 1 — Chercher un contre-exemple.**\nPour $p = 2$, $2^2 - 1 = 3$ est premier ; pour $p = 3$, $2^3 - 1 = 7$ est premier ; pour $p = 5$, $2^5 - 1 = 31$ est premier ; pour $p = 7$, $2^7 - 1 = 127$ est premier. Ces premiers exemples pourraient faire croire que la propriété est toujours vraie.

**Étape 2 — Examiner $p = 11$.**\nLe nombre $11$ est premier, mais $2^{11} - 1 = 2048 - 1 = 2047$. Or\n$$2047 = 23 \times 89,$$\navec $23$ et $89$ premiers ($23 \times 89 = 23 \times 90 - 23 = 2070 - 23 = 2047$). Donc $2^{11} - 1$ n'est pas premier.

**Étape 3 — Conclure.**\nLa propriété est fausse : quelques premiers exemples ne constituent jamais une démonstration.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester $127$ et $2047$.**\nPour $127$ : $\sqrt{127} \approx 11{,}3$, on teste $2$, $3$ ($1 + 2 + 7 = 10$), $5$, $7$ ($7 \times 18 = 126$, $7 \times 19 = 133$) et $11$ ($11 \times 11 = 121$, $11 \times 12 = 132$) : aucun ne divise, donc $127$ est premier.\n$2047 = 23 \times 89$ n'est pas premier.

**Étape 2 — Tester $31$ et $2041$.**\nPour $31$ : on teste $2$, $3$ ($3 + 1 = 4$) et $5$ ; $7^2 = 49 > 31$, donc $31$ est premier.\nPour $2041$ : $\sqrt{2041} \approx 45{,}2$. En testant les nombres premiers, on trouve $2041 = 13 \times 157$ (car $13 \times 150 = 1950$ et $13 \times 7 = 91$). Donc $2041$ n'est pas premier.

**Étape 3 — Conclure.**\nLes nombres premiers sont $127$ et $31$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $127$ » et C : « $31$ ».`,
    r`**Étape 1 — Calculer $N$.**\nOn a $2 \times 3 \times 5 \times 7 = 210$, puis $210 \times 11 = 2310$, $2310 \times 13 = 30030$ et $30030 \times 17 = 510510$. Donc $N = 510510 + 1 = 510511$.

**Étape 2 — Montrer qu'aucun nombre premier inférieur à $19$ ne divise $N$.**\nPour chacun des nombres premiers $p \in \{2, 3, 5, 7, 11, 13, 17\}$, on a $N = p \times A + 1$ où $A$ est le produit des autres facteurs. La division de $N$ par $p$ donne donc le reste $1$ : $p$ ne divise pas $N$. Tout diviseur premier de $N$ est donc supérieur ou égal au premier nombre premier après $17$, c'est-à-dire $19$.

**Étape 3 — Tester $19$.**\nOn effectue la division : $19 \times 26869 = 19 \times 26000 + 19 \times 869 = 494000 + 16511 = 510511$. Donc $19$ divise $N$. Comme $19$ est premier et qu'aucun nombre premier plus petit ne divise $N$, le plus petit diviseur premier de $N$ est $19$.

> **Conclusion.** Le plus petit diviseur premier de $N = 510511$ est $\boxed{19}$.`,
    r`**Étape 1 — Calculer $N$ et repérer un carré.**\nOn a $7! = 5040$, donc $N = 7! + 1 = 5041$. Or $71^2 = (70 + 1)^2 = 4900 + 140 + 1 = 5041$. Ainsi $N = 71^2$.

**Étape 2 — En déduire un diviseur premier.**\nLe nombre $71$ est premier (ses diviseurs positifs sont $1$ et $71$). Comme $5041 = 71 \times 71$, le nombre $71$ divise $N$ : c'est un diviseur premier de $N$.

**Étape 3 — Montrer que c'est le plus petit.**\nSi un nombre premier $p$ divisait $N = 71^2$, alors $p$ diviserait le produit $71 \times 71$, donc $p$ diviserait l'un des facteurs $71$ (car $p$ est premier). Comme $71$ est premier, cela impose $p = 71$. Le seul diviseur premier de $N$ est donc $71$, et le plus petit est $71$. En particulier $N = 7! + 1$ n'est pas premier.

> **Conclusion.** Le plus petit diviseur premier de $N = 5041$ est $\boxed{71}$.`,
    r`**Étape 1 — Montrer qu'aucun nombre premier $q \le 11$ ne divise $N$.**\nSupposons qu'un nombre premier $q \le 11$ divise $N = 11! + 1$. Comme $q$ est un entier compris entre $2$ et $11$, le nombre $q$ figure parmi les facteurs de $11! = 1 \times 2 \times \cdots \times 11$, donc $q$ divise $11!$. Alors $q$ divise la différence $N - 11! = 1$, ce qui est impossible car $q \ge 2$.

**Étape 2 — En déduire une minoration.**\nTout diviseur premier $q$ de $N$ vérifie donc $q > 11$. D'après le lemme, $N = 11! + 1 \ge 2$ possède au moins un diviseur premier, donc un tel $q > 11$ existe.

**Étape 3 — Conclure.**\nLe plus petit nombre premier strictement supérieur à $11$ est $13$. C'est donc le plus petit nombre premier qui peut diviser $N$.

> **Conclusion.** Le plus petit nombre premier qui peut diviser $N = 11! + 1$ est $\boxed{13}$.`,
    r`**Étape 1 — Justifier la proposition D.**\nLe nombre $N = p_1 \cdots p_r + 1$ vérifie $N \ge 3$, donc il possède un diviseur premier $q$ d'après le lemme. Si $q$ était l'un des $p_i$, alors $q$ diviserait $N$ et le produit $p_1 \cdots p_r$, donc $q$ diviserait $1$, ce qui est absurde. Ainsi $q$ ne peut être aucun des $p_i$ : D est vraie.

**Étape 2 — Réfuter A et B.**\nA est fausse : avec $2, 3, 5, 7, 11, 13$, on obtient $N = 30031 = 59 \times 509$, qui n'est pas premier.\nB est fausse : si $N$ est premier, alors $q = N$ n'est pas strictement inférieur à $N/2$ (par exemple pour la liste réduite à $2$, $N = 3$ et $q = 3$).

**Étape 3 — Réfuter C.**\nC est fausse d'après l'étape 1 : la taille de la liste $r$ n'y change rien, $q$ ne peut jamais être égal à l'un des $p_i$.

> **Conclusion.** La bonne réponse est la proposition D : « $q$ ne peut être aucun des $p_i$, car $p_i$ divise $p_1 p_2 \cdots p_r$ mais pas $N$. »`,
    r`**Étape 1 — Justifier A.**\nLe théorème d'Euclide affirme qu'il existe une infinité de nombres premiers : c'est la conclusion de la démonstration par l'absurde. A est vraie.

**Étape 2 — Réfuter B, justifier C.**\nLa démonstration est une démonstration par l'absurde : elle ne construit pas la liste de tous les nombres premiers, elle montre seulement qu'aucune liste finie ne peut être complète. B est fausse.\nOn a $2^{11} - 1 = 2047$ et $2047 = 23 \times 89$, donc $2^{11} - 1$ n'est pas premier bien que $11$ soit premier : C est vraie.

**Étape 3 — Justifier D.**\nSoit $p_1, \ldots, p_r$ des nombres premiers distincts et $N = p_1 \cdots p_r + 1 \ge 3$. Le lemme fournit un diviseur premier $q$ de $N$. Si $q$ était l'un des $p_i$, il diviserait le produit $p_1 \cdots p_r$ et $N$, donc leur différence $1$ : impossible. Ainsi $q$ ne figure pas dans la liste. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il existe une infinité de nombres premiers. », C : « Le nombre $2^{11} - 1$ n'est pas premier bien que $11$ soit premier. » et D : « Pour toute liste de nombres premiers distincts $p_1, \ldots, p_r$, le nombre $p_1 \cdots p_r + 1$ possède un diviseur premier qui ne figure pas dans la liste. ».`,
  ],
  "2nde-arithmetique-p5-s0": [
    r`**Étape 1 — Rappeler le théorème fondamental de l'arithmétique.**
Le cours affirme que tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers, et que cette écriture est unique à l'ordre des facteurs près. C'est exactement la proposition B.

**Étape 2 — Écarter les autres propositions.**
A remplace « produit » par « somme » : c'est faux, par exemple $7$ ne s'écrit pas comme somme de nombres premiers de façon unique.
C est fausse : seuls les nombres premiers ont exactement deux diviseurs positifs ; $6$, par exemple, possède quatre diviseurs $1$, $2$, $3$ et $6$.
D est fausse : $6$ n'est ni premier ni un carré parfait.

> **Conclusion.** La bonne réponse est la proposition B : « Tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers, de manière unique à l'ordre près. ».`,
    r`**Étape 1 — Diviser successivement par 2.**
On a $96=2\times 48$, puis $48=2\times 24$, $24=2\times 12$, $12=2\times 6$ et $6=2\times 3$.

**Étape 2 — Regrouper les facteurs premiers.**
Le facteur $2$ apparaît cinq fois et le facteur $3$ une fois :
$$96=2\times 2\times 2\times 2\times 2\times 3=2^5\times 3.$$
Les facteurs $2$ et $3$ sont premiers et distincts : c'est la décomposition en produit de facteurs premiers.

**Étape 3 — Lire l'exposant.**
Dans l'écriture $2^5\times 3$, l'exposant du nombre premier $2$ est $5$.

> **Conclusion.** L'exposant cherché est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Le théorème fondamental de l'arithmétique affirme que tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers, de manière unique à l'ordre des facteurs près.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=84$, on a $84=2\times 42=2\times 2\times 21=2^2\times 3\times 7$ : les facteurs $2$, $3$ et $7$ sont premiers. L'affirmation est donc vraie pour tout $n\ge 2$.

**Étape 3 — Conclure.**
L'existence d'une telle décomposition est précisément le contenu du théorème du cours. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer 126 par les nombres premiers.**
On divise d'abord par $2$ : $126=2\times 63$. Puis $63=3\times 21$, et $21=3\times 7$.

**Étape 2 — Écrire la décomposition.**
Ainsi
$$126=2\times 3\times 3\times 7=2\times 3^2\times 7.$$
Les facteurs $2$, $3$ et $7$ sont des nombres premiers, et $126$ n'a plus d'autre diviseur premier.

**Étape 3 — Éliminer les autres propositions.**
A contient le facteur $21$, qui n'est pas premier. B contient le facteur $9$, qui n'est pas premier. D contient les facteurs $6$ et $21$, qui ne sont pas premiers. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $126=2\times 3^2\times 7$ ».`,
    r`**Étape 1 — Décomposer 275.**
On remarque que $275=5\times 55$, puis $55=5\times 11$. Donc
$$275=5^2\times 11.$$
Les nombres $5$ et $11$ sont premiers.

**Étape 2 — Lire les facteurs premiers.**
Les nombres premiers qui divisent $275$ sont $5$ et $11$. Le plus grand d'entre eux est $11$.

**Étape 3 — Vérifier.**
On a bien $5^2\times 11=25\times 11=275$, et $11$ est premier (il n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$ autre que lui-même). Le plus grand facteur premier est donc $11$.

> **Conclusion.** Le plus grand nombre premier qui divise $n$ est $\boxed{11}$.`,
    r`**Étape 1 — Diviser 396 par 2.**
On a $396=2\times 198$ et $198=2\times 99$, donc $396=2^2\times 99$.

**Étape 2 — Décomposer 99.**
On a $99=9\times 11=3^2\times 11$. Ainsi
$$396=2^2\times 3^2\times 11.$$
Les facteurs $2$, $3$ et $11$ sont premiers et distincts.

**Étape 3 — Additionner les exposants.**
Les exposants sont $2$, $2$ et $1$. Leur somme vaut
$$2+2+1=5.$$

> **Conclusion.** La somme des exposants est $\boxed{5}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Un produit de nombres premiers est un produit de nombres tous supérieurs ou égaux à $2$, donc ce produit est supérieur ou égal à $2$. L'entier $1$ ne peut donc pas être un tel produit. La proposition A est exacte.

**Étape 2 — Écarter B.**
$1$ n'est pas un nombre premier : un nombre premier possède exactement deux diviseurs positifs distincts, $1$ et lui-même, ce qui n'est pas le cas de $1$, qui n'a qu'un diviseur.

**Étape 3 — Écarter C et D.**
C est fausse : $1$ possède un diviseur positif, à savoir $1$ lui-même. D est fausse : $1$ est impair, mais le nombre premier $3$ est aussi impair et $3$ est un produit de nombres premiers (réduit à un facteur). L'imparité n'a rien à voir avec la question.

> **Conclusion.** La bonne réponse est la proposition A : « Parce qu'un produit de nombres premiers est toujours supérieur ou égal à $2$, alors que $1<2$. ».`,
    r`**Étape 1 — Analyser $2^2\times 3\times 5$.**
Les facteurs $2$, $3$ et $5$ sont des nombres premiers ; l'écriture $2^2\times 3\times 5$ est donc un produit de facteurs premiers. La proposition A convient.

**Étape 2 — Analyser $2\times 3\times 9$ et $4\times 13$.**
Dans $2\times 3\times 9$, le facteur $9$ n'est pas premier ($9=3^2$) : ce n'est pas une décomposition en produit de facteurs premiers. B est exclue.
Dans $4\times 13$, le facteur $4$ n'est pas premier ($4=2^2$) : D est exclue.

**Étape 3 — Analyser $5\times 7\times 11$.**
Les nombres $5$, $7$ et $11$ sont premiers et distincts : $5\times 7\times 11=385$ est bien décomposé en produit de facteurs premiers. C convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^2\times 3\times 5$ » et la proposition C : « $5\times 7\times 11$ ».`,
    r`**Étape 1 — Utiliser l'unicité de la décomposition.**
Si $n$ et $m$ ont la même décomposition en produit de facteurs premiers, alors ils sont égaux au même produit de nombres premiers :
$$n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}=m.$$

**Étape 2 — Justifier par un calcul.**
Par exemple, si la décomposition commune est $2^3\times 3^2$, alors le produit vaut $8\times 9=72$, donc $n=72$ et $m=72$. Il n'y a aucune ambiguïté possible puisque l'écriture est unique.

**Étape 3 — Conclure.**
La valeur d'un produit de nombres premiers est déterminée par sa décomposition : deux entiers ayant la même décomposition sont bien égaux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la puissance de 2.**
On a $2^4=16$.

**Étape 2 — Multiplier par les autres facteurs.**
On calcule d'abord $3\times 7=21$, puis
$$n=16\times 21=16\times 20+16\times 1=320+16=336.$$

**Étape 3 — Vérifier la décomposition.**
Les facteurs $2$, $3$ et $7$ sont premiers et distincts : $n=2^4\times 3\times 7$ est bien la décomposition en produit de facteurs premiers de $336$, ce qui confirme le calcul.

> **Conclusion.** On obtient $n=\boxed{336}$.`,
    r`**Étape 1 — Décomposer 1001.**
On teste les petits nombres premiers. $1001$ n'est divisible ni par $2$, ni par $3$ (somme des chiffres $2$), ni par $5$. En revanche $1001=7\times 143$.

**Étape 2 — Décomposer 143.**
On a $143=11\times 13$, et $11$ et $13$ sont premiers. Ainsi
$$1001=7\times 11\times 13.$$

**Étape 3 — Calculer la somme demandée.**
Les facteurs premiers apparaissent chacun une fois, donc la somme vaut
$$7+11+13=31.$$

> **Conclusion.** La somme des facteurs premiers est $\boxed{31}$.`,
    r`**Étape 1 — Diviser 588 par 2.**
On a $588=2\times 294$ et $294=2\times 147$, donc $588=2^2\times 147$.

**Étape 2 — Décomposer 147.**
On a $147=3\times 49=3\times 7^2$. Ainsi
$$588=2^2\times 3\times 7^2.$$
Les facteurs $2$, $3$ et $7$ sont premiers et distincts.

**Étape 3 — Éliminer les autres propositions.**
A vaut $2\times 3\times 49=294$, B vaut $4\times 9\times 7=252$ et C vaut $4\times 49=196$ : aucune n'est égale à $588$. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $588=2^2\times 3\times 7^2$ ».`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est le premier point du théorème fondamental, l'existence de la décomposition pour tout $n\ge 2$.
B est vraie : c'est le second point du théorème, l'unicité à l'ordre des facteurs près.

**Étape 2 — Analyser C.**
Si $n$ est premier, il est lui-même un nombre premier : la décomposition est simplement $n$ (un seul facteur, d'exposant $1$). C est vraie.

**Étape 3 — Analyser D.**
D est fausse : le théorème ne concerne que les entiers $n\ge 2$. Par exemple $-5$ est un entier relatif non nul, mais un produit de nombres premiers est positif et supérieur ou égal à $2$ ; il ne peut pas valoir $-5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier $n\ge 2$ admet une décomposition en produit de facteurs premiers. », la proposition B : « La décomposition en produit de facteurs premiers d'un entier $n\ge 2$ est unique à l'ordre des facteurs près. » et la proposition C : « Si $n$ est un nombre premier, sa décomposition en produit de facteurs premiers est réduite à un seul facteur. ».`,
    r`**Étape 1 — Exploiter la minimalité de $n$.**
$n$ est le plus petit entier $n\ge 2$ qui ne s'écrit pas comme produit de nombres premiers. Il n'est pas premier, sinon il s'écrirait avec un seul facteur.

**Étape 2 — Utiliser la définition d'un entier composé.**
Comme $n$ n'est pas premier et $n\ge 2$, il possède un diviseur $a$ tel que $2\le a<n$. Posons $b$ le quotient de $n$ par $a$ : $n=ab$. Comme $a\ge 2$, on a $b=\dfrac{n}{a}<n$, et comme $a<n$, on a $b>1$, donc $b\ge 2$.

**Étape 3 — Conclure.**
On a bien $n=ab$ avec $2\le a<n$ et $2\le b<n$. L'affirmation est donc vraie : c'est cette écriture qui permet, par minimalité, d'affirmer que $a$ et $b$ se décomposent et donc que $n$ aussi.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer 75.**
On a $75=3\times 25=3\times 5^2$. Les nombres $3$ et $5$ sont premiers et distincts.

**Étape 2 — Identifier $p$ et $q$.**
L'écriture demandée est de la forme $p^2\times q$ avec $p$ et $q$ premiers distincts. Dans $75=5^2\times 3$, le facteur au carré est $5$, donc $p=5$ et $q=3$.

**Étape 3 — Calculer la somme.**
On obtient
$$p+q=5+3=8.$$

> **Conclusion.** La valeur cherchée est $p+q=\boxed{8}$.`,
    r`**Étape 1 — Appliquer l'unicité de la décomposition.**
Le même entier $n$ admet les deux décompositions
$$2^3\times 3^a\times 5=2^b\times 3^2\times 5^c.$$
D'après le théorème fondamental de l'arithmétique, les exposants de chaque nombre premier sont égaux dans les deux membres.

**Étape 2 — Identifier les exposants.**
Pour le nombre premier $2$ : $b=3$. Pour le nombre premier $3$ : $a=2$. Pour le nombre premier $5$ : $c=1$. (Si $c=0$, le facteur $5$ ne figurerait pas à droite, ce qui est impossible.)

**Étape 3 — Calculer la somme.**
$$a+b+c=2+3+1=6.$$
On peut vérifier : $n=2^3\times 3^2\times 5=8\times 9\times 5=360$ d'un côté, et $2^3\times 3^2\times 5^1$ de l'autre.

> **Conclusion.** On obtient $a+b+c=\boxed{6}$.`,
    r`**Étape 1 — Montrer que $n$ n'est pas premier.**
Si $n$ était premier, il s'écrirait comme produit de nombres premiers réduit à un seul facteur, à savoir $n$ lui-même. Cela contredirait l'hypothèse selon laquelle $n$ ne s'écrit pas ainsi. Donc $n$ n'est pas premier.

**Étape 2 — Utiliser la définition d'un entier composé.**
$n$ est un entier supérieur ou égal à $2$ qui n'est pas premier : il est composé. Il possède donc un diviseur $a$ tel que $2\le a<n$ ; en posant $n=ab$, on a aussi $2\le b<n$. C'est exactement ce qu'affirme la proposition B.

**Étape 3 — Écarter les autres propositions.**
A et C sont fausses puisqu'elles affirment que $n$ est premier. D est fausse : si $n$ s'écrivait comme produit de deux nombres premiers, il admettrait une décomposition, contrairement à son choix. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $n$ est composé et s'écrit $n=ab$ avec $2\le a<n$ et $2\le b<n$. ».`,
    r`**Étape 1 — Analyser A.**
A est vraie : c'est l'existence affirmée par le théorème fondamental de l'arithmétique pour tout entier $n\ge 2$.

**Étape 2 — Analyser B et C.**
B est fausse : un produit de nombres premiers est supérieur ou égal à $2$, il ne peut pas valoir $1$. Le théorème ne s'applique qu'aux entiers $n\ge 2$.
C est vraie : c'est l'écriture canonique du théorème, avec des nombres premiers distincts rangés par ordre croissant et des exposants strictement positifs.

**Étape 3 — Analyser D.**
D est fausse : le théorème affirme justement l'unicité de la décomposition à l'ordre des facteurs près. Il n'existe donc pas deux décompositions réellement différentes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier $n\ge 2$ s'écrit comme un produit de nombres premiers. » et la proposition C : « L'écriture $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, avec $p_1<\cdots<p_r$ premiers distincts et $\alpha_i\ge 1$, est unique. ».`,
    r`**Étape 1 — Décomposer 1023.**
La somme des chiffres de $1023$ vaut $1+0+2+3=6$, divisible par $3$, donc $1023$ est divisible par $3$ :
$$1023=3\times 341.$$

**Étape 2 — Décomposer 341.**
On reconnaît $341=11\times 31$ (en effet $11\times 31=341$). Les nombres $3$, $11$ et $31$ sont premiers.

**Étape 3 — Calculer la somme.**
Les facteurs premiers apparaissent chacun une fois, donc la somme vaut
$$3+11+31=45.$$

> **Conclusion.** La somme des facteurs premiers est $\boxed{45}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Le théorème énonce que les nombres premiers $p_1,\ldots,p_r$ sont distincts, rangés par ordre croissant, et que les exposants $\alpha_1,\ldots,\alpha_r$ sont des entiers strictement positifs. C'est exactement la proposition A.

**Étape 2 — Écarter B et C.**
B est fausse : les exposants $\alpha_i$ doivent être strictement positifs, pas seulement naturels (un exposant nul ferait disparaître le facteur correspondant, et l'écriture ne serait pas canonique).
C est fausse : elle omet de préciser que les nombres premiers $p_1<\cdots<p_r$ sont distincts. Sans cette condition, une même décomposition pourrait être écrite de plusieurs façons, par exemple $2^3$ et $2^1\times 2^2$.

**Étape 3 — Écarter D.**
D remplace les nombres premiers par des entiers premiers entre eux deux à deux : c'est faux. Par exemple $6$ et $35$ sont premiers entre eux, mais $6$ n'est pas un nombre premier.

> **Conclusion.** La bonne réponse est la proposition A : « $p_1<\cdots<p_r$ sont des nombres premiers distincts et les $\alpha_i$ sont des entiers strictement positifs. ».`,
  ],
  "2nde-arithmetique-p5-s1": [
    r`**Étape 1 — Énoncer le lemme d'Euclide.**
Si $p$ est un nombre premier et si $p\mid ab$, alors $p\mid a$ ou $p\mid b$. C'est la proposition B.

**Étape 2 — Écarter A.**
La proposition A remplace « ou » par « et ». C'est faux : avec $p=3$, $a=3$ et $b=2$, on a $3\mid 3\times 2=6$ et $3\mid 3$, mais $3$ ne divise pas $2$. Le lemme ne garantit qu'un seul des deux facteurs.

**Étape 3 — Écarter C et D.**
C est fausse : avec $p=3$, $a=1$ et $b=3$, on a $3\mid ab=3$, mais $3$ ne divise pas $a+b=4$. Le lemme ne donne aucune information sur la somme $a+b$.
D est fausse : le lemme ne dit pas que $ab$ divise $p$. Avec $a=2$ et $b=3$, $ab=6$ ne divise pas le nombre premier $p=5$.

> **Conclusion.** La bonne réponse est la proposition B : « $p\mid a$ ou $p\mid b$ ».`,
    r`**Étape 1 — Résoudre l'équation en $v$.**
On a $-11+v\times 4=1$, donc $4v=1+11=12$, puis
$$v=\frac{12}{4}=3.$$

**Étape 2 — Vérifier.**
En remplaçant : $-11+3\times 4=-11+12=1$. Le couple $u=-1$, $v=3$ convient donc : $(-1)\times 11+3\times 4=1$.

**Étape 3 — Interpréter.**
Comme $11$ est premier et que $11$ ne divise pas $4$, le lemme d'Euclide affirme qu'il existe bien des entiers $u$ et $v$ tels que $11u+4v=1$. Le calcul précédent en exhibe un.

> **Conclusion.** La valeur cherchée est $v=\boxed{3}$.`,
    r`**Étape 1 — Rappeler le lemme d'Euclide.**
Si $p$ est un nombre premier et si $p\mid ab$, alors $p\mid a$ ou $p\mid b$. La conclusion est une alternative (« ou »), pas une simultanéité (« et »).

**Étape 2 — Donner un contre-exemple.**
Prenons $p=3$, $a=3$ et $b=2$. On a $ab=6$ et $3\mid 6$. De plus $3\mid a$ puisque $a=3$. En revanche, $3$ ne divise pas $b=2$.

**Étape 3 — Conclure.**
On a donc un produit divisible par $p$ sans que $p$ divise les deux facteurs à la fois : l'affirmation avec « et » est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître le résultat.**
Le résultat énoncé est le lemme d'Euclide : si $p$ est un nombre premier et si $p\mid ab$, alors $p\mid a$ ou $p\mid b$.

**Étape 2 — Préciser son rôle.**
Ce lemme est un outil essentiel : il permet de montrer que, si un nombre premier divise un produit, il divise au moins l'un des facteurs. C'est lui qui assure l'unicité de la décomposition en produit de facteurs premiers.

**Étape 3 — Conclure.**
Le nom attendu est donc « lemme d'Euclide ».

> **Conclusion.** La réponse est « lemme d'Euclide ».`,
    r`**Étape 1 — Utiliser le lemme d'Euclide.**
Le nombre $5$ est premier et $5\mid 12\times 15$. Le lemme d'Euclide affirme donc que $5\mid 12$ ou $5\mid 15$.

**Étape 2 — Tester le facteur 12.**
Les multiples de $5$ se terminent par $0$ ou $5$ : $12$ n'est pas divisible par $5$ (son reste dans la division par $5$ vaut $2$).

**Étape 3 — Conclure pour 15.**
On a $15=5\times 3$, donc $5\mid 15$. C'est bien le facteur $15$ qui est divisible par $5$.

> **Conclusion.** Le facteur divisible par $5$ est $\boxed{15}$.`,
    r`**Étape 1 — Analyser B et D.**
B : si $p\mid ab$ et $p\nmid a$, le lemme d'Euclide donne directement $p\mid b$. B convient.
D : si $p^2\mid ab$, alors comme $p\mid p^2$, on a $p\mid ab$. Le lemme donne $p\mid a$ ou $p\mid b$ ; comme $p\nmid a$, il reste $p\mid b$. D convient.

**Étape 2 — Analyser A.**
A est fausse : savoir que $p\mid ab$ et $p\mid a$ ne dit rien sur $b$. Par exemple $p=3$, $a=3$, $b=2$ : on a $3\mid 6$ et $3\mid 3$, mais $3\nmid 2$.

**Étape 3 — Analyser C.**
C est fausse : sans l'hypothèse $p\nmid a$, on ne peut pas écarter le cas où $p$ divise $a$ sans diviser $b$. Le même exemple $p=3$, $a=3$, $b=2$ le montre : $3\mid ab$ mais $3\nmid b$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $p\mid ab$ et $p\nmid a$ » et la proposition D : « $p^2\mid ab$ et $p\nmid a$ ».`,
    r`**Étape 1 — Tester l'hypothèse avec $p=6$.**
On cherche un produit $ab$ divisible par $6$ sans que $6$ divise $a$ ni $b$. Avec $a=2$ et $b=3$, on a $ab=6$, donc $6\mid 2\times 3$. Pourtant $6\nmid 2$ et $6\nmid 3$.

**Étape 2 — Identifier la proposition exacte.**
La proposition A décrit exactement ce contre-exemple : $6$ divise $2\times 3$ sans diviser $2$ ni $3$. C'est la raison pour laquelle le lemme tombe en défaut quand $p$ n'est pas premier.

**Étape 3 — Écarter B, C et D.**
B est fausse : $6$ divise $6$, par exemple. C est fausse : $6$ ne divise pas $4\times 5=20$. D est fausse : $6$ divise $2\times 3$ mais ne divise ni $2$ ni $3$.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $6$ divise $2\times 3$, sans diviser $2$ ni $3$. ».`,
    r`**Étape 1 — Appliquer le lemme d'Euclide.**
$11$ est un nombre premier et $11\mid n\times 6$. Le lemme affirme que $11\mid n$ ou $11\mid 6$.

**Étape 2 — Écarter $11\mid 6$.**
Les diviseurs de $6$ sont $1$, $2$, $3$ et $6$ : aucun n'est multiple de $11$. Donc $11\nmid 6$, et par conséquent $11\mid n$.

**Étape 3 — Trouver le plus petit $n$.**
Les entiers naturels non nuls divisibles par $11$ sont $11,22,33,\ldots$. Le plus petit est $n=11$. On vérifie : $11\mid 11\times 6=66$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{11}$.`,
    r`**Étape 1 — Écrire $a^2$ comme un produit.**
On a $a^2=a\times a$. Si $p\mid a^2$, alors $p\mid a\times a$.

**Étape 2 — Appliquer le lemme d'Euclide.**
$p$ est premier et $p\mid a\times a$ : le lemme affirme que $p\mid a$ ou $p\mid a$. Dans les deux cas, on obtient $p\mid a$.

**Étape 3 — Vérifier.**
Par exemple, pour $p=5$ et $a=10$, on a $a^2=100$ divisible par $5$, et $5\mid 10$. L'implication est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Chercher un couple solution.**
On cherche $u$ tel que $5u+12v=1$. En prenant $u=5$, on obtient $5\times 5=25$, donc il faut $12v=1-25=-24$, soit $v=-2$. Ainsi
$$5\times 5+12\times(-2)=25-24=1.$$

**Étape 2 — Vérifier la condition $0\le u<12$.**
On a bien $0\le 5<12$. Le couple $(u,v)=(5,-2)$ convient.

**Étape 3 — Justifier l'existence.**
$5$ est premier et $5\nmid 12$ : le lemme d'Euclide garantit l'existence d'entiers $u$ et $v$ tels que $5u+12v=1$. L'énoncé en fixe un représentant unique pour $u$ dans l'intervalle $0\le u<12$.

> **Conclusion.** La valeur cherchée est $u=\boxed{5}$.`,
    r`**Étape 1 — Appliquer le lemme d'Euclide.**
$p$ est premier et $p\mid 12n$. Le lemme affirme que $p\mid 12$ ou $p\mid n$. Comme $p\nmid 12$, on en déduit $p\mid n$.

**Étape 2 — Chercher la plus petite valeur de $n$.**
Les entiers naturels non nuls divisibles par $p$ sont $p,2p,3p,\ldots$. La plus petite valeur possible de $n$ est donc $n=p$.

**Étape 3 — Utiliser l'information donnée.**
On sait que cette plus petite valeur vaut $5$. Donc $p=5$. On vérifie : $5$ est premier, $5\nmid 12$, et $5\mid 12\times 5=60$.

> **Conclusion.** Le nombre premier cherché est $p=\boxed{5}$.`,
    r`**Étape 1 — Appliquer le lemme d'Euclide.**
$p$ est premier et $p\mid ab$. Le lemme affirme que $p\mid a$ ou $p\mid b$. Comme on sait que $p\nmid a$, la seule possibilité restante est $p\mid b$. C'est la proposition D.

**Étape 2 — Écarter A et B.**
A contredit directement la conclusion : $p$ divise bien $b$. B est fausse en général : $a$ ne divise $p$ que dans des cas particuliers ($a=1$ ou $a=p$) ; rien dans les hypothèses ne l'impose.

**Étape 3 — Écarter C.**
C est fausse : avec $p=3$, $a=2$ et $b=3$, on a $3\mid 6$ et $3\nmid 2$, mais $a-b=-1$ n'est pas divisible par $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $p$ divise $b$ ».`,
    r`**Étape 1 — Analyser A et C.**
A : $a^2=a\times a$. Si $p\mid a^2$, le lemme d'Euclide donne $p\mid a$ ou $p\mid a$, donc $p\mid a$. A est vraie.
C : c'est exactement la forme contraposée du lemme d'Euclide : si $p\mid ab$ et $p\nmid a$, alors $p\mid b$. C est vraie.

**Étape 2 — Analyser B.**
B est fausse : prenons $p=2$ et $a=2$. On a $a^2=4$, donc $2\mid 4$, mais $p^2=4$ ne divise pas $a=2$.

**Étape 3 — Analyser D.**
D est fausse : avec $p=3$, $a=3$ et $b=2$, on a $3\mid 6$, mais $3\nmid 2$. Le lemme donne « ou », pas « et ».

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p\mid a^2$, alors $p\mid a$. » et la proposition C : « Si $p\mid ab$ et $p$ ne divise pas $a$, alors $p\mid b$. ».`,
    r`**Étape 1 — Tester l'affirmation sur une somme.**
Le lemme d'Euclide concerne un produit $ab$, pas une somme $a+b$. Pour une somme, l'affirmation est fausse en général.

**Étape 2 — Donner un contre-exemple.**
Prenons $p=5$, $a=2$ et $b=3$. On a $a+b=5$, donc $5\mid a+b$. Pourtant $5$ ne divise pas $a=2$ et $5$ ne divise pas $b=3$.

**Étape 3 — Conclure.**
La divisibilité d'une somme par $p$ ne permet pas de conclure sur la divisibilité de ses termes. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer le lemme d'Euclide.**
$p$ est premier, $p\mid ab$ et $p\nmid a$. Le lemme affirme que $p\mid a$ ou $p\mid b$ ; comme $p\nmid a$, on obtient $p\mid b$. Ici $b=20$.

**Étape 2 — Trouver les nombres premiers qui divisent 20.**
On a $20=2^2\times 5$. Les nombres premiers qui divisent $20$ sont donc $2$ et $5$.

**Étape 3 — Vérifier et additionner.**
Pour $p=2$, choisissons $a=1$ : $2\mid 1\times 20$ et $2\nmid 1$, donc $p=2$ convient. Pour $p=5$, choisissons $a=1$ : $5\mid 20$ et $5\nmid 1$, donc $p=5$ convient. La somme des valeurs possibles vaut
$$2+5=7.$$

> **Conclusion.** La somme cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Réduire modulo 17.**
On cherche $u$ tel que $23u+17v=1$. Comme $23=17+6$, on a $23u\equiv 6u\pmod{17}$, mais on peut aussi travailler directement : essayons $u=3$.
$$23\times 3=69 \qquad\text{et}\qquad 1-69=-68=-4\times 17.$$

**Étape 2 — Déterminer $v$.**
On a donc $23\times 3+17\times(-4)=69-68=1$, ce qui donne $v=-4$ pour $u=3$.

**Étape 3 — Vérifier la condition et calculer la somme.**
On a bien $0<3<17$. La condition est respectée. Ainsi
$$u+v=3+(-4)=-1.$$
On vérifie encore : $23\times 3+17\times(-4)=1$.

> **Conclusion.** On obtient $u+v=\boxed{-1}$.`,
    r`**Étape 1 — Analyser la proposition B.**
On écrit $a=dq+r$ avec $0\le r<d$. En remplaçant $d=u_0p+v_0a$ :
$$r=a-q(u_0p+v_0a)=(-qu_0)p+(1-qv_0)a.$$
Si $r>0$, alors $r$ est une combinaison de $p$ et $a$ à coefficients entiers, strictement positive, donc $r\in S$. Mais $r<d$, ce qui contredit la minimalité de $d$. Donc $r=0$ et $d\mid a$. La proposition B est exacte.

**Étape 2 — Analyser A et D.**
A est fausse : $p=1\times p+0\times a$ appartient à $S$, donc le plus petit élément $d$ de $S$ vérifie $d\le p$, et non $d>p$.
D est fausse : pour tout entier $k\ge 1$, $kp=(k)p+0\times a$ appartient à $S$ ; $S$ contient donc des multiples de $p$.

**Étape 3 — Analyser C.**
On montre de même, en divisant $p$ par $d$, que $d\mid p$. Comme $p$ est premier, $d=1$ ou $d=p$. Mais $d\mid a$ et $p\nmid a$, donc $d\ne p$ : on a $d=1$, et non $d=p$. C est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Le reste $r$ de la division euclidienne de $a$ par $d$ s'écrit $r=(-qu_0)p+(1-qv_0)a$ ; si $r>0$, alors $r\in S$ et $r<d$, ce qui contredit la minimalité de $d$. ».`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est la seconde forme du lemme d'Euclide, si $p\mid ab$, alors $p\mid a$ ou $p\mid b$.
B est vraie : c'est la première forme du lemme, si $p$ est premier et $p\nmid a$, il existe des entiers $u$ et $v$ tels que $up+va=1$.

**Étape 2 — Analyser C.**
C est vraie : $a^2=a\times a$, et le lemme appliqué au produit $a\times a$ donne $p\mid a$ ou $p\mid a$, donc $p\mid a$.

**Étape 3 — Analyser D.**
D est fausse : avec $p=5$, $a=2$ et $b=3$, on a $5\mid 5=a+b$, mais $5\nmid 2$ et $5\nmid 3$. Le lemme ne s'applique pas aux sommes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p\mid ab$, alors $p\mid a$ ou $p\mid b$. », la proposition B : « Si $p\nmid a$, il existe des entiers $u$ et $v$ tels que $up+va=1$. » et la proposition C : « Si $p\mid a^2$, alors $p\mid a$. ».`,
    r`**Étape 1 — Tester l'affirmation.**
On sait que $p\mid ab$ et $p\mid a$. Le lemme d'Euclide dirait seulement que $p\mid a$ ou $p\mid b$, ce qui est déjà satisfait par $p\mid a$ : il ne donne aucune information sur $b$.

**Étape 2 — Donner un contre-exemple.**
Prenons $p=3$, $a=3$ et $b=2$. On a $ab=6$, donc $3\mid ab$, et $3\mid a$ puisque $a=3$. Pourtant $3$ ne divise pas $b=2$.

**Étape 3 — Conclure.**
L'affirmation est donc fausse : c'est l'hypothèse $p\nmid a$ qui permet de conclure $p\mid b$, pas l'hypothèse $p\mid a$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écarter les nombres premiers.**
Si $n$ est premier et si $n\mid ab$, le lemme d'Euclide affirme que $n\mid a$ ou $n\mid b$. Un nombre premier ne peut donc pas convenir. Les nombres $2$ et $3$ sont donc exclus.

**Étape 2 — Tester $n=4$.**
Prenons $a=2$ et $b=2$. On a $ab=4$, donc $4\mid 4$. Pourtant $4\nmid 2$ : ni $a$ ni $b$ n'est divisible par $4$. Ainsi $n=4$ convient.

**Étape 3 — Conclure.**
$4$ est le plus petit entier $n\ge 2$ qui convient, puisque $2$ et $3$ sont premiers et donc exclus. Le lemme d'Euclide tombe en défaut pour un entier composé comme $4$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{4}$.`,
  ],
  "2nde-arithmetique-p5-s2": [
    r`**Étape 1 — Rappeler la formule du cours.**
Si $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$ avec des nombres premiers distincts et des exposants strictement positifs, alors le nombre de diviseurs positifs de $n$ est
$$\tau(n)=(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_r+1).$$
C'est la proposition A.

**Étape 2 — Comprendre chaque facteur.**
Un diviseur positif $d$ de $n$ s'écrit $d=p_1^{\beta_1}\cdots p_r^{\beta_r}$ avec $0\le \beta_i\le \alpha_i$ pour chaque $i$. Pour chaque exposant $\beta_i$, il y a donc $\alpha_i+1$ choix possibles, et ces choix sont indépendants : on multiplie les nombres de choix.

**Étape 3 — Écarter les autres propositions.**
B oublie le « $+1$ » : il ne compte que les exposants strictement positifs. C additionne les exposants au lieu de multiplier les choix. D utiliserait $\alpha_i-1$ choix, ce qui donnerait un produit nul dès que $\alpha_i=1$, alors que $p^1$ possède bien deux diviseurs.

> **Conclusion.** La bonne réponse est la proposition A : « $(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_r+1)$ ».`,
    r`**Étape 1 — Décomposer 24 en facteurs premiers.**
On a $24=8\times 3=2^3\times 3$. Les nombres premiers $2$ et $3$ sont distincts.

**Étape 2 — Appliquer la formule.**
Les exposants sont $3$ et $1$, donc
$$\tau(24)=(3+1)(1+1)=4\times 2=8.$$

**Étape 3 — Vérifier en listant les diviseurs.**
Les diviseurs positifs de $24$ sont $1$, $2$, $3$, $4$, $6$, $8$, $12$ et $24$ : il y en a bien $8$.

> **Conclusion.** Le nombre de diviseurs positifs de $24$ est $\boxed{8}$.`,
    r`**Étape 1 — Décomposer 100.**
On a $100=10^2=2^2\times 5^2$. Les nombres premiers $2$ et $5$ sont distincts.

**Étape 2 — Appliquer la formule.**
Les exposants sont $2$ et $2$, donc
$$\tau(100)=(2+1)(2+1)=3\times 3=9.$$

**Étape 3 — Vérifier et choisir la proposition.**
Les diviseurs positifs de $100$ sont $1$, $2$, $4$, $5$, $10$, $20$, $25$, $50$ et $100$ : il y en a $9$. La bonne réponse est donc la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Identifier la décomposition.**
Le nombre $7^4$ est déjà écrit comme puissance d'un nombre premier $7$, avec l'exposant $\alpha=4$.

**Étape 2 — Appliquer la formule.**
Le nombre de diviseurs positifs de $7^4$ est
$$\tau(7^4)=4+1=5.$$

**Étape 3 — Vérifier en listant.**
Les diviseurs positifs de $7^4$ sont $7^0=1$, $7^1=7$, $7^2=49$, $7^3=343$ et $7^4=2401$ : ils sont bien au nombre de $5$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester 144 et 441.**
On a $144=12^2$ : c'est un carré parfait. La proposition A convient.
On a $441=21^2$ : c'est aussi un carré parfait. La proposition C convient.

**Étape 2 — Tester 200.**
On a $200=2^3\times 5^2$. L'exposant du nombre premier $2$ est $3$, qui est impair : $200$ n'est pas un carré parfait. B est exclue.

**Étape 3 — Tester 392.**
On a $392=2^3\times 7^2$. L'exposant du nombre premier $2$ est $3$, impair : $392$ n'est pas un carré parfait. D est exclue.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $144$ » et la proposition C : « $441$ ».`,
    r`**Étape 1 — Décomposer 48.**
On a $48=16\times 3=2^4\times 3$. Les nombres premiers $2$ et $3$ sont distincts.

**Étape 2 — Appliquer la formule.**
Les exposants sont $4$ et $1$, donc
$$\tau(48)=(4+1)(1+1)=5\times 2=10.$$

**Étape 3 — Vérifier.**
Les diviseurs positifs de $48$ sont $1$, $2$, $3$, $4$, $6$, $8$, $12$, $16$, $24$ et $48$ : il y en a bien $10$.

> **Conclusion.** Le nombre de diviseurs positifs de $48$ est $\boxed{10}$.`,
    r`**Étape 1 — Repérer les exposants.**
L'entier $2^3\times 5^2$ est écrit sous forme de produit de puissances de nombres premiers distincts, avec les exposants $\alpha_1=3$ et $\alpha_2=2$.

**Étape 2 — Appliquer la formule.**
$$\tau(2^3\times 5^2)=(3+1)(2+1)=4\times 3=12.$$

**Étape 3 — Écarter les autres propositions.**
$6$ correspondrait à la somme $3+2+1$ ou à un oubli de facteur ; $10$ correspondrait à $5\times 2$ ; $25$ correspondrait à $5^2$. Aucun de ces nombres n'est égal à $12$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Repérer la décomposition.**
$n=2^2\times 3^3\times 5$ est déjà décomposé en produit de facteurs premiers, avec les exposants $\alpha_1=2$, $\alpha_2=3$ et $\alpha_3=1$.

**Étape 2 — Appliquer la formule.**
On multiplie les nombres de choix pour chaque exposant :
$$\tau(n)=(2+1)(3+1)(1+1)=3\times 4\times 2=24.$$

**Étape 3 — Vérifier le calcul.**
On a $3\times 4=12$, puis $12\times 2=24$. Le nombre de diviseurs positifs de $n$ est donc bien $24$.

> **Conclusion.** Le nombre de diviseurs positifs de $n$ est $\boxed{24}$.`,
    r`**Étape 1 — Décomposer 48.**
On a $48=2^4\times 3$. L'exposant du nombre premier $3$ est $1$, qui est impair.

**Étape 2 — Appliquer le critère du cours.**
Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. Ici l'exposant de $3$ est impair, donc $48$ n'est pas un carré parfait.

**Étape 3 — Vérifier autrement.**
On a $6^2=36<48<49=7^2$, donc $48$ n'est le carré d'aucun entier. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Décomposer 20.**
On a $20=2^2\times 5$. L'exposant de $2$ est $2$, pair, et celui de $5$ est $1$, impair.

**Étape 2 — Condition pour que $20k$ soit un carré.**
Pour que tous les exposants de la décomposition de $20k$ soient pairs, il faut que $k$ apporte un facteur $5$ en nombre impair, et au minimum un seul facteur $5$. Les autres facteurs éventuels de $k$ doivent avoir des exposants pairs. Le plus petit choix est donc $k=5$.

**Étape 3 — Vérifier.**
Avec $k=5$, on obtient
$$20\times 5=100=10^2,$$
qui est bien un carré parfait. Aucun entier plus petit que $5$ ne convient, puisque $20$, $40$, $60$ et $80$ ne sont pas des carrés.

> **Conclusion.** Le plus petit entier cherché est $k=\boxed{5}$.`,
    r`**Étape 1 — Décomposer 180.**
On a $180=18\times 10=2\times 3^2\times 2\times 5=2^2\times 3^2\times 5$.

**Étape 2 — Appliquer la formule.**
Les exposants sont $2$, $2$ et $1$, donc
$$\tau(180)=(2+1)(2+1)(1+1)=3\times 3\times 2=18.$$

**Étape 3 — Conclure.**
Le nombre de diviseurs positifs de $180$ est donc $18$. On peut aussi vérifier que $180$ n'est pas un carré (l'exposant de $5$ est impair), mais cela ne l'empêche pas d'avoir un nombre pair de diviseurs.

> **Conclusion.** Le nombre de diviseurs positifs de $180$ est $\boxed{18}$.`,
    r`**Étape 1 — Traduire « 6 diviseurs » sur les exposants.**
Si $n=\prod p_i^{\alpha_i}$, alors $\tau(n)=\prod(\alpha_i+1)=6$. Les décompositions multiplicatives de $6$ avec des facteurs supérieurs ou égaux à $2$ sont $6$ et $3\times 2$.

**Étape 2 — Examiner chaque proposition.**
A : $p^3\times q$ donne $(3+1)(1+1)=4\times 2=8$ diviseurs.
B : $p^2\times q$ donne $(2+1)(1+1)=3\times 2=6$ diviseurs : c'est possible.
C : $p\times q$ donne $(1+1)(1+1)=2\times 2=4$ diviseurs.
D : $p^4\times q$ donne $(4+1)(1+1)=5\times 2=10$ diviseurs.

**Étape 3 — Conclure.**
Seule la forme $p^2\times q$ donne exactement $6$ diviseurs. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $p^2\times q$ ».`,
    r`**Étape 1 — Recenser les formes possibles.**
Pour avoir exactement $6$ diviseurs positifs, il faut $\prod(\alpha_i+1)=6$. Comme $6=6=3\times 2$, deux formes sont possibles :
- un seul facteur premier avec l'exposant $5$ : $n=p^5$ ;
- deux facteurs premiers distincts avec les exposants $2$ et $1$ : $n=p^2\times q$.

**Étape 2 — Chercher le plus petit dans chaque forme.**
Pour $n=p^5$, le plus petit est $2^5=32$.
Pour $n=p^2\times q$, on essaie les plus petits nombres premiers : $2^2\times 3=12$, $3^2\times 2=18$, $2^2\times 5=20$. Le plus petit est $12$.

**Étape 3 — Vérifier.**
On a $12=2^2\times 3$, donc $\tau(12)=(2+1)(1+1)=6$. Ses diviseurs sont $1$, $2$, $3$, $4$, $6$ et $12$. Aucun entier plus petit n'a $6$ diviseurs.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{12}$.`,
    r`**Étape 1 — Analyser A et B.**
A : pour $p^{\alpha}$, les diviseurs sont $1,p,p^2,\ldots,p^{\alpha}$, soit $\alpha+1$ diviseurs : A est vraie.
B : si $d$ divise $n$ et si un nombre premier $q$ divise $d$, alors $q$ divise $n$. Par unicité de la décomposition en facteurs premiers, $q$ figure parmi les nombres premiers de la décomposition de $n$. B est vraie.

**Étape 2 — Analyser C.**
C est fausse : dans $n=2^3\times 5$, l'exposant de $5$ est $1$, alors que $2^2\times 5^2$ contient $5^2$. Un diviseur de $n$ ne peut pas avoir un exposant de $5$ supérieur à $1$.

**Étape 3 — Analyser D.**
D est vraie : c'est le critère du cours. Si $n=m^2$ avec $m=\prod p_i^{\gamma_i}$, alors $n=\prod p_i^{2\gamma_i}$ a tous ses exposants pairs ; réciproquement, si tous les exposants sont pairs, $n$ est le carré de l'entier obtenu en divisant chaque exposant par $2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est un nombre premier et $\alpha\ge 1$, le nombre $p^{\alpha}$ possède $\alpha+1$ diviseurs positifs. », la proposition B : « Tout nombre premier qui divise un diviseur positif $d$ de $n$ figure parmi les nombres premiers de la décomposition de $n$. » et la proposition D : « Un entier $n\ge 1$ est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. ».`,
    r`**Étape 1 — Décomposer 75.**
On a $75=3\times 25=3\times 5^2$. L'exposant de $3$ est $1$, impair, et celui de $5$ est $2$, pair.

**Étape 2 — Déterminer le plus petit $k$.**
Pour que $75k$ soit un carré parfait, il faut rendre l'exposant de $3$ pair : $k$ doit donc contenir un facteur $3$ en nombre impair. Le plus petit choix est $k=3$, qui apporte exactement un facteur $3$. Les facteurs éventuels de $k$ autres que $2$ et $5$ n'apparaissent pas dans $75$ et devraient avoir des exposants pairs, ce qui augmenterait $k$.

**Étape 3 — Vérifier.**
Avec $k=3$ :
$$75\times 3=225=15^2.$$
Tous les exposants de $225=3^2\times 5^2$ sont pairs : c'est bien un carré parfait.

> **Conclusion.** Le plus petit entier cherché est $k=\boxed{3}$.`,
    r`**Étape 1 — Recenser les formes possibles.**
Pour $\tau(n)=8$, on écrit $8$ comme produit de facteurs supérieurs ou égaux à $2$ : $8$, $4\times 2$ ou $2\times 2\times 2$. Cela donne trois formes :
- $n=p^7$ ;
- $n=p^3\times q$ avec $p\ne q$ premiers ;
- $n=p\times q\times r$ avec $p,q,r$ premiers distincts.

**Étape 2 — Chercher le plus petit dans chaque forme.**
Pour $p^7$, le plus petit est $2^7=128$.
Pour $p^3\times q$, le plus petit est $2^3\times 3=8\times 3=24$ (et $3^3\times 2=54$, $2^3\times 5=40$).
Pour $p\times q\times r$, le plus petit est $2\times 3\times 5=30$.

**Étape 3 — Vérifier.**
Le plus petit est $24$. On a $24=2^3\times 3$, donc $\tau(24)=(3+1)(1+1)=8$. Ses diviseurs sont $1$, $2$, $3$, $4$, $6$, $8$, $12$ et $24$ : ils sont bien au nombre de $8$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{24}$.`,
    r`**Étape 1 — Repérer les exposants.**
L'entier $2^4\times 3^2\times 5$ est décomposé en produit de facteurs premiers, avec les exposants $4$, $2$ et $1$.

**Étape 2 — Appliquer la formule.**
$$\tau(2^4\times 3^2\times 5)=(4+1)(2+1)(1+1)=5\times 3\times 2=30.$$

**Étape 3 — Écarter les autres propositions.**
$24$ correspondrait à $4\times 3\times 2$ (oubli du $+1$ pour l'exposant $4$) ; $15$ à $5\times 3$ (oubli du facteur $5$) ; $40$ à $5\times 4\times 2$. Seul $30$ est correct : la bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $30$ ».`,
    r`**Étape 1 — Établir le critère de parité.**
Si $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, alors $\tau(n)=(\alpha_1+1)\cdots(\alpha_r+1)$. Ce produit est impair si et seulement si chaque facteur $\alpha_i+1$ est impair, c'est-à-dire si et seulement si chaque exposant $\alpha_i$ est pair. D'après le cours, cela équivaut à : $n$ est un carré parfait.

**Étape 2 — Tester chaque nombre.**
$36=6^2$ est un carré : $\tau(36)=9$, impair.
$16=4^2$ est un carré : $\tau(16)=5$, impair.
$12=2^2\times 3$ n'est pas un carré (l'exposant de $3$ est $1$) : $\tau(12)=3\times 2=6$, pair.
$64=8^2=2^6$ est un carré : $\tau(64)=7$, impair.

**Étape 3 — Conclure.**
Les nombres qui possèdent un nombre impair de diviseurs positifs sont $36$, $16$ et $64$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $36$ », la proposition B : « $16$ » et la proposition D : « $64$ ».`,
    r`**Étape 1 — Décomposer 450.**
On a $450=45\times 10=9\times 5\times 2\times 5=2\times 3^2\times 5^2$. Les exposants sont $1$ pour $2$, $2$ pour $3$ et $2$ pour $5$.

**Étape 2 — Déterminer le plus petit $k$.**
Les exposants de $3$ et $5$ sont déjà pairs. L'exposant de $2$ est impair : il faut donc que $k$ apporte un facteur $2$ en nombre impair, au minimum un seul facteur $2$. Le plus petit choix est $k=2$.

**Étape 3 — Vérifier.**
Avec $k=2$ :
$$450\times 2=900=30^2.$$
On a $900=2^2\times 3^2\times 5^2=30^2$, tous les exposants sont pairs. Aucun $k$ plus petit que $2$ ne convient, puisque $k=1$ laisse $450$ non carré.

> **Conclusion.** Le plus petit entier cherché est $k=\boxed{2}$.`,
    r`**Étape 1 — Recenser les formes possibles.**
Pour $\tau(n)=10$, on écrit $10$ comme produit de facteurs supérieurs ou égaux à $2$ : $10$ ou $5\times 2$. Deux formes sont possibles :
- $n=p^9$ ;
- $n=p^4\times q$ avec $p\ne q$ premiers.

**Étape 2 — Chercher le plus petit dans chaque forme.**
Pour $p^9$, le plus petit est $2^9=512$.
Pour $p^4\times q$, le plus petit est $2^4\times 3=16\times 3=48$ (les autres choix donnent $3^4\times 2=162$ ou $2^4\times 5=80$, plus grands).

**Étape 3 — Vérifier.**
Le plus petit est $48$. On a $48=2^4\times 3$, donc
$$\tau(48)=(4+1)(1+1)=5\times 2=10.$$
Ses diviseurs positifs sont $1$, $2$, $3$, $4$, $6$, $8$, $12$, $16$, $24$ et $48$ : ils sont bien au nombre de $10$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{48}$.`,
  ],
  "2nde-arithmetique-p6-s0": [
    r`**Étape 1 — Rappeler la construction du PGCD.**
Soient $a$ et $b$ deux entiers non tous les deux nuls. L'ensemble des diviseurs positifs communs à $a$ et $b$ est fini et non vide : il contient toujours $1$. Il possède donc un plus grand élément.

**Étape 2 — Identifier la définition.**
Ce plus grand élément est appelé le plus grand commun diviseur de $a$ et $b$, noté $\mathrm{PGCD}(a\,;\,b)$. Ce n'est ni un multiple, ni une somme de diviseurs, ni le plus petit diviseur (qui vaut toujours $1$).

**Étape 3 — Conclure.**
La proposition B correspond exactement à la définition du cours.

> **Conclusion.** La bonne réponse est la proposition B : « le plus grand diviseur positif commun à $a$ et $b$ ».`,
    r`**Étape 1 — Lister les diviseurs positifs de $12$.**
$12 = 1 \times 12 = 2 \times 6 = 3 \times 4$, donc les diviseurs positifs de $12$ sont :
$$1\,;\,2\,;\,3\,;\,4\,;\,6\,;\,12.$$

**Étape 2 — Lister les diviseurs positifs de $18$.**
$18 = 1 \times 18 = 2 \times 9 = 3 \times 6$, donc les diviseurs positifs de $18$ sont :
$$1\,;\,2\,;\,3\,;\,6\,;\,9\,;\,18.$$

**Étape 3 — Prendre le plus grand diviseur commun.**
Les diviseurs positifs communs à $12$ et $18$ sont $1$, $2$, $3$ et $6$. Le plus grand d'entre eux est $6$, donc $\mathrm{PGCD}(12\,;\,18) = 6$.

> **Conclusion.** On a $\mathrm{PGCD}(12\,;\,18) = \boxed{6}$.`,
    r`**Étape 1 — Rappeler la convention du cours.**
Pour tout entier $a \ne 0$, on convient que $\mathrm{PGCD}(a\,;\,0) = |a|$. Le PGCD est symétrique : $\mathrm{PGCD}(0\,;\,7) = \mathrm{PGCD}(7\,;\,0)$.

**Étape 2 — Appliquer la convention.**
Ici $a = 7 \ne 0$, donc :
$$\mathrm{PGCD}(0\,;\,7) = |7| = 7.$$
On peut le vérifier directement : les diviseurs positifs de $0$ sont tous les entiers positifs, et les diviseurs positifs de $7$ sont $1$ et $7$ ; le plus grand diviseur positif commun est donc $7$.

**Étape 3 — Conclure.**
La valeur du PGCD est $7$.

> **Conclusion.** On a $\mathrm{PGCD}(0\,;\,7) = \boxed{7}$.`,
    r`**Étape 1 — Utiliser la positivité du PGCD.**
Le PGCD de deux entiers est, par définition, le plus grand de leurs diviseurs positifs communs. C'est donc toujours un entier strictement positif lorsque les deux entiers ne sont pas tous les deux nuls. On peut donc déjà écarter $-6$ et $0$.

**Étape 2 — Calculer le PGCD des valeurs absolues.**
Les diviseurs positifs communs à $-18$ et $12$ sont les mêmes que ceux de $18$ et $12$. Or $18$ a pour diviseurs $1, 2, 3, 6, 9, 18$ et $12$ a pour diviseurs $1, 2, 3, 4, 6, 12$. Les diviseurs communs sont $1, 2, 3, 6$, dont le plus grand est $6$.

**Étape 3 — Conclure.**
Ainsi $\mathrm{PGCD}(-18\,;\,12) = 6$.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Vérifier $3$ et $4$.**
- $24 = 3 \times 8$ et $36 = 3 \times 12$, donc $3$ divise $24$ et $36$ : $3$ est un diviseur commun.
- $24 = 4 \times 6$ et $36 = 4 \times 9$, donc $4$ divise $24$ et $36$ : $4$ est un diviseur commun.

**Étape 2 — Éliminer $5$.**
$24$ n'est pas divisible par $5$ (le reste de la division de $24$ par $5$ est $4$). $5$ n'est donc pas un diviseur commun.

**Étape 3 — Éliminer $8$.**
$8$ divise $24$ ($24 = 8 \times 3$), mais $8$ ne divise pas $36$ ($36 = 8 \times 4 + 4$). $8$ n'est donc pas un diviseur commun.

**Étape 4 — Conclure.**
Les seuls diviseurs communs proposés sont $3$ et $4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3$ » et la proposition B : « $4$ ».`,
    r`**Étape 1 — Traduire la condition de pavage.**
Si le côté d'un carré mesure $c$ cm, un nombre entier de carrés doit tenir dans la longueur et dans la largeur. Donc $c$ doit diviser $20$ et $30$ : $c$ est un diviseur commun de $20$ et $30$.

**Étape 2 — Chercher le plus grand.**
La plus grande longueur possible est donc le PGCD de $20$ et $30$. Les diviseurs positifs de $20$ sont $1, 2, 4, 5, 10, 20$ ; ceux de $30$ sont $1, 2, 3, 5, 6, 10, 15, 30$. Les diviseurs communs sont $1, 2, 5, 10$, donc le plus grand est $10$.

**Étape 3 — Vérifier.**
Avec $c = 10$, on pave la longueur par $20/10 = 2$ carrés et la largeur par $30/10 = 3$ carrés, soit $6$ carrés identiques. Aucun côté plus grand ne peut diviser à la fois $20$ et $30$.

> **Conclusion.** La plus grande longueur possible du côté est $\boxed{10}$ cm.`,
    r`**Étape 1 — Rappeler le cadre de la définition.**
Le PGCD est défini pour deux entiers $a$ et $b$ non tous les deux nuls. C'est le plus grand élément de l'ensemble (fini et non vide) de leurs diviseurs positifs communs.

**Étape 2 — Examiner le cas $a = b = 0$.**
Les diviseurs positifs de $0$ sont tous les entiers strictement positifs : cet ensemble est infini et n'a pas de plus grand élément. La définition du PGCD ne s'applique donc pas au couple $(0\,;\,0)$.

**Étape 3 — Conclure.**
Par convention, on ne définit pas $\mathrm{PGCD}(0\,;\,0)$. Les valeurs $0$, $1$ ou $+\infty$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{PGCD}(0\,;\,0)$ n'est pas défini ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Comme $1$ est un diviseur positif commun à $a$ et $b$, le plus grand diviseur positif commun est supérieur ou égal à $1$ : $\mathrm{PGCD}(a\,;\,b) \ge 1$. A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Par définition, $\mathrm{PGCD}(a\,;\,b)$ est un diviseur commun à $a$ et $b$ : il divise donc $a$ et divise $b$. B est vraie. L'ensemble des diviseurs positifs communs à $a$ et $b$ ne change pas si on échange $a$ et $b$, donc $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
Le PGCD est un diviseur positif, il ne peut pas être négatif ou nul : C est fausse (d'après A, il vaut au moins $1$).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b) \ge 1$ », la proposition B : « $\mathrm{PGCD}(a\,;\,b)$ divise $a$ et divise $b$ » et la proposition D : « $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$ ».`,
    r`**Étape 1 — Décomposer les deux nombres.**
On a $14 = 2 \times 7$ et $25 = 5 \times 5 = 5^2$. Les nombres premiers intervenant sont $2$, $5$ et $7$, et ils n'apparaissent pas dans les deux décompositions à la fois.

**Étape 2 — Chercher les diviseurs communs.**
Les diviseurs positifs de $14$ sont $1, 2, 7, 14$. Ceux de $25$ sont $1, 5, 25$. Le seul diviseur positif commun est $1$.

**Étape 3 — Conclure.**
Le plus grand diviseur commun est donc $1$ : $\mathrm{PGCD}(14\,;\,25) = 1$. On dit que $14$ et $25$ sont premiers entre eux, bien qu'aucun des deux ne soit un nombre premier.

> **Conclusion.** On a $\mathrm{PGCD}(14\,;\,25) = \boxed{1}$.`,
    r`**Étape 1 — Tester le couple A.**
$12$ et $18$ sont tous les deux pairs, et $\mathrm{PGCD}(12\,;\,18) = 6 \neq 1$. Le couple A n'est pas premier entre eux.

**Étape 2 — Tester les couples B et C.**
- $21 = 3 \times 7$ et $49 = 7 \times 7$ : ils ont le diviseur commun $7$, donc $\mathrm{PGCD}(21\,;\,49) = 7 \neq 1$.
- $15 = 3 \times 5$ et $35 = 5 \times 7$ : ils ont le diviseur commun $5$, donc $\mathrm{PGCD}(15\,;\,35) = 5 \neq 1$.

**Étape 3 — Tester le couple D.**
$14 = 2 \times 7$ et $25 = 5^2$. Aucun nombre premier ne divise à la fois $14$ et $25$, donc $\mathrm{PGCD}(14\,;\,25) = 1$. Le couple D est premier entre eux.

> **Conclusion.** La bonne réponse est la proposition D : « $14$ et $25$ ».`,
    r`**Étape 1 — Traduire le problème.**
Si le côté d'un carré mesure $c$ cm, il faut que $c$ divise la longueur $48$ et la largeur $60$. La plus grande valeur possible est donc $\mathrm{PGCD}(48\,;\,60)$.

**Étape 2 — Calculer le PGCD par les décompositions.**
$48 = 16 \times 3 = 2^4 \times 3$ et $60 = 4 \times 15 = 2^2 \times 3 \times 5$. Les facteurs premiers communs sont $2$ et $3$, avec les exposants minimaux $2$ et $1$ :
$$\mathrm{PGCD}(48\,;\,60) = 2^2 \times 3^1 = 12.$$

**Étape 3 — Vérifier.**
Avec $c = 12$, on pave la longueur par $48/12 = 4$ carrés et la largeur par $60/12 = 5$ carrés, soit $20$ carrés identiques. Le côté $12$ cm convient, et c'est le plus grand possible.

> **Conclusion.** La plus grande longueur possible du côté est $\boxed{12}$ cm.`,
    r`**Étape 1 — Décomposer $30$.**
On a $30 = 2 \times 3 \times 5$. Un entier est premier avec $30$ si et seulement si aucun des nombres premiers $2$, $3$ ou $5$ ne le divise.

**Étape 2 — Tester chaque proposition.**
- A : $7$ n'est divisible ni par $2$, ni par $3$, ni par $5$. Donc $\mathrm{PGCD}(30\,;\,7) = 1$ : $7$ convient.
- B : $9 = 3^2$ est divisible par $3$, donc $\mathrm{PGCD}(30\,;\,9) = 3 \neq 1$ : $9$ ne convient pas.
- C : $14 = 2 \times 7$ est divisible par $2$, donc $\mathrm{PGCD}(30\,;\,14) = 2 \neq 1$ : $14$ ne convient pas.
- D : $49 = 7^2$ n'est divisible ni par $2$, ni par $3$, ni par $5$. Donc $\mathrm{PGCD}(30\,;\,49) = 1$ : $49$ convient.

**Étape 3 — Conclure.**
Les nombres proposés premiers entre eux avec $30$ sont $7$ et $49$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $7$ » et la proposition D : « $49$ ».`,
    r`**Étape 1 — Caractériser un diviseur commun.**
Soit $d$ un diviseur positif commun à $n$ et à $n+1$. Alors $d$ divise la différence $(n+1) - n = 1$.

**Étape 2 — En déduire $d$.**
Le seul diviseur positif de $1$ est $1$ lui-même. Donc le seul diviseur positif commun à $n$ et $n+1$ est $1$, et ce pour tout entier $n$ (même négatif).

**Étape 3 — Conclure.**
Le plus grand diviseur positif commun est donc $1$ : $\mathrm{PGCD}(n\,;\,n+1) = 1$, indépendamment de $n$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Utiliser la divisibilité par le PGCD.**
Si $\mathrm{PGCD}(40\,;\,b) = 8$, alors $8$ divise $b$. Il existe donc un entier $k$ tel que $b = 8k$. La condition $1 \le b \le 40$ donne $1 \le k \le 5$.

**Étape 2 — Simplifier la condition.**
On a $\mathrm{PGCD}(40\,;\,8k) = 8 \times \mathrm{PGCD}(5\,;\,k)$. La condition devient donc $\mathrm{PGCD}(5\,;\,k) = 1$. Parmi $k = 1, 2, 3, 4, 5$, les entiers premiers avec $5$ sont $k = 1, 2, 3, 4$ (car $k = 5$ donne $\mathrm{PGCD}(5\,;\,5) = 5$).

**Étape 3 — Lister les valeurs de $b$.**
On obtient $b = 8, 16, 24, 32$ : il y a $4$ valeurs. Vérifions : $\mathrm{PGCD}(40\,;\,8) = 8$, $\mathrm{PGCD}(40\,;\,16) = 8$, $\mathrm{PGCD}(40\,;\,24) = 8$, $\mathrm{PGCD}(40\,;\,32) = 8$ ; en revanche $\mathrm{PGCD}(40\,;\,40) = 40 \neq 8$.

> **Conclusion.** Il y a $\boxed{4}$ entiers $b$ qui conviennent.`,
    r`**Étape 1 — Utiliser la définition.**
Deux entiers $a$ et $b$ sont dits premiers entre eux (ou coprimes) lorsque leur PGCD vaut $1$. L'énoncé donne $\mathrm{PGCD}(a\,;\,b) = 1$ : la proposition B est donc vraie par définition.

**Étape 2 — Éliminer les autres propositions.**
- A est fausse : $4$ et $9$ vérifient $\mathrm{PGCD}(4\,;\,9) = 1$, mais ni $4$ ni $9$ n'est un nombre premier.
- C est fausse : $2$ et $3$ sont premiers entre eux, mais $2$ est pair.
- D est fausse : $14$ et $25$ sont premiers entre eux, et aucun des deux n'est premier.

**Étape 3 — Conclure.**
« Premiers entre eux » ne signifie pas « premiers » : cela signifie seulement que $1$ est leur seul diviseur positif commun.

> **Conclusion.** La bonne réponse est la proposition B : « $a$ et $b$ sont premiers entre eux ».`,
    r`**Étape 1 — Supposer un diviseur commun.**
Soit $d$ un diviseur positif commun à $2n+1$ et $3n+2$. Alors $d$ divise toute combinaison linéaire de ces deux nombres.

**Étape 2 — Faire apparaître $1$.**
On calcule $2(3n+2) - 3(2n+1) = 6n + 4 - 6n - 3 = 1$. Donc $d$ divise $1$.

**Étape 3 — Conclure.**
Le seul diviseur positif de $1$ est $1$, donc $d = 1$. Ainsi $\mathrm{PGCD}(2n+1\,;\,3n+2) = 1$ pour tout entier $n$. Vérifions pour $n = 1$ : $\mathrm{PGCD}(3\,;\,5) = 1$ ; pour $n = 2$ : $\mathrm{PGCD}(5\,;\,8) = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Compter pour chaque valeur de $b$.**
Pour $b$ fixé entre $2$ et $10$, on compte les entiers $a$ tels que $1 \le a < b$ et $\mathrm{PGCD}(a\,;\,b) = 1$ :
- $b = 2$ : $a = 1$ (1) ; $b = 3$ : $a = 1, 2$ (2) ; $b = 4$ : $a = 1, 3$ (2) ;
- $b = 5$ : $a = 1, 2, 3, 4$ (4) ; $b = 6$ : $a = 1, 5$ (2) ;
- $b = 7$ : $a = 1, 2, 3, 4, 5, 6$ (6) ; $b = 8$ : $a = 1, 3, 5, 7$ (4) ;
- $b = 9$ : $a = 1, 2, 4, 5, 7, 8$ (6) ; $b = 10$ : $a = 1, 3, 7, 9$ (4).

**Étape 2 — Additionner.**
$$1 + 2 + 2 + 4 + 2 + 6 + 4 + 6 + 4 = 31.$$

**Étape 3 — Vérifier.**
On peut contrôler avec $b = 6$ : les nombres $1$ et $5$ sont les seuls inférieurs à $6$ et premiers avec $6$ ($2, 3, 4$ ne conviennent pas). Le total est bien $31$.

> **Conclusion.** Il y a $\boxed{31}$ couples qui conviennent.`,
    r`**Étape 1 — Vérifier la proposition A.**
Lorsque $a$ et $b$ ne sont pas tous les deux nuls, l'ensemble des diviseurs positifs communs est fini, non vide (il contient $1$) et possède un plus grand élément, qui est un entier strictement positif. A est vraie.

**Étape 2 — Éliminer la proposition B.**
Le PGCD est par définition un diviseur positif : il ne peut jamais être négatif, même si $a$ et $b$ sont négatifs. Par exemple $\mathrm{PGCD}(-12\,;\,-18) = 6$. B est fausse.

**Étape 3 — Vérifier C et éliminer D.**
La proposition C est la définition de « premiers entre eux » : elle est vraie. La proposition D est fausse : $14$ et $25$ vérifient $\mathrm{PGCD}(14\,;\,25) = 1$, mais $14$ et $25$ ne sont pas des nombres premiers.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b)$ est toujours un entier strictement positif lorsque $a$ et $b$ ne sont pas tous les deux nuls. » et la proposition C : « Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors $a$ et $b$ sont premiers entre eux. »`,
    r`**Étape 1 — Majorer un diviseur commun.**
Soit $d = \mathrm{PGCD}(n\,;\,n+2)$. Alors $d$ divise $n$ et $d$ divise $n+2$. Il divise donc leur différence :
$$(n+2) - n = 2.$$

**Étape 2 — Lister les valeurs possibles.**
Les diviseurs positifs de $2$ sont $1$ et $2$. Ainsi $d$ ne peut valoir que $1$ ou $2$ : en particulier $d \le 2$. La valeur $2$ est effectivement atteinte, par exemple pour $n = 2$ : $\mathrm{PGCD}(2\,;\,4) = 2$.

**Étape 3 — Conclure.**
La plus grande valeur possible de $d_n$ est donc $2$ (elle est obtenue dès que $n$ est pair).

> **Conclusion.** La plus grande valeur possible est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la divisibilité par le PGCD.**
Posons $d = \mathrm{PGCD}(n\,;\,n+2)$. Comme à l'exercice précédent, $d$ divise $n$ et $n+2$, donc $d$ divise leur différence $2$. Ainsi $d \in \{1\,;\,2\}$.

**Étape 2 — Discuter la parité de $n$.**
- Si $n$ est pair, alors $n+2$ est pair aussi : $2$ divise $n$ et $n+2$, donc $2$ est un diviseur commun. Comme le PGCD ne peut être que $1$ ou $2$, il vaut $2$.
- Si $n$ est impair, alors $n$ et $n+2$ sont impairs : aucun n'est divisible par $2$, donc $2$ n'est pas un diviseur commun et $d = 1$.

**Étape 3 — Conclure.**
L'égalité $\mathrm{PGCD}(n\,;\,n+2) = 2$ équivaut donc à la parité de $n$ : elle est vraie exactement lorsque $n$ est pair.

> **Conclusion.** La bonne réponse est la proposition B : « Lorsque $n$ est pair ».`,
  ],
  "2nde-arithmetique-p6-s1": [
    r`**Étape 1 — Rappeler la construction du PPCM.**
Soient $a$ et $b$ deux entiers non nuls. L'ensemble des multiples strictement positifs communs à $a$ et $b$ est non vide : il contient $|ab|$. Il possède donc un plus petit élément.

**Étape 2 — Identifier la définition.**
Ce plus petit élément est appelé le plus petit commun multiple de $a$ et $b$, noté $\mathrm{PPCM}(a\,;\,b)$. Ce n'est ni un diviseur, ni nécessairement le produit $ab$ (par exemple $\mathrm{PPCM}(4\,;\,6) = 12 \neq 24$).

**Étape 3 — Conclure.**
La proposition A est la définition exacte du cours.

> **Conclusion.** La bonne réponse est la proposition A : « le plus petit multiple strictement positif commun à $a$ et $b$ ».`,
    r`**Étape 1 — Lister les multiples positifs de $4$.**
Les multiples strictement positifs de $4$ sont :
$$4\,;\,8\,;\,12\,;\,16\,;\,20\,;\,\ldots$$

**Étape 2 — Lister les multiples positifs de $6$.**
Ceux de $6$ sont :
$$6\,;\,12\,;\,18\,;\,24\,;\,\ldots$$

**Étape 3 — Repérer le plus petit commun.**
Le premier nombre qui apparaît dans les deux listes est $12$. Donc $\mathrm{PPCM}(4\,;\,6) = 12$. On vérifie que $12 = 4 \times 3 = 6 \times 2$, et aucun multiple de $4$ inférieur à $12$ ($4$ et $8$) n'est multiple de $6$.

> **Conclusion.** On a $\mathrm{PPCM}(4\,;\,6) = \boxed{12}$.`,
    r`**Étape 1 — Lister les multiples de $6$.**
Les multiples strictement positifs de $6$ sont $6, 12, 18, 24, 30, \ldots$

**Étape 2 — Tester lesquels sont multiples de $8$.**
Un multiple commun doit être divisible par $8$ :
- $6$ n'est pas divisible par $8$ ;
- $12$ n'est pas divisible par $8$ ;
- $18$ n'est pas divisible par $8$ ;
- $24 = 8 \times 3 = 6 \times 4$ est divisible par $8$ et par $6$.

**Étape 3 — Conclure.**
Le plus petit multiple strictement positif commun à $6$ et $8$ est donc $24$.

> **Conclusion.** On a $\mathrm{PPCM}(6\,;\,8) = \boxed{24}$.`,
    r`**Étape 1 — Identifier les multiples communs.**
Un multiple commun à $7$ et à $7$ est simplement un multiple de $7$. Les multiples strictement positifs communs sont donc $7, 14, 21, 28, \ldots$

**Étape 2 — Prendre le plus petit.**
Le plus petit d'entre eux est $7$. On peut aussi retenir que pour tout entier $a$ non nul, $\mathrm{PPCM}(a\,;\,a) = |a|$. Ici $|7| = 7$.

**Étape 3 — Éliminer les autres propositions.**
$1$ n'est pas multiple de $7$ ; $14$ et $49$ sont des multiples communs, mais pas le plus petit. Seule la valeur $7$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Déterminer le plus petit multiple commun.**
Les multiples de $6$ sont $6, 12, 18, 24, 30, \ldots$ et ceux de $8$ sont $8, 16, 24, 32, \ldots$ Le plus petit multiple strictement positif commun est $24$. Tout multiple commun à $6$ et $8$ est donc un multiple de $24$ : ce sont $24, 48, 72, \ldots$

**Étape 2 — Tester chaque proposition.**
- $24$ est multiple de $6$ ($4 \times 6$) et de $8$ ($3 \times 8$) : il convient.
- $32$ est multiple de $8$ ($4 \times 8$) mais pas de $6$ : il ne convient pas.
- $48$ est multiple de $6$ ($8 \times 6$) et de $8$ ($6 \times 8$) : il convient.
- $54$ est multiple de $6$ ($9 \times 6$) mais pas de $8$ : il ne convient pas.

**Étape 3 — Conclure.**
Les multiples communs proposés sont $24$ et $48$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $24$ » et la proposition C : « $48$ ».`,
    r`**Étape 1 — Traduire le problème.**
La première ligne repasse toutes les $12$ minutes, donc aux temps $12, 24, 36, \ldots$ minutes. La seconde repasse aux temps $18, 36, 54, \ldots$ minutes. Elles repartent ensemble au premier instant commun à ces deux listes.

**Étape 2 — Chercher le PPCM.**
Les multiples de $12$ sont $12, 24, 36, 48, \ldots$ et ceux de $18$ sont $18, 36, 54, \ldots$ Le plus petit multiple strictement positif commun est $36$.

**Étape 3 — Vérifier.**
En $36$ minutes, la première ligne a fait $36/12 = 3$ passages et la seconde $36/18 = 2$ passages. Aucun instant plus petit ne convient : $12$ et $24$ ne sont pas multiples de $18$. Elles repartiront donc ensemble au bout de $36$ minutes.

> **Conclusion.** Elles repartiront ensemble au bout de $\boxed{36}$ minutes.`,
    r`**Étape 1 — Rappeler la définition.**
Le PPCM de deux entiers non nuls $a$ et $b$ est le plus petit multiple strictement positif commun à $a$ et $b$. En particulier, c'est un multiple de $a$ et un multiple de $b$.

**Étape 2 — Éliminer les autres propositions.**
- A est fausse : $\mathrm{PPCM}(4\,;\,6) = 12$ n'est pas inférieur à $4$ et $6$ (au contraire, il est supérieur ou égal à chacun d'eux).
- C est fausse : le PPCM est un multiple commun, pas nécessairement un diviseur (par exemple $12$ ne divise pas $4$).
- D est fausse : avec $a = 4$ et $b = 6$, $ab = 24$ tandis que $\mathrm{PPCM}(4\,;\,6) = 12$.

**Étape 3 — Conclure.**
La proposition B décrit exactement la définition.

> **Conclusion.** La bonne réponse est la proposition B : « un multiple de $a$ et de $b$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Le PPCM de deux entiers non nuls est le plus petit élément d'un ensemble de multiples strictement positifs : c'est donc un entier strictement positif, en particulier $\mathrm{PPCM}(a\,;\,b) \ge 1$. A est vraie.

**Étape 2 — Vérifier B et D.**
Par définition, $\mathrm{PPCM}(a\,;\,b)$ est un multiple commun à $a$ et $b$ : il est donc divisible par $a$ et par $b$. B est vraie. L'ensemble des multiples communs ne change pas si on échange $a$ et $b$, donc $\mathrm{PPCM}(a\,;\,b) = \mathrm{PPCM}(b\,;\,a)$. D est vraie.

**Étape 3 — Éliminer C.**
Avec $a = 4$ et $b = 6$, $\mathrm{PPCM}(4\,;\,6) = 12$, qui est strictement supérieur à $|a| = 4$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PPCM}(a\,;\,b) \ge 1$ », la proposition B : « $\mathrm{PPCM}(a\,;\,b)$ est divisible par $a$ et par $b$ » et la proposition D : « $\mathrm{PPCM}(a\,;\,b) = \mathrm{PPCM}(b\,;\,a)$ ».`,
    r`**Étape 1 — Lister les multiples de $10$.**
Les multiples strictement positifs de $10$ sont $10, 20, 30, 40, \ldots$

**Étape 2 — Chercher le premier multiple de $15$.**
Dans cette liste, on teste la divisibilité par $15$ : $10$ et $20$ ne sont pas divisibles par $15$ ; $30 = 15 \times 2$ l'est.

**Étape 3 — Conclure.**
Le plus petit multiple strictement positif commun à $10$ et $15$ est donc $30$.

> **Conclusion.** On a $\mathrm{PPCM}(10\,;\,15) = \boxed{30}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Soient $a$ et $b$ deux entiers strictement positifs tels que $\mathrm{PPCM}(a\,;\,b) = ab$. Supposons qu'ils aient un diviseur commun $d > 1$. Écrivons $a = d a'$ et $b = d b'$ avec $a', b'$ entiers.

**Étape 2 — Construire un multiple commun plus petit.**
Le nombre $\frac{ab}{d} = d a' b'$ est un multiple de $a$ (car $\frac{ab}{d} = a \times b'$) et un multiple de $b$ (car $\frac{ab}{d} = b \times a'$). Il est strictement positif et strictement inférieur à $ab$ puisque $d > 1$. Cela contredit le fait que $ab$ est le plus petit multiple commun.

**Étape 3 — Conclure.**
Donc $a$ et $b$ n'ont aucun diviseur commun supérieur à $1$ : ils sont premiers entre eux. Réciproquement, pour $a = 2$ et $b = 3$, $\mathrm{PPCM}(2\,;\,3) = 6 = 2 \times 3$.

> **Conclusion.** La bonne réponse est la proposition D : « $a$ et $b$ sont premiers entre eux ».`,
    r`**Étape 1 — Traduire la condition de retour.**
Si $N$ dents défilent, la roue de $24$ dents fait $N/24$ tours et celle de $18$ dents fait $N/18$ tours. Pour que chacune revienne à sa position initiale, ces deux nombres de tours doivent être des entiers : $N$ doit être un multiple de $24$ et un multiple de $18$.

**Étape 2 — Chercher le plus petit $N$.**
Les multiples de $24$ sont $24, 48, 72, 96, \ldots$ et ceux de $18$ sont $18, 36, 54, 72, \ldots$ Le premier multiple commun est $72$.

**Étape 3 — Vérifier.**
Pour $N = 72$ : $72/24 = 3$ tours pour la première roue et $72/18 = 4$ tours pour la seconde. Les deux reviennent bien à leur position initiale, et $72$ est le plus petit nombre de dents possible.

> **Conclusion.** Le nombre minimal de dents est $\boxed{72}$.`,
    r`**Étape 1 — Chercher les multiples communs.**
Les multiples strictement positifs de $8$ sont $8, 16, 24, 32, \ldots$ et ceux de $12$ sont $12, 24, 36, \ldots$ Le plus petit multiple commun est $24$.

**Étape 2 — Éliminer les autres propositions.**
- $4$ est un diviseur commun de $8$ et $12$, mais ce n'est pas un multiple de $8$ ni de $12$ : $4$ ne convient pas.
- $48$ et $96$ sont bien des multiples communs de $8$ et $12$, mais ils sont plus grands que $24$.

**Étape 3 — Conclure.**
Le plus petit multiple strictement positif commun à $8$ et $12$ est $24$.

> **Conclusion.** La bonne réponse est la proposition C : « $24$ ».`,
    r`**Étape 1 — Trouver le PPCM de $12$ et $15$.**
Les multiples de $12$ sont $12, 24, 36, 48, 60, \ldots$ et ceux de $15$ sont $15, 30, 45, 60, \ldots$ Le plus petit multiple commun est $60$. Les multiples communs à $12$ et $15$ sont donc les multiples de $60$ : $60, 120, 180, 240, \ldots$

**Étape 2 — Tester chaque proposition.**
- $60 = 12 \times 5 = 15 \times 4$ : multiple commun, il convient.
- $90$ est multiple de $15$ ($6 \times 15$) et de $12$ ? $90 = 12 \times 7 + 6$, non : il ne convient pas.
- $120 = 60 \times 2 = 12 \times 10 = 15 \times 8$ : multiple commun, il convient.
- $180 = 60 \times 3 = 12 \times 15 = 15 \times 12$ : multiple commun, il convient.

**Étape 3 — Conclure.**
Les multiples communs proposés sont $60$, $120$ et $180$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $60$ », la proposition C : « $120$ » et la proposition D : « $180$ ».`,
    r`**Étape 1 — Calculer le PPCM de $6$ et de $8$.**
Les multiples de $6$ sont $6, 12, 18, 24, \ldots$ et ceux de $8$ sont $8, 16, 24, \ldots$ Donc $\mathrm{PPCM}(6\,;\,8) = 24$. Les instants où les deux premières sonneries retentissent ensemble sont donc les multiples de $24$ minutes.

**Étape 2 — Croiser avec la troisième sonnerie.**
La troisième sonne toutes les $10$ minutes. Il faut donc un multiple commun à $24$ et $10$. Les multiples de $24$ sont $24, 48, 72, 96, 120, \ldots$ et $120 = 10 \times 12$ est le premier à être multiple de $10$. Ainsi $\mathrm{PPCM}(6\,;\,8\,;\,10) = 120$.

**Étape 3 — Vérifier.**
En $120$ minutes : $120/6 = 20$ sonneries, $120/8 = 15$ sonneries et $120/10 = 12$ sonneries. Les trois sonnent bien ensemble au bout de $120$ minutes, soit $2$ heures.

> **Conclusion.** Elles sonneront à nouveau ensemble au bout de $\boxed{120}$ minutes.`,
    r`**Étape 1 — Simplifier le membre de droite.**
Les multiples strictement positifs de $-a$ sont les mêmes que ceux de $a$ : un entier $M > 0$ vérifie $a \mid M$ si et seulement si $-a \mid M$. L'ensemble des multiples strictement positifs communs à $-a$ et $b$ est donc identique à celui des multiples communs à $a$ et $b$.

**Étape 2 — Conclure pour l'égalité B.**
Ces deux ensembles ayant le même plus petit élément, on a toujours :
$$\mathrm{PPCM}(-a\,;\,b) = \mathrm{PPCM}(a\,;\,b).$$
La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
- A est fausse : pour $a = 4$ et $b = 6$, $\mathrm{PPCM}(4\,;\,6) = 12 \neq 24 = ab$.
- C est fausse : $\mathrm{PGCD}(4\,;\,6) = 2 \neq 12 = \mathrm{PPCM}(4\,;\,6)$.
- D est fausse : $a + b = 10 \neq 12$ pour $a = 4$, $b = 6$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{PPCM}(a\,;\,b) = \mathrm{PPCM}(-a\,;\,b)$ ».`,
    r`**Étape 1 — Utiliser la divisibilité par le PPCM.**
Si $\mathrm{PPCM}(12\,;\,b) = 60$, alors $b$ divise $60$ (le PPCM est un multiple de $b$). Décomposons : $60 = 2^2 \times 3 \times 5$ et $12 = 2^2 \times 3$.

**Étape 2 — Identifier le facteur manquant.**
Le nombre $12$ fournit déjà les facteurs $2^2$ et $3$. Pour que le PPCM contienne le facteur $5$, il faut que $b$ soit divisible par $5$. Comme $b$ divise $60$, on peut écrire $b = 5d$ avec $d$ diviseur de $12$ (les diviseurs de $12$ sont $1, 2, 3, 4, 6, 12$).

**Étape 3 — Vérifier et compter.**
Les valeurs obtenues sont $b = 5, 10, 15, 20, 30, 60$. Pour chacune, $\mathrm{PPCM}(12\,;\,5d) = 5 \times \mathrm{PPCM}(12\,;\,d) = 5 \times 12 = 60$ car $d$ divise $12$. Il y a donc $6$ valeurs de $b$.

> **Conclusion.** Il y a $\boxed{6}$ entiers $b$ qui conviennent.`,
    r`**Étape 1 — Montrer que $ab$ est un multiple commun.**
Soient $a$ et $b$ deux entiers strictement positifs. Alors $ab = a \times b$ est un multiple de $a$ (quotient $b$) et un multiple de $b$ (quotient $a$). C'est donc un multiple strictement positif commun à $a$ et $b$.

**Étape 2 — Utiliser la minimalité du PPCM.**
Le PPCM est le plus petit des multiples strictement positifs communs à $a$ et $b$. Comme $ab$ est l'un d'eux, on a nécessairement :
$$\mathrm{PPCM}(a\,;\,b) \le ab.$$
La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
- B est fausse : pour $a = 2$ et $b = 3$, $\mathrm{PPCM}(2\,;\,3) = 6 = ab$ (il y a égalité, pas inégalité stricte).
- C est fausse : pour $a = b = 2$, $\mathrm{PPCM}(2\,;\,2) = 2 < 4 = ab$.
- D est fausse : pour $a = b = 2$, $a + b = 4 \neq 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{PPCM}(a\,;\,b) \le ab$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : si $a$ et $b$ sont premiers entre eux, tout multiple commun $M$ est divisible par $a$ et par $b$. Comme $a$ et $b$ n'ont aucun facteur premier commun, $ab$ divise $M$. Le plus petit multiple commun positif est donc $ab$. A est vraie.
- B : si $a$ divise $b$, alors $b$ est un multiple de $a$ et de $b$. Aucun multiple strictement positif de $b$ n'est plus petit que $b$, donc $\mathrm{PPCM}(a\,;\,b) = b$. B est vraie.

**Étape 2 — Éliminer la proposition C.**
$\mathrm{PPCM}(a\,;\,a) = a$, et non $1$ (sauf si $a = 1$). Par exemple $\mathrm{PPCM}(5\,;\,5) = 5 \neq 1$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
Soit $M$ un multiple commun à $a$ et $b$, et $L = \mathrm{PPCM}(a\,;\,b)$. La division euclidienne de $M$ par $L$ donne $M = qL + r$. Comme $a$ et $b$ divisent $M$ et $L$, ils divisent $r$. Si $r > 0$, $r$ serait un multiple commun strictement positif plus petit que $L$, ce qui contredit la définition de $L$. Donc $r = 0$ et $L$ divise $M$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PPCM}(a\,;\,b) = ab$. », la proposition B : « Si $a$ divise $b$, alors $\mathrm{PPCM}(a\,;\,b) = b$. » et la proposition D : « Tout multiple commun à $a$ et $b$ est un multiple de $\mathrm{PPCM}(a\,;\,b)$. »`,
    r`**Étape 1 — Déterminer les valeurs possibles de $a$ et $b$.**
Si $\mathrm{PPCM}(a\,;\,b) = 12$, alors $a$ et $b$ sont des diviseurs de $12$. Les diviseurs strictement positifs de $12$ sont $1, 2, 3, 4, 6, 12$.

**Étape 2 — Compter suivant la valeur de $a$.**
Pour chaque $a$, on cherche les $b$ diviseurs de $12$ tels que $\mathrm{PPCM}(a\,;\,b) = 12$ :
- $a = 1$ : $b = 12$ (1 couple) ;
- $a = 2$ : $b$ doit apporter les facteurs $4$ et $3$, donc $b = 12$ (1 couple) ;
- $a = 3$ : $b$ doit être multiple de $4$, donc $b = 4$ ou $12$ (2 couples) ;
- $a = 4$ : $b$ doit être multiple de $3$, donc $b = 3, 6, 12$ (3 couples) ;
- $a = 6$ : $b$ doit être multiple de $4$, donc $b = 4$ ou $12$ (2 couples) ;
- $a = 12$ : tout diviseur $b$ de $12$ convient, soit $6$ couples.

**Étape 3 — Additionner.**
$$1 + 1 + 2 + 3 + 2 + 6 = 15.$$

> **Conclusion.** Il y a $\boxed{15}$ couples qui conviennent.`,
    r`**Étape 1 — Condition nécessaire.**
Si $\mathrm{PPCM}(a\,;\,b) = a$, alors $a$ est un multiple de $b$ (le PPCM est un multiple commun). Donc $b$ divise $a$.

**Étape 2 — Réciproque.**
Supposons que $b$ divise $a$. Alors $a$ est un multiple de $a$ et un multiple de $b$ : c'est un multiple commun strictement positif. De plus, tout multiple strictement positif de $a$ est supérieur ou égal à $a$. Donc le plus petit multiple commun est $a$ :
$$\mathrm{PPCM}(a\,;\,b) = a.$$

**Étape 3 — Éliminer les autres propositions.**
- A est fausse : avec $a = 2$ et $b = 6$, $a$ divise $b$ mais $\mathrm{PPCM}(2\,;\,6) = 6 \neq 2$.
- C est fausse : avec $a = 4$ et $b = 2$, $b$ divise $a$ et $\mathrm{PPCM}(4\,;\,2) = 4 = a$ sans avoir $a = b$.
- D est fausse : $a = 2$ et $b = 3$ sont premiers entre eux mais $\mathrm{PPCM}(2\,;\,3) = 6 \neq 2$.

> **Conclusion.** La bonne réponse est la proposition B : « Lorsque $b$ divise $a$ ».`,
  ],
  "2nde-arithmetique-p6-s2": [
    r`**Étape 1 — Décomposer $36$ étape par étape.**
On a $36 = 6 \times 6$, puis $6 = 2 \times 3$. Donc :
$$36 = 2 \times 3 \times 2 \times 3 = 2^2 \times 3^2.$$

**Étape 2 — Vérifier que chaque facteur est premier.**
Les nombres $2$ et $3$ sont premiers, et l'écriture ne contient que des puissances de nombres premiers. C'est donc la décomposition en produit de facteurs premiers.

**Étape 3 — Éliminer les autres propositions.**
A, $4 \times 9$, et D, $6^2$, utilisent des facteurs composés ($4$, $9$, $6$) : ce ne sont pas des décompositions en facteurs premiers. C, $2 \times 3 \times 6$, contient le facteur composé $6$, qui se décompose encore en $2 \times 3$.

> **Conclusion.** La bonne réponse est la proposition B : « $2^2 \times 3^2$ ».`,
    r`**Étape 1 — Décomposer $36$ et $60$.**
On a :
$$36 = 2^2 \times 3^2, \qquad 60 = 2^2 \times 3 \times 5.$$

**Étape 2 — Prendre les exposants minimaux.**
Pour chaque nombre premier présent, on prend le plus petit des deux exposants (un facteur absent a pour exposant $0$) :
- pour $2$ : $\min(2\,;\,2) = 2$ ;
- pour $3$ : $\min(2\,;\,1) = 1$ ;
- pour $5$ : $\min(0\,;\,1) = 0$.

Donc $\mathrm{PGCD}(36\,;\,60) = 2^2 \times 3^1 = 12$.

**Étape 3 — Vérifier.**
$36 = 12 \times 3$ et $60 = 12 \times 5$, et $\mathrm{PGCD}(3\,;\,5) = 1$ : le diviseur commun $12$ est bien le plus grand.

> **Conclusion.** On a $\mathrm{PGCD}(36\,;\,60) = \boxed{12}$.`,
    r`**Étape 1 — Décomposer $12$ et $18$.**
On a :
$$12 = 2^2 \times 3, \qquad 18 = 2 \times 3^2.$$

**Étape 2 — Prendre les exposants maximaux.**
Pour chaque nombre premier, on prend le plus grand des deux exposants :
- pour $2$ : $\max(2\,;\,1) = 2$ ;
- pour $3$ : $\max(1\,;\,2) = 2$.

Donc $\mathrm{PPCM}(12\,;\,18) = 2^2 \times 3^2 = 4 \times 9 = 36$.

**Étape 3 — Vérifier.**
$36 = 12 \times 3 = 18 \times 2$ est un multiple commun. De plus, tout multiple commun est divisible par $2^2$ et $3^2$, donc par $36$ : $36$ est bien le plus petit.

> **Conclusion.** On a $\mathrm{PPCM}(12\,;\,18) = \boxed{36}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Si $a = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ et $b = p_1^{\beta_1} \cdots p_r^{\beta_r}$ avec la même liste de nombres premiers (exposant $0$ pour les facteurs absents), alors :
$$\mathrm{PGCD}(a\,;\,b) = p_1^{\min(\alpha_1,\beta_1)} \cdots p_r^{\min(\alpha_r,\beta_r)}.$$

**Étape 2 — Interpréter.**
Un diviseur commun doit avoir des exposants inférieurs ou égaux à la fois à ceux de $a$ et à ceux de $b$. Pour obtenir le plus grand diviseur commun, on choisit donc pour chaque nombre premier le plus petit des deux exposants (le minimum).

**Étape 3 — Comparer avec les autres propositions.**
Le maximum des exposants donne le PPCM, pas le PGCD. La somme ou le produit des exposants ne correspondent à aucune des deux formules.

> **Conclusion.** La bonne réponse est la proposition A : « le minimum des exposants ».`,
    r`**Étape 1 — Définir une décomposition en facteurs premiers.**
Une décomposition en produit de facteurs premiers doit n'écrire que des nombres premiers, éventuellement élevés à des puissances.

**Étape 2 — Tester chaque écriture.**
- A : $2^2 \times 3 \times 5 = 4 \times 3 \times 5 = 60$. Les facteurs $2$, $3$, $5$ sont premiers : c'est une décomposition en facteurs premiers.
- B : $4 \times 9 = 36$ est juste, mais $4$ et $9$ ne sont pas premiers ($4 = 2^2$, $9 = 3^2$).
- C : $2 \times 5^2 \times 7 = 2 \times 25 \times 7 = 350$. Les facteurs $2$, $5$, $7$ sont premiers : c'est une décomposition en facteurs premiers.
- D : $2 \times 15 = 30$ est juste, mais $15 = 3 \times 5$ n'est pas premier.

**Étape 3 — Conclure.**
Seules les écritures A et C sont des décompositions en produit de facteurs premiers.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^2 \times 3 \times 5$ » et la proposition C : « $2 \times 5^2 \times 7$ ».`,
    r`**Étape 1 — Écrire les décompositions avec la même liste de nombres premiers.**
Les nombres premiers présents sont $2$, $3$ et $5$. On ajoute l'exposant $0$ lorsque le facteur est absent :
$$a = 2^3 \times 3^2 \times 5^1, \qquad b = 2^2 \times 3^4 \times 5^0.$$

**Étape 2 — Prendre les exposants minimaux.**
- Pour $2$ : $\min(3\,;\,2) = 2$ ;
- pour $3$ : $\min(2\,;\,4) = 2$ ;
- pour $5$ : $\min(1\,;\,0) = 0$.

Ainsi $\mathrm{PGCD}(a\,;\,b) = 2^2 \times 3^2 \times 5^0 = 2^2 \times 3^2 = 4 \times 9 = 36$.

**Étape 3 — Vérifier.**
$360 = 36 \times 10$ et $324 = 36 \times 9$, et $\mathrm{PGCD}(10\,;\,9) = 1$ : le PGCD est bien $36$.

> **Conclusion.** On a $\mathrm{PGCD}(a\,;\,b) = \boxed{36}$.`,
    r`**Étape 1 — Compléter les décompositions.**
Les nombres premiers présents sont $2$, $3$, $5$ et $7$ :
$$a = 2^4 \times 3^1 \times 5^2 \times 7^0, \qquad b = 2^2 \times 3^3 \times 5^0 \times 7^1.$$

**Étape 2 — Prendre les exposants maximaux.**
- Pour $2$ : $\max(4\,;\,2) = 4$ ;
- pour $3$ : $\max(1\,;\,3) = 3$ ;
- pour $5$ : $\max(2\,;\,0) = 2$ ;
- pour $7$ : $\max(0\,;\,1) = 1$.

Donc $\mathrm{PPCM}(a\,;\,b) = 2^4 \times 3^3 \times 5^2 \times 7$.

**Étape 3 — Calculer la valeur.**
$$2^4 \times 3^3 \times 5^2 \times 7 = 16 \times 27 \times 25 \times 7 = 432 \times 175 = 75\,600.$$
Ce nombre est bien divisible par $a$ et par $b$.

> **Conclusion.** On a $\mathrm{PPCM}(a\,;\,b) = \boxed{75600}$.`,
    r`**Étape 1 — Identifier la règle du PPCM.**
Pour le PPCM, on prend pour chaque nombre premier le maximum des exposants figurant dans les deux décompositions, en donnant l'exposant $0$ aux facteurs absents.

**Étape 2 — Appliquer aux deux nombres.**
On a $a = 2^3 \times 3^2 \times 5$ et $b = 2^2 \times 3^4$ (donc $5$ a pour exposant $0$ dans $b$). Pour chaque nombre premier :
- pour $2$ : $\max(3\,;\,2) = 3$ ;
- pour $3$ : $\max(2\,;\,4) = 4$ ;
- pour $5$ : $\max(1\,;\,0) = 1$.

Ainsi $\mathrm{PPCM}(a\,;\,b) = 2^3 \times 3^4 \times 5 = 8 \times 81 \times 5 = 3240$.

**Étape 3 — Éliminer les autres propositions.**
$36 = 2^2 \times 3^2$ est le PGCD, pas le PPCM. $360 = 2^3 \times 3^2 \times 5$ est égal à $a$ et ne contient pas $3^4$. $324 = 2^2 \times 3^4$ n'est pas divisible par $a$ (il manque $2 \times 5$). Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2^3 \times 3^4 \times 5 = 3240$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
D'après le cours, le PGCD s'obtient en prenant le minimum des exposants de chaque nombre premier. A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Le PPCM s'obtient avec le maximum des exposants : B est vraie. Pour chaque nombre premier, l'exposant dans le PGCD est le minimum et l'exposant dans le PPCM est le maximum ; comme $\min(\alpha,\beta) \le \max(\alpha,\beta)$, le PGCD divise le PPCM. D est vraie.

**Étape 3 — Éliminer la proposition C.**
Si un nombre premier $p$ est absent de la décomposition de $a$, son exposant dans $a$ vaut $0$. Son exposant dans le PGCD est donc $\min(0\,;\,\beta) = 0$ : il ne peut pas figurer dans le PGCD. C est fausse. Exemple : $a = 2^3 \times 5$ et $b = 2 \times 3$ ont pour PGCD $2$, sans le facteur $3$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b)$ s'obtient avec les exposants minimaux. », la proposition B : « $\mathrm{PPCM}(a\,;\,b)$ s'obtient avec les exposants maximaux. » et la proposition D : « $\mathrm{PPCM}(a\,;\,b)$ est un multiple de $\mathrm{PGCD}(a\,;\,b)$. »`,
    r`**Étape 1 — Décomposer $84$ et $126$.**
On a :
$$84 = 4 \times 21 = 2^2 \times 3 \times 7,$$
$$126 = 2 \times 63 = 2 \times 9 \times 7 = 2 \times 3^2 \times 7.$$

**Étape 2 — Prendre les exposants maximaux.**
- Pour $2$ : $\max(2\,;\,1) = 2$ ;
- pour $3$ : $\max(1\,;\,2) = 2$ ;
- pour $7$ : $\max(1\,;\,1) = 1$.

Donc $\mathrm{PPCM}(84\,;\,126) = 2^2 \times 3^2 \times 7$.

**Étape 3 — Calculer.**
$$2^2 \times 3^2 \times 7 = 4 \times 9 \times 7 = 252.$$
Vérification : $252 = 84 \times 3 = 126 \times 2$ ; c'est bien un multiple commun, et le plus petit possible d'après la règle des exposants maximaux.

> **Conclusion.** On a $\mathrm{PPCM}(84\,;\,126) = \boxed{252}$.`,
    r`**Étape 1 — Calculer le PGCD.**
On a $a = 2^3 \times 3^2 \times 5$ et $b = 2^2 \times 3 \times 7$. En prenant les exposants minimaux :
$$\mathrm{PGCD}(a\,;\,b) = 2^{\min(3,2)} \times 3^{\min(2,1)} = 2^2 \times 3 = 12.$$

**Étape 2 — Calculer le PPCM.**
En prenant les exposants maximaux (les facteurs absents ont pour exposant $0$) :
$$\mathrm{PPCM}(a\,;\,b) = 2^{\max(3,2)} \times 3^{\max(2,1)} \times 5^{\max(1,0)} \times 7^{\max(0,1)} = 2^3 \times 3^2 \times 5 \times 7.$$
Ainsi $\mathrm{PPCM}(a\,;\,b) = 8 \times 9 \times 5 \times 7 = 2520$.

**Étape 3 — Additionner.**
$$12 + 2520 = 2532.$$
On peut contrôler que $a = 2^3 \times 3^2 \times 5 = 360$ et $b = 2^2 \times 3 \times 7 = 84$, et que $12 \times 2520 = 360 \times 84 = 30\,240$.

> **Conclusion.** La somme demandée est $\boxed{2532}$.`,
    r`**Étape 1 — Appliquer la règle des exposants minimaux.**
Dans $p^2 q^3$, les exposants sont $2$ pour $p$ et $3$ pour $q$ (le facteur $r$ est absent, donc d'exposant $0$). Dans $p^4 q r^2$, ils sont $4$ pour $p$, $1$ pour $q$ et $2$ pour $r$.

**Étape 2 — Prendre le minimum pour chaque nombre premier.**
- Pour $p$ : $\min(2\,;\,4) = 2$ ;
- pour $q$ : $\min(3\,;\,1) = 1$ ;
- pour $r$ : $\min(0\,;\,2) = 0$.

Le PGCD est donc $p^2 q^1 = p^2 q$.

**Étape 3 — Éliminer les autres propositions.**
$p^4 q^3$ n'est pas un diviseur commun : son exposant de $p$ est $4$, or $p^4$ ne divise pas $p^2 q^3$. De même $p^2 q^3 r^2$ ne divise pas $p^4 q r^2$ (exposant de $q$ trop grand) et $p^4 q r^2$ ne divise pas $p^2 q^3$ (exposant de $p$ trop grand). Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $p^2 q$ ».`,
    r`**Étape 1 — Calculer le PGCD.**
Les nombres premiers présents sont $2$, $3$, $5$ et $7$. On prend les exposants minimaux :
- pour $2$ : $\min(3\,;\,2) = 2$ ;
- pour $3$ : $\min(0\,;\,1) = 0$ ;
- pour $5$ : $\min(2\,;\,3) = 2$ ;
- pour $7$ : $\min(1\,;\,0) = 0$.

Donc $\mathrm{PGCD}(a\,;\,b) = 2^2 \times 5^2 = 4 \times 25 = 100$. La proposition A est vraie et la proposition C, qui donne $500$, est fausse.

**Étape 2 — Calculer le PPCM.**
On prend maintenant les exposants maximaux :
$$\mathrm{PPCM}(a\,;\,b) = 2^3 \times 3^1 \times 5^3 \times 7^1 = 8 \times 3 \times 125 \times 7 = 21\,000.$$
La proposition B est vraie.

**Étape 3 — Vérifier la proposition D.**
Par construction, les exposants du PPCM sont les maxima des exposants de $a$ et de $b$ : ils sont donc supérieurs ou égaux à ceux de $a$ et à ceux de $b$. Ainsi $\mathrm{PPCM}(a\,;\,b)$ est divisible par $a$ et par $b$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b) = 100$ », la proposition B : « $\mathrm{PPCM}(a\,;\,b) = 21\,000$ » et la proposition D : « $\mathrm{PPCM}(a\,;\,b)$ est divisible par $a$ et par $b$. »`,
    r`**Étape 1 — Repérer les nombres premiers communs.**
On a $a = 2^5 \times 3^2 \times 11$ et $b = 2^3 \times 3^4 \times 5$. Les nombres premiers communs aux deux décompositions sont $2$ et $3$. Les facteurs $11$ (absent de $b$) et $5$ (absent de $a$) ne peuvent pas figurer dans le PGCD.

**Étape 2 — Prendre les exposants minimaux.**
- Pour $2$ : $\min(5\,;\,3) = 3$ ;
- pour $3$ : $\min(2\,;\,4) = 2$.

Ainsi $\mathrm{PGCD}(a\,;\,b) = 2^3 \times 3^2 = 8 \times 9 = 72$.

**Étape 3 — Écarter les autres valeurs.**
$144 = 2^4 \times 3^2$ et $216 = 2^3 \times 3^3$ ne divisent pas $a$ (l'exposant de $2$ ou de $3$ est trop grand) ; $36 = 2^2 \times 3^2$ divise bien $a$ et $b$, mais n'est pas le plus grand puisque $72$ convient aussi.

> **Conclusion.** La bonne réponse est la proposition C : « $72$ ».`,
    r`**Étape 1 — Analyser le PGCD.**
Si les décompositions de $a$ et de $b$ n'ont aucun nombre premier en commun, alors pour chaque nombre premier l'un au moins des deux exposants est nul. Le minimum des exposants est donc toujours $0$, et :
$$\mathrm{PGCD}(a\,;\,b) = 1.$$

**Étape 2 — Analyser le PPCM.**
Pour le PPCM, on prend le maximum des exposants. Comme aucun nombre premier n'apparaît à la fois dans les deux décompositions, le maximum est simplement l'exposant du nombre premier dans celui des deux entiers qui le contient. Le PPCM est donc le produit de tous les facteurs premiers de $a$ et de $b$, chacun avec son exposant : c'est $ab$.

**Étape 3 — Éliminer les autres propositions.**
A et B donnent un PGCD différent de $1$ ; D donne un PPCM égal à $a + b$, ce qui est faux en général (avec $a = 4$ et $b = 9$, $ab = 36$ alors que $a + b = 13$). Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{PGCD}(a\,;\,b) = 1$ et $\mathrm{PPCM}(a\,;\,b) = ab$ ».`,
    r`**Étape 1 — Utiliser les exposants du PGCD et du PPCM.**
On a $a = 2^4 \times 3^2 \times 7^1$. Pour chaque nombre premier $p$, l'exposant de $p$ dans $b$, noté $\beta$, vérifie :
$$\min(\alpha\,;\,\beta) = \text{exposant dans le PGCD}, \qquad \max(\alpha\,;\,\beta) = \text{exposant dans le PPCM},$$
où $\alpha$ est l'exposant dans $a$.

**Étape 2 — Déterminer les exposants de $b$.**
- Pour $2$ : $\alpha = 4$, le PGCD donne $\min(4\,;\,\beta) = 3$, donc $\beta = 3$ (et $\max(4\,;\,3) = 4$, cohérent avec le PPCM).
- Pour $3$ : $\alpha = 2$, le PGCD donne $\min(2\,;\,\beta) = 2$, donc $\beta \ge 2$ ; le PPCM donne $\max(2\,;\,\beta) = 3$, donc $\beta = 3$.
- Pour $5$ : $\alpha = 0$, le PPCM donne $\max(0\,;\,\beta) = 1$, donc $\beta = 1$.
- Pour $7$ : $\alpha = 1$, le PGCD donne $\min(1\,;\,\beta) = 0$, donc $\beta = 0$ (et $\max(1\,;\,0) = 1$, cohérent avec le PPCM).

**Étape 3 — Calculer $b$ et vérifier.**
Ainsi :
$$b = 2^3 \times 3^3 \times 5 = 8 \times 27 \times 5 = 1080.$$
Vérification : $\mathrm{PGCD}(1008\,;\,1080) = 72 = 2^3 \times 3^2$ et $\mathrm{PPCM}(1008\,;\,1080) = 15\,120 = 2^4 \times 3^3 \times 5 \times 7$.

> **Conclusion.** On a $b = \boxed{1080}$.`,
    r`**Étape 1 — Calculer les exposants du PGCD et du PPCM.**
On a $a = 2^4 \times 3^2 \times 5^3$ et $b = 2^2 \times 3^5 \times 5^1$.
- PGCD : exposants minimaux $2^{\min(4,2)} \times 3^{\min(2,5)} \times 5^{\min(3,1)} = 2^2 \times 3^2 \times 5$.
- PPCM : exposants maximaux $2^{\max(4,2)} \times 3^{\max(2,5)} \times 5^{\max(3,1)} = 2^4 \times 3^5 \times 5^3$.

**Étape 2 — Diviser le PPCM par le PGCD.**
En regroupant par nombre premier :
$$\frac{\mathrm{PPCM}(a\,;\,b)}{\mathrm{PGCD}(a\,;\,b)} = 2^{4-2} \times 3^{5-2} \times 5^{3-1} = 2^2 \times 3^3 \times 5^2.$$

**Étape 3 — Calculer et vérifier.**
$$2^2 \times 3^3 \times 5^2 = 4 \times 27 \times 25 = 108 \times 25 = 2700.$$
En effet, $\mathrm{PGCD}(a\,;\,b) = 2^2 \times 3^2 \times 5 = 180$ et $\mathrm{PPCM}(a\,;\,b) = 2^4 \times 3^5 \times 5^3 = 486\,000$, et $486\,000 / 180 = 2700$.

> **Conclusion.** Le quotient vaut $\boxed{2700}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $p$ est un nombre premier qui divise $\mathrm{PGCD}(a\,;\,b)$, alors son exposant dans le PGCD est le minimum des exposants de $p$ dans $a$ et dans $b$. Ce minimum est strictement positif, donc les deux exposants sont strictement positifs : $p$ divise $a$ et $p$ divise $b$. A est vraie.

**Étape 2 — Vérifier B et D.**
- B : si $p$ divise le PPCM, son exposant dans le PPCM est le maximum des exposants de $p$ dans $a$ et dans $b$. Ce maximum est strictement positif, donc l'un au moins des deux exposants est strictement positif : $p$ divise $a$ ou $p$ divise $b$. B est vraie.
- D : pour chaque nombre premier, l'exposant dans le PPCM est $\max(\alpha\,;\,\beta) \le \alpha + \beta$, qui est l'exposant dans $ab$. Donc le PPCM divise $ab$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
Si $a = b = 2$, alors $\mathrm{PGCD}(2\,;\,2) = 2$ et $\mathrm{PPCM}(2\,;\,2) = 2$ : ces deux nombres ne sont pas premiers entre eux. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si un nombre premier $p$ divise $\mathrm{PGCD}(a\,;\,b)$, alors $p$ divise $a$ et $b$. », la proposition B : « Si un nombre premier $p$ divise $\mathrm{PPCM}(a\,;\,b)$, alors $p$ divise $a$ ou $p$ divise $b$. » et la proposition D : « $\mathrm{PPCM}(a\,;\,b)$ divise $ab$. »`,
    r`**Étape 1 — Montrer que $a = b$ convient.**
Si $a = b$, alors les diviseurs positifs communs à $a$ et $a$ sont les diviseurs de $a$ : leur plus grand est $a$, donc $\mathrm{PGCD}(a\,;\,a) = a$. De même, le plus petit multiple strictement positif commun à $a$ et $a$ est $a$ lui-même, donc $\mathrm{PPCM}(a\,;\,a) = a$. Ainsi $\mathrm{PGCD}(a\,;\,a) = \mathrm{PPCM}(a\,;\,a)$.

**Étape 2 — Montrer que c'est la seule possibilité.**
Supposons $\mathrm{PGCD}(a\,;\,b) = \mathrm{PPCM}(a\,;\,b)$. Le PGCD divise $a$ et $b$, donc il est inférieur ou égal à $a$ et à $b$. Le PPCM est un multiple de $a$ et $b$, donc il est supérieur ou égal à $a$ et à $b$. Posons $d = \mathrm{PGCD}(a\,;\,b)$ et $m = \mathrm{PPCM}(a\,;\,b)$. On a :
$$d \le a \le m \quad\text{et}\quad d \le b \le m.$$
Comme $d = m$, toutes ces inégalités sont des égalités : $a = b = d$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse avec $a = 2$ et $b = 3$ : $\mathrm{PGCD} = 1$ et $\mathrm{PPCM} = 6$. C est fausse avec $a = 2$ et $b = 4$ : $\mathrm{PGCD} = 2$ et $\mathrm{PPCM} = 4$.

> **Conclusion.** La bonne réponse est la proposition B : « Lorsque $a = b$ ».`,
    r`**Étape 1 — Décomposer $360$, $12$ et $2520$.**
On a :
$$360 = 2^3 \times 3^2 \times 5, \qquad 12 = 2^2 \times 3, \qquad 2520 = 2^3 \times 3^2 \times 5 \times 7.$$

**Étape 2 — Utiliser l'égalité $\mathrm{PGCD} \times \mathrm{PPCM} = ab$ (ou les exposants).**
Pour chaque nombre premier, l'exposant dans $b$ se lit à partir des exposants dans $360$, dans le PGCD et dans le PPCM. Plus simplement, on sait que $\mathrm{PGCD}(360\,;\,b) \times \mathrm{PPCM}(360\,;\,b) = 360 \times b$, donc :
$$b = \frac{12 \times 2520}{360} = \frac{30\,240}{360} = 84.$$

**Étape 3 — Vérifier.**
On a $84 = 2^2 \times 3 \times 7$. Alors les exposants minimaux entre $360 = 2^3 \times 3^2 \times 5$ et $84 = 2^2 \times 3 \times 7$ donnent $2^2 \times 3 = 12$, et les exposants maximaux donnent $2^3 \times 3^2 \times 5 \times 7 = 2520$. Les deux conditions sont bien remplies.

> **Conclusion.** On a $b = \boxed{84}$.`,
  ],
  "2nde-arithmetique-p6-s3": [
    r`**Étape 1 — Rappeler le principe de l'algorithme.**
Pour calculer le PGCD de deux entiers strictement positifs $a$ et $b$, on effectue la division euclidienne de $a$ par $b$, puis on recommence avec le diviseur et le reste précédents. Les restes sont des entiers naturels strictement décroissants : la suite s'arrête donc au premier reste nul.

**Étape 2 — Identifier le PGCD.**
Le dernier reste non nul de cette suite est le PGCD de $a$ et $b$. Ce n'est ni le premier reste, ni un quotient, ni le reste nul final.

**Étape 3 — Conclure.**
La proposition A correspond au principe de l'algorithme d'Euclide.

> **Conclusion.** La bonne réponse est la proposition A : « le dernier reste non nul ».`,
    r`**Étape 1 — Écrire la première division.**
On divise $48$ par $18$ :
$$48 = 2 \times 18 + 12.$$
Le reste $12$ n'est pas nul, on continue.

**Étape 2 — Poursuivre les divisions.**
On divise $18$ par $12$ :
$$18 = 1 \times 12 + 6.$$
Puis on divise $12$ par $6$ :
$$12 = 2 \times 6 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le résultat.**
Le dernier reste non nul est $6$. On vérifie que $6$ divise $48$ ($48 = 8 \times 6$) et $18$ ($18 = 3 \times 6$), et que $\mathrm{PGCD}(8\,;\,3) = 1$ : c'est bien le PGCD.

> **Conclusion.** On a $\mathrm{PGCD}(48\,;\,18) = \boxed{6}$.`,
    r`**Étape 1 — Première division.**
On divise $35$ par $12$ :
$$35 = 2 \times 12 + 11.$$
Le reste $11$ est non nul : on continue avec $12$ et $11$.

**Étape 2 — Deuxième division.**
On divise $12$ par $11$ :
$$12 = 1 \times 11 + 1.$$
Le reste $1$ est non nul : on continue avec $11$ et $1$.

**Étape 3 — Dernière division.**
On divise $11$ par $1$ :
$$11 = 11 \times 1 + 0.$$
Le dernier reste non nul est $1$. Comme $35$ et $12$ n'ont pas d'autre diviseur positif commun que $1$, ils sont premiers entre eux.

> **Conclusion.** On a $\mathrm{PGCD}(35\,;\,12) = \boxed{1}$.`,
    r`**Étape 1 — Énoncer la division euclidienne.**
Soient $a$ un entier et $b$ un entier strictement positif. Il existe un unique couple d'entiers $(q\,;\,r)$ tel que :
$$a = bq + r \qquad\text{avec}\qquad 0 \le r < b.$$

**Étape 2 — Interpréter l'encadrement.**
Le reste $r$ est un entier positif ou nul, et il est strictement plus petit que le diviseur $b$. Les inégalités $0 < r \le b$ et $b \le r < 2b$ sont donc fausses en général, et $r \le 0$ ne convient que si $r = 0$.

**Étape 3 — Conclure.**
La caractérisation exacte du reste est $0 \le r < b$.

> **Conclusion.** La bonne réponse est la proposition A : « $0 \le r < b$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
D'après le principe de l'algorithme d'Euclide, les restes successifs $r_1, r_2, \ldots$ sont des entiers naturels qui vérifient $r_1 < b$ puis $r_{k+1} < r_k$ tant que le reste n'est pas nul. La suite est donc strictement décroissante jusqu'à $0$, et elle s'arrête forcément. A est vraie.

**Étape 2 — Vérifier B et C.**
Le dernier reste non nul est le PGCD de $a$ et $b$ : B est vraie. L'algorithme s'arrête précisément lorsque le reste obtenu est nul, ce qui arrive en un nombre fini d'étapes : C est vraie.

**Étape 3 — Éliminer la proposition D.**
Les quotients successifs ne donnent pas le PGCD. Par exemple, pour $48$ et $18$, les quotients sont $2$, $1$ et $2$, alors que le PGCD vaut $6$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les restes successifs forment une suite strictement décroissante d'entiers naturels. », la proposition B : « Le PGCD de $a$ et $b$ est le dernier reste non nul. » et la proposition C : « L'algorithme se poursuit jusqu'à obtenir un reste nul. »`,
    r`**Étape 1 — Diviser $221$ par $91$.**
$$221 = 2 \times 91 + 39.$$
Le reste $39$ n'est pas nul.

**Étape 2 — Diviser $91$ par $39$.**
$$91 = 2 \times 39 + 13.$$
Le reste $13$ n'est pas nul.

**Étape 3 — Diviser $39$ par $13$.**
$$39 = 3 \times 13 + 0.$$
Le reste est nul : le dernier reste non nul est $13$.

**Étape 4 — Conclure.**
On vérifie que $221 = 17 \times 13$ et $91 = 7 \times 13$, avec $\mathrm{PGCD}(17\,;\,7) = 1$. Donc $13$ est bien le PGCD.

> **Conclusion.** On a $\mathrm{PGCD}(221\,;\,91) = \boxed{13}$.`,
    r`**Étape 1 — Diviser $1071$ par $462$.**
$$1071 = 2 \times 462 + 147.$$
Le reste $147$ n'est pas nul.

**Étape 2 — Diviser $462$ par $147$.**
$$462 = 3 \times 147 + 21.$$
Le reste $21$ n'est pas nul.

**Étape 3 — Diviser $147$ par $21$.**
$$147 = 7 \times 21 + 0.$$
Le dernier reste non nul est $21$.

**Étape 4 — Vérifier.**
On a $1071 = 51 \times 21$ et $462 = 22 \times 21$, et $\mathrm{PGCD}(51\,;\,22) = 1$ : le PGCD est bien $21$.

> **Conclusion.** On a $\mathrm{PGCD}(1071\,;\,462) = \boxed{21}$.`,
    r`**Étape 1 — Première division.**
On divise $1540$ par $84$ :
$$1540 = 18 \times 84 + 28.$$
Le reste $28$ est non nul : une première division a été effectuée.

**Étape 2 — Deuxième division.**
On divise $84$ par $28$ :
$$84 = 3 \times 28 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Compter les divisions.**
Il y a eu exactement deux divisions euclidiennes : $1540$ par $84$, puis $84$ par $28$. Le dernier reste non nul est $28$, donc $\mathrm{PGCD}(1540\,;\,84) = 28$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Appliquer la division euclidienne.**
Puisque $b$ divise $a$, il existe un entier $q$ tel que $a = bq$. La division euclidienne de $a$ par $b$ s'écrit donc :
$$a = bq + 0,$$
avec un reste nul.

**Étape 2 — Conclure sur le PGCD.**
Le reste étant nul, l'algorithme s'arrête après cette première division. Le diviseur $b$ est alors le PGCD de $a$ et $b$ : en effet, $b$ divise $a$ et $b$, et aucun diviseur commun ne peut dépasser $b$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 56$ et $b = 7$ : $56 = 8 \times 7 + 0$, et $\mathrm{PGCD}(56\,;\,7) = 7 = b$. L'algorithme s'arrête bien dès la première division.

> **Conclusion.** La bonne réponse est la proposition A : « dès la première division ».`,
    r`**Étape 1 — Rappeler la condition sur le reste.**
Dans la division euclidienne d'un entier $a$ par $17$, le reste $r$ est un entier qui vérifie :
$$0 \le r < 17.$$
Les restes possibles sont donc $0, 1, 2, \ldots, 16$.

**Étape 2 — Tester chaque proposition.**
- $0$ vérifie $0 \le 0 < 17$ : c'est un reste possible (lorsque $17$ divise $a$).
- $16$ vérifie $0 \le 16 < 17$ : c'est un reste possible (par exemple $a = 33$ donne $33 = 1 \times 17 + 16$).
- $17$ ne convient pas, car le reste doit être strictement inférieur à $17$.
- $18$ ne convient pas non plus, car $18 \ge 17$.

**Étape 3 — Conclure.**
Seuls $0$ et $16$ peuvent être un reste modulo $17$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ » et la proposition B : « $16$ ».`,
    r`**Étape 1 — Première division.**
On divise $6327$ par $1829$ :
$$6327 = 3 \times 1829 + 840.$$
Le reste est $840$.

**Étape 2 — Poursuivre les divisions.**
$$1829 = 2 \times 840 + 149,$$
$$840 = 5 \times 149 + 95,$$
$$149 = 1 \times 95 + 54,$$
$$95 = 1 \times 54 + 41,$$
$$54 = 1 \times 41 + 13,$$
$$41 = 3 \times 13 + 2,$$
$$13 = 6 \times 2 + 1,$$
$$2 = 2 \times 1 + 0.$$

**Étape 3 — Lire le dernier reste non nul.**
La suite des restes est $840, 149, 95, 54, 41, 13, 2, 1, 0$. Le dernier reste non nul est $1$, donc les nombres $6327$ et $1829$ sont premiers entre eux.

> **Conclusion.** On a $\mathrm{PGCD}(6327\,;\,1829) = \boxed{1}$.`,
    r`**Étape 1 — Première division.**
On divise $1485$ par $765$ :
$$1485 = 1 \times 765 + 720.$$
Le reste est $720$.

**Étape 2 — Deuxième division.**
On divise $765$ par $720$ :
$$765 = 1 \times 720 + 45.$$
Le reste est $45$.

**Étape 3 — Troisième division.**
On divise $720$ par $45$ :
$$720 = 16 \times 45 + 0.$$
Le dernier reste non nul est $45$.

**Étape 4 — Vérifier.**
On a $1485 = 33 \times 45$ et $765 = 17 \times 45$, avec $\mathrm{PGCD}(33\,;\,17) = 1$. Le PGCD est donc bien $45$.

> **Conclusion.** On a $\mathrm{PGCD}(1485\,;\,765) = \boxed{45}$.`,
    r`**Étape 1 — Poser la première division.**
La première étape de l'algorithme d'Euclide consiste à diviser le plus grand nombre $391$ par le plus petit $299$ :
$$391 = 1 \times 299 + 92.$$
En effet, $391 - 299 = 92$, et $0 \le 92 < 299$.

**Étape 2 — Identifier le premier reste.**
Le premier reste obtenu est donc $92$. Les valeurs $79$, $90$ et $99$ ne correspondent pas à cette division : $90$ et $99$ ne sont pas obtenus en retranchant un multiple de $299$ à $391$.

**Étape 3 — Poursuivre pour vérifier.**
La suite est $299 = 3 \times 92 + 23$, puis $92 = 4 \times 23 + 0$. Le PGCD est $23$, et le premier reste était bien $92$.

> **Conclusion.** La bonne réponse est la proposition C : « $92$ ».`,
    r`**Étape 1 — Effectuer les premières divisions.**
$$144 = 1 \times 89 + 55,$$
$$89 = 1 \times 55 + 34,$$
$$55 = 1 \times 34 + 21,$$
$$34 = 1 \times 21 + 13,$$
$$21 = 1 \times 13 + 8.$$

**Étape 2 — Continuer jusqu'au reste nul.**
$$13 = 1 \times 8 + 5,$$
$$8 = 1 \times 5 + 3,$$
$$5 = 1 \times 3 + 2,$$
$$3 = 1 \times 2 + 1,$$
$$2 = 2 \times 1 + 0.$$

**Étape 3 — Compter les divisions.**
Chaque ligne écrite correspond à une division euclidienne. Il y en a exactement $10$, et le dernier reste non nul est $1$ : $\mathrm{PGCD}(144\,;\,89) = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
- A : les diviseurs communs à $a$ et $b$ ne changent pas si on échange les deux nombres, donc $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$. A est vraie.
- B : si $a = bq + r$, tout diviseur commun à $a$ et $b$ divise $r = a - bq$ ; réciproquement, tout diviseur commun à $b$ et $r$ divise $a = bq + r$. Les deux couples ont donc les mêmes diviseurs communs, et en particulier le même PGCD. B est vraie.
- D : c'est le principe même de l'algorithme d'Euclide. D est vraie.

**Étape 2 — Éliminer la proposition C.**
Le PGCD de $a$ et du reste $r$ n'est pas toujours égal au PGCD de $a$ et $b$. Prenons $a = 18$ et $b = 5$ : la division donne $18 = 3 \times 5 + 3$, donc $r = 3$. Or $\mathrm{PGCD}(18\,;\,5) = 1$ tandis que $\mathrm{PGCD}(18\,;\,3) = 3 \neq 1$. C est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,a)$ », la proposition B : « Si $a = bq + r$ avec $0 \le r < b$, alors $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,r)$. » et la proposition D : « Le PGCD de $a$ et $b$ est le dernier reste non nul dans l'algorithme d'Euclide. »`,
    r`**Étape 1 — Traduire le problème en PGCD.**
Si le côté d'un carré mesure $c$ mm, il faut que $c$ divise la longueur $2079$ et la largeur $945$ pour paver le rectangle sans découpe. La plus grande longueur possible est donc $\mathrm{PGCD}(2079\,;\,945)$.

**Étape 2 — Appliquer l'algorithme d'Euclide.**
On divise $2079$ par $945$ :
$$2079 = 2 \times 945 + 189.$$
Puis on divise $945$ par $189$ :
$$945 = 5 \times 189 + 0.$$
Le dernier reste non nul est $189$, donc $\mathrm{PGCD}(2079\,;\,945) = 189$.

**Étape 3 — Vérifier le pavage.**
Avec $c = 189$ mm, la longueur contient $2079 / 189 = 11$ carrés et la largeur $945 / 189 = 5$ carrés, soit $55$ carrés identiques. Aucun côté plus grand ne peut diviser à la fois $2079$ et $945$.

> **Conclusion.** La plus grande longueur possible du côté est $\boxed{189}$ mm.`,
    r`**Étape 1 — Factoriser le plus grand nombre.**
Posons $x = 10^5$. Alors $10^{10} - 1 = x^2 - 1 = (x - 1)(x + 1)$, soit :
$$10^{10} - 1 = (10^5 - 1)(10^5 + 1).$$
Ainsi $10^5 - 1$ divise $10^{10} - 1$.

**Étape 2 — Utiliser la propriété du PGCD.**
De manière générale, si un entier strictement positif $b$ divise un entier $a$, alors $\mathrm{PGCD}(a\,;\,b) = b$. Ici, avec $a = 10^{10} - 1$ et $b = 10^5 - 1$, on a bien $b \mid a$, donc :
$$\mathrm{PGCD}(10^{10}-1\,;\,10^5-1) = 10^5 - 1.$$

**Étape 3 — Calculer la valeur.**
$$10^5 - 1 = 100\,000 - 1 = 99\,999.$$
On peut aussi vérifier que l'algorithme d'Euclide s'arrête en une seule division, puisque $10^{10}-1 = (10^5+1)(10^5-1) + 0$.

> **Conclusion.** On a $\mathrm{PGCD}(10^{10}-1\,;\,10^5-1) = \boxed{99999}$.`,
    r`**Étape 1 — Majorer les diviseurs communs.**
Soit $d = \mathrm{PGCD}(n^2+n\,;\,n^2+1)$. Alors $d$ divise la différence :
$$(n^2 + n) - (n^2 + 1) = n - 1.$$
De plus, on peut écrire $n^2 + 1 = (n - 1)(n + 1) + 2$. Comme $d$ divise $n^2 + 1$ et $n - 1$, il divise $2$.

**Étape 2 — Utiliser la parité de $n$.**
Si $n$ est impair, alors $n + 1$ est pair, donc $n(n+1)$ est pair : $n^2 + n$ est divisible par $2$. Par ailleurs $n^2$ est impair, donc $n^2 + 1$ est pair. Ainsi $2$ est un diviseur commun de $n^2 + n$ et $n^2 + 1$.

**Étape 3 — Conclure.**
Le PGCD $d$ divise $2$ et il est divisible par $2$ : donc $d = 2$. Vérifions avec $n = 1$ : $\mathrm{PGCD}(2\,;\,2) = 2$ ; avec $n = 3$ : $\mathrm{PGCD}(12\,;\,10) = 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Notons $r_1, r_2, \ldots, r_k$ les restes successifs, $r_k$ étant le dernier reste non nul. Les divisions successives montrent que tout diviseur commun à $a$ et $b$ divise $r_1$, puis $r_2$, et ainsi de suite jusqu'à $r_k$ : A est vraie. Réciproquement, $r_k$ divise le reste précédent, puis remonte jusqu'à diviser $b$ et $a$ : B est vraie.

**Étape 2 — Éliminer la proposition C.**
Le PGCD de $a$ et $b$ divise $b$, donc il est inférieur ou égal à $b$. Il ne peut pas être strictement supérieur à $b$ : C est fausse.

**Étape 3 — Vérifier la proposition D.**
Lors de la première division, on divise $a$ par $b$ : le reste obtenu vérifie $0 \le r_1 < b$, donc en particulier $r_1 < b$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout diviseur commun à $a$ et $b$ divise le dernier reste non nul. », la proposition B : « Le dernier reste non nul divise $a$ et $b$. » et la proposition D : « Le premier reste obtenu est strictement inférieur à $b$. »`,
    r`**Étape 1 — Factoriser $2^{100} - 1$.**
Posons $x = 2^{50}$. Alors :
$$2^{100} - 1 = x^2 - 1 = (x - 1)(x + 1) = (2^{50} - 1)(2^{50} + 1).$$
Ainsi $2^{50} - 1$ divise $2^{100} - 1$.

**Étape 2 — Utiliser la divisibilité.**
Si $b$ divise $a$ avec $a$ et $b$ strictement positifs, alors $\mathrm{PGCD}(a\,;\,b) = b$. Ici $a = 2^{100} - 1$ et $b = 2^{50} - 1$, donc :
$$\mathrm{PGCD}(2^{100}-1\,;\,2^{50}-1) = 2^{50} - 1.$$

**Étape 3 — Éliminer les autres propositions.**
$2^{25} - 1$ divise certes $2^{50} - 1$, mais c'est un diviseur strictement plus petit que $2^{50} - 1$ ; $2^{100} - 1$ est plus grand que $2^{50} - 1$ et ne peut pas être le PGCD ; $1$ est trop petit puisque $2^{50} - 1 > 1$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2^{50} - 1$ ».`,
  ],
  "2nde-arithmetique-p6-s4": [
    r`**Étape 1 — Décomposer $a$ et $b$ en facteurs premiers.**
Écrivons $a = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ et $b = p_1^{\beta_1} \cdots p_r^{\beta_r}$, en donnant l'exposant $0$ aux nombres premiers absents. Alors :
$$\mathrm{PGCD}(a\,;\,b) = p_1^{\min(\alpha_1,\beta_1)} \cdots p_r^{\min(\alpha_r,\beta_r)},$$
$$\mathrm{PPCM}(a\,;\,b) = p_1^{\max(\alpha_1,\beta_1)} \cdots p_r^{\max(\alpha_r,\beta_r)}.$$

**Étape 2 — Multiplier PGCD et PPCM.**
Pour chaque nombre premier $p_i$, l'exposant dans le produit est :
$$\min(\alpha_i\,;\,\beta_i) + \max(\alpha_i\,;\,\beta_i) = \alpha_i + \beta_i,$$
car le plus petit et le plus grand des deux nombres ont pour somme leur somme. Or $\alpha_i + \beta_i$ est l'exposant de $p_i$ dans $ab$. Donc :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab.$$

**Étape 3 — Éliminer les autres égalités.**
Une somme de PGCD et de PPCM n'a aucune raison de valoir $ab$ (avec $a = 2$, $b = 3$, on a $1 + 6 = 7 \neq 6$). De même, $a + b$ ne remplace pas $a \times b$. Enfin, le PGCD n'est pas égal au produit $ab$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a \times b$ ».`,
    r`**Étape 1 — Écrire la relation.**
Pour tous entiers strictement positifs $a$ et $b$ :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a \times b.$$
Ici $a = 12$, $b = 18$ et $\mathrm{PGCD}(12\,;\,18) = 6$, donc :
$$6 \times \mathrm{PPCM}(12\,;\,18) = 12 \times 18.$$

**Étape 2 — Calculer.**
Le produit $12 \times 18$ vaut $216$. Ainsi :
$$\mathrm{PPCM}(12\,;\,18) = \frac{216}{6} = 36.$$

**Étape 3 — Vérifier.**
$36 = 12 \times 3 = 18 \times 2$ est bien un multiple commun, et $6 \times 36 = 216 = 12 \times 18$. On retrouve aussi $\mathrm{PPCM}(12\,;\,18) = 36$ par les décompositions.

> **Conclusion.** On a $\mathrm{PPCM}(12\,;\,18) = \boxed{36}$.`,
    r`**Étape 1 — Écrire la relation.**
On sait que $\mathrm{PGCD}(15\,;\,20) \times \mathrm{PPCM}(15\,;\,20) = 15 \times 20$. Avec $\mathrm{PGCD}(15\,;\,20) = 5$ :
$$5 \times \mathrm{PPCM}(15\,;\,20) = 15 \times 20.$$

**Étape 2 — Calculer.**
Le produit $15 \times 20$ vaut $300$. Donc :
$$\mathrm{PPCM}(15\,;\,20) = \frac{300}{5} = 60.$$

**Étape 3 — Vérifier.**
$60 = 15 \times 4 = 20 \times 3$ est un multiple commun de $15$ et $20$. De plus $5 \times 60 = 300 = 15 \times 20$, ce qui confirme le résultat.

> **Conclusion.** On a $\mathrm{PPCM}(15\,;\,20) = \boxed{60}$.`,
    r`**Étape 1 — Utiliser la relation fondamentale.**
Pour tous entiers strictement positifs $a$ et $b$ :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab.$$
Ici $\mathrm{PGCD}(a\,;\,b) = 1$, donc :
$$1 \times \mathrm{PPCM}(a\,;\,b) = ab.$$

**Étape 2 — Conclure.**
Ainsi $\mathrm{PPCM}(a\,;\,b) = ab$. On peut le vérifier avec $a = 4$ et $b = 9$ : $\mathrm{PGCD}(4\,;\,9) = 1$ et $\mathrm{PPCM}(4\,;\,9) = 36 = 4 \times 9$.

**Étape 3 — Éliminer les autres propositions.**
$a + b$ n'est pas égal à $ab$ en général (avec $2$ et $3$, $a + b = 5$ et $ab = 6$). Le PPCM n'est pas $1$ puisque $a$ et $b$ sont strictement positifs, et $a - b$ peut être négatif ou nul, ce qui ne convient pas pour un PPCM.

> **Conclusion.** La bonne réponse est la proposition A : « $ab$ ».`,
    r`**Étape 1 — Vérifier les trois premières égalités.**
- La relation fondamentale du cours donne $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab$ : la proposition A est vraie.
- En divisant les deux membres par $\mathrm{PGCD}(a\,;\,b)$, qui est non nul, on obtient $\mathrm{PPCM}(a\,;\,b) = \frac{ab}{\mathrm{PGCD}(a\,;\,b)}$ : B est vraie.
- En divisant par $\mathrm{PPCM}(a\,;\,b)$, on obtient $\mathrm{PGCD}(a\,;\,b) = \frac{ab}{\mathrm{PPCM}(a\,;\,b)}$ : C est vraie.

**Étape 2 — Éliminer la proposition D.**
Une somme ne remplace pas un produit. Avec $a = 6$ et $b = 10$, on a $\mathrm{PGCD} = 2$, $\mathrm{PPCM} = 30$, donc $\mathrm{PGCD} + \mathrm{PPCM} = 32$, tandis que $ab = 60$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab$ », la proposition B : « $\mathrm{PPCM}(a\,;\,b) = \frac{ab}{\mathrm{PGCD}(a\,;\,b)}$ » et la proposition C : « $\mathrm{PGCD}(a\,;\,b) = \frac{ab}{\mathrm{PPCM}(a\,;\,b)}$ ».`,
    r`**Étape 1 — Écrire la relation.**
Pour tous entiers strictement positifs $a$ et $b$ :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab.$$

**Étape 2 — Remplacer par les valeurs.**
On sait que $\mathrm{PGCD}(a\,;\,b) = 8$ et $\mathrm{PPCM}(a\,;\,b) = 120$, donc :
$$ab = 8 \times 120 = 960.$$

**Étape 3 — Vérifier la cohérence.**
Si $a = 24$ et $b = 40$, alors $\mathrm{PGCD}(24\,;\,40) = 8$, $\mathrm{PPCM}(24\,;\,40) = 120$ et $ab = 960$. Un tel couple existe bien.

> **Conclusion.** On a $ab = \boxed{960}$.`,
    r`**Étape 1 — Utiliser la relation fondamentale.**
Pour tous entiers strictement positifs $a$ et $b$ :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab.$$
Avec $a = 18$, $\mathrm{PGCD} = 6$ et $\mathrm{PPCM} = 72$ :
$$18 \times b = 6 \times 72.$$

**Étape 2 — Calculer $b$.**
Le membre de droite vaut $6 \times 72 = 432$. Donc :
$$b = \frac{432}{18} = 24.$$

**Étape 3 — Vérifier.**
On a $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$. Alors $\mathrm{PGCD}(18\,;\,24) = 2 \times 3 = 6$ et $\mathrm{PPCM}(18\,;\,24) = 2^3 \times 3^2 = 72$. Les deux conditions sont remplies.

> **Conclusion.** On a $b = \boxed{24}$.`,
    r`**Étape 1 — Isoler le PPCM dans la relation.**
La relation $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab$ donne, puisque le PGCD est non nul :
$$\mathrm{PPCM}(a\,;\,b) = \frac{ab}{\mathrm{PGCD}(a\,;\,b)}.$$

**Étape 2 — Remplacer par les valeurs.**
Ici $ab = 2160$ et $\mathrm{PGCD}(a\,;\,b) = 12$, donc :
$$\mathrm{PPCM}(a\,;\,b) = \frac{2160}{12} = 180.$$

**Étape 3 — Éliminer les autres propositions.**
$25\,920$ correspondrait à $12 \times 2160$, ce qui n'a pas de sens ici. $90$ et $252$ ne vérifient pas $12 \times \mathrm{PPCM} = 2160$ : en effet $12 \times 90 = 1080$ et $12 \times 252 = 3024$. Seule la valeur $180$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $180$ ».`,
    r`**Étape 1 — Montrer que le PGCD divise le PPCM.**
Écrivons les décompositions en facteurs premiers de $a$ et $b$. Pour chaque nombre premier, l'exposant dans le PGCD est le minimum des deux exposants et l'exposant dans le PPCM est le maximum. Comme :
$$\min(\alpha\,;\,\beta) \le \max(\alpha\,;\,\beta),$$
chaque facteur premier du PGCD figure dans le PPCM avec un exposant au moins aussi grand. Ainsi $\mathrm{PGCD}(a\,;\,b)$ divise $\mathrm{PPCM}(a\,;\,b)$.

**Étape 2 — Conclure sur le quotient.**
Si un entier divise un autre, leur quotient est un entier naturel. Le quotient $\frac{\mathrm{PPCM}(a\,;\,b)}{\mathrm{PGCD}(a\,;\,b)}$ est donc toujours un entier.

**Étape 3 — Éliminer les autres propositions.**
Le quotient n'est pas toujours $1$ : avec $a = 6$ et $b = 10$, il vaut $30/2 = 15$. Il n'est pas toujours égal à $ab$ : avec $a = 2$ et $b = 3$, il vaut $6/1 = 6$ alors que $ab = 6$ (égal ici), mais avec $a = 4$ et $b = 6$, il vaut $12/2 = 6 \neq 24$. Enfin, ce quotient est toujours un entier, donc « jamais un entier » est faux.

> **Conclusion.** La bonne réponse est la proposition A : « toujours un entier ».`,
    r`**Étape 1 — Tester le couple $(6\,;\,36)$.**
$6$ divise $36$, donc $\mathrm{PGCD}(6\,;\,36) = 6$ et $\mathrm{PPCM}(6\,;\,36) = 36$. Le couple A convient.

**Étape 2 — Tester le couple $(12\,;\,18)$.**
On a $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, donc $\mathrm{PGCD}(12\,;\,18) = 2 \times 3 = 6$ et $\mathrm{PPCM}(12\,;\,18) = 2^2 \times 3^2 = 36$. Le couple B convient.

**Étape 3 — Éliminer les deux autres couples.**
- $(9\,;\,24)$ : $9 = 3^2$ et $24 = 2^3 \times 3$, donc $\mathrm{PGCD}(9\,;\,24) = 3 \neq 6$.
- $(12\,;\,36)$ : $12$ divise $36$, donc $\mathrm{PGCD}(12\,;\,36) = 12 \neq 6$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(6\,;\,36)$ » et la proposition B : « $(12\,;\,18)$ ».`,
    r`**Étape 1 — Calculer le produit $ab$.**
La relation fondamentale donne :
$$ab = \mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = 14 \times 84 = 1176.$$

**Étape 2 — Utiliser la somme et le produit.**
On cherche deux nombres $a$ et $b$ tels que $a + b = 70$ et $ab = 1176$. Ils sont donc les racines de l'équation :
$$t^2 - 70t + 1176 = 0.$$
Son discriminant vaut :
$$\Delta = 70^2 - 4 \times 1176 = 4900 - 4704 = 196 = 14^2.$$

**Étape 3 — Trouver les deux nombres.**
Les racines sont :
$$t = \frac{70 + 14}{2} = 42 \qquad\text{et}\qquad t = \frac{70 - 14}{2} = 28.$$
On vérifie : $\mathrm{PGCD}(42\,;\,28) = 14$, $\mathrm{PPCM}(42\,;\,28) = 84$ et $42 + 28 = 70$. Le plus grand des deux nombres est $42$.

> **Conclusion.** Le plus grand des deux entiers est $\boxed{42}$.`,
    r`**Étape 1 — Écrire la relation.**
Pour tous entiers strictement positifs $a$ et $b$ :
$$\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = ab.$$
Avec $a = 27$, $\mathrm{PGCD} = 9$ et $\mathrm{PPCM} = 108$ :
$$27 \times b = 9 \times 108.$$

**Étape 2 — Calculer $b$.**
Le membre de droite vaut $9 \times 108 = 972$. Donc :
$$b = \frac{972}{27} = 36.$$

**Étape 3 — Vérifier.**
On a $27 = 3^3$ et $36 = 2^2 \times 3^2$. Alors $\mathrm{PGCD}(27\,;\,36) = 3^2 = 9$ et $\mathrm{PPCM}(27\,;\,36) = 2^2 \times 3^3 = 108$. Le résultat est cohérent.

> **Conclusion.** On a $b = \boxed{36}$.`,
    r`**Étape 1 — Utiliser le PGCD pour paramétrer les nombres.**
Soient $a$ et $b$ les deux entiers, avec $\mathrm{PGCD}(a\,;\,b) = 10$ et $a + b = 70$. Écrivons $a = 10x$ et $b = 10y$, où $x$ et $y$ sont des entiers strictement positifs premiers entre eux. Alors :
$$10x + 10y = 70 \quad\text{donc}\quad x + y = 7.$$

**Étape 2 — Lister les possibilités.**
Les couples $(x\,;\,y)$ d'entiers strictement positifs de somme $7$ sont $(1\,;\,6)$, $(2\,;\,5)$ et $(3\,;\,4)$, ainsi que leurs symétriques. Ils sont tous formés de nombres premiers entre eux. Calculons le PPCM correspondant, sachant que $\mathrm{PPCM}(10x\,;\,10y) = 10xy$ lorsque $\mathrm{PGCD}(x\,;\,y) = 1$ :
- $(1\,;\,6)$ : $a = 10$, $b = 60$, PPCM $= 60$ ;
- $(2\,;\,5)$ : $a = 20$, $b = 50$, PPCM $= 100$ ;
- $(3\,;\,4)$ : $a = 30$, $b = 40$, PPCM $= 120$.

**Étape 3 — Choisir la valeur possible.**
Les PPCM possibles sont $60$, $100$ et $120$. Parmi les propositions $70$, $100$, $140$ et $280$, seule la valeur $100$ peut être le PPCM (pour le couple $20$ et $50$).

> **Conclusion.** La bonne réponse est la proposition B : « $100$ ».`,
    r`**Étape 1 — Calculer le PGCD de $18$ et $30$.**
On a $18 = 2 \times 3^2$ et $30 = 2 \times 3 \times 5$. Donc :
$$\mathrm{PGCD}(18\,;\,30) = 2 \times 3 = 6.$$

**Étape 2 — Calculer le PPCM de $18$ et $30$.**
Les exposants maximaux donnent :
$$\mathrm{PPCM}(18\,;\,30) = 2 \times 3^2 \times 5 = 90.$$
On peut aussi utiliser $\mathrm{PPCM}(18\,;\,30) = \frac{18 \times 30}{6} = \frac{540}{6} = 90$.

**Étape 3 — Calculer le quotient.**
$$\frac{\mathrm{PPCM}(18\,;\,30)}{\mathrm{PGCD}(18\,;\,30)} = \frac{90}{6} = 15.$$
Les autres valeurs ne correspondent pas : $5$, $6$ et $24$ sont différentes de $15$.

> **Conclusion.** La bonne réponse est la proposition C : « $15$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
- A : si $\mathrm{PGCD}(a\,;\,b) = 1$, la relation $\mathrm{PGCD} \times \mathrm{PPCM} = ab$ donne $1 \times \mathrm{PPCM} = ab$, donc $\mathrm{PPCM}(a\,;\,b) = ab$. A est vraie.
- B : le PGCD divise $a$, et $a$ divise le PPCM ; par transitivité, le PGCD divise le PPCM. B est vraie.
- D : si $a = b$, alors $ab = a^2$, et la relation fondamentale donne $\mathrm{PGCD}(a\,;\,a) \times \mathrm{PPCM}(a\,;\,a) = a^2$. D est vraie.

**Étape 2 — Éliminer la proposition C.**
Le produit $\mathrm{PGCD} \times \mathrm{PPCM}$ vaut $ab$, qui n'est pas toujours un carré parfait. Par exemple, avec $a = 2$ et $b = 3$, on obtient $\mathrm{PGCD} = 1$, $\mathrm{PPCM} = 6$, et le produit vaut $6$, qui n'est pas un carré parfait. C est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 1$, alors $\mathrm{PPCM}(a\,;\,b) = ab$. », la proposition B : « $\mathrm{PPCM}(a\,;\,b)$ est un multiple de $\mathrm{PGCD}(a\,;\,b)$. » et la proposition D : « Si $a = b$, alors $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = a^2$. »`,
    r`**Étape 1 — Utiliser la relation fondamentale.**
Soient $a$ et $b$ les deux entiers. On sait que $\mathrm{PGCD}(a\,;\,b) = 12$ et $\mathrm{PPCM}(a\,;\,b) = 180$. Donc :
$$ab = 12 \times 180 = 2160.$$

**Étape 2 — Paramétrer par le PGCD.**
Comme $12$ est le PGCD de $a$ et $b$, on peut écrire $a = 12x$ et $b = 12y$ avec $x$ et $y$ entiers strictement positifs et $\mathrm{PGCD}(x\,;\,y) = 1$. Alors :
$$ab = 144xy = 2160 \quad\text{donc}\quad xy = 15.$$
Les couples $(x\,;\,y)$ d'entiers strictement positifs de produit $15$ sont $(1\,;\,15)$, $(3\,;\,5)$ et leurs symétriques ; ils sont bien premiers entre eux.

**Étape 3 — Calculer les sommes possibles.**
- Pour $(x\,;\,y) = (1\,;\,15)$ : $a = 12$, $b = 180$, somme $= 192$.
- Pour $(x\,;\,y) = (3\,;\,5)$ : $a = 36$, $b = 60$, somme $= 96$.

La plus petite somme possible est donc $96$.

> **Conclusion.** La plus petite valeur possible de $a + b$ est $\boxed{96}$.`,
    r`**Étape 1 — Calculer le produit $ab$.**
La relation fondamentale donne :
$$ab = \mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = 10 \times 420 = 4200.$$

**Étape 2 — Utiliser la somme et le produit.**
Les nombres $a$ et $b$ vérifient $a + b = 130$ et $ab = 4200$. Ils sont donc les racines de l'équation :
$$t^2 - 130t + 4200 = 0.$$
Son discriminant vaut :
$$\Delta = 130^2 - 4 \times 4200 = 16\,900 - 16\,800 = 100 = 10^2.$$

**Étape 3 — Trouver les deux nombres.**
Les racines sont :
$$t = \frac{130 + 10}{2} = 70 \qquad\text{et}\qquad t = \frac{130 - 10}{2} = 60.$$
On vérifie : $\mathrm{PGCD}(60\,;\,70) = 10$, $\mathrm{PPCM}(60\,;\,70) = 420$ et $60 + 70 = 130$. Le plus grand des deux entiers est $70$.

> **Conclusion.** Le plus grand des deux entiers est $\boxed{70}$.`,
    r`**Étape 1 — Relier $a$ et $b$ à $a'$ et $b'$.**
On a $a = g a'$ et $b = g b'$, avec $\mathrm{PGCD}(a'\,;\,b') = 1$. Le PGCD de $a$ et $b$ est bien $g$ puisqu'on a mis en facteur tout leur PGCD. Le PPCM de deux entiers premiers entre eux $a'$ et $b'$ vaut $a' b'$.

**Étape 2 — Calculer le PPCM de $a$ et $b$.**
En mettant $g$ en facteur dans les deux nombres, pour tout multiple commun $M = g k$ de $a$ et $b$, on a $a' \mid k$ et $b' \mid k$. Comme $\mathrm{PGCD}(a'\,;\,b') = 1$, cela équivaut à $a' b' \mid k$. Le plus petit $M$ positif est donc obtenu pour $k = a' b'$ :
$$\mathrm{PPCM}(a\,;\,b) = g a' b'.$$

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 60$ et $b = 84$, on a $g = 12$, $a' = 5$ et $b' = 7$. Alors $g a' b' = 12 \times 5 \times 7 = 420$, qui est bien $\mathrm{PPCM}(60\,;\,84)$. Les propositions $g^2 a' b'$, $a' b'$ et $g(a' + b')$ donnent respectivement $5040$, $35$ et $144$, qui ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition C : « $g a' b'$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $\mathrm{PGCD}(a\,;\,b) = 12$ et $\mathrm{PPCM}(a\,;\,b) = 72$, la relation fondamentale donne :
$$ab = 12 \times 72 = 864.$$
A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
- B : pour $a = 14 = 2 \times 7$ et $b = 21 = 3 \times 7$, on a $\mathrm{PGCD}(14\,;\,21) = 7$ et $\mathrm{PPCM}(14\,;\,21) = 42$. Leur produit vaut $7 \times 42 = 294$, ce qui est aussi $14 \times 21 = 294$. B est vraie.
- D : si $\mathrm{PGCD}(a\,;\,b) = 7$ et $ab = 490$, alors $\mathrm{PPCM}(a\,;\,b) = \frac{ab}{\mathrm{PGCD}} = \frac{490}{7} = 70$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PGCD}(a\,;\,b) = 1$ et $\mathrm{PPCM}(a\,;\,b) = ab$. Le produit vaut donc $1 \times ab = ab$, et non $a^2 b^2$. Par exemple avec $a = 2$ et $b = 3$, le produit vaut $6 \neq 36$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 12$ et $\mathrm{PPCM}(a\,;\,b) = 72$, alors $ab = 864$. », la proposition B : « Si $a = 14$ et $b = 21$, alors $\mathrm{PGCD}(a\,;\,b) \times \mathrm{PPCM}(a\,;\,b) = 294$. » et la proposition D : « Si $\mathrm{PGCD}(a\,;\,b) = 7$ et $ab = 490$, alors $\mathrm{PPCM}(a\,;\,b) = 70$. »`,
    r`**Étape 1 — Utiliser la relation fondamentale.**
Soient $a$ et $b$ les deux entiers. On a $\mathrm{PGCD}(a\,;\,b) = 18$ et $\mathrm{PPCM}(a\,;\,b) = 216$, donc :
$$ab = 18 \times 216 = 3888.$$

**Étape 2 — Paramétrer par le PGCD.**
Écrivons $a = 18x$ et $b = 18y$ avec $x$ et $y$ entiers strictement positifs et $\mathrm{PGCD}(x\,;\,y) = 1$. Alors :
$$ab = 324xy = 3888 \quad\text{donc}\quad xy = 12.$$
Les couples $(x\,;\,y)$ d'entiers strictement positifs de produit $12$ et premiers entre eux sont $(1\,;\,12)$ et $(3\,;\,4)$, ainsi que leurs symétriques.

**Étape 3 — Obtenir les couples et tester les propositions.**
- $(x\,;\,y) = (1\,;\,12)$ donne $(a\,;\,b) = (18\,;\,216)$.
- $(x\,;\,y) = (3\,;\,4)$ donne $(a\,;\,b) = (54\,;\,72)$.

Vérifions les propositions : $(36\,;\,108)$ a pour PGCD $36$ ; $(18\,;\,108)$ a pour PPCM $108$ ; $(24\,;\,162)$ a pour PGCD $6$. Seul le couple $(54\,;\,72)$ a pour PGCD $18$ et pour PPCM $216$.

> **Conclusion.** La bonne réponse est la proposition B : « $(54\,;\,72)$ ».`,
  ],
  "2nde-arithmetique-p7-s0": [
    r`**Étape 1 — Écrire un entier en fonction de ses unités.**
Tout entier naturel $N$ s'écrit $N = 10q + a_0$, où $q$ est un entier (le nombre formé des chiffres sauf l'unité) et $a_0$ est le chiffre des unités.

**Étape 2 — Réduire modulo 2.**
Comme $10 = 2 \times 5$, le produit $10q$ est divisible par $2$ : $10q \equiv 0 \pmod{2}$. Donc $N \equiv a_0 \pmod{2}$. Ainsi $N$ est divisible par $2$ exactement lorsque $a_0$ est pair.

**Étape 3 — Écarter les autres propositions.**
La somme des chiffres (proposition B) est le critère de divisibilité par $3$ ou $9$, pas par $2$. Le chiffre des dizaines (proposition C) n'intervient pas car $10 \equiv 0 \pmod{2}$. Les chiffres $0$ ou $5$ (proposition D) caractérisent les multiples de $5$.

> **Conclusion.** La bonne réponse est la proposition A : « Son chiffre des unités est pair ».`,
    r`**Étape 1 — Écrire l'entier en distinguant ses unités.**
On a $3\,748 = 374 \times 10 + 8$. Le quotient par $10$ est $374$ et le reste est $8$.

**Étape 2 — Lire le chiffre des unités.**
Dans cette écriture décimale, le chiffre des unités est le reste de la division par $10$, c'est-à-dire $8$.

**Étape 3 — Vérifier.**
L'écriture chiffrée de $3\,748$ se termine bien par le chiffre $8$, et $8$ est pair : l'entier est divisible par $2$.

> **Conclusion.** Le chiffre des unités de $3\,748$ est $\boxed{8}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 10.**
Un entier est divisible par $10$ si et seulement si son chiffre des unités vaut $0$.

**Étape 2 — Examiner 4730.**
L'entier $4\,730$ se termine par le chiffre $0$ : il est donc divisible par $10$.

**Étape 3 — Contrôler par le calcul.**
On vérifie que $4\,730 = 10 \times 473$. La division de $4\,730$ par $10$ a pour quotient $473$ et pour reste $0$.

> **Conclusion.** La réponse est « oui » : $4\,730$ est divisible par $10$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 5.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$.

**Étape 2 — Examiner chaque nombre.**
A : $120$ se termine par $0$, donc $120$ est divisible par $5$. B : $205$ se termine par $5$, donc $205$ est divisible par $5$. C : $314$ se termine par $4$, qui n'est ni $0$ ni $5$ : $314$ n'est pas divisible par $5$. D : $795$ se termine par $5$, donc $795$ est divisible par $5$.

**Étape 3 — Conclure.**
Les nombres divisibles par $5$ sont donc $120$, $205$ et $795$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $120$ », la proposition B : « $205$ » et la proposition D : « $795$ ».`,
    r`**Étape 1 — Tester la divisibilité par 2.**
Un entier est divisible par $2$ si et seulement si son chiffre des unités est pair. A : $1\,320$ se termine par $0$, pair. B : $2\,455$ se termine par $5$, impair. C : $3\,702$ se termine par $2$, pair. D : $4\,713$ se termine par $3$, impair.

**Étape 2 — Tester la divisibilité par 5.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités vaut $0$ ou $5$. A : $0$, donc divisible par $5$. B : $5$, donc divisible par $5$. C : $2$, donc pas divisible par $5$. D : $3$, donc pas divisible par $5$.

**Étape 3 — Chercher le nombre qui échoue aux deux tests.**
A est divisible par $2$ et par $5$, B par $5$ seulement, C par $2$ seulement. D, qui se termine par $3$, n'est divisible ni par $2$ ni par $5$.

> **Conclusion.** La bonne réponse est la proposition D : « $4\,713$ ».`,
    r`**Étape 1 — Reconnaître les multiples de 5.**
Les multiples de $5$ compris entre $1$ et $100$ sont les nombres qui se terminent par $0$ ou $5$ : $5$, $10$, $15$, jusqu'à $100$.

**Étape 2 — Les écrire sous la forme 5k.**
Ce sont les nombres $5k$ avec $k$ entier tel que $1 \le 5k \le 100$, c'est-à-dire $1 \le k \le 20$. Il y a donc $20$ valeurs de $k$.

**Étape 3 — Vérifier.**
Le plus grand est $5 \times 20 = 100$ et le suivant $5 \times 21 = 105 > 100$. Le compte est donc bien $20$.

> **Conclusion.** Il y a $\boxed{20}$ nombres entiers de $1$ à $100$ divisibles par $5$.`,
    r`**Étape 1 — Appliquer le critère modulo 5.**
On écrit $7\,459 = 745 \times 10 + 9$. Comme $10 \equiv 0 \pmod{5}$, on a $7\,459 \equiv 9 \equiv 4 \pmod{5}$.

**Étape 2 — Effectuer la division euclidienne.**
On vérifie : $7\,459 = 5 \times 1\,491 + 4$. Le quotient est $1\,491$ et le reste est $4$, qui vérifie bien $0 \le 4 < 5$.

**Étape 3 — Éliminer les autres propositions.**
Le reste $0$ correspondrait à un chiffre des unités $0$ ou $5$. Le reste $1$ est faux ici. La valeur $9$ ne peut pas être un reste dans la division par $5$ puisque $9 \ge 5$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Traduire la divisibilité par 10.**
Si un entier $N$ est divisible par $10$, il existe un entier $k$ tel que $N = 10k$.

**Étape 2 — Factoriser de deux façons.**
On a $N = 10k = 2 \times (5k)$ et $N = 10k = 5 \times (2k)$. Comme $5k$ et $2k$ sont des entiers, $2$ divise $N$ et $5$ divise $N$.

**Étape 3 — Contrôler sur un exemple et conclure.**
Par exemple $N = 4\,730 = 10 \times 473$ est divisible par $2$ (chiffre des unités $0$) et par $5$. La réciproque est vraie aussi : si $N$ est divisible par $2$ et par $5$, son chiffre des unités est à la fois pair et dans $\{0\,;\,5\}$, donc vaut $0$.

> **Conclusion.** La réponse est « oui » : un multiple de $10$ est toujours divisible par $2$ et par $5$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 5.**
L'entier $2\,34x$ est divisible par $5$ si et seulement si son chiffre des unités $x$ vaut $0$ ou $5$.

**Étape 2 — Comparer les deux possibilités.**
Avec $x = 0$, on obtient $2\,340$, qui est divisible par $5$. Avec $x = 5$, on obtient $2\,345$, qui est aussi divisible par $5$. La plus grande valeur possible est donc $5$.

**Étape 3 — Vérifier.**
Le nombre $2\,345$ se termine par $5$ : il est divisible par $5$ ($2\,345 = 5 \times 469$). Aucun autre chiffre ne convient, car $1$, $2$, $3$, $4$, $6$, $7$, $8$, $9$ ne sont ni $0$ ni $5$.

> **Conclusion.** La plus grande valeur possible de $x$ est $\boxed{5}$.`,
    r`**Étape 1 — Décomposer N modulo 2.**
On a $N = 10q + a_0$. Or $10 = 2 \times 5$, donc $10q = 2 \times (5q)$ est un multiple de $2$ : $10q \equiv 0 \pmod{2}$.

**Étape 2 — En déduire la congruence de N.**
En ajoutant $a_0$, on obtient $N \equiv 0 + a_0 = a_0 \pmod{2}$. Ainsi $N$ et $a_0$ ont le même reste modulo $2$, à savoir $0$ ou $1$.

**Étape 3 — Écarter les autres réponses.**
B est fausse car $10q$ est pair et non congru à $1$. C est fausse : $a_0$ peut être impair, par exemple $a_0 = 3$. D est fausse : $N$ et $a_0$ ont la même parité, qui peut être paire. La proposition A traduit exactement le calcul.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $10q$ est pair, donc $10q \equiv 0 \pmod{2}$ ».`,
    r`**Étape 1 — Compter les multiples de 2.**
Les nombres pairs de $1$ à $500$ sont $2$, $4$, ..., $500$, soit $500/2 = 250$ nombres.

**Étape 2 — Compter ceux qui sont aussi multiples de 5.**
Un nombre pair est divisible par $5$ si et seulement s'il est divisible par $10$. Les multiples de $10$ de $1$ à $500$ sont $10$, $20$, ..., $500$, soit $500/10 = 50$ nombres.

**Étape 3 — Retrancher.**
Les entiers divisibles par $2$ sans être divisibles par $5$ sont les multiples de $2$ qui ne sont pas multiples de $10$ : il y en a $250 - 50 = 200$.

> **Conclusion.** Il y a $\boxed{200}$ nombres entiers de $1$ à $500$ divisibles par $2$ sans être divisibles par $5$.`,
    r`**Étape 1 — Calculer N.**
On a $5 \times 10^3 = 5\,000$, $2 \times 10^2 = 200$ et $8 \times 10 = 80$, donc $N = 5\,000 + 200 + 80 + 3 = 5\,283$.

**Étape 2 — Utiliser le critère modulo 5.**
Le chiffre des unités de $N$ est $3$. Comme $10^k \equiv 0 \pmod{5}$ pour tout $k \ge 1$, on a directement $N \equiv 3 \pmod{5}$.

**Étape 3 — Vérifier la division euclidienne.**
On calcule $5\,283 = 5 \times 1\,056 + 3$. Le reste est $3$, compris entre $0$ et $4$. Les propositions $0$ et $5$ sont impossibles pour un reste modulo $5$, et $1$ ne correspond pas au chiffre des unités $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Traduire la divisibilité par 2.**
Si $N$ est divisible par $2$, son chiffre des unités $x$ est pair : $x \in \{0\,;\,2\,;\,4\,;\,6\,;\,8\}$.

**Étape 2 — Traduire la divisibilité par 5.**
Si $N$ est divisible par $5$, son chiffre des unités $x$ vaut $0$ ou $5$ : $x \in \{0\,;\,5\}$.

**Étape 3 — Prendre l'intersection.**
Le chiffre $x$ doit appartenir aux deux ensembles à la fois : $\{0\,;\,2\,;\,4\,;\,6\,;\,8\} \cap \{0\,;\,5\} = \{0\}$. La seule valeur possible est donc $0$, ce qui revient à dire que $N$ est divisible par $10$.

> **Conclusion.** La seule valeur possible du chiffre des unités est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 5.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$.

**Étape 2 — Étudier le cas du chiffre 5.**
Si un entier se termine par le chiffre $5$, il est impair, puisque son chiffre des unités $5$ n'est pas pair. Il fournit donc un exemple d'entier divisible par $5$ qui est impair : $5$, $15$, $25$, $795$.

**Étape 3 — Conclure.**
Il existe bien des multiples de $5$ impairs (ceux qui se terminent par $5$), tout comme il en existe des pairs (ceux qui se terminent par $0$). La réponse est donc affirmative.

> **Conclusion.** La réponse est « oui » : un entier divisible par $5$ peut être impair, par exemple $15$.`,
    r`**Étape 1 — Caractériser les entiers divisibles par 2 et par 5.**
Un entier divisible par $2$ et par $5$ est divisible par $10$ : son chiffre des unités est donc $0$. Les candidats à trois chiffres sont $100$, $110$, $120$, $130$, ...

**Étape 2 — Tester la divisibilité par 4.**
Un entier est divisible par $4$ si et seulement si le nombre formé de ses deux derniers chiffres est divisible par $4$. Pour $100$, les deux derniers chiffres donnent $00 = 0$, divisible par $4$ : $100$ est exclu. Pour $110$, les deux derniers chiffres donnent $10$, or $10 = 4 \times 2 + 2$ n'est pas divisible par $4$ : $110$ convient.

**Étape 3 — Vérifier que c'est le plus petit.**
$110$ est le premier candidat après $100$ et il convient : $110 = 10 \times 11$ est divisible par $2$ et $5$, et $110 = 4 \times 27 + 2$ n'est pas divisible par $4$. Les nombres $120$ et $130$ ne peuvent pas être plus petits que $110$.

> **Conclusion.** La bonne réponse est la proposition B : « $110$ ».`,
    r`**Étape 1 — Compter les multiples de 2.**
De $1$ à $1\,000$, les multiples de $2$ sont $2$, $4$, ..., $1\,000$ : il y en a $1\,000/2 = 500$.

**Étape 2 — Compter les multiples de 5.**
Les multiples de $5$ sont $5$, $10$, ..., $1\,000$ : il y en a $1\,000/5 = 200$.

**Étape 3 — Retrancher ceux qui sont comptés deux fois.**
Les entiers divisibles à la fois par $2$ et par $5$ sont les multiples de $10$, au nombre de $1\,000/10 = 100$. Par le principe d'inclusion, le nombre d'entiers divisibles par $2$ ou par $5$ est $500 + 200 - 100 = 600$.

> **Conclusion.** Il y a $\boxed{600}$ nombres entiers de $1$ à $1\,000$ divisibles par $2$ ou par $5$.`,
    r`**Étape 1 — Valider la proposition A.**
Un entier est divisible par $2$ et par $5$ si et seulement si son chiffre des unités est à la fois pair et égal à $0$ ou $5$. Le seul chiffre qui convient est $0$, ce qui équivaut à la divisibilité par $10$. A est vraie.

**Étape 2 — Valider la proposition B.**
La proposition B dit exactement la même chose sous une autre forme : divisible par $2$ et par $5$ équivaut à un chiffre des unités égal à $0$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : $10$ est divisible par $10$ mais $10 = 20 \times 0 + 10$ n'est pas divisible par $20$. D est fausse : $15$ se termine par $5$ et est impair, donc pas divisible par $2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un entier est divisible par $10$ si et seulement s'il est divisible par $2$ et par $5$ » et la proposition B : « Un entier est divisible par $2$ et par $5$ si et seulement si son chiffre des unités est $0$ ».`,
    r`**Étape 1 — Compter les multiples de 10.**
De $1$ à $1\,000$, les multiples de $10$ sont $10$, $20$, ..., $1\,000$ : il y en a $1\,000/10 = 100$.

**Étape 2 — Compter les multiples de 20.**
Les multiples de $20$ sont $20$, $40$, ..., $1\,000$ : il y en a $1\,000/20 = 50$. Tout multiple de $20$ est un multiple de $10$, donc il faut les retrancher.

**Étape 3 — Conclure et vérifier.**
Les multiples de $10$ qui ne sont pas multiples de $20$ sont ceux de la forme $10k$ avec $k$ impair entre $1$ et $100$ : il y en a $50$. On vérifie que $100 - 50 = 50$.

> **Conclusion.** Il y a $\boxed{50}$ nombres entiers de $1$ à $1\,000$ divisibles par $10$ sans être divisibles par $20$.`,
    r`**Étape 1 — Utiliser la divisibilité par 10.**
L'entier cherché est divisible par $10$, donc son chiffre des unités est $0$. Son chiffre des centaines est $3$, donc il s'écrit $3\,x\,0$ avec $x$ chiffre des dizaines.

**Étape 2 — Imposer des chiffres distincts.**
Les chiffres $3$ et $0$ sont déjà utilisés. Le chiffre des dizaines $x$ doit être différent de $3$ et de $0$ : $x \in \{1\,;\,2\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\,;\,9\}$.

**Étape 3 — Choisir le plus petit.**
Pour rendre le nombre le plus petit possible, on choisit le plus petit chiffre des dizaines autorisé, c'est-à-dire $x = 1$. On obtient $310$. On vérifie que $310 = 10 \times 31$ et que ses chiffres $3$, $1$, $0$ sont distincts.

> **Conclusion.** Le plus petit entier satisfaisant toutes les conditions est $\boxed{310}$.`,
    r`**Étape 1 — Écrire N modulo 10.**
On a $N = 10q + a_0$. Comme $10q$ est un multiple de $10$, on a $10q \equiv 0 \pmod{10}$.

**Étape 2 — En déduire la congruence.**
En ajoutant $a_0$ aux deux membres, on obtient $N \equiv a_0 \pmod{10}$. C'est le fondement du critère de divisibilité par $10$ : $N$ est divisible par $10$ si et seulement si $a_0 \equiv 0 \pmod{10}$, c'est-à-dire $a_0 = 0$.

**Étape 3 — Éliminer les autres propositions.**
B donnerait $N \equiv 0$ pour tout entier, ce qui est faux (par exemple $7 \equiv 7$). C est fausse : le quotient $q$ n'est pas le reste modulo $10$. D est fausse : $N \equiv a_0 + q$ n'a aucune raison de coïncider avec le reste modulo $10$.

> **Conclusion.** La bonne réponse est la proposition A : « $N \equiv a_0 \pmod{10}$ ».`,
  ],
  "2nde-arithmetique-p7-s1": [
    r`**Étape 1 — Réduire modulo 4.**
Écrivons $N = 100q + r$, où $r$ est le nombre formé par les deux derniers chiffres de $N$. Comme $100 = 4 \times 25$, on a $100 \equiv 0 \pmod{4}$, donc $N \equiv r \pmod{4}$.

**Étape 2 — En déduire le critère.**
Ainsi $N$ est divisible par $4$ si et seulement si $r$ est divisible par $4$ : il suffit de tester le nombre formé par les deux derniers chiffres.

**Étape 3 — Écarter les autres propositions.**
B est le critère de divisibilité par $4$ à tort limité aux unités (par exemple $12$ est divisible par $4$ mais son chiffre des unités $2$ ne l'est pas). C est le critère de $3$ ou $9$. D concerne le critère de $8$, qui utilise les trois derniers chiffres.

> **Conclusion.** La bonne réponse est la proposition A : « Le nombre formé par ses deux derniers chiffres est divisible par $4$ ».`,
    r`**Étape 1 — Repérer les deux derniers chiffres.**
L'entier $7\,316$ s'écrit avec les chiffres $7$, $3$, $1$, $6$. Ses deux derniers chiffres sont $1$ et $6$.

**Étape 2 — Former le nombre correspondant.**
En les lisant dans l'ordre, on obtient le nombre $16$.

**Étape 3 — Vérifier le critère.**
Comme $16 = 4 \times 4$, ce nombre est divisible par $4$ : l'entier $7\,316$ est donc divisible par $4$. En effet $7\,316 = 4 \times 1\,829$.

> **Conclusion.** Le nombre formé par les deux derniers chiffres est $\boxed{16}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 4.**
Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.

**Étape 2 — Tester les deux derniers chiffres de 5128.**
Les deux derniers chiffres de $5\,128$ forment le nombre $28$. Or $28 = 4 \times 7$, donc $28$ est divisible par $4$.

**Étape 3 — Contrôler.**
On vérifie que $5\,128 = 4 \times 1\,282$. L'entier $5\,128$ est donc bien divisible par $4$.

> **Conclusion.** La réponse est « oui » : $5\,128$ est divisible par $4$.`,
    r`**Étape 1 — Rappeler le critère.**
Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.

**Étape 2 — Examiner chaque nombre.**
A : $3\,412$ se termine par $12$, et $12 = 4 \times 3$, donc $3\,412$ est divisible par $4$. B : $5\,026$ se termine par $26$, or $26 = 4 \times 6 + 2$, donc $5\,026$ n'est pas divisible par $4$. C : $7\,184$ se termine par $84$, et $84 = 4 \times 21$, donc $7\,184$ est divisible par $4$. D : $9\,130$ se termine par $30$, or $30$ n'est pas divisible par $4$, donc $9\,130$ non plus.

**Étape 3 — Conclure.**
Les nombres divisibles par $4$ sont $3\,412$ et $7\,184$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3\,412$ » et la proposition C : « $7\,184$ ».`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 8.**
Un entier est divisible par $8$ si et seulement si le nombre formé par ses trois derniers chiffres est divisible par $8$.

**Étape 2 — Tester chaque proposition.**
A : $1\,236$ se termine par $236$ ; or $236 = 8 \times 29 + 4$, donc $236$ n'est pas divisible par $8$. B : $2\,416$ se termine par $416$ ; or $416 = 8 \times 52$, donc $2\,416$ est divisible par $8$. C : $3\,140$ se termine par $140 = 8 \times 17 + 4$, non divisible par $8$. D : $4\,012$ se termine par $012 = 12$, or $12$ n'est pas divisible par $8$.

**Étape 3 — Contrôler la bonne réponse.**
On vérifie $2\,416 = 8 \times 302$. La seule proposition correcte est donc B.

> **Conclusion.** La bonne réponse est la proposition B : « $2\,416$ ».`,
    r`**Étape 1 — Réduire modulo 4.**
On écrit $4\,318 = 4\,300 + 18$. Le nombre $4\,300 = 4 \times 1\,075$ est divisible par $4$, donc $4\,318 \equiv 18 \pmod{4}$.

**Étape 2 — Calculer le reste de 18 par 4.**
On a $18 = 4 \times 4 + 2$. Le reste de $18$ dans la division par $4$ est donc $2$.

**Étape 3 — Vérifier.**
On contrôle $4\,318 = 4 \times 1\,079 + 2$, et $0 \le 2 < 4$. Le reste est bien $2$, ce qui est cohérent avec le fait que $4\,318$ n'est pas divisible par $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Écrire la condition sur les deux derniers chiffres.**
L'entier $7\,32x$ se termine par les chiffres $2$ et $x$, qui forment le nombre $20 + x$. Il est divisible par $4$ si et seulement si $20 + x$ est divisible par $4$.

**Étape 2 — Utiliser que 20 est divisible par 4.**
Comme $20 = 4 \times 5$, la condition devient : $x$ est divisible par $4$. Parmi les chiffres de $0$ à $9$, les valeurs possibles sont $x = 0$, $x = 4$ et $x = 8$.

**Étape 3 — Choisir la plus petite valeur.**
Le plus petit chiffre possible est $x = 0$, qui donne l'entier $7\,320$. On vérifie $7\,320 = 4 \times 1\,830$.

> **Conclusion.** Le plus petit chiffre possible est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition de la divisibilité.**
Si un entier $N$ est divisible par $8$, il existe un entier $k$ tel que $N = 8k$.

**Étape 2 — Factoriser par 4.**
On écrit $8k = 4 \times (2k)$. Comme $2k$ est un entier, $4$ divise $N$.

**Étape 3 — Contrôler et remarquer la non-réciproque.**
Par exemple $24 = 8 \times 3$ est divisible par $4$ ($24 = 4 \times 6$). En revanche la réciproque est fausse : $12$ est divisible par $4$ mais $12 = 8 \times 1 + 4$ n'est pas divisible par $8$. La réponse à la question posée est bien affirmative.

> **Conclusion.** La réponse est « oui » : tout multiple de $8$ est divisible par $4$.`,
    r`**Étape 1 — Écrire les multiples de 8.**
Les multiples de $8$ compris entre $1$ et $100$ sont $8 \times 1$, $8 \times 2$, ..., $8 \times 12 = 96$.

**Étape 2 — Compter les valeurs du coefficient.**
Le coefficient $k$ vérifie $1 \le k \le 12$ puisque $8 \times 12 = 96 \le 100$ et $8 \times 13 = 104 > 100$. Il y a donc $12$ valeurs.

**Étape 3 — Vérifier.**
Le dernier multiple est bien $96$ et le suivant est $104$, qui dépasse $100$. Le nombre de multiples de $8$ de $1$ à $100$ est donc $12$.

> **Conclusion.** Il y a $\boxed{12}$ nombres entiers de $1$ à $100$ divisibles par $8$.`,
    r`**Étape 1 — Décomposer N selon ses trois derniers chiffres.**
On écrit $N = 1\,000q + r$, où $r$ est le nombre formé par les trois derniers chiffres de $N$. Or $1\,000 = 8 \times 125$, donc $1\,000 \equiv 0 \pmod{8}$.

**Étape 2 — En déduire la congruence.**
Ainsi $N = 1\,000q + r \equiv 0 + r = r \pmod{8}$. L'entier $N$ et ses trois derniers chiffres ont le même reste modulo $8$.

**Étape 3 — Écarter les autres propositions.**
B est faux : $100 = 8 \times 12 + 4$ n'est pas divisible par $8$. C est faux : $10 = 8 \times 1 + 2$. D est faux : $8$ ne divise pas $10$. Seule la congruence $1\,000 \equiv 0 \pmod{8}$ justifie le critère.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $1\,000 \equiv 0 \pmod{8}$ ».`,
    r`**Étape 1 — Écrire la condition sur les trois derniers chiffres.**
L'entier $3\,47x$ se termine par $4$, $7$, $x$, qui forment le nombre $470 + x$. Il faut donc que $470 + x$ soit divisible par $8$.

**Étape 2 — Réduire 470 modulo 8.**
On a $8 \times 58 = 464$, donc $470 = 8 \times 58 + 6$, soit $470 \equiv 6 \pmod{8}$. La condition devient $6 + x \equiv 0 \pmod{8}$.

**Étape 3 — Trouver le chiffre x.**
Comme $x$ est un chiffre de $0$ à $9$, la seule solution est $x = 2$, car $6 + 2 = 8 \equiv 0 \pmod{8}$. On vérifie : $3\,472 = 8 \times 434$.

> **Conclusion.** Le chiffre cherché est $\boxed{2}$.`,
    r`**Étape 1 — Compter les multiples de 4.**
De $1$ à $500$, les multiples de $4$ sont $4$, $8$, ..., $500$, soit $\frac{500}{4} = 125$ nombres.

**Étape 2 — Compter les multiples de 8.**
Les multiples de $8$ sont $8$, $16$, ..., $496$, soit $\frac{500}{8}$ arrondi à l'entier inférieur, c'est-à-dire $62$ nombres.

**Étape 3 — Retrancher les multiples de 8.**
Tout multiple de $8$ est un multiple de $4$. Les multiples de $4$ qui ne sont pas multiples de $8$ sont donc au nombre de $125 - 62 = 63$. On vérifie que $500 = 8 \times 62 + 4$, donc $62$ est le bon compte de multiples de $8$.

> **Conclusion.** La bonne réponse est la proposition B : « $63$ ».`,
    r`**Étape 1 — Écrire la condition sur les trois derniers chiffres.**
L'entier $2\,4x6$ se termine par $4$, $x$, $6$, qui forment le nombre $406 + 10x$. Il est divisible par $8$ si et seulement si $406 + 10x$ est divisible par $8$.

**Étape 2 — Réduire modulo 8.**
On a $406 = 8 \times 50 + 6$, donc $406 \equiv 6 \pmod{8}$. La condition devient $10x \equiv -6 \equiv 2 \pmod{8}$. Comme $10 \equiv 2 \pmod{8}$, cela donne $2x \equiv 2 \pmod{8}$, soit $x \equiv 1 \pmod{4}$.

**Étape 3 — Choisir le plus grand chiffre.**
Parmi les chiffres de $0$ à $9$, les solutions sont $x = 1$ et $x = 5$. Le plus grand est $5$. On vérifie : $2\,456 = 8 \times 307$.

> **Conclusion.** Le plus grand chiffre possible est $\boxed{5}$.`,
    r`**Étape 1 — Chercher un multiple de 4 non multiple de 8.**
Prenons l'entier $N = 4$. Il est évidemment divisible par $4$.

**Étape 2 — Tester la divisibilité par 8.**
On a $4 = 8 \times 0 + 4$, donc le reste de la division de $4$ par $8$ est $4 \ne 0$ : $4$ n'est pas divisible par $8$.

**Étape 3 — Conclure.**
Le contre-exemple $N = 4$ montre qu'un multiple de $4$ n'est pas nécessairement un multiple de $8$. C'est logique : $8$ est un multiple de $4$, mais l'inverse n'est pas vrai.

> **Conclusion.** La réponse est « oui » : par exemple $4$ est divisible par $4$ mais pas par $8$.`,
    r`**Étape 1 — Décomposer N avec ses deux derniers chiffres.**
On a $N = 100q + r$. Comme $100 = 4 \times 25$, on a $100 \equiv 0 \pmod{4}$, donc $N = 100q + r \equiv r \pmod{4}$.

**Étape 2 — En déduire l'équivalence.**
Ainsi $N$ et $r$ ont le même reste modulo $4$. En particulier, $N$ est divisible par $4$ si et seulement si $r$ est divisible par $4$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : $100 = 4 \times 25$ est congru à $0$ et non à $1$. C est fausse : $r$ peut ne pas être divisible par $4$, par exemple $r = 26$ pour $N = 5\,026$. D est fausse : $10 = 4 \times 2 + 2$ n'est pas divisible par $4$. La proposition A est la justification correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $100 \equiv 0 \pmod{4}$, donc $N \equiv r \pmod{4}$ ».`,
    r`**Étape 1 — Compter les multiples de 4.**
De $1$ à $1\,000$, les multiples de $4$ sont $4$, $8$, ..., $1\,000$, soit $\frac{1\,000}{4} = 250$ nombres.

**Étape 2 — Examiner les multiples de 8.**
Tout multiple de $8$ est un multiple de $4$, car $8 = 2 \times 4$. Les multiples de $8$ sont donc déjà comptés dans les $250$ multiples de $4$.

**Étape 3 — Conclure sur la réunion.**
La réunion « divisible par $4$ ou par $8$ » coïncide donc avec l'ensemble des multiples de $4$. Il y a $250$ tels nombres de $1$ à $1\,000$.

> **Conclusion.** Il y a $\boxed{250}$ nombres entiers de $1$ à $1\,000$ divisibles par $4$ ou par $8$.`,
    r`**Étape 1 — Écrire la condition sur les trois derniers chiffres.**
Les trois derniers chiffres de $N$ forment le nombre $240 + a$. Pour que $N$ soit divisible par $8$, il faut et il suffit que $240 + a$ soit divisible par $8$.

**Étape 2 — Utiliser la divisibilité de 240 par 8.**
On a $240 = 8 \times 30$, donc $240 \equiv 0 \pmod{8}$. La condition devient $a \equiv 0 \pmod{8}$.

**Étape 3 — Trouver les chiffres possibles.**
Parmi les chiffres de $0$ à $9$, ceux qui sont divisibles par $8$ sont $0$ et $8$. Les valeurs possibles sont donc $0$ ou $8$. On vérifie que les nombres se terminant par $240$ et $248$ sont bien divisibles par $8$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ou $8$ ».`,
    r`**Étape 1 — Tester les premiers nombres à quatre chiffres.**
Le plus petit entier à quatre chiffres est $1\,000$, divisible par $8$ ($1\,000 = 8 \times 125$) mais ses chiffres ne sont pas distincts ($0$ répété). Vient ensuite $1\,008 = 8 \times 126$, dont les chiffres contiennent deux zéros. Puis $1\,016 = 8 \times 127$, dont le chiffre $1$ est répété.

**Étape 2 — Tester 1024.**
Le multiple suivant est $1\,024 = 8 \times 128$. Ses chiffres sont $1$, $0$, $2$, $4$, tous distincts.

**Étape 3 — Vérifier que c'est le plus petit.**
Les trois multiples de $8$ précédents ($1\,000$, $1\,008$, $1\,016$) ont des chiffres répétés, donc $1\,024$ est bien le plus petit entier à quatre chiffres distincts divisible par $8$.

> **Conclusion.** Le plus petit entier satisfaisant les conditions est $\boxed{1024}$.`,
    r`**Étape 1 — Valider A.**
Un entier $N$ s'écrit $N = 100q + r$ avec $r$ formé des deux derniers chiffres. Comme $100 \equiv 0 \pmod{4}$, on a $N \equiv r \pmod{4}$ : si $4$ divise $r$, alors $4$ divise $N$. A est vraie.

**Étape 2 — Valider B.**
Si $N$ est divisible par $8$, alors $N = 8k = 4 \times (2k)$, donc $4$ divise $N$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : $4$ est divisible par $4$ mais pas par $8$. D est fausse : le nombre $1\,016$ est divisible par $8$ ($1\,016 = 8 \times 127$) alors que son chiffre des unités $6$ ne permet pas de conclure à lui seul ; il faut regarder les trois derniers chiffres.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier dont les deux derniers chiffres forment un nombre divisible par $4$ est divisible par $4$ » et la proposition B : « Tout entier divisible par $8$ est divisible par $4$ ».`,
    r`**Étape 1 — Écrire la condition sur les trois derniers chiffres.**
L'entier $12\,34x$ se termine par $3$, $4$, $x$, qui forment le nombre $340 + x$. Il est divisible par $8$ si et seulement si $340 + x$ est divisible par $8$.

**Étape 2 — Réduire 340 modulo 8.**
On a $8 \times 42 = 336$, donc $340 = 8 \times 42 + 4$ et $340 \equiv 4 \pmod{8}$. La condition devient $4 + x \equiv 0 \pmod{8}$.

**Étape 3 — Trouver le chiffre x et vérifier.**
Comme $0 \le x \le 9$, la seule solution est $x = 4$, car $4 + 4 = 8$. On vérifie : $12\,344 = 8 \times 1\,543$.

> **Conclusion.** Le chiffre cherché est $\boxed{4}$.`,
  ],
  "2nde-arithmetique-p7-s2": [
    r`**Étape 1 — Réduire les puissances de 10 modulo 3.**
On a $10 = 3 \times 3 + 1$, donc $10 \equiv 1 \pmod{3}$. En élevant à la puissance $k$, on obtient $10^k \equiv 1^k = 1 \pmod{3}$ pour tout entier $k \ge 0$.

**Étape 2 — Appliquer à l'écriture décimale.**
Si $N = \overline{a_n \ldots a_1 a_0} = \sum_{k=0}^{n} a_k 10^k$, alors modulo $3$ :
$$N \equiv \sum_{k=0}^{n} a_k \times 1 = \sum_{k=0}^{n} a_k \pmod{3}.$$
La somme des chiffres a donc le même reste que $N$ modulo $3$.

**Étape 3 — Écarter les autres propositions.**
B est faux car $10 \equiv 1$, et non $0$, modulo $3$. C n'a pas de sens utile pour les chiffres. D correspond au critère de divisibilité par $11$, où $10 \equiv -1 \pmod{11}$. La proposition A est le bon critère.

> **Conclusion.** La bonne réponse est la proposition A : « La somme de ses chiffres est divisible par $3$ ».`,
    r`**Étape 1 — Écrire les chiffres de l'entier.**
L'entier $4\,815$ a pour chiffres $4$, $8$, $1$ et $5$ : le chiffre des milliers est $4$, celui des centaines $8$, celui des dizaines $1$ et celui des unités $5$.

**Étape 2 — Additionner les chiffres.**
On calcule $4 + 8 + 1 + 5 = 12 + 1 + 5 = 13 + 5 = 18$.

**Étape 3 — Interpréter le résultat.**
La somme vaut $18$, qui est divisible par $9$ ($18 = 9 \times 2$) et par $3$. C'est cohérent avec le fait que $4\,815 = 9 \times 535$ est divisible par $9$ et par $3$.

> **Conclusion.** La somme des chiffres de $4\,815$ est $\boxed{18}$.`,
    r`**Étape 1 — Calculer la somme des chiffres.**
L'entier $2\,345$ a pour chiffres $2$, $3$, $4$, $5$. Leur somme vaut $2 + 3 + 4 + 5 = 14$.

**Étape 2 — Tester la divisibilité par 3.**
Un entier est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$. Or $14 = 3 \times 4 + 2$ : la somme $14$ n'est pas divisible par $3$.

**Étape 3 — Vérifier par la division.**
On contrôle $2\,345 = 3 \times 781 + 2$ : le reste est $2$, non nul. L'entier n'est donc pas divisible par $3$.

> **Conclusion.** La réponse est « non » : $2\,345$ n'est pas divisible par $3$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 9.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.

**Étape 2 — Calculer la somme des chiffres de chaque nombre.**
A : $5+3+2+8 = 18$, divisible par $9$, donc $5\,328$ est divisible par $9$. B : $6+4+5+3 = 18$, divisible par $9$, donc $6\,453$ est divisible par $9$. C : $7+1+2+4 = 14$, non divisible par $9$, donc $7\,124$ ne l'est pas. D : $8+2+3+5 = 18$, divisible par $9$, donc $8\,235$ est divisible par $9$.

**Étape 3 — Contrôler les quotients.**
On vérifie $5\,328 = 9 \times 592$, $6\,453 = 9 \times 717$ et $8\,235 = 9 \times 915$. Les trois nombres attendus sont bien les propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $5\,328$ », la proposition B : « $6\,453$ » et la proposition D : « $8\,235$ ».`,
    r`**Étape 1 — Calculer la somme des chiffres de chaque nombre.**
A : $1+2+3+6 = 12$. B : $4+8+1+5 = 18$. C : $7+2+1+8 = 18$. D : $9+9+9+9 = 36$.

**Étape 2 — Tester la divisibilité par 3 et par 9.**
A : $12$ est divisible par $3$ ($12 = 3 \times 4$) mais pas par $9$ ($12 = 9 \times 1 + 3$). B et C : $18 = 9 \times 2$ est divisible par $9$, donc aussi par $3$. D : $36 = 9 \times 4$ est divisible par $9$, donc aussi par $3$.

**Étape 3 — Conclure.**
Seul $1\,236$ est divisible par $3$ sans être divisible par $9$. On vérifie que $1\,236 = 3 \times 412$ et $1\,236 = 9 \times 137 + 3$.

> **Conclusion.** La bonne réponse est la proposition A : « $1\,236$ ».`,
    r`**Étape 1 — Calculer la somme des chiffres.**
L'entier $4\,318$ a pour chiffres $4$, $3$, $1$ et $8$, de somme $4 + 3 + 1 + 8 = 16$.

**Étape 2 — Réduire la somme modulo 3.**
Comme $N \equiv 16 \pmod{3}$ et que $16 = 3 \times 5 + 1$, on obtient $N \equiv 1 \pmod{3}$. Le reste de la division par $3$ est donc $1$.

**Étape 3 — Vérifier.**
On calcule $4\,318 = 3 \times 1\,439 + 1$, ce qui confirme le reste $1$, bien compris entre $0$ et $2$.

> **Conclusion.** Le reste de la division euclidienne de $4\,318$ par $3$ est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Les chiffres de $7\,526$ sont $7$, $5$, $2$, $6$, de somme $7 + 5 + 2 + 6 = 20$.

**Étape 2 — Réduire modulo 9.**
L'entier $N$ a le même reste que sa somme modulo $9$ : $N \equiv 20 \pmod{9}$. Or $20 = 9 \times 2 + 2$, donc le reste est $2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
On contrôle $7\,526 = 9 \times 836 + 2$ : le reste est bien $2$, qui est compris entre $0$ et $8$. Les propositions $0$, $1$ et $3$ ne correspondent pas à ce calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Utiliser la définition de la divisibilité.**
Si un entier $N$ est divisible par $9$, il existe un entier $k$ tel que $N = 9k$.

**Étape 2 — Factoriser par 3.**
On écrit $9k = 3 \times (3k)$. Comme $3k$ est un entier, $3$ divise $N$.

**Étape 3 — Contrôler la non-réciproque.**
La réciproque est fausse : par exemple $6 = 3 \times 2$ est divisible par $3$, mais $6 = 9 \times 0 + 6$ n'est pas divisible par $9$ (sa somme des chiffres vaut $6$). La réponse à la question posée reste affirmative : tout multiple de $9$ est un multiple de $3$.

> **Conclusion.** La réponse est « oui » : tout entier divisible par $9$ est divisible par $3$.`,
    r`**Étape 1 — Écrire la condition sur la somme des chiffres.**
L'entier $42x$ a pour somme des chiffres $4 + 2 + x = 6 + x$. Il est divisible par $9$ si et seulement si $6 + x$ est divisible par $9$.

**Étape 2 — Encadrer 6 + x.**
Comme $x$ est un chiffre, $0 \le x \le 9$, donc $6 \le 6 + x \le 15$. Dans cet intervalle, le seul multiple de $9$ est $9$ lui-même.

**Étape 3 — Résoudre et vérifier.**
On obtient $6 + x = 9$, donc $x = 3$. On vérifie que $423 = 9 \times 47$ : la somme $4 + 2 + 3 = 9$ est bien divisible par $9$.

> **Conclusion.** Le chiffre cherché est $\boxed{3}$.`,
    r`**Étape 1 — Écrire N en base 10.**
Soit $N = \sum_{k=0}^{n} a_k 10^k$. Modulo $3$, on peut remplacer $10$ par son reste $1$, car $10 = 3 \times 3 + 1$.

**Étape 2 — Propager la congruence aux puissances.**
Si $10 \equiv 1 \pmod{3}$, alors $10^k \equiv 1^k = 1 \pmod{3}$ pour tout $k \ge 0$. Ainsi
$$N \equiv \sum_{k=0}^{n} a_k \times 1 = \sum_{k=0}^{n} a_k \pmod{3}.$$

**Étape 3 — Écarter les autres réponses.**
B est faux car $10 = 3 \times 3 + 1 \equiv 1$, et non $0$, modulo $3$. C est une écriture sans rapport avec la congruence. D est faux car $10 \equiv 1$, et non $-1$, modulo $3$ (c'est modulo $11$ que $10 \equiv -1$). La proposition A justifie exactement le critère.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $10 \equiv 1 \pmod{3}$ ».`,
    r`**Étape 1 — Compter les multiples de 3.**
De $1$ à $200$, les multiples de $3$ sont $3$, $6$, ..., $198$, car $3 \times 66 = 198$ et $3 \times 67 = 201 > 200$. Il y en a donc $66$.

**Étape 2 — Compter les multiples de 9.**
Les multiples de $9$ sont $9$, $18$, ..., $198$, car $9 \times 22 = 198$ et $9 \times 23 = 207 > 200$. Il y en a $22$. Tout multiple de $9$ est un multiple de $3$.

**Étape 3 — Retrancher.**
Les multiples de $3$ qui ne sont pas multiples de $9$ sont au nombre de $66 - 22 = 44$.

> **Conclusion.** Il y a $\boxed{44}$ nombres entiers de $1$ à $200$ divisibles par $3$ sans être divisibles par $9$.`,
    r`**Étape 1 — Réduire 10 modulo 9.**
On a $10 = 9 \times 1 + 1$, donc $10 \equiv 1 \pmod{9}$.

**Étape 2 — Élever à la puissance 5.**
En élevant cette congruence à la puissance $5$, on obtient
$$10^5 \equiv 1^5 = 1 \pmod{9}.$$

**Étape 3 — Conclure sur le reste.**
Le reste de la division de $10^5 = 100\,000$ par $9$ est donc $1$. On vérifie : la somme des chiffres de $100\,000$ vaut $1$, qui n'est pas divisible par $9$, et $100\,000 = 9 \times 11\,111 + 1$. Les valeurs $0$, $5$ et $9$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Écrire la condition sur la somme des chiffres.**
L'entier $57x$ a pour somme des chiffres $5 + 7 + x = 12 + x$. Il est divisible par $9$ si et seulement si $12 + x$ est divisible par $9$.

**Étape 2 — Encadrer la somme.**
Comme $0 \le x \le 9$, on a $12 \le 12 + x \le 21$. Le seul multiple de $9$ dans cet intervalle est $18$.

**Étape 3 — Résoudre et contrôler.**
On obtient $12 + x = 18$, donc $x = 6$. On vérifie : $576 = 9 \times 64$, et la somme $5 + 7 + 6 = 18$ est bien divisible par $9$.

> **Conclusion.** Le chiffre cherché est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 9.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.

**Étape 2 — Examiner la somme 27.**
On a $27 = 9 \times 3$ : la somme $27$ est donc divisible par $9$. Par le critère, l'entier est divisible par $9$.

**Étape 3 — Illustrer et vérifier.**
Par exemple l'entier $9\,999$ a pour somme $36$, et $36$ est divisible par $9$, donc $9\,999 = 9 \times 1\,111$. Un entier dont la somme des chiffres vaut $27$, comme $3\,969$, vérifie bien $3\,969 = 9 \times 441$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : un entier dont la somme des chiffres vaut $27$ est divisible par $9$.`,
    r`**Étape 1 — Écrire la somme des chiffres.**
L'entier $2\,7x4$ a pour somme des chiffres $2 + 7 + x + 4 = 13 + x$. La condition de divisibilité par $9$ est que $13 + x$ soit divisible par $9$.

**Étape 2 — Encadrer la somme.**
Comme $x$ est un chiffre, $0 \le x \le 9$, donc $13 \le 13 + x \le 22$. Le seul multiple de $9$ dans cet intervalle est $18$.

**Étape 3 — Résoudre et vérifier.**
On a $13 + x = 18$, d'où $x = 5$. On vérifie : l'entier obtenu est $2\,754 = 9 \times 306$. Les propositions $4$, $6$, $8$ donnent des sommes $17$, $19$, $21$, non divisibles par $9$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Compter les multiples de 3.**
De $1$ à $1\,000$, les multiples de $3$ sont $3$, $6$, ..., $999$, car $3 \times 333 = 999$ et $3 \times 334 = 1\,002 > 1\,000$. Il y en a $333$.

**Étape 2 — Remarquer que les multiples de 9 sont déjà comptés.**
Comme $9 = 3 \times 3$, tout multiple de $9$ est un multiple de $3$. L'ensemble des entiers divisibles par $3$ ou par $9$ est donc exactement l'ensemble des multiples de $3$.

**Étape 3 — Conclure.**
La réunion coïncide avec les multiples de $3$, au nombre de $333$. On ne retranche rien car il n'y a pas de double compte à corriger : le plus grand ensemble contient l'autre.

> **Conclusion.** Il y a $\boxed{333}$ nombres entiers de $1$ à $1\,000$ divisibles par $3$ ou par $9$.`,
    r`**Étape 1 — Traduire la divisibilité par 3.**
$N$ est divisible par $3$, donc la somme $S$ de ses chiffres est divisible par $3$.

**Étape 2 — Utiliser que N n'est pas divisible par 9.**
Si $S$ était divisible par $9$, alors le critère de divisibilité par $9$ entraînerait que $N$ est divisible par $9$, ce qui contredit l'hypothèse.

**Étape 3 — Conclure sur S.**
La somme $S$ est donc divisible par $3$ sans être divisible par $9$. On vérifie sur l'exemple $N = 6$ : $S = 6$ est divisible par $3$ mais pas par $9$. La proposition D traduit cette situation.

> **Conclusion.** La bonne réponse est la proposition D : « $S$ est divisible par $3$ mais pas par $9$ ».`,
    r`**Étape 1 — Localiser le premier et le dernier multiple de 9.**
Le plus petit nombre à trois chiffres divisible par $9$ est $108 = 9 \times 12$ (car $9 \times 11 = 99$ n'a que deux chiffres). Le plus grand est $999 = 9 \times 111$.

**Étape 2 — Compter les multiples.**
Les nombres de trois chiffres divisibles par $9$ sont les multiples $9k$ avec $12 \le k \le 111$. Le nombre de valeurs de $k$ est $111 - 12 + 1 = 100$.

**Étape 3 — Vérifier par une autre méthode.**
L'intervalle $[100\,;\,999]$ contient $900$ entiers, soit $100$ blocs de $9$ entiers consécutifs. Dans chaque bloc de $9$ entiers consécutifs, il y a exactement un multiple de $9$, d'où $900/9 = 100$ multiples. Les deux méthodes concordent.

> **Conclusion.** Il y a $\boxed{100}$ nombres entiers de trois chiffres divisibles par $9$.`,
    r`**Étape 1 — Valider la proposition A.**
Le cours établit que $N \equiv \sum a_k \pmod{9}$, donc $N$ est divisible par $9$ si et seulement si la somme de ses chiffres l'est. A est vraie.

**Étape 2 — Valider C et réfuter B.**
C : si la somme des chiffres vaut $18 = 9 \times 2$, elle est divisible par $9$, donc l'entier est divisible par $9$. C est vraie. B est fausse : $6$ est divisible par $3$ mais $6$ n'est pas divisible par $9$ (de même $12$).

**Étape 3 — Réfuter D.**
D est fausse : par exemple $1\,008$ et $1\,017$ ont la même somme de chiffres $9$ mais des chiffres des unités différents ($8$ et $7$) ; le critère de $9$ utilise tous les chiffres, pas seulement le dernier. Les bonnes propositions sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$ » et la proposition C : « Si la somme des chiffres d'un entier vaut $18$, alors cet entier est divisible par $9$ ».`,
    r`**Étape 1 — Utiliser la divisibilité par 5 sans être divisible par 10.**
Le chiffre des unités $y$ d'un multiple de $5$ vaut $0$ ou $5$. Si $y = 0$, l'entier est divisible par $10$. Comme ce n'est pas le cas, on a nécessairement $y = 5$.

**Étape 2 — Utiliser la divisibilité par 9.**
La somme des chiffres de $7\,3xy$ est $7 + 3 + x + 5 = 15 + x$. Elle doit être divisible par $9$. Comme $0 \le x \le 9$, on a $15 \le 15 + x \le 24$, et le seul multiple de $9$ dans cet intervalle est $18$. Donc $15 + x = 18$, soit $x = 3$.

**Étape 3 — Vérifier l'unicité et l'entier obtenu.**
L'entier est donc $7\,335$. On vérifie $7\,335 = 9 \times 815$, et $7\,335 = 5 \times 1\,467$ ; son chiffre des unités $5$ montre qu'il n'est pas divisible par $10$. Les contraintes imposent $y = 5$ puis $x = 3$, donc cet entier est unique.

> **Conclusion.** L'entier cherché est $\boxed{7335}$.`,
  ],
  "2nde-arithmetique-p7-s3": [
    r`**Étape 1 — Réduire les puissances de 10 modulo 11.**
On a $10 = 11 \times 0 + 10$, donc $10 \equiv -1 \pmod{11}$. En élevant à la puissance $k$, on obtient $10^k \equiv (-1)^k \pmod{11}$ : les rangs pairs donnent $+1$, les rangs impairs donnent $-1$.

**Étape 2 — Appliquer à l'écriture décimale.**
Pour $N = a_n 10^n + \cdots + a_1 \times 10 + a_0$, on obtient
$$N \equiv a_0 - a_1 + a_2 - a_3 + \cdots + (-1)^n a_n \pmod{11},$$
c'est-à-dire la somme alternée des chiffres en partant de la droite.

**Étape 3 — Écarter les autres propositions.**
La somme simple des chiffres (proposition B) intervient dans le critère de divisibilité par $3$ ou $9$, pas par $11$. Les deux derniers chiffres (proposition C) conviennent pour $4$, et le chiffre des unités seul (proposition D) ne caractérise aucun critère de $11$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « La somme alternée de ses chiffres, en partant de la droite, est divisible par $11$ ».`,
    r`**Étape 1 — Écrire les chiffres de l'entier.**
L'entier $47\,218$ a pour chiffres, de la droite vers la gauche : $8$ (unités), $1$ (dizaines), $2$ (centaines), $7$ (milliers), $4$ (dizaines de milliers).

**Étape 2 — Calculer la somme alternée.**
En commençant par le chiffre des unités avec le signe $+$, on alterne les signes :
$$8 - 1 + 2 - 7 + 4 = 7 + 2 - 7 + 4 = 9 - 7 + 4 = 2 + 4 = 6.$$

**Étape 3 — Interpréter.**
La somme alternée vaut $6$. Comme $6$ n'est pas divisible par $11$, l'entier $47\,218$ n'est pas divisible par $11$ ; son reste modulo $11$ est $6$.

> **Conclusion.** La somme alternée des chiffres de $47\,218$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Calculer la somme alternée en partant de la droite.**
Les chiffres de $4\,719$, de la droite vers la gauche, sont $9$, $1$, $7$, $4$. La somme alternée vaut
$$9 - 1 + 7 - 4 = 8 + 7 - 4 = 15 - 4 = 11.$$

**Étape 2 — Appliquer le critère de divisibilité par 11.**
La somme alternée $11$ est divisible par $11$ ($11 = 11 \times 1$). L'entier $4\,719$ est donc divisible par $11$.

**Étape 3 — Vérifier par la division.**
On effectue la division : $4\,719 = 11 \times 429$. Le quotient est exact, sans reste, ce qui confirme la conclusion.

> **Conclusion.** La réponse est « oui » : $4\,719$ est divisible par $11$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 11.**
Un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$.

**Étape 2 — Calculer la somme alternée de chaque nombre.**
A : $1\,342$ donne $2 - 4 + 3 - 1 = 0$, divisible par $11$. B : $2\,583$ donne $3 - 8 + 5 - 2 = -2$, qui n'est pas divisible par $11$. C : $5\,236$ donne $6 - 3 + 2 - 5 = 0$, divisible par $11$. D : $7\,458$ donne $8 - 5 + 4 - 7 = 0$, divisible par $11$.

**Étape 3 — Contrôler.**
On vérifie $1\,342 = 11 \times 122$, $5\,236 = 11 \times 476$ et $7\,458 = 11 \times 678$. En revanche $2\,583 = 11 \times 234 + 9$ n'est pas divisible par $11$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1\,342$ », la proposition C : « $5\,236$ » et la proposition D : « $7\,458$ ».`,
    r`**Étape 1 — Calculer la somme alternée de chaque nombre.**
A : $2\,673$ donne $3 - 7 + 6 - 2 = 0$. B : $4\,851$ donne $1 - 5 + 8 - 4 = 0$. C : $6\,149$ donne $9 - 4 + 1 - 6 = 0$. D : $8\,236$ donne $6 - 3 + 2 - 8 = -3$.

**Étape 2 — Appliquer le critère.**
Les sommes alternées $0$ sont divisibles par $11$, donc $2\,673$, $4\,851$ et $6\,149$ sont divisibles par $11$. La somme $-3$ n'est pas divisible par $11$ : $8\,236$ ne l'est pas.

**Étape 3 — Vérifier.**
On contrôle $2\,673 = 11 \times 243$, $4\,851 = 11 \times 441$, $6\,149 = 11 \times 559$, tandis que $8\,236 = 11 \times 748 + 8$. Le seul nombre non divisible par $11$ est $8\,236$.

> **Conclusion.** La bonne réponse est la proposition D : « $8\,236$ ».`,
    r`**Étape 1 — Calculer la somme alternée de 52436.**
Les chiffres de $52\,436$, de la droite vers la gauche, sont $6$, $3$, $4$, $2$, $5$. La somme alternée vaut
$$6 - 3 + 4 - 2 + 5 = 3 + 4 - 2 + 5 = 7 - 2 + 5 = 10.$$

**Étape 2 — En déduire le reste modulo 11.**
L'entier $N = 52\,436$ vérifie $N \equiv 10 \pmod{11}$. Comme $10$ est compris entre $0$ et $10$, c'est son reste dans la division euclidienne par $11$.

**Étape 3 — Contrôler.**
On calcule $52\,436 = 11 \times 4\,766 + 10$. En effet $11 \times 4\,766 = 52\,426$ et $52\,426 + 10 = 52\,436$. Le reste est bien $10$.

> **Conclusion.** Le reste de la division euclidienne de $52\,436$ par $11$ est $\boxed{10}$.`,
    r`**Étape 1 — Calculer la somme alternée de 47218.**
Les chiffres de $47\,218$, de la droite vers la gauche, sont $8$, $1$, $2$, $7$, $4$. La somme alternée vaut
$$8 - 1 + 2 - 7 + 4 = 7 + 2 - 7 + 4 = 6.$$

**Étape 2 — En déduire le reste.**
Comme $N \equiv 6 \pmod{11}$ et que $0 \le 6 < 11$, le reste de la division euclidienne de $47\,218$ par $11$ est $6$.

**Étape 3 — Vérifier.**
On effectue la division : $47\,218 = 11 \times 4\,292 + 6$, car $11 \times 4\,292 = 47\,212$. Les propositions $0$, $3$ et $8$ ne correspondent pas à ce reste.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Chercher un contre-exemple pair.**
Les multiples de $11$ sont $11 \times 1 = 11$, $11 \times 2 = 22$, $11 \times 3 = 33$, $11 \times 4 = 44$, etc. Le nombre $22$ est un multiple de $11$.

**Étape 2 — Examiner la parité de 22.**
Le nombre $22$ est divisible par $2$ : son chiffre des unités est $2$, qui est pair. C'est donc un multiple de $11$ qui est pair.

**Étape 3 — Conclure.**
Le contre-exemple $22 = 11 \times 2$ montre qu'un entier divisible par $11$ n'est pas nécessairement impair. Un multiple de $11$ est pair lorsque le coefficient $k$ dans $11k$ est pair, comme $11 \times 2 = 22$ ou $11 \times 4 = 44$.

> **Conclusion.** La réponse est « non » : $22$ est divisible par $11$ et il est pair.`,
    r`**Étape 1 — Écrire la somme alternée.**
Les chiffres de $34x$, de la droite vers la gauche, sont $x$, $4$, $3$. La somme alternée vaut
$$x - 4 + 3 = x - 1.$$

**Étape 2 — Imposer la divisibilité par 11.**
L'entier $34x$ est divisible par $11$ si et seulement si $x - 1$ est divisible par $11$. Comme $x$ est un chiffre de $0$ à $9$, on a $-1 \le x - 1 \le 8$.

**Étape 3 — Résoudre.**
Le seul multiple de $11$ dans l'intervalle $[-1\,;\,8]$ est $0$, donc $x - 1 = 0$, soit $x = 1$. On vérifie : $341 = 11 \times 31$.

> **Conclusion.** Le chiffre cherché est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la réduction de 10 modulo 11.**
On sait que $10 \equiv -1 \pmod{11}$. En élevant à la puissance $5$, on obtient
$$10^5 \equiv (-1)^5 = -1 \pmod{11}.$$

**Étape 2 — Interpréter la congruence.**
La congruence $10^5 \equiv -1 \pmod{11}$ signifie que le reste de la division de $10^5$ par $11$ est $10$ : en effet $-1 \equiv 10 \pmod{11}$. La valeur modulo $11$ au sens de la congruence est bien $-1$.

**Étape 3 — Écarter les autres propositions.**
$1$ correspondrait à une puissance paire de $10$ ; $0$ est impossible car $11$ ne divise pas $10^5$ ; $5$ n'a pas de justification. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Écrire la somme alternée.**
Les chiffres de $7\,2x8$, de la droite vers la gauche, sont $8$, $x$, $2$, $7$. La somme alternée vaut
$$8 - x + 2 - 7 = 3 - x.$$

**Étape 2 — Imposer la divisibilité par 11.**
La condition est que $3 - x$ soit divisible par $11$. Comme $0 \le x \le 9$, on a $-6 \le 3 - x \le 3$.

**Étape 3 — Résoudre et vérifier.**
Le seul multiple de $11$ dans $[-6\,;\,3]$ est $0$, d'où $3 - x = 0$ et $x = 3$. On vérifie : $7\,238 = 11 \times 658$. La somme alternée $8 - 3 + 2 - 7 = 0$ est bien nulle.

> **Conclusion.** Le chiffre cherché est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les multiples de 11 jusqu'à 200.**
Les multiples de $11$ sont $11 \times 1$, $11 \times 2$, etc. On calcule $11 \times 18 = 198$ et $11 \times 19 = 209$.

**Étape 2 — Compter les multiples.**
Comme $198 \le 200 < 209$, les multiples de $11$ compris entre $1$ et $200$ sont $11$, $22$, ..., $198$, c'est-à-dire $11k$ pour $k$ entier de $1$ à $18$. Il y en a donc $18$.

**Étape 3 — Vérifier.**
Le dernier multiple est $198 = 11 \times 18$, et le suivant $209$ dépasse $200$. Le compte de $18$ est exact. Les propositions $17$, $19$, $20$ sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $18$ ».`,
    r`**Étape 1 — Écrire la somme alternée de 63x5.**
Les chiffres de $6\,3x5$, de la droite vers la gauche, sont $5$, $x$, $3$, $6$. La somme alternée vaut
$$5 - x + 3 - 6 = 2 - x.$$

**Étape 2 — Imposer la divisibilité par 11.**
L'entier est divisible par $11$ si et seulement si $2 - x$ est divisible par $11$. Comme $x$ est un chiffre, $0 \le x \le 9$, donc $-7 \le 2 - x \le 2$.

**Étape 3 — Résoudre et vérifier.**
Le seul multiple de $11$ dans $[-7\,;\,2]$ est $0$, donc $2 - x = 0$, soit $x = 2$. On vérifie : $6\,325 = 11 \times 575$, et la somme alternée $5 - 2 + 3 - 6 = 0$ est nulle.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 11.**
Un entier $N$ est divisible par $11$ si et seulement si sa somme alternée de chiffres $S$ est divisible par $11$, car $N \equiv S \pmod{11}$.

**Étape 2 — Examiner la valeur 22.**
On a $22 = 11 \times 2$ : la somme alternée $S = 22$ est donc divisible par $11$. Par conséquent $N \equiv 0 \pmod{11}$, c'est-à-dire que $N$ est divisible par $11$.

**Étape 3 — Illustrer par un exemple.**
Par exemple l'entier $9\,988$ a pour somme alternée $8 - 8 + 9 - 9 = 0$, et $9\,988 = 11 \times 908$. Plus généralement, une somme alternée égale à $0$, $11$, $22$, ou tout multiple de $11$, conduit à la divisibilité par $11$.

> **Conclusion.** La réponse est « oui » : une somme alternée égale à $22$ donne un entier divisible par $11$.`,
    r`**Étape 1 — Réduire les puissances de 10 modulo 11.**
Comme $10 \equiv -1 \pmod{11}$, on a $10^2 \equiv 1$, $10^3 \equiv -1$. En substituant dans $N = 3 \times 10^3 + 5 \times 10^2 + 2 \times 10 + 7$ :
$$N \equiv 3 \times (-1) + 5 \times 1 + 2 \times (-1) + 7 = -3 + 5 - 2 + 7.$$

**Étape 2 — Calculer.**
On obtient $-3 + 5 - 2 + 7 = 2 - 2 + 7 = 7$. On retrouve la somme alternée des chiffres de $3\,527$ : $7 - 2 + 5 - 3 = 7$.

**Étape 3 — Vérifier.**
On contrôle que $N = 3\,527 = 11 \times 320 + 7$. Le reste de la division par $11$ est donc $7$, compris entre $0$ et $10$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Compter les multiples de 11 jusqu'à 999.**
Les multiples de $11$ sont $11k$. On a $11 \times 90 = 990 \le 999$ et $11 \times 91 = 1\,001 > 999$. Il y a donc $90$ multiples de $11$ de $1$ à $999$.

**Étape 2 — Compter ceux qui sont pairs.**
Un multiple $11k$ est pair si et seulement si $k$ est pair (car $11$ est impair). Les multiples de $11$ pairs sont les multiples de $22$. On a $22 \times 45 = 990 \le 999$ et $22 \times 46 = 1\,012 > 999$ : il y en a $45$.

**Étape 3 — Retrancher pour obtenir les impairs.**
Les multiples de $11$ impairs sont les $90$ multiples de $11$ auxquels on retranche les $45$ multiples pairs : $90 - 45 = 45$. On vérifie que les coefficients impairs $k$ de $1$ à $90$ sont au nombre de $45$.

> **Conclusion.** Il y a $\boxed{45}$ nombres entiers de $1$ à $999$ divisibles par $11$ et impairs.`,
    r`**Étape 1 — Écrire la somme alternée de 64x35.**
Les chiffres de $6\,4x35$, de la droite vers la gauche, sont $5$, $3$, $x$, $4$, $6$. La somme alternée vaut
$$5 - 3 + x - 4 + 6 = x + 4.$$

**Étape 2 — Imposer la divisibilité par 11.**
L'entier est divisible par $11$ si et seulement si $x + 4$ est divisible par $11$. Comme $x$ est un chiffre de $0$ à $9$, on a $4 \le x + 4 \le 13$.

**Étape 3 — Résoudre et vérifier.**
Le seul multiple de $11$ dans $[4\,;\,13]$ est $11$, donc $x + 4 = 11$, soit $x = 7$. On vérifie : $64\,735 = 11 \times 5\,885$. Les valeurs $3$, $5$, $9$ donnent des sommes $7$, $9$, $13$, non divisibles par $11$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Découper l'entier en blocs de trois chiffres.**
On écrit $45\,316 = 45 \times 1\,000 + 316$. Les blocs, de la droite vers la gauche, sont $316$ et $45$.

**Étape 2 — Utiliser la congruence 1000 ≡ -1 (mod 7).**
Comme $1\,000 \equiv -1 \pmod{7}$, on a
$$45\,316 \equiv -45 + 316 = 271 \pmod{7}.$$

**Étape 3 — Réduire 271 modulo 7.**
On effectue la division euclidienne : $271 = 7 \times 38 + 5$, car $7 \times 38 = 266$. Le reste de $271$ par $7$ est donc $5$, et c'est aussi celui de $45\,316$.

**Étape 4 — Contrôler.**
On vérifie $45\,316 = 7 \times 6\,473 + 5$, car $7 \times 6\,473 = 45\,311$. Le reste est bien $5$.

> **Conclusion.** Le reste de la division euclidienne de $45\,316$ par $7$ est $\boxed{5}$.`,
    r`**Étape 1 — Valider A et C.**
Le cours établit que $N \equiv a_0 - a_1 + a_2 - \cdots \pmod{11}$ car $10 \equiv -1 \pmod{11}$. La somme alternée caractérise donc la divisibilité par $11$ : A est vraie, et C est l'ingrédient de base de la démonstration, donc vraie.

**Étape 2 — Réfuter B.**
La somme des chiffres caractérise la divisibilité par $3$ et par $9$, pas par $11$. Par exemple $11$ a pour somme de chiffres $2$, qui n'est pas divisible par $11$, pourtant $11$ est divisible par $11$. B est fausse.

**Étape 3 — Réfuter D.**
Un multiple de $11$ n'est pas nécessairement multiple de $22$ : $11 = 11 \times 1$ est divisible par $11$ mais pas par $22$ (il est impair). D est fausse. Les bonnes propositions sont donc A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$ » et la proposition C : « $10 \equiv -1 \pmod{11}$ ».`,
    r`**Étape 1 — Exploiter la divisibilité par 11.**
Les chiffres de $4\,7x2$, de la droite vers la gauche, sont $2$, $x$, $7$, $4$. La somme alternée vaut
$$2 - x + 7 - 4 = 5 - x.$$
La divisibilité par $11$ impose que $5 - x$ soit divisible par $11$. Comme $0 \le x \le 9$, on a $-4 \le 5 - x \le 5$ : la seule possibilité est $5 - x = 0$, donc $x = 5$.

**Étape 2 — Exploiter la divisibilité par 9.**
La somme des chiffres de l'entier est $4 + 7 + x + 2 = 13 + x$. Pour $x = 5$, cette somme vaut $18$, qui est divisible par $9$. La condition de divisibilité par $9$ redonne donc bien $x = 5$ : en effet $13 + x$ doit être un multiple de $9$ compris entre $13$ et $22$, donc égal à $18$.

**Étape 3 — Vérifier l'entier obtenu.**
L'entier est $4\,752$. On contrôle $4\,752 = 11 \times 432$ et $4\,752 = 9 \times 528$ : il est bien divisible par $9$ et par $11$. Les deux conditions sont compatibles et donnent la même valeur unique.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "2nde-arithmetique-p8-s0": [
    r`**Étape 1 — Comprendre ce qu'est une identité de Bézout.**
Pour le couple $(17\,;\,12)$, dont le PGCD vaut $1$ (car $17$ et $12$ sont premiers entre eux), une identité de Bézout est une égalité $17u + 12v = 1$ avec $u$ et $v$ entiers.

**Étape 2 — Vérifier la proposition A.**
$17 \times 5 + 12 \times (-7) = 85 - 84 = 1$. L'égalité est vraie avec $u = 5$ et $v = -7$ : A convient.

**Étape 3 — Éliminer B, C et D.**
B : $17 \times 5 + 12 \times 7 = 85 + 84 = 169 \neq 1$. C : $17 \times (-7) + 12 \times 5 = -119 + 60 = -59 \neq 1$. D : $17 \times 1 + 12 \times 1 = 29 \neq 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $17 \times 5 + 12 \times (-7) = 1$ ».`,
    r`**Étape 1 — Isoler le terme inconnu.**
On cherche l'entier $v$ qui complète l'identité de Bézout $3u + 5v = 1$ avec $u = 2$. L'égalité $3 \times 2 + 5v = 1$ donne $6 + 5v = 1$.

**Étape 2 — Résoudre.**
On retranche $6$ aux deux membres : $5v = 1 - 6 = -5$, puis on divise par $5$ : $v = -1$.

**Étape 3 — Vérifier.**
$3 \times 2 + 5 \times (-1) = 6 - 5 = 1$. L'égalité est bien vérifiée : $3$ et $5$ sont premiers entre eux et le couple $(2\,;\,-1)$ est une identité de Bézout.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Énoncer le cas particulier du théorème de Bézout.**
Si $a$ et $b$ sont premiers entre eux, leur PGCD vaut $1$. Le théorème de Bézout affirme qu'il existe des entiers $u$ et $v$ tels que $au + bv = \mathrm{PGCD}(a\,;\,b) = 1$.

**Étape 2 — Identifier le nombre demandé.**
Le second membre de l'égalité $au + bv = ...$ est donc le nombre $1$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a = 5$ et $b = 3$, premiers entre eux : $5 \times (-1) + 3 \times 2 = -5 + 6 = 1$.

> **Conclusion.** La réponse est « 1 ».`,
    r`**Étape 1 — Utiliser l'identité donnée.**
On a $13 \times 2 + 5 \times (-5) = 26 - 25 = 1$. Il existe donc des entiers $u = 2$ et $v = -5$ tels que $13u + 5v = 1$.

**Étape 2 — Conclure avec Bézout.**
D'après le cas particulier du théorème de Bézout, si $au + bv = 1$, alors $a$ et $b$ sont premiers entre eux, c'est-à-dire $\mathrm{PGCD}(13\,;\,5) = 1$.

**Étape 3 — Éliminer les autres propositions.**
A et B donnent un PGCD égal à l'un des nombres du couple : impossible, car $5$ ne divise pas $13$ et $13$ ne divise pas $5$. D est faux : un PGCD est toujours positif ou nul.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{PGCD}(13\,;\,5) = 1$ ».`,
    r`**Étape 1 — Remplacer par les valeurs connues.**
On cherche l'entier $v$ tel que $8 \times 2 + 5v = 1$. En calculant $8 \times 2 = 16$, l'équation devient $16 + 5v = 1$.

**Étape 2 — Isoler $v$.**
On retranche $16$ : $5v = 1 - 16 = -15$, puis on divise par $5$ : $v = \frac{-15}{5} = -3$.

**Étape 3 — Vérifier.**
$8 \times 2 + 5 \times (-3) = 16 - 15 = 1$. L'égalité est vérifiée : $u = 2$ et $v = -3$ forment une identité de Bézout pour le couple $(8\,;\,5)$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Tester la proposition C, liée à $13 \times 5$.**
On a $13 \times 5 = 65$ et $8 \times 8 = 64$, donc $13 \times 5 + 8 \times (-8) = 65 - 64 = 1$ : le couple $(5\,;\,-8)$ convient.

**Étape 2 — Éliminer A et B.**
A $(5\,;\,8)$ : $13 \times 5 + 8 \times 8 = 65 + 64 = 129 \neq 1$. B $(8\,;\,5)$ : $13 \times 8 + 8 \times 5 = 104 + 40 = 144 \neq 1$.

**Étape 3 — Éliminer D.**
D $(-5\,;\,-8)$ : $13 \times (-5) + 8 \times (-8) = -65 - 64 = -129 \neq 1$. Seul le couple $(5\,;\,-8)$ vérifie l'égalité.

> **Conclusion.** La bonne réponse est la proposition C : « $(5\,;\,-8)$ ».`,
    r`**Étape 1 — Calculer le terme connu.**
Dans l'identité $13u + 8v = 1$ avec $v = -8$, on calcule $8 \times (-8) = -64$. L'équation s'écrit donc $13u - 64 = 1$.

**Étape 2 — Isoler $u$.**
On ajoute $64$ aux deux membres : $13u = 1 + 64 = 65$, puis on divise par $13$ : $u = \frac{65}{13} = 5$.

**Étape 3 — Vérifier.**
$13 \times 5 + 8 \times (-8) = 65 - 64 = 1$. On a bien $u = 5$ dans l'identité de Bézout $13u + 8v = 1$ avec $v = -8$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Relier la combinaison linéaire au PGCD.**
Soit $d = \mathrm{PGCD}(a\,;\,b)$. Comme $d$ divise $a$ et $b$, il divise aussi $au$ et $bv$ pour tous entiers $u$ et $v$.

**Étape 2 — Appliquer à $au + bv = 2$.**
$d$ divise $au + bv$, donc $d$ divise $2$. Le nombre à compléter est $2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a = 10$, $b = 6$, $u = -1$, $v = 2$ : $10 \times (-1) + 6 \times 2 = -10 + 12 = 2$ et $\mathrm{PGCD}(10\,;\,6) = 2$ divise bien $2$.

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Reconnaître le critère de Bézout.**
Pour prouver que $\mathrm{PGCD}(18\,;\,25) = 1$, il suffit d'exhiber des entiers $u$ et $v$ tels que $18u + 25v = 1$.

**Étape 2 — Tester la proposition D.**
$18 \times 7 + 25 \times (-5) = 126 - 125 = 1$. L'égalité est de la forme $18u + 25v = 1$, donc $18$ et $25$ sont premiers entre eux.

**Étape 3 — Éliminer A, B et C.**
A : $18 \times 2 + 25 \times (-1) = 36 - 25 = 11 \neq 1$. B : $18 \times 5 + 25 \times (-3) = 90 - 75 = 15 \neq 1$. C : $25 \times (-1) + 18 \times 2 = -25 + 36 = 11 \neq 1$. Aucune ne donne $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $18 \times 7 + 25 \times (-5) = 1$ ».`,
    r`**Étape 1 — Calculer le terme connu.**
$21 \times 13 = 273$, donc l'égalité $34u + 21 \times 13 = 1$ devient $34u + 273 = 1$.

**Étape 2 — Isoler $u$.**
$34u = 1 - 273 = -272$. Or $34 \times 8 = 272$, donc $u = -8$.

**Étape 3 — Vérifier.**
$34 \times (-8) + 21 \times 13 = -272 + 273 = 1$. L'égalité est bien vérifiée ; on peut aussi vérifier que $\mathrm{PGCD}(34\,;\,21) = 1$.

> **Conclusion.** La réponse est $\boxed{-8}$.`,
    r`**Étape 1 — Utiliser la divisibilité du PGCD.**
$15 \times 4 + 21 \times (-2) = 60 - 42 = 18$. Le PGCD de $15$ et $21$ divise toute combinaison linéaire de $15$ et $21$, donc il divise $18$.

**Étape 2 — Calculer directement le PGCD.**
Les diviseurs de $15$ sont $1$, $3$, $5$ et $15$ ; ceux de $21$ sont $1$, $3$, $7$ et $21$. Le plus grand diviseur commun est $3$, qui divise bien $18$.

**Étape 3 — Éliminer les autres propositions.**
A $1$ est faux puisque $3$ divise $15$ et $21$. B $18$ ne divise ni $15$ ni $21$. C $6$ divise $18$ mais pas $15$. Seul $3$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Calculer le terme connu.**
$48 \times (-8) = -384$, donc $48 \times (-8) + 35v = 1$ s'écrit $-384 + 35v = 1$.

**Étape 2 — Isoler $v$.**
$35v = 1 + 384 = 385$, puis $v = \frac{385}{35} = 11$ (car $35 \times 11 = 385$).

**Étape 3 — Vérifier.**
$48 \times (-8) + 35 \times 11 = -384 + 385 = 1$. Le couple $(-8\,;\,11)$ est une identité de Bézout pour $48$ et $35$.

> **Conclusion.** La réponse est $\boxed{11}$.`,
    r`**Étape 1 — Relire l'énoncé du théorème de Bézout.**
Le théorème de Bézout s'applique à deux entiers $a$ et $b$ non tous les deux nuls : il existe des entiers $u$ et $v$ tels que $au + bv = \mathrm{PGCD}(a\,;\,b)$.

**Étape 2 — Identifier la proposition correcte.**
La condition « non tous les deux nuls » est nécessaire pour que le PGCD soit défini et non nul : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A est fausse : si $a = b = 0$, il n'existe pas d'entiers $u$ et $v$ tels que $au + bv = \mathrm{PGCD}(a\,;\,b)$. C est fausse : Bézout vaut pour tous les entiers non tous nuls, pas seulement pour les nombres premiers entre eux. D est fausse : les entiers peuvent être négatifs, par exemple $-3 \times 3 + 5 \times 2 = -9 + 10 = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour les entiers $a$ et $b$ non tous les deux nuls ».`,
    r`**Étape 1 — Rappeler une identité de Bézout connue.**
Pour $a = 17$ et $b = 12$, on sait que $17 \times 5 + 12 \times (-7) = 85 - 84 = 1$.

**Étape 2 — Construire une autre identité.**
En ajoutant $12 \times 17$ puis en retranchant $17 \times 12$, on ne change pas la somme : $17 \times (5 + 12) + 12 \times (-7 - 17) = 17 \times 17 + 12 \times (-24) = 289 - 288 = 1$. Le couple $(17\,;\,-24)$ convient aussi.

**Étape 3 — Conclure.**
Il existe donc plusieurs couples $(u\,;\,v)$ : les coefficients de Bézout ne sont pas uniques.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et C.**
A : si $au + bv = 1$, alors $a$ et $b$ ne peuvent pas être tous les deux nuls, et tout diviseur commun de $a$ et $b$ divise $1$, donc $\mathrm{PGCD}(a\,;\,b) = 1$. A est vraie. C : $17 \times 5 + 12 \times (-7) = 85 - 84 = 1$ prouve que $\mathrm{PGCD}(17\,;\,12) = 1$. C est vraie.

**Étape 2 — Réfuter B.**
Bézout affirme l'existence d'au moins un couple $(u\,;\,v)$, pas que $au + bv = 1$ pour tous les entiers $u$ et $v$. Par exemple $17 \times 1 + 12 \times 0 = 17 \neq 1$ : B est fausse.

**Étape 3 — Réfuter D.**
Si $au + bv = 4$, le PGCD de $a$ et $b$ divise $4$, mais il n'est pas forcément égal à $4$ : avec $a = 1$, $b = 1$, $u = 2$, $v = 2$, on a $1 \times 2 + 1 \times 2 = 4$ et $\mathrm{PGCD}(1\,;\,1) = 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $au + bv = 1$ pour certains entiers $u$ et $v$, alors $\mathrm{PGCD}(a\,;\,b) = 1$ » et la proposition C : « Si $17 \times 5 + 12 \times (-7) = 1$, alors $\mathrm{PGCD}(17\,;\,12) = 1$ ».`,
    r`**Étape 1 — Traduire la condition sur le coefficient.**
Dans la nouvelle identité $17 \times (5 + 12k) + 12 \times (-7 - 17k) = 1$, le coefficient de $17$ est $5 + 12k$. On veut qu'il soit égal à $-7$.

**Étape 2 — Résoudre l'équation.**
$5 + 12k = -7$ donne $12k = -7 - 5 = -12$, soit $k = -1$.

**Étape 3 — Vérifier.**
Pour $k = -1$ : $5 + 12 \times (-1) = -7$ et $-7 - 17 \times (-1) = 10$. On obtient $17 \times (-7) + 12 \times 10 = -119 + 120 = 1$, qui est bien une identité de Bézout.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Partir d'une solution particulière.**
On vérifie que $17 \times 5 + 12 \times (-7) = 85 - 84 = 1$ : le couple $(5\,;\,-7)$ est une solution de $17u + 12v = 1$.

**Étape 2 — Ajouter la solution générale de l'équation homogène.**
Si on ajoute $12k$ à $u$ et qu'on retranche $17k$ à $v$, la quantité $17u + 12v$ augmente de $17 \times 12k + 12 \times (-17k) = 204k - 204k = 0$. On obtient donc les solutions $(5 + 12k\,;\,-7 - 17k)$ pour $k \in \mathbb{Z}$.

**Étape 3 — Éliminer les autres propositions.**
B échange les rôles de $17$ et $12$ : sa forme convient à $12u + 17v = 1$. C garde $+17k$ dans $v$ au lieu de $-17k$. D utilise $-12k$ dans $u$ et $-17k$ dans $v$ : pour $k = 1$, $17 \times (-7) + 12 \times (-24) = -119 - 288 = -407 \neq 1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{(5 + 12k\,;\,-7 - 17k) \mid k \in \mathbb{Z}\}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Le théorème de Bézout appliqué aux entiers $a$ et $b$ non tous les deux nuls donne l'existence de $u$ et $v$ tels que $au + bv = d$ : A est vraie. Le cas particulier $d = 1$ donne l'équivalence $au + bv = 1 \Leftrightarrow \mathrm{PGCD}(a\,;\,b) = 1$, donc B est vraie.

**Étape 2 — Vérifier C.**
$d$ divise $a$ et $b$, donc $d$ divise $au$ et $bv$, puis leur somme $au + bv$ pour tous entiers $u$ et $v$. C est vraie.

**Étape 3 — Réfuter D.**
Si $au + bv = 2$, le PGCD de $a$ et $b$ divise $2$ : il peut valoir $1$ ou $2$. Exemple : $1 \times 2 + 1 \times 0 = 2$ avec $\mathrm{PGCD}(1\,;\,1) = 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe des entiers $u$ et $v$ tels que $au + bv = d$ », la proposition B : « Si $au + bv = 1$, alors $a$ et $b$ sont premiers entre eux » et la proposition C : « Le PGCD de $a$ et $b$ divise $au + bv$ pour tous entiers $u$ et $v$ ».`,
    r`**Étape 1 — Utiliser une identité de Bézout connue.**
On sait que $13 \times 5 + 8 \times (-8) = 65 - 64 = 1$. Ainsi $u = 5$ et $v = -8$ conviennent.

**Étape 2 — Justifier l'unicité dans l'intervalle.**
Les solutions en $u$ sont de la forme $u = 5 + 8k$ avec $k \in \mathbb{Z}$. Pour $k = 0$, $u = 5$ ; pour $k = -1$, $u = -3$ ; pour $k = 1$, $u = 13$. Seul $u = 5$ appartient à l'intervalle $[0\,;\,7]$.

**Étape 3 — Vérifier.**
$13 \times 5 + 8 \times v = 1$ donne $65 + 8v = 1$, donc $8v = -64$ et $v = -8$, qui est bien un entier.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Montrer que $d$ divise $5$.**
Posons $d = \mathrm{PGCD}(a\,;\,b)$. Alors $d$ divise $a$ et $b$, donc $d$ divise $au$, $bv$ et leur somme $au + bv = 5$. Ainsi $d$ divise $5$.

**Étape 2 — Éliminer A et D.**
A ($d = 5$) est fausse en général : avec $a = 1$, $b = 1$, $u = 2$, $v = 3$, on a $1 \times 2 + 1 \times 3 = 5$ mais $\mathrm{PGCD}(1\,;\,1) = 1 \neq 5$. D ($d = 1$) est fausse aussi : avec $a = 5$, $b = 5$, $u = 1$, $v = 0$, on a $5 \times 1 + 5 \times 0 = 5$ et $\mathrm{PGCD}(5\,;\,5) = 5 \neq 1$.

**Étape 3 — Éliminer C.**
C affirme que $d$ est un multiple de $5$. C'est faux dans le premier exemple où $d = 1$ : $1$ n'est pas un multiple de $5$. Seule l'affirmation « $d$ divise $5$ » est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $d$ divise $5$ ».`,
  ],
  "2nde-arithmetique-p8-s1": [
    r`**Étape 1 — Rappeler le lemme de Gauss.**
Si $a$, $b$ et $c$ sont des entiers tels que $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors $a \mid c$. C'est exactement la situation de l'énoncé.

**Étape 2 — Identifier la bonne proposition.**
La conclusion du lemme est donc $a \mid c$, ce qui correspond à la proposition D.

**Étape 3 — Éliminer A, B et C.**
A est fausse : prendre $a = 3$, $b = 4$, $c = 3$ donne $\mathrm{PGCD}(3\,;\,4) = 1$ et $3 \mid 12$, mais $3 \nmid 4$. B est fausse : avec $a = 3$, $b = 4$, $c = 6$, on a $3 \mid 24$ et $\mathrm{PGCD}(3\,;\,4) = 1$, mais $4 \nmid 6$. C est fausse : avec $a = 3$, $b = 4$, $c = 3$, $\mathrm{PGCD}(3\,;\,3) = 3 \neq 1$.

> **Conclusion.** La bonne réponse est la proposition D : « $a \mid c$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse du lemme de Gauss.**
$11$ et $5$ sont premiers entre eux : $\mathrm{PGCD}(11\,;\,5) = 1$. Comme $11 \mid 5c$, le lemme de Gauss donne $11 \mid c$.

**Étape 2 — Utiliser l'écriture $c = 11k$.**
Il existe donc un entier $k$ tel que $c = 11k$. Pour $k = 3$, on obtient $c = 11 \times 3 = 33$.

**Étape 3 — Vérifier.**
$5c = 5 \times 33 = 165 = 11 \times 15$, donc $11 \mid 5c$. De plus $c = 11 \times 3$ est bien de la forme annoncée.

> **Conclusion.** La réponse est $\boxed{33}$.`,
    r`**Étape 1 — Énoncer le lemme de Gauss.**
Soient $a$, $b$ et $c$ trois entiers. Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors $a \mid c$.

**Étape 2 — Identifier l'entier divisé.**
Dans l'énoncé, $a$ divise le produit $bc$ ; l'hypothèse de coprimalité permet de transférer cette divisibilité au seul facteur $c$. La lettre attendue est donc $c$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 5$, $b = 3$ et $c = 15$ : $\mathrm{PGCD}(5\,;\,3) = 1$, $5 \mid 3 \times 15 = 45$ et on a bien $5 \mid 15$.

> **Conclusion.** La réponse est « c ».`,
    r`**Étape 1 — Relire les hypothèses du lemme de Gauss.**
Pour déduire de $a \mid bc$ que $a \mid c$, il faut $\mathrm{PGCD}(a\,;\,b) = 1$. On calcule donc le PGCD de chaque couple proposé.

**Étape 2 — Calculer les PGCD.**
A $(5\,;\,7)$ : $\mathrm{PGCD}(5\,;\,7) = 1$, car $5$ est premier et ne divise pas $7$. B $(6\,;\,9)$ : $\mathrm{PGCD}(6\,;\,9) = 3$. C $(8\,;\,12)$ : $\mathrm{PGCD}(8\,;\,12) = 4$. D $(4\,;\,6)$ : $\mathrm{PGCD}(4\,;\,6) = 2$.

**Étape 3 — Conclure.**
Seul le couple $(5\,;\,7)$ est formé d'entiers premiers entre eux : la proposition A convient. Les trois autres couples ont un PGCD strictement supérieur à $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $(5\,;\,7)$ ».`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
On sait que $9 \mid 4c$. Or $\mathrm{PGCD}(9\,;\,4) = 1$ : d'après le lemme de Gauss, $9 \mid c$. Il existe donc un entier $k$ tel que $c = 9k$.

**Étape 2 — Encadrer les valeurs possibles.**
La condition $10 \le c \le 25$ devient $10 \le 9k \le 25$. Les multiples de $9$ compris entre $10$ et $25$ se réduisent à $18$ (car $9 \times 1 = 9 < 10$ et $9 \times 3 = 27 > 25$).

**Étape 3 — Vérifier.**
Pour $c = 18$, $4c = 72 = 9 \times 8$, donc $9 \mid 4c$, et $c$ est bien compris entre $10$ et $25$.

> **Conclusion.** La réponse est $\boxed{18}$.`,
    r`**Étape 1 — Vérifier l'hypothèse.**
$13$ et $4$ sont premiers entre eux : $\mathrm{PGCD}(13\,;\,4) = 1$. Comme $13 \mid 4c$, le lemme de Gauss s'applique.

**Étape 2 — Appliquer le lemme de Gauss.**
Il donne $13 \mid c$, ce qui est l'affirmation de la proposition D.

**Étape 3 — Éliminer A, B et C.**
A est fausse : $c = 13$ vérifie $13 \mid 52$ mais $4 \nmid 13$. B est fausse : $c = 13$ est solution sans être égal à $52$ ; le lemme donne seulement que $c$ est un multiple de $13$. C est fausse : $13$ ne divise pas $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $13 \mid c$ ».`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
On a $\mathrm{PGCD}(13\,;\,4) = 1$ et $13 \mid 4c$, donc $13 \mid c$. Le plus petit entier naturel non nul $c$ possible est donc $13$.

**Étape 2 — Vérifier que $c = 13$ convient.**
$4c = 4 \times 13 = 52 = 13 \times 4$, donc $13 \mid 4c$.

**Étape 3 — Justifier la minimalité.**
Tout entier positif $c$ tel que $13 \mid 4c$ est un multiple de $13$, donc $c \ge 13$. La valeur $13$ est atteinte : c'est bien le minimum.

> **Conclusion.** La réponse est $\boxed{13}$.`,
    r`**Étape 1 — Vérifier l'hypothèse du lemme de Gauss.**
Pour appliquer le lemme, il faudrait $\mathrm{PGCD}(4\,;\,6) = 1$. Or $4$ et $6$ sont pairs, donc $\mathrm{PGCD}(4\,;\,6) = 2 \neq 1$.

**Étape 2 — Chercher un contre-exemple.**
Avec $c = 2$, on a $6c = 12$ et $4 \mid 12$, pourtant $4 \nmid 2$. L'implication « $4 \mid 6c \Rightarrow 4 \mid c$ » est donc fausse en général.

**Étape 3 — Conclure.**
Le lemme de Gauss ne permet pas de déduire $4 \mid c$ de $4 \mid 6c$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler l'énoncé complet du lemme de Gauss.**
Si $a$, $b$ et $c$ sont des entiers tels que $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors $a \mid c$.

**Étape 2 — Identifier l'hypothèse manquante.**
Dans « si $a \mid bc$ et ... alors $a \mid c$ », la condition omise est $\mathrm{PGCD}(a\,;\,b) = 1$ : c'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est fausse : avec $a = 9$ et $b = 4$, $a$ n'est pas premier et le lemme s'applique pourtant. B est fausse : l'hypothèse porte sur $a$ et $b$, pas sur $a$ et $c$. D est fausse : si $a \mid b$, le PGCD vaut $a$ et n'est pas $1$ en général.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{PGCD}(a\,;\,b) = 1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\mathrm{PGCD}(5\,;\,3) = 1$ et $5 \mid 3c$ donnent $5 \mid c$ par le lemme de Gauss : A est correct. B : $\mathrm{PGCD}(12\,;\,5) = 1$ et $12 \mid 5c$ donnent $12 \mid c$ : B est correct.

**Étape 2 — Réfuter C.**
$\mathrm{PGCD}(8\,;\,6) = 2 \neq 1$ : l'hypothèse du lemme de Gauss n'est pas vérifiée. Le raisonnement C est donc incorrect (avec $c = 4$, $8 \mid 24$ mais $8 \nmid 4$).

**Étape 3 — Vérifier D.**
$\mathrm{PGCD}(7\,;\,2) = 1$ et $7 \mid 2c$ donnent $7 \mid c$ : D est correct.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $5 \mid 3c$ et $\mathrm{PGCD}(5\,;\,3) = 1$, alors $5 \mid c$ », la proposition B : « Si $12 \mid 5c$ et $\mathrm{PGCD}(12\,;\,5) = 1$, alors $12 \mid c$ » et la proposition D : « Si $7 \mid 2c$ et $\mathrm{PGCD}(7\,;\,2) = 1$, alors $7 \mid c$ ».`,
    r`**Étape 1 — Tester la condition $4 \mid 6c$.**
A $c = 1$ : $6c = 6$, $4 \nmid 6$. B $c = 2$ : $6c = 12$ et $4 \mid 12$. C $c = 3$ : $6c = 18$, $4 \nmid 18$. D $c = 4$ : $6c = 24$, $4 \mid 24$.

**Étape 2 — Vérifier que $4 \nmid c$.**
Pour B, $c = 2$ et $4 \nmid 2$ : c'est le contre-exemple cherché. Pour D, $c = 4$ est divisible par $4$, donc ne convient pas. A et C ne vérifient même pas $4 \mid 6c$.

**Étape 3 — Interpréter.**
Ainsi $4 \mid 6c$ n'entraîne pas $4 \mid c$ : l'hypothèse $\mathrm{PGCD}(4\,;\,6) = 1$ du lemme de Gauss est bien indispensable. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $c = 2$ ».`,
    r`**Étape 1 — Simplifier la divisibilité.**
$18 \mid 12c$ signifie qu'il existe un entier $k$ tel que $12c = 18k$. En divisant par $6$ : $2c = 3k$, donc $3 \mid 2c$.

**Étape 2 — Appliquer le lemme de Gauss.**
$\mathrm{PGCD}(3\,;\,2) = 1$ et $3 \mid 2c$ donnent $3 \mid c$. Le plus petit entier naturel non nul $c$ est donc $3$.

**Étape 3 — Vérifier.**
Pour $c = 3$, $12c = 36 = 18 \times 2$, donc $18 \mid 12c$. Pour $c = 1$ et $c = 2$, on obtient $12$ et $24$, qui ne sont pas divisibles par $18$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Reconstituer la démonstration.**
D'après Bézout, $\mathrm{PGCD}(a\,;\,b) = 1$ donne des entiers $u$ et $v$ tels que $au + bv = 1$. En multipliant par $c$ : $c = acu + bcv$.

**Étape 2 — Justifier la divisibilité de $bcv$.**
Le terme $bcv$ est le produit de $bc$ par l'entier $v$. Comme $a \mid bc$ par hypothèse, $a$ divise $bcv$ : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A est fausse : $a \mid b$ n'est pas l'hypothèse. C est fausse : $b \mid c$ n'est pas supposé. D est fausse : $a \mid c$ est justement la conclusion à démontrer, pas la raison intermédiaire.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $a \mid bc$ ».`,
    r`**Étape 1 — Vérifier les hypothèses du lemme.**
Pour déduire $a \mid c$ de $a \mid bc$, le lemme de Gauss exige $\mathrm{PGCD}(a\,;\,b) = 1$. Ici $a = 6$ et $b = 4$.

**Étape 2 — Calculer le PGCD.**
$\mathrm{PGCD}(6\,;\,4) = 2 \neq 1$. C'est donc la condition de coprimalité qui fait défaut : proposition A.

**Étape 3 — Éliminer B, C et D.**
B est fausse : $a$ n'a pas besoin de diviser $b$, seulement d'être premier avec $b$. C est fausse : $a$ peut être composé, par exemple $\mathrm{PGCD}(9\,;\,4) = 1$ permet d'appliquer le lemme. D est fausse : le lemme n'impose aucune parité sur $c$ ; d'ailleurs $c = 3$ donne $6 \mid 12$ sans que $6 \mid 3$.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $\mathrm{PGCD}(6\,;\,4) = 2 \neq 1$ ».`,
    r`**Étape 1 — Vérifier A.**
C'est l'énoncé même du lemme de Gauss : A est vraie.

**Étape 2 — Réfuter B.**
La réciproque est fausse : avec $a = 2$, $b = 2$, $c = 2$, on a $2 \mid 4$ et $2 \mid 2$, pourtant $\mathrm{PGCD}(2\,;\,2) = 2 \neq 1$. B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
C : en échangeant les rôles de $a$ et $b$, le lemme de Gauss s'applique avec $b$ et $a$ premiers entre eux ; de $b \mid ac$ on tire $b \mid c$. C est vraie. D est fausse : avec $a = 4$, $b = 6$, $c = 2$, on a $\mathrm{PGCD}(4\,;\,6) = 2$ et $4 \mid 12$, mais $4 \nmid 2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $a \mid bc$, alors $a \mid c$ » et la proposition C : « Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $b \mid ac$, alors $b \mid c$ ».`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
$\mathrm{PGCD}(12\,;\,5) = 1$ et $12 \mid 5c$ donnent $12 \mid c$ : il existe un entier $k$ tel que $c = 12k$.

**Étape 2 — Utiliser l'encadrement.**
$c$ est positif, donc $k \ge 1$. La condition $5c < 100$ devient $5 \times 12k < 100$, soit $60k < 100$, donc $k < \frac{100}{60} = \frac{5}{3}$. Le seul entier $k \ge 1$ vérifiant cette inégalité est $k = 1$.

**Étape 3 — Conclure.**
On obtient $c = 12$, et $5c = 60 < 100$. Il n'y a donc qu'une seule valeur possible de $c$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Exploiter la première condition.**
$\mathrm{PGCD}(14\,;\,3) = 1$ et $14 \mid 3n$ donnent $14 \mid n$ par le lemme de Gauss. On écrit $n = 14k$ avec $k$ entier naturel non nul.

**Étape 2 — Exploiter la seconde condition.**
$\mathrm{PGCD}(15\,;\,4) = 1$ et $15 \mid 4n$ donnent $15 \mid n$. Ainsi $15 \mid 14k$ et $\mathrm{PGCD}(15\,;\,14) = 1$ : le lemme de Gauss donne $15 \mid k$, soit $k = 15t$.

**Étape 3 — Conclure et vérifier.**
$n = 14 \times 15t = 210t$ avec $t \ge 1$, donc $n \ge 210$. Pour $n = 210$ : $3n = 630 = 14 \times 45$ et $4n = 840 = 15 \times 56$.

> **Conclusion.** La réponse est $\boxed{210}$.`,
    r`**Étape 1 — Justifier l'écriture $n = 21k$.**
On a $\mathrm{PGCD}(21\,;\,10) = 1$ et $21 \mid 10n$. Le lemme de Gauss donne $21 \mid n$, donc il existe un entier $k$ tel que $n = 21k$.

**Étape 2 — Calculer $10n$.**
En remplaçant $n$ par $21k$ : $10n = 10 \times 21k = 210k$.

**Étape 3 — Vérifier.**
$10n = 210k = 21 \times 10k$ est bien divisible par $21$, conformément à l'hypothèse $21 \mid 10n$.

> **Conclusion.** La réponse est $\boxed{210k}$.`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
$\mathrm{PGCD}(8\,;\,3) = 1$ et $8 \mid 3c$ donnent $8 \mid c$. Les valeurs de $c$ comprises entre $1$ et $30$ sont donc $8$, $16$ et $24$. A est vraie.

**Étape 2 — Tester B et C.**
B : $c = 12$ ne convient pas car $3c = 36$ n'est pas divisible par $8$ (et $8 \nmid 12$). B est fausse. C : $c = 24$ convient, car $8 \mid 24$ et $3c = 72 = 8 \times 9$. C est vraie.

**Étape 3 — Vérifier D.**
Tout multiple de $8$ est pair (de la forme $8k = 2 \times 4k$), donc $c$ est nécessairement pair. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $8 \mid c$ », la proposition C : « $c = 24$ est une solution possible » et la proposition D : « $c$ est nécessairement pair ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
$15 = 3 \times 5$ et $8 = 2^3$ n'ont aucun facteur premier commun, donc $\mathrm{PGCD}(15\,;\,8) = 1$. Le lemme de Gauss s'applique à $15 \mid 8c$.

**Étape 2 — Appliquer le lemme de Gauss.**
On obtient $15 \mid c$, c'est-à-dire que $c$ est un multiple de $15$ : c'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est fausse : $c = 15$ vérifie $15 \mid 120$ mais $8 \nmid 15$. B est fausse : $c = 15$ n'est pas un multiple de $120$. D est fausse : $c = 30$ convient aussi, car $8 \times 30 = 240 = 15 \times 16$.

> **Conclusion.** La bonne réponse est la proposition C : « $c$ est un multiple de $15$ ».`,
  ],
  "2nde-arithmetique-p8-s2": [
    r`**Étape 1 — Rappeler le corollaire.**
Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$. La conclusion est donc que $c$ est divisible par le produit $ab$.

**Étape 2 — Identifier la bonne proposition.**
C'est l'égalité de divisibilité $ab \mid c$ qui traduit cette conclusion : proposition D.

**Étape 3 — Éliminer A, B et C.**
A est fausse : avec $a = 2$, $b = 3$, $c = 6$, on a $a + b = 5$ et $5 \nmid 6$. B et C sont fausses : $a \mid b$ ou $b \mid a$ n'ont aucune raison d'être, par exemple $a = 2$ et $b = 3$ sont premiers entre eux sans que l'un divise l'autre.

> **Conclusion.** La bonne réponse est la proposition D : « $ab \mid c$ ».`,
    r`**Étape 1 — Traduire l'énoncé.**
Un entier divisible à la fois par $3$ et par $5$ vérifie $3 \mid n$ et $5 \mid n$. Comme $\mathrm{PGCD}(3\,;\,5) = 1$, le corollaire donne $3 \times 5 \mid n$, soit $15 \mid n$.

**Étape 2 — Chercher le minimum.**
Les entiers naturels non nuls divisibles par $15$ sont $15$, $30$, $45$, ... Le plus petit d'entre eux est $15$.

**Étape 3 — Vérifier.**
$15 = 3 \times 5$ est bien divisible par $3$ et par $5$.

> **Conclusion.** La réponse est $\boxed{15}$.`,
    r`**Étape 1 — Reconnaître le corollaire du lemme de Gauss.**
Si $a$ et $b$ sont premiers entre eux et divisent tous les deux $c$, alors leur produit $ab$ divise $c$.

**Étape 2 — Identifier le produit demandé.**
Le produit des deux entiers $a$ et $b$ s'écrit $ab$. La conclusion est donc $ab \mid c$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 3$, $b = 5$ et $c = 15$ : $3 \mid 15$, $5 \mid 15$, $\mathrm{PGCD}(3\,;\,5) = 1$ et $3 \times 5 = 15 \mid 15$.

> **Conclusion.** La réponse est « ab ».`,
    r`**Étape 1 — Condition d'application.**
Le corollaire exige $\mathrm{PGCD}(a\,;\,b) = 1$. On calcule donc le PGCD de chaque couple proposé.

**Étape 2 — Calculer les PGCD.**
A $(9\,;\,10)$ : $\mathrm{PGCD}(9\,;\,10) = 1$, car aucun diviseur de $9$ autre que $1$ ne divise $10$. B $(4\,;\,6)$ : $\mathrm{PGCD} = 2$. C $(6\,;\,8)$ : $\mathrm{PGCD} = 2$. D $(12\,;\,15)$ : $\mathrm{PGCD} = 3$.

**Étape 3 — Conclure.**
Seul le couple $(9\,;\,10)$ est formé d'entiers premiers entre eux : la proposition A convient. Les autres couples ne permettent pas d'appliquer directement le corollaire.

> **Conclusion.** La bonne réponse est la proposition A : « $(9\,;\,10)$ ».`,
    r`**Étape 1 — Appliquer le corollaire.**
On a $4 \mid n$, $3 \mid n$ et $\mathrm{PGCD}(4\,;\,3) = 1$, car $4$ et $3$ n'ont aucun diviseur commun autre que $1$. Le corollaire donne donc $4 \times 3 \mid n$, soit $12 \mid n$.

**Étape 2 — Chercher le minimum.**
Les entiers naturels non nuls divisibles par $12$ sont $12$, $24$, $36$, ... Le plus petit d'entre eux est $12$.

**Étape 3 — Vérifier.**
$12 = 4 \times 3$ est divisible par $4$ et par $3$. La réponse est bien $12$.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier l'hypothèse.**
$6$ et $5$ sont premiers entre eux : $\mathrm{PGCD}(6\,;\,5) = 1$. On a de plus $6 \mid c$ et $5 \mid c$.

**Étape 2 — Appliquer le corollaire.**
Il donne $6 \times 5 \mid c$, c'est-à-dire $30 \mid c$. C'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est fausse : $c = 30$ n'est pas divisible par $11$. B est fausse : $c = 30$ n'est pas divisible par $20$. D est fausse : $c = 30$ vérifie les hypothèses mais $60 \nmid 30$.

> **Conclusion.** La bonne réponse est la proposition C : « $30 \mid c$ ».`,
    r`**Étape 1 — Traduire le problème.**
Les instants où le premier feu s'allume sont des multiples de $5$ secondes, ceux du second des multiples de $7$ secondes. Ils s'allument ensemble aux instants divisibles à la fois par $5$ et par $7$.

**Étape 2 — Appliquer le corollaire.**
Comme $\mathrm{PGCD}(5\,;\,7) = 1$, le corollaire donne $5 \times 7 \mid t$, soit $35 \mid t$. Le premier instant strictement positif est donc $t = 35$.

**Étape 3 — Vérifier.**
$35 = 5 \times 7$ est divisible par $5$ et par $7$ ; aucun entier strictement positif plus petit n'est divisible par les deux.

> **Conclusion.** La réponse est $\boxed{35}$.`,
    r`**Étape 1 — Vérifier la condition du corollaire.**
Le corollaire exige $\mathrm{PGCD}(a\,;\,b) = 1$. Ici $\mathrm{PGCD}(a\,;\,b) = 2 \neq 1$ : on ne peut pas l'appliquer.

**Étape 2 — Chercher un contre-exemple.**
Prenons $a = 4$, $b = 6$ (de PGCD $2$) et $c = 12$. On a $4 \mid 12$ et $6 \mid 12$, mais $ab = 24$ ne divise pas $12$.

**Étape 3 — Conclure.**
La conclusion $ab \mid c$ est donc fausse en général lorsque $\mathrm{PGCD}(a\,;\,b) = 2$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Situer l'étape dans la démonstration.**
On sait que $a \mid c$, donc $c = ak$ pour un entier $k$. Comme $b \mid c$, on obtient $b \mid ak$.

**Étape 2 — Reconnaître le lemme de Gauss.**
Les entiers $a$ et $b$ sont premiers entre eux. Le lemme de Gauss s'applique à $b \mid ak$ : il donne $b \mid k$. C'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A est faux : $b$ n'est pas supposé premier (par exemple $a = 8$, $b = 9$). C est faux : $a \mid k$ n'est pas connu. D est faux : $ab \mid c$ est la conclusion finale, pas la raison de $b \mid k$.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $\mathrm{PGCD}(a\,;\,b) = 1$, donc le lemme de Gauss s'applique ».`,
    r`**Étape 1 — Vérifier A.**
C'est l'énoncé du corollaire : A est vraie.

**Étape 2 — Réfuter B et C.**
B est fausse : avec $a = 2$, $b = 2$ et $c = 2$, on a $2 \mid 2$ et $2 \mid 2$, mais $ab = 4$ ne divise pas $2$. C est fausse : avec $a = 4$, $b = 6$, $c = 12$, on a $4 \mid 12$, $6 \mid 12$ et $\mathrm{PGCD}(4\,;\,6) = 2$, mais $24 \nmid 12$.

**Étape 3 — Vérifier D.**
Si $ab \mid c$, alors $c = abk$. Comme $a \mid ab$ et $b \mid ab$, on a $a \mid c$ et $b \mid c$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$ » et la proposition D : « Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $ab \mid c$, alors $a \mid c$ et $b \mid c$ ».`,
    r`**Étape 1 — Tester A et B.**
A $c = 8$ : $4 \mid 8$ mais $6 \nmid 8$. B $c = 12$ : $4 \mid 12$ et $6 \mid 12$ ; de plus $24 \nmid 12$. B convient.

**Étape 2 — Tester C et D.**
C $c = 24$ : $4 \mid 24$ et $6 \mid 24$, mais $24 \mid 24$, donc la seconde condition échoue. D $c = 18$ : $6 \mid 18$, mais $4 \nmid 18$.

**Étape 3 — Interpréter.**
Il manque l'hypothèse $\mathrm{PGCD}(4\,;\,6) = 1$ (ici le PGCD vaut $2$). Seule la proposition B fournit un contre-exemple.

> **Conclusion.** La bonne réponse est la proposition B : « $c = 12$ ».`,
    r`**Étape 1 — Appliquer le corollaire.**
$\mathrm{PGCD}(9\,;\,4) = 1$. Comme $9 \mid n$ et $4 \mid n$, le corollaire donne $9 \times 4 \mid n$, soit $36 \mid n$. Ainsi $n = 36k$ avec $k$ entier.

**Étape 2 — Chercher le plus petit au-delà de $100$.**
On veut $36k > 100$, soit $k > \frac{100}{36}$. Le plus petit entier $k$ convenable est $k = 3$, d'où $n = 36 \times 3 = 108$.

**Étape 3 — Vérifier.**
$108 = 9 \times 12 = 4 \times 27$ et $36 \times 2 = 72 \le 100 < 108$. La valeur $108$ convient.

> **Conclusion.** La réponse est $\boxed{108}$.`,
    r`**Étape 1 — Écrire la première divisibilité.**
Comme $a \mid c$, il existe un entier $k$ tel que $c = ak$. La seconde hypothèse $b \mid c$ devient $b \mid ak$.

**Étape 2 — Appliquer le lemme de Gauss.**
On sait que $\mathrm{PGCD}(a\,;\,b) = 1$. Le lemme de Gauss, appliqué à $b \mid ak$, donne $b \mid k$. C'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est faux : $a \mid k$ n'est pas ce que donne le lemme. B est faux : Bézout sert à démontrer le lemme de Gauss, pas directement ici. D est faux : $a$ et $b$ divisant $c$ n'entraîne pas $c = ab$, seulement $ab \mid c$ à la fin.

> **Conclusion.** La bonne réponse est la proposition C : « On écrit $c = ak$, puis $b \mid k$ par le lemme de Gauss ».`,
    r`**Étape 1 — Vérifier A et B.**
A est le corollaire lui-même : vraie. B : si $ab \mid c$, comme $a \mid ab$ et $b \mid ab$, la transitivité de la divisibilité donne $a \mid c$ et $b \mid c$. B est vraie.

**Étape 2 — Réfuter C.**
Avec $a = 3$, $b = 5$, $c = 15$ : $\mathrm{PGCD}(3\,;\,5) = 1$, $3 \mid 15$ et $5 \mid 15$, mais $a + b = 8$ ne divise pas $15$. C est fausse.

**Étape 3 — Réfuter D.**
$4 \mid 12$ et $6 \mid 12$ sont vrais, mais $24 \nmid 12$ : l'implication est fausse, car $\mathrm{PGCD}(4\,;\,6) = 2 \neq 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$ » et la proposition B : « Si $\mathrm{PGCD}(a\,;\,b) = 1$ et $ab \mid c$, alors $a \mid c$ et $b \mid c$ ».`,
    r`**Étape 1 — Vérifier les hypothèses du corollaire.**
Pour conclure $ab \mid c$ à partir de $a \mid c$ et $b \mid c$, il faut $\mathrm{PGCD}(a\,;\,b) = 1$. Ici $a = 6$ et $b = 10$ ont pour PGCD $2 \neq 1$.

**Étape 2 — Chercher un contre-exemple.**
Avec $c = 30$ : $6 \mid 30$ et $10 \mid 30$, pourtant $60 \nmid 30$. La conclusion « $60 \mid c$ » est donc fausse.

**Étape 3 — Expliquer.**
Le corollaire ne s'applique pas ; on peut seulement affirmer que $6$ et $10$ divisent $c$, pas que leur produit $60$ divise $c$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer le corollaire.**
On a $12 \mid n$, $5 \mid n$ et $\mathrm{PGCD}(12\,;\,5) = 1$. Le corollaire donne $12 \times 5 \mid n$, soit $60 \mid n$. Ainsi $n = 60k$ avec $k$ entier naturel non nul.

**Étape 2 — Chercher le plus petit au-delà de $100$.**
On veut $60k > 100$, donc $k > \frac{100}{60} = \frac{5}{3}$. Le plus petit entier convenable est $k = 2$, d'où $n = 60 \times 2 = 120$.

**Étape 3 — Vérifier.**
$120 = 12 \times 10 = 5 \times 24$ et $60 \le 100 < 120$ : la valeur $120$ convient.

> **Conclusion.** La réponse est $\boxed{120}$.`,
    r`**Étape 1 — Appliquer le corollaire.**
On a $4 \mid n$, $9 \mid n$ et $\mathrm{PGCD}(4\,;\,9) = 1$. Le corollaire donne $4 \times 9 \mid n$, soit $36 \mid n$. Ainsi $n = 36k$.

**Étape 2 — Utiliser l'encadrement.**
On cherche $k$ tel que $120 < 36k < 150$. Or $36 \times 3 = 108 \le 120$, $36 \times 4 = 144$ et $36 \times 5 = 180 \ge 150$. Seul $k = 4$ convient.

**Étape 3 — Vérifier.**
$n = 144$ : $144 = 4 \times 36 = 9 \times 16$ et $120 < 144 < 150$.

> **Conclusion.** La réponse est $\boxed{144}$.`,
    r`**Étape 1 — Justifier l'écriture $n = 210k$.**
On a $14 \mid n$, $15 \mid n$ et $\mathrm{PGCD}(14\,;\,15) = 1$. Le corollaire donne $14 \times 15 \mid n$, soit $210 \mid n$ : il existe un entier $k$ tel que $n = 210k$.

**Étape 2 — Élever au carré.**
$n^2 = (210k)^2 = 210^2 \times k^2 = 44100k^2$.

**Étape 3 — Vérifier.**
Pour $k = 1$, $n = 210$ et $n^2 = 44100$ ; or $210^2 = 210 \times 210 = 44100$. La formule est cohérente.

> **Conclusion.** La réponse est $\boxed{44100k^2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A reformule le corollaire : $ab \mid c$ signifie que $c$ est un multiple de $ab$. A est vraie. B : $4$ et $9$ sont premiers entre eux ($\mathrm{PGCD}(4\,;\,9) = 1$), donc le corollaire donne $4 \times 9 = 36 \mid c$. B est vraie.

**Étape 2 — Réfuter C.**
$ab \mid c$ n'impose pas $c = ab$ : avec $a = 2$, $b = 3$ et $c = 12$, on a $\mathrm{PGCD}(2\,;\,3) = 1$, $2 \mid 12$, $3 \mid 12$, mais $c = 12 \neq 6 = ab$. C est fausse.

**Étape 3 — Réfuter D.**
$\mathrm{PGCD}(6\,;\,10) = 2 \neq 1$ : le corollaire ne s'applique pas. Avec $c = 30$, on a $6 \mid 30$ et $10 \mid 30$, mais $60 \nmid 30$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a\,;\,b) = 1$, $a \mid c$ et $b \mid c$, alors $c$ est un multiple de $ab$ » et la proposition B : « Pour $a = 4$ et $b = 9$, si $4 \mid c$ et $9 \mid c$, alors $36 \mid c$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
$8$ et $9$ sont premiers entre eux : $\mathrm{PGCD}(8\,;\,9) = 1$. On a $8 \mid c$ et $9 \mid c$, donc le corollaire s'applique.

**Étape 2 — Appliquer le corollaire.**
Il donne $8 \times 9 \mid c$, c'est-à-dire $72 \mid c$ : c'est la proposition A.

**Étape 3 — Éliminer B, C et D.**
B est fausse : $c = 72$ n'est pas divisible par $17$. C est fausse : $c = 144$ convient aussi ($8 \mid 144$ et $9 \mid 144$). D est fausse : $c = 72$ n'est pas divisible par $144$.

> **Conclusion.** La bonne réponse est la proposition A : « $72 \mid c$ ».`,
  ],
  "2nde-arithmetique-p8-s3": [
    r`**Étape 1 — Rappeler le critère d'existence.**
Soient $a$ et $b$ deux entiers non nuls et $d = \mathrm{PGCD}(a\,;\,b)$. L'équation $ax + by = c$ possède des solutions entières si et seulement si $d \mid c$.

**Étape 2 — Identifier la bonne proposition.**
La condition porte sur le PGCD $d$ qui divise $c$, c'est-à-dire $d \mid c$ : proposition B.

**Étape 3 — Éliminer A, C et D.**
A et D ne sont pas nécessaires : avec $a = 4$, $b = 6$, $c = 2$, on a $d = 2 \mid 2$ et des solutions (par exemple $x = -1$, $y = 1$), pourtant $4 \nmid 2$ et $6 \nmid 2$. C est fausse : avec $a = 4$, $b = 6$, $c = 6$, on a $2 \mid 6$ et des solutions, alors que $6 \nmid 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $d \mid c$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Dans l'équation $10x + 14y = 18$, on a $a = 10$ et $b = 14$. On cherche $d = \mathrm{PGCD}(10\,;\,14)$.

**Étape 2 — Calculer le PGCD.**
Les diviseurs de $10$ sont $1$, $2$, $5$, $10$ ; ceux de $14$ sont $1$, $2$, $7$, $14$. Le plus grand diviseur commun est $2$.

**Étape 3 — Vérifier l'existence.**
Comme $2 \mid 18$, l'équation admet bien des solutions entières. On peut simplifier par $2$ : $5x + 7y = 9$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le PGCD.**
Pour $a = 4$ et $b = 6$, les diviseurs communs sont $1$ et $2$, donc $d = \mathrm{PGCD}(4\,;\,6) = 2$.

**Étape 2 — Appliquer le critère.**
$d = 2$ divise $c = 10$ (car $10 = 2 \times 5$) : l'équation $4x + 6y = 10$ admet donc des solutions entières.

**Étape 3 — Vérifier avec une solution.**
En simplifiant par $2$ : $2x + 3y = 5$. Le couple $(1\,;\,1)$ convient car $4 \times 1 + 6 \times 1 = 10$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Tester A.**
$4x + 6y = 7$ : $\mathrm{PGCD}(4\,;\,6) = 2$, et $2$ ne divise pas $7$. Aucune solution entière : proposition A.

**Étape 2 — Vérifier B et C.**
B $3x + 5y = 7$ : $\mathrm{PGCD}(3\,;\,5) = 1$ divise $7$ ; solution $(-1\,;\,2)$ car $-3 + 10 = 7$. C $2x + 3y = 5$ : $\mathrm{PGCD}(2\,;\,3) = 1$ divise $5$ ; solution $(1\,;\,1)$ car $2 + 3 = 5$.

**Étape 3 — Vérifier D.**
D $5x + 7y = 12$ : $\mathrm{PGCD}(5\,;\,7) = 1$ divise $12$ ; solution $(1\,;\,1)$ car $5 + 7 = 12$. Seule A n'a pas de solution.

> **Conclusion.** La bonne réponse est la proposition A : « $4x + 6y = 7$ ».`,
    r`**Étape 1 — Déterminer le PGCD.**
L'équation $6x + 9y = c$ admet des solutions entières si et seulement si $d = \mathrm{PGCD}(6\,;\,9)$ divise $c$. Or $d = 3$.

**Étape 2 — Chercher le plus petit $c$ positif.**
Les entiers naturels non nuls divisibles par $3$ sont $3$, $6$, $9$, ... Le plus petit est $c = 3$.

**Étape 3 — Vérifier.**
Pour $c = 3$, l'équation devient $2x + 3y = 1$ après division par $3$. Le couple $(-1\,;\,1)$ convient : $6 \times (-1) + 9 \times 1 = 3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Diviser les deux membres par $7$.**
$14x + 21y = 35$ : en divisant chaque terme par $7$, on obtient $\frac{14}{7}x + \frac{21}{7}y = \frac{35}{7}$, soit $2x + 3y = 5$.

**Étape 2 — Identifier la proposition.**
L'équation simplifiée est $2x + 3y = 5$, ce qui correspond à la proposition D.

**Étape 3 — Éliminer A, B et C.**
A ne divise que le premier coefficient ($7x$). B omet la division du second membre ($35$ reste $7$ au lieu de $5$). C omet la division des coefficients par $7$. De plus, $2x + 3y = 5$ admet bien la solution $(1\,;\,1)$, donc il y a des solutions.

> **Conclusion.** La bonne réponse est la proposition D : « $2x + 3y = 5$ ».`,
    r`**Étape 1 — Calculer le produit connu.**
On cherche une solution de l'équation $5x + 3y = 1$ dont l'abscisse est $x = 2$. En calculant $5 \times 2 = 10$, l'égalité $5 \times 2 + 3y = 1$ devient $10 + 3y = 1$.

**Étape 2 — Isoler $y$.**
On retranche $10$ aux deux membres : $3y = 1 - 10 = -9$, puis on divise par $3$ : $y = -3$.

**Étape 3 — Vérifier.**
$5 \times 2 + 3 \times (-3) = 10 - 9 = 1$. Le couple $(2\,;\,-3)$ est donc bien une solution particulière de $5x + 3y = 1$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le PGCD.**
On a $a = 9 = 3^2$ et $b = 15 = 3 \times 5$. Le plus grand diviseur commun est $d = 3$.

**Étape 2 — Appliquer le critère.**
L'équation $9x + 15y = 22$ a des solutions entières si et seulement si $3 \mid 22$. Or $22 = 3 \times 7 + 1$, donc $3$ ne divise pas $22$.

**Étape 3 — Conclure.**
Le critère n'est pas rempli : l'équation n'admet aucune solution entière.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler le critère.**
Une équation $ax + by = c$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a\,;\,b)$ divise $c$.

**Étape 2 — Calculer le PGCD.**
$\mathrm{PGCD}(6\,;\,10) = 2$. Or $7$ est impair, donc $2$ ne divise pas $7$ : la condition n'est pas vérifiée. C'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est fausse : la taille des coefficients n'interdit rien (par exemple $10x + 14y = 4$ a des solutions). B est fausse : c'est la divisibilité par le PGCD qui compte, pas la parité de $c$. D est fausse : le second membre d'une équation diophantienne n'a pas à être nul.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $\mathrm{PGCD}(6\,;\,10) = 2$ ne divise pas $7$ ».`,
    r`**Étape 1 — Tester A.**
$3x + 6y = 9$ : $\mathrm{PGCD}(3\,;\,6) = 3$ et $3 \mid 9$, donc des solutions existent (par exemple $x = 1$, $y = 1$). A convient.

**Étape 2 — Tester B et C.**
B : $\mathrm{PGCD}(4\,;\,10) = 2$ et $2 \nmid 7$, donc pas de solution. C : $\mathrm{PGCD}(8\,;\,12) = 4$ et $4 \mid 20$, donc des solutions existent (par exemple $x = 1$, $y = 1$). C convient.

**Étape 3 — Tester D.**
D : $\mathrm{PGCD}(15\,;\,25) = 5$ et $5 \nmid 12$, donc pas de solution.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x + 6y = 9$ » et la proposition C : « $8x + 12y = 20$ ».`,
    r`**Étape 1 — Tester la proposition A.**
$7 \times (-1) + 5 \times 2 = -7 + 10 = 3$ : le couple $(-1\,;\,2)$ vérifie l'équation. C'est la proposition A.

**Étape 2 — Tester B et C.**
B $(1\,;\,-1)$ : $7 \times 1 + 5 \times (-1) = 7 - 5 = 2 \neq 3$. C $(2\,;\,-2)$ : $7 \times 2 + 5 \times (-2) = 14 - 10 = 4 \neq 3$.

**Étape 3 — Tester D et vérifier l'existence.**
D $(0\,;\,1)$ : $7 \times 0 + 5 \times 1 = 5 \neq 3$. On vérifie aussi que l'équation est soluble : $\mathrm{PGCD}(7\,;\,5) = 1$ divise $3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(-1\,;\,2)$ ».`,
    r`**Étape 1 — Multiplier l'identité par $3$.**
On a $13 \times 2 + 5 \times (-5) = 1$. En multipliant les deux membres par $3$ : $13 \times (2 \times 3) + 5 \times (-5 \times 3) = 3$, soit $13 \times 6 + 5 \times (-15) = 3$.

**Étape 2 — Lire la valeur de $x$.**
Le coefficient multipliant $13$ est $x = 6$, et celui multipliant $5$ est $y = -15$. Le couple $(6\,;\,-15)$ est donc une solution de $13x + 5y = 3$.

**Étape 3 — Vérifier.**
$13 \times 6 + 5 \times (-15) = 78 - 75 = 3$. La valeur de $x$ est bien $6$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Calculer le PGCD et appliquer le critère.**
$\mathrm{PGCD}(12\,;\,18) = 6$. Comme $6 \mid 6$, l'équation $12x + 18y = 6$ admet des solutions entières. A et D sont donc fausses.

**Étape 2 — Tester les couples proposés.**
B $(-1\,;\,1)$ : $12 \times (-1) + 18 \times 1 = -12 + 18 = 6$, donc ce couple est solution. C $(1\,;\,-1)$ : $12 - 18 = -6 \neq 6$, donc ce couple n'est pas solution.

**Étape 3 — Conclure.**
Seule la proposition B est vraie : l'équation admet bien des solutions, et $(-1\,;\,1)$ en est une.

> **Conclusion.** La bonne réponse est la proposition B : « L'équation admet des solutions, par exemple $(-1\,;\,1)$ ».`,
    r`**Étape 1 — Calculer le produit connu.**
On cherche une solution de l'équation diophantienne $4x + 9y = 1$ avec $x = -2$. On calcule $4 \times (-2) = -8$, donc l'égalité $4 \times (-2) + 9y = 1$ devient $-8 + 9y = 1$.

**Étape 2 — Isoler $y$.**
On ajoute $8$ aux deux membres : $9y = 1 + 8 = 9$, puis on divise par $9$ : $y = 1$.

**Étape 3 — Vérifier.**
$4 \times (-2) + 9 \times 1 = -8 + 9 = 1$. Le couple $(-2\,;\,1)$ est donc une solution de $4x + 9y = 1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est le critère d'existence : l'équation $ax + by = c$ a des solutions entières si et seulement si $d \mid c$. A est vraie. C : si $ax + by = c$, alors $d$ divise $ax$ et $by$, donc $d$ divise $c$. C est vraie.

**Étape 2 — Vérifier B.**
D'après Bézout, il existe $u_0$ et $v_0$ tels que $au_0 + bv_0 = d$. En multipliant par $\frac{c}{d}$ (entier puisque $d \mid c$), on obtient $a\left(u_0\frac{c}{d}\right) + b\left(v_0\frac{c}{d}\right) = c$. B est vraie.

**Étape 3 — Réfuter D.**
D est fausse : par exemple $4x + 6y = 7$ n'a aucune solution entière.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $ax + by = c$ a des solutions entières si et seulement si $d \mid c$ », la proposition B : « Si $d \mid c$, on obtient une solution en multipliant une identité de Bézout par $\frac{c}{d}$ » et la proposition C : « Si $(x\,;\,y)$ est une solution de $ax + by = c$, alors $d$ divise $c$ ».`,
    r`**Étape 1 — Caractériser les $c$ acceptables.**
Pour l'équation $6x + 10y = c$, on a $\mathrm{PGCD}(6\,;\,10) = 2$. Des solutions entières existent si et seulement si $2 \mid c$, c'est-à-dire si $c$ est pair.

**Étape 2 — Compter les entiers pairs de $1$ à $20$.**
Les entiers pairs compris entre $1$ et $20$ sont $2$, $4$, $6$, ..., $20$. Il y en a $\frac{20}{2} = 10$.

**Étape 3 — Vérifier.**
Par exemple $c = 2$ donne $3x + 5y = 1$, qui a pour solution $(-3\,;\,2)$ : $3 \times (-3) + 5 \times 2 = 1$. Les $c$ impairs sont exclus car $2$ ne divise pas un impair.

> **Conclusion.** La réponse est $\boxed{10}$.`,
    r`**Étape 1 — Calculer le PGCD.**
$a = 21 = 3 \times 7$ et $b = 14 = 2 \times 7$, donc $\mathrm{PGCD}(21\,;\,14) = 7$.

**Étape 2 — Appliquer le critère.**
L'équation $21x + 14y = 8$ aurait des solutions entières si et seulement si $7 \mid 8$. Or $8 = 7 \times 1 + 1$, donc $7$ ne divise pas $8$. L'équation n'a aucune solution entière : proposition A.

**Étape 3 — Éliminer B, C et D.**
B est faux : la parité de $8$ n'intervient pas. C est faux : le fait que $21$ et $14$ soient multiples de $7$ ne rend pas $8$ divisible par $7$. D est faux puisqu'il n'y a aucune solution.

> **Conclusion.** La bonne réponse est la proposition A : « Elle n'a pas de solution entière car $8$ n'est pas divisible par $7$ ».`,
    r`**Étape 1 — Diviser par le PGCD.**
$\mathrm{PGCD}(20\,;\,12) = 4$. En divisant les deux membres de $20x + 12y = 16$ par $4$, on obtient $\frac{20}{4}x + \frac{12}{4}y = \frac{16}{4}$, soit $5x + 3y = 4$.

**Étape 2 — Identifier $k$.**
L'équation obtenue est $5x + 3y = k$ avec $k = 4$.

**Étape 3 — Vérifier.**
Pour $k = 4$, l'équation $5x + 3y = 4$ admet la solution $(2\,;\,-2)$ : $10 - 6 = 4$. En remontant, $20 \times 2 + 12 \times (-2) = 40 - 24 = 16$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le PGCD.**
Pour l'équation $12x + 18y = c$, on a $\mathrm{PGCD}(12\,;\,18) = 6$. Des solutions entières existent si et seulement si $6 \mid c$.

**Étape 2 — Tester A et B.**
A $c = 8$ : $6 \nmid 8$, donc pas de solution. B $c = 12$ : $6 \mid 12$ (car $12 = 6 \times 2$), donc des solutions existent. B convient.

**Étape 3 — Tester C et D.**
C $c = 21$ : $6 \nmid 21$ (reste $3$), donc pas de solution. D $c = 30$ : $6 \mid 30$ (car $30 = 6 \times 5$), donc des solutions existent. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $c = 12$ » et la proposition D : « $c = 30$ ».`,
    r`**Étape 1 — Caractériser les $c$ acceptables.**
Pour $8x + 12y = c$, on a $\mathrm{PGCD}(8\,;\,12) = 4$. L'équation admet des solutions entières si et seulement si $4 \mid c$.

**Étape 2 — Lister les multiples de $4$ dans l'intervalle.**
Parmi les entiers de $-5$ à $5$, les multiples de $4$ sont $-4$, $0$ et $4$. Il y en a donc $3$.

**Étape 3 — Vérifier.**
Pour $c = -4$ : $2x + 3y = -1$ a pour solution $x = 1$, $y = -1$ ($2 - 3 = -1$). Pour $c = 0$, $(0\,;\,0)$ convient. Pour $c = 4$ : $2x + 3y = 1$ a pour solution $x = -1$, $y = 1$. Les autres entiers ne sont pas divisibles par $4$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
  ],
  "2nde-arithmetique-p8-s4": [
    r`**Étape 1 — Identifier les pas de variation.**
Pour $5x + 7y = 1$, on a $d = \mathrm{PGCD}(5\,;\,7) = 1$. Dans la structure des solutions, $x$ varie de $\frac{b}{d} = 7$ et $y$ varie de $-\frac{a}{d} = -5$.

**Étape 2 — Écrire la famille.** 
À partir de la solution particulière $(3\,;\,-2)$, on obtient $x = 3 + 7t$ et $y = -2 - 5t$, avec $t \in \mathbb{Z}$ : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A échange les pas $5$ et $7$. C garde le bon pas pour $x$ mais un mauvais signe pour $y$ : pour $t = 1$, $5 \times 10 + 7 \times 3 = 71 \neq 1$. D ne convient pas non plus : elle omet le fait que $x$ doit augmenter quand $y$ diminue.

> **Conclusion.** La bonne réponse est la proposition B : « $x = 3 + 7t$, $y = -2 - 5t$ ».`,
    r`**Étape 1 — Remplacer $t$ par $2$.**
La famille est $x = -1 + 4t$ et $y = 1 - 3t$. On remplace $t$ par $2$ dans chacune des deux expressions : $x = -1 + 4 \times 2$ et $y = 1 - 3 \times 2$.

**Étape 2 — Calculer.**
$x = -1 + 8 = 7$ et $y = 1 - 6 = -5$. Le couple solution correspondant est donc $(7\,;\,-5)$.

**Étape 3 — Vérifier.**
$3 \times 7 + 4 \times (-5) = 21 - 20 = 1$. Le couple $(7\,;\,-5)$ est bien solution et son abscisse vaut $7$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Situer $t$ dans la structure des solutions.**
Les solutions de $ax + by = c$ s'écrivent $x = x_0 + \frac{b}{d}t$ et $y = y_0 - \frac{a}{d}t$, où $t$ est un entier relatif.

**Étape 2 — Identifier l'ensemble.**
Le paramètre $t$ décrit donc l'ensemble $\mathbb{Z}$ des entiers relatifs.

**Étape 3 — Vérifier sur un exemple.**
Avec $5x + 7y = 1$ et $(3\,;\,-2)$, $t = 1$ donne $(10\,;\,-7)$ et $5 \times 10 + 7 \times (-7) = 1$ ; $t = -1$ donne $(-4\,;\,3)$ et $-20 + 21 = 1$. Les valeurs de $t$ sont bien entières.

> **Conclusion.** La réponse est « Z ».`,
    r`**Étape 1 — Remplacer $t$ par $3$.**
Pour $x = 1 + 5t$ et $y = 1 - 2t$, on obtient $x = 1 + 5 \times 3 = 16$ et $y = 1 - 2 \times 3 = -5$.

**Étape 2 — Reconnaître la proposition.**
Le couple obtenu est $(16\,;\,-5)$, ce qui correspond à la proposition A.

**Étape 3 — Vérifier et éliminer les autres.**
$2 \times 16 + 5 \times (-5) = 32 - 25 = 7$ : le couple est bien solution. B garde $x = 16$ mais change le signe de $y$ : $2 \times 16 + 5 \times 7 = 67 \neq 7$. C et D ne vérifient pas l'équation : $2 \times 11 + 5 \times (-5) = -3$ et $2 \times 7 + 5 \times (-4) = -6$.

> **Conclusion.** La bonne réponse est la proposition A : « $(16\,;\,-5)$ ».`,
    r`**Étape 1 — Remplacer $t$ par $-1$.**
La famille est $x = 1 + 2t$ et $y = -1 - 5t$. On remplace $t$ par $-1$ dans chacune des deux expressions : $x = 1 + 2 \times (-1)$ et $y = -1 - 5 \times (-1)$.

**Étape 2 — Calculer.**
$x = 1 - 2 = -1$ et $y = -1 + 5 = 4$. Le couple solution obtenu est donc $(-1\,;\,4)$.

**Étape 3 — Vérifier.**
$5 \times (-1) + 2 \times 4 = -5 + 8 = 3$. Le couple $(-1\,;\,4)$ est solution et son abscisse vaut $-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le PGCD.**
Pour $4x + 6y = 10$, on a $d = \mathrm{PGCD}(4\,;\,6) = 2$. Les variations sont donc $\frac{b}{d} = \frac{6}{2} = 3$ pour $x$ et $-\frac{a}{d} = -\frac{4}{2} = -2$ pour $y$.

**Étape 2 — Écrire la famille.**
Avec la solution particulière $(1\,;\,1)$, on obtient $x = 1 + 3t$ et $y = 1 - 2t$, avec $t \in \mathbb{Z}$ : proposition C.

**Étape 3 — Éliminer A, B et D.**
A utilise les coefficients $6$ et $4$ sans diviser par $d = 2$. B échange les rôles de $a$ et $b$. D garde le bon pas pour $x$ mais un signe incorrect pour $y$ : pour $t = 1$, $4 \times 4 + 6 \times 3 = 34 \neq 10$.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 1 + 3t$, $y = 1 - 2t$ ».`,
    r`**Étape 1 — Remplacer $t$ par $3$.**
On a $x = -1 + 5t$ et $y = 1 - 2t$. En remplaçant $t$ par $3$ : $x = -1 + 5 \times 3$ et $y = 1 - 2 \times 3$.

**Étape 2 — Calculer.**
$x = -1 + 15 = 14$ et $y = 1 - 6 = -5$. Le couple solution obtenu est $(14\,;\,-5)$.

**Étape 3 — Vérifier.**
$6 \times 14 + 15 \times (-5) = 84 - 75 = 9$. Le couple $(14\,;\,-5)$ est bien solution et son abscisse vaut $14$.

> **Conclusion.** La réponse est $\boxed{14}$.`,
    r`**Étape 1 — Relire la structure des solutions.**
Pour $ax + by = c$, avec $d = \mathrm{PGCD}(a\,;\,b)$, on écrit $x = x_0 + \frac{b}{d}t$ et $y = y_0 - \frac{a}{d}t$.

**Étape 2 — Identifier le pas de $x$.**
Quand $t$ augmente de $1$, le terme $\frac{b}{d}t$ augmente de $\frac{b}{d}$. Le pas d'avancement en $x$ est donc $\frac{b}{d}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $4x + 6y = 10$, $d = 2$, donc le pas en $x$ vaut $\frac{6}{2} = 3$. En passant de $t = 0$ à $t = 1$, $x$ passe de $1$ à $4$, soit une augmentation de $3$.

> **Conclusion.** La réponse est « b/d ».`,
    r`**Étape 1 — Augmenter $t$ de $1$.**
On remplace $t$ par $t + 1$ dans $x = x_0 + \frac{b}{d}t$ et $y = y_0 - \frac{a}{d}t$.

**Étape 2 — Calculer la variation.**
$x$ devient $x_0 + \frac{b}{d}t + \frac{b}{d}$ : il augmente de $\frac{b}{d}$. $y$ devient $y_0 - \frac{a}{d}t - \frac{a}{d}$ : il diminue de $\frac{a}{d}$. C'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A échange les pas $\frac{a}{d}$ et $\frac{b}{d}$. C inverse les deux sens de variation. D fait augmenter $y$ alors que le signe est un moins dans la formule. Avec $4x + 6y = 10$, $d = 2$ et $(1\,;\,1)$ pour $t = 0$ : pour $t = 1$, on obtient $(4\,;\,-1)$, donc $x$ augmente de $3$ et $y$ diminue de $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $x$ augmente de $\frac{b}{d}$ et $y$ diminue de $\frac{a}{d}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans $ax + by = c$, en remplaçant $x$ par $x_0 + \frac{b}{d}t$ et $y$ par $y_0 - \frac{a}{d}t$, on obtient $ax_0 + by_0 + \frac{ab}{d}t - \frac{ab}{d}t = c$. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B est le contenu même de la structure des solutions : toutes les solutions sont obtenues avec un entier $t$. B est vraie. C est fausse : $t$ doit être un entier relatif pour que $x$ et $y$ restent entiers.

**Étape 3 — Réfuter D.**
Quand $t$ augmente de $1$, $x$ augmente de $\frac{b}{d}$ et non de $\frac{b}{a}$. Par exemple pour $4x + 5y = 9$, $d = 1$ et le pas en $x$ est $5$, pas $\frac{5}{4}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $t \in \mathbb{Z}$, le couple $\left(x_0 + \frac{b}{d}t\,;\,y_0 - \frac{a}{d}t\right)$ est solution » et la proposition B : « Toutes les solutions s'obtiennent avec un même entier $t$ dans cette formule ».`,
    r`**Étape 1 — Tester les couples proposés.**
Pour $8x + 12y = 20$ : A $(10\,;\,1)$ donne $80 + 12 = 92$ ; B $(4\,;\,1)$ donne $32 + 12 = 44$ ; C $(-2\,;\,1)$ donne $-16 + 12 = -4$ ; D $(7\,;\,-3)$ donne $56 - 36 = 20$.

**Étape 2 — Interpréter avec la structure.**
On a $\mathrm{PGCD}(8\,;\,12) = 4$ et $(1\,;\,1)$ est une solution particulière. Les solutions sont $x = 1 + 3t$ et $y = 1 - 2t$. Pour $t = 2$, on obtient $(7\,;\,-3)$, ce qui correspond à D.

**Étape 3 — Conclure.**
Seul le couple D vérifie l'équation : la proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $(7\,;\,-3)$ ».`,
    r`**Étape 1 — Écrire l'inégalité.**
Les solutions sont $x = 1 + 3t$ avec $t \in \mathbb{Z}$. On veut $x \ge 20$, soit $1 + 3t \ge 20$.

**Étape 2 — Résoudre l'inéquation.**
On obtient $3t \ge 19$, donc $t \ge \frac{19}{3} \approx 6{,}33$. Le plus petit entier vérifiant cette condition est $t = 7$.

**Étape 3 — Vérifier.**
Pour $t = 7$, $x = 1 + 21 = 22 \ge 20$ et $y = 1 - 14 = -13$. Alors $10 \times 22 + 15 \times (-13) = 220 - 195 = 25$. Pour $t = 6$, $x = 19 < 20$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Remplacer $t$ par $3$.**
Pour $x = -1 + 4t$ et $y = 2 - 3t$, on obtient $x = -1 + 4 \times 3 = 11$ et $y = 2 - 3 \times 3 = -7$.

**Étape 2 — Reconnaître la proposition.**
Le couple obtenu est $(11\,;\,-7)$, ce qui correspond à la proposition A.

**Étape 3 — Vérifier et éliminer B, C et D.**
$9 \times 11 + 12 \times (-7) = 99 - 84 = 15$. B $(-13\,;\,-7)$ donne $-117 - 84 = -201$ ; C $(11\,;\,11)$ donne $99 + 132 = 231$ ; D $(8\,;\,-7)$ donne $72 - 84 = -12$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(11\,;\,-7)$ ».`,
    r`**Étape 1 — Calculer les valeurs de $t$.**
Les solutions sont $x = 1 + 3t$ et $y = 1 - 2t$. Pour A : $t = 1$ donne $(4\,;\,-1)$. Pour B : $t = -1$ donne $(-2\,;\,3)$.

**Étape 2 — Vérifier C et D.**
Pour C : $t = 2$ donne $(7\,;\,-3)$. Pour D, il faudrait $1 + 3t = 10$, soit $t = 3$, mais alors $y = 1 - 6 = -5 \neq -3$. D n'est pas solution.

**Étape 3 — Vérifier dans l'équation.**
$12 \times 4 + 18 \times (-1) = 30$ ; $12 \times (-2) + 18 \times 3 = 30$ ; $12 \times 7 + 18 \times (-3) = 30$. Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(4\,;\,-1)$ est une solution », la proposition B : « $(-2\,;\,3)$ est une solution » et la proposition C : « $(7\,;\,-3)$ est une solution ».`,
    r`**Étape 1 — Calculer le PGCD et les pas.**
Pour $7x + 5y = 4$, $d = \mathrm{PGCD}(7\,;\,5) = 1$. Les pas sont $\frac{b}{d} = 5$ pour $x$ et $-\frac{a}{d} = -7$ pour $y$.

**Étape 2 — Écrire la famille.**
Les solutions sont donc $x = x_0 + 5t$ et $y = y_0 - 7t$, avec $t \in \mathbb{Z}$ : proposition C.

**Étape 3 — Éliminer A, B et D.**
A échange les rôles de $a$ et $b$ : les pas seraient $7$ et $-5$. B garde le bon pas pour $x$ mais un signe incorrect pour $y$. D utilise deux signes positifs, ce qui ne convient pas. Seule C respecte la structure $x = x_0 + \frac{b}{d}t$, $y = y_0 - \frac{a}{d}t$.

> **Conclusion.** La bonne réponse est la proposition C : « $x = x_0 + 5t$, $y = y_0 - 7t$ ».`,
    r`**Étape 1 — Écrire les solutions.**
On a $x = -2 + 3t$ et $y = 3 - 2t$, avec $t \in \mathbb{Z}$. On cherche le plus petit $x$ strictement positif.

**Étape 2 — Résoudre l'inégalité.**
$x > 0$ équivaut à $-2 + 3t > 0$, soit $3t > 2$, donc $t > \frac{2}{3}$. Le plus petit entier convenable est $t = 1$. Alors $x = -2 + 3 = 1$ et $y = 3 - 2 = 1$.

**Étape 3 — Vérifier.**
$14 \times 1 + 21 \times 1 = 35$, donc $(1\,;\,1)$ est bien solution. Pour $t \le 0$, $x \le -2$ n'est pas positif. Le plus petit $x$ positif est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Écrire les solutions.**
On a $x = 1 + 5t$ et $y = 1 - 3t$, avec $t \in \mathbb{Z}$. On veut $x > 30$, soit $1 + 5t > 30$.

**Étape 2 — Résoudre l'inégalité.**
On obtient $5t > 29$, donc $t > \frac{29}{5} = 5{,}8$. Le plus petit entier vérifiant cette condition est $t = 6$.

**Étape 3 — Vérifier.**
Pour $t = 6$, $x = 1 + 30 = 31 > 30$ et $y = 1 - 18 = -17$. Alors $15 \times 31 + 25 \times (-17) = 465 - 425 = 40$. Pour $t = 5$, $x = 26 \le 30$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Remplacer $x$ et $y$ par leur expression.**
On a $x = -1 + 5t$ et $y = 2 - 3t$. Donc $x + 2y = (-1 + 5t) + 2(2 - 3t)$.

**Étape 2 — Développer et réduire.**
$x + 2y = -1 + 5t + 4 - 6t = 3 - t$.

**Étape 3 — Vérifier.**
Pour $t = 0$, le couple est $(-1\,;\,2)$ et $x + 2y = -1 + 4 = 3$, ce qui correspond à $3 - 0$. Pour $t = 1$, le couple est $(4\,;\,-1)$ et $x + 2y = 4 - 2 = 2 = 3 - 1$. La formule est cohérente.

> **Conclusion.** La réponse est $\boxed{3-t}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La structure des solutions dit que toutes les solutions s'obtiennent à partir d'une solution particulière en ajoutant $\left(\frac{b}{d}t\,;\,-\frac{a}{d}t\right)$, c'est-à-dire des multiples du vecteur $\left(\frac{b}{d}\,;\,-\frac{a}{d}\right)$. A est vraie.

**Étape 2 — Réfuter B et D.**
B est fausse : en général $x$ change avec $t$, par exemple pour $4x + 6y = 10$, $(1\,;\,1)$ et $(4\,;\,-1)$ sont deux solutions d'abscisses différentes. D est fausse : $t$ parcourt tous les entiers, donc il y a une infinité de solutions.

**Étape 3 — Vérifier C.**
Pour $t = -1$, $x = x_0 + \frac{b}{d} \times (-1) = x_0 - \frac{b}{d}$ et $y = y_0 - \frac{a}{d} \times (-1) = y_0 + \frac{a}{d}$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toutes les solutions s'obtiennent en ajoutant des multiples du vecteur $\left(\frac{b}{d}\,;\,-\frac{a}{d}\right)$ à une solution particulière » et la proposition C : « Pour $t = -1$, on obtient $x = x_0 - \frac{b}{d}$ et $y = y_0 + \frac{a}{d}$ ».`,
    r`**Étape 1 — Calculer le PGCD.**
Pour $10x + 12y = 8$, $d = \mathrm{PGCD}(10\,;\,12) = 2$. Les pas sont donc $\frac{b}{d} = \frac{12}{2} = 6$ pour $x$ et $-\frac{a}{d} = -\frac{10}{2} = -5$ pour $y$.

**Étape 2 — Écrire la famille.**
Avec la solution particulière $(2\,;\,-1)$, on obtient $x = 2 + 6t$ et $y = -1 - 5t$, avec $t \in \mathbb{Z}$ : proposition B.

**Étape 3 — Éliminer A, C et D.**
A échange les pas $5$ et $6$. C garde le bon pas pour $x$ mais un signe incorrect pour $y$ : pour $t = 1$, $10 \times 8 + 12 \times 4 = 128 \neq 8$. D double les pas et omet ainsi des solutions, par exemple $(2\,;\,-1)$ pour $t = 0$ ou $(8\,;\,-6)$ pour $t = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $x = 2 + 6t$, $y = -1 - 5t$ ».`,
  ],
  "2nde-arithmetique-p8-s5": [
    r`**Étape 1 — Développer $(x - y)(x + y)$.**
On utilise la double distributivité :
$(x - y)(x + y) = x^2 + xy - xy - y^2 = x^2 - y^2$.
L'identité de différence de deux carrés est donc vérifiée.

**Étape 2 — Identifier la bonne proposition.**
L'égalité obtenue est $x^2 - y^2 = (x - y)(x + y)$, ce qui correspond à la proposition B.

**Étape 3 — Éliminer A, C et D.**
A développerait $(x-y)^2 = x^2 - 2xy + y^2$, qui contient le terme $-2xy$ au lieu de $0$. C donnerait $(x+y)^2 = x^2 + 2xy + y^2$, avec un signe plus. D donnerait $x(x-y) = x^2 - xy$, qui n'est pas $x^2 - y^2$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2 - y^2 = (x - y)(x + y)$ ».`,
    r`**Étape 1 — Appliquer l'identité remarquable.**
On a $7^2 - 4^2 = (7 - 4)(7 + 4)$. On calcule d'abord la différence et la somme : $7 - 4 = 3$ et $7 + 4 = 11$.

**Étape 2 — Calculer le produit.**
$(7 - 4)(7 + 4) = 3 \times 11 = 33$.

**Étape 3 — Vérifier par le calcul direct.**
$7^2 = 49$ et $4^2 = 16$, donc $7^2 - 4^2 = 49 - 16 = 33$. Les deux méthodes donnent bien le même résultat.

> **Conclusion.** La réponse est $\boxed{33}$.`,
    r`**Étape 1 — Factoriser l'équation.**
L'équation $x^2 - y^2 = 0$ se réécrit $(x - y)(x + y) = 0$. Dans les entiers naturels, $x + y$ est positif ou nul et $x - y$ est nul exactement lorsque $x = y$.

**Étape 2 — Résoudre le produit nul.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul. Ici $x + y = 0$ n'apporte que $x = y = 0$, tandis que $x - y = 0$ donne $x = y$. Dans tous les cas, on obtient $x = y$.

**Étape 3 — Vérifier.**
Pour tout entier naturel $x$, $(x\,;\,x)$ vérifie $x^2 - x^2 = 0$. Aucun couple avec $x \neq y$ n'est solution.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Tester les couples proposés.**
A $(5\,;\,2)$ : $25 - 4 = 21 \neq 7$. B $(3\,;\,2)$ : $9 - 4 = 5 \neq 7$. C $(7\,;\,1)$ : $49 - 1 = 48 \neq 7$. D $(4\,;\,3)$ : $16 - 9 = 7$.

**Étape 2 — Interpréter par la factorisation.**
Pour $(4\,;\,3)$, on a $x^2 - y^2 = (4-3)(4+3) = 1 \times 7 = 7$. Le couple convient et $4 > 3$.

**Étape 3 — Éliminer les autres.**
Les calculs de l'étape 1 montrent que A, B et C donnent respectivement $21$, $5$ et $48$, aucun n'est égal à $7$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(4\,;\,3)$ ».`,
    r`**Étape 1 — Factoriser et lister les diviseurs.**
$x^2 - y^2 = 11$ devient $(x-y)(x+y)=11$. Les facteurs $x-y$ et $x+y$ sont des entiers positifs dont le produit vaut $11$. Comme $11$ est premier, les seuls diviseurs positifs sont $1$ et $11$.

**Étape 2 — Résoudre le système.**
On doit avoir $x - y = 1$ et $x + y = 11$ (l'autre ordre donnerait $x-y > x+y$, impossible). En additionnant : $2x = 12$, d'où $x = 6$. En soustrayant : $2y = 10$, d'où $y = 5$.

**Étape 3 — Vérifier.**
$6^2 - 5^2 = 36 - 25 = 11$. L'unique solution en entiers naturels avec $x > y \ge 0$ est $(6\,;\,5)$, donc $y = 5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Tester les couples proposés.**
A $(4\,;\,2)$ : $16 - 4 = 12$. B $(5\,;\,3)$ : $25 - 9 = 16$. C $(3\,;\,1)$ : $9 - 1 = 8$. D $(6\,;\,2)$ : $36 - 4 = 32$.

**Étape 2 — Interpréter avec la factorisation.**
Pour C, $(3-1)(3+1)=2 \times 4 = 8$. Le couple $(3\,;\,1)$ est donc solution de $x^2 - y^2 = 8$ : proposition C.

**Étape 3 — Éliminer A, B et D.**
Les valeurs calculées à l'étape 1 montrent que A donne $12$, B donne $16$ et D donne $32$, aucune n'est égale à $8$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(3\,;\,1)$ ».`,
    r`**Étape 1 — Factoriser l'équation.**
$x^2 - y^2 = 45$ équivaut à $(x-y)(x+y)=45$, avec $x-y$ et $x+y$ des entiers positifs de même parité et $x-y < x+y$. Les diviseurs positifs de $45$ sont $1$, $3$, $5$, $9$, $15$, $45$.

**Étape 2 — Former les paires de diviseurs.**
Les paires $(u\,;\,v)$ telles que $uv=45$ et $u<v$ sont $(1\,;\,45)$, $(3\,;\,15)$ et $(5\,;\,9)$. Elles sont toutes formées de deux nombres impairs, donc de même parité : chacune donne une solution entière.

**Étape 3 — Calculer les couples solutions.**
Pour $(1\,;\,45)$ : $x=\frac{46}{2}=23$ et $y=\frac{44}{2}=22$. Pour $(3\,;\,15)$ : $x=9$ et $y=6$. Pour $(5\,;\,9)$ : $x=7$ et $y=2$. Vérification : $23^2-22^2=45$, $9^2-6^2=45$ et $7^2-2^2=45$. Il y a donc $3$ solutions.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser l'équation.**
$x^2 - y^2 = 6$ se réécrit $(x-y)(x+y)=6$. Or pour tout entier $n$, $n^2$ est congru à $0$ ou $1$ modulo $4$ : la différence de deux carrés est donc congru à $0$, $1$ ou $-1 \equiv 3$ modulo $4$.

**Étape 2 — Comparer modulo $4$.**
Or $6 \equiv 2 \pmod{4}$. Aucune différence de deux carrés ne peut être congrue à $2$ modulo $4$.

**Étape 3 — Conclure.**
L'équation $x^2 - y^2 = 6$ n'a donc aucune solution entière, même sans la restriction aux entiers naturels.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Étudier les carrés modulo $4$.**
Pour tout entier $n$, si $n$ est pair alors $n^2 \equiv 0 \pmod{4}$, et si $n$ est impair alors $n^2 \equiv 1 \pmod{4}$. Ainsi $x^2 - y^2$ ne peut être congru qu'à $0-0=0$, $1-1=0$, $1-0=1$ ou $0-1\equiv 3$ modulo $4$.

**Étape 2 — Comparer avec $10$.**
$10 = 4 \times 2 + 2$, donc $10 \equiv 2 \pmod{4}$. Le reste $2$ n'apparaît jamais dans la liste précédente : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A est faux : beaucoup de nombres pairs sont des différences de carrés, par exemple $8=3^2-1^2$. C est faux : $10$ n'a pas besoin d'être un carré parfait, $15=4^2-1^2$ n'en est pas un non plus. D est faux : $3^2-1^2=8>0$.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $10 \equiv 2 \pmod{4}$, alors qu'un carré est congru à $0$ ou $1$ modulo $4$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $12=4^2-2^2$ car $16-4=12$, donc $12$ admet une solution. A convient. B : $20=6^2-4^2$ car $36-16=20$, donc $20$ admet une solution. B convient.

**Étape 2 — Réfuter C.**
C : $18 \equiv 2 \pmod{4}$. Or une différence de deux carrés est toujours congrue à $0$, $1$ ou $3$ modulo $4$, jamais à $2$. Donc $18$ ne peut pas s'écrire comme différence de deux carrés : C ne convient pas.

**Étape 3 — Vérifier D.**
D : $16=4^2-0^2$ ou $16=5^2-3^2$, donc $16$ admet une solution entière. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 - y^2 = 12$ », la proposition B : « $x^2 - y^2 = 20$ » et la proposition D : « $x^2 - y^2 = 16$ ».`,
    r`**Étape 1 — Lister les paires de diviseurs de $24$.**
$x^2-y^2=24$ donne $(x-y)(x+y)=24$. Les deux facteurs sont de même parité et $24$ est divisible par $4$, donc ils sont pairs. En posant $x-y=2r$ et $x+y=2s$, on a $rs=6$ avec $r<s$. Les paires $(r\,;\,s)$ sont $(1\,;\,6)$ et $(2\,;\,3)$.

**Étape 2 — Calculer les abscisses.**
Pour $(x-y\,;\,x+y)=(2\,;\,12)$ : $2x=14$, donc $x=7$ et $y=5$. Pour $(4\,;\,6)$ : $2x=10$, donc $x=5$ et $y=1$.

**Étape 3 — Vérifier et additionner.**
$7^2-5^2=49-25=24$ et $5^2-1^2=25-1=24$. Les abscisses possibles sont $7$ et $5$, leur somme vaut $7+5=12$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $12$ ».`,
    r`**Étape 1 — Écrire les paires de facteurs.**
$x^2-y^2=32$ donne $(x-y)(x+y)=32$. Les facteurs sont pairs ; en posant $x-y=2r$ et $x+y=2s$, on obtient $rs=8$ avec $r<s$. Les paires possibles sont $(1\,;\,8)$ et $(2\,;\,4)$.

**Étape 2 — Calculer les couples.**
Pour $(x-y\,;\,x+y)=(2\,;\,16)$ : $x=9$ et $y=7$. Pour $(4\,;\,8)$ : $x=6$ et $y=2$.

**Étape 3 — Comparer les valeurs de $y$.**
Les valeurs possibles de $y$ sont $7$ et $2$. La plus grande est $7$. Vérification : $9^2-7^2=81-49=32$ et $6^2-2^2=36-4=32$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Factoriser et poser les facteurs.**
$x^2-y^2=16$ donne $(x-y)(x+y)=16$. Les facteurs ont la même parité ; comme leur produit est pair, ils sont tous les deux pairs. On pose $x-y=2r$ et $x+y=2s$ avec $rs=4$ et $r<s$.

**Étape 2 — Écarter $y=0$.**
Les paires $(r\,;\,s)$ vérifiant $rs=4$ sont $(1\,;\,4)$ et $(2\,;\,2)$. La paire $(2\,;\,2)$ donne $x-y=x+y$, donc $y=0$, ce qui est exclu par la condition $y>0$. Il reste $(1\,;\,4)$, soit $x-y=2$ et $x+y=8$.

**Étape 3 — Calculer et vérifier.**
En additionnant : $2x=10$, donc $x=5$ ; puis $y=3$. On vérifie $5^2-3^2=25-9=16$. Il n'y a donc qu'un seul couple solution, la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Vérifier A.**
En développant, $(x-y)(x+y)=x^2-y^2$. L'équation $x^2-y^2=N$ équivaut donc bien à $uv=N$ avec $u=x-y$ et $v=x+y$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : $v-u=(x+y)-(x-y)=2y$, qui est pair ; ainsi $u$ et $v$ ont la même parité. B est vraie. C : si $N \equiv 2 \pmod{4}$, aucun produit $uv=N$ avec $u$ et $v$ de même parité n'est possible, car un tel produit est congru à $0$ ou $1$ modulo $4$. C est vraie.

**Étape 3 — Réfuter D.**
Deux entiers de même parité ne peuvent pas avoir des parités différentes : D est fausse. C'est précisément cette condition de parité qui exclut par exemple $N=6$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On a $uv = N$ », la proposition B : « Les entiers $u$ et $v$ ont la même parité » et la proposition C : « Si $N \equiv 2 \pmod{4}$, il n'y a aucune solution entière ».`,
    r`**Étape 1 — Utiliser l'hypothèse $x-y=2$.**
On a $(x-y)(x+y)=28$. Comme $x-y=2$, on obtient $2(x+y)=28$, donc $x+y=14$.

**Étape 2 — Résoudre le système.**
On additionne $x-y=2$ et $x+y=14$ : $2x=16$, d'où $x=8$. On soustrait : $2y=12$, d'où $y=6$. Le couple obtenu est $(8\,;\,6)$.

**Étape 3 — Vérifier et éliminer les autres.**
$8^2-6^2=64-36=28$ et $8-6=2$. A $(16\,;\,2)$ donne $256-4=252$ ; B $(6\,;\,8)$ a $x<y$ et $36-64=-28$ ; C $(7\,;\,3)$ donne $49-9=40$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(8\,;\,6)$ ».`,
    r`**Étape 1 — Caractériser les entiers représentables.**
Modulo $4$, un carré vaut $0$ ou $1$, donc $x^2-y^2$ vaut $0$, $1$ ou $3$ : les entiers congrus à $2$ modulo $4$ ne sont pas représentables. Réciproquement, si $N$ est impair, $N=\left(\frac{N+1}{2}\right)^2-\left(\frac{N-1}{2}\right)^2$ ; si $N=4m$, $N=(m+1)^2-(m-1)^2$.

**Étape 2 — Lister les entiers de $1$ à $20$ concernés.**
Parmi $1,2,\ldots,20$, les nombres congrus à $2$ modulo $4$ sont $2$, $6$, $10$, $14$ et $18$. Il y en a donc $5$.

**Étape 3 — Vérifier un exemple.**
$10$ ne peut pas être une différence de carrés car $10 \equiv 2 \pmod{4}$. En revanche $12=4^2-2^2$ et $15=4^2-1^2$ sont bien représentables, ce qui confirme le critère.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Écrire les facteurs.**
$x^2-y^2=60$ devient $(x-y)(x+y)=60$. Les deux facteurs sont pairs : posons $x-y=2r$ et $x+y=2s$. Alors $2r \times 2s=60$, soit $rs=15$, avec $r<s$ puisque $y>0$.

**Étape 2 — Trouver les paires.**
Les diviseurs positifs de $15$ donnent les paires $(r\,;\,s)$ égales à $(1\,;\,15)$ et $(3\,;\,5)$. Pour $(1\,;\,15)$ : $x-y=2$, $x+y=30$, donc $x=16$ et $y=14$. Pour $(3\,;\,5)$ : $x-y=6$, $x+y=10$, donc $x=8$ et $y=2$.

**Étape 3 — Vérifier.**
$16^2-14^2=256-196=60$ et $8^2-2^2=64-4=60$. Les deux couples sont valables, donc l'équation admet $2$ solutions.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Remplacer $x$ et $y$.**
On a $x=k+1$ et $y=k$, donc $x^2-y^2=(k+1)^2-k^2$.

**Étape 2 — Développer et simplifier.**
$(k+1)^2-k^2=(k^2+2k+1)-k^2=2k+1$.

**Étape 3 — Vérifier avec une valeur.**
Pour $k=3$, $x=4$, $y=3$ et $4^2-3^2=16-9=7$. La formule donne $2 \times 3+1=7$. Pour $k=5$, on obtient $6^2-5^2=36-25=11=2 \times 5+1$. L'expression $2k+1$ est donc cohérente pour ces deux exemples.

> **Conclusion.** La réponse est $\boxed{2k+1}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $9^2-3^2=81-9=72$, donc $(9\,;\,3)$ est solution. B : $11^2-7^2=121-49=72$, donc $(11\,;\,7)$ est solution. C : $19^2-17^2=361-289=72$, donc $(19\,;\,17)$ est solution. A, B et C sont vraies.

**Étape 2 — Chercher toutes les solutions.**
On factorise : $(x-y)(x+y)=72$, les deux facteurs sont pairs. On pose $x-y=2r$ et $x+y=2s$, d'où $rs=18$ avec $r<s$. Les paires sont $(1\,;\,18)$, $(2\,;\,9)$ et $(3\,;\,6)$, qui donnent respectivement $(19\,;\,17)$, $(11\,;\,7)$ et $(9\,;\,3)$.

**Étape 3 — Réfuter D.**
Il y a exactement $3$ couples solutions, et non $2$ : la proposition D est fausse. Les trois autres paires donnent bien les couples déjà vérifiés.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le couple $(9\,;\,3)$ est solution », la proposition B : « Le couple $(11\,;\,7)$ est solution » et la proposition C : « Le couple $(19\,;\,17)$ est solution ».`,
    r`**Étape 1 — Montrer que la condition est nécessaire.**
Modulo $4$, un carré vaut $0$ ou $1$. Donc $x^2-y^2$ vaut $0$, $1$ ou $3$ modulo $4$ : il ne peut jamais être congru à $2$. Une différence de deux carrés n'est donc pas congrue à $2$ modulo $4$.

**Étape 2 — Montrer qu'elle est suffisante.**
Si $N$ est impair, $N=2m+1$, et $N=(m+1)^2-m^2$. Si $N$ est multiple de $4$, $N=4m$, et $N=(m+1)^2-(m-1)^2$. Tout entier non congru à $2$ modulo $4$ est impair ou multiple de $4$, donc s'écrit comme différence de deux carrés.

**Étape 3 — Éliminer B, C et D.**
B est fausse : $N=8=3^2-1^2$ est pair. C est fausse : $N=12=4^2-2^2$ n'est pas un carré parfait. D est fausse : $N=5=3^2-2^2$ n'est pas divisible par $3$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $N$ n'est pas congru à $2$ modulo $4$ ».`,
  ],
  "2nde-arithmetique-p8-s6": [
    r`**Étape 1 — Distinguer selon la parité de $n$.**
Si $n$ est pair, on écrit $n = 2k$, donc $n^2 = 4k^2$, qui est divisible par $4$ : le reste est $0$. Si $n$ est impair, $n = 2k + 1$, donc $n^2 = 4k^2 + 4k + 1 = 4k(k+1) + 1$, dont le reste est $1$.

**Étape 2 — Conclure sur les restes possibles.**
Les seuls restes possibles de $n^2$ modulo $4$ sont donc $0$ et $1$. C'est la proposition C.

**Étape 3 — Éliminer A, B et D.**
A est fausse : $1^2 = 1$ n'est pas congru à $0$ modulo $4$. B est fausse : $2^2 = 4 \equiv 0 \pmod{4}$. D est fausse : $2$ et $3$ ne sont jamais des restes d'un carré modulo $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ou $1$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On cherche le reste de $2031$ par $4$. On calcule $4 \times 500 = 2000$, puis $2031 - 2000 = 31$.

**Étape 2 — Terminer la division.**
Comme $31 = 4 \times 7 + 3$, on a $2031 = 4 \times 507 + 3$. Le reste est donc $3$.

**Étape 3 — Vérifier.**
$4 \times 507 = 2028$ et $2028 + 3 = 2031$. Le reste est bien compris entre $0$ et $3$, et il vaut $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Étudier les carrés modulo $4$.**
Pour tout entier $n$, $n^2$ est congru à $0$ ou $1$ modulo $4$. Donc $x^2 + y^2$ est congru à $0+0=0$, $1+0=1$, $0+1=1$ ou $1+1=2$ modulo $4$. Les restes possibles sont $0$, $1$ et $2$.

**Étape 2 — Calculer $2027$ modulo $4$.**
$2027 = 4 \times 506 + 3$, donc $2027 \equiv 3 \pmod{4}$. Le reste $3$ n'appartient pas à la liste $\{0\,;\,1\,;\,2\}$.

**Étape 3 — Conclure.**
Aucun couple d'entiers $(x\,;\,y)$ ne peut vérifier $x^2 + y^2 = 2027$, car une somme de deux carrés n'est jamais congrue à $3$ modulo $4$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler les restes des carrés.**
Modulo $4$, un carré est congru à $0$ ou $1$. Une somme de deux carrés $x^2 + y^2$ est donc congrue à $0$, $1$ ou $2$ modulo $4$.

**Étape 2 — Identifier le reste interdit.**
Le reste $3$ n'apparaît jamais parmi $0$, $1$ et $2$. C'est donc la proposition D.

**Étape 3 — Éliminer A, B et C.**
A est possible avec $x = 2$ et $y = 2$ : $4 + 4 = 8 \equiv 0 \pmod{4}$. B est possible avec $x = 1$ et $y = 2$ : $1 + 4 = 5 \equiv 1 \pmod{4}$. C est possible avec $x = 1$ et $y = 1$ : $1 + 1 = 2 \equiv 2 \pmod{4}$. Seul $3$ est impossible.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Réduire chaque carré modulo $4$.**
$x = 5$ est impair, donc $5^2 = 25 \equiv 1 \pmod{4}$. $y = 7$ est impair, donc $7^2 = 49 \equiv 1 \pmod{4}$.

**Étape 2 — Additionner les restes.**
$x^2 + y^2 \equiv 1 + 1 = 2 \pmod{4}$. Le reste modulo $4$ est donc $2$.

**Étape 3 — Vérifier par le calcul direct.**
$5^2 + 7^2 = 25 + 49 = 74$. Or $74 = 4 \times 18 + 2$, donc le reste est bien $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Étudier une somme de deux carrés modulo $4$.**
Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{4}$. Ainsi $x^2 + y^2$ est congru à $0$, $1$ ou $2$ modulo $4$, et jamais à $3$.

**Étape 2 — Calculer $2035$ modulo $4$.**
$2035 = 4 \times 508 + 3$, donc $2035 \equiv 3 \pmod{4}$. Aucune somme de deux carrés ne peut être congrue à $3$ modulo $4$ : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A est faux : la taille des nombres n'interdit rien, seuls les restes comptent. C est faux : $2035$ est impair, mais $1^2 + 2^2 = 5$ est impair et pourtant somme de deux carrés. D est faux : $1^2 + 2^2 = 5$ est impair.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $2035 \equiv 3 \pmod{4}$ et qu'une somme de deux carrés n'est jamais congrue à $3$ modulo $4$ ».`,
    r`**Étape 1 — Déterminer le reste de chaque carré.**
Comme $x$ est impair, $x^2$ est congru à $1$ modulo $4$. Comme $y$ est pair, $y^2$ est divisible par $4$, donc $y^2 \equiv 0 \pmod{4}$.

**Étape 2 — Additionner.**
$x^2 + y^2 \equiv 1 + 0 = 1 \pmod{4}$. Le reste est donc $1$.

**Étape 3 — Vérifier sur un exemple.**
Avec $x = 3$ et $y = 2$, on obtient $3^2 + 2^2 = 9 + 4 = 13$. Or $13 = 4 \times 3 + 1$, donc le reste modulo $4$ vaut bien $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un couple solution.**
On essaie les carrés inférieurs à $100$ : $6^2 = 36$ et $8^2 = 64$. Leur somme vaut $36 + 64 = 100$.

**Étape 2 — Conclure à l'existence.**
Le couple $(6\,;\,8)$ vérifie donc $x^2 + y^2 = 100$ : l'équation admet bien des solutions entières. Le test modulo $4$ ne l'exclut pas, car $100 \equiv 0 \pmod{4}$ est un reste possible.

**Étape 3 — Vérifier.**
$6^2 + 8^2 = 36 + 64 = 100$. Le couple $(8\,;\,6)$ convient aussi. La réponse est donc positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire un entier impair.**
Un entier impair s'écrit $n = 2k + 1$ avec $k \in \mathbb{Z}$. On élève au carré : $n^2 = 4k^2 + 4k + 1 = 4k(k+1) + 1$.

**Étape 2 — Étudier modulo $8$.**
Parmi deux entiers consécutifs $k$ et $k+1$, l'un est pair. Le produit $k(k+1)$ est donc pair, ce qui signifie que $4k(k+1)$ est un multiple de $8$. Ainsi $n^2 \equiv 1 \pmod{8}$ : proposition D.

**Étape 3 — Vérifier et éliminer A, B et C.**
Pour $n = 3$, $n^2 = 9 \equiv 1 \pmod{8}$ ; pour $n = 5$, $25 \equiv 1 \pmod{8}$. Les restes $3$, $5$ et $7$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A : $2027 = 4 \times 506 + 3$, donc $2027 \equiv 3 \pmod{4}$. Une somme de deux carrés n'est jamais congrue à $3$ modulo $4$ : aucune solution. A convient. C : $2031 = 4 \times 507 + 3$, donc même conclusion : aucune solution. C convient.

**Étape 2 — Vérifier B.**
B : $2025 = 45^2$, donc le couple $(45\,;\,0)$ vérifie $x^2 + y^2 = 2025$. B admet une solution et ne convient pas.

**Étape 3 — Vérifier D.**
D : $2000 = 40^2 + 20^2 = 1600 + 400$, donc l'équation admet le couple $(40\,;\,20)$. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 + y^2 = 2027$ » et la proposition C : « $x^2 + y^2 = 2031$ ».`,
    r`**Étape 1 — Étudier les restes modulo $8$.**
Selon que $n$ est pair ou impair, on écrit $n = 2k$ ou $n = 2k+1$. Modulo $8$, un carré vaut $0$ (si $n$ est divisible par $4$), $4$ (si $n \equiv 2 \pmod{4}$) ou $1$ (si $n$ est impair).

**Étape 2 — Lister les restes possibles.**
Les seuls restes d'un carré modulo $8$ sont donc $0$, $1$ et $4$. C'est la proposition A.

**Étape 3 — Éliminer B, C et D.**
B omet le reste $4$, atteint par exemple avec $2^2 = 4$. C ajoute $2$, qui n'est jamais un carré modulo $8$ ($1^2=1$, $2^2=4$, $3^2=1$, $4^2=0$). D ajoute $7$, qui est lui aussi impossible.

> **Conclusion.** La bonne réponse est la proposition A : « $0$, $1$ ou $4$ ».`,
    r`**Étape 1 — Recenser les restes d'un carré modulo $8$.**
Les carrés modulo $8$ prennent les valeurs $0$, $1$ et $4$. Une somme de deux carrés est donc de la forme $u+v$ avec $u,v \in \{0\,;\,1\,;\,4\}$, modulo $8$.

**Étape 2 — Calculer toutes les sommes possibles.**
On obtient $0+0=0$, $0+1=1$, $0+4=4$, $1+1=2$, $1+4=5$ et $4+4=8 \equiv 0$. Les restes distincts sont donc $0$, $1$, $2$, $4$ et $5$.

**Étape 3 — Compter et vérifier.**
Il y a $5$ restes possibles. Les restes $3$, $6$ et $7$ sont exclus : par exemple $x^2+y^2$ ne peut pas être congru à $6$ modulo $8$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $2038$ modulo $8$.**
$2038 = 8 \times 254 + 6$, donc $2038 \equiv 6 \pmod{8}$.

**Étape 2 — Rappeler les restes d'une somme de deux carrés modulo $8$.**
Un carré est congru à $0$, $1$ ou $4$ modulo $8$. En additionnant deux tels restes, on obtient seulement $0$, $1$, $2$, $4$ ou $5$ modulo $8$. Le reste $6$ est donc impossible : proposition C.

**Étape 3 — Éliminer A, B et D.**
A est faux car $2038 \equiv 6 \pmod{8}$ et non $1$. B est faux : la parité ne suffit pas, par exemple $1^2+1^2=2$ est pair et possible. D est faux : $2038 \equiv 2 \pmod{4}$ est un reste possible modulo $4$ (obtenu avec deux carrés impairs), donc ce n'est pas une obstruction.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $2038 \equiv 6 \pmod{8}$, or une somme de deux carrés n'est jamais congrue à $6$ modulo $8$ ».`,
    r`**Étape 1 — Calculer les carrés modulo $9$.**
Pour $n \equiv 0,1,2,3,4,5,6,7,8 \pmod{9}$, les carrés valent respectivement $0,1,4,0,7,7,0,4,1$ modulo $9$. Les restes possibles d'un carré sont donc $0$, $1$, $4$ et $7$.

**Étape 2 — Tester les propositions.**
A : $0$ est possible ($3^2=9$). B : $2$ n'est jamais un carré modulo $9$. C : $4$ est possible ($2^2=4$). D : $7$ est possible ($4^2=16 \equiv 7$).

**Étape 3 — Conclure.**
Les restes possibles parmi les propositions sont $0$, $4$ et $7$. La proposition B est la seule à exclure.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ », la proposition C : « $4$ » et la proposition D : « $7$ ».`,
    r`**Étape 1 — Vérifier la congruence de $2049$ modulo $9$.**
On additionne les chiffres : $2 + 0 + 4 + 9 = 15$, et $15 \equiv 6 \pmod{9}$. Donc $2049 \equiv 6 \pmod{9}$.

**Étape 2 — Recenser les sommes de deux carrés modulo $9$.**
Les carrés modulo $9$ sont $0$, $1$, $4$, $7$. En additionnant deux de ces valeurs, on obtient les restes $0$, $1$, $2$, $4$, $5$, $7$ et $8$. Les restes $3$ et $6$ sont impossibles. Ainsi $x^2+y^2$ ne peut pas être congru à $6$ modulo $9$ : c'est la proposition B.

**Étape 3 — Éliminer A, C et D.**
A et D sont faux : $2049 \equiv 1 \pmod{4}$ et $2049 \equiv 1 \pmod{8}$ sont justement des restes possibles (par exemple $1^2+0^2$). C est faux : le caractère impair de $2049$ n'empêche pas une somme de deux carrés de valoir $5$ ou $9$. Seul le test modulo $9$ permet de conclure ici.

> **Conclusion.** La bonne réponse est la proposition B : « $2049 \equiv 6 \pmod{9}$, or une somme de deux carrés n'est jamais congrue à $6$ modulo $9$ ».`,
    r`**Étape 1 — Lister les carrés modulo $9$.**
Les restes d'un carré modulo $9$ sont $0$, $1$, $4$ et $7$. Une somme de deux carrés est donc la somme de deux éléments de cet ensemble, modulo $9$.

**Étape 2 — Calculer les sommes possibles.**
On obtient $0$, $1$, $4$, $7$ (en ajoutant $0$), puis $1+1=2$, $1+4=5$, $1+7=8$, $4+4=8$, $4+7=11 \equiv 2$, $7+7=14 \equiv 5$. L'ensemble des restes est donc $\{0\,;\,1\,;\,2\,;\,4\,;\,5\,;\,7\,;\,8\}$.

**Étape 3 — Compter et vérifier.**
Cet ensemble contient $7$ restes distincts. Les seuls restes exclus sont $3$ et $6$ : par exemple $x^2+y^2$ ne peut pas être congru à $6$ modulo $9$, ce qui exclut $2049$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Caractériser les entiers à compter.**
Les entiers congrus à $3$ modulo $4$ s'écrivent $N = 3 + 4k$ avec $k \in \mathbb{Z}$. Pour $N$ compris entre $1$ et $50$, on doit avoir $1 \le 3 + 4k \le 50$.

**Étape 2 — Encadrer $k$.**
On obtient $-2 \le 4k \le 47$, donc $-0{,}5 \le k \le 11{,}75$. Les entiers $k$ possibles sont $0,1,2,\ldots,11$, soit $12$ valeurs.

**Étape 3 — Vérifier.**
La liste est $3,7,11,15,19,23,27,31,35,39,43,47$. Le dernier terme $47 = 4 \times 11 + 3$ est bien le plus grand inférieur ou égal à $50$, et le premier est $3$. Il y a $12$ entiers.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Développer le carré.**
On utilise l'identité $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = 2n$ et $b = 1$ :
$(2n+1)^2 = (2n)^2 + 2 \times 2n \times 1 + 1^2$.

**Étape 2 — Simplifier.**
$(2n+1)^2 = 4n^2 + 4n + 1$.

**Étape 3 — Vérifier et interpréter.**
Pour $n = 2$, $(2 \times 2+1)^2 = 5^2 = 25$ et $4 \times 4 + 4 \times 2 + 1 = 16 + 8 + 1 = 25$. On remarque aussi que $4n^2 + 4n + 1 = 4n(n+1) + 1 \equiv 1 \pmod{4}$, car $n(n+1)$ est pair.

> **Conclusion.** La réponse est $\boxed{4n^2+4n+1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : tout entier $n$ est pair ou impair ; s'il est pair, $n^2 \equiv 0 \pmod{4}$, s'il est impair, $n^2 \equiv 1 \pmod{4}$. A est vraie. B : une somme de deux carrés est donc congru à $0$, $1$ ou $2$ modulo $4$, jamais à $3$. B est vraie.

**Étape 2 — Réfuter C.**
Modulo $8$, un carré vaut $0$, $1$ ou $4$. En additionnant deux telles valeurs, on n'obtient jamais $6$. C est fausse.

**Étape 3 — Vérifier D.**
Modulo $9$, les carrés prennent les restes $0$, $1$, $4$, $7$. Les sommes de deux de ces restes donnent $0$, $1$, $2$, $4$, $5$, $7$, $8$, jamais $3$ ni $6$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$, $n^2 \equiv 0$ ou $1 \pmod{4}$ », la proposition B : « Une somme de deux carrés n'est jamais congrue à $3$ modulo $4$ » et la proposition D : « Modulo $9$, une somme de deux carrés n'est jamais congrue à $3$ ».`,
    r`**Étape 1 — Tester modulo $2$, $4$ et $5$.**
$2121$ est impair, donc modulo $2$ le reste est $1$, ce qui est possible pour une somme de deux carrés. Modulo $4$, $2121 = 4 \times 530 + 1$, reste $1$, également possible. Modulo $5$, $2121 \equiv 1$, reste possible. Ces trois tests ne permettent pas de conclure.

**Étape 2 — Tester modulo $9$.**
$2121 \equiv 2+1+2+1 = 6 \pmod{9}$. Or les carrés modulo $9$ sont $0$, $1$, $4$, $7$, et une somme de deux carrés ne donne jamais $6$ modulo $9$.

**Étape 3 — Conclure.**
Seul le test modulo $9$ fournit une contradiction : l'équation $x^2 + y^2 = 2121$ n'a pas de solution entière. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Modulo $9$ ».`,
  ],
  "2nde-arithmetique-p9-s0": [
    r`**Étape 1 — Écrire la division euclidienne.**
Il faut trouver l'entier $q$ tel que $-143 = 7q + r$ avec $0 \le r < 7$. On a $7 \times (-21) = -147$ et $7 \times (-20) = -140$.

**Étape 2 — Choisir le reste dans $[0\,;\,6]$.**
$-143 = -147 + 4 = 7 \times (-21) + 4$. Le reste $r = 4$ vérifie bien $0 \le 4 < 7$.

**Étape 3 — Éliminer les distracteurs.**
$-3$ et $-4$ sont négatifs, donc interdits comme reste ; $3$ ne convient pas car $-143 - 3 = -146$ n'est pas divisible par $7$. Le reste est $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On cherche $q$ tel que $12q \le 145 < 12(q+1)$. Or $12 \times 12 = 144 \le 145$ et $12 \times 13 = 156 > 145$.

**Étape 2 — Calculer le reste.**
Ainsi $145 = 12 \times 12 + 1$, avec $0 \le 1 < 12$. Le reste vaut $1$.

**Étape 3 — Vérifier.**
$12 \times 12 + 1 = 144 + 1 = 145$ : la division euclidienne est correcte, le reste est bien compris entre $0$ et $11$.

> **Conclusion.** Le reste de la division euclidienne de $145$ par $12$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition d'un nombre premier.**
Un nombre premier est un entier naturel strictement supérieur à $1$ qui n'a que deux diviseurs positifs : $1$ et lui-même.

**Étape 2 — Examiner $1$.**
$1$ n'a qu'un seul diviseur positif, $1$. Il ne possède donc pas deux diviseurs distincts et n'est pas premier.

**Étape 3 — Conclure.**
La réponse est non : $1$ n'est pas un nombre premier.

> **Conclusion.** La réponse est « non » : le nombre $1$ n'est pas un nombre premier.`,
    r`**Étape 1 — Lire la notation $a \mid b$.**
$a \mid b$ signifie que $b$ est un multiple de $a$, autrement dit qu'il existe un entier $k$ tel que $b = ak$.

**Étape 2 — Appliquer à $7 \mid 42$.**
Ici $42 = 7 \times 6$, donc $7$ divise $42$ : $42$ est un multiple de $7$. L'écriture se lit « $7$ divise $42$ » ou « $42$ est un multiple de $7$ ».

**Étape 3 — Éliminer les distracteurs.**
A et B inversent le rôle des nombres : c'est $7$ qui divise $42$, pas le contraire. D contredit $42 = 7 \times 6$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ divise $42$ ».`,
    r`**Étape 1 — Lister les nombres et leurs diviseurs.**
- $1$ : un seul diviseur, donc pas premier.
- $2$ : diviseurs $1$ et $2$, donc premier.
- $3$ : diviseurs $1$ et $3$, donc premier.
- $4 = 2 \times 2$ : composé.
- $5$ : diviseurs $1$ et $5$, donc premier.

**Étape 2 — Conclure.**
Les nombres premiers parmi $1$, $2$, $3$, $4$, $5$ sont $2$, $3$ et $5$.

**Étape 3 — Compter.**
Il y en a $3$. Attention : $1$ n'est pas premier, et $2$ l'est bien qu'il soit pair.

> **Conclusion.** Il y a $\boxed{3}$ nombres premiers parmi $1$, $2$, $3$, $4$ et $5$.`,
    r`**Étape 1 — Vérifier A, C et D.**
- A : $42 = 7 \times 6$, donc $7 \mid 42$. Vraie.
- C : $42 = 3 \times 14$, donc $3 \mid 42$. Vraie.
- D : $7 \times 6 = 42$. Vraie.

**Étape 2 — Examiner B.**
$42 \mid 7$ signifierait qu'il existe un entier $k$ tel que $7 = 42k$, donc $k = \dfrac{1}{6}$, qui n'est pas entier. De plus $42 > 7$ : un nombre strictement plus grand ne peut pas diviser un nombre strictement plus petit. B est fausse.

**Étape 3 — Conclure.**
L'écriture fausse est $42 \mid 7$, qui confond « divise » et « est multiple de ».

> **Conclusion.** La bonne réponse est la proposition B : « $42 \mid 7$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Un nombre premier est un entier naturel strictement supérieur à $1$ ayant exactement deux diviseurs positifs : $1$ et lui-même.

**Étape 2 — Examiner $2$.**
Les diviseurs positifs de $2$ sont $1$ et $2$. Il y en a exactement deux, donc $2$ est un nombre premier.

**Étape 3 — Rejeter l'idée reçue.**
Contrairement à l'idée reçue « tout nombre pair est composé », $2$ est pair et premier. C'est le seul nombre premier pair.

> **Conclusion.** La réponse est « oui » : le nombre $2$ est un nombre premier.`,
    r`**Étape 1 — Rappeler pourquoi $2$ convient.**
Un nombre premier a exactement deux diviseurs positifs. Le nombre $2$ a pour diviseurs $1$ et $2$ : c'est le plus petit nombre premier possible, car $1$ n'est pas premier.

**Étape 2 — Vérifier qu'aucun entier plus petit ne convient.**
Le seul entier naturel strictement supérieur à $1$ et inférieur à $2$ n'existe pas ; $1$ est exclu par la définition.

**Étape 3 — Conclure.**
Le plus petit nombre premier est $2$.

> **Conclusion.** Le plus petit nombre premier est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la borne du test.**
Pour tester si un entier $n \ge 2$ est premier, il suffit de le diviser par tous les nombres premiers $p$ tels que $p^2 \le n$. Ici $\sqrt{323} \approx 17{,}97$, donc il faut essayer les nombres premiers jusqu'à $17$.

**Étape 2 — Vérifier que $17$ est nécessaire.**
$17^2 = 289 \le 323$. Si on s'arrête à $13$, on oublie $17$.

**Étape 3 — Conclure.**
Or $323 = 17 \times 19$, donc $323$ n'est pas premier : c'est bien en testant $17$ qu'on le découvre.

> **Conclusion.** La bonne réponse est la proposition D : « $17$ ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : $1$ n'a qu'un seul diviseur positif, lui-même, donc il n'est pas premier. Vraie.
- B : $2$ a exactement deux diviseurs positifs, $1$ et $2$ : il est premier. Vraie.

**Étape 2 — Réfuter C.**
Le nombre $2$ est pair et il est premier : il n'est donc pas composé. C est fausse.

**Étape 3 — Réfuter D.**
Toujours avec $2$, qui est premier et pair, l'affirmation « tout nombre premier est impair » est fausse. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Le nombre $1$ n'est pas premier. » et la proposition B : « Le nombre $2$ est premier. ».`,
    r`**Étape 1 — Rappeler le piège.**
De $a \mid bc$ on ne peut pas conclure $a \mid b$ ou $a \mid c$ en général. Le contre-exemple du cours est $6 \mid 2 \times 3 = 6$, alors que $6$ ne divise ni $2$ ni $3$.

**Étape 2 — Énoncer la condition qui sauve.**
Le lemme de Gauss précise que la conclusion $a \mid c$ est valable si l'on sait de plus que $\mathrm{PGCD}(a,b) = 1$. Sans cette hypothèse, la déduction est illégitime.

**Étape 3 — Éliminer les distracteurs.**
A, C et D affirment à tort que $6$ divise $2$ ou $3$ : c'est faux. La seule conclusion correcte est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a \mid bc$ n'entraîne pas $a \mid b$ ou $a \mid c$ en général ».`,
    r`**Étape 1 — Décomposer $72$ en produit de facteurs premiers.**
$72 = 8 \times 9 = 2^3 \times 3^2$.

**Étape 2 — Appliquer la formule du nombre de diviseurs.**
Si $n = p^{\alpha} q^{\beta}$, le nombre de diviseurs positifs de $n$ est $(\alpha+1)(\beta+1)$. Ici $\alpha = 3$ et $\beta = 2$, donc le nombre de diviseurs vaut $(3+1)(2+1) = 4 \times 3 = 12$.

**Étape 3 — Vérifier.**
Les diviseurs de $72$ sont $1$, $2$, $3$, $4$, $6$, $8$, $9$, $12$, $18$, $24$, $36$ et $72$, soit bien $12$. L'erreur à éviter est de calculer $3 \times 2 = 6$ : il faut ajouter $1$ aux exposants.

> **Conclusion.** Le nombre $72$ possède $\boxed{12}$ diviseurs positifs.`,
    r`**Étape 1 — Rappeler le corollaire de Gauss.**
Si $a \mid c$ et $b \mid c$, on ne peut conclure $ab \mid c$ que si $\mathrm{PGCD}(a,b) = 1$. Ici $\mathrm{PGCD}(4,6) = 2 \neq 1$, donc le corollaire ne s'applique pas.

**Étape 2 — Vérifier sur les nombres.**
$12 = 4 \times 3$ donc $4 \mid 12$ ; $12 = 6 \times 2$ donc $6 \mid 12$. Mais $24 > 12$, donc $24$ ne divise pas $12$ : le quotient $\dfrac{12}{24} = 0{,}5$ n'est pas entier.

**Étape 3 — Conclure.**
L'implication $4 \mid 12$ et $6 \mid 12 \Rightarrow 24 \mid 12$ est fausse : la proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « non : $24$ ne divise pas $12$, car $\mathrm{PGCD}(4,6) = 2 \neq 1$ ».`,
    r`**Étape 1 — Appliquer la relation PGCD-PPCM.**
Pour deux entiers strictement positifs $a$ et $b$ : $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$. Ici $12 \times 18 = 216$ et $\mathrm{PGCD}(12,18) = 6$.

**Étape 2 — Calculer le PPCM.**
$\mathrm{PPCM}(12,18) = \dfrac{216}{6} = 36$.

**Étape 3 — Vérifier par les multiples.**
Les multiples de $12$ sont $12$, $24$, $36$, $48$ ; ceux de $18$ sont $18$, $36$. Le plus petit commun est bien $36$. On peut aussi utiliser $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, d'où $\mathrm{PPCM} = 2^2 \times 3^2 = 36$.

> **Conclusion.** Le PPCM de $12$ et de $18$ est $\boxed{36}$.`,
    r`**Étape 1 — Calculer PGCD et PPCM de $12$ et $18$.**
$\mathrm{PGCD}(12,18) = 6$ et $\mathrm{PPCM}(12,18) = 36$.

**Étape 2 — Comparer les deux produits.**
$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = 6 \times 36 = 216$. Par ailleurs $a \times b = (-12) \times 18 = -216$.

**Étape 3 — Interpréter.**
On a $216 \neq -216$ : la relation correcte est $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = \lvert ab \rvert$, valable pour tous entiers relatifs. Avec des signes opposés, $ab$ est négatif et l'égalité écrite sans valeur absolue est fausse.

> **Conclusion.** La réponse est « non » : avec $a = -12$ et $b = 18$, $\mathrm{PGCD} \times \mathrm{PPCM} = 216 = \lvert ab \rvert \neq ab$.`,
    r`**Étape 1 — Vérifier la congruence de départ.**
$2 \times 3 = 6 \equiv 0 \pmod{6}$ et $4 \times 3 = 12 \equiv 0 \pmod{6}$. La congruence $2 \times 3 \equiv 4 \times 3 \pmod{6}$ est donc vraie.

**Étape 2 — Montrer que la simplification est illégitime.**
Après simplification par $3$, on obtiendrait $2 \equiv 4 \pmod{6}$, c'est-à-dire $6 \mid (4-2) = 2$, ce qui est faux. La simplification par un facteur $k$ dans une congruence modulo $n$ n'est permise que si $\mathrm{PGCD}(k,n) = 1$. Ici $\mathrm{PGCD}(3,6) = 3 \neq 1$.

**Étape 3 — Conclure.**
On ne peut pas simplifier par $3$ modulo $6$.

> **Conclusion.** La bonne réponse est la proposition C : « non, car $3$ n'est pas premier avec le module $6$ ».`,
    r`**Étape 1 — Calculer $2^{10}$.**
$2^{10} = 1024$. On effectue la division euclidienne par $7$ : $1024 = 7 \times 146 + 2$, car $7 \times 146 = 1022$ et $0 \le 2 < 7$.

**Étape 2 — Vérifier par les congruences.**
$2^3 = 8 \equiv 1 \pmod{7}$, donc $2^9 = (2^3)^3 \equiv 1 \pmod{7}$ et $2^{10} = 2^9 \times 2 \equiv 2 \pmod{7}$. Le reste est bien $2$.

**Étape 3 — Éviter la confusion.**
La congruence $2^{10} \equiv 2 \pmod{7}$ signifie que le reste est $2$ ; elle ne dit pas que $2^{10} = 2$, car $2^{10} = 1024$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer l'algorithme d'Euclide.**
$35 = 1 \times 18 + 17$, puis $18 = 1 \times 17 + 1$, donc $\mathrm{PGCD}(35,18) = 1$. En remontant : $1 = 18 - 17 = 18 - (35 - 18) = 2 \times 18 - 35$.

**Étape 2 — Lire les coefficients de Bézout.**
Cette égalité s'écrit $35 \times (-1) + 18 \times 2 = 1$. On a donc $u = -1$ et $v = 2$.

**Étape 3 — Vérifier et éliminer.**
- $u = -1$ : $35 \times (-1) + 18 \times 2 = -35 + 36 = 1$, convient.
- $u = 0$ : $18v = 1$ n'a pas de solution entière.
- $u = 1$ : $18v = -34$, pas de solution entière.
Le coefficient de Bézout peut être négatif : c'est le piège à retenir.

> **Conclusion.** L'entier $u$ qui convient est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A.**
Si $d \mid a$ et $d \mid b$, il existe des entiers $k$ et $m$ tels que $a = dk$ et $b = dm$. Alors $a + b = d(k+m)$, donc $d \mid a+b$. Vraie.

**Étape 2 — Vérifier B.**
C'est le lemme de Gauss : si $a \mid bc$ et $\mathrm{PGCD}(a,b) = 1$, alors $a \mid c$. Vraie.

**Étape 3 — Réfuter C et D.**
- C : $4 \mid 12$ et $6 \mid 12$, mais $24$ ne divise pas $12$ (car $\mathrm{PGCD}(4,6) = 2 \neq 1$). Fausse.
- D : dans une division euclidienne, le reste vérifie toujours $0 \le r < b$, donc il est positif ou nul. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $d$ est un diviseur commun de $a$ et $b$, alors $d$ divise $a+b$. » et la proposition B : « Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$. ».`,
    r`**Étape 1 — Étudier les cas de parité de $x$.**
- Si $x$ est pair, $x = 2k$, alors $x^2 = 4k^2 = 4k^2 + 0$ : le reste modulo $4$ est $0$.
- Si $x$ est impair, $x = 2k+1$, alors $x^2 = 4k^2 + 4k + 1 = 4(k^2+k) + 1$ : le reste modulo $4$ est $1$.

**Étape 2 — Conclure sur les restes possibles.**
Les seuls restes possibles de $x^2$ modulo $4$ sont donc $0$ ou $1$.

**Étape 3 — Application au raisonnement par l'absurde.**
Le reste $2$ n'est jamais atteint : la congruence $x^2 \equiv 2 \pmod{4}$ n'a aucune solution entière. C'est un exemple de contradiction modulo $4$ qui prouve l'absence de solution entière.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ou $1$ ».`,
  ],
  "2nde-arithmetique-p10-s0": [
    r`**Étape 1 — Utiliser la division euclidienne de $1\,000$ par $7$.**
On a $1\,000 = 7 \times 142 + 6$, donc $10^3 \equiv 6 \pmod 7$. On peut aussi écrire $1\,000 = 1\,001 - 1$ et utiliser $1\,001 = 7 \times 11 \times 13$, donc $1\,000 \equiv -1 \equiv 6 \pmod 7$.

**Étape 2 — Éliminer les autres propositions.**
Le reste doit être compris entre $0$ et $6$. La valeur $1$ correspondrait à $10^3 \equiv 1$, ce qui est faux puisque $6 \ne 1$ ; $5$ ne donne pas un multiple de $7$ après soustraction ($1\,000 - 5 = 995$, non divisible par $7$) ; $0$ est faux car $7 \nmid 1\,000$.

**Étape 3 — Vérifier.**
$1\,000 - 6 = 994 = 7 \times 142$. Le reste est bien $6$.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Factoriser $1\,001$.**
On remarque que
$$1\,001 = 7 \times 11 \times 13.$$
En particulier, $7 \times 143 = 1\,001$.

**Étape 2 — Écrire la division euclidienne.**
La division de $1\,001$ par $7$ donne
$$1\,001 = 7 \times 143 + 0.$$
Le reste est nul, donc $7 \mid 1\,001$.

**Étape 3 — Conclure.**
Le quotient est le nombre $143$. On vérifie : $7 \times 100 = 700$, $7 \times 40 = 280$, $7 \times 3 = 21$, et $700 + 280 + 21 = 1\,001$.

> **Conclusion.** Le quotient de la division euclidienne de $1\,001$ par $7$ est $\boxed{143}$.`,
    r`**Étape 1 — Décomposer $1\,001$.**
On a $1\,001 = 7 \times 11 \times 13$. En regroupant $7 \times 11 = 77$, on obtient $1\,001 = 77 \times 13$.

**Étape 2 — Vérifier la divisibilité.**
On calcule $13 \times 77 = 13 \times 70 + 13 \times 7 = 910 + 91 = 1\,001$. Donc $13$ divise $1\,001$.

**Étape 3 — Conclure.**
Le quotient est $77$, qui est bien un entier. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Découper en blocs de trois chiffres.**
On écrit $47\,235 = 47 \times 1\,000 + 235$. Les blocs sont donc $47$ et $235$.

**Étape 2 — Calculer la somme alternée.**
Comme $1\,000 \equiv -1 \pmod 7$, on a
$$47\,235 \equiv -47 + 235 = 188 \pmod 7.$$

**Étape 3 — Réduire modulo $7$.**
On a $188 = 7 \times 26 + 6$. Donc $47\,235 \equiv 6 \pmod 7$. Vérification directe : $7 \times 6\,747 = 47\,229$ et $47\,235 - 47\,229 = 6$.

> **Conclusion.** Le reste de la division euclidienne de $47\,235$ par $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer le critère des blocs de trois chiffres.**
Pour chaque nombre, on calcule la somme alternée des blocs de trois chiffres, qui doit être divisible par $11$.
- $1\,001$ : blocs $1$ et $1$, somme $1 - 1 = 0$. Or $11 \mid 0$, donc $11 \mid 1\,001$ : A est vraie.
- $8\,008$ : blocs $8$ et $8$, somme $8 - 8 = 0$, donc $11 \mid 8\,008$ : D est vraie.

**Étape 2 — Tester $3\,456$ et $5\,313$.**
- $3\,456$ : blocs $3$ et $456$, somme $456 - 3 = 453$. Or $453 = 11 \times 41 + 2$, donc $11 \nmid 3\,456$ : B est fausse.
- $5\,313$ : blocs $5$ et $313$, somme $313 - 5 = 308 = 11 \times 28$. Donc $11 \mid 5\,313$ : C est vraie.

**Étape 3 — Conclure.**
Les nombres divisibles par $11$ sont $1\,001$, $5\,313$ et $8\,008$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1\,001$ », la proposition C : « $5\,313$ » et la proposition D : « $8\,008$ ».`,
    r`**Étape 1 — Découper $1\,234\,567$ en blocs de trois chiffres.**
On écrit $1\,234\,567 = 1 \times 1\,000^2 + 234 \times 1\,000 + 567$. Les blocs sont $1$, $234$ et $567$.

**Étape 2 — Calculer la somme alternée.**
Comme $1\,000 \equiv -1 \pmod 7$, on a $1\,000^2 \equiv 1 \pmod 7$ et
$$1\,234\,567 \equiv 567 - 234 + 1 = 334 \pmod 7.$$

**Étape 3 — Réduire modulo $7$.**
On a $334 = 7 \times 47 + 5$, car $7 \times 47 = 329$. Donc le reste est $5$. On vérifie : $7 \times 176\,366 = 1\,234\,562$ et $1\,234\,567 - 1\,234\,562 = 5$.

> **Conclusion.** Le reste de la division euclidienne de $1\,234\,567$ par $7$ est $\boxed{5}$.`,
    r`**Étape 1 — Décomposer $N$ en blocs de trois chiffres.**
Par définition des blocs, on a
$$N = B_0 + 1\,000\,B_1 + 1\,000^2\,B_2 + 1\,000^3\,B_3 + \cdots.$$

**Étape 2 — Réduire modulo $1\,001$.**
Comme $1\,000 = 1\,001 - 1 \equiv -1 \pmod{1\,001}$, on obtient $1\,000^k \equiv (-1)^k \pmod{1\,001}$. En remplaçant dans l'expression de $N$ :
$$N \equiv B_0 - B_1 + B_2 - B_3 + \cdots = S \pmod{1\,001}.$$

**Étape 3 — Éliminer les autres propositions.**
B est fausse car le signe de $B_0$ est positif. C n'est vraie que si $S$ est lui-même un multiple de $1\,001$. D correspond à la congruence $1\,000 \equiv 1 \pmod{1\,001}$, qui est fausse puisque $1\,001 \nmid 999$.

> **Conclusion.** La bonne réponse est la proposition A : « $S$ ».`,
    r`**Étape 1 — Découper $4\,518\,372$ en blocs.**
On a $4\,518\,372 = 4 \times 1\,000^2 + 518 \times 1\,000 + 372$. Les blocs sont $4$, $518$ et $372$.

**Étape 2 — Calculer la somme alternée.**
Modulo $11$, on a $1\,000 \equiv -1$ (car $1\,001 = 11 \times 91$). Donc
$$4\,518\,372 \equiv 372 - 518 + 4 = -142 \pmod{11}.$$

**Étape 3 — Déterminer le reste entre $0$ et $10$.**
On a $-142 = 11 \times (-13) + 1$, car $11 \times (-13) = -143$. Donc $-142 \equiv 1 \pmod{11}$. Vérification directe : $11 \times 410\,761 = 4\,518\,371$, le reste est bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $4\,518\,372$ par $11$ est $\boxed{1}$.`,
    r`**Étape 1 — Découper $58\,487$ en blocs.**
On écrit $58\,487 = 58 \times 1\,000 + 487$. Les blocs sont $58$ et $487$.

**Étape 2 — Calculer la somme alternée.**
$$S = 487 - 58 = 429.$$
Comme $7$, $11$ et $13$ divisent tous $1\,001$, on a $58\,487 \equiv 429 \pmod m$ pour $m = 7$, $m = 11$ et $m = 13$.

**Étape 3 — Tester la divisibilité de $429$.**
- $429 = 7 \times 61 + 2$, donc $7 \nmid 429$.
- $429 = 11 \times 39$, donc $11 \mid 429$.
- $429 = 13 \times 33$, donc $13 \mid 429$.

Ainsi $N$ est divisible par $11$ et $13$, mais pas par $7$. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $11 \mid N$ et $13 \mid N$ ».`,
    r`**Étape 1 — Appliquer le critère modulo $7$.**
Pour chaque nombre, on forme la somme alternée de ses blocs de trois chiffres et on teste sa divisibilité par $7$.
- $2\,002$ : blocs $2$ et $2$, somme $2 - 2 = 0$, donc $7 \mid 2\,002$ : A est vraie.
- $4\,893$ : blocs $4$ et $893$, somme $893 - 4 = 889 = 7 \times 127$, donc $7 \mid 4\,893$ : B est vraie.
- $7\,315$ : blocs $7$ et $315$, somme $315 - 7 = 308 = 7 \times 44$, donc $7 \mid 7\,315$ : C est vraie.

**Étape 2 — Tester $3\,517$.**
Blocs $3$ et $517$ : somme $517 - 3 = 514 = 7 \times 73 + 3$. Donc $7 \nmid 3\,517$ : D est fausse.

**Étape 3 — Conclure.**
Les multiples de $7$ sont $2\,002$, $4\,893$ et $7\,315$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2\,002$ », la proposition B : « $4\,893$ » et la proposition C : « $7\,315$ ».`,
    r`**Étape 1 — Découper en blocs de trois chiffres.**
On écrit $12\,345\,678\,901 = 12 \times 1\,000^3 + 345 \times 1\,000^2 + 678 \times 1\,000 + 901$. Les blocs, de la gauche vers la droite, sont $12$, $345$, $678$ et $901$.

**Étape 2 — Calculer la somme alternée.**
Comme $1\,000 \equiv -1 \pmod 7$, on a $1\,000^2 \equiv 1$ et $1\,000^3 \equiv -1 \pmod 7$. Donc
$$N \equiv 901 - 678 + 345 - 12 = 556 \pmod 7.$$

**Étape 3 — Réduire modulo $7$.**
On a $556 = 7 \times 79 + 3$, car $7 \times 79 = 553$. Le reste de $N$ modulo $7$ est donc $3$. On contrôle le découpage : $N = 12 \times 10^9 + 345 \times 10^6 + 678 \times 10^3 + 901$, et $10^3 \equiv -1$, $10^6 \equiv 1$, $10^9 \equiv -1 \pmod 7$, d'où $N \equiv -12 + 345 - 678 + 901 = 556 \equiv 3 \pmod 7$.

> **Conclusion.** Le reste de la division euclidienne de $12\,345\,678\,901$ par $7$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la somme alternée.**
Les blocs de $555\,444\,333$ sont $555$, $444$ et $333$. Comme $1\,000 \equiv -1 \pmod{13}$,
$$555\,444\,333 \equiv 333 - 444 + 555 = 444 \pmod{13}.$$

**Étape 2 — Réduire $444$ modulo $13$.**
On a $13 \times 34 = 442$, donc $444 = 13 \times 34 + 2$. Le reste est $2$.

**Étape 3 — Éliminer les autres propositions.**
Les restes $0$, $1$ ou $3$ ne conviennent pas : $444$ n'est divisible ni par $13$ ($444 = 442 + 2$), ni congru à $1$ ou $3$. La seule proposition correcte est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Relier ces nombres à $1\,001$.**
Un nombre de la forme $\overline{abc\,abc}$ s'écrit
$$\overline{abc} \times 1\,000 + \overline{abc} = \overline{abc} \times 1\,001.$$

**Étape 2 — Compter les blocs possibles.**
Le bloc $\overline{abc}$ est un nombre de trois chiffres, donc compris entre $100$ et $999$ puisque $a \ne 0$. Il y a $999 - 100 + 1 = 900$ choix possibles pour $\overline{abc}$.

**Étape 3 — Vérifier l'unicité.**
À chaque choix de $\overline{abc}$ correspond un unique nombre de six chiffres $\overline{abc\,abc}$, et deux blocs différents donnent deux nombres différents. Il y a donc exactement $900$ nombres de ce type. Tous sont d'ailleurs divisibles par $1\,001$, donc par $7$, $11$ et $13$.

> **Conclusion.** La bonne réponse est la proposition B : « $900$ ».`,
    r`**Étape 1 — Compter les multiples de $7$, $11$ et $13$.**
On utilise la division euclidienne :
- multiples de $7$ jusqu'à $1\,000$ : $\lfloor 1\,000 / 7 \rfloor = 142$ (car $7 \times 142 = 994$) ;
- multiples de $11$ : $\lfloor 1\,000 / 11 \rfloor = 90$ (car $11 \times 90 = 990$) ;
- multiples de $13$ : $\lfloor 1\,000 / 13 \rfloor = 76$ (car $13 \times 76 = 988$).

**Étape 2 — Retrancher les comptes doubles.**
Les nombres divisibles à la fois par $7$ et $11$ sont les multiples de $77$ : $\lfloor 1\,000 / 77 \rfloor = 12$. Ceux divisibles par $7$ et $13$ sont les multiples de $91$ : $\lfloor 1\,000 / 91 \rfloor = 10$. Ceux divisibles par $11$ et $13$ sont les multiples de $143$ : $\lfloor 1\,000 / 143 \rfloor = 6$.

**Étape 3 — Ajouter les multiples des trois.**
Les multiples de $7 \times 11 \times 13 = 1\,001$ qui sont $\le 1\,000$ sont au nombre de $0$. D'après le principe d'inclusion-exclusion, le nombre cherché est
$$142 + 90 + 76 - 12 - 10 - 6 + 0 = 308 - 28 = 280.$$

> **Conclusion.** Il y a $\boxed{280}$ entiers compris entre $1$ et $1\,000$ divisibles par $7$, par $11$ ou par $13$.`,
    r`**Étape 1 — Appliquer le critère modulo $13$.**
- $1\,001$ : blocs $1$ et $1$, somme $1 - 1 = 0$, donc $13 \mid 1\,001$ : A est vraie.
- $4\,628$ : blocs $4$ et $628$, somme $628 - 4 = 624 = 13 \times 48$, donc $13 \mid 4\,628$ : B est vraie.
- $5\,837$ : blocs $5$ et $837$, somme $837 - 5 = 832 = 13 \times 64$, donc $13 \mid 5\,837$ : C est vraie.

**Étape 2 — Tester $9\,107$.**
Blocs $9$ et $107$ : somme $107 - 9 = 98$. Or $98 = 13 \times 7 + 7$, donc $13 \nmid 98$. Ainsi $13 \nmid 9\,107$ : D est fausse.

**Étape 3 — Conclure.**
Les multiples de $13$ sont $1\,001$, $4\,628$ et $5\,837$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1\,001$ », la proposition B : « $4\,628$ » et la proposition C : « $5\,837$ ».`,
    r`**Étape 1 — Utiliser $10^3 \equiv -1 \pmod 7$.**
On a $1\,001 = 7 \times 11 \times 13$, donc $10^3 = 1\,001 - 1 \equiv -1 \pmod 7$.

**Étape 2 — Décomposer l'exposant.**
On écrit $2025 = 3 \times 675$. Alors
$$10^{2025} = (10^3)^{675} \equiv (-1)^{675} \pmod 7.$$
Comme $675$ est impair, $(-1)^{675} = -1$.

**Étape 3 — Donner le reste.**
On a donc $10^{2025} \equiv -1 \equiv 6 \pmod 7$. Le reste de la division euclidienne par $7$ est compris entre $0$ et $6$, c'est donc $6$. On peut aussi vérifier que $10^6 \equiv 1 \pmod 7$ et $2025 = 6 \times 337 + 3$, d'où $10^{2025} \equiv 10^3 \equiv -1 \pmod 7$.

> **Conclusion.** Le reste de la division euclidienne de $10^{2025}$ par $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Identifier les blocs de trois chiffres.**
On écrit
$$2\,025\,202\,520\,252 = 2 \times 1\,000^4 + 25 \times 1\,000^3 + 202 \times 1\,000^2 + 520 \times 1\,000 + 252.$$
Les blocs, de la droite vers la gauche, sont $B_0 = 252$, $B_1 = 520$, $B_2 = 202$, $B_3 = 25$ et $B_4 = 2$.

**Étape 2 — Calculer la somme alternée.**
Modulo $11$, comme $1\,000 \equiv -1 \pmod{11}$, on a
$$N \equiv 252 - 520 + 202 - 25 + 2 = -89 \pmod{11}.$$

**Étape 3 — Réduire modulo $11$.**
On a $-89 = 11 \times (-9) + 10$, car $11 \times (-9) = -99$ et $-99 + 10 = -89$. Donc $-89 \equiv 10 \pmod{11}$. Le reste est $10$.

> **Conclusion.** Le reste de la division euclidienne de $2\,025\,202\,520\,252$ par $11$ est $\boxed{10}$.`,
    r`**Étape 1 — Caractériser les nombres divisibles par $7$, $11$ et $13$.**
Comme $7$, $11$ et $13$ sont premiers entre eux deux à deux et que leur produit vaut $1\,001$, un entier est divisible par les trois si et seulement s'il est divisible par $1\,001$.

**Étape 2 — Encadrer le multiplicateur $k$.**
Les nombres cherchés sont donc de la forme $N = 1\,001k$ avec $100\,000 \le N \le 999\,999$. On a
$$1\,001 \times 99 = 99\,099 < 100\,000, \qquad 1\,001 \times 100 = 100\,100 \ge 100\,000,$$
et
$$1\,001 \times 999 = 999\,999, \qquad 1\,001 \times 1\,000 = 1\,001\,000 > 999\,999.$$
Donc $100 \le k \le 999$.

**Étape 3 — Compter.**
Il y a $999 - 100 + 1 = 900$ valeurs entières de $k$. Toutes donnent des nombres à six chiffres divisibles par $1\,001$.

> **Conclusion.** Il y a $\boxed{900}$ nombres de six chiffres divisibles à la fois par $7$, par $11$ et par $13$.`,
    r`**Étape 1 — Ramener la condition à la divisibilité par $1\,001$.**
Un entier est divisible par $7$, $11$ et $13$ si et seulement s'il est divisible par leur produit $1\,001 = 7 \times 11 \times 13$. On calcule donc la somme alternée $S$ des blocs de trois chiffres de chaque nombre, et on regarde si $S$ est divisible par $1\,001$.

**Étape 2 — Calculer $S$ pour chaque proposition.**
- $123\,123$ : blocs $123$ et $123$, $S = 123 - 123 = 0$. Donc $1\,001 \mid 123\,123$ : A est vraie.
- $456\,456$ : blocs $456$ et $456$, $S = 456 - 456 = 0$. Donc $1\,001 \mid 456\,456$ : B est vraie.
- $1\,001\,001$ : blocs $1$, $1$ et $1$, $S = 1 - 1 + 1 = 1$. Or $1\,001 \nmid 1$, donc $1\,001 \nmid 1\,001\,001$ : C est fausse.
- $999\,999$ : blocs $999$ et $999$, $S = 999 - 999 = 0$. Donc $1\,001 \mid 999\,999$ : D est vraie.

**Étape 3 — Conclure.**
Les nombres divisibles à la fois par $7$, $11$ et $13$ sont $123\,123$, $456\,456$ et $999\,999$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $123\,123$ », la proposition B : « $456\,456$ » et la proposition D : « $999\,999$ ».`,
    r`**Étape 1 — Caractériser la divisibilité par $7$ et par $11$.**
Un entier est divisible par $7$ et par $11$ si et seulement s'il est divisible par $7 \times 11 = 77$. Les multiples de $77$ compris entre $1$ et $10\,000$ sont $77 \times 1$, $77 \times 2$, \ldots, $77 \times 129$, car $77 \times 129 = 9\,933 \le 10\,000$ et $77 \times 130 = 10\,010 > 10\,000$. Il y en a $129$.

**Étape 2 — Retrancher ceux qui sont aussi divisibles par $13$.**
Un multiple de $77$ est aussi divisible par $13$ si et seulement s'il est divisible par $77 \times 13 = 1\,001$. Les multiples de $1\,001$ jusqu'à $10\,000$ sont $1\,001 \times 1$, \ldots, $1\,001 \times 9 = 9\,009$, car $1\,001 \times 10 = 10\,010 > 10\,000$. Il y en a $9$.

**Étape 3 — Conclure.**
Le nombre cherché est donc $129 - 9 = 120$. On vérifie que $9\,933$ convient (multiple de $77$, non multiple de $1\,001$) et que $10\,010$ dépasse la borne.

> **Conclusion.** Il y a $\boxed{120}$ entiers compris entre $1$ et $10\,000$ divisibles par $7$ et par $11$, mais pas par $13$.`,
  ],
  "2nde-arithmetique-p10-s1": [
    r`**Étape 1 — Chercher l'inverse de $3$ modulo $7$.**
On a $3 \times 5 = 15 \equiv 1 \pmod 7$ (car $15 = 7 \times 2 + 1$). L'entier $5$ est donc l'inverse de $3$ modulo $7$.

**Étape 2 — Multiplier les deux membres par $5$.**
De $3x \equiv 4 \pmod 7$, on déduit
$$x \equiv 5 \times 4 = 20 \equiv 6 \pmod 7,$$
car $20 = 7 \times 2 + 6$. L'unique solution modulo $7$ est donc $6$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$3 \times 6 = 18 = 7 \times 2 + 4 \equiv 4 \pmod 7$. Pour A ($x = 1$) : $3 \times 1 = 3 \not\equiv 4$ ; pour B ($x = 4$) : $3 \times 4 = 12 \equiv 5 \not\equiv 4$ ; pour D ($x = 2$) : $3 \times 2 = 6 \not\equiv 4$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Vérifier que le pgcd vaut $1$.**
On a $\mathrm{PGCD}(2,9) = 1$, donc la congruence admet une unique solution modulo $9$.

**Étape 2 — Multiplier par l'inverse de $2$ modulo $9$.**
Comme $2 \times 5 = 10 \equiv 1 \pmod 9$, l'inverse de $2$ modulo $9$ est $5$. En multipliant $2x \equiv 6$ par $5$ :
$$x \equiv 5 \times 6 = 30 \equiv 3 \pmod 9,$$
car $30 = 9 \times 3 + 3$. Les solutions sont tous les entiers de la forme $3 + 9k$.

**Étape 3 — Vérifier et prendre la plus petite positive.**
$2 \times 3 = 6$, donc $x = 3$ convient. Les autres solutions positives sont $12$, $21$, \ldots : la plus petite est bien $3$.

> **Conclusion.** La plus petite solution strictement positive est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le pgcd de $4$ et $6$.**
On a $\mathrm{PGCD}(4,6) = 2$.

**Étape 2 — Appliquer le critère de résolution.**
La congruence $4x \equiv 1 \pmod 6$ a des solutions si et seulement si $d = \mathrm{PGCD}(4,6)$ divise $b = 1$. Or $2 \nmid 1$. Il n'y a donc aucune solution. En effet, $4x$ est pair et $6k$ est pair, donc $4x - 6k$ est pair et ne peut pas être égal à $1$.

**Étape 3 — Conclure.**
La congruence n'admet aucune solution : l'affirmation « elle possède des solutions » est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(6,9)$.**
On a $d = 3$. Comme $3 \mid 3$, la congruence admet des solutions.

**Étape 2 — Diviser par $d = 3$.**
On obtient la congruence équivalente $2x \equiv 1 \pmod 3$. L'inverse de $2$ modulo $3$ est $2$, car $2 \times 2 = 4 \equiv 1$. Donc
$$x \equiv 2 \times 1 = 2 \pmod 3.$$

**Étape 3 — Lister les solutions modulo $9$.**
Les entiers congrus à $2$ modulo $3$ sont $2$, $5$ et $8$ modulo $9$. Il y a donc $d = 3$ solutions : $x \equiv 2$, $x \equiv 5$ ou $x \equiv 8 \pmod 9$. On vérifie : $6 \times 2 = 12 \equiv 3$, $6 \times 5 = 30 \equiv 3$, $6 \times 8 = 48 \equiv 3 \pmod 9$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Chercher un inverse de $5$ modulo $8$.**
On calcule les produits de $5$ par les entiers de $1$ à $7$ : $5 \times 5 = 25 = 8 \times 3 + 1$, donc $5 \times 5 \equiv 1 \pmod 8$. L'inverse de $5$ est $5$ lui-même.

**Étape 2 — Résoudre la congruence.**
L'équation $5x \equiv 1 \pmod 8$ équivaut donc à $x \equiv 5 \pmod 8$.

**Étape 3 — Vérifier.**
$5 \times 5 = 25 = 8 \times 3 + 1 \equiv 1 \pmod 8$. La plus petite solution strictement positive est bien $5$ (les suivantes sont $13$, $21$, \ldots).

> **Conclusion.** Le plus petit entier strictement positif $x$ tel que $5x \equiv 1 \pmod 8$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(6,10)$.**
On a $d = 2$. Comme $2 \mid 2$, la congruence possède des solutions.

**Étape 2 — Diviser par $2$.**
La congruence $6x \equiv 2 \pmod{10}$ équivaut à $3x \equiv 1 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, car $3 \times 2 = 6 \equiv 1 \pmod 5$. Donc
$$x \equiv 2 \times 1 = 2 \pmod 5.$$

**Étape 3 — Lister les solutions modulo $10$.**
Les solutions modulo $10$ sont $x \equiv 2$ et $x \equiv 7 \pmod{10}$. La plus petite solution strictement positive est donc $2$. On vérifie : $6 \times 2 = 12 = 10 + 2 \equiv 2 \pmod{10}$.

> **Conclusion.** La plus petite solution strictement positive est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(4,10)$.**
On a $d = 2$. Or $b = 3$ n'est pas divisible par $2$.

**Étape 2 — Appliquer le cours.**
Si $4x \equiv 3 \pmod{10}$, il existe un entier $k$ tel que $4x - 3 = 10k$, soit $4x - 10k = 3$. Le membre de gauche est pair (somme de deux nombres pairs), tandis que $3$ est impair : c'est impossible.

**Étape 3 — Éliminer les autres propositions.**
La congruence n'a aucune solution, donc les propositions annonçant $1$, $2$ ou $5$ solutions sont fausses. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « n'a aucune solution ».`,
    r`**Étape 1 — Calculer le pgcd.**
On a $\mathrm{PGCD}(4,12) = 4$, et $4 \mid 8$, donc la congruence admet des solutions.

**Étape 2 — Diviser par $4$.**
La congruence $4x \equiv 8 \pmod{12}$ équivaut à $x \equiv 2 \pmod 3$.

**Étape 3 — Lister les solutions modulo $12$ et additionner.**
Les entiers de $\{0\,;\,1\,;\,\ldots\,;\,11\}$ congrus à $2$ modulo $3$ sont
$$2,\quad 5,\quad 8,\quad 11.$$
On vérifie : $4 \times 2 = 8$, $4 \times 5 = 20 \equiv 8$, $4 \times 8 = 32 \equiv 8$, $4 \times 11 = 44 \equiv 8 \pmod{12}$. Leur somme vaut
$$2 + 5 + 8 + 11 = 26.$$

> **Conclusion.** La somme des solutions modulo $12$ est $\boxed{26}$.`,
    r`**Étape 1 — Diviser par le pgcd.**
On a $\mathrm{PGCD}(2,8) = 2$, qui divise $4$. La congruence $2x \equiv 4 \pmod 8$ équivaut donc à $x \equiv 2 \pmod 4$.

**Étape 2 — Lister les solutions modulo $8$.**
Les entiers congrus à $2$ modulo $4$ sont $2$ et $6$ modulo $8$. L'ensemble des solutions est donc $\{2\,;\,6\}$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
$2 \times 2 = 4 \equiv 4 \pmod 8$ et $2 \times 6 = 12 \equiv 4 \pmod 8$. En revanche, $x = 0$ donne $0$, $x = 4$ donne $8 \equiv 0$, donc D est faux. $x = 2$ seule est incomplète, donc A est faux, et $x = 4$ ne convient pas, donc C est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $\{2\,;\,6\}$ ».`,
    r`**Étape 1 — Appliquer le critère de résolution à chaque congruence.**
La congruence $ax \equiv b \pmod n$ admet des solutions si et seulement si $\mathrm{PGCD}(a,n) \mid b$.
- A : $\mathrm{PGCD}(4,6) = 2$, or $2 \nmid 1$ : aucune solution.
- B : $\mathrm{PGCD}(6,15) = 3$, et $3 \mid 9$ : des solutions existent.
- C : $\mathrm{PGCD}(8,12) = 4$, or $4 \nmid 6$ : aucune solution.
- D : $\mathrm{PGCD}(10,15) = 5$, et $5 \mid 5$ : des solutions existent.

**Étape 2 — Justifier B et D par un calcul.**
B : en divisant par $3$, $2x \equiv 3 \pmod 5$, donc $x \equiv 4 \pmod 5$. D : en divisant par $5$, $2x \equiv 1 \pmod 3$, donc $x \equiv 2 \pmod 3$.

**Étape 3 — Conclure.**
Les congruences solvables sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $6x \equiv 9 \pmod{15}$ » et la proposition D : « $10x \equiv 5 \pmod{15}$ ».`,
    r`**Étape 1 — Chercher l'inverse de $7$ modulo $17$.**
On a $7 \times 5 = 35 = 17 \times 2 + 1$, donc $7 \times 5 \equiv 1 \pmod{17}$. L'inverse de $7$ est $5$.

**Étape 2 — Multiplier par $5$.**
De $7x \equiv 3 \pmod{17}$, on tire
$$x \equiv 5 \times 3 = 15 \pmod{17}.$$
La solution générale est $x = 15 + 17k$ avec $k \in \mathbb{Z}$.

**Étape 3 — Vérifier.**
$7 \times 15 = 105 = 17 \times 6 + 3$, donc $7 \times 15 \equiv 3 \pmod{17}$. Les solutions positives sont $15$, $32$, \ldots : la plus petite est $15$.

> **Conclusion.** Le plus petit entier strictement positif $x$ tel que $7x \equiv 3 \pmod{17}$ est $\boxed{15}$.`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(12,18)$.**
On a $d = 6$, et $6 \mid 6$, donc la congruence admet des solutions.

**Étape 2 — Diviser par $6$.**
La congruence $12x \equiv 6 \pmod{18}$ équivaut à $2x \equiv 1 \pmod 3$. L'inverse de $2$ modulo $3$ est $2$, donc $x \equiv 2 \pmod 3$.

**Étape 3 — Compter les solutions modulo $18$.**
Les entiers congrus à $2$ modulo $3$ modulo $18$ sont $2$, $5$, $8$, $11$, $14$ et $17$. Il y en a bien $6 = d$. On vérifie par exemple $12 \times 2 = 24 \equiv 6$ et $12 \times 17 = 204 = 18 \times 11 + 6$.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(35,50)$.**
On a $d = 5$, et $5 \mid 10$, donc la congruence admet des solutions.

**Étape 2 — Diviser par $5$.**
On obtient $7x \equiv 2 \pmod{10}$. L'inverse de $7$ modulo $10$ est $3$, car $7 \times 3 = 21 \equiv 1 \pmod{10}$. Donc
$$x \equiv 3 \times 2 = 6 \pmod{10}.$$

**Étape 3 — Lister les solutions modulo $50$.**
Les solutions modulo $50$ sont les entiers congrus à $6$ modulo $10$ : $6$, $16$, $26$, $36$ et $46$. La plus petite solution strictement positive est $6$. On vérifie : $35 \times 6 = 210 = 50 \times 4 + 10 \equiv 10 \pmod{50}$.

> **Conclusion.** La plus petite solution strictement positive est $\boxed{6}$.`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(15,21)$.**
On a $d = 3$, et $3 \mid 12$, donc on peut diviser les trois nombres par $3$ :
$$15x \equiv 12 \pmod{21} \iff 5x \equiv 4 \pmod 7.$$

**Étape 2 — Résoudre la congruence réduite.**
L'inverse de $5$ modulo $7$ est $3$, car $5 \times 3 = 15 \equiv 1 \pmod 7$. Donc
$$x \equiv 3 \times 4 = 12 \equiv 5 \pmod 7.$$
L'ensemble des solutions modulo $21$ est donc formé des trois classes $5$, $12$, $17$ modulo $21$, et non d'une seule classe modulo $21$.

**Étape 3 — Éliminer les autres propositions.**
B ($x \equiv 4$) donnerait $5 \times 4 = 20 \equiv 6 \pmod 7$, faux. C est trop restrictif : $x = 12$ convient ($15 \times 12 = 180 = 21 \times 8 + 12$). D ($x \equiv 2$) donnerait $5 \times 2 = 10 \equiv 3 \pmod 7$, faux.

> **Conclusion.** La bonne réponse est la proposition A : « $x \equiv 5 \pmod 7$ ».`,
    r`**Étape 1 — Rappeler le critère du nombre de solutions.**
Si $d = \mathrm{PGCD}(a,24)$ divise $b$, alors la congruence $ax \equiv b \pmod{24}$ possède exactement $d$ solutions modulo $24$ ; sinon, elle n'en possède aucune.

**Étape 2 — Appliquer le critère à chaque proposition.**
- A : $\mathrm{PGCD}(4,24) = 4$ et $4 \mid 8$ : exactement $4$ solutions.
- B : $\mathrm{PGCD}(4,24) = 4$ et $4 \nmid 6$ : aucune solution.
- C : $\mathrm{PGCD}(4,24) = 4$ et $4 \mid 12$ : exactement $4$ solutions.
- D : $\mathrm{PGCD}(20,24) = 4$ et $4 \mid 12$ : exactement $4$ solutions.

**Étape 3 — Vérifier par résolution.**
A donne $x \equiv 2 \pmod 6$ ; C donne $x \equiv 3 \pmod 6$ ; D donne $5x \equiv 3 \pmod 6$, soit $x \equiv 3 \pmod 6$ (car l'inverse de $5$ modulo $6$ est $5$, et $5 \times 3 = 15 \equiv 3$). Chacune a bien $4$ classes modulo $24$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4x \equiv 8 \pmod{24}$ », la proposition C : « $4x \equiv 12 \pmod{24}$ » et la proposition D : « $20x \equiv 12 \pmod{24}$ ».`,
    r`**Étape 1 — Appliquer l'algorithme d'Euclide.**
$$\begin{aligned} 97 &= 2 \times 43 + 11, \\ 43 &= 3 \times 11 + 10, \\ 11 &= 1 \times 10 + 1. \end{aligned}$$
Le dernier reste non nul est $1$, donc $\mathrm{PGCD}(97,43) = 1$ : $43$ possède un inverse modulo $97$.

**Étape 2 — Remonter l'algorithme d'Euclide.**
$$1 = 11 - 10 = 11 - (43 - 3 \times 11) = 4 \times 11 - 43,$$
puis
$$1 = 4(97 - 2 \times 43) - 43 = 4 \times 97 - 9 \times 43.$$
Ainsi $-9 \times 43 \equiv 1 \pmod{97}$, donc l'inverse de $43$ modulo $97$ est $-9 \equiv 97 - 9 = 88$.

**Étape 3 — Vérifier.**
$43 \times 88 = 3\,784 = 97 \times 39 + 1$ (car $97 \times 39 = 3\,783$). L'entier $88$ est bien compris entre $1$ et $96$.

> **Conclusion.** L'entier cherché est $\boxed{88}$.`,
    r`**Étape 1 — Calculer $d = \mathrm{PGCD}(36,60)$.**
On a $\mathrm{PGCD}(36,60) = 12$ (par exemple $36 = 12 \times 3$ et $60 = 12 \times 5$). Comme $12 \mid 12$, la congruence possède exactement $d = 12$ solutions modulo $60$.

**Étape 2 — Résoudre la congruence réduite.**
En divisant par $12$ : $3x \equiv 1 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc $x \equiv 2 \pmod 5$.

**Étape 3 — Vérifier le nombre de solutions.**
Les solutions modulo $60$ sont $2$, $7$, $12$, \ldots, $57$, de la forme $2 + 5k$ pour $k = 0, 1, \ldots, 11$ : il y en a $12$. On vérifie par exemple $36 \times 2 = 72 \equiv 12 \pmod{60}$ et $36 \times 57 = 2\,052 = 60 \times 34 + 12$.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Simplifier la congruence.**
On a $\mathrm{PGCD}(12,20) = 4$, et $4 \mid 8$. En divisant par $4$ : $3x \equiv 2 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc
$$x \equiv 2 \times 2 = 4 \pmod 5.$$

**Étape 2 — Compter dans $\{0\,;\,\ldots\,;\,99\}$.**
Les solutions sont les entiers de la forme $x = 4 + 5k$ avec $k \in \mathbb{Z}$. La condition $0 \le x \le 99$ donne $0 \le 4 + 5k \le 99$, donc $-0{,}8 \le k \le 19$. Comme $k$ est entier, $k \in \{0\,;\,1\,;\,\ldots\,;\,19\}$ : il y a $20$ valeurs.

**Étape 3 — Vérifier.**
La liste est $4$, $9$, $14$, \ldots, $99$. On a bien $99 = 4 + 5 \times 19$, et $12 \times 4 = 48 \equiv 8 \pmod{20}$, $12 \times 99 = 1\,188 = 20 \times 59 + 8$. Il y a donc $20$ entiers solutions.

> **Conclusion.** Il y a $\boxed{20}$ entiers $x$ de $\{0\,;\,1\,;\,\ldots\,;\,99\}$ tels que $12x \equiv 8 \pmod{20}$.`,
    r`**Étape 1 — Appliquer l'algorithme d'Euclide à $31$ et $13$.**
$$\begin{aligned} 31 &= 2 \times 13 + 5, \\ 13 &= 2 \times 5 + 3, \\ 5 &= 1 \times 3 + 2, \\ 3 &= 1 \times 2 + 1. \end{aligned}$$
Donc $\mathrm{PGCD}(31,13) = 1$ et $13$ est inversible modulo $31$.

**Étape 2 — Trouver l'inverse de $13$.**
En remontant :
$$1 = 3 - 2 = 3 - (5 - 3) = 2 \times 3 - 5 = 2(13 - 2 \times 5) - 5 = 2 \times 13 - 5 \times 5,$$
puis
$$1 = 2 \times 13 - 5(31 - 2 \times 13) = 12 \times 13 - 5 \times 31.$$
L'inverse de $13$ modulo $31$ est donc $12$.

**Étape 3 — Résoudre et vérifier.**
$$x \equiv 12 \times 7 = 84 \equiv 84 - 2 \times 31 = 22 \pmod{31}.$$
On vérifie : $13 \times 22 = 286 = 31 \times 9 + 7$, donc $13 \times 22 \equiv 7 \pmod{31}$. La plus petite solution positive est $22$.

> **Conclusion.** Le plus petit entier strictement positif $x$ tel que $13x \equiv 7 \pmod{31}$ est $\boxed{22}$.`,
    r`**Étape 1 — Remarquer un inverse simple de $11$ modulo $1\,000$.**
On a
$$11 \times 91 = 1\,001 \equiv 1 \pmod{1\,000}.$$
Donc l'inverse de $11$ modulo $1\,000$ est $91$.

**Étape 2 — Multiplier la congruence par $91$.**
De $11x \equiv 5 \pmod{1\,000}$, on déduit
$$x \equiv 5 \times 91 = 455 \pmod{1\,000}.$$
L'unique solution modulo $1\,000$ est donc $455$, qui est bien strictement positif.

**Étape 3 — Vérifier.**
$11 \times 455 = 5\,005 = 5 \times 1\,000 + 5$, donc $11 \times 455 \equiv 5 \pmod{1\,000}$. La solution générale est $455 + 1\,000k$ ; la plus petite solution strictement positive est bien $455$.

> **Conclusion.** Le plus petit entier strictement positif $x$ tel que $11x \equiv 5 \pmod{1\,000}$ est $\boxed{455}$.`,
  ],
  "2nde-arithmetique-p10-s2": [
    r`**Étape 1 — Énoncer le petit théorème de Fermat.**
Si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors
$$a^{p-1} \equiv 1 \pmod p.$$

**Étape 2 — Illustrer avec $p = 13$ et $a = 2$.**
On a $2^{12} = 4\,096$ et $4\,096 = 13 \times 315 + 1$, donc $2^{12} \equiv 1 \pmod{13}$, ce qui confirme le théorème.

**Étape 3 — Éliminer les autres propositions.**
La valeur $0$ signifierait $p \mid a^{p-1}$ ; comme $p$ est premier, cela entraînerait $p \mid a$, contrairement à l'hypothèse. La valeur $p-1$ n'est pas constante : pour $p = 5$ et $a = 2$, $2^4 = 16 \equiv 1 \not\equiv 4 \pmod 5$. Enfin $a$ n'est pas une constante indépendante de $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Le nombre $13$ est premier et $13 \nmid 2$. Le petit théorème de Fermat s'applique :
$$2^{12} \equiv 1 \pmod{13}.$$

**Étape 2 — Vérifier par le calcul.**
On a $2^{12} = 4\,096$. La division par $13$ donne $13 \times 315 = 4\,095$, donc $4\,096 = 13 \times 315 + 1$.

**Étape 3 — Lire le reste.**
Le reste de la division euclidienne de $2^{12}$ par $13$ est donc $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^{12}$ par $13$ est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer le théorème pour $p = 7$.**
Comme $7$ est premier, tout entier $a$ non divisible par $7$ vérifie $a^6 \equiv 1 \pmod 7$.

**Étape 2 — Tester les quatre propositions.**
- A : $2$ n'est pas divisible par $7$, donc $2^6 \equiv 1 \pmod 7$. Vraie ($2^6 = 64 = 7 \times 9 + 1$).
- B : $3$ n'est pas divisible par $7$, donc $3^6 \equiv 1 \pmod 7$. Vraie ($3^6 = 729 = 7 \times 104 + 1$).
- C : $5$ n'est pas divisible par $7$, donc $5^6 \equiv 1 \pmod 7$. Vraie ($5^6 = 15\,625 = 7 \times 2\,232 + 1$).

**Étape 3 — Étudier D.**
Le nombre $7$ est divisible par $7$, donc l'hypothèse « $p \nmid a$ » est en défaut : $7^6 \equiv 0 \pmod 7$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^6 \equiv 1 \pmod 7$ », la proposition B : « $3^6 \equiv 1 \pmod 7$ » et la proposition C : « $5^6 \equiv 1 \pmod 7$ ».`,
    r`**Étape 1 — Traiter le cas où $5 \mid a$.**
Si $5 \mid a$, alors $a \equiv 0 \pmod 5$, donc $a^5 \equiv 0 \equiv a \pmod 5$.

**Étape 2 — Traiter le cas où $5 \nmid a$.**
Le petit théorème de Fermat, avec $p = 5$, donne $a^4 \equiv 1 \pmod 5$. En multipliant par $a$ :
$$a^5 \equiv a \pmod 5.$$

**Étape 3 — Conclure.**
Dans tous les cas, $a^5 \equiv a \pmod 5$ pour tout entier relatif $a$. C'est la seconde forme du théorème, valable même lorsque $p \mid a$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$17$ est premier et $17 \nmid 5$. D'après le petit théorème de Fermat,
$$5^{16} \equiv 1 \pmod{17}.$$

**Étape 2 — Contrôler par les puissances de $5$.**
$5^2 = 25 \equiv 8$, $5^4 \equiv 64 \equiv 13$, $5^8 \equiv 169 \equiv 16 \equiv -1 \pmod{17}$, donc $5^{16} \equiv (-1)^2 = 1 \pmod{17}$.

**Étape 3 — Éliminer les autres propositions.**
$0$ est impossible car $17$ est premier et $17 \nmid 5$, donc $17 \nmid 5^{16}$. Les valeurs $5$ et $16$ ne sont pas le reste attendu d'après le calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Réduire l'exposant modulo $12$.**
Comme $13$ est premier et $13 \nmid 2$, on a $2^{12} \equiv 1 \pmod{13}$. On effectue la division euclidienne de l'exposant par $12$ :
$$101 = 12 \times 8 + 5.$$

**Étape 2 — Remplacer dans la puissance.**
$$2^{101} = (2^{12})^8 \times 2^5 \equiv 1^8 \times 2^5 = 32 \pmod{13}.$$

**Étape 3 — Réduire modulo $13$.**
$32 = 13 \times 2 + 6$, donc $2^{101} \equiv 6 \pmod{13}$. Le reste est bien compris entre $0$ et $12$.

> **Conclusion.** Le reste de la division euclidienne de $2^{101}$ par $13$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $7$.**
Comme $7$ est premier et $7 \nmid 3$, on a $3^6 \equiv 1 \pmod 7$.

**Étape 2 — Décomposer l'exposant $100$.**
$$100 = 6 \times 16 + 4.$$
Donc
$$3^{100} = (3^6)^{16} \times 3^4 \equiv 1^{16} \times 3^4 = 81 \pmod 7.$$

**Étape 3 — Réduire $81$ modulo $7$.**
$81 = 7 \times 11 + 4$, donc $3^{100} \equiv 4 \pmod 7$. On contrôle : $3^2 \equiv 2$, $3^4 \equiv 4 \pmod 7$.

> **Conclusion.** Le reste de la division euclidienne de $3^{100}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat modulo $11$.**
$11$ est premier, $11 \nmid 2$, donc $2^{10} \equiv 1 \pmod{11}$.

**Étape 2 — Décomposer l'exposant $2023$.**
$$2023 = 10 \times 202 + 3.$$
Ainsi
$$2^{2023} = (2^{10})^{202} \times 2^3 \equiv 2^3 = 8 \pmod{11}.$$

**Étape 3 — Éliminer les autres propositions.**
Le reste $8$ est bien compris entre $0$ et $10$. Les valeurs $1$, $2$ et $4$ correspondraient à des exposants réduits différents modulo $10$ : $2^0 \equiv 1$, $2^1 = 2$, $2^2 = 4$, et aucune n'est $2^3$.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Factoriser la puissance.**
On écrit
$$5^{17} = 5 \times 5^{16}.$$

**Étape 2 — Appliquer Fermat.**
$17$ est premier et $17 \nmid 5$, donc $5^{16} \equiv 1 \pmod{17}$. En reportant :
$$5^{17} \equiv 5 \times 1 = 5 \pmod{17}.$$

**Étape 3 — Éliminer les autres propositions.**
$0$ est faux car $17 \nmid 5$ et $17$ est premier, donc $17 \nmid 5^{17}$. La valeur $1$ correspondrait à $5^{16}$, pas $5^{17}$, et $16$ à $-1$. La seconde forme du théorème ne s'applique pas directement ici car l'exposant est $17$ et non $17-1$ : pour faire apparaître $a^{p-1}$, il faut factoriser.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A est exactement l'énoncé du petit théorème de Fermat : si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$. A est vraie.
- B est la seconde forme : si $p \mid a$, alors $a^p \equiv 0 \equiv a \pmod p$ ; si $p \nmid a$, Fermat donne $a^{p-1} \equiv 1$, d'où $a^p \equiv a \pmod p$. B est vraie.

**Étape 2 — Vérifier C.**
$11$ est premier et $11 \nmid 2$, donc $2^{10} \equiv 1 \pmod{11}$ : C est vraie. On peut contrôler : $2^{10} = 1\,024 = 11 \times 93 + 1$.

**Étape 3 — Réfuter D.**
L'entier $7$ est divisible par $7$, donc $7^6 \equiv 0 \pmod 7$ et non $1$ : l'hypothèse $p \nmid a$ du théorème n'est pas vérifiée. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$. », la proposition B : « Pour tout entier $a$ et tout nombre premier $p$, $a^p \equiv a \pmod p$. » et la proposition C : « $2^{10} \equiv 1 \pmod{11}$ ».`,
    r`**Étape 1 — Appliquer Fermat modulo $11$.**
$11$ est premier et $11 \nmid 3$, donc $3^{10} \equiv 1 \pmod{11}$.

**Étape 2 — Décomposer l'exposant $2024$.**
On effectue la division euclidienne :
$$2024 = 10 \times 202 + 4.$$
Ainsi
$$3^{2024} = (3^{10})^{202} \times 3^4 \equiv 3^4 = 81 \pmod{11}.$$

**Étape 3 — Réduire $81$ modulo $11$.**
$81 = 11 \times 7 + 4$, donc $3^{2024} \equiv 4 \pmod{11}$. Le reste est bien compris entre $0$ et $10$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2024}$ par $11$ est $\boxed{4}$.`,
    r`**Étape 1 — Réduire l'exposant modulo $12$.**
$13$ est premier et $13 \nmid 7$, donc $7^{12} \equiv 1 \pmod{13}$. Or
$$222 = 12 \times 18 + 6.$$
Donc
$$7^{222} = (7^{12})^{18} \times 7^6 \equiv 7^6 \pmod{13}.$$

**Étape 2 — Calculer $7^6$ modulo $13$.**
$7^2 = 49 \equiv 10$, donc $7^4 \equiv 100 \equiv 9$, puis $7^6 = 7^4 \times 7^2 \equiv 9 \times 10 = 90 \equiv 12 \pmod{13}$ (car $90 = 13 \times 6 + 12$). Autre méthode : $7^3 = 343 \equiv 5$, donc $7^6 \equiv 25 \equiv 12$.

**Étape 3 — Éliminer les autres propositions.**
Le reste est $12$, c'est-à-dire $-1$ modulo $13$. Les valeurs $1$, $7$ et $6$ ne conviennent pas : en particulier $7^6 \equiv -1 \not\equiv 1$, ce qui est cohérent avec $7^{12} \equiv 1$ et montre que l'ordre de $7$ modulo $13$ n'est pas $6$ mais $12$.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Appliquer Fermat modulo $11$.**
$11$ est premier et $11 \nmid 5$, donc $5^{10} \equiv 1 \pmod{11}$.

**Étape 2 — Réduire l'exposant $2025$.**
$$2025 = 10 \times 202 + 5.$$
D'où
$$5^{2025} = (5^{10})^{202} \times 5^5 \equiv 5^5 \pmod{11}.$$

**Étape 3 — Calculer $5^5$ modulo $11$.**
$5^2 = 25 \equiv 3$, $5^4 \equiv 9$, donc $5^5 \equiv 9 \times 5 = 45 \equiv 1 \pmod{11}$ (car $45 = 11 \times 4 + 1$). Le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2025}$ par $11$ est $\boxed{1}$.`,
    r`**Étape 1 — Expliquer la démarche de la démonstration.**
Le principe de la preuve est de comparer le produit $P = a \times 2a \times \cdots \times (p-1)a$ à $(p-1)!$. Les résidus modulo $p$ des nombres $a, 2a, \ldots, (p-1)a$ doivent être exactement les entiers $1, 2, \ldots, p-1$ dans un autre ordre ; il faut donc montrer qu'ils sont distincts et non nuls.

**Étape 2 — Justifier la distinction.**
Supposons $ia \equiv ja \pmod p$ avec $1 \le i < j \le p-1$. Alors $p \mid (j-i)a$. Comme $p$ est premier et $p \nmid a$, le lemme de Gauss (ou Euclide) donne $p \mid (j-i)$. Mais $0 < j-i \le p-2 < p$, ce qui est impossible. Les restes sont donc deux à deux distincts.

**Étape 3 — Justifier la non-nullité et éliminer les autres propositions.**
Aucun reste n'est nul : $p \mid ia$ entraînerait $p \mid a$ comme $p$ est premier et $1 \le i < p$, contrairement à l'hypothèse. Les propositions B, C et D ne sont pas les arguments corrects : $a$ n'a pas besoin d'être premier, $p$ peut valoir $2$, et des multiples distincts comme entiers peuvent avoir le même reste modulo $p$ (par exemple $5$ et $10$ modulo $5$).

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $p$ est premier, $p \nmid a$ et $0 < j-i < p$ pour $1 \le i < j \le p-1$. ».`,
    r`**Étape 1 — Réduire l'exposant modulo $10$.**
$11$ est premier et $11 \nmid 6$, donc $6^{10} \equiv 1 \pmod{11}$. Or
$$25 = 10 \times 2 + 5,$$
donc
$$6^{25} = (6^{10})^2 \times 6^5 \equiv 6^5 \pmod{11}.$$

**Étape 2 — Calculer $6^5$ modulo $11$.**
$6^2 = 36 \equiv 3$, $6^4 \equiv 9$, donc $6^5 \equiv 9 \times 6 = 54 \equiv 10 \pmod{11}$ (car $54 = 11 \times 4 + 10$). On peut vérifier autrement : $6 \equiv -5$, donc $6^5 \equiv -5^5 \equiv -1 \equiv 10$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne est $10$, qui est bien compris entre $0$ et $10$.

> **Conclusion.** Le reste de la division euclidienne de $6^{25}$ par $11$ est $\boxed{10}$.`,
    r`**Étape 1 — Réduire la base modulo $5$.**
On cherche le reste de $2^{3^{100}}$ modulo $5$. Le petit théorème de Fermat donne $2^4 \equiv 1 \pmod 5$ (car $5$ est premier et $5 \nmid 2$).

**Étape 2 — Réduire l'exposant $3^{100}$ modulo $4$.**
Comme $3 \equiv -1 \pmod 4$ et que $100$ est pair,
$$3^{100} \equiv (-1)^{100} = 1 \pmod 4.$$
Il existe donc un entier $k$ tel que $3^{100} = 4k + 1$.

**Étape 3 — Conclure.**
$$2^{3^{100}} = 2^{4k+1} = (2^4)^k \times 2 \equiv 1^k \times 2 = 2 \pmod 5.$$
Le reste est $2$.

> **Conclusion.** Le reste de la division euclidienne de $2^{3^{100}}$ par $5$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $17$.**
$17$ est premier et $17 \nmid 3$, donc $3^{16} \equiv 1 \pmod{17}$.

**Étape 2 — Décomposer l'exposant $2025$ par $16$.**
$$2025 = 16 \times 126 + 9 \qquad (16 \times 126 = 2016).$$
Ainsi
$$3^{2025} = (3^{16})^{126} \times 3^9 \equiv 3^9 \pmod{17}.$$

**Étape 3 — Calculer $3^9$ modulo $17$.**
$3^2 = 9$, $3^4 = 81 \equiv 13$, $3^8 \equiv 13^2 = 169 \equiv 16 \equiv -1 \pmod{17}$ (car $17 \times 9 = 153$ et $169 - 153 = 16$). Donc
$$3^9 = 3^8 \times 3 \equiv (-1) \times 3 = -3 \equiv 14 \pmod{17}.$$

> **Conclusion.** Le reste de la division euclidienne de $3^{2025}$ par $17$ est $\boxed{14}$.`,
    r`**Étape 1 — Énoncer le petit théorème de Fermat.**
Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$.

**Étape 2 — Passer à la contraposée.**
La contraposée de cette implication est : si $a^{p-1} \not\equiv 1 \pmod p$, alors l'hypothèse « $p \nmid a$ » est fausse, c'est-à-dire $p \mid a$. On peut donc en déduire que $p$ divise $a$.

**Étape 3 — Éliminer les autres propositions.**
B est le contraire de ce que l'on peut déduire. C est absurde : avec $p = 2$ et $a = 3$, on a $3^{2-1} = 3 \equiv 1 \pmod 2$, donc l'hypothèse de départ n'est même pas vérifiée. D ne découle pas de l'énoncé : avec $p = 5$ et $a = 10$, on a $10^4 \equiv 0 \not\equiv 1 \pmod 5$ et $5 \mid 10$, pourtant $a \ne 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $p \mid a$ ».`,
    r`**Étape 1 — Appliquer Fermat modulo $101$.**
$101$ est premier (il n'est divisible par aucun nombre premier $2$, $3$, $5$ ou $7$) et $101 \nmid 2$, donc
$$2^{100} \equiv 1 \pmod{101}.$$

**Étape 2 — Décomposer l'exposant $2024$.**
$$2024 = 100 \times 20 + 24.$$
Donc
$$2^{2024} = (2^{100})^{20} \times 2^{24} \equiv 2^{24} \pmod{101}.$$

**Étape 3 — Calculer $2^{24}$ modulo $101$.**
$2^{10} = 1\,024 = 101 \times 10 + 14 \equiv 14$. Alors $2^{20} \equiv 14^2 = 196 \equiv 95 \equiv -6 \pmod{101}$, et $2^{24} = 2^{20} \times 2^4 \equiv (-6) \times 16 = -96 \equiv 5 \pmod{101}$. On retrouve aussi $2^{24} \equiv 14^2 \times 16 = 3\,136 \equiv 5$ car $101 \times 31 = 3\,131$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2024}$ par $101$ est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser Fermat modulo $13$.**
$13$ est premier et $13 \nmid 3$, donc $3^{12} \equiv 1 \pmod{13}$.

**Étape 2 — Décomposer l'exposant $2025$.**
$$2025 = 12 \times 168 + 9 \qquad (12 \times 168 = 2016).$$
Donc
$$3^{2025} = (3^{12})^{168} \times 3^9 \equiv 3^9 \pmod{13}.$$

**Étape 3 — Calculer $3^9$ modulo $13$.**
On remarque $3^3 = 27 = 2 \times 13 + 1 \equiv 1 \pmod{13}$. Ainsi
$$3^9 = (3^3)^3 \equiv 1^3 = 1 \pmod{13}.$$
Le reste est donc $1$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2025}$ par $13$ est $\boxed{1}$.`,
  ],
  "2nde-arithmetique-p10-s3": [
    r`**Étape 1 — Calculer $4!$.**
Par définition,
$$4! = 1 \times 2 \times 3 \times 4 = 24.$$

**Étape 2 — Faire la division euclidienne par $5$.**
On a $24 = 5 \times 4 + 4$. Le reste est donc $4$, compris entre $0$ et $4$.

**Étape 3 — Vérifier avec le théorème de Wilson.**
Comme $5$ est premier, Wilson affirme $4! \equiv -1 \pmod 5$. Or $-1 \equiv 4 \pmod 5$, ce qui confirme le résultat. Les propositions $1$, $3$ et $0$ ne sont pas des restes possibles ici : $24 - 1 = 23$ et $24 - 3 = 21$ ne sont pas divisibles par $5$, et $24$ n'est pas divisible par $5$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Calculer $4! + 1$.**
On a $4! = 24$, donc
$$4! + 1 = 25.$$

**Étape 2 — Effectuer la division euclidienne par $5$.**
On écrit $25 = 5 \times 5 + 0$. Le reste est nul et le quotient vaut $5$.

**Étape 3 — Interpréter.**
Le fait que $5$ divise $4! + 1$ est exactement le théorème de Wilson pour $p = 5$ : $4! \equiv -1 \pmod 5$, donc $5 \mid (4! + 1)$. Le quotient cherché est donc bien $5$.

> **Conclusion.** Le quotient de la division euclidienne de $4! + 1$ par $5$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $6!$.**
On a
$$6! = 1 \times 2 \times 3 \times 4 \times 5 \times 6 = 720.$$

**Étape 2 — Faire la division euclidienne par $7$.**
On a $7 \times 103 = 721$, donc $720 = 7 \times 103 - 1 = 7 \times 102 + 6$. Le reste est $6$, ce qui donne $6! \equiv 6 \equiv -1 \pmod 7$.

**Étape 3 — Interpréter avec Wilson.**
$7$ est un nombre premier, donc le théorème de Wilson affirme précisément $(7-1)! = 6! \equiv -1 \pmod 7$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $5!$.**
On a
$$5! = 1 \times 2 \times 3 \times 4 \times 5 = 120.$$

**Étape 2 — Diviser par $7$.**
On calcule $7 \times 17 = 119$, donc $120 = 7 \times 17 + 1$. Le reste de la division euclidienne est $1$.

**Étape 3 — Contrôler par Wilson.**
Comme $7$ est premier, $6! \equiv -1 \pmod 7$. Or $6! = 6 \times 5! \equiv -1 \times 5! \pmod 7$, donc $-5! \equiv -1$, c'est-à-dire $5! \equiv 1 \pmod 7$. On retrouve bien le reste $1$.

> **Conclusion.** Le reste de la division euclidienne de $5!$ par $7$ est $\boxed{1}$.`,
    r`**Étape 1 — Tester la première et la deuxième proposition.**
- A : $3! = 6 = 4 \times 1 + 2$, donc $3! \equiv 2 \pmod 4$, alors que $-1 \equiv 3 \pmod 4$. A est fausse.
- B : $4! = 24 = 5 \times 5 - 1$, donc $4! \equiv -1 \pmod 5$. B est vraie (Wilson pour $p = 5$).

**Étape 2 — Tester la troisième proposition.**
$5! = 120$. Or $120$ est divisible par $2$ et par $3$, donc par $6$ : $5! \equiv 0 \pmod 6$, alors que $-1 \equiv 5 \pmod 6$. C est fausse, ce qui est cohérent avec le fait que $6$ n'est pas premier.

**Étape 3 — Tester la quatrième proposition.**
$6! = 720$ et $7 \times 103 = 721$, donc $6! \equiv -1 \pmod 7$. D est vraie (Wilson pour $p = 7$).

> **Conclusion.** Les bonnes réponses sont la proposition B : « $4! \equiv -1 \pmod 5$ » et la proposition D : « $6! \equiv -1 \pmod 7$ ».`,
    r`**Étape 1 — Appliquer le théorème de Wilson.**
Le nombre $11$ est premier. Donc
$$(11-1)! = 10! \equiv -1 \equiv 10 \pmod{11}.$$

**Étape 2 — Vérifier par le calcul.**
On a $10! = 3\,628\,800$. En calculant $11 \times 329\,891 = 3\,628\,801$, on obtient $10! = 11 \times 329\,891 - 1$, donc le reste de la division euclidienne de $10!$ par $11$ est $10$.

**Étape 3 — Conclure.**
Le reste est bien compris entre $0$ et $10$ et vaut $10$.

> **Conclusion.** Le reste de la division euclidienne de $10!$ par $11$ est $\boxed{10}$.`,
    r`**Étape 1 — Calculer $4!$.**
On a $4! = 24$.

**Étape 2 — Diviser par $7$.**
On a $7 \times 3 = 21$, donc $24 = 7 \times 3 + 3$. Le reste est $3$.

**Étape 3 — Éliminer les autres propositions.**
Le reste doit être compris entre $0$ et $6$. La valeur $2$ ne convient pas car $24 - 2 = 22$ n'est pas divisible par $7$ ; la valeur $6$ donnerait $24 - 6 = 18$, non divisible par $7$ ; la valeur $1$ donnerait $24 - 1 = 23$, non divisible par $7$. Seule la valeur $3$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Comprendre l'énoncé.**
L'énoncé affirme que pour tout entier $n \ge 4$ qui n'est pas premier, on a $(n-1)! \equiv 0 \pmod n$. Pour montrer que c'est faux, il suffit de trouver un entier $n \ge 4$ non premier qui ne vérifie pas cette congruence.

**Étape 2 — Tester le premier entier non premier supérieur ou égal à $4$.**
Prenons $n = 4$. Alors $(n-1)! = 3! = 6$, et $6 = 4 \times 1 + 2$, donc $3! \equiv 2 \pmod 4$. En particulier $3! \not\equiv 0 \pmod 4$.

**Étape 3 — Conclure.**
L'entier $n = 4$ est un contre-exemple : il n'est pas premier, mais $(4-1)! \equiv 2 \pmod 4$. L'affirmation générale est donc fausse. (Pour $n = 6$, en revanche, $5! = 120 = 6 \times 20 \equiv 0 \pmod 6$ ; l'exception est bien $n = 4$.)

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $9!$ et le diviser par $11$.**
On a $9! = 362\,880$. En calculant $11 \times 32\,989 = 362\,879$, on obtient
$$9! = 11 \times 32\,989 + 1,$$
donc $9! \equiv 1 \pmod{11}$.

**Étape 2 — Retrouver le résultat par Wilson.**
$11$ est premier, donc $10! \equiv -1 \pmod{11}$. Or $10! = 10 \times 9!$, donc
$$10 \times 9! \equiv -1 \pmod{11}.$$
Comme $10 \equiv -1 \pmod{11}$, cela donne $-9! \equiv -1$, soit $9! \equiv 1 \pmod{11}$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $9!$ par $11$ est $1$.

> **Conclusion.** Le reste de la division euclidienne de $9!$ par $11$ est $\boxed{1}$.`,
    r`**Étape 1 — Justifier les propositions A et B.**
- A est le sens direct du théorème de Wilson : si $p$ est premier, alors $(p-1)! \equiv -1 \pmod p$. A est vraie.
- B est la réciproque, également vraie d'après le théorème de Wilson : si $(p-1)! \equiv -1 \pmod p$, alors $p$ est premier. B est vraie.

**Étape 2 — Réfuter C.**
On a $3! = 6$ et $6 = 4 \times 1 + 2$, donc $3! \equiv 2 \pmod 4$. Or $-1 \equiv 3 \pmod 4$, donc $3! \not\equiv -1 \pmod 4$. De plus $4 = 2 \times 2$ n'est pas premier. C est fausse.

**Étape 3 — Vérifier D.**
$11$ est premier et, d'après Wilson, $10! \equiv -1 \pmod{11}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est premier, alors $(p-1)! \equiv -1 \pmod p$. », la proposition B : « Si $(p-1)! \equiv -1 \pmod p$, alors $p$ est premier. » et la proposition D : « $11$ est premier et $10! \equiv -1 \pmod{11}$. ».`,
    r`**Étape 1 — Appliquer le théorème de Wilson modulo $13$.**
Comme $13$ est premier,
$$12! \equiv -1 \pmod{13}.$$

**Étape 2 — Faire apparaître $10!$.**
On écrit $12! = 12 \times 11 \times 10!$. Or $12 \equiv -1$ et $11 \equiv -2 \pmod{13}$, donc
$$12 \times 11 \times 10! \equiv (-1) \times (-2) \times 10! = 2 \times 10! \pmod{13}.$$
Ainsi $2 \times 10! \equiv -1 \equiv 12 \pmod{13}$.

**Étape 3 — Multiplier par l'inverse de $2$ modulo $13$.**
Comme $2 \times 7 = 14 \equiv 1 \pmod{13}$, l'inverse de $2$ est $7$. Donc
$$10! \equiv 12 \times 7 = 84 \equiv 6 \pmod{13}$$
(car $84 = 13 \times 6 + 6$). On vérifie : $10! = 3\,628\,800 = 13 \times 279\,138 + 6$.

> **Conclusion.** Le reste de la division euclidienne de $10!$ par $13$ est $\boxed{6}$.`,
    r`**Étape 1 — Reconnaître un nombre premier.**
$17$ est un nombre premier : il n'est divisible ni par $2$, ni par $3$, ni par $5$, et $5^2 = 25 > 17$.

**Étape 2 — Appliquer le théorème de Wilson.**
Pour $p = 17$,
$$(17-1)! = 16! \equiv -1 \pmod{17}.$$
Le reste de la division euclidienne doit être compris entre $0$ et $16$ ; comme $-1 \equiv 17 - 1 = 16 \pmod{17}$, le reste est $16$.

**Étape 3 — Éliminer les autres propositions.**
$0$ est impossible car $17$ est premier et $17 \nmid 16!$. Les valeurs $1$ et $15$ ne conviennent pas : $16! + 1$ est divisible par $17$ (c'est l'énoncé de Wilson) mais $16! - 1$ et $16! - 15$ ne le sont pas.

> **Conclusion.** La bonne réponse est la proposition A : « $16$ ».`,
    r`**Étape 1 — Appliquer le théorème de Wilson modulo $11$.**
$11$ est premier, donc $10! \equiv -1 \pmod{11}$.

**Étape 2 — Faire apparaître $8!$.**
On écrit
$$10! = 10 \times 9 \times 8!.$$
Comme $10 \equiv -1$ et $9 \equiv -2 \pmod{11}$,
$$10 \times 9 \times 8! \equiv (-1) \times (-2) \times 8! = 2 \times 8! \pmod{11}.$$
Donc $2 \times 8! \equiv -1 \equiv 10 \pmod{11}$.

**Étape 3 — Multiplier par l'inverse de $2$ modulo $11$.**
L'entier $6$ est l'inverse de $2$ modulo $11$, car $2 \times 6 = 12 \equiv 1 \pmod{11}$. Ainsi
$$8! \equiv 10 \times 6 = 60 \equiv 5 \pmod{11}$$
(car $60 = 11 \times 5 + 5$). On vérifie : $8! = 40\,320 = 11 \times 3\,665 + 5$.

> **Conclusion.** Le reste de la division euclidienne de $8!$ par $11$ est $\boxed{5}$.`,
    r`**Étape 1 — Traiter le cas $p \ge 3$.**
Si $p$ est premier et $p \ge 3$, le théorème de Wilson donne
$$(p-1)! \equiv -1 \pmod p.$$
Or $(p-1)! = (p-1) \times (p-2)!$. Comme $p-1 \equiv -1 \pmod p$,
$$-(p-2)! \equiv -1 \pmod p,$$
donc en multipliant par $-1$ :
$$(p-2)! \equiv 1 \pmod p.$$

**Étape 2 — Traiter le cas $p = 2$.**
Pour $p = 2$, on a $p - 2 = 0$ et $0! = 1$ par convention, donc $(p-2)! = 1 \equiv 1 \pmod 2$. La formule reste valable.

**Étape 3 — Éliminer les autres propositions.**
La valeur $0$ ne convient pas (cela signifierait $p \mid (p-2)!$, impossible car $p$ est premier et tous les facteurs sont strictement inférieurs à $p$). La valeur $-1$ n'est pas non plus la bonne : par exemple pour $p = 5$, $(p-2)! = 3! = 6 \equiv 1 \pmod 5$. Enfin $p \equiv 0 \pmod p$ est faux.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : on a vu que $2 \times 8! \equiv -1 \pmod{11}$, donc $8! \equiv 5 \pmod{11}$. A est vraie ($8! = 40\,320 = 11 \times 3\,665 + 5$). On peut aussi vérifier directement : $8! = 1 \times 2 \times \cdots \times 8 = 40\,320$.
- B : $5! = 120 = 7 \times 17 + 1$, donc $5! \equiv 1 \pmod 7$. B est vraie.

**Étape 2 — Vérifier C.**
$9! = 362\,880 = 11 \times 32\,989 + 1$, donc $9! \equiv 1 \pmod{11}$. C est vraie. On le retrouve par Wilson : $10! = 10 \times 9! \equiv -9! \equiv -1 \pmod{11}$, d'où $9! \equiv 1$.

**Étape 3 — Réfuter D.**
$6! = 720$. Or $7 \times 103 = 721$, donc $6! \equiv -1 \equiv 6 \pmod 7$, et non $1$. D est fausse. En fait, c'est le théorème de Wilson qui donne $6! \equiv -1 \pmod 7$ puisque $7$ est premier.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $8! \equiv 5 \pmod{11}$ », la proposition B : « $5! \equiv 1 \pmod 7$ » et la proposition C : « $9! \equiv 1 \pmod{11}$ ».`,
    r`**Étape 1 — Tester $n = 4$ et $n = 5$.**
- $n = 4$ n'est pas premier et $3! = 6 = 4 \times 1 + 2$, donc $3! \equiv 2 \not\equiv 0 \pmod 4$. $n = 4$ ne convient pas : c'est l'exception.
- $n = 5$ est premier, donc il ne peut pas convenir (et d'ailleurs $4! \equiv -1 \pmod 5$).

**Étape 2 — Tester $n = 6$.**
$n = 6$ n'est pas premier et
$$5! = 120 = 6 \times 20,$$
donc $5! \equiv 0 \pmod 6$. L'entier $6$ convient.

**Étape 3 — Justifier que c'est le plus petit et comprendre le phénomène.**
Les entiers $n \ge 4$ inférieurs à $6$ sont $4$ et $5$, qui ont été écartés. Plus généralement, si $n = ab$ avec $2 \le a \le b \le n/2$ : lorsque $a < b$, les deux facteurs $a$ et $b$ sont distincts et inférieurs à $n$, donc $n \mid (n-1)!$ ; lorsque $a = b$, alors $n = a^2$ avec $a \ge 3$ et les deux entiers distincts $a$ et $2a$ sont inférieurs ou égaux à $n-1$, donc $2n = a \times 2a$ divise $(n-1)!$. Seul $n = 4$ échappe à cette règle.

> **Conclusion.** Le plus petit entier $n \ge 4$ non premier tel que $(n-1)! \equiv 0 \pmod n$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer le théorème de Wilson à $19$.**
$19$ est un nombre premier. Donc
$$(19-1)! = 18! \equiv -1 \pmod{19},$$
ce qui s'écrit $18! + 1 \equiv 0 \pmod{19}$, c'est-à-dire $19 \mid N$ avec $N = 18! + 1$. La proposition B est vraie.

**Étape 2 — Réfuter A et D.**
- A : $17$ est un facteur de $18!$ (car $17 \le 18$), donc $18! \equiv 0 \pmod{17}$ et $N = 18! + 1 \equiv 1 \pmod{17}$. Ainsi $17 \nmid N$.
- D : de même, $18$ divise $18!$, donc $18! \equiv 0 \pmod{18}$ et $N \equiv 1 \pmod{18}$. Ainsi $18 \nmid N$.

**Étape 3 — Réfuter C.**
Comme $19 \mid N$ et que $N = 18! + 1 > 19$, le nombre $N$ possède un diviseur strict $19$ : il n'est donc pas premier. C est fausse. (C'est le principe de la preuve d'Euclide de l'infinitude des nombres premiers.)

> **Conclusion.** La bonne réponse est la proposition B : « $19 \mid N$ ».`,
    r`**Étape 1 — Appliquer le théorème de Wilson modulo $23$.**
$23$ est premier, donc
$$22! \equiv -1 \pmod{23}.$$

**Étape 2 — Faire apparaître $20!$.**
On écrit $22! = 22 \times 21 \times 20!$. Or $22 \equiv -1$ et $21 \equiv -2 \pmod{23}$, donc
$$22 \times 21 \times 20! \equiv (-1) \times (-2) \times 20! = 2 \times 20! \pmod{23}.$$
Ainsi $2 \times 20! \equiv -1 \equiv 22 \pmod{23}$.

**Étape 3 — Conclure.**
On divise par $2$, qui est inversible modulo $23$ (son inverse est $12$ car $2 \times 12 = 24 \equiv 1$) :
$$20! \equiv 22 \times 12 \equiv (-1) \times 12 = -12 \equiv 11 \pmod{23}.$$
On vérifie : $2 \times 11 = 22 \equiv -1 \pmod{23}$. Le reste est bien compris entre $0$ et $22$.

> **Conclusion.** Le reste de la division euclidienne de $20!$ par $23$ est $\boxed{11}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
- A : c'est exactement le théorème de Wilson, valable pour tout nombre premier $p \ge 2$. Pour $p = 2$, $1! = 1 \equiv -1 \pmod 2$. A est vraie.
- B : $19$ est premier, donc Wilson donne $18! \equiv -1 \pmod{19}$, c'est-à-dire $19 \mid (18! + 1)$. B est vraie.
- D : $23$ est premier, donc $22! \equiv -1 \pmod{23}$, c'est-à-dire $23 \mid (22! + 1)$. D est vraie.

**Étape 2 — Réfuter C.**
On a $3! = 6$, donc $3! + 1 = 7$. Or $7 = 4 \times 1 + 3$, donc $4 \nmid (3! + 1)$. C est fausse. On peut aussi le voir par Wilson : $4$ n'est pas premier, donc on ne peut pas avoir $3! \equiv -1 \pmod 4$ (en fait $3! \equiv 2 \pmod 4$).

**Étape 3 — Conclure.**
Les assertions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout nombre premier $p \ge 2$, $(p-1)! \equiv -1 \pmod p$. », la proposition B : « $19 \mid (18! + 1)$. » et la proposition D : « $23 \mid (22! + 1)$. ».`,
    r`**Étape 1 — Factoriser $n$.**
Comme $n \ge 6$ n'est pas premier, on peut écrire $n = ab$ avec $2 \le a \le b$ et $a \le \sqrt{n}$ ; en particulier $b = n/a \le n/2$.

**Étape 2 — Distinguer deux cas.**
- Si $a < b$ : les entiers $a$ et $b$ sont distincts et tous deux strictement inférieurs à $n$ (car $a \ge 2$ et $b \le n/2 < n$). Ils figurent donc parmi les facteurs du produit $(n-1)! = 1 \times 2 \times \cdots \times (n-1)$. Ainsi $n = ab$ divise $(n-1)!$, soit $(n-1)! \equiv 0 \pmod n$.
- Si $a = b$ : alors $n = a^2$. Comme $n \ge 6$ et que $n = 4$ est exclu, on a $a \ge 3$. Les entiers $a$ et $2a$ sont distincts, et $2a \le a^2 - 1 = n - 1$ car $a^2 - 2a - 1 \ge 0$ pour $a \ge 3$. Ils figurent donc tous deux dans $(n-1)!$, et leur produit $2a^2 = 2n$ divise $(n-1)!$. En particulier $n$ divise $(n-1)!$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Dans tous les cas, $n \mid (n-1)!$, donc $(n-1)! \equiv 0 \pmod n$. Les valeurs $-1$, $1$ et $2$ modulo $n$ sont non nulles (car $n \ge 6$) et ne conviennent pas. C'est le prolongement de l'exception $n = 4$, où $3! = 6 \equiv 2 \pmod 4$.

> **Conclusion.** La bonne réponse est la proposition B : « $(n-1)! \equiv 0 \pmod n$ ».`,
  ],
  "2nde-arithmetique-p10-s4": [
    r`**Étape 1 — Énoncer le théorème des restes chinois.**
Si $m$ et $n$ sont premiers entre eux, le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ possède une unique solution modulo $mn$. Ici $m = 5$ et $n = 7$ sont premiers entre eux, donc l'unique solution est donnée modulo $5 \times 7 = 35$.

**Étape 2 — Trouver une solution explicite.**
Cherchons $x$ entre $0$ et $34$. Les nombres congrus à $2$ modulo $5$ sont $2$, $7$, $12$, $17$, $22$, $27$, $32$. On teste modulo $7$ : $2$, $7$, $12$, $17 = 7 \times 2 + 3$. Donc $x = 17$ convient : $17 \equiv 2 \pmod 5$ et $17 \equiv 3 \pmod 7$.

**Étape 3 — Éliminer les autres propositions.**
Modulo $12$, le système ne peut pas avoir de solution unique : $12$ n'est pas un multiple de $5$ ni de $7$. Modulo $5$, la seconde congruence disparaît. Modulo $70 = 2 \times 35$, la solution n'est pas unique (il y en a deux : $17$ et $52$). Le bon module est $35$.

> **Conclusion.** La bonne réponse est la proposition B : « $35$ ».`,
    r`**Étape 1 — Remplacer la première congruence.**
Un entier vérifiant $x \equiv 1 \pmod 3$ s'écrit $x = 1 + 3k$ avec $k \in \mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
La condition $x \equiv 2 \pmod 5$ devient $1 + 3k \equiv 2 \pmod 5$, soit $3k \equiv 1 \pmod 5$. Or $3 \times 2 = 6 \equiv 1 \pmod 5$, donc l'inverse de $3$ modulo $5$ est $2$ : $k \equiv 2 \times 1 = 2 \pmod 5$. Les entiers $k$ sont donc $k = 2 + 5t$, d'où
$$x = 1 + 3(2 + 5t) = 7 + 15t.$$

**Étape 3 — Prendre le plus petit positif.**
Pour $t = 0$, on obtient $x = 7$ ; pour $t < 0$, on obtient des entiers négatifs. Donc la plus petite solution strictement positive est $7$. On vérifie : $7 = 3 \times 2 + 1$ et $7 = 5 \times 1 + 2$.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 1 \pmod 3$ et $x \equiv 2 \pmod 5$ est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler le théorème des restes chinois.**
Soient $m$ et $n$ deux entiers premiers entre eux, et $a$, $b$ deux entiers. Le théorème des restes chinois affirme que le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ possède toujours des solutions, et qu'elles sont toutes congrues modulo $mn$.

**Étape 2 — Justifier par Bézout.**
Comme $\mathrm{PGCD}(m,n) = 1$, il existe des entiers $u$ et $v$ tels que $um + vn = 1$. En posant $x = a\,vn + b\,um$, on a modulo $m$ : $vn \equiv 1$ et $um \equiv 0$, donc $x \equiv a \pmod m$ ; modulo $n$ : $vn \equiv 0$ et $um \equiv 1$, donc $x \equiv b \pmod n$. Un tel $x$ existe donc toujours.

**Étape 3 — Conclure.**
L'existence est donc garantie pour tous $a$ et $b$ dès que $m$ et $n$ sont premiers entre eux. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer la première congruence.**
La condition $x \equiv 2 \pmod 3$ donne $x = 2 + 3k$ avec $k \in \mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On veut $2 + 3k \equiv 3 \pmod 4$, soit $3k \equiv 1 \pmod 4$. Comme $3 \equiv -1 \pmod 4$, cela donne $-k \equiv 1 \pmod 4$, c'est-à-dire $k \equiv -1 \equiv 3 \pmod 4$. Donc $k = 3 + 4t$ et
$$x = 2 + 3(3 + 4t) = 11 + 12t.$$

**Étape 3 — Prendre le plus petit positif.**
Pour $t = 0$, $x = 11$. On vérifie : $11 = 3 \times 3 + 2$, donc $11 \equiv 2 \pmod 3$, et $11 = 4 \times 2 + 3$, donc $11 \equiv 3 \pmod 4$. Les solutions suivantes sont $23$, $35$, \ldots : $11$ est bien la plus petite strictement positive.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 2 \pmod 3$ et $x \equiv 3 \pmod 4$ est $\boxed{11}$.`,
    r`**Étape 1 — Résoudre le système.**
On a $x \equiv 1 \pmod 4$, donc $x = 1 + 4k$. En reportant dans $x \equiv 2 \pmod 3$ : $1 + 4k \equiv 2 \pmod 3$, soit $k \equiv 1 \pmod 3$ (car $4 \equiv 1$). Donc $k = 1 + 3t$ et
$$x = 1 + 4(1 + 3t) = 5 + 12t.$$
Les solutions sont les entiers congrus à $5$ modulo $12$.

**Étape 2 — Tester chaque proposition.**
- $5$ : $5 = 4 \times 1 + 1$ et $5 = 3 \times 1 + 2$. A est vraie.
- $17$ : $17 = 12 + 5$, donc $17 \equiv 5 \pmod{12}$. B est vraie.
- $26$ : $26 = 4 \times 6 + 2$, donc $26 \equiv 2 \not\equiv 1 \pmod 4$. C est fausse.
- $41$ : $41 = 12 \times 3 + 5$, donc $41 \equiv 5 \pmod{12}$. D est vraie.

**Étape 3 — Conclure.**
Les entiers solutions parmi les propositions sont $5$, $17$ et $41$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $5$ », la proposition B : « $17$ » et la proposition D : « $41$ ».`,
    r`**Étape 1 — Remplacer la première congruence.**
$x \equiv 3 \pmod 7$ s'écrit $x = 3 + 7k$ avec $k \in \mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
La condition $x \equiv 4 \pmod 9$ devient $3 + 7k \equiv 4 \pmod 9$, soit $7k \equiv 1 \pmod 9$. Or $7 \times 4 = 28 = 9 \times 3 + 1$, donc $7 \times 4 \equiv 1 \pmod 9$ : l'inverse de $7$ modulo $9$ est $4$. Ainsi $k \equiv 4 \pmod 9$, d'où $k = 4 + 9t$ et
$$x = 3 + 7(4 + 9t) = 31 + 63t.$$

**Étape 3 — Prendre le plus petit positif.**
Pour $t = 0$, $x = 31$. On vérifie : $31 = 7 \times 4 + 3$ et $31 = 9 \times 3 + 4$. Les solutions suivantes sont $94$, $157$, \ldots : la plus petite est $31$.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 3 \pmod 7$ et $x \equiv 4 \pmod 9$ est $\boxed{31}$.`,
    r`**Étape 1 — Vérifier la compatibilité.**
On a $\mathrm{PGCD}(6,10) = 2$. La condition de compatibilité du système $x \equiv a \pmod m$, $x \equiv b \pmod n$ est que $\mathrm{PGCD}(m,n)$ divise $b - a$. Ici $b - a = 3 - 1 = 2$, qui est bien divisible par $2$ : des solutions existent. Le module de l'ensemble des solutions est $\mathrm{PPCM}(6,10) = 30$.

**Étape 2 — Résoudre le système.**
$x \equiv 1 \pmod 6$ s'écrit $x = 1 + 6k$. En reportant dans $x \equiv 3 \pmod{10}$ : $1 + 6k \equiv 3 \pmod{10}$, soit $6k \equiv 2 \pmod{10}$. En divisant par $2$ : $3k \equiv 1 \pmod 5$, donc $k \equiv 2 \pmod 5$ (car $3 \times 2 = 6 \equiv 1 \pmod 5$). Ainsi $k = 2 + 5t$ et $x = 1 + 6(2 + 5t) = 13 + 30t$.

**Étape 3 — Éliminer les autres propositions.**
L'ensemble des solutions est donc $x \equiv 13 \pmod{30}$ : la proposition A est vraie. La proposition B est trop restrictive (les solutions $13$ et $43$ sont congrues à $13$ modulo $30$ mais pas modulo $60$). Pour C : $7 \equiv 7 \not\equiv 3 \pmod{10}$. Pour D : $23 \equiv 5 \not\equiv 1 \pmod 6$.

> **Conclusion.** La bonne réponse est la proposition A : « $x \equiv 13 \pmod{30}$ ».`,
    r`**Étape 1 — Remplacer la première congruence.**
$x \equiv 2 \pmod 9$ donne $x = 2 + 9k$ avec $k \in \mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
La condition $x \equiv 5 \pmod{11}$ devient $2 + 9k \equiv 5 \pmod{11}$, soit $9k \equiv 3 \pmod{11}$. Comme $9 \times 5 = 45 = 11 \times 4 + 1$, l'inverse de $9$ modulo $11$ est $5$. Donc
$$k \equiv 5 \times 3 = 15 \equiv 4 \pmod{11}.$$

**Étape 3 — Revenir à $x$ et prendre le plus petit positif.**
On a $k = 4 + 11t$, donc $x = 2 + 9(4 + 11t) = 38 + 99t$. Pour $t = 0$, $x = 38$, qui est strictement positif ; pour $t < 0$, $x$ est négatif. On vérifie : $38 = 9 \times 4 + 2$ et $38 = 11 \times 3 + 5$.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 2 \pmod 9$ et $x \equiv 5 \pmod{11}$ est $\boxed{38}$.`,
    r`**Étape 1 — Résoudre le système.**
$x \equiv 4 \pmod 7$ s'écrit $x = 4 + 7k$. La seconde congruence donne $4 + 7k \equiv 1 \pmod 5$, soit $2k \equiv -3 \equiv 2 \pmod 5$ (car $7 \equiv 2$ et $4 \equiv 4$). Donc $k \equiv 1 \pmod 5$. Ainsi
$$x = 4 + 7(1 + 5t) = 11 + 35t.$$
L'ensemble des solutions est donc $x \equiv 11 \pmod{35}$.

**Étape 2 — Vérifier.**
$11 = 7 \times 1 + 4$ et $11 = 5 \times 2 + 1$ : $11$ convient bien.

**Étape 3 — Éliminer les autres propositions.**
A : $21 \equiv 0 \not\equiv 4 \pmod 7$, donc faux. C : le module $12$ n'est pas un multiple de $35$ ; $11$ n'est pas la seule classe, par exemple $46$ convient aussi mais $46 \not\equiv 4 \pmod{12}$. D : modulo $70$, les entiers $11$ et $46$ sont deux solutions distinctes, donc l'ensemble n'est pas $x \equiv 11 \pmod{70}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x \equiv 11 \pmod{35}$ ».`,
    r`**Étape 1 — Résoudre le système.**
$x \equiv 2 \pmod 5$ s'écrit $x = 2 + 5k$. En reportant dans $x \equiv 3 \pmod 8$ : $2 + 5k \equiv 3 \pmod 8$, soit $5k \equiv 1 \pmod 8$. Comme $5 \times 5 = 25 \equiv 1 \pmod 8$, l'inverse de $5$ modulo $8$ est $5$ : $k \equiv 5 \pmod 8$. Donc
$$x = 2 + 5(5 + 8t) = 27 + 40t.$$

**Étape 2 — Tester chaque entier.**
- $27 = 5 \times 5 + 2$ et $27 = 8 \times 3 + 3$ : A est vraie.
- $67 = 27 + 40 = 5 \times 13 + 2$ et $67 = 8 \times 8 + 3$ : B est vraie.
- $52 = 5 \times 10 + 2$, mais $52 = 8 \times 6 + 4 \not\equiv 3 \pmod 8$ : C est fausse.
- $91 = 5 \times 18 + 1 \not\equiv 2 \pmod 5$ : D est fausse.

**Étape 3 — Conclure.**
Les entiers qui conviennent sont $27$ et $67$, qui sont bien congrus à $27$ modulo $40$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $27$ » et la proposition B : « $67$ ».`,
    r`**Étape 1 — Combiner les congruences modulo $3$ et modulo $5$.**
$x \equiv 1 \pmod 3$ s'écrit $x = 1 + 3k$. En reportant dans $x \equiv 2 \pmod 5$ : $1 + 3k \equiv 2 \pmod 5$, soit $3k \equiv 1 \pmod 5$. L'inverse de $3$ modulo $5$ est $2$, donc $k \equiv 2 \pmod 5$, d'où
$$x = 1 + 3(2 + 5t) = 7 + 15t.$$

**Étape 2 — Combiner avec la congruence modulo $7$.**
On veut $7 + 15t \equiv 3 \pmod 7$. Comme $15 \equiv 1 \pmod 7$, cela donne $t \equiv 3 - 7 \equiv 3 \pmod 7$. Donc $t = 3 + 7s$ et
$$x = 7 + 15 \times 3 + 105s = 52 + 105s.$$
$3$, $5$ et $7$ étant premiers entre eux deux à deux, le module est bien $3 \times 5 \times 7 = 105$.

**Étape 3 — Vérifier et prendre le plus petit positif.**
Pour $s = 0$, $x = 52$. On contrôle : $52 = 3 \times 17 + 1$, $52 = 5 \times 10 + 2$, $52 = 7 \times 7 + 3$. Pour $s < 0$, $x$ est négatif. La plus petite solution strictement positive est donc $52$.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$ est $\boxed{52}$.`,
    r`**Étape 1 — Résoudre le système modulo $77$.**
$x \equiv 2 \pmod 7$ s'écrit $x = 2 + 7k$. En reportant dans $x \equiv 3 \pmod{11}$ : $2 + 7k \equiv 3 \pmod{11}$, soit $7k \equiv 1 \pmod{11}$. Or $7 \times 8 = 56 = 11 \times 5 + 1$, donc $k \equiv 8 \pmod{11}$. Ainsi
$$x = 2 + 7(8 + 11t) = 58 + 77t,$$
car $7$ et $11$ sont premiers entre eux.

**Étape 2 — Encadrer les solutions entre $1$ et $1\,000$.**
Les solutions sont les entiers $x = 58 + 77t$ avec $t \in \mathbb{Z}$. La condition $1 \le 58 + 77t \le 1\,000$ donne
$$-57 \le 77t \le 942, \qquad\text{soit}\qquad -0{,}74 \le t \le 12{,}23.$$
Comme $t$ est entier, $t \in \{0\,;\,1\,;\,\ldots\,;\,12\}$.

**Étape 3 — Compter et vérifier.**
Il y a $12 - 0 + 1 = 13$ valeurs de $t$, donc $13$ entiers. Le plus petit est $58$ (qui convient : $58 = 7 \times 8 + 2 = 11 \times 5 + 3$), le plus grand est $58 + 77 \times 12 = 982$, et le suivant serait $1\,059 > 1\,000$.

> **Conclusion.** La bonne réponse est la proposition B : « $13$ ».`,
    r`**Étape 1 — Combiner les congruences modulo $4$ et modulo $6$.**
$x \equiv 3 \pmod 4$ s'écrit $x = 3 + 4k$. La condition $x \equiv 5 \pmod 6$ donne $3 + 4k \equiv 5 \pmod 6$, soit $4k \equiv 2 \pmod 6$. En divisant par $2$ : $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$ (car $2 \times 2 = 4 \equiv 1 \pmod 3$). Ainsi $k = 2 + 3t$ et
$$x = 3 + 4(2 + 3t) = 11 + 12t.$$
On a donc $x \equiv 11 \pmod{12}$.

**Étape 2 — Combiner avec la congruence modulo $7$.**
On veut $11 + 12t \equiv 1 \pmod 7$, soit $4 + 5t \equiv 1 \pmod 7$, donc $5t \equiv -3 \equiv 4 \pmod 7$. L'inverse de $5$ modulo $7$ est $3$ (car $5 \times 3 = 15 \equiv 1$), donc $t \equiv 12 \equiv 5 \pmod 7$. On écrit $t = 5 + 7s$ :
$$x = 11 + 12 \times 5 + 84s = 71 + 84s.$$

**Étape 3 — Vérifier et prendre le plus petit positif.**
$71 = 4 \times 17 + 3 = 6 \times 11 + 5 = 7 \times 10 + 1$, donc $71$ vérifie les trois congruences. Pour $s = 0$, c'est la plus petite solution positive ($s = -1$ donnerait $-13$).

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 3 \pmod 4$, $x \equiv 5 \pmod 6$ et $x \equiv 1 \pmod 7$ est $\boxed{71}$.`,
    r`**Étape 1 — Établir le critère général.**
Soit $d = \mathrm{PGCD}(m,n)$. Si $x$ est solution, alors $m \mid (x-a)$ et $n \mid (x-b)$, donc $d$ divise $x-a$ et $x-b$, d'où $d \mid (b-a)$. Réciproquement, si $d \mid (b-a)$, on peut diviser les congruences par $d$ et appliquer le théorème des restes chinois aux modules $m/d$ et $n/d$, qui sont premiers entre eux. Le système est donc compatible si et seulement si $d \mid (b-a)$, c'est-à-dire $a \equiv b \pmod d$.

**Étape 2 — Appliquer avec $m = 12$ et $n = 18$.**
On a $\mathrm{PGCD}(12,18) = 6$. La condition est donc $6 \mid (b-a)$, autrement dit $a \equiv b \pmod 6$. La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B : $a \equiv b \pmod 2$ est nécessaire mais non suffisant ; prenons $a = 0$, $b = 2$ : $0 \equiv 2 \pmod 2$ pourtant $6 \nmid 2$, donc le système $x \equiv 0 \pmod{12}$, $x \equiv 2 \pmod{18}$ n'a pas de solution. C et D sont trop forts : avec $a = 0$ et $b = 6$, le système a pour solution $x = 24$ ($24 \equiv 0 \pmod{12}$ et $24 \equiv 6 \pmod{18}$) alors que $a \not\equiv b \pmod{12}$ et $a \not\equiv b \pmod{18}$.

> **Conclusion.** La bonne réponse est la proposition A : « $a \equiv b \pmod 6$ ».`,
    r`**Étape 1 — Rappeler le critère de compatibilité.**
Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ possède des solutions si et seulement si $\mathrm{PGCD}(m,n) \mid (b-a)$.

**Étape 2 — Tester les quatre propositions.**
- A : $m = 4$, $n = 6$, $\mathrm{PGCD}(4,6) = 2$ et $b - a = 3 - 1 = 2$ : $2 \mid 2$, compatible. Une solution est $x = 9$ ($9 = 4 \times 2 + 1 = 6 \times 1 + 3$).
- B : $m = 6$, $n = 9$, $\mathrm{PGCD}(6,9) = 3$ et $b - a = 5 - 2 = 3$ : $3 \mid 3$, compatible. Une solution est $x = 14$ ($14 = 6 \times 2 + 2 = 9 \times 1 + 5$).
- C : $m = 4$, $n = 6$, $\mathrm{PGCD}(4,6) = 2$ et $b - a = 2 - 1 = 1$ : $2 \nmid 1$, incompatible.

**Étape 3 — Tester D et conclure.**
D : $m = 6$, $n = 9$, $\mathrm{PGCD}(6,9) = 3$ et $b - a = 3 - 0 = 3$ : $3 \mid 3$, compatible. Une solution est $x = 12$ ($12 = 6 \times 2 = 9 \times 1 + 3$). Les systèmes compatibles sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \equiv 1 \pmod 4$ et $x \equiv 3 \pmod 6$ », la proposition B : « $x \equiv 2 \pmod 6$ et $x \equiv 5 \pmod 9$ » et la proposition D : « $x \equiv 0 \pmod 6$ et $x \equiv 3 \pmod 9$ ».`,
    r`**Étape 1 — Remplacer la première congruence.**
$x \equiv 13 \pmod{20}$ donne $x = 13 + 20k$. En reportant dans $x \equiv 7 \pmod{27}$ :
$$13 + 20k \equiv 7 \pmod{27}, \qquad\text{soit}\qquad 20k \equiv -6 \equiv 21 \pmod{27}.$$

**Étape 2 — Trouver l'inverse de $20$ modulo $27$.**
On applique l'algorithme d'Euclide :
$$27 = 1 \times 20 + 7, \qquad 20 = 2 \times 7 + 6, \qquad 7 = 1 \times 6 + 1.$$
En remontant : $1 = 7 - 6 = 7 - (20 - 2 \times 7) = 3 \times 7 - 20 = 3(27 - 20) - 20 = 3 \times 27 - 4 \times 20$. Donc $-4 \times 20 \equiv 1 \pmod{27}$, et l'inverse de $20$ est $-4 \equiv 23 \pmod{27}$.

**Étape 3 — Calculer $k$, puis $x$.**
$k \equiv 23 \times 21 = 483 \equiv 483 - 27 \times 17 = 24 \pmod{27}$. Donc $k = 24 + 27t$ et
$$x = 13 + 20 \times 24 + 20 \times 27t = 493 + 540t.$$
Vérification : $493 = 20 \times 24 + 13 = 27 \times 18 + 7$ (car $27 \times 18 = 486$). La plus petite solution strictement positive est donc $493$.

> **Conclusion.** Le plus petit entier strictement positif tel que $x \equiv 13 \pmod{20}$ et $x \equiv 7 \pmod{27}$ est $\boxed{493}$.`,
    r`**Étape 1 — Résoudre les deux premières congruences.**
Les modules $5$ et $7$ sont premiers entre eux. Résolvons $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$ : on a $x = 2 + 5k$ et $2 + 5k \equiv 3 \pmod 7$, donc $5k \equiv 1 \pmod 7$. L'inverse de $5$ modulo $7$ est $3$, donc $k \equiv 3 \pmod 7$ et $x \equiv 2 + 15 = 17 \pmod{35}$.

**Étape 2 — Combiner avec la congruence modulo $8$.**
On écrit $x = 17 + 35t$. La condition $x \equiv 4 \pmod 8$ devient $17 + 35t \equiv 4 \pmod 8$, soit $1 + 3t \equiv 4 \pmod 8$, donc $3t \equiv 3 \pmod 8$, d'où $t \equiv 1 \pmod 8$. Ainsi
$$x = 17 + 35(1 + 8s) = 52 + 280s.$$
Les modules $5$, $7$ et $8$ sont premiers entre eux deux à deux, et $5 \times 7 \times 8 = 280$.

**Étape 3 — Compter les solutions dans $[0\,;\,840[$.**
Les solutions sont les entiers congrus à $52$ modulo $280$, donc $52$, $52 + 280 = 332$ et $52 + 560 = 612$, et la suivante $892$ dépasse $840$. Il y a donc $3$ solutions (ce qui est cohérent avec $840 = 3 \times 280$). On vérifie que $52 \equiv 2 \pmod 5$, $52 \equiv 3 \pmod 7$ et $52 \equiv 4 \pmod 8$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Combiner les congruences modulo $3$ et modulo $5$.**
$x \equiv 1 \pmod 3$ donne $x = 1 + 3k$, et $1 + 3k \equiv 2 \pmod 5$ donne $3k \equiv 1 \pmod 5$, soit $k \equiv 2 \pmod 5$. Donc $x = 1 + 3(2 + 5t) = 7 + 15t$, c'est-à-dire $x \equiv 7 \pmod{15}$.

**Étape 2 — Combiner avec la congruence modulo $7$.**
On a $7 + 15t \equiv 3 \pmod 7$, soit $15t \equiv -4 \equiv 3 \pmod 7$. Comme $15 \equiv 1 \pmod 7$, $t \equiv 3 \pmod 7$, donc $x = 7 + 15(3 + 7s) = 52 + 105s$.

**Étape 3 — Combiner avec la congruence modulo $11$.**
On a $52 + 105t \equiv 4 \pmod{11}$. Or $52 \equiv 8$ et $105 \equiv 6 \pmod{11}$, donc $8 + 6t \equiv 4 \pmod{11}$, soit $6t \equiv -4 \equiv 7 \pmod{11}$. L'inverse de $6$ modulo $11$ est $2$ ($6 \times 2 = 12 \equiv 1$), donc $t \equiv 14 \equiv 3 \pmod{11}$. Pour $t = 3$ :
$$N = 52 + 105 \times 3 = 52 + 315 = 367.$$
On vérifie : $367 = 3 \times 122 + 1 = 5 \times 73 + 2 = 7 \times 52 + 3 = 11 \times 33 + 4$. C'est la plus petite solution positive, le module complet étant $3 \times 5 \times 7 \times 11 = 1\,155$.

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{367}$.`,
    r`**Étape 1 — Remplacer la première congruence.**
$x \equiv 2 \pmod 6$ s'écrit $x = 2 + 6k$. En reportant dans $x \equiv 5 \pmod 9$ : $2 + 6k \equiv 5 \pmod 9$, soit $6k \equiv 3 \pmod 9$.

**Étape 2 — Simplifier et résoudre.**
Les trois nombres $6$, $3$ et $9$ sont divisibles par $3$ : en divisant par $3$, on obtient $2k \equiv 1 \pmod 3$. L'inverse de $2$ modulo $3$ est $2$, donc $k \equiv 2 \pmod 3$. On écrit $k = 2 + 3t$ :
$$x = 2 + 6(2 + 3t) = 14 + 18t.$$
Les solutions sont donc les entiers congrus à $14$ modulo $18$ (le module est $\mathrm{PPCM}(6,9) = 18$). On vérifie : $14 = 6 \times 2 + 2 = 9 \times 1 + 5$.

**Étape 3 — Éliminer les autres propositions.**
A : $x \equiv 5 \pmod{18}$ donne $5 \equiv 5 \not\equiv 2 \pmod 6$, faux. B : le module de l'ensemble des solutions est $18$ et non $54$ ; par exemple $32$ est solution ($32 \equiv 2 \pmod 6$, $32 \equiv 5 \pmod 9$) mais $32 \not\equiv 14 \pmod{54}$. C : $x \equiv 2 \pmod{18}$ donne $2 \equiv 2 \not\equiv 5 \pmod 9$, faux. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x \equiv 14 \pmod{18}$ ».`,
    r`**Étape 1 — Résoudre le système.**
$x \equiv 1 \pmod 3$ et $x \equiv 2 \pmod 5$ donnent, comme pour les questions précédentes, $x = 1 + 3k$ puis $3k \equiv 1 \pmod 5$, donc $k \equiv 2 \pmod 5$ et $x \equiv 7 \pmod{15}$. En reportant $x = 7 + 15t$ dans $x \equiv 3 \pmod 7$ : $7 + 15t \equiv 3 \pmod 7$, soit $t \equiv 3 \pmod 7$ (car $15 \equiv 1$). Donc
$$x = 7 + 15(3 + 7s) = 52 + 105s.$$
Les solutions sont les entiers congrus à $52$ modulo $105$.

**Étape 2 — Tester les quatre propositions.**
- $52$ : c'est la forme générale avec $s = 0$. A est vraie.
- $157 = 52 + 105$ : $s = 1$. B est vraie.
- $262 = 52 + 2 \times 105$ : $s = 2$. C est vraie.
- $104 = 3 \times 34 + 2$, donc $104 \equiv 2 \not\equiv 1 \pmod 3$. D est fausse.

**Étape 3 — Conclure.**
Les entiers qui vérifient les trois congruences sont $52$, $157$ et $262$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $52$ », la proposition B : « $157$ » et la proposition C : « $262$ ».`,
  ],
  "2nde-arithmetique-p10-s5": [
    r`**Étape 1 — Calculer $2^4$.**
On a $2^4 = 16$.

**Étape 2 — Retrancher $1$.**
$$2^4 - 1 = 16 - 1 = 15.$$

**Étape 3 — Éliminer les autres propositions et interpréter.**
Les valeurs $7$, $16$ et $17$ ne conviennent pas : $2^4 + 1 = 17$ et non $2^4 - 1$, $2^4 = 16$ est la puissance elle-même, et $7 = 2^3 - 1$ correspond à l'exposant $3$. On remarque aussi que $15 = 3 \times 5$ est composé, ce qui est cohérent avec le fait que $4 = 2 \times 2$ n'est pas premier.

> **Conclusion.** La bonne réponse est la proposition B : « $15$ ».`,
    r`**Étape 1 — Calculer $2^6 - 1$.**
On a $2^6 = 64$, donc $2^6 - 1 = 63$.

**Étape 2 — Diviser par $7$.**
On a $63 = 7 \times 9$, donc $63 \equiv 0 \pmod 7$. Le reste de la division euclidienne est $0$.

**Étape 3 — Interpréter par la factorisation.**
Comme $6 = 2 \times 3$, on peut poser $X = 2^2 = 4$ et écrire $2^6 - 1 = X^3 - 1 = (X - 1)(X^2 + X + 1) = 3 \times 21 = 63$. Le facteur $X - 1 = 2^2 - 1 = 3$ et le facteur $21 = 3 \times 7$ font apparaître $7 = 2^3 - 1$ : l'exposant $6$ étant multiple de $3$, $7$ divise $2^6 - 1$.

> **Conclusion.** Le reste de la division euclidienne de $2^6 - 1$ par $7$ est $\boxed{0}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $n \ge 2$ n'est pas premier, alors $n = ab$ avec deux entiers $a \ge 2$ et $b \ge 2$.

**Étape 2 — Factoriser $2^n - 1$.**
En posant $X = 2^a$, on a $2^n - 1 = X^b - 1$. D'après l'identité remarquable
$$X^b - 1 = (X - 1)\big(X^{b-1} + X^{b-2} + \cdots + X + 1\big),$$
donc
$$2^n - 1 = (2^a - 1)\big(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1\big).$$
Les deux facteurs sont des entiers : le premier vaut au moins $2^2 - 1 = 3$, et le second est une somme contenant au moins deux termes dont le premier vaut $1$, donc il vaut au moins $2$. Ainsi $2^n - 1$ possède un diviseur strict autre que $1$ : il n'est pas premier.

**Étape 3 — Conclure.**
La contraposée est exactement ce qu'on vient de démontrer : si $n$ n'est pas premier, alors $2^n - 1$ n'est pas premier. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester la plus petite valeur de $n$.**
Pour $n = 2$, on obtient $2^2 - 1 = 4 - 1 = 3$. Or $3$ est un nombre premier : ses seuls diviseurs positifs sont $1$ et $3$.

**Étape 2 — Vérifier que c'est bien le plus petit.**
La condition $n \ge 2$ impose de commencer à $n = 2$. Il n'y a donc aucune valeur plus petite à tester. Pour $n = 3$, on obtiendrait $2^3 - 1 = 7$, qui est plus grand.

**Étape 3 — Conclure.**
Le plus petit nombre premier de la forme $2^n - 1$ avec $n \ge 2$ est donc $3 = 2^2 - 1$. On l'appelle le premier nombre premier de Mersenne (avec $n = 2$).

> **Conclusion.** Le plus petit nombre premier de la forme $2^n - 1$ avec $n \ge 2$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les quatre nombres.**
- $2^2 - 1 = 4 - 1 = 3$.
- $2^3 - 1 = 8 - 1 = 7$.
- $2^4 - 1 = 16 - 1 = 15$.
- $2^5 - 1 = 32 - 1 = 31$.

**Étape 2 — Tester la primalité de chacun.**
- $3$ est premier : A est vraie.
- $7$ est premier (non divisible par $2$ ni par $3$) : B est vraie.
- $15 = 3 \times 5$ est composé : C est fausse, ce qui est cohérent avec le fait que $4 = 2 \times 2$ n'est pas premier.
- $31$ est premier (non divisible par $2$, $3$ ni $5$, et $5^2 = 25 < 31 < 7^2$) : D est vraie.

**Étape 3 — Conclure.**
Les nombres premiers parmi les propositions sont $2^2 - 1$, $2^3 - 1$ et $2^5 - 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^2 - 1$ », la proposition B : « $2^3 - 1$ » et la proposition D : « $2^5 - 1$ ».`,
    r`**Étape 1 — Traduire la condition.**
$7 \mid (2^n - 1)$ signifie $2^n \equiv 1 \pmod 7$.

**Étape 2 — Tester les valeurs de $n$ à partir de $2$.**
- $n = 2$ : $2^2 = 4 \equiv 4 \not\equiv 1 \pmod 7$.
- $n = 3$ : $2^3 = 8 = 7 \times 1 + 1 \equiv 1 \pmod 7$.

**Étape 3 — Conclure et vérifier.**
La plus petite valeur qui convient est $n = 3$ : en effet $2^3 - 1 = 7$ est divisible par $7$. Les valeurs suivantes qui conviennent sont $n = 6$, $n = 9$, \ldots (les multiples de $3$), car $2^3 \equiv 1$ entraîne $2^{3k} \equiv 1$.

> **Conclusion.** Le plus petit entier $n \ge 2$ tel que $7 \mid (2^n - 1)$ est $\boxed{3}$.`,
    r`**Étape 1 — Écrire $2^9 - 1$ comme une différence de cubes.**
On a $9 = 3 \times 3$ et $2^9 = (2^3)^3 = 8^3$. Donc, avec $X = 8$,
$$2^9 - 1 = X^3 - 1 = (X - 1)(X^2 + X + 1) = (2^3 - 1)(2^6 + 2^3 + 1).$$

**Étape 2 — Calculer les deux facteurs.**
$2^3 - 1 = 8 - 1 = 7$ et $2^6 + 2^3 + 1 = 64 + 8 + 1 = 73$. Donc
$$2^9 - 1 = 7 \times 73 = 511.$$
Comme $7 \ge 2$ et $73 \ge 2$, le nombre $2^9 - 1$ est composé : la proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
$2^9 - 1 = 511$ est impair, donc B est faux. $511 = 5 \times 102 + 1$, donc $5 \nmid 511$ : C est faux. Enfin, $9$ est impair, mais $2^3 - 1 = 7$ est premier, donc la parité de $9$ n'empêche pas la primalité : D n'est pas une justification valable. La raison correcte est que $9$ n'est pas premier.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $9$ n'est pas premier et $2^9 - 1 = (2^3)^3 - 1$ est divisible par $2^3 - 1 = 7$. ».`,
    r`**Étape 1 — Calculer $2^{11} - 1$.**
On a $2^{11} = 2\,048$, donc $2^{11} - 1 = 2\,047$.

**Étape 2 — Tester les nombres premiers jusqu'à $\sqrt{2\,047}$.**
Comme $45^2 = 2\,025$ et $46^2 = 2\,116$, il suffit de tester les nombres premiers jusqu'à $43$ :
- $3$ : $2 + 0 + 4 + 7 = 13$, non divisible par $3$ ;
- $5$ : $2\,047$ ne se termine ni par $0$ ni par $5$ ;
- $7$ : $7 \times 292 = 2\,044$, reste $3$ ;
- $11$ : $11 \times 186 = 2\,046$, reste $1$ ;
- $13$ : $13 \times 157 = 2\,041$, reste $6$ ;
- $17$ : $17 \times 120 = 2\,040$, reste $7$ ;
- $19$ : $19 \times 107 = 2\,033$, reste $14$.

**Étape 3 — Tester $23$ et conclure.**
$23 \times 89 = 23 \times 90 - 23 = 2\,070 - 23 = 2\,047$. Donc $2\,047 = 23 \times 89$, et le plus petit diviseur premier est $23$.

> **Conclusion.** Le plus petit diviseur premier de $2^{11} - 1$ est $\boxed{23}$.`,
    r`**Étape 1 — Rappeler le critère de Mersenne.**
Si $n \ge 2$ n'est pas premier, alors $2^n - 1$ n'est pas premier. Par contraposée : si $2^n - 1$ est premier (avec $n \ge 2$), alors $n$ est premier. La proposition A est donc vraie.

**Étape 2 — Éliminer B et C.**
B et C sont faux : $n = 2$ est pair et $2^2 - 1 = 3$ est premier, tandis que $n = 3$ est impair et $2^3 - 1 = 7$ est premier. La parité de $n$ n'est donc pas la bonne condition.

**Étape 3 — Éliminer D.**
D est faux : $n = 3$ donne $2^3 - 1 = 7$ premier, $n = 5$ donne $2^5 - 1 = 31$ premier, et $n = 7$ donne $2^7 - 1 = 127$ premier. Le théorème n'impose pas $n = 2$ ; il affirme seulement que $n$ est premier.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ est premier ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : $2^4 - 1 = 16 - 1 = 15 = 3 \times 5$. A est vraie.
- B : $2^6 - 1 = 64 - 1 = 63 = 9 \times 7$, donc $63$ est divisible par $9$. B est vraie.

**Étape 2 — Réfuter C.**
$2^{10} - 1 = 1\,024 - 1 = 1\,023$. Or $10 = 2 \times 5$ n'est pas premier, donc $2^{10} - 1$ est divisible par $2^2 - 1 = 3$ (et aussi par $2^5 - 1 = 31$). En effet $1\,023 = 3 \times 341 = 3 \times 11 \times 31$ : le nombre est composé. C est fausse.

**Étape 3 — Vérifier D.**
$2^3 - 1 = 8 - 1 = 7$, qui est premier (non divisible par $2$ ni par $3$). D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^4 - 1 = 3 \times 5$ », la proposition B : « $2^6 - 1 = 63$ est divisible par $9$ » et la proposition D : « $2^3 - 1 = 7$ est premier ».`,
    r`**Étape 1 — Factoriser $2^{12} - 1$.**
Comme $12 = 2 \times 6$, on peut écrire $2^{12} - 1 = (2^6)^2 - 1 = (2^6 - 1)(2^6 + 1)$.

**Étape 2 — Décomposer chaque facteur.**
$2^6 - 1 = 63 = 9 \times 7 = 3^2 \times 7$. $2^6 + 1 = 65 = 5 \times 13$. Donc
$$2^{12} - 1 = 4\,095 = 3^2 \times 5 \times 7 \times 13.$$

**Étape 3 — Identifier le plus grand diviseur premier.**
Les diviseurs premiers sont $3$, $5$, $7$ et $13$. Le plus grand est $13$. On vérifie : $4\,095 = 13 \times 315 = 13 \times 9 \times 35$.

> **Conclusion.** Le plus grand diviseur premier de $2^{12} - 1$ est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser la factorisation issue de $15 = 3 \times 5$.**
En posant $X = 2^3 = 8$, on a $2^{15} - 1 = X^5 - 1 = (X - 1)(X^4 + X^3 + X^2 + X + 1)$. Donc
$$2^{15} - 1 = 7 \times (8^4 + 8^3 + 8^2 + 8 + 1).$$

**Étape 2 — Calculer le second facteur.**
$8^4 = 4\,096$, $8^3 = 512$, $8^2 = 64$, donc la somme vaut $4\,096 + 512 + 64 + 8 + 1 = 4\,681$. On a ainsi
$$2^{15} - 1 = 32\,767 = 7 \times 4\,681.$$

**Étape 3 — Factoriser $4\,681$ et compter.**
On remarque $4\,681 = 31 \times 151$ (car $31 \times 150 = 4\,650$ et $4\,681 = 4\,650 + 31$). Les nombres $7$, $31$ et $151$ sont premiers : $151$ n'est divisible par aucun premier $2$, $3$, $5$, $7$ ou $11$, et $13^2 > 151$. Donc $2^{15} - 1 = 7 \times 31 \times 151$ possède exactement $3$ facteurs premiers distincts.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Traduire la condition.**
$31 \mid (2^n - 1)$ équivaut à $2^n \equiv 1 \pmod{31}$.

**Étape 2 — Tester les valeurs de $n$ à partir de $2$.**
- $n = 2$ : $2^2 = 4 \not\equiv 1 \pmod{31}$.
- $n = 3$ : $2^3 = 8 \not\equiv 1 \pmod{31}$.
- $n = 4$ : $2^4 = 16 \not\equiv 1 \pmod{31}$.
- $n = 5$ : $2^5 = 32 = 31 + 1 \equiv 1 \pmod{31}$.

**Étape 3 — Conclure et vérifier.**
La plus petite valeur est $n = 5$ : en effet $2^5 - 1 = 31$ est bien divisible par $31$. Les valeurs suivantes sont les multiples de $5$, car $2^5 \equiv 1 \pmod{31}$.

> **Conclusion.** Le plus petit entier $n \ge 2$ tel que $31 \mid (2^n - 1)$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $2^{11} - 1$.**
On a $2^{11} = 2\,048$, donc $2^{11} - 1 = 2\,047$.

**Étape 2 — Tester la divisibilité par $23$.**
On calcule $23 \times 89 = 2\,047$ (car $23 \times 90 = 2\,070$ et $2\,070 - 23 = 2\,047$). Donc $2\,047 = 23 \times 89$ est composé : la proposition B est vraie, et le nombre n'est pas premier.

**Étape 3 — Éliminer les autres propositions.**
- $2\,047$ n'est pas premier : A est fausse. C'est le contre-exemple classique montrant que la réciproque du critère de Mersenne est fausse : $11$ est premier mais $2^{11} - 1$ est composé.
- $2\,047 = 11 \times 186 + 1$, donc $11 \nmid 2\,047$ : C est fausse.
- $2\,047 = 13 \times 157 + 6$, donc $13 \nmid 2\,047$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « est divisible par $23$ ».`,
    r`**Étape 1 — Étudier les deux premiers nombres.**
- $2^8 - 1$ : comme $8 = 2 \times 4$, $2^8 - 1$ est divisible par $2^4 - 1 = 15$. En effet $2^8 - 1 = 255 = 3 \times 5 \times 17$ : composé. A est vraie.
- $2^9 - 1$ : comme $9 = 3 \times 3$, $2^9 - 1 = (2^3 - 1)(2^6 + 2^3 + 1) = 7 \times 73 = 511$ : composé. B est vraie.

**Étape 2 — Étudier le troisième nombre.**
$2^{11} - 1 = 2\,047 = 23 \times 89$ : composé. C est vraie. C'est le contre-exemple montrant que la réciproque du critère de Mersenne est fausse.

**Étape 3 — Étudier le quatrième nombre.**
$2^{13} - 1 = 8\,192 - 1 = 8\,191$. Ce nombre est premier : c'est le nombre premier de Mersenne $M_{13}$. Il n'est divisible par aucun nombre premier inférieur ou égal à $\sqrt{8\,191} \approx 90{,}5$. Donc $2^{13} - 1$ n'est pas composé : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^8 - 1$ », la proposition B : « $2^9 - 1$ » et la proposition C : « $2^{11} - 1$ ».`,
    r`**Étape 1 — Factoriser $2^{20} - 1$ par différence de carrés.**
$$2^{20} - 1 = (2^{10})^2 - 1 = (2^{10} - 1)(2^{10} + 1) = 1\,023 \times 1\,025.$$

**Étape 2 — Décomposer les deux facteurs.**
- $1\,023 = 3 \times 341 = 3 \times 11 \times 31$ (on vérifie $3 \times 11 \times 31 = 33 \times 31 = 1\,023$).
- $1\,025 = 25 \times 41 = 5^2 \times 41$ (car $25 \times 41 = 1\,025$).

**Étape 3 — Identifier le plus grand diviseur premier.**
On obtient $2^{20} - 1 = 3 \times 5^2 \times 11 \times 31 \times 41$. Les diviseurs premiers sont $3$, $5$, $11$, $31$ et $41$ : le plus grand est $41$. On vérifie que $41$ est premier (non divisible par $2$, $3$, $5$ et $7$).

> **Conclusion.** Le plus grand diviseur premier de $2^{20} - 1$ est $\boxed{41}$.`,
    r`**Étape 1 — Poser $X = 2^a$.**
Comme $n = ab$, on a $2^n = 2^{ab} = (2^a)^b = X^b$. Donc
$$2^n - 1 = X^b - 1.$$

**Étape 2 — Utiliser l'identité remarquable.**
$$X^b - 1 = (X - 1)\big(X^{b-1} + X^{b-2} + \cdots + X + 1\big).$$
En remplaçant $X$ par $2^a$, le premier facteur est $2^a - 1$. Donc $2^n - 1$ est divisible par $2^a - 1$ : la proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
Le second facteur est $2^{a(b-1)} + \cdots + 2^a + 1$, qui n'est pas $2^a + 1$ ni $2^b + 1$ en général. Par exemple pour $n = 6$ et $a = 2$, $b = 3$ : $2^6 - 1 = 63$ est divisible par $2^2 - 1 = 3$ et par $2^3 - 1 = 7$, mais $2^2 + 1 = 5$ ne divise pas $63$. Enfin $2^{ab} + 1 = 2^n + 1 > 2^n - 1 > 0$ ne peut pas diviser $2^n - 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $2^a - 1$ ».`,
    r`**Étape 1 — Lister les exposants premiers jusqu'à $20$.**
Les nombres premiers $n \le 20$ sont $2$, $3$, $5$, $7$, $11$, $13$, $17$ et $19$. D'après le critère de Mersenne, seuls ces exposants peuvent donner $2^n - 1$ premier.

**Étape 2 — Tester chacun d'eux.**
- $2^2 - 1 = 3$ : premier.
- $2^3 - 1 = 7$ : premier.
- $2^5 - 1 = 31$ : premier.
- $2^7 - 1 = 127$ : premier.
- $2^{11} - 1 = 2\,047 = 23 \times 89$ : composé.
- $2^{13} - 1 = 8\,191$ : premier.
- $2^{17} - 1 = 131\,071$ : premier.
- $2^{19} - 1 = 524\,287$ : premier.

**Étape 3 — Compter.**
Les exposants qui conviennent sont $2$, $3$, $5$, $7$, $13$, $17$ et $19$, soit $7$ valeurs. (Les nombres $8\,191$, $131\,071$ et $524\,287$ sont les nombres premiers de Mersenne classiques $M_{13}$, $M_{17}$ et $M_{19}$.)

> **Conclusion.** Il y a $\boxed{7}$ entiers $n \le 20$ tels que $n$ soit premier et $2^n - 1$ soit premier.`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
La somme s'écrit $S = 1 + 8 + 8^2 + 8^3 + 8^4$ avec $X = 8 = 2^3$. C'est la somme des cinq premiers termes de la suite géométrique de raison $8$ et de premier terme $1$.

**Étape 2 — Utiliser la factorisation de $X^5 - 1$.**
On sait que $X^5 - 1 = (X - 1)(X^4 + X^3 + X^2 + X + 1)$, donc
$$S = \frac{X^5 - 1}{X - 1} = \frac{8^5 - 1}{7} = \frac{2^{15} - 1}{7}.$$

**Étape 3 — Calculer.**
$2^{15} = 32\,768$, donc $2^{15} - 1 = 32\,767$ et
$$S = \frac{32\,767}{7} = 4\,681.$$
On vérifie par addition directe : $1 + 8 + 64 + 512 + 4\,096 = 4\,681$.

> **Conclusion.** La bonne réponse est la proposition D : « $4\,681$ ».`,
    r`**Étape 1 — Étudier $2^5 - 1$ et $2^7 - 1$.**
- $2^5 - 1 = 31$ : c'est un nombre premier (non divisible par $2$, $3$ ni $5$, et $7^2 > 31$). A est vraie.
- $2^7 - 1 = 127$ : c'est un nombre premier (non divisible par $2$, $3$, $5$, $7$ ni $11$, et $13^2 = 169 > 127$). B est vraie.

**Étape 2 — Étudier $2^{11} - 1$.**
$2^{11} - 1 = 2\,047 = 23 \times 89$ : c'est un nombre composé, car $11$ est premier mais la réciproque du critère de Mersenne est fausse. C est fausse.

**Étape 3 — Étudier $2^{13} - 1$.**
$2^{13} - 1 = 8\,191$ est un nombre premier (nombre de Mersenne $M_{13}$) : il n'a aucun diviseur premier inférieur ou égal à $90$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^5 - 1$ », la proposition B : « $2^7 - 1$ » et la proposition D : « $2^{13} - 1$ ».`,
  ],
  "2nde-arithmetique-p11-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour $b \neq 0$, on dit que $b$ divise $a$, et on note $b \mid a$, lorsqu'il existe un entier $k$ tel que $a = kb$.

**Étape 2 — Éliminer les autres propositions.**
B correspond à $a \mid b$ et non à $b \mid a$. C et D ajoutent ou retranchent une constante : ils ne traduisent pas « $a$ est un multiple entier de $b$ ».

**Étape 3 — Conclure.**
La définition est exactement $a = kb$ avec $k \in \mathbb{Z}$.

> **Conclusion.** La bonne réponse est la proposition A : « $a = kb$ ».`,
    r`**Étape 1 — Utiliser l'égalité donnée.**
On cherche $k \in \mathbb{Z}$ tel que $42 = 7k$.

**Étape 2 — Isoler $k$.**
En divisant les deux membres par $7$ :
$$k = \frac{42}{7} = 6.$$

**Étape 3 — Vérifier.**
On a bien $7 \times 6 = 42$, et $k = 6$ est un entier. Donc $7 \mid 42$. On peut aussi vérifier que $42$ est bien un multiple de $7$ : dans la table de $7$, $7 \times 6$ donne précisément $42$, et le reste de la division euclidienne de $42$ par $7$ est nul.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la condition d'existence.**
Dire que $b$ divise $a$ exige que $b$ soit non nul : le quotient $a/b$ doit avoir un sens, et la définition impose $b \neq 0$.

**Étape 2 — Appliquer à $b = 0$ et $a = 5$.**
Aucun entier $k$ ne vérifie $0 \times k = 5$, car $0 \times k = 0$ pour tout $k$. Le nombre $0$ ne divise donc pas $5$ (de façon générale, $0$ ne divise aucun entier non nul).

**Étape 3 — Conclure et retenir.**
L'affirmation « $0$ divise $5$ » est fausse. On retiendra que $0$ n'est jamais un diviseur et que la division par $0$ est interdite. En revanche, $1$ divise tous les entiers et tout entier non nul se divise lui-même.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester la divisibilité par $7$ et par $9$.**
$60 = 7 \times 8 + 4$, donc $7 \nmid 60$. $60 = 9 \times 6 + 6$, donc $9 \nmid 60$.

**Étape 2 — Tester $12$ et $8$.**
$60 = 12 \times 5$, donc $12 \mid 60$. En revanche $60 = 8 \times 7 + 4$, donc $8 \nmid 60$.

**Étape 3 — Éliminer et conclure.**
Seul $12$ divise $60$ : la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Lister les diviseurs positifs de $12$.**
On teste les entiers de $1$ à $12$ : $12 = 1 \times 12 = 2 \times 6 = 3 \times 4$.

**Étape 2 — Compter.**
Les diviseurs positifs sont $1$, $2$, $3$, $4$, $6$ et $12$. Il y en a six.

**Étape 3 — Vérifier avec la décomposition.**
$12 = 2^2 \times 3$, donc le nombre de diviseurs positifs vaut $(2+1)(1+1) = 6$. Le résultat est confirmé.

> **Conclusion.** Le nombre de diviseurs est $\boxed{6}$.`,
    r`**Étape 1 — Exploiter la transitivité.**
Si $a \mid b$ et $b \mid c$, il existe $k$ et $l$ tels que $b = ka$ et $c = lb$. Donc $c = lka = (lk)a$ et $a \mid c$ : A est vraie.

**Étape 2 — Vérifier C.**
Comme $a \mid c$, on a aussi $a \mid 2c$ (si $c = aq$, alors $2c = a(2q)$) : C est vraie.

**Étape 3 — Réfuter B et D.**
B et D affirment $c \mid a$ ou $c \mid 2a$. Or avec $a = 1$, $b = 2$, $c = 4$, on a $4 \nmid 1$ et $4 \nmid 2$ : B et D sont fausses. Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a \mid c$ » et la proposition C : « $a \mid 2c$ ».`,
    r`**Étape 1 — Traduire les deux divisibilités.**
$a \mid b$ signifie $b = ka$ pour un certain $k \in \mathbb{Z}$, et $b \mid a$ signifie $a = lb$ pour un certain $l \in \mathbb{Z}$. Comme $a$ et $b$ sont non nuls, $k$ et $l$ sont non nuls.

**Étape 2 — En déduire $kl = 1$.**
En remplaçant $b$ par $ka$ dans $a = lb$, on obtient $a = lka$, donc $a(1 - lk) = 0$. Comme $a \neq 0$, $kl = 1$. Les seuls entiers dont le produit vaut $1$ sont $k = l = 1$ ou $k = l = -1$.

**Étape 3 — Conclure.**
Si $k = 1$, alors $b = a$ ; si $k = -1$, alors $b = -a$. Seule C couvre les deux possibilités.

> **Conclusion.** La bonne réponse est la proposition C : « $a = b$ ou $a = -b$ ».`,
    r`**Étape 1 — Lister les diviseurs positifs de $18$.**
Les diviseurs positifs de $18$ sont $1$, $2$, $3$, $6$, $9$ et $18$.

**Étape 2 — Chercher ceux qui divisent aussi $30$.**
Parmi eux, $1$, $2$, $3$ et $6$ divisent $30$ (car $30 = 2 \times 15 = 3 \times 10 = 6 \times 5$). Les nombres $9$ et $18$ ne divisent pas $30$.

**Étape 3 — Prendre le plus grand.**
Le plus grand diviseur commun positif est donc $6$. On le note $\mathrm{PGCD}(18,30) = 6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Écrire les multiplicités.**
Si $d \mid a$ et $d \mid b$, il existe des entiers $k$ et $l$ tels que $a = kd$ et $b = ld$.

**Étape 2 — Calculer la somme.**
Alors $a + b = kd + ld = (k+l)d$. Le nombre $k+l$ est un entier, donc $d$ divise $a+b$.

**Étape 3 — Conclure.**
L'affirmation est vraie pour tous les entiers $a$ et $b$ (et plus généralement $d$ divise toute combinaison linéaire $au+bv$).

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Justifier A et B.**
Si $d \mid a$ et $d \mid b$, alors $5a$ et $3b$ sont des multiples de $d$, donc leur différence $5a-3b$ l'est aussi : A est vraie. Si $a = kd$, alors $a^2 = k^2 d^2 = d(k^2 d)$, donc $d \mid a^2$ : B est vraie.

**Étape 2 — Vérifier D.**
Si $a = kd$ et $b = ld$, alors $a-b = (k-l)d$, donc $d \mid (a-b)$ : D est vraie.

**Étape 3 — Réfuter C.**
Le fait que $d$ divise une somme ne signifie pas qu'il divise chaque terme. Par exemple $2 \mid (1+1)$, mais $2 \nmid 1$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $d \mid a$ et $d \mid b$, alors $d \mid (5a-3b)$. », la proposition B : « Si $d \mid a$, alors $d \mid a^2$. » et la proposition D : « Si $d \mid a$ et $d \mid b$, alors $d \mid (a-b)$. ».`,
    r`**Étape 1 — Tester les valeurs possibles de $n$ par encadrement.**
On veut $7 \mid (3n-1)$ avec $1 \le n \le 6$. Comme $1 \le n \le 6$, on a $2 \le 3n-1 \le 17$.

**Étape 2 — Chercher un multiple de $7$ dans cet intervalle.**
Les multiples de $7$ entre $2$ et $17$ sont $7$ et $14$. On résout $3n-1 = 7$, d'où $3n = 8$, impossible car $n$ est entier. Puis $3n-1 = 14$, d'où $3n = 15$ et $n = 5$.

**Étape 3 — Vérifier.**
Pour $n = 5$, $3n-1 = 15-1 = 14 = 2 \times 7$. La condition est bien vérifiée.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Caractériser les diviseurs communs.**
Si $d \mid 12$ et $d \mid 18$, alors $d$ divise toute combinaison linéaire de $12$ et $18$. Or $42 = 2 \times 12 + 18$, donc $d \mid 42$ : B est vraie.

**Étape 2 — Éliminer les autres propositions.**
Pour $d = 2$, qui divise bien $12$ et $18$, on a $2 \nmid 5$, $2 \nmid 7$ et $2 \nmid 10$? En réalité $2 \mid 10$, mais $2 \nmid 5$ et $2 \nmid 7$ suffisent à éliminer A et C. Pour D, $d = 6$ divise $12$ et $18$ mais $6 \nmid 10$ : D est fausse.

**Étape 3 — Conclure.**
Seule l'affirmation $d \mid 42$ est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $d \mid 42$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A : si $a \mid b$ et $a \mid c$, alors $a$ divise $b+c$ par la règle des combinaisons linéaires : A est vraie. C : si $b = ka$ et $a = lb$, alors $a = lka$, donc $kl = 1$ (car $a \neq 0$), d'où $k = l = \pm 1$ et $a = b$ ou $a = -b$ : C est vraie.

**Étape 2 — Vérifier D.**
La transitivité de la divisibilité donne : $a \mid b$ et $b \mid c$ entraînent $a \mid c$. D est vraie.

**Étape 3 — Réfuter B.**
Avec $a = 2$, $b = 1$ et $c = 1$, on a $2 \mid (1+1)$ mais $2 \nmid 1$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$. », la proposition C : « Si $a \mid b$ et $b \mid a$, alors $a = b$ ou $a = -b$. » et la proposition D : « Si $a \mid b$ et $b \mid c$, alors $a \mid c$. ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
$15 \mid 4n$ signifie qu'il existe $k \in \mathbb{Z}$ tel que $4n = 15k$. Comme $15$ est impair, $15k$ est pair si et seulement si $k$ est pair.

**Étape 2 — Utiliser la parité.**
En fait, $4 \mid 15k$ et $\mathrm{PGCD}(4,15) = 1$ ; on peut aussi raisonner ainsi : $4n = 15k$ montre que $4 \mid 15k$. Comme $4$ et $15$ n'ont pas de diviseur commun autre que $1$, $4 \mid k$. Écrivons $k = 4m$ : alors $4n = 15 \times 4m$, d'où $n = 15m$.

**Étape 3 — Trouver le plus petit $n > 0$.**
Les solutions positives sont $n = 15, 30, 45, \ldots$ Le plus petit est $n = 15$. Vérification : $4 \times 15 = 60 = 15 \times 4$.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Utiliser $b = ka$.**
Comme $a \mid b$, il existe $k \in \mathbb{Z}$ tel que $b = ka$. Alors $-b = (-k)a$, donc $a \mid (-b)$ : B est vraie.

**Étape 2 — Éliminer A, C et D.**
Prenons $a = 2$ et $b = 4$ : $a \mid b$. Or $b+1 = 5$ et $2 \nmid 5$ : A est fausse. De même $b^2+1 = 17$ et $2b+1 = 9$ sont impairs, donc non divisibles par $2$ : C et D sont fausses.

**Étape 3 — Conclure.**
Seule l'affirmation $a \mid (-b)$ est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $a \mid (-b)$ ».`,
    r`**Étape 1 — Décomposer $60$ en facteurs premiers.**
On a $60 = 6 \times 10 = 2 \times 3 \times 2 \times 5 = 2^2 \times 3 \times 5$.

**Étape 2 — Appliquer la formule du nombre de diviseurs.**
Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, le nombre de diviseurs positifs vaut $(\alpha_1+1)\cdots(\alpha_r+1)$. Ici :
$$\tau(60) = (2+1)(1+1)(1+1) = 3 \times 2 \times 2 = 12.$$

**Étape 3 — Vérifier par la liste.**
Les diviseurs positifs de $60$ sont $1$, $2$, $3$, $4$, $5$, $6$, $10$, $12$, $15$, $20$, $30$ et $60$ : il y en a bien $12$.

> **Conclusion.** Le nombre de diviseurs est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier A et C.**
A : si $a = kd$ et $b = ld$, alors $ab = kld^2$, donc $d^2 \mid ab$ : A est vraie. C : si $d \mid a$ et $d \mid b$, alors $d$ divise $a+b$ et $a-b$ : C est vraie.

**Étape 2 — Vérifier D.**
Si $d \mid (au+bv)$ pour tous entiers $u$ et $v$, on choisit $u = 1$, $v = 0$ : $d \mid a$. Puis $u = 0$, $v = 1$ : $d \mid b$. D est vraie.

**Étape 3 — Réfuter B.**
Avec $d = 2$, $a = 1$ et $b = 1$, on a $2 \mid (1+1)$ et $2 \mid (1-1) = 0$, mais $2 \nmid 1$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $d \mid a$ et $d \mid b$, alors $d^2 \mid ab$. », la proposition C : « Si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$ et $d \mid (a-b)$. » et la proposition D : « Si $d \mid (au+bv)$ pour tous entiers $u$ et $v$, alors $d \mid a$ et $d \mid b$. ».`,
    r`**Étape 1 — Rappeler la condition sur les diviseurs mutuels.**
Si $a \mid b$ et $b \mid a$ avec $a$ et $b$ non nuls, alors $a = b$ ou $a = -b$. En particulier, $a$ et $b$ ont la même valeur absolue.

**Étape 2 — Tester chaque couple.**
A : $5 \mid (-5)$ et $(-5) \mid 5$, couple possible. B : $3 \mid 3$ et $3 \mid 3$, possible. D : $(-7) \mid (-7)$ et $(-7) \mid (-7)$, possible. C : $4 \mid 8$ mais $8 \nmid 4$, donc la seconde condition échoue.

**Étape 3 — Conclure.**
Le seul couple impossible est celui de la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $a = 4$, $b = 8$ ».`,
    r`**Étape 1 — Traduire la condition.**
$11 \mid (2n+3)$ signifie que $2n+3$ est un multiple de $11$.

**Étape 2 — Chercher le plus petit $n > 0$.**
Pour $n = 1$, $2n+3 = 5$ ; pour $n = 2$, $7$ ; pour $n = 3$, $9$ ; pour $n = 4$, $11$. Le premier multiple de $11$ rencontré est $11$, obtenu pour $n = 4$.

**Étape 3 — Vérifier.**
Pour $n = 4$, $2n+3 = 11 = 1 \times 11$, donc $11 \mid (2n+3)$. Aucun entier $1 \le n \le 3$ ne convient.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A.**
Si $a \mid b$ et $a \mid c$, alors $a$ divise $b^2$ (car $b^2$ est un multiple de $b$, donc de $a$) et $a$ divise $c^2$. Ainsi $a$ divise $b^2+c^2$ : A est vraie.

**Étape 2 — Vérifier D.**
Si $a \mid b$ et $b \mid a$ avec $a,b$ non nuls, alors $a = \pm b$, donc $a^2 = b^2$ : D est vraie.

**Étape 3 — Réfuter B et C.**
B : $4 \mid 2^2$ mais $4 \nmid 2$ : fausse. C : avec $a = 2$, $b = 6$, $c = 18$, on a $2 \mid 6$ et $6 \mid 18$, mais $a^2 = 4 \nmid 18$ : fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \mid b$ et $a \mid c$, alors $a \mid (b^2+c^2)$. » et la proposition D : « Si $a \mid b$ et $b \mid a$, alors $a^2 = b^2$. ».`,
  ],
  "2nde-arithmetique-p11-s1": [
    r`**Étape 1 — Énoncer le théorème de la division euclidienne.**
Pour tout $a \in \mathbb{Z}$ et tout $b \in \mathbb{N}^*$, il existe un unique couple $(q,r)$ tel que $a = bq + r$ avec $0 \le r < b$.

**Étape 2 — Analyser l'encadrement.**
Le reste est un entier positif ou nul, et il est strictement inférieur au diviseur $b$. La borne $b$ est donc exclue.

**Étape 3 — Éliminer les autres propositions.**
B impose $r > 0$, ce qui exclut le cas où $b$ divise $a$ (reste nul). C autorise $r = b$, qui n'est pas un reste euclidien valide : si $r = b$, on peut augmenter le quotient de $1$. D oublie tout encadrement. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0 \le r < b$ ».`,
    r`**Étape 1 — Effectuer la division.**
On cherche le plus grand multiple de $5$ inférieur ou égal à $47$. On a $5 \times 9 = 45$ et $5 \times 10 = 50$.

**Étape 2 — Écrire l'égalité euclidienne.**
Ainsi $47 = 5 \times 9 + 2$, avec $0 \le 2 < 5$. Le quotient est donc $9$ et le reste $2$.

**Étape 3 — Vérifier.**
On contrôle que $5 \times 9 + 2 = 45 + 2 = 47$ et que le reste $2$ est bien compris entre $0$ et $5$. La division est correcte.

> **Conclusion.** Le quotient est $\boxed{9}$.`,
    r`**Étape 1 — Effectuer la division.**
Le plus grand multiple de $5$ inférieur ou égal à $47$ est $45 = 5 \times 9$.

**Étape 2 — Calculer le reste.**
On écrit $47 = 5 \times 9 + r$, donc $r = 47 - 45 = 2$. On vérifie l'encadrement $0 \le 2 < 5$.

**Étape 3 — Vérifier.**
La somme $5 \times 9 + 2$ redonne bien $47$. Le reste est bien l'entier $2$, et non le quotient $9$. On retient que le reste est toujours strictement inférieur au diviseur : ici $2 < 5$.

> **Conclusion.** Le reste est $\boxed{2}$.`,
    r`**Étape 1 — Effectuer la division euclidienne de $20$ par $6$.**
On cherche le plus grand multiple de $6$ inférieur ou égal à $20$. On a $6 \times 3 = 18$ et $6 \times 4 = 24$.

**Étape 2 — Calculer le reste.**
Ainsi $20 = 6 \times 3 + 2$, avec $0 \le 2 < 6$. Le reste vaut donc $2$.

**Étape 3 — Conclure.**
L'égalité $20 = 6 \times 3 + 2$ est la division euclidienne de $20$ par $6$, donc l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le diviseur et le quotient.**
Dans l'écriture $35 = 4 \times 8 + 3$, le nombre par lequel on divise est $4$ et le quotient est $8$.

**Étape 2 — Vérifier les conditions.**
On a bien $0 \le 3 < 4$ : le reste $3$ est valide. L'égalité $4 \times 8 + 3 = 32 + 3 = 35$ est vérifiée.

**Étape 3 — Éliminer les autres propositions.**
A, $3$, est le reste et non le quotient. C, $9$, donnerait $4 \times 9 = 36 > 35$. D, $4$, est le diviseur. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Chercher le quotient de $-17$ par $5$.**
Le reste doit être compris entre $0$ et $4$. On cherche donc le multiple de $5$ immédiatement inférieur ou égal à $-17$ : c'est $-20 = 5 \times (-4)$.

**Étape 2 — Écrire l'égalité euclidienne.**
On a $-17 = 5 \times (-4) + 3$, avec $0 \le 3 < 5$. Le quotient est $-4$ et le reste est $3$.

**Étape 3 — Vérifier.**
On contrôle : $5 \times (-4) + 3 = -20 + 3 = -17$. Le reste $3$ est bien dans $[0\,;\,5[$. Attention, le reste n'est jamais négatif.

> **Conclusion.** Le reste est $\boxed{3}$.`,
    r`**Étape 1 — Chercher le quotient.**
Le reste $r$ doit vérifier $0 \le r < 7$. On cherche le multiple de $7$ immédiatement inférieur ou égal à $-23$ : c'est $-28 = 7 \times (-4)$.

**Étape 2 — Calculer le reste.**
On écrit $-23 = 7 \times (-4) + r$, donc $r = -23 - (-28) = 5$. Ainsi $q = -4$ et $r = 5$.

**Étape 3 — Éliminer les autres propositions.**
A donne $7 \times (-3) - 2 = -23$ mais un reste négatif, interdit. C donne $7 \times (-3) + 5 = -16 \neq -23$. D donne un reste négatif. Seul B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(-4\,;\,5)$ ».`,
    r`**Étape 1 — Utiliser le résultat de la division de $-17$ par $5$.**
On a $-17 = 5 \times (-4) + 3$, avec $0 \le 3 < 5$.

**Étape 2 — Identifier le quotient.**
Dans l'écriture $a = bq + r$ avec $0 \le r < b$, le quotient est le nombre entier $q = -4$ et le reste est $3$.

**Étape 3 — Vérifier.**
On contrôle que $5 \times (-4) + 3 = -20 + 3 = -17$. Le quotient d'un entier négatif par un entier positif est bien négatif ici, car $-17 < 0$.

> **Conclusion.** Le quotient est $\boxed{-4}$.`,
    r`**Étape 1 — Effectuer la division euclidienne de $-7$ par $3$.**
Le reste doit être dans $\{0,1,2\}$. Le multiple de $3$ immédiatement inférieur ou égal à $-7$ est $-9 = 3 \times (-3)$.

**Étape 2 — Calculer le reste.**
Ainsi $-7 = 3 \times (-3) + 2$, donc le reste vaut $2$.

**Étape 3 — Vérifier et conclure.**
On a bien $3 \times (-3) + 2 = -9 + 2 = -7$ et $0 \le 2 < 3$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les trois premières affirmations.**
Par définition, $q \in \mathbb{Z}$ et $r$ est un entier tel que $0 \le r < b$ : comme $r \ge 0$, c'est un entier naturel. On a bien $a = bq+r$ et $0 \le r < b$. A, B et C sont vraies.

**Étape 2 — Réfuter D.**
D autorise $r = b$. Or si $a = bq + b$, alors $a = b(q+1) + 0$, ce qui donne un autre couple avec un reste nul : le reste $b$ n'est pas la forme euclidienne canonique. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le quotient $q$ est un entier relatif. », la proposition B : « Le reste $r$ est un entier naturel. » et la proposition C : « $0 \le r < b$. ».`,
    r`**Étape 1 — Écrire la division euclidienne de $61$ par $7$.**
On cherche le plus grand multiple de $7$ inférieur ou égal à $61$. On a $7 \times 8 = 56$ et $7 \times 9 = 63$.

**Étape 2 — Vérifier le reste.**
Ainsi $61 = 7 \times 8 + 5$. Le quotient est $8$ et le reste est bien $5$, comme l'indique l'énoncé.

**Étape 3 — Vérifier.**
On contrôle que $7 \times 8 + 5 = 56 + 5 = 61$ et que $0 \le 5 < 7$. Le quotient cherché est donc $8$.

> **Conclusion.** Le quotient est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la relation $a = bq + r$.**
Ici le diviseur est $b = 7$, le quotient $q = 3$ et le reste $r = 5$.

**Étape 2 — Calculer $a$.**
$$a = 7 \times 3 + 5 = 21 + 5 = 26.$$

**Étape 3 — Vérifier.**
On a bien $26 = 7 \times 3 + 5$ et $0 \le 5 < 7$. L'entier $a = 26$ est donc l'unique solution. En effet, le couple formé par le quotient $3$ et le reste $5$ détermine $a$ de façon unique par la relation $a = bq + r$.

> **Conclusion.** La valeur cherchée est $\boxed{26}$.`,
    r`**Étape 1 — Chercher le plus grand multiple de $13$ inférieur ou égal à $100$.**
On a $13 \times 7 = 91$ et $13 \times 8 = 104$. Le plus grand multiple utilisable est donc $91$.

**Étape 2 — Calculer le reste.**
$$100 = 13 \times 7 + 9.$$
Le reste est $9$, et l'on vérifie $0 \le 9 < 13$.

**Étape 3 — Éliminer les autres propositions.**
A, $7$, est le quotient. B, $4$, ne correspond pas à $100 - 91$. D, $12$, est trop grand pour être le reste ici. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Réécrire $n$ sous forme euclidienne.**
On a $n = 7q + 9$. Comme $9 = 7 + 2$, on peut écrire $n = 7q + 7 + 2 = 7(q+1) + 2$.

**Étape 2 — Identifier quotient et reste.**
Dans cette écriture, le reste $2$ vérifie $0 \le 2 < 7$. Le quotient est donc $q+1$ et le reste $2$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont fausses : le reste $9$ dépasse le diviseur $7$. Les propositions C et D sont exactes.

> **Conclusion.** Les bonnes réponses sont la proposition C : « Le quotient est $q+1$. » et la proposition D : « Le reste est $2$. ».`,
    r`**Étape 1 — Écrire $n = 15q + 20$.**
Comme $20 = 15 + 5$, on a $n = 15q + 15 + 5 = 15(q+1) + 5$.

**Étape 2 — Identifier le reste euclidien.**
Le reste de la division de $n$ par $15$ est donc $5$, et non $20$. En effet, un reste doit être strictement inférieur au diviseur $15$, ce qui n'est pas le cas de $20$.

**Étape 3 — Conclure.**
L'affirmation est fausse : il faut d'abord réduire le reste $20$ modulo $15$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $2^{10}$.**
On a $2^{10} = 1024$.

**Étape 2 — Effectuer la division euclidienne de $1024$ par $7$.**
On cherche le plus grand multiple de $7$ inférieur ou égal à $1024$. On a $7 \times 146 = 1022$ et $7 \times 147 = 1029$. Donc $1024 = 7 \times 146 + 2$.

**Étape 3 — Vérifier.**
Le reste $2$ vérifie $0 \le 2 < 7$, et $7 \times 146 + 2 = 1022 + 2 = 1024$. Le reste cherché est bien $2$.

> **Conclusion.** Le reste est $\boxed{2}$.`,
    r`**Étape 1 — Écrire $n$ à l'aide de son reste.**
Si le reste de la division de $n$ par $9$ est $4$, alors $n = 9q + 4$ pour un certain entier $q \ge 0$.

**Étape 2 — Calculer $2n$.**
$$2n = 2(9q + 4) = 18q + 8 = 9(2q) + 8.$$
Comme $0 \le 8 < 9$, le reste de $2n$ par $9$ est $8$.

**Étape 3 — Éliminer les autres propositions.**
A, $4$, oublie de doubler le reste. C, $1$, serait obtenu si l'on réduisait $2 \times 4 = 8$ avec une erreur. D, $2$, ne correspond pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Caractériser les entiers cherchés.**
Un entier $a$ a pour reste $4$ dans la division par $6$ si et seulement si $a = 6q + 4$ avec $q \in \mathbb{Z}$.

**Étape 2 — Appliquer l'encadrement $-30 \le a < 0$.**
On résout $-30 \le 6q + 4 < 0$, soit $-34 \le 6q < -4$, puis $-5,67 \le q < -0,67$ environ. Les entiers $q$ possibles sont donc $-5$, $-4$, $-3$, $-2$ et $-1$.

**Étape 3 — Lister et compter.**
Les entiers correspondants sont $-26$, $-20$, $-14$, $-8$ et $-2$. Ils sont au nombre de cinq et vérifient tous la condition.

> **Conclusion.** Le nombre d'entiers est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier l'unicité.**
Le théorème de la division euclidienne affirme l'existence et l'unicité du couple $(q,r)$ tel que $a = bq+r$ et $0 \le r < b$. A est vraie et B est fausse.

**Étape 2 — Vérifier C.**
Si $r = 0$, alors $a = bq$, donc $b \mid a$ : C est vraie.

**Étape 3 — Vérifier D.**
Si $b \mid a$, alors $a = bq$ pour un certain $q$, ce qui donne $a = bq + 0$ avec $0 \le 0 < b$. Par unicité, le reste est $r = 0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le couple $(q,r)$ tel que $a = bq + r$ et $0 \le r < b$ est unique. », la proposition C : « Si $r = 0$, alors $b \mid a$. » et la proposition D : « Si $b \mid a$, alors $r = 0$. ».`,
    r`**Étape 1 — Écrire la condition.**
Les entiers dont le reste par $11$ est $7$ sont de la forme $n = 11q + 7$ avec $q \in \mathbb{N}$.

**Étape 2 — Chercher le plus petit $n > 50$.**
Pour $q = 4$, $n = 11 \times 4 + 7 = 51$. Pour $q = 3$, $n = 40$, qui ne dépasse pas $50$. Les nombres suivants sont $62$, $73$, etc.

**Étape 3 — Vérifier.**
On a $51 = 11 \times 4 + 7$ et $0 \le 7 < 11$. C'est bien le plus petit entier strictement supérieur à $50$ satisfaisant la condition.

> **Conclusion.** La valeur cherchée est $\boxed{51}$.`,
  ],
  "2nde-arithmetique-p11-s2": [
    r`**Étape 1 — Rappeler la définition.**
Pour $n \in \mathbb{N}^*$, on a $a \equiv b \pmod{n}$ si et seulement si $n$ divise la différence $a-b$.

**Étape 2 — Éliminer les autres propositions.**
B utiliserait la somme $a+b$, ce qui n'est pas la définition. C fait intervenir un mauvais diviseur et une différence incorrecte. D utilise le produit $ab$, sans rapport avec la définition.

**Étape 3 — Conclure.**
La bonne caractérisation est $n \mid (a-b)$, équivalente au fait que $a$ et $b$ ont le même reste modulo $n$.

> **Conclusion.** La bonne réponse est la proposition A : « $n \mid (a-b)$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $17$ par $5$.**
On a $17 = 5 \times 3 + 2$, avec $0 \le 2 < 5$.

**Étape 2 — Identifier le reste.**
Le reste est donc $2$. On peut aussi dire que $17 \equiv 2 \pmod{5}$, car $17 - 2 = 15$ est divisible par $5$.

**Étape 3 — Vérifier.**
La multiplication $5 \times 3 + 2 = 15 + 2 = 17$ confirme le calcul. Le reste est bien compris entre $0$ et $5$.

> **Conclusion.** Le reste est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la définition.**
$18 \equiv 3 \pmod{5}$ si et seulement si $5$ divise la différence $18 - 3$.

**Étape 2 — Calculer la différence.**
$18 - 3 = 15$, et $15 = 5 \times 3$, donc $5 \mid 15$.

**Étape 3 — Vérifier et conclure.**
La congruence est vérifiée. On peut aussi observer que $18 = 5 \times 3 + 3$, donc le reste de $18$ par $5$ est bien $3$. De même, $3 = 5 \times 0 + 3$, donc $18$ et $3$ ont le même reste $3$ dans la division par $5$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les restes modulo $7$.**
On a $9 = 7 + 2$, donc $9 \equiv 2 \pmod{7}$. De même $16 = 14 + 2$, donc $16 \equiv 2 \pmod{7}$. Enfin $23 = 21 + 2$, donc $23 \equiv 2 \pmod{7}$.

**Étape 2 — Tester $10$.**
On a $10 = 7 + 3$, donc $10 \equiv 3 \pmod{7}$ et non $2$.

**Étape 3 — Conclure.**
Le seul nombre qui n'est pas congru à $2$ modulo $7$ est $10$ : c'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Chercher le reste modulo $8$.**
Les restes possibles modulo $8$ sont $0,1,2,3,4,5,6,7$. Un entier congru à $-3$ modulo $8$ s'écrit $-3 + 8k$.

**Étape 2 — Prendre le plus petit entier naturel.**
Pour $k = 0$, on obtient $-3$, qui n'est pas naturel. Pour $k = 1$, on obtient $-3 + 8 = 5$, qui est bien un entier naturel.

**Étape 3 — Vérifier.**
On a $5 - (-3) = 8$, donc $8 \mid (5 - (-3))$ et $5 \equiv -3 \pmod{8}$. Le plus petit entier naturel est bien $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Élever la congruence à la puissance $2$.**
On sait que si $a \equiv 3 \pmod{10}$, alors $a^2 \equiv 3^2 \pmod{10}$.

**Étape 2 — Calculer $3^2$.**
$3^2 = 9$, et $9 \equiv 9 \pmod{10}$. Le reste cherché est donc $9$.

**Étape 3 — Éliminer les autres propositions.**
B, $6$, ne correspond pas à $9$. C, $3$, est la classe de $a$ et non celle de son carré. D, $1$, serait la classe de $3^4$ ou d'un carré se terminant par $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $9$ ».`,
    r`**Étape 1 — Élever la congruence au carré.**
Si $x \equiv 4 \pmod{9}$, alors $x^2 \equiv 4^2 \pmod{9}$.

**Étape 2 — Réduire $4^2$ modulo $9$.**
$4^2 = 16 = 9 \times 1 + 7$, donc $16 \equiv 7 \pmod{9}$. Le reste est $7$.

**Étape 3 — Vérifier.**
On a $16 - 7 = 9$, divisible par $9$. Le reste $7$ est bien compris entre $0$ et $9$. On peut aussi choisir un exemple numérique : $x = 4$ donne $x^2 = 16 = 9 \times 1 + 7$, et $x = 13$ donne $x^2 = 169 = 9 \times 18 + 7$. Le calcul est correct.

> **Conclusion.** Le reste est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la règle de simplification.**
Si $ac \equiv bc \pmod{n}$, on ne peut simplifier par $c$ que si $\mathrm{PGCD}(c,n) = 1$. Sans cette condition, la simplification peut être fausse.

**Étape 2 — Donner un contre-exemple.**
Prenons $n = 6$, $c = 3$, $a = 4$ et $b = 2$. On a $4 \times 3 = 12 \equiv 0 \pmod{6}$ et $2 \times 3 = 6 \equiv 0 \pmod{6}$, donc $4 \times 3 \equiv 2 \times 3 \pmod{6}$.

**Étape 3 — Conclure.**
Pourtant $4 \not\equiv 2 \pmod{6}$, car $4-2 = 2$ n'est pas divisible par $6$. La simplification était donc invalide ici : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Tester les valeurs de $u$.**
On cherche $u$ entre $1$ et $6$ tel que $3u \equiv 1 \pmod{7}$. Calculons $3u$ modulo $7$ : pour $u = 1$, $3$ ; $u = 2$, $6$ ; $u = 3$, $9 \equiv 2$ ; $u = 4$, $12 \equiv 5$.

**Étape 2 — Trouver la solution.**
Pour $u = 5$, $3 \times 5 = 15 = 14 + 1 \equiv 1 \pmod{7}$. La solution est donc $u = 5$.

**Étape 3 — Vérifier.**
On a $3 \times 5 - 1 = 14$, divisible par $7$. Comme $\mathrm{PGCD}(3,7) = 1$, cette solution est unique modulo $7$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $a \equiv b \pmod{n}$, alors $n \mid (a-b)$. En ajoutant puis retranchant $c$, on obtient $a+c \equiv b+c \pmod{n}$ : A est vraie. En multipliant par $c$, $ac-bc = c(a-b)$ est divisible par $n$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$ en multipliant la congruence par elle-même. C est vraie.

**Étape 3 — Réfuter D.**
La simplification par $c$ exige $\mathrm{PGCD}(c,n) = 1$. Avec $n = 6$, $c = 3$, $a = 4$ et $b = 2$, on a $ac \equiv bc \pmod{6}$ mais $a \not\equiv b \pmod{6}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \equiv b \pmod{n}$, alors $a+c \equiv b+c \pmod{n}$. », la proposition B : « Si $a \equiv b \pmod{n}$, alors $ac \equiv bc \pmod{n}$. » et la proposition C : « Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$. ».`,
    r`**Étape 1 — Calculer $2^{10}$.**
On a $2^{10} = 1024$.

**Étape 2 — Réduire modulo $10$.**
Le reste modulo $10$ est le chiffre des unités. Or $1024 = 10 \times 102 + 4$, donc $1024 \equiv 4 \pmod{10}$.

**Étape 3 — Vérifier.**
Le chiffre des unités de $2^{10}$ est bien $4$. On peut aussi utiliser le cycle des puissances de $2$ modulo $10$ : $2,4,8,6$ puis $2,4,\ldots$ ; pour $10 = 4 \times 2 + 2$, on retrouve $4$.

> **Conclusion.** Le reste est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $3^4$.**
On a $3^2 = 9$ et $3^4 = 9^2 = 81$.

**Étape 2 — Réduire modulo $5$.**
$81 = 5 \times 16 + 1$, donc $81 \equiv 1 \pmod{5}$. Le reste est $1$.

**Étape 3 — Éliminer les autres propositions.**
On peut aussi calculer $3^2 \equiv 4 \equiv -1 \pmod{5}$, donc $3^4 \equiv (-1)^2 = 1 \pmod{5}$. A, $0$, B, $2$, et D, $4$, ne conviennent pas. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Étudier les puissances de $7$ modulo $10$.**
Le chiffre des unités de $7^k$ est le reste de $7^k$ modulo $10$. On a $7^1 \equiv 7$, $7^2 \equiv 9$, $7^3 \equiv 3$ et $7^4 \equiv 1 \pmod{10}$.

**Étape 2 — Utiliser la périodicité.**
La suite des restes se répète avec la période $4$. Or $20 = 4 \times 5$, donc $7^{20} = (7^4)^5 \equiv 1^5 = 1 \pmod{10}$.

**Étape 3 — Conclure.**
Le chiffre des unités de $7^{20}$ est donc $1$.

> **Conclusion.** Le chiffre des unités est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et D.**
$4 \times 3 = 12 \equiv 0 \pmod{6}$ et $2 \times 3 = 6 \equiv 0 \pmod{6}$, donc $4 \times 3 \equiv 2 \times 3 \pmod{6}$ : A est vraie. De plus $\mathrm{PGCD}(3,6) = 3 \neq 1$ : D est vraie.

**Étape 2 — Vérifier B.**
$4 - 2 = 2$ n'est pas divisible par $6$, donc $4 \not\equiv 2 \pmod{6}$ : B est fausse.

**Étape 3 — Réfuter C.**
La simplification par $3$ donnerait $4 \equiv 2 \pmod{6}$, ce qui est faux. La condition $\mathrm{PGCD}(3,6) = 1$ n'est pas remplie, donc la simplification est invalide : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $4 \times 3 \equiv 2 \times 3 \pmod{6}$ » et la proposition D : « $\mathrm{PGCD}(3,6) \neq 1$ ».`,
    r`**Étape 1 — Isoler $x$ modulo $7$.**
On a $5x \equiv 3 \pmod{7}$. Comme $5 \times 3 = 15 \equiv 1 \pmod{7}$, l'inverse de $5$ modulo $7$ est $3$. En multipliant par $3$ : $x \equiv 3 \times 3 = 9 \equiv 2 \pmod{7}$.

**Étape 2 — Vérifier la solution.**
Pour $x = 2$, $5x = 10 \equiv 3 \pmod{7}$, car $10 - 3 = 7$ est divisible par $7$.

**Étape 3 — Conclure.**
Les solutions sont $x \equiv 2 \pmod{7}$, donc le plus petit entier naturel solution est $x = 2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Réduire la base modulo $10$.**
Le chiffre des unités de $123^{2025}$ est le reste modulo $10$. Or $123 \equiv 3 \pmod{10}$, donc $123^{2025} \equiv 3^{2025} \pmod{10}$.

**Étape 2 — Utiliser le cycle des puissances de $3$.**
Modulo $10$, on a $3^1 \equiv 3$, $3^2 \equiv 9$, $3^3 \equiv 7$ et $3^4 \equiv 1$. La période est $4$. Or $2025 = 4 \times 506 + 1$, donc $3^{2025} \equiv (3^4)^{506} \times 3 \equiv 3 \pmod{10}$.

**Étape 3 — Conclure.**
Le chiffre des unités de $123^{2025}$ est donc $3$.

> **Conclusion.** Le chiffre des unités est $\boxed{3}$.`,
    r`**Étape 1 — Multiplier les congruences.**
On a $a \equiv 2 \pmod{5}$ et $b \equiv 3 \pmod{5}$. En multipliant membre à membre : $ab \equiv 2 \times 3 = 6 \pmod{5}$.

**Étape 2 — Réduire modulo $5$.**
$6 = 5 \times 1 + 1$, donc $6 \equiv 1 \pmod{5}$. Le reste cherché est $1$.

**Étape 3 — Éliminer les autres propositions.**
A, $0$, B, $2$, et D, $4$, ne correspondent pas à $6 \equiv 1 \pmod{5}$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Réduire la base modulo $5$.**
On a $7 \equiv 2 \pmod{5}$, donc $7^{100} \equiv 2^{100} \pmod{5}$.

**Étape 2 — Utiliser le cycle de $2$ modulo $5$.**
Modulo $5$, $2^1 \equiv 2$, $2^2 \equiv 4$, $2^3 \equiv 3$ et $2^4 \equiv 1$. La période est $4$. Or $100 = 4 \times 25$, donc $2^{100} = (2^4)^{25} \equiv 1^{25} = 1 \pmod{5}$.

**Étape 3 — Conclure.**
Le reste de $7^{100}$ par $5$ est donc $1$.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $2x \equiv 4 \pmod{6}$ équivaut à $6 \mid 2(x-2)$, soit $3 \mid (x-2)$, donc $x \equiv 2 \pmod{3}$ : A est vraie. B : $3x \equiv 3 \pmod{6}$ équivaut à $6 \mid 3(x-1)$, soit $2 \mid (x-1)$, donc $x \equiv 1 \pmod{2}$ : B est vraie.

**Étape 2 — Vérifier C.**
$2x$ est toujours pair, donc $2x-3$ est impair et ne peut pas être divisible par $6$ (qui est pair). L'équation $2x \equiv 3 \pmod{6}$ n'a aucune solution : C est vraie.

**Étape 3 — Réfuter D.**
$4x \equiv 2 \pmod{6}$ équivaut à $6 \mid (4x-2)$. Comme $4x-2 = 2(2x-1)$ est toujours pair, la condition revient à $3 \mid (2x-1)$, soit $2x \equiv 1 \pmod{3}$. En multipliant par l'inverse de $2$ modulo $3$, qui est $2$, on obtient $x \equiv 2 \pmod{3}$. L'équivalence annoncée avec $x \equiv 1 \pmod{3}$ est donc fausse : D est fausse. Par exemple $x = 4$ vérifie $4x = 16 \equiv 4 \pmod{6}$ et non $2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x \equiv 4 \pmod{6} \iff x \equiv 2 \pmod{3}$ », la proposition B : « $3x \equiv 3 \pmod{6} \iff x \equiv 1 \pmod{2}$ » et la proposition C : « $2x \equiv 3 \pmod{6}$ n'a aucune solution entière. ».`,
    r`**Étape 1 — Calculer une puissance de $5$ modulo $11$.**
On a $5^2 = 25 \equiv 3 \pmod{11}$, $5^3 \equiv 15 \equiv 4 \pmod{11}$, $5^4 \equiv 20 \equiv 9 \pmod{11}$ et $5^5 \equiv 45 \equiv 1 \pmod{11}$.

**Étape 2 — Utiliser la périodicité.**
La période est $5$. Or $2025 = 5 \times 405$, donc $5^{2025} = (5^5)^{405} \equiv 1^{405} = 1 \pmod{11}$.

**Étape 3 — Vérifier autrement.**
On peut aussi utiliser le petit théorème de Fermat : $5^{10} \equiv 1 \pmod{11}$, et $2025 = 10 \times 202 + 5$, donc $5^{2025} \equiv 5^5 \equiv 1 \pmod{11}$. Le résultat est confirmé.

> **Conclusion.** Le reste est $\boxed{1}$.`,
  ],
  "2nde-arithmetique-p11-s3": [
    r`**Étape 1 — Rappeler la définition.**
Un entier $n \ge 2$ est premier lorsque ses seuls diviseurs positifs sont $1$ et $n$ lui-même.

**Étape 2 — Éliminer les autres propositions.**
B est fausse car un nombre premier possède quatre diviseurs dans $\mathbb{Z}$ : $1$, $-1$, $n$ et $-n$. C décrirait les nombres divisibles par $2$, donc les nombres pairs, et non les nombres premiers. D est impossible pour $n \ge 2$, puisque $1$ divise toujours $n$.

**Étape 3 — Conclure.**
La définition correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « ses seuls diviseurs positifs sont $1$ et $n$ ».`,
    r`**Étape 1 — Tester les plus petits entiers.**
$0$ et $1$ ne sont pas premiers : $0$ possède une infinité de diviseurs et $1$ n'a qu'un seul diviseur positif, lui-même.

**Étape 2 — Examiner $2$.**
Les diviseurs positifs de $2$ sont $1$ et $2$. L'entier $2$ vérifie donc la définition d'un nombre premier.

**Étape 3 — Conclure.**
Comme aucun entier plus petit que $2$ n'est premier, le plus petit nombre premier est $2$.

> **Conclusion.** Le plus petit nombre premier est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la définition.**
Un nombre premier doit être supérieur ou égal à $2$ et posséder exactement deux diviseurs positifs distincts : $1$ et lui-même.

**Étape 2 — Examiner le cas de $1$.**
L'entier $1$ n'a qu'un seul diviseur positif, $1$. Il ne possède donc pas deux diviseurs positifs distincts et n'est pas premier.

**Étape 3 — Conclure.**
L'affirmation « $1$ est un nombre premier » est fausse ; on retiendra que le premier nombre premier est $2$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Raisonner sur la parité.**
Un nombre pair s'écrit $2k$ avec $k \in \mathbb{Z}$. S'il est premier, ses seuls diviseurs positifs sont $1$ et lui-même.

**Étape 2 — Écarter les nombres pairs supérieurs à 2.**
Si $2k > 2$ est pair, alors $k \ge 2$ et $2k$ possède au moins trois diviseurs positifs : $1$, $2$ et $2k$. Il n'est donc pas premier.

**Étape 3 — Vérifier $2$ et éliminer les autres options.**
$2$ est bien premier, car ses seuls diviseurs positifs sont $1$ et $2$. $0$, $4$ et $6$ ne sont pas premiers. La réponse est donc B.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Décomposer $35$.**
On remarque que $35 = 5 \times 7$. Ses diviseurs strictement supérieurs à $1$ sont donc $5$, $7$ et $35$.

**Étape 2 — Chercher le plus petit.**
Parmi $5$, $7$ et $35$, le plus petit est $5$. On vérifie qu'aucun entier $2$, $3$ ou $4$ ne divise $35$ : $35$ est impair, $3 + 5 = 8$ n'est pas divisible par $3$, et $35$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Le plus petit diviseur strictement supérieur à $1$ de $35$ est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Examiner A.**
Le nombre $2$ est premier et il est pair. L'affirmation « tout nombre premier est impair » est donc fausse : A est fausse.

**Étape 2 — Vérifier B et C.**
Tout nombre pair supérieur à $2$ est divisible par $2$ et n'est pas premier : $2$ est donc le seul premier pair, B est vraie. Le nombre $1$ ne possède qu'un diviseur positif, donc il n'est pas premier : C est vraie.

**Étape 3 — Vérifier D.**
Si $n \ge 2$ n'est divisible par aucun premier $p \le \sqrt{n}$, il ne peut pas être composé : en effet, un entier composé possède un diviseur premier $p \le \sqrt{n}$. Donc $n$ est premier : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $2$ est le seul nombre premier pair. », la proposition C : « $1$ n'est pas un nombre premier. » et la proposition D : « Pour $n \ge 2$, si aucun nombre premier $p \le \sqrt{n}$ ne divise $n$, alors $n$ est premier. ».`,
    r`**Étape 1 — Tester les entiers à partir de 31.**
On cherche le premier nombre premier après $30$. L'entier $31$ est impair et n'est divisible ni par $3$ ($3+1 = 4$), ni par $5$ (il ne se termine pas par $0$ ou $5$).

**Étape 2 — Utiliser le critère de la racine carrée.**
Comme $\sqrt{31} < 6$, il suffit de tester les nombres premiers $2$, $3$ et $5$. Aucun ne divise $31$, donc $31$ est premier.

**Étape 3 — Conclure.**
Comme $31 > 30$ et qu'aucun entier compris entre $30$ et $31$ n'existe, $31$ est bien le plus petit nombre premier strictement supérieur à $30$.

> **Conclusion.** La valeur cherchée est $\boxed{31}$.`,
    r`**Étape 1 — Chercher un diviseur évident.**
Pour savoir si $119$ est premier, on peut tester les nombres premiers $p \le \sqrt{119}$. Or $10^2 = 100$ et $11^2 = 121$, donc $\sqrt{119} < 11$.

**Étape 2 — Tester les nombres premiers jusqu'à 10.**
$119$ n'est divisible ni par $2$ (impair), ni par $3$ ($1+1+9 = 11$), ni par $5$. En revanche, $119 = 7 \times 17$.

**Étape 3 — Conclure.**
$119$ possède un diviseur autre que $1$ et lui-même : il est composé, donc l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Encadrer la racine carrée.**
On cherche le plus petit diviseur premier de $221$. Comme $14^2 = 196$ et $15^2 = 225$, on a $\sqrt{221} < 15$ : il suffit de tester les nombres premiers $2$, $3$, $5$, $7$, $11$ et $13$.

**Étape 2 — Éliminer les plus petits.**
$221$ est impair, $2+2+1 = 5$ n'est pas divisible par $3$, et $221$ ne se termine pas par $0$ ou $5$. De plus $221 = 7 \times 31 + 4$ et $221 = 11 \times 20 + 1$.

**Étape 3 — Tester 13 et vérifier.**
On a $221 = 13 \times 17$. Le plus petit diviseur premier de $221$ est donc $13$.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Tester $87$ et $93$.**
$87 = 3 \times 29$ et $93 = 3 \times 31$ : ces deux nombres sont composés, donc A et C ne conviennent pas.

**Étape 2 — Tester $89$.**
$\sqrt{89} < 10$. Les nombres premiers à tester sont $2$, $3$, $5$ et $7$. $89$ est impair, $8+9 = 17$ n'est pas divisible par $3$, il ne finit ni par $0$ ni par $5$, et $89 = 7 \times 12 + 5$. Donc $89$ est premier : B convient.

**Étape 3 — Tester $97$.**
$\sqrt{97} < 10$. $97$ n'est divisible ni par $2$, ni par $3$ ($9+7 = 16$), ni par $5$, ni par $7$ ($97 = 7 \times 13 + 6$). Donc $97$ est premier : D convient.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $89$ » et la proposition D : « $97$ ».`,
    r`**Étape 1 — Appliquer le critère de composabilité.**
Si $n \ge 2$ est composé, il admet un diviseur premier $p$ tel que $p \le \sqrt{n}$. Il faut donc chercher $p$ parmi les nombres premiers inférieurs ou égaux à $\sqrt{143}$.

**Étape 2 — Encadrer $\sqrt{143}$.**
On a $11^2 = 121$ et $12^2 = 144$, donc $11 < \sqrt{143} < 12$. Le plus grand nombre premier utilisable est donc $11$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les autres propositions.**
Les bornes $9$ et $10$ sont trop petites : elles oublieraient le diviseur premier $11$. La borne $13$ dépasse $\sqrt{143}$ : elle n'est pas celle du critère. En effet $143 = 11 \times 13$, et $11 \le \sqrt{143}$.

> **Conclusion.** La bonne réponse est la proposition C : « $p \le 11$ ».`,
    r`**Étape 1 — Éliminer les grands nombres composés.**
On part de $100$, qui est composé ($100 = 10^2$). $99 = 9 \times 11$ et $98 = 2 \times 49$ sont composés.

**Étape 2 — Tester $97$.**
Comme $9^2 = 81$ et $10^2 = 100$, on a $\sqrt{97} < 10$. Il suffit donc de tester $2$, $3$, $5$ et $7$. Or $97$ est impair, $9+7 = 16$ n'est pas divisible par $3$, il ne finit ni par $0$ ni par $5$, et $97 = 7 \times 13 + 6$.

**Étape 3 — Conclure.**
Aucun nombre premier $p \le \sqrt{97}$ ne divise $97$ : $97$ est premier. C'est le plus grand nombre premier inférieur ou égal à $100$.

> **Conclusion.** La valeur cherchée est $\boxed{97}$.`,
    r`**Étape 1 — Justifier A.**
$N = p_1 p_2 \cdots p_r + 1$. Pour chaque $p_i$ de la liste, $N = p_i(p_1 \cdots p_{i-1}p_{i+1}\cdots p_r) + 1$, donc le reste de la division de $N$ par $p_i$ vaut $1$. Aucun $p_i$ ne divise $N$ : A est vraie.

**Étape 2 — Justifier B et C.**
$N$ est supérieur à $1$, donc il admet un diviseur premier $q$. Comme aucun $p_i$ ne divise $N$, $q$ n'appartient pas à la liste : C est vraie. En revanche, $N$ n'est pas nécessairement premier lui-même ; par exemple $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$. B est fausse.

**Étape 3 — Justifier D.**
Le diviseur premier $q$ obtenu contredit l'hypothèse selon laquelle la liste contenait tous les nombres premiers. Il existe donc une infinité de nombres premiers : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $N$ n'est divisible par aucun des nombres $p_i$ de la liste. », la proposition C : « $N$ admet un diviseur premier $q$ absent de la liste $p_1, \ldots, p_r$. » et la proposition D : « Cette contradiction prouve qu'il existe une infinité de nombres premiers. ».`,
    r`**Étape 1 — Lister les nombres premiers inférieurs ou égaux à 10.**
Ce sont $2$, $3$, $5$ et $7$, soit quatre nombres.

**Étape 2 — Lister ceux compris entre 11 et 20.**
On trouve $11$, $13$, $17$ et $19$ : $11$ et $13$ ne sont divisibles ni par $2$ ni par $3$ ; $17$ n'est divisible ni par $2$, ni par $3$, ni par $5$ ; $19$ non plus.

**Étape 3 — Lister ceux compris entre 21 et 30.**
$21 = 3 \times 7$, $22$, $24$, $25$, $26$, $27$ et $28$ sont composés. Il reste $23$ et $29$, qui sont premiers. Au total : $4 + 4 + 2 = 10$ nombres premiers.

> **Conclusion.** Le nombre de nombres premiers inférieurs ou égaux à $30$ est $\boxed{10}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons $n \ge 2$ non premier. Alors $n$ est composé : il s'écrit $n = ab$ avec des entiers $a$ et $b$ tels que $2 \le a \le b < n$. En particulier $a \le \sqrt{n}$.

**Étape 2 — Trouver un diviseur premier.**
L'entier $a \ge 2$ admet un diviseur premier $p$. Alors $p \le a \le \sqrt{n}$ et, comme $p \mid a$ et $a \mid n$, on a $p \mid n$. Ainsi $n$ est divisible par un nombre premier $p \le \sqrt{n}$.

**Étape 3 — Conclure par contraposée.**
La contraposée dit : si aucun nombre premier $p \le \sqrt{n}$ ne divise $n$, alors $n$ n'est pas composé, donc $n$ est premier. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester les plus petites valeurs de $n$.**
Pour $n = 2$, les nombres sont $2$, $4$ et $6$ : $4$ et $6$ ne sont pas premiers. Pour $n = 3$, on obtient $3$, $5$ et $7$.

**Étape 2 — Vérifier que 3, 5 et 7 sont premiers.**
$3$ et $5$ sont premiers. Pour $7$, comme $\sqrt{7} < 3$, il suffit de tester $2$ : $7$ est impair, donc $7$ est premier. Le triplet $3$, $5$, $7$ convient.

**Étape 3 — Éliminer les autres propositions.**
Avec $n = 5$, on obtient $5$, $7$ et $9 = 3^2$ : échec. Avec $n = 7$, $9$ intervient aussi. Avec $n = 11$, $15 = 3 \times 5$ n'est pas premier. Le plus petit $n$ est donc $3$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Tester les nombres premiers après 5.**
Les nombres premiers supérieurs à $5$ sont $7$, $11$, $13$, etc. Pour $p = 7$, on a $p+2 = 9 = 3^2$, qui n'est pas premier : $7$ ne convient pas.

**Étape 2 — Tester $p = 11$.**
On a $11+2 = 13$. Pour vérifier que $13$ est premier, comme $\sqrt{13} < 4$, il suffit de tester $2$ et $3$ : $13$ est impair et $1+3 = 4$ n'est pas divisible par $3$. Donc $13$ est premier.

**Étape 3 — Conclure.**
$11$ est le plus petit nombre premier strictement supérieur à $5$ tel que $p+2$ soit premier : le couple $(11,13)$ est le premier couple de premiers jumeaux après $(5,7)$.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
    r`**Étape 1 — Justifier A.**
Comme $n$ est composé, il possède un diviseur $d$ tel que $2 \le d \le \sqrt{n}$. Ce diviseur $d$ admet lui-même un diviseur premier $p$, et $p \le d \le \sqrt{n}$. Donc A est vraie.

**Étape 2 — Justifier C et D.**
Le critère du cours dit que si aucun nombre premier $p \le \sqrt{n}$ ne divise $n$, alors $n$ est premier : C est vraie. Un entier composé $n = ab$ avec $2 \le a \le b < n$ possède au moins les trois diviseurs positifs distincts $1$, $a$ et $n$ : D est vraie.

**Étape 3 — Réfuter B.**
$n = 9$ n'est pas divisible par $2$ et pourtant $9 = 3^2$ n'est pas premier. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n$ admet un diviseur premier $p$ tel que $p \le \sqrt{n}$. », la proposition C : « Pour savoir si $n$ est premier, il suffit de tester les nombres premiers $p \le \sqrt{n}$. » et la proposition D : « $n$ possède au moins trois diviseurs positifs distincts. ».`,
    r`**Étape 1 — Lister les nombres premiers jusqu'à 20.**
Ce sont $2$, $3$, $5$, $7$, $11$, $13$, $17$ et $19$, soit huit nombres.

**Étape 2 — Lister ceux compris entre 21 et 40.**
On trouve $23$, $29$, $31$ et $37$. En effet, $23$, $29$ et $31$ ne sont divisibles par aucun premier inférieur à leur racine carrée ; $37$ non plus ($37 = 7 \times 5 + 2$). Cela ajoute quatre nombres.

**Étape 3 — Lister ceux compris entre 41 et 50.**
On trouve $41$, $43$ et $47$, soit trois nombres. Total : $8 + 4 + 3 = 15$ nombres premiers inférieurs ou égaux à $50$.

> **Conclusion.** Le nombre de nombres premiers inférieurs ou égaux à $50$ est $\boxed{15}$.`,
    r`**Étape 1 — Éliminer les entiers de 201 à 210.**
$201 = 3 \times 67$, $202$ est pair, $203 = 7 \times 29$, $204$ est pair, $205 = 5 \times 41$, $206$ est pair, $207 = 3 \times 69$, $208$ est pair, $209 = 11 \times 19$ et $210$ est pair. Aucun n'est premier.

**Étape 2 — Tester $211$.**
On a $\sqrt{211} < 15$, car $14^2 = 196$ et $15^2 = 225$. Les nombres premiers à tester sont $2$, $3$, $5$, $7$, $11$ et $13$. Or $211$ est impair, $2+1+1 = 4$ n'est pas divisible par $3$, il ne finit pas par $0$ ou $5$, $211 = 7 \times 30 + 1$, $211 = 11 \times 19 + 2$ et $211 = 13 \times 16 + 3$.

**Étape 3 — Conclure.**
Aucun nombre premier $p \le \sqrt{211}$ ne divise $211$ : $211$ est premier. C'est donc le plus petit nombre premier strictement supérieur à $200$.

> **Conclusion.** La valeur cherchée est $\boxed{211}$.`,
  ],
  "2nde-arithmetique-p11-s4": [
    r`**Étape 1 — Décomposer progressivement $36$.**
On a $36 = 4 \times 9 = 2^2 \times 3^2$. Les facteurs $2$ et $3$ sont premiers, donc cette écriture est la décomposition attendue.

**Étape 2 — Éliminer les autres propositions.**
B, $4 \times 9$, n'est pas une décomposition en facteurs premiers car $4$ et $9$ sont composés. C donne $2^3 \times 3 = 24 \neq 36$. D, $6^2$, utilise le facteur composé $6$.

**Étape 3 — Conclure.**
La décomposition correcte est $36 = 2^2 \times 3^2$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2^2 \times 3^2$ ».`,
    r`**Étape 1 — Décomposer $40$.**
On a $40 = 8 \times 5 = 2^3 \times 5$. Le facteur $5$ est premier, donc la décomposition complète est $2^3 \times 5^1$.

**Étape 2 — Lire l'exposant de $2$.**
Dans $2^3 \times 5$, l'exposant de $2$ est $3$. On peut vérifier que $2^3 = 8$ et $8 \times 5 = 40$.

**Étape 3 — Conclure.**
L'exposant cherché est $3$. On peut aussi vérifier que les divisions successives par $2$ sont au nombre de trois : $40 \div 2 = 20$, $20 \div 2 = 10$ et $10 \div 2 = 5$, qui est impair : il n'y a pas d'autre facteur $2$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Diviser $54$ par les plus petits nombres premiers.**
$54$ est pair : $54 = 2 \times 27$. Puis $27 = 3^3$. Donc $54 = 2 \times 3^3$.

**Étape 2 — Lire l'exposant de $3$.**
Dans $2^1 \times 3^3$, l'exposant du facteur premier $3$ vaut $3$. On vérifie que $2 \times 27 = 54$.

**Étape 3 — Conclure.**
L'exposant cherché est $3$. On vérifie que $54$ n'est pas divisible par $3^4 = 81$ : le facteur $3$ apparaît donc exactement trois fois dans la décomposition.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule du nombre de diviseurs.**
Pour $n = p^a$ avec $p$ premier, les diviseurs positifs sont $1, p, p^2, \ldots, p^a$. Il y en a $a+1$.

**Étape 2 — Calculer pour $a = 3$.**
Ainsi $\tau(p^3) = 3+1 = 4$. Les diviseurs sont explicitement $1$, $p$, $p^2$ et $p^3$.

**Étape 3 — Éliminer les autres propositions.**
A, $2$, oublierait $p$ et $p^2$. C, $6$, et D, $8$, ne correspondent pas à la formule $a+1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Décomposer $12$.**
On a $12 = 4 \times 3 = 2^2 \times 3^1$.

**Étape 2 — Appliquer le critère du carré parfait.**
Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. Ici l'exposant de $3$ vaut $1$, qui est impair.

**Étape 3 — Conclure.**
$12$ n'est pas un carré parfait : l'affirmation est fausse. On peut aussi observer que $\sqrt{12}$ n'est pas entier.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Décomposer $72$.**
On a $72 = 8 \times 9 = 2^3 \times 3^2$.

**Étape 2 — Appliquer la formule $\tau(n) = (\alpha+1)(\beta+1)$.**
Ici $\alpha = 3$ et $\beta = 2$, donc
$$\tau(72) = (3+1)(2+1) = 4 \times 3 = 12.$$

**Étape 3 — Vérifier.**
Les diviseurs positifs de $72$ sont $1$, $2$, $3$, $4$, $6$, $8$, $9$, $12$, $18$, $24$, $36$ et $72$, soit bien $12$ diviseurs.

> **Conclusion.** Le nombre de diviseurs est $\boxed{12}$.`,
    r`**Étape 1 — Décomposer $180$.**
On a $180 = 18 \times 10 = 2 \times 3^2 \times 2 \times 5 = 2^2 \times 3^2 \times 5$.

**Étape 2 — Appliquer la formule.**
Les exposants sont $2$, $2$ et $1$, donc
$$\tau(180) = (2+1)(2+1)(1+1) = 3 \times 3 \times 2 = 18.$$

**Étape 3 — Conclure.**
Le nombre de diviseurs positifs de $180$ est $18$. On peut le contrôler en regroupant les diviseurs deux à deux : $1$ et $180$, $2$ et $90$, $3$ et $60$, $4$ et $45$, $5$ et $36$, $6$ et $30$, $9$ et $20$, $10$ et $18$, $12$ et $15$, ce qui donne bien $9$ paires, donc $18$ diviseurs.

> **Conclusion.** Le nombre de diviseurs est $\boxed{18}$.`,
    r`**Étape 1 — Décomposer $144$.**
On a $144 = 12^2 = (2^2 \times 3)^2 = 2^4 \times 3^2$.

**Étape 2 — Appliquer le critère.**
Les exposants $4$ et $2$ sont tous les deux pairs. Donc $144$ est un carré parfait ; on le savait déjà puisque $144 = 12^2$.

**Étape 3 — Conclure.**
L'affirmation est vraie. On peut aussi compter ses diviseurs : $\tau(144) = (4+1)(2+1) = 15$, qui est impair.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer chaque nombre.**
$48 = 2^4 \times 3$ ; $72 = 2^3 \times 3^2$ ; $108 = 2^2 \times 3^3$ ; $196 = 14^2 = 2^2 \times 7^2$.

**Étape 2 — Appliquer le critère du carré parfait.**
$48$ a un exposant $1$ impair (celui de $3$). $72$ a un exposant $3$ impair (celui de $2$). $108$ a un exposant $3$ impair (celui de $3$). En revanche, dans $196 = 2^2 \times 7^2$, les exposants sont $2$ et $2$, tous pairs.

**Étape 3 — Conclure.**
Seul $196$ est un carré parfait : c'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $196$ ».`,
    r`**Étape 1 — Vérifier A et C.**
$60 = 4 \times 15 = 2^2 \times 3 \times 5$ : tous les facteurs sont premiers, A est vraie. $90 = 2 \times 45 = 2 \times 9 \times 5 = 2 \times 3^2 \times 5$ : tous les facteurs sont premiers, C est vraie.

**Étape 2 — Réfuter B et D.**
B s'écrit $84 = 4 \times 3 \times 7$ : le facteur $4 = 2^2$ n'est pas premier, donc ce n'est pas la décomposition en produit de facteurs premiers. De même, D contient $9 = 3^2$, qui n'est pas premier.

**Étape 3 — Conclure.**
Les seules décompositions valides sont celles des propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $60 = 2^2 \times 3 \times 5$ » et la proposition C : « $90 = 2 \times 3^2 \times 5$ ».`,
    r`**Étape 1 — Analyser la forme de $n$ pour avoir $6$ diviseurs.**
Si $n = p^a$, alors $a+1 = 6$, donc $a = 5$ et $n = p^5$. Le plus petit est $2^5 = 32$. Si $n = p^a q^b$ avec deux premiers distincts, il faut $(a+1)(b+1) = 6 = 2 \times 3$, d'où $a = 1$ et $b = 2$ (ou l'inverse).

**Étape 2 — Chercher le plus petit dans le deuxième cas.**
On teste $n = 2^2 \times 3 = 12$ (six diviseurs : $1,2,3,4,6,12$) et $n = 3^2 \times 2 = 18$, plus grand. Le plus petit candidat est donc $12$.

**Étape 3 — Comparer avec $32$.**
$12 < 32$, donc le plus petit entier possédant exactement $6$ diviseurs est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Identifier les exposants.**
Dans $n = 2^4 \times 3^3$, les exposants sont $\alpha = 4$ et $\beta = 3$.

**Étape 2 — Appliquer la formule du nombre de diviseurs.**
$$\tau(n) = (\alpha+1)(\beta+1) = (4+1)(3+1) = 5 \times 4 = 20.$$

**Étape 3 — Éliminer les autres propositions.**
A, $12$, correspondrait à $4 \times 3$, en oubliant d'ajouter $1$. B, $16$, et D, $24$, ne correspondent pas au produit $5 \times 4$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Décomposer $24$.**
On a $24 = 2^3 \times 3^1$.

**Étape 2 — Rendre les exposants pairs.**
Un carré parfait divisible par $24$ doit avoir des exposants pairs au moins égaux à ceux de $24$. Il faut donc au minimum $2^4$ (car $4$ est le plus petit exposant pair supérieur ou égal à $3$) et $3^2$ (car $2$ est le plus petit exposant pair supérieur ou égal à $1$).

**Étape 3 — Calculer et vérifier.**
Le plus petit candidat est $2^4 \times 3^2 = 16 \times 9 = 144$. On vérifie que $144 = 12^2$ et que $144 = 24 \times 6$. C'est donc le plus petit carré parfait divisible par $24$.

> **Conclusion.** La valeur cherchée est $\boxed{144}$.`,
    r`**Étape 1 — Vérifier A.**
Les exposants de $n = 2^3 \times 3^2 \times 5^1$ sont $3$, $2$ et $1$, donc $\tau(n) = (3+1)(2+1)(1+1) = 4 \times 3 \times 2 = 24$. A est vraie.

**Étape 2 — Vérifier B et D.**
B est fausse : les exposants $3$ et $1$ sont impairs, donc $n$ n'est pas un carré parfait. Le nombre $24$ de diviseurs est pair : D est vraie.

**Étape 3 — Vérifier C.**
$n^2 = 2^6 \times 3^4 \times 5^2$, donc $\tau(n^2) = (6+1)(4+1)(2+1) = 7 \times 5 \times 3 = 105$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n$ admet $24$ diviseurs positifs. », la proposition C : « $n^2$ admet $105$ diviseurs positifs. » et la proposition D : « Le nombre de diviseurs positifs de $n$ est pair. ».`,
    r`**Étape 1 — Écrire la décomposition de $n$.**
Si $n$ est un carré parfait, sa décomposition s'écrit $n = p_1^{2a_1} \cdots p_r^{2a_r}$, avec tous les exposants pairs.

**Étape 2 — Calculer le nombre de diviseurs.**
La formule donne $\tau(n) = (2a_1+1)(2a_2+1)\cdots(2a_r+1)$. Chaque facteur $2a_i+1$ est impair.

**Étape 3 — Conclure.**
Un produit de nombres impairs est impair, donc $\tau(n)$ est impair. L'affirmation est vraie. La réciproque est également vraie : $\tau(n)$ impair impose que tous les exposants soient pairs.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Recenser les formes possibles pour $\tau(n) = 10$.**
On peut avoir $n = p^9$ (car $9+1 = 10$), soit $2^9 = 512$ au minimum. On peut aussi avoir $n = p^4 q$ avec $p$ et $q$ premiers distincts, car $(4+1)(1+1) = 10$.

**Étape 2 — Chercher le plus petit $p^4 q$.**
Pour $p = 2$ et $q = 3$, on obtient $n = 2^4 \times 3 = 16 \times 3 = 48$. Pour $p = 3$ et $q = 2$, on obtient $3^4 \times 2 = 162$, plus grand. Les autres choix sont encore plus grands.

**Étape 3 — Comparer et vérifier.**
$48 < 512$, et $\tau(48) = (4+1)(1+1) = 10$. Le plus petit entier ayant exactement $10$ diviseurs est donc $48$.

> **Conclusion.** La valeur cherchée est $\boxed{48}$.`,
    r`**Étape 1 — Utiliser la caractérisation des carrés parfaits.**
Le nombre de diviseurs positifs de $n$ est impair si et seulement si $n$ est un carré parfait. Il faut donc chercher le plus petit carré parfait strictement supérieur à $100$.

**Étape 2 — Encadrer $100$.**
On a $10^2 = 100$ et $11^2 = 121$. Le plus petit carré parfait strictement supérieur à $100$ est donc $121$.

**Étape 3 — Vérifier.**
$121 = 11^2 = 2^0 \times 11^2$ a pour nombre de diviseurs $2+1 = 3$, qui est impair. Les diviseurs sont $1$, $11$ et $121$.

> **Conclusion.** La valeur cherchée est $\boxed{121}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $n = p^a q^b$, la formule donne $\tau(n) = (a+1)(b+1)$ : A est vraie. Les exposants de $n$ sont tous pairs si et seulement si chaque facteur $\alpha_i+1$ est impair, donc si et seulement si le produit $\tau(n)$ est impair : B est vraie.

**Étape 2 — Vérifier C.**
Si $n$ est un cube parfait, $n = m^3$ pour un entier $m$, et chaque exposant de $m^3$ vaut $3$ fois un exposant, donc est multiple de $3$. C est vraie.

**Étape 3 — Réfuter D.**
Le théorème de décomposition en produit de facteurs premiers affirme l'unicité : deux entiers distincts ne peuvent pas avoir la même décomposition. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n = p^a q^b$ avec $p$ et $q$ premiers distincts et $a, b \ge 1$, alors $\tau(n) = (a+1)(b+1)$. », la proposition B : « $\tau(n)$ est impair si et seulement si $n$ est un carré parfait. » et la proposition C : « Si $n$ est un cube parfait, alors tous les exposants de sa décomposition sont multiples de $3$. ».`,
    r`**Étape 1 — Recenser les formes possibles pour $\tau(n) = 8$.**
On peut avoir $n = p^7$, soit $2^7 = 128$ au minimum. On peut avoir $n = p^3 q$ avec $(3+1)(1+1) = 8$. On peut enfin avoir $n = pqr$ avec trois premiers distincts, car $2 \times 2 \times 2 = 8$.

**Étape 2 — Chercher le plus petit dans chaque forme.**
Pour $p^3 q$ : $2^3 \times 3 = 24$ (et $3^3 \times 2 = 54$). Pour $pqr$ : $2 \times 3 \times 5 = 30$.

**Étape 3 — Comparer et vérifier.**
$24 < 30 < 128$, et $\tau(24) = (3+1)(1+1) = 8$. Le plus petit entier possédant exactement $8$ diviseurs est donc $24$.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Décomposer $3600$.**
On a $3600 = 36 \times 100 = 2^2 \times 3^2 \times 2^2 \times 5^2 = 2^4 \times 3^2 \times 5^2$.

**Étape 2 — Appliquer la formule du nombre de diviseurs.**
Les exposants sont $4$, $2$ et $2$, donc
$$\tau(3600) = (4+1)(2+1)(2+1) = 5 \times 3 \times 3 = 45.$$

**Étape 3 — Éliminer les autres propositions.**
A, $30$, B, $36$, et D, $60$, ne correspondent pas au produit $5 \times 3 \times 3$. Seule la proposition C donne $45$.

> **Conclusion.** La bonne réponse est la proposition C : « $45$ ».`,
  ],
  "2nde-arithmetique-p11-s5": [
    r`**Étape 1 — Lister les diviseurs communs.**
Les diviseurs positifs de $12$ sont $1$, $2$, $3$, $4$, $6$ et $12$. Ceux de $18$ sont $1$, $2$, $3$, $6$, $9$ et $18$.

**Étape 2 — Prendre le plus grand diviseur commun.**
Les diviseurs communs sont $1$, $2$, $3$ et $6$. Le plus grand est $6$.

**Étape 3 — Éliminer les autres propositions.**
A, $2$, et B, $3$, sont des diviseurs communs mais pas le plus grand. D, $36$, est un multiple commun et non un diviseur commun. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Décomposer $36$ et $48$.**
On a $36 = 2^2 \times 3^2$ et $48 = 2^4 \times 3$.

**Étape 2 — Appliquer la formule du PGCD.**
On prend chaque facteur premier avec le plus petit exposant : $\mathrm{PGCD}(36,48) = 2^2 \times 3^1 = 4 \times 3 = 12$.

**Étape 3 — Vérifier.**
On contrôle que $36 = 12 \times 3$, $48 = 12 \times 4$ et $\mathrm{PGCD}(3,4) = 1$. Donc $12$ est bien le plus grand diviseur commun.

> **Conclusion.** Le PGCD est $\boxed{12}$.`,
    r`**Étape 1 — Décomposer $4$ et $6$.**
On a $4 = 2^2$ et $6 = 2 \times 3$.

**Étape 2 — Appliquer la formule du PPCM.**
On prend chaque facteur premier avec le plus grand exposant : $\mathrm{PPCM}(4,6) = 2^2 \times 3 = 4 \times 3 = 12$.

**Étape 3 — Vérifier.**
Les multiples de $4$ sont $4, 8, 12, 16,\ldots$ et ceux de $6$ sont $6, 12, 18,\ldots$ Le plus petit multiple commun est bien $12$. On vérifie aussi $\mathrm{PGCD}(4,6) \times \mathrm{PPCM}(4,6) = 2 \times 12 = 24 = 4 \times 6$.

> **Conclusion.** Le PPCM est $\boxed{12}$.`,
    r`**Étape 1 — Chercher les diviseurs communs.**
$17$ est un nombre premier, donc ses seuls diviseurs positifs sont $1$ et $17$. Or $25 = 5^2$ n'est divisible ni par $17$ ni par un multiple de $17$.

**Étape 2 — Identifier le PGCD.**
Le seul diviseur positif commun à $17$ et $25$ est donc $1$. Ainsi $\mathrm{PGCD}(17,25) = 1$ : les deux nombres sont premiers entre eux.

**Étape 3 — Éliminer les autres propositions.**
B, $5$, divise $25$ mais pas $17$. C, $17$, divise $17$ mais pas $25$. D, $25$, ne divise pas $17$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Le PGCD de $a$ et $b$ est le plus grand diviseur positif commun à $a$ et $b$.

**Étape 2 — Traduire « premiers entre eux ».**
Deux entiers sont premiers entre eux lorsque leur seul diviseur positif commun est $1$. Cela signifie exactement que leur plus grand diviseur commun vaut $1$, c'est-à-dire $\mathrm{PGCD}(a,b) = 1$.

**Étape 3 — Conclure.**
L'équivalence est vraie : « $a$ et $b$ premiers entre eux » et « $\mathrm{PGCD}(a,b) = 1$ » sont deux formulations de la même propriété.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer $84$ et $126$.**
On a $84 = 4 \times 21 = 2^2 \times 3 \times 7$ et $126 = 2 \times 63 = 2 \times 3^2 \times 7$.

**Étape 2 — Prendre les exposants minimaux.**
Pour chaque facteur premier présent dans les deux décompositions : $2^1$, $3^1$ et $7^1$. Donc
$$\mathrm{PGCD}(84,126) = 2 \times 3 \times 7 = 42.$$

**Étape 3 — Vérifier.**
On a $84 = 42 \times 2$ et $126 = 42 \times 3$, avec $\mathrm{PGCD}(2,3) = 1$. Le PGCD est donc bien $42$.

> **Conclusion.** Le PGCD est $\boxed{42}$.`,
    r`**Étape 1 — Décomposer $18$ et $24$.**
On a $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$.

**Étape 2 — Prendre les exposants maximaux.**
Pour le facteur $2$, le plus grand exposant est $3$ ; pour le facteur $3$, c'est $2$. Donc
$$\mathrm{PPCM}(18,24) = 2^3 \times 3^2 = 8 \times 9 = 72.$$

**Étape 3 — Vérifier par la formule du produit.**
$\mathrm{PGCD}(18,24) = 2 \times 3 = 6$, et $6 \times 72 = 432 = 18 \times 24$. Le PPCM est donc bien $72$.

> **Conclusion.** Le PPCM est $\boxed{72}$.`,
    r`**Étape 1 — Rappeler la relation entre PGCD, PPCM et produit.**
Pour $a, b > 0$, on a $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$.

**Étape 2 — Calculer le PPCM.**
Ici $\mathrm{PPCM}(a,b) = \dfrac{ab}{\mathrm{PGCD}(a,b)} = \dfrac{1440}{12} = 120$.

**Étape 3 — Éliminer les autres propositions.**
A, $12$, recopie le PGCD. C, $144$, ne vérifie pas $12 \times 144 = 1728 \neq 1440$. D, $17280$, est le produit $12 \times 1440$, qui oublie la division par le PGCD. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $120$ ».`,
    r`**Étape 1 — Utiliser une combinaison linéaire.**
Supposons que $d$ divise à la fois $n$ et $n+1$. Alors $d$ divise leur différence $(n+1) - n = 1$.

**Étape 2 — En déduire $d = 1$.**
Le seul diviseur positif de $1$ est $1$. Donc le PGCD de $n$ et $n+1$ vaut $1$.

**Étape 3 — Conclure et illustrer.**
L'affirmation est vraie pour tout entier $n$. Par exemple $\mathrm{PGCD}(7,8) = 1$ et $\mathrm{PGCD}(20,21) = 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester le couple A.**
$14 = 2 \times 7$ et $21 = 3 \times 7$, donc $7$ divise les deux nombres : $\mathrm{PGCD}(14,21) = 7$. Le couple A n'est pas premier entre eux.

**Étape 2 — Tester B et C.**
$15 = 3 \times 5$ et $28 = 2^2 \times 7$ : aucun facteur premier commun, donc $\mathrm{PGCD}(15,28) = 1$. De même $9 = 3^2$ et $16 = 2^4$ n'ont aucun facteur premier commun, donc $\mathrm{PGCD}(9,16) = 1$.

**Étape 3 — Tester D.**
$12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, donc $\mathrm{PGCD}(12,18) = 6$. Le couple D n'est pas premier entre eux.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(15\,;\,28)$ » et la proposition C : « $(9\,;\,16)$ ».`,
    r`**Étape 1 — Traduire la condition.**
$\mathrm{PPCM}(6,n) = 60$ impose que $n$ soit un diviseur de $60$ et que $60$ soit un multiple de $6$. Les diviseurs positifs de $60$ inférieurs à $20$ sont $1, 2, 3, 4, 5, 6, 10, 12, 15$.

**Étape 2 — Tester les candidats.**
Pour $n = 10$, $\mathrm{PPCM}(6,10) = 30$. Pour $n = 12$, $\mathrm{PPCM}(6,12) = 12$. Pour $n = 15$, $\mathrm{PPCM}(6,15) = 30$. Aucun de ces candidats ne convient.

**Étape 3 — Tester $n = 20$.**
On a $6 = 2 \times 3$ et $20 = 2^2 \times 5$, donc $\mathrm{PPCM}(6,20) = 2^2 \times 3 \times 5 = 60$. Le plus petit entier $n > 0$ cherché est donc $20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Première division euclidienne.**
$135 = 84 \times 1 + 51$.

**Étape 2 — Poursuivre l'algorithme.**
$84 = 51 \times 1 + 33$, puis $51 = 33 \times 1 + 18$, $33 = 18 \times 1 + 15$, $18 = 15 \times 1 + 3$ et $15 = 3 \times 5 + 0$.

**Étape 3 — Lire le dernier reste non nul.**
Le dernier reste non nul est $3$, donc $\mathrm{PGCD}(135,84) = 3$. On élimine A, $6$, B, $9$, et C, $21$, qui ne divisent pas $135$ pour $6$ et $9$, ni $84$ pour $21$. La réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Appliquer la formule du PGCD.**
Pour chaque facteur premier, on garde le plus petit exposant. Ici :
$$\mathrm{PGCD}(2^5 \times 3^4 \times 5^2\,;\,2^3 \times 3^6 \times 5) = 2^3 \times 3^4 \times 5.$$

**Étape 2 — Calculer la valeur.**
$2^3 = 8$, $3^4 = 81$ et $5^1 = 5$, donc $8 \times 81 \times 5 = 648 \times 5 = 3240$.

**Étape 3 — Vérifier.**
Le résultat divise bien les deux nombres : les exposants $3$, $4$ et $1$ sont inférieurs ou égaux aux exposants correspondants de chaque décomposition.

> **Conclusion.** Le PGCD est $\boxed{3240}$.`,
    r`**Étape 1 — Décomposer $a$ et $b$ sur la même liste de premiers.**
$a = 2^3 \times 3^1 \times 5^2 \times 7^0$ et $b = 2^2 \times 3^2 \times 5^0 \times 7^1$.

**Étape 2 — Vérifier A et B.**
Le PGCD prend les exposants minimaux : $2^2 \times 3^1 \times 5^0 \times 7^0 = 2^2 \times 3$ : A est vraie. Le PPCM prend les exposants maximaux : $2^3 \times 3^2 \times 5^2 \times 7$ : B est vraie.

**Étape 3 — Vérifier C et D.**
$7$ divise $b$ mais pas $a$, et $5$ divise $a$ mais pas $b$ : $a$ et $b$ ne sont pas premiers entre eux, C est fausse. La relation $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$ est vraie pour tous $a,b > 0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a,b) = 2^2 \times 3$ », la proposition B : « $\mathrm{PPCM}(a,b) = 2^3 \times 3^2 \times 5^2 \times 7$ » et la proposition D : « $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$ ».`,
    r`**Étape 1 — Utiliser la relation du produit.**
Pour $a,b > 0$, on a $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$. Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PGCD}(a,b) = 1$.

**Étape 2 — En déduire le PPCM.**
En remplaçant dans la relation : $1 \times \mathrm{PPCM}(a,b) = ab$, donc $\mathrm{PPCM}(a,b) = ab$.

**Étape 3 — Illustrer et conclure.**
Par exemple, $4$ et $9$ sont premiers entre eux et $\mathrm{PPCM}(4,9) = 36 = 4 \times 9$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition sur $n$.**
$\mathrm{PGCD}(n,84) = 14$ signifie que $14 \mid n$ et que $n = 14k$ avec $\mathrm{PGCD}(k,6) = 1$, car $84 = 14 \times 6$. En effet $\mathrm{PGCD}(14k,84) = 14\,\mathrm{PGCD}(k,6)$.

**Étape 2 — Traduire $n > 100$.**
On veut $14k > 100$, soit $k > 7,14\ldots$ Le plus petit entier $k \ge 8$ tel que $\mathrm{PGCD}(k,6) = 1$ est $k = 11$ : en effet $8$ est pair, $9$ est divisible par $3$ et $10$ est pair.

**Étape 3 — Calculer et vérifier.**
Pour $k = 11$, $n = 14 \times 11 = 154$. On a $154 = 2 \times 7 \times 11$ et $84 = 2^2 \times 3 \times 7$, donc $\mathrm{PGCD}(154,84) = 2 \times 7 = 14$. Le nombre cherché est $154$.

> **Conclusion.** La valeur cherchée est $\boxed{154}$.`,
    r`**Étape 1 — Poser $a = 6a'$ et $b = 6b'$.**
Comme $\mathrm{PGCD}(a,b) = 6$, on peut écrire $a = 6a'$ et $b = 6b'$ avec $\mathrm{PGCD}(a',b') = 1$. Alors $\mathrm{PPCM}(a,b) = 6a'b'$ (car $a'b'$ est le PPCM de $a'$ et $b'$ lorsqu'ils sont premiers entre eux).

**Étape 2 — Utiliser le PPCM imposé.**
On veut $6a'b' = 180$, donc $a'b' = 30$, avec $\mathrm{PGCD}(a',b') = 1$. Comme $30 = 2 \times 3 \times 5$ est le produit de trois nombres premiers distincts, chaque facteur premier $2$, $3$ ou $5$ doit être attribué entièrement à $a'$ ou à $b'$.

**Étape 3 — Compter les répartitions.**
Il y a $2$ choix pour $2$, $2$ choix pour $3$ et $2$ choix pour $5$, soit $2^3 = 8$ couples ordonnés $(a',b')$. Les couples $(a,b) = (6a',6b')$ sont donc au nombre de $8$.

> **Conclusion.** Le nombre de couples est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Pour $a,b > 0$, la relation $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$ est vraie : A est vraie. Le PGCD divise $a$ et $b$ par définition : B est vraie. Le PPCM est un multiple commun de $a$ et $b$ par définition : C est vraie.

**Étape 2 — Réfuter D.**
Le PGCD divise $a$ et $b$, donc $\mathrm{PGCD}(a,b) \le \min(a,b)$. Le PPCM est un multiple de $a$ et $b$, donc $\mathrm{PPCM}(a,b) \ge \max(a,b)$. Ainsi $\mathrm{PGCD}(a,b) \le \mathrm{PPCM}(a,b)$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab$ », la proposition B : « $\mathrm{PGCD}(a,b)$ divise $a$ et $b$. » et la proposition C : « $\mathrm{PPCM}(a,b)$ est un multiple de $a$ et de $b$. ».`,
    r`**Étape 1 — Décomposer les trois entiers.**
$12 = 2^2 \times 3$, $18 = 2 \times 3^2$ et $30 = 2 \times 3 \times 5$.

**Étape 2 — Calculer le PPCM de proche en proche.**
$\mathrm{PPCM}(12,18) = 2^2 \times 3^2 = 36$. Puis $\mathrm{PPCM}(36,30)$ : $36 = 2^2 \times 3^2$ et $30 = 2 \times 3 \times 5$, donc le PPCM vaut $2^2 \times 3^2 \times 5 = 36 \times 5 = 180$.

**Étape 3 — Vérifier.**
$180 = 12 \times 15 = 18 \times 10 = 30 \times 6$ est bien un multiple commun. Aucun multiple commun plus petit ne peut contenir moins de $2^2$, $3^2$ et $5$. Donc le PPCM est $180$.

> **Conclusion.** Le PPCM est $\boxed{180}$.`,
    r`**Étape 1 — Remarquer une relation entre les deux nombres.**
On a $6n+3 = 3(2n+1)$. Ainsi $2n+1$ divise $6n+3$, donc $2n+1$ est un diviseur commun à $2n+1$ et $6n+3$.

**Étape 2 — Montrer que c'est le PGCD.**
Comme $2n+1$ est un diviseur commun, le PGCD est au moins $2n+1$. Mais le PGCD de deux entiers divise chacun d'eux, donc il divise $2n+1$ et ne peut pas dépasser $2n+1$. Par conséquent $\mathrm{PGCD}(2n+1,6n+3) = 2n+1$.

**Étape 3 — Éliminer les autres propositions.**
A, $1$, et B, $3$, sont faux dès que $n$ est assez grand : pour $n = 1$, $\mathrm{PGCD}(3,9) = 3 \neq 1$. D, $6n+3$, est faux car $6n+3$ ne divise pas $2n+1$ pour $n \ge 1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2n+1$ ».`,
  ],
  "2nde-arithmetique-p11-s6": [
    r`**Étape 1 — Rappeler le théorème de Bézout.**
Pour $a$ et $b$ non tous nuls, il existe des entiers $u$ et $v$ tels que $au+bv = \mathrm{PGCD}(a,b)$.

**Étape 2 — Analyser les autres propositions.**
D, $au+bv = 1$, n'est possible que si $a$ et $b$ sont premiers entre eux ; ce n'est pas le cas général. A et B donnent des valeurs $0$ ou $ab$, qui ne correspondent pas au PGCD.

**Étape 3 — Conclure.**
La bonne formule est $au+bv = \mathrm{PGCD}(a,b)$, c'est-à-dire la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $au+bv = \mathrm{PGCD}(a,b)$ ».`,
    r`**Étape 1 — Identifier les coefficients dans l'égalité donnée.**
L'énoncé fournit $1 = 3 \times 5 - 2 \times 7$. On réordonne : $1 = 7 \times (-2) + 5 \times 3$.

**Étape 2 — Comparer avec $7u+5v = 1$.**
En identifiant les coefficients de $7$ et de $5$, on lit $u = -2$ et $v = 3$.

**Étape 3 — Vérifier.**
$7 \times (-2) + 5 \times 3 = -14 + 15 = 1$. Le coefficient $u$ cherché est bien $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Reconnaître l'hypothèse.**
Dire que $a$ et $b$ sont premiers entre eux signifie que $\mathrm{PGCD}(a,b) = 1$.

**Étape 2 — Appliquer le théorème de Bézout.**
Le théorème de Bézout affirme que pour tous entiers $a$ et $b$ non tous nuls, il existe des entiers $u$ et $v$ tels que $au+bv = \mathrm{PGCD}(a,b)$. Ici le PGCD vaut $1$, donc $au+bv = 1$.

**Étape 3 — Conclure.**
L'affirmation est vraie pour tous entiers $a$ et $b$ premiers entre eux. Par exemple, pour $a = 5$ et $b = 3$, on a $5 \times (-1) + 3 \times 2 = 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le lemme de Gauss.**
Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$.

**Étape 2 — Écarter les autres propositions.**
Rien n'indique que $a$ divise $b$ (B) ni que $b$ divise $c$ (C). La conclusion $ab \mid c$ (D) est plus forte que le lemme de Gauss et n'est pas garantie par l'hypothèse $a \mid bc$ seule.

**Étape 3 — Conclure.**
La seule conclusion garantie est $a \mid c$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $a \mid c$ ».`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
On sait que $5 \mid 3c$ et que $\mathrm{PGCD}(5,3) = 1$. Le lemme de Gauss affirme alors que $5 \mid c$.

**Étape 2 — Vérifier sur un exemple.**
Si $3c = 25$, alors $c$ ne serait pas entier ; les valeurs de $c$ possibles sont des multiples de $5$. Par exemple $c = 5$ donne $3c = 15 = 5 \times 3$.

**Étape 3 — Conclure.**
L'entier qui divise certainement $c$ est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler le critère de solvabilité.**
L'équation $ax+by = c$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a,b) \mid c$.

**Étape 2 — Tester A, C et D.**
A : $\mathrm{PGCD}(6,9) = 3$ et $3 \mid 12$, donc solutions. C : $\mathrm{PGCD}(8,12) = 4$ et $4 \mid 20$, donc solutions. D : $\mathrm{PGCD}(14,21) = 7$ et $7 \mid 35$, donc solutions.

**Étape 3 — Tester B.**
B : $\mathrm{PGCD}(10,15) = 5$, mais $5 \nmid 7$, donc aucune solution entière. Les équations A, C et D sont les seules solvables.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $6x+9y = 12$ », la proposition C : « $8x+12y = 20$ » et la proposition D : « $14x+21y = 35$ ».`,
    r`**Étape 1 — Traduire la congruence par une équation de Bézout.**
$5x \equiv 1 \pmod{7}$ signifie que $5x - 1$ est un multiple de $7$ : il existe $y \in \mathbb{Z}$ tel que $5x - 7y = 1$, ou encore $5x + 7(-y) = 1$.

**Étape 2 — Tester les plus petits entiers positifs.**
$x = 1$ donne $5 \not\equiv 1$ ; $x = 2$ donne $10 \equiv 3$ ; $x = 3$ donne $15 = 2 \times 7 + 1 \equiv 1 \pmod{7}$. Donc $x = 3$ convient.

**Étape 3 — Vérifier et conclure.**
$5 \times 3 = 15 = 7 \times 2 + 1$, donc $5 \times 3 - 7 \times 2 = 1$. Le plus petit entier positif solution est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Tester le couple B.**
Pour $(x,y) = (-1,1)$ : $12 \times (-1) + 18 \times 1 = -12 + 18 = 6$. Le couple B est solution.

**Étape 2 — Éliminer les autres propositions.**
A : $12 \times 1 + 18 \times (-1) = 12 - 18 = -6 \neq 6$. C : $12 + 18 = 30 \neq 6$. D : $12 \times 2 + 18 \times (-2) = 24 - 36 = -12 \neq 6$.

**Étape 3 — Conclure.**
Le seul couple solution parmi les propositions est $(-1\,;\,1)$, proposition B. On peut vérifier la cohérence : $\mathrm{PGCD}(12,18) = 6$ divise $6$, donc l'équation admet bien des solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1\,;\,1)$ ».`,
    r`**Étape 1 — Calculer le PGCD de $6$ et $10$.**
On a $6 = 2 \times 3$ et $10 = 2 \times 5$, donc $\mathrm{PGCD}(6,10) = 2$.

**Étape 2 — Appliquer le critère de solvabilité.**
L'équation $6x+10y = 7$ admet des solutions entières si et seulement si $2 \mid 7$. Or $7$ est impair, donc $2 \nmid 7$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution entière : l'affirmation est fausse. On pouvait aussi remarquer que $6x+10y = 2(3x+5y)$ est toujours pair et ne peut donc pas valoir $7$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'équation en congruence.**
$4x+7y = 1$ équivaut à $4x \equiv 1 \pmod{7}$, car $7y = 1 - 4x$.

**Étape 2 — Tester les petits entiers positifs.**
$x = 1$ donne $4x = 4 \not\equiv 1 \pmod{7}$. $x = 2$ donne $4x = 8 \equiv 1 \pmod{7}$, donc $x = 2$ convient, avec $y = -1$ : $4 \times 2 + 7 \times (-1) = 8 - 7 = 1$.

**Étape 3 — Conclure.**
Le plus petit entier strictement positif $x$ solution est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le lemme de Gauss.**
On a $15 \mid 4n$ et $\mathrm{PGCD}(4,15) = 1$ (car $4 = 2^2$ et $15 = 3 \times 5$ n'ont aucun facteur premier commun). Le lemme de Gauss donne donc $15 \mid n$.

**Étape 2 — Chercher le plus petit $n > 100$.**
Les multiples positifs de $15$ sont $15, 30, 45, 60, 75, 90, 105, \ldots$ Le premier strictement supérieur à $100$ est $105$.

**Étape 3 — Vérifier.**
$4 \times 105 = 420 = 15 \times 28$, donc $15 \mid 4n$ pour $n = 105$. Le nombre cherché est bien $105$.

> **Conclusion.** La valeur cherchée est $\boxed{105}$.`,
    r`**Étape 1 — Appliquer le lemme de Gauss deux fois.**
Comme $\mathrm{PGCD}(a,b) = 1$ et $a \mid c$, l'égalité $c = ka$ montre que $b \mid ka$ (car $b \mid c$). Par le lemme de Gauss, $b \mid k$. Il existe donc $l$ tel que $k = lb$.

**Étape 2 — En déduire $ab \mid c$.**
Alors $c = ka = lba = ab \times l$, donc $ab \mid c$. La proposition D est vraie.

**Étape 3 — Éliminer les autres propositions.**
A, $ab = c$, est faux en général : $a = 2$, $b = 3$, $c = 12$ donne $ab = 6 \neq 12$. B, $a+b \mid c$, est faux : $2+3 = 5$ ne divise pas $12$. C, $c \mid ab$, est faux car $c$ est un multiple de $ab$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $ab \mid c$ ».`,
    r`**Étape 1 — Utiliser la congruence modulo 5.**
$3x+5y = 100$ donne $3x \equiv 100 \pmod{5}$. Or $100 \equiv 0 \pmod{5}$, donc $3x \equiv 0 \pmod{5}$. Comme $3$ est inversible modulo $5$, on obtient $x \equiv 0 \pmod{5}$.

**Étape 2 — Lister les valeurs de $x$ possibles.**
Avec $0 \le x \le 10$, les candidats sont $x = 0$, $x = 5$ et $x = 10$. Pour chacun, $y = (100-3x)/5$ doit être entier et positif.

**Étape 3 — Calculer les couples.**
$x = 0$ donne $y = 20$ ; $x = 5$ donne $y = 85/5 = 17$ ; $x = 10$ donne $y = 70/5 = 14$. Les trois couples $(0,20)$, $(5,17)$ et $(10,14)$ conviennent. Il y a donc $3$ solutions.

> **Conclusion.** Le nombre de couples est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est exactement le lemme de Gauss : si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$. A est vraie. B est la conséquence classique : si $a$ et $b$ divisent $c$ et sont premiers entre eux, alors $ab \mid c$. B est vraie.

**Étape 2 — Vérifier C.**
L'équation $ax+by = c$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a,b)$ divise $c$. C est vraie.

**Étape 3 — Réfuter D.**
Les coefficients de Bézout ne sont pas uniques : si $(u,v)$ convient, alors $(u+b, v-a)$ convient aussi. Par exemple $2 \times 1 + 3 \times (-1) = -1$ et $2 \times (-2) + 3 \times 1 = -1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\mathrm{PGCD}(a,b) = 1$ et $a \mid bc$, alors $a \mid c$. », la proposition B : « Si $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$. » et la proposition C : « L'équation $ax+by = c$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a,b) \mid c$. ».`,
    r`**Étape 1 — Reconnaître la situation.**
Si $a$ et $b$ sont premiers entre eux, alors $\mathrm{PGCD}(a,b) = 1$.

**Étape 2 — Appliquer Bézout.**
Le théorème de Bézout assure l'existence d'entiers $u$ et $v$ tels que $au+bv = \mathrm{PGCD}(a,b)$, soit ici $au+bv = 1$.

**Étape 3 — Illustrer et conclure.**
Par exemple, $7$ et $5$ sont premiers entre eux et $7 \times (-2) + 5 \times 3 = 1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le PGCD de $15$ et $25$.**
$15 = 3 \times 5$ et $25 = 5^2$, donc $\mathrm{PGCD}(15,25) = 5$.

**Étape 2 — Appliquer le critère de solvabilité.**
L'équation $15x+25y = 10$ admet des solutions entières si et seulement si $\mathrm{PGCD}(15,25) \mid 10$. Ici $5 \mid 10$, donc l'équation admet des solutions : la proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $5$ divise bien $10$. C est fausse car le PGCD n'est pas $1$. D est fausse : si $(x,y)$ est solution, alors $(x+5, y-3)$ est aussi solution, car $15(x+5)+25(y-3) = 15x+25y+75-75 = 10$. Il y a donc une infinité de solutions. Une solution particulière est $(-1\,;\,1)$ : $-15+25 = 10$. Seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « Elle admet des solutions entières car $\mathrm{PGCD}(15,25) = 5$ divise $10$. ».`,
    r`**Étape 1 — Réduire modulo 13.**
L'égalité $17x+13y = 1$ donne, modulo $13$, $17x \equiv 1 \pmod{13}$. Comme $17 \equiv 4 \pmod{13}$, on cherche $x$ tel que $4x \equiv 1 \pmod{13}$.

**Étape 2 — Trouver l'inverse de 4 modulo 13.**
En testant les petits entiers, $4 \times 10 = 40 = 3 \times 13 + 1$, donc $10$ est l'inverse de $4$ modulo $13$. Ainsi $x \equiv 10 \pmod{13}$.

**Étape 3 — Vérifier et conclure.**
Pour $x = 10$, $17 \times 10 = 170$, et $170 - 1 = 169 = 13 \times 13$, donc $y = -13$ convient : $17 \times 10 + 13 \times (-13) = 1$. Le plus petit $x > 0$ est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Traduire la première condition.**
$5 \mid (3n+1)$ donne $3n \equiv -1 \equiv 4 \pmod{5}$. L'inverse de $3$ modulo $5$ est $2$ (car $3 \times 2 = 6 \equiv 1$), donc $n \equiv 2 \times 4 = 8 \equiv 3 \pmod{5}$.

**Étape 2 — Traduire la seconde condition.**
$7 \mid (2n+1)$ donne $2n \equiv -1 \equiv 6 \pmod{7}$. L'inverse de $2$ modulo $7$ est $4$ (car $2 \times 4 = 8 \equiv 1$), donc $n \equiv 4 \times 6 = 24 \equiv 3 \pmod{7}$.

**Étape 3 — Combiner et chercher au-delà de 100.**
Ainsi $n \equiv 3 \pmod{5}$ et $n \equiv 3 \pmod{7}$, donc $n \equiv 3 \pmod{35}$. Les nombres solutions sont $3, 38, 73, 108, \ldots$ Le plus petit strictement supérieur à $100$ est $n = 108$. Vérification : $3 \times 108 + 1 = 325 = 5 \times 65$ et $2 \times 108 + 1 = 217 = 7 \times 31$.

> **Conclusion.** La valeur cherchée est $\boxed{108}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le lemme de Gauss : $a \mid bc$ et $\mathrm{PGCD}(a,b) = 1$ entraînent $a \mid c$. A est vraie. B est la conséquence classique pour deux diviseurs premiers entre eux : $a \mid c$, $b \mid c$ et $\mathrm{PGCD}(a,b) = 1$ donnent $ab \mid c$. B est vraie.

**Étape 2 — Réfuter C.**
La divisibilité d'un produit ne se répartit pas ainsi : $6 \mid (2 \times 3)$, mais $6 \nmid 2$ et $6 \nmid 3$. C est fausse.

**Étape 3 — Vérifier D.**
Supposons $\mathrm{PGCD}(a,b) = 1$ et $\mathrm{PGCD}(a,c) = 1$. Si un nombre premier $p$ divisait $a$ et $bc$, alors $p$ diviserait $bc$, donc $p$ diviserait $b$ ou $c$ (car $p$ est premier). Cela contredirait $\mathrm{PGCD}(a,b) = 1$ ou $\mathrm{PGCD}(a,c) = 1$. Donc $\mathrm{PGCD}(a,bc) = 1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \mid bc$ et $\mathrm{PGCD}(a,b) = 1$, alors $a \mid c$. », la proposition B : « Si $\mathrm{PGCD}(a,b) = 1$, $a \mid c$ et $b \mid c$, alors $ab \mid c$. » et la proposition D : « Si $\mathrm{PGCD}(a,b) = 1$ et $\mathrm{PGCD}(a,c) = 1$, alors $\mathrm{PGCD}(a,bc) = 1$. ».`,
    r`**Étape 1 — Simplifier l'équation.**
$35x+21y = 14$ équivaut à $5x+3y = 2$ en divisant par $7$. Comme $\mathrm{PGCD}(5,3) = 1$, l'équation admet des solutions.

**Étape 2 — Résoudre la congruence modulo 3.**
$5x+3y = 2$ donne $5x \equiv 2 \pmod{3}$, soit $2x \equiv 2 \pmod{3}$, donc $x \equiv 1 \pmod{3}$ (inverse de $2$ modulo $3$).

**Étape 3 — Lister les valeurs de $x$ et vérifier.**
Entre $0$ et $20$, les entiers congrus à $1$ modulo $3$ sont $1, 4, 7, 10, 13, 16, 19$, soit $7$ valeurs. Pour chacune, $y = (2-5x)/3$ est entier (par exemple $x = 1$ donne $y = -1$). Il y a donc $7$ couples solutions.

> **Conclusion.** Le nombre de couples est $\boxed{7}$.`,
  ],
  "2nde-arithmetique-p11-s7": [
    r`**Étape 1 — Rappeler le critère de divisibilité par 5.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$.

**Étape 2 — Éliminer les autres propositions.**
B, $0$ seulement, oublie les nombres qui se terminent par $5$, comme $15$. C, $5$ seulement, oublie ceux qui se terminent par $0$, comme $20$. D est le critère de divisibilité par $2$ : par exemple $12$ finit par un chiffre pair mais n'est pas divisible par $5$.

**Étape 3 — Conclure.**
Le chiffre des unités doit donc être $0$ ou $5$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ou $5$ ».`,
    r`**Étape 1 — Utiliser le critère de divisibilité par 5.**
Le reste de la division par $5$ dépend uniquement du chiffre des unités. Pour $1234$, ce chiffre est $4$.

**Étape 2 — Effectuer la division.**
On a $1234 = 5 \times 246 + 4$. Le reste est $4$.

**Étape 3 — Vérifier.**
$5 \times 246 = 1230$ et $1230 + 4 = 1234$. L'encadrement $0 \le 4 < 5$ est respecté. Le reste est bien $4$.

> **Conclusion.** Le reste est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 9.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.

**Étape 2 — Calculer la somme des chiffres de $234$.**
$2 + 3 + 4 = 9$, et $9$ est divisible par $9$.

**Étape 3 — Vérifier et conclure.**
On a $234 = 9 \times 26$ : le reste de la division par $9$ est nul. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le critère de divisibilité par 4.**
Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.

**Étape 2 — Appliquer à $316$.**
Les deux derniers chiffres de $316$ forment le nombre $16$. Or $16 = 4 \times 4$ est divisible par $4$. Donc $316$ est divisible par $4$ (en effet $316 = 4 \times 79$).

**Étape 3 — Éliminer les autres propositions.**
A, la somme des chiffres, intervient pour les critères de $3$ et $9$, pas pour $4$. B, la parité du chiffre des unités, est le critère de $2$. D ne correspond à aucun critère. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $16$ est divisible par $4$ ».`,
    r`**Étape 1 — Utiliser le critère de divisibilité par 8.**
Un entier est divisible par $8$ si et seulement si le nombre formé par ses trois derniers chiffres est divisible par $8$.

**Étape 2 — Calculer le reste de $572$ par $8$.**
$572 = 8 \times 71 + 4$, car $8 \times 71 = 568$. Le reste est donc $4$.

**Étape 3 — Vérifier.**
$568 + 4 = 572$ et $0 \le 4 < 8$. Le reste de la division euclidienne de $572$ par $8$ est bien $4$.

> **Conclusion.** Le reste est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 9.**
Un entier et la somme de ses chiffres ont le même reste dans la division euclidienne par $9$.

**Étape 2 — Calculer la somme des chiffres.**
Pour $4721$, on a $4 + 7 + 2 + 1 = 14$. Or $14 = 9 \times 1 + 5$, donc $14 \equiv 5 \pmod{9}$.

**Étape 3 — Conclure.**
On a $4721 = 9 \times 524 + 5$, donc le reste de la division euclidienne de $4721$ par $9$ est $5$.

> **Conclusion.** Le reste est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 8.**
Il suffit d'examiner le nombre formé par les trois derniers chiffres de chaque entier.

**Étape 2 — Tester A, B et C.**
$1234$ se termine par $234$, or $234 = 8 \times 29 + 2$ : pas divisible par $8$. $2316$ se termine par $316$, or $316 = 8 \times 39 + 4$. $3452$ se termine par $452$, or $452 = 8 \times 56 + 4$.

**Étape 3 — Tester D.**
$4568$ se termine par $568$, et $568 = 8 \times 71$. Donc $4568$ est divisible par $8$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $4568$ ».`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 11.**
On calcule la somme alternée des chiffres de $2319$ en partant de la droite : $9 - 1 + 3 - 2$.

**Étape 2 — Calculer cette somme.**
$9 - 1 + 3 - 2 = 8 + 3 - 2 = 9$. Le nombre $9$ n'est pas divisible par $11$.

**Étape 3 — Vérifier et conclure.**
On a $2319 = 11 \times 210 + 9$ : le reste vaut $9$, donc $2319$ n'est pas divisible par $11$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 9.**
Le nombre $45x2$ est divisible par $9$ si et seulement si $4 + 5 + x + 2 = 11 + x$ est divisible par $9$.

**Étape 2 — Encadrer la somme.**
Comme $x$ est un chiffre, $0 \le x \le 9$, donc $11 \le 11+x \le 20$. Le seul multiple de $9$ dans cet intervalle est $18$.

**Étape 3 — Résoudre et vérifier.**
$11 + x = 18$ donne $x = 7$. On vérifie : $4 + 5 + 7 + 2 = 18$, et $4572 = 9 \times 508$. Le chiffre cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 3.**
Un entier est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$.

**Étape 2 — Calculer les sommes.**
Pour A : $1+2+3+4 = 10$, non divisible par $3$. Pour B : $2+5+1+7 = 15$, divisible par $3$. Pour C : $4+0+0+2 = 6$, divisible par $3$. Pour D : $5+1+1+1 = 8$, non divisible par $3$.

**Étape 3 — Conclure.**
Les nombres divisibles par $3$ sont $2517$ (car $2517 = 3 \times 839$) et $4002$ (car $4002 = 3 \times 1334$). Ce sont les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $2517$ » et la proposition C : « $4002$ ».`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 11.**
On calcule la somme alternée des chiffres de $987654$ en partant de la droite : $4 - 5 + 6 - 7 + 8 - 9$.

**Étape 2 — Calculer cette somme.**
$4 - 5 + 6 - 7 + 8 - 9 = -1 - 1 - 1 = -3$. Donc $987654 \equiv -3 \equiv 8 \pmod{11}$.

**Étape 3 — Vérifier.**
On a $987654 = 11 \times 89786 + 8$, car $11 \times 89786 = 987646$. Le reste est bien $8$.

> **Conclusion.** Le reste est $\boxed{8}$.`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 11.**
Pour chaque nombre, on calcule la somme alternée de ses chiffres en partant de la droite, puis on regarde si elle est divisible par $11$.

**Étape 2 — Tester A, C et D.**
A : $5-4+3-2+1 = 3$, non divisible par $11$. C : $5-1+4-1+3 = 10$, non divisible par $11$. D : $4-5+4-5+4 = 2$, non divisible par $11$.

**Étape 3 — Tester B.**
B : $8-2+7-2 = 11$, qui est divisible par $11$. En effet $2728 = 11 \times 248$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2728$ ».`,
    r`**Étape 1 — Découper $1234567$ en blocs de trois chiffres.**
En partant de la droite : $1$, $234$ et $567$. Comme $10^3 \equiv -1 \pmod{7}$, on calcule la somme alternée des blocs : $567 - 234 + 1$.

**Étape 2 — Réduire modulo 7.**
$567 - 234 + 1 = 334$. Or $334 = 7 \times 47 + 5$, donc $334 \equiv 5 \pmod{7}$.

**Étape 3 — Vérifier.**
On a $1234567 = 7 \times 176366 + 5$, car $7 \times 176366 = 1234562$. Le reste est donc $5$.

> **Conclusion.** Le reste est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est le critère de divisibilité par $4$ : vrai. B est le critère de divisibilité par $8$ : vrai. C est le critère de divisibilité par $9$ : vrai.

**Étape 2 — Réfuter D.**
La condition « chiffre des unités pair » caractérise les multiples de $2$, pas ceux de $6$. Pour qu'un entier soit divisible par $6$, il faut qu'il soit divisible à la fois par $2$ et par $3$. Par exemple $14$ a un chiffre des unités pair mais $14 = 6 \times 2 + 2$ n'est pas divisible par $6$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$. », la proposition B : « Un entier est divisible par $8$ si et seulement si le nombre formé par ses trois derniers chiffres est divisible par $8$. » et la proposition C : « Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. ».`,
    r`**Étape 1 — Appliquer le critère de divisibilité par 5.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$.

**Étape 2 — Examiner $4865$.**
Le chiffre des unités de $4865$ est $5$, qui fait partie des chiffres autorisés $0$ et $5$.

**Étape 3 — Vérifier et conclure.**
On a $4865 = 5 \times 973$, donc la division par $5$ tombe juste. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Recenser les nombres au-delà de 100 ayant pour somme des chiffres 9.**
Entre $101$ et $143$, les seuls candidats sont $108$, $117$, $126$ et $135$ (on ajoute $9$ à chaque fois : les chiffres des dizaines et des unités augmentent de $9$).

**Étape 2 — Tester la divisibilité par 8.**
$108 = 8 \times 13 + 4$ ; $117 = 8 \times 14 + 5$ ; $126 = 8 \times 15 + 6$ ; $135 = 8 \times 16 + 7$. Aucun n'est divisible par $8$.

**Étape 3 — Tester le candidat suivant.**
Le nombre suivant de somme $9$ est $144$. Or $144 = 8 \times 18$, donc $144$ est divisible par $8$. C'est le plus petit entier $n > 100$ satisfaisant les deux conditions.

> **Conclusion.** La valeur cherchée est $\boxed{144}$.`,
    r`**Étape 1 — Traduire la divisibilité par 11 pour un nombre à trois chiffres.**
Écrivons le nombre sous la forme $\overline{abc}$ avec $a \ne 0$. La somme des chiffres vaut $a+b+c = 14$. La divisibilité par $11$ impose que $a - b + c$ soit un multiple de $11$.

**Étape 2 — Utiliser la somme des chiffres.**
On a $a+c = 14-b$, donc $a-b+c = 14-2b$. Comme $0 \le b \le 9$, cette quantité est comprise entre $-4$ et $14$. Le seul multiple de $11$ possible est $0$ (elle est toujours paire), donc $14-2b = 0$ et $b = 7$.

**Étape 3 — Maximiser le nombre.**
Alors $a+c = 7$. Pour obtenir le plus grand nombre $\overline{abc}$, on choisit $a = 7$ et $c = 0$, ce qui donne $770$. On vérifie : $770 = 11 \times 70$ et $7+7+0 = 14$. Le plus grand nombre cherché est $770$.

> **Conclusion.** La valeur cherchée est $\boxed{770}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le critère de divisibilité par $11$ : la somme alternée des chiffres doit être divisible par $11$ : vrai. Pour B, comme $10^3 = 1000 \equiv -1 \pmod{7}$, un nombre découpé en blocs de trois chiffres est congru à la somme alternée de ces blocs modulo $7$ : vrai.

**Étape 2 — Vérifier C.**
C est le critère de divisibilité par $9$ : un entier et la somme de ses chiffres ont le même reste modulo $9$ : vrai.

**Étape 3 — Réfuter D.**
La divisibilité par $3$ n'entraîne pas celle par $9$ : $6$ est divisible par $3$ mais $6 = 9 \times 0 + 6$ n'est pas divisible par $9$. De même $12$ est divisible par $3$ mais pas par $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$. », la proposition B : « Pour tester la divisibilité par $7$, on peut découper le nombre en blocs de trois chiffres à partir de la droite et calculer la somme alternée de ces blocs. » et la proposition C : « Si la somme des chiffres d'un entier est divisible par $9$, alors cet entier est divisible par $9$. ».`,
    r`**Étape 1 — Découper $29876543$ en blocs de trois chiffres.**
En partant de la droite, on obtient $29$, $876$ et $543$. Comme $10^3 \equiv -1 \pmod{7}$, on calcule la somme alternée : $543 - 876 + 29$.

**Étape 2 — Réduire modulo 7.**
$543 - 876 + 29 = -304$. Or $-304 = 7 \times (-44) + 4$, car $7 \times (-44) = -308$. Donc $-304 \equiv 4 \pmod{7}$.

**Étape 3 — Vérifier.**
On a $29876543 = 7 \times 4268077 + 4$, car $7 \times 4268077 = 29876539$. Le reste de la division euclidienne est bien $4$.

> **Conclusion.** Le reste est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer le critère des blocs de trois chiffres pour $7$.**
Pour chaque nombre, on découpe en blocs de trois chiffres à partir de la droite et on calcule la somme alternée, qui doit être divisible par $7$.

**Étape 2 — Tester A, B et C.**
A : $23456$ donne $456 - 23 = 433$, or $433 = 7 \times 61 + 6$. B : $98765$ donne $765 - 98 = 667$, or $667 = 7 \times 95 + 2$. C : $123456$ donne $456 - 123 = 333 = 7 \times 47 + 4$. Aucun n'est divisible par $7$.

**Étape 3 — Tester D.**
D : $3000004$ se découpe en $3$, $000$ et $004$, donc la somme alternée vaut $4 - 0 + 3 = 7$, divisible par $7$. En effet $3000004 = 7 \times 428572$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $3000004$ ».`,
  ],
  "2nde-arithmetique-p11-s8": [
    r`**Étape 1 — Énoncer le petit théorème de Fermat.**
Si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors $a^{p-1} \equiv 1 \pmod{p}$.

**Étape 2 — Éliminer les autres propositions.**
La congruence $a^{p-1} \equiv 0 \pmod{p}$ (B) est fausse car $p \nmid a$. La valeur $-1$ (C) correspondrait à $a^{(p-1)/2}$ dans certains cas, pas à $a^{p-1}$. La valeur $a$ (D) correspond à $a^p \pmod{p}$, pas à $a^{p-1}$.

**Étape 3 — Conclure.**
La bonne valeur est $1$, c'est-à-dire la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Calculer $2^6$.**
On a $2^6 = 64$.

**Étape 2 — Diviser par 7.**
$64 = 7 \times 9 + 1$, donc le reste de la division euclidienne de $64$ par $7$ est $1$.

**Étape 3 — Vérifier avec le petit théorème de Fermat.**
Comme $7$ est premier et $7 \nmid 2$, le petit théorème de Fermat donne directement $2^{7-1} = 2^6 \equiv 1 \pmod{7}$. On peut aussi calculer $2^3 = 8 \equiv 1 \pmod{7}$, puis $2^6 = (2^3)^2 \equiv 1^2 = 1 \pmod{7}$. Les deux méthodes concordent.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème de Wilson.**
Pour tout nombre premier $p$, on a $(p-1)! \equiv -1 \pmod{p}$.

**Étape 2 — Vérifier sur un exemple.**
Pour $p = 5$, $(5-1)! = 4! = 24$, et $24 = 5 \times 5 - 1 \equiv -1 \pmod{5}$. Pour $p = 7$, $6! = 720 = 7 \times 103 - 1 \equiv -1 \pmod{7}$.

**Étape 3 — Conclure.**
L'équivalence de Wilson affirme bien que $p$ est premier si et seulement si $(p-1)! \equiv -1 \pmod{p}$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler le critère de solvabilité.**
La congruence $ax \equiv b \pmod{n}$ admet des solutions entières si et seulement si $\mathrm{PGCD}(a,n) \mid b$.

**Étape 2 — Éliminer les autres propositions.**
A et B sont fausses en général : avec $a = 4$, $b = 6$ et $n = 10$, on a $a \nmid b$ et $n \nmid b$, pourtant $4x \equiv 6 \pmod{10}$ admet $x = 4$ comme solution. C est trop restrictive : $\mathrm{PGCD}(a,n)$ peut être différent de $1$ et la congruence rester solvable, comme le montre le même exemple où $\mathrm{PGCD}(4,10) = 2$.

**Étape 3 — Conclure.**
Le bon critère est $\mathrm{PGCD}(a,n) \mid b$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{PGCD}(a,n) \mid b$ ».`,
    r`**Étape 1 — Simplifier la congruence.**
$3x \equiv 6 \pmod{9}$ signifie que $9 \mid (3x-6)$, soit $9 \mid 3(x-2)$, ou encore $3 \mid (x-2)$. Donc $x \equiv 2 \pmod{3}$.

**Étape 2 — Lister les solutions modulo 9.**
Les solutions modulo $9$ sont $2$, $5$ et $8$. Le plus petit entier strictement positif est $2$.

**Étape 3 — Vérifier.**
Pour $x = 2$, $3x = 6 \equiv 6 \pmod{9}$. Pour $x = 1$, on aurait $3 \not\equiv 6 \pmod{9}$, donc $2$ est bien le plus petit.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
$11$ est un nombre premier et $11 \nmid 3$. Le petit théorème de Fermat s'applique : $3^{11-1} \equiv 1 \pmod{11}$.

**Étape 2 — Conclure.**
On obtient directement $3^{10} \equiv 1 \pmod{11}$. Le reste de la division euclidienne de $3^{10}$ par $11$ est donc $1$.

**Étape 3 — Vérifier par le calcul.**
$3^5 = 243 = 11 \times 22 + 1$, donc $3^5 \equiv 1 \pmod{11}$, et $3^{10} = (3^5)^2 \equiv 1^2 = 1 \pmod{11}$.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Raisonner par contraposée.**
Montrons que si $n$ n'est pas premier, alors $2^n-1$ n'est pas premier. Le cas $n = 1$ donne $2^1-1 = 1$, qui n'est pas premier.

**Étape 2 — Factoriser lorsque $n$ est composé.**
Si $n = ab$ avec $a \ge 2$ et $b \ge 2$, alors
$$2^n - 1 = (2^a)^b - 1 = (2^a - 1)((2^a)^{b-1} + \cdots + 2^a + 1).$$
Les deux facteurs sont strictement supérieurs à $1$, donc $2^n-1$ est composé.

**Étape 3 — Conclure.**
La contraposée est vraie : si $2^n-1$ est premier, alors $n$ est premier. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
$7$ est premier et $7 \nmid 3$, donc $3^{7-1} = 3^6 \equiv 1 \pmod{7}$.

**Étape 2 — Multiplier par 3.**
En multipliant la congruence $3^6 \equiv 1 \pmod{7}$ par $3$, on obtient $3^7 \equiv 3 \pmod{7}$.

**Étape 3 — Vérifier.**
On peut aussi utiliser la seconde forme du théorème : $a^p \equiv a \pmod{p}$ pour tout entier $a$. Avec $p = 7$ et $a = 3$, on retrouve $3^7 \equiv 3 \pmod{7}$. Le reste est bien $3$.

> **Conclusion.** Le reste est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $6!$.**
On a $6! = 1 \times 2 \times 3 \times 4 \times 5 \times 6 = 720$.

**Étape 2 — Réduire modulo 7.**
$720 = 7 \times 102 + 6$, donc $6! \equiv 6 \equiv -1 \pmod{7}$. Ce n'est pas congru à $1$.

**Étape 3 — Conclure.**
On reconnaît le théorème de Wilson pour le nombre premier $7$ : $(7-1)! \equiv -1 \pmod{7}$. L'affirmation $6! \equiv 1 \pmod{7}$ est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A est le petit théorème de Fermat : si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod{p}$. A est vraie. B est le théorème de Wilson : pour $p$ premier, $(p-1)! \equiv -1 \pmod{p}$. B est vraie.

**Étape 2 — Vérifier C.**
Si $n = ab$ avec $a,b \ge 2$, alors $2^n-1$ est divisible par $2^a-1$, strictement compris entre $1$ et $2^n-1$, donc $2^n-1$ n'est pas premier. Ainsi, si $2^n-1$ est premier, $n$ est premier : C est vraie.

**Étape 3 — Réfuter D.**
La réciproque est fausse. Pour $n = 11$, qui est premier, on a $2^{11}-1 = 2048-1 = 2047 = 23 \times 89$, qui n'est pas premier. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod{p}$. », la proposition B : « Si $p$ est premier, alors $(p-1)! \equiv -1 \pmod{p}$. » et la proposition C : « Si $2^n - 1$ est premier, alors $n$ est premier. ».`,
    r`**Étape 1 — Paramétrer la première congruence.**
$x \equiv 2 \pmod{5}$ signifie que $x = 2 + 5k$ pour un certain $k \in \mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On veut $2 + 5k \equiv 3 \pmod{7}$, soit $5k \equiv 1 \pmod{7}$. Comme $5 \times 3 = 15 \equiv 1 \pmod{7}$, l'inverse de $5$ modulo $7$ est $3$. Donc $k \equiv 3 \pmod{7}$.

**Étape 3 — Calculer $x$ et vérifier.**
Pour $k = 3$, $x = 2 + 5 \times 3 = 17$. On vérifie : $17 = 5 \times 3 + 2$ et $17 = 7 \times 2 + 3$. Les solutions sont $17 + 35t$, le plus petit entier strictement positif est $17$.

> **Conclusion.** La valeur cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Utiliser le théorème des restes chinois.**
Les nombres $5$ et $3$ sont premiers entre eux : le système admet une unique solution modulo $5 \times 3 = 15$.

**Étape 2 — Tester les nombres congrus à 2 modulo 5.**
Modulo $15$, les candidats sont $2$, $7$ et $12$. On calcule leur reste modulo $3$ : $2 \equiv 2$, $7 \equiv 1$ et $12 \equiv 0$.

**Étape 3 — Identifier la solution.**
Le seul candidat qui vérifie $x \equiv 1 \pmod{3}$ est $7$. On vérifie que $7 \equiv 2 \pmod{5}$. La solution est donc $7$, proposition C. A, B et D ne vérifient pas les deux congruences.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Calculer le PGCD des coefficients.**
Ici $a = 6$, $b = 9$ et $n = 12$. On a $\mathrm{PGCD}(6,12) = 6$.

**Étape 2 — Appliquer le critère de solvabilité.**
La congruence $6x \equiv 9 \pmod{12}$ admet des solutions si et seulement si $6 \mid 9$. Or $9 = 6 \times 1 + 3$, donc $6 \nmid 9$.

**Étape 3 — Conclure.**
Il n'y a aucune solution modulo $12$. On peut aussi le voir directement : pour $x$ pair, $6x \equiv 0 \pmod{12}$ ; pour $x$ impair, $6x \equiv 6 \pmod{12}$. La valeur $9$ n'est jamais atteinte.

> **Conclusion.** Le nombre de solutions est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la solvabilité.**
$\mathrm{PGCD}(5,12) = 1$, donc la congruence $5x \equiv 7 \pmod{12}$ admet une unique solution modulo $12$.

**Étape 2 — Multiplier par l'inverse de 5 modulo 12.**
On a $5 \times 5 = 25 \equiv 1 \pmod{12}$, donc l'inverse de $5$ modulo $12$ est $5$. En multipliant les deux membres par $5$ : $x \equiv 7 \times 5 = 35 \equiv 11 \pmod{12}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
$5 \times 11 = 55 = 12 \times 4 + 7 \equiv 7 \pmod{12}$. Pour $x = 1$, $5x \equiv 5$ ; pour $x = 5$, $5x \equiv 1$ ; pour $x = 7$, $5x \equiv 11$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $11$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est le critère de solvabilité : $ax \equiv b \pmod{n}$ admet des solutions si et seulement si $\mathrm{PGCD}(a,n) \mid b$. A est vraie. B est la contraposée de A : si le PGCD ne divise pas $b$, il n'y a aucune solution. B est vraie.

**Étape 2 — Vérifier D.**
Si $\mathrm{PGCD}(a,n) = 1$, alors $a$ est inversible modulo $n$ : en multipliant par son inverse, on obtient une unique solution $x \equiv a^{-1}b \pmod{n}$. D est vraie.

**Étape 3 — Réfuter C.**
Lorsque le PGCD $d$ est supérieur à $1$, il peut y avoir plusieurs solutions modulo $n$. Par exemple $4x \equiv 8 \pmod{12}$ admet $x = 2$, $5$, $8$ et $11$ comme solutions, soit $4$ solutions, et non une seule. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle admet des solutions si et seulement si $\mathrm{PGCD}(a,n)$ divise $b$. », la proposition B : « Si $\mathrm{PGCD}(a,n)$ ne divise pas $b$, elle n'admet aucune solution. » et la proposition D : « Si $\mathrm{PGCD}(a,n) = 1$, alors elle admet une unique solution modulo $n$. ».`,
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
$101$ est un nombre premier (il n'est divisible par aucun nombre premier $p \le 10$ : $2$, $3$, $5$ ou $7$). De plus $101 \nmid 2$.

**Étape 2 — Appliquer le petit théorème de Fermat.**
On a donc $2^{101-1} = 2^{100} \equiv 1 \pmod{101}$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $2^{100}$ par $101$ est $1$.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
L'énoncé indique que $2027$ est un nombre premier. Comme $2027 \nmid 3$, le petit théorème de Fermat s'applique à $p = 2027$ et $a = 3$.

**Étape 2 — Appliquer le théorème.**
On obtient $3^{2027-1} = 3^{2026} \equiv 1 \pmod{2027}$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $3^{2026}$ par $2027$ est donc $1$.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer le théorème de Wilson.**
Comme $13$ est premier, Wilson donne $12! \equiv -1 \pmod{13}$.

**Étape 2 — Relier $12!$ à $11!$.**
On a $12! = 12 \times 11!$, et $12 \equiv -1 \pmod{13}$. Donc $12! \equiv -11! \pmod{13}$.

**Étape 3 — Résoudre et vérifier.**
La congruence devient $-11! \equiv -1 \pmod{13}$, donc $11! \equiv 1 \pmod{13}$. Le reste de la division euclidienne de $11!$ par $13$ est donc $1$.

> **Conclusion.** Le reste est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la condition du théorème des restes chinois.**
Le système $x \equiv a \pmod{m}$, $x \equiv b \pmod{n}$ admet une unique solution modulo $mn$ lorsque $\mathrm{PGCD}(m,n) = 1$.

**Étape 2 — Tester A et D.**
A : $\mathrm{PGCD}(4,6) = 2 \neq 1$, donc le théorème ne s'applique pas (et le système n'a d'ailleurs aucune solution : $x$ devrait être pair et impair à la fois). D : $\mathrm{PGCD}(8,12) = 4 \neq 1$, donc le théorème ne s'applique pas non plus.

**Étape 3 — Tester B et C.**
B : $\mathrm{PGCD}(3,5) = 1$, donc le théorème garantit une unique solution modulo $15$. C : $\mathrm{PGCD}(7,9) = 1$, donc le théorème garantit une unique solution modulo $63$. Les bons systèmes sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $x \equiv 1 \pmod{3}$ et $x \equiv 2 \pmod{5}$ » et la proposition C : « $x \equiv 2 \pmod{7}$ et $x \equiv 1 \pmod{9}$ ».`,
    r`**Étape 1 — Tester les petits entiers premiers.**
Pour $n = 2$, $2^2-1 = 3$, qui est premier. Pour $n = 3$, $2^3-1 = 7$, qui est premier. Pour $n = 5$, $2^5-1 = 31$, qui est premier.

**Étape 2 — Tester $n = 11$.**
Pour $n = 11$, $2^{11}-1 = 2048-1 = 2047$. Or $2047 = 23 \times 89$, donc $2047$ n'est pas premier.

**Étape 3 — Conclure.**
L'entier $n = 11$ est premier, mais $2^{11}-1$ ne l'est pas : c'est la proposition B. Cela montre que la réciproque de la propriété « si $2^n-1$ est premier, alors $n$ est premier » est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
  ],
};
