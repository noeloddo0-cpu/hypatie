import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°4.
 * Test de primalité et complexité, statistiques et écart moyen d'une liste,
 * simulation d'un jeu de hasard et espérance (synthèse probabilités).
 */
const exam: Exam = {
  id: "llg-2nde-python-4",
  levelId: "seconde",
  chapterId: "2nde-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : test de primalité et nombre de tours, moyenne et écart moyen d'une liste, simulation d'un jeu de hasard et espérance. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Arithmétique",
    "Complexité",
    "Statistiques",
    "Probabilités",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Test de primalité et nombre de tours
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Test de primalité et nombre de tours",
      statement: r`On considère la fonction Python suivante, qui teste si un entier $n \geqslant 2$ est premier.

**Fonction est_premier**
- Niveau 0 : **def** est_premier(n) :
- Niveau 1 : **if** n < 2 :
- Niveau 2 : **return** False
- Niveau 1 : **d = 2**
- Niveau 1 : **while** d * d <= n :
- Niveau 2 : **if** n % d == 0 :
- Niveau 3 : **return** False
- Niveau 2 : **d = d + 1**
- Niveau 1 : **return** True

On rappelle qu'un entier $n \geqslant 2$ est premier s'il admet exactement deux diviseurs positifs : $1$ et lui-même.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien de tours de la boucle while la fonction est_premier(97) effectue-t-elle avant de renvoyer sa valeur ?`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`La boucle while continue tant que $d^2 \leqslant 97$. Les valeurs successives de $d$ sont $2, 3, 4, \ldots$ et la condition reste vraie jusqu'à $d = 9$, car
$$9^2 = 81 \leqslant 97 \qquad \text{alors que} \qquad 10^2 = 100 > 97.$$
La boucle teste donc les entiers $d = 2, 3, 4, 5, 6, 7, 8, 9$, soit $9 - 2 + 1 = 8$ valeurs.
Aucun de ces entiers ne divise $97$ : $97$ n'est pas divisible par $2$, ni par $3$ ($9 + 7 = 16$), ni par $4$, ni par $5$, ni par $6$ ($97 = 6 \times 16 + 1$), ni par $7$ ($97 = 7 \times 13 + 6$), ni par $8$ ($97 = 8 \times 12 + 1$), ni par $9$ ($97 = 9 \times 10 + 7$).
À l'issue du huitième tour, $d$ vaut $10$ et la condition $d^2 \leqslant 97$ devient fausse : la fonction renvoie True. Le nombre de tours effectués est donc $8$.`,
          skills: ["Boucle while", "Divisibilité", "Nombres premiers"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que renvoient respectivement est_premier(1), est_premier(2) et est_premier(91) ?`,
          options: [
            r`False, True, False`,
            r`True, True, False`,
            r`False, False, True`,
            r`False, True, True`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Reprenons les trois appels.

- Pour $n = 1$ : la condition n < 2 est vraie, donc la fonction renvoie False immédiatement. L'entier $1$ n'est pas premier (il ne possède qu'un seul diviseur positif).
- Pour $n = 2$ : la condition n < 2 est fausse, puis $d = 2$ vérifie $d^2 = 4 > 2$ : la boucle while ne s'exécute pas et la fonction renvoie True. L'entier $2$ est bien premier.
- Pour $n = 91$ : la boucle teste $d = 2, 3, \ldots, 9$ car $9^2 = 81 \leqslant 91 < 100 = 10^2$. Pour $d = 7$, on a $91 = 7 \times 13$, donc $91 \% 7 = 0$ : la fonction renvoie False. L'entier $91$ est composé.

Le triple de valeurs est donc (False, True, False). La bonne réponse est la première proposition.`,
          skills: ["Nombres premiers", "Instruction conditionnelle", "Boucle while"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction est_premier.`,
          options: [
            r`Si un entier $n \geqslant 2$ n'est pas premier, il possède un diviseur $d$ tel que $2 \leqslant d \leqslant \sqrt{n}$.`,
            r`Si $n$ est premier, la boucle effectue exactement $n - 2$ tours.`,
            r`Pour $n \geqslant 4$, le nombre de tours de la boucle est au plus $\sqrt{n} - 1$.`,
            r`Pour $n = 10^6 + 3$, le programme effectue au plus $1000$ tours.`,
            r`Le programme peut renvoyer True pour un nombre composé, car il ne teste que les diviseurs pairs.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : si $n \geqslant 2$ n'est pas premier, il s'écrit $n = ab$ avec $2 \leqslant a \leqslant b$. Alors $a^2 \leqslant ab = n$, donc $a \leqslant \sqrt{n}$. L'entier $a$ est un diviseur de $n$ compris entre $2$ et $\sqrt{n}$.
- Proposition 2 (fausse) : si $n$ est premier, la boucle s'arrête dès que $d^2 > n$, c'est-à-dire pour le premier entier $d$ strictement supérieur à $\sqrt{n}$. Le nombre de tours est donc de l'ordre de $\sqrt{n}$ et non de $n - 2$. Par exemple, pour $n = 97$, la boucle effectue $8$ tours et non $95$.
- Proposition 3 (vraie) : pour $n \geqslant 4$, les valeurs de $d$ testées sont les entiers de $2$ à $\lfloor \sqrt{n} \rfloor$, où $\lfloor \sqrt{n} \rfloor$ désigne la partie entière de $\sqrt{n}$. Leur nombre est $\lfloor \sqrt{n} \rfloor - 1 \leqslant \sqrt{n} - 1$. (Si la fonction renvoie False avant la fin, le nombre de tours est encore plus petit.)
- Proposition 4 (vraie) : $1000^2 = 1\,000\,000 \leqslant 10^6 + 3 < 1\,002\,001 = 1001^2$, donc les valeurs de $d$ testées vérifient $d \leqslant 1000$. Il y a au plus $999$ tours, donc certainement au plus $1000$.
- Proposition 5 (fausse) : la boucle teste tous les entiers $d$ à partir de $2$, qu'ils soient pairs ou impairs. D'après la proposition 1, tout entier composé possède un diviseur $d \leqslant \sqrt{n}$ qui sera testé et pour lequel $n \% d = 0$ : la fonction renvoie alors False. Elle ne peut pas renvoyer True pour un nombre composé.

Les propositions vraies sont donc les propositions 1, 3 et 4.`,
          skills: ["Nombres premiers", "Complexité", "Raisonnement par l'absurde"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de tours de la boucle while la fonction est_premier(1000003) effectue-t-elle exactement ?`,
          answer: { type: "numeric", value: 999, tolerance: 0 },
          points: 1.75,
          solution: r`Déterminons la plus grande valeur de $d$ pour laquelle la condition $d^2 \leqslant 1\,000\,003$ est vraie. On a
$$1000^2 = 1\,000\,000 \leqslant 1\,000\,003 \qquad \text{et} \qquad 1001^2 = 1\,002\,001 > 1\,000\,003.$$
La boucle teste donc toutes les valeurs de $d$ de $2$ à $1000$ inclus, soit
$$1000 - 2 + 1 = 999$$
valeurs. Il reste à vérifier que la fonction ne s'arrête pas avant sur un diviseur. L'entier $1\,000\,003$ est effectivement premier : il n'est divisible par aucun entier compris entre $2$ et $1000$ (on peut le vérifier en testant les nombres premiers jusqu'à $1000$, ou par un calcul assisté). La boucle va donc jusqu'au bout et la fonction renvoie True après $999$ tours.
Le nombre de tours effectués est donc $999$.`,
          skills: ["Boucle while", "Nombres premiers", "Encadrement"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Statistiques d'une liste
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Moyenne et écart moyen d'une liste",
      statement: r`Pour toute liste non vide de nombres L, on considère les deux fonctions Python suivantes.

**Fonctions moyenne et ecart_moyen**
- Niveau 0 : **def** moyenne(L) :
- Niveau 1 : **s = 0**
- Niveau 1 : **for** x in L :
- Niveau 2 : **s = s + x**
- Niveau 1 : **return** s / len(L)
- Niveau 0 : **def** ecart_moyen(L) :
- Niveau 1 : **m = moyenne(L)**
- Niveau 1 : **s = 0**
- Niveau 1 : **for** x in L :
- Niveau 2 : **s = s + abs(x - m)**
- Niveau 1 : **return** s / len(L)

Pour une liste $L = [x_1, x_2, \ldots, x_p]$, la fonction ecart_moyen calcule donc la moyenne des valeurs absolues des écarts à la moyenne :
$$\operatorname{ecart\_moyen}(L) = \frac{1}{p}\sum_{i=1}^{p} |x_i - m|, \qquad m = \frac{1}{p}\sum_{i=1}^{p} x_i.$$
Dans les questions 1, 2 et 4, on considère la liste $L = [8, 12, 9, 15, 6, 10]$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer moyenne(L) pour $L = [8, 12, 9, 15, 6, 10]$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction moyenne parcourt la liste et ajoute chaque élément à la somme initialisée à $0$ :
$$s = 8 + 12 + 9 + 15 + 6 + 10.$$
Calculons par regroupements astucieux :
$$s = (8 + 12) + (9 + 15) + (6 + 10) = 20 + 24 + 16 = 60.$$
La liste contient $6$ éléments, donc
$$\operatorname{moyenne}(L) = \frac{60}{6} = 10.$$
On vérifie que la somme des écarts à $10$ est nulle : $(8 - 10) + (12 - 10) + (9 - 10) + (15 - 10) + (6 - 10) + (10 - 10) = -2 + 2 - 1 + 5 - 4 + 0 = 0$, ce qui est cohérent avec la définition de la moyenne.
La valeur renvoyée est donc $10$.`,
          skills: ["Listes", "Moyenne", "Boucle for"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer ecart_moyen(L) pour $L = [8, 12, 9, 15, 6, 10]$. On donnera la valeur exacte sous la forme d'une fraction irréductible.`,
          answer: { type: "numeric", value: 7 / 3 },
          points: 1.5,
          solution: r`D'après la question 1, la moyenne de $L$ vaut $m = 10$. Calculons les valeurs absolues des écarts à $10$ de chacun des six éléments :
$$|8 - 10| = 2, \quad |12 - 10| = 2, \quad |9 - 10| = 1,$$
$$|15 - 10| = 5, \quad |6 - 10| = 4, \quad |10 - 10| = 0.$$
Leur somme vaut
$$2 + 2 + 1 + 5 + 4 + 0 = 14.$$
La fonction ecart_moyen divise cette somme par le nombre d'éléments, soit $6$ :
$$\operatorname{ecart\_moyen}(L) = \frac{14}{6} = \frac{7}{3}.$$
Il s'agit d'un écart moyen d'environ $2{,}33$ : en moyenne, les valeurs de la liste s'écartent de $10$ de $2{,}33$ unités.
La valeur exacte demandée est donc $\dfrac{7}{3}$.`,
          skills: ["Listes", "Écart moyen", "Valeur absolue"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout réel $x$, exprimer la moyenne de la liste $[x, 2, 4]$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x+6)/3", variable: "x" },
          points: 1.75,
          solution: r`La liste $[x, 2, 4]$ contient trois éléments. La fonction moyenne commence par calculer leur somme :
$$s = x + 2 + 4 = x + 6.$$
Elle divise ensuite cette somme par le nombre d'éléments, qui est $3$ :
$$\operatorname{moyenne}([x, 2, 4]) = \frac{x + 6}{3}.$$
On peut vérifier sur deux valeurs : pour $x = 0$, la liste $[0, 2, 4]$ a pour moyenne $6/3 = 2$, et la formule donne $(0 + 6)/3 = 2$ ; pour $x = 3$, la liste $[3, 2, 4]$ a pour moyenne $9/3 = 3$, et la formule donne $(3 + 6)/3 = 3$.
L'expression demandée est donc $\dfrac{x + 6}{3}$.`,
          skills: ["Moyenne", "Expression littérale", "Listes"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Cocher toutes les propositions vraies concernant les fonctions moyenne et ecart_moyen.`,
          options: [
            r`Pour $L = [8, 12, 9, 15, 6, 10]$, on a $\operatorname{ecart\_moyen}(L) = \dfrac{7}{3}$.`,
            r`Si l'on ajoute $5$ à chaque élément de $L$, la moyenne augmente de $5$ et l'écart moyen ne change pas.`,
            r`Si l'on multiplie chaque élément de $L$ par $2$, l'écart moyen est multiplié par $2$.`,
            r`La valeur renvoyée par ecart_moyen(L) est la variance de la série.`,
            r`La fonction moyenne renvoie $0$ lorsqu'on l'appelle avec la liste vide $[]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 2, $\operatorname{ecart\_moyen}(L) = \frac{7}{3}$.
- Proposition 2 (vraie) : notons $L' = [x_1 + 5, \ldots, x_p + 5]$. Sa moyenne vaut
$$m' = \frac{1}{p}\sum_{i=1}^{p}(x_i + 5) = \frac{1}{p}\sum_{i=1}^{p} x_i + \frac{1}{p}\sum_{i=1}^{p} 5 = m + 5.$$
Puis, pour chaque élément,
$$|(x_i + 5) - (m + 5)| = |x_i - m|,$$
donc l'écart moyen de $L'$ est égal à celui de $L$. Ajouter une constante à toutes les valeurs translate la série sans la déformer.
- Proposition 3 (vraie) : pour $L'' = [2x_1, \ldots, 2x_p]$, la moyenne vaut $m'' = 2m$ (par linéarité de la somme et de la division par $p$). Alors
$$|2x_i - 2m| = |2(x_i - m)| = 2|x_i - m|,$$
donc $\operatorname{ecart\_moyen}(L'') = 2\operatorname{ecart\_moyen}(L)$. Sur l'exemple, on obtient $\frac{14}{3}$.
- Proposition 4 (fausse) : la variance est la moyenne des **carrés** des écarts à la moyenne, $\frac{1}{p}\sum (x_i - m)^2$, et non la moyenne des valeurs absolues des écarts. Ici, la variance de $L$ vaut
$$\frac{4 + 4 + 1 + 25 + 16 + 0}{6} = \frac{50}{6} = \frac{25}{3},$$
qui est différent de $\frac{7}{3}$.
- Proposition 5 (fausse) : pour $L = []$, la boucle ne s'exécute pas et $s = 0$, mais l'instruction return s / len(L) calcule une division par $0$ : Python lève une erreur ZeroDivisionError. La fonction n'est définie que pour une liste non vide.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Statistiques", "Variance", "Linéarité", "Précondition"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Simulation d'un jeu de hasard
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Simulation d'un jeu de hasard",
      statement: r`Un jeu consiste à lancer un dé équilibré à six faces. Le gain $X$ (en euros) est défini ainsi :
- si le dé affiche $1$, le joueur gagne $0$ euro ;
- si le dé affiche $2$ ou $3$, le joueur gagne $2$ euros ;
- si le dé affiche $4$ ou $5$, le joueur gagne $5$ euros ;
- si le dé affiche $6$, le joueur gagne $8$ euros.

Voici une fonction Python qui simule le gain d'une partie.

**Fonction gain**
- Niveau 0 : **def** gain() :
- Niveau 1 : **d = randint(1, 6)**
- Niveau 1 : **if** d == 1 :
- Niveau 2 : **return** 0
- Niveau 1 : **elif** d <= 3 :
- Niveau 2 : **return** 2
- Niveau 1 : **elif** d <= 5 :
- Niveau 2 : **return** 5
- Niveau 1 : **else** :
- Niveau 2 : **return** 8

On suppose que randint(1, 6) renvoie chaque face avec la probabilité $\frac{1}{6}$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer l'espérance $E(X)$ de la variable aléatoire $X$. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 11 / 3 },
          points: 2,
          solution: r`Commençons par déterminer la loi de $X$. Le dé est équilibré, chaque face a pour probabilité $\frac{1}{6}$.
- $X = 0$ correspond à la face $1$ : $P(X = 0) = \frac{1}{6}$.
- $X = 2$ correspond aux faces $2$ et $3$ : $P(X = 2) = \frac{2}{6} = \frac{1}{3}$.
- $X = 5$ correspond aux faces $4$ et $5$ : $P(X = 5) = \frac{2}{6} = \frac{1}{3}$.
- $X = 8$ correspond à la face $6$ : $P(X = 8) = \frac{1}{6}$.

On vérifie que la somme des probabilités vaut $\frac{1}{6} + \frac{1}{3} + \frac{1}{3} + \frac{1}{6} = 1$.
L'espérance est la somme des valeurs pondérées par leurs probabilités :
$$E(X) = 0 \times \frac{1}{6} + 2 \times \frac{1}{3} + 5 \times \frac{1}{3} + 8 \times \frac{1}{6}.$$
Calculons :
$$E(X) = 0 + \frac{2}{3} + \frac{5}{3} + \frac{8}{6} = \frac{7}{3} + \frac{4}{3} = \frac{11}{3}.$$
L'espérance du gain est donc $\dfrac{11}{3}$ euros, soit environ $3{,}67$ euros.`,
          skills: ["Variables aléatoires", "Espérance", "Loi de probabilité"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Cocher toutes les propositions vraies concernant la variable aléatoire $X$ et sa simulation.`,
          options: [
            r`$P(X = 0) = \dfrac{1}{6}$, $P(X = 2) = \dfrac{1}{3}$, $P(X = 5) = \dfrac{1}{3}$ et $P(X = 8) = \dfrac{1}{6}$.`,
            r`$E(X) = \dfrac{11}{3}$.`,
            r`On peut simuler $X$ en découpant $[0\,;\,1[$ en quatre intervalles successifs de longueurs respectives $\dfrac{1}{6}$, $\dfrac{1}{3}$, $\dfrac{1}{3}$ et $\dfrac{1}{6}$.`,
            r`$P(X = 5) = \dfrac{1}{6}$.`,
            r`La moyenne des gains observés sur $n$ parties simulées est exactement égale à $\dfrac{11}{3}$ pour tout entier $n \geqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : c'est la loi de $X$ établie à la question 1. La face $1$ donne $0$, les faces $2$ et $3$ donnent $2$, les faces $4$ et $5$ donnent $5$, la face $6$ donne $8$.
- Proposition 2 (vraie) : c'est le calcul de la question 1, $E(X) = \frac{0 + 4 + 10 + 8}{6} = \frac{22}{6} = \frac{11}{3}$.
- Proposition 3 (vraie) : si $U$ suit une loi uniforme sur $[0\,;\,1[$, alors $P(U \in [0\,;\,\frac{1}{6}[) = \frac{1}{6}$, $P(U \in [\frac{1}{6}\,;\,\frac{1}{2}[) = \frac{1}{3}$ (car $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$), $P(U \in [\frac{1}{2}\,;\,\frac{5}{6}[) = \frac{1}{3}$ et $P(U \in [\frac{5}{6}\,;\,1[) = \frac{1}{6}$. En associant ces quatre intervalles aux valeurs $0, 2, 5, 8$, on obtient bien la loi de $X$.
- Proposition 4 (fausse) : d'après la loi établie, $P(X = 5) = \frac{2}{6} = \frac{1}{3}$ et non $\frac{1}{6}$.
- Proposition 5 (fausse) : la moyenne observée sur $n$ parties est aléatoire ; elle fluctue autour de $E(X) = \frac{11}{3}$ et n'est pas exactement égale à cette valeur pour tout $n$. Par exemple, pour $n = 1$, la moyenne est l'un des quatre gains possibles $0, 2, 5$ ou $8$, aucun n'étant égal à $\frac{11}{3}$. C'est seulement lorsque $n$ devient grand que la moyenne se stabilise vers $\frac{11}{3}$ (loi des grands nombres).

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Loi de probabilité", "Espérance", "Simulation", "Loi des grands nombres"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour jouer une partie, un joueur doit verser une mise de $3$ euros. On appelle gain algébrique le gain $X$ diminué de la mise. Sur un grand nombre de parties, vers quelle valeur le gain algébrique moyen par partie se stabilise-t-il ? Donner la valeur exacte.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 2.25,
          solution: r`Notons $G = X - 3$ le gain algébrique du joueur pour une partie. Par linéarité de l'espérance (ou en remarquant que $3$ est une constante),
$$E(G) = E(X - 3) = E(X) - 3.$$
D'après la question 1, $E(X) = \frac{11}{3}$. Donc
$$E(G) = \frac{11}{3} - 3 = \frac{11}{3} - \frac{9}{3} = \frac{2}{3}.$$
Le gain algébrique moyen par partie vaut donc $\frac{2}{3}$ euro, soit environ $0{,}67$ euro en faveur du joueur.
D'après la loi des grands nombres, la moyenne des gains algébriques observés sur un grand nombre de parties simulées se stabilise vers $E(G) = \frac{2}{3}$. Le jeu est donc favorable au joueur, puisque son gain moyen est positif ; un jeu serait équitable si la mise était égale à $E(X) = \frac{11}{3}$ euros.
La valeur demandée est donc $\dfrac{2}{3}$.`,
          skills: ["Espérance", "Gain algébrique", "Loi des grands nombres"],
        },
      ],
    },
  ],
};

export default exam;
