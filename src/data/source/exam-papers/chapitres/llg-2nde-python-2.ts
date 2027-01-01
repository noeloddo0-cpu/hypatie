import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°2.
 * Suite de Syracuse et boucle while, décompte des 1 en base 2, statistiques
 * d'une liste avec étude d'une erreur d'initialisation.
 */
const exam: Exam = {
  id: "llg-2nde-python-2",
  levelId: "seconde",
  chapterId: "2nde-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : suite de Syracuse et boucle while, décompte des chiffres 1 en base 2, moyenne et maximum d'une liste. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Boucle while",
    "Base 2",
    "Listes",
    "Statistiques",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Suite de Syracuse et boucle while
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Suite de Syracuse et boucle while",
      statement: r`Pour tout entier naturel non nul $n$, on définit la suite de Syracuse de la façon suivante : on part de $n$, et tant que le nombre courant est différent de $1$, on le transforme en sa moitié s'il est pair, ou en $3n + 1$ s'il est impair. On considère la fonction Python suivante.

**Fonction etapes**
- Niveau 0 : **def** etapes(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **while** n != 1 :
- Niveau 2 : **if** n % 2 == 0 :
- Niveau 3 : **n = n // 2**
- Niveau 2 : **else** :
- Niveau 3 : **n = 3 * n + 1**
- Niveau 2 : **c = c + 1**
- Niveau 1 : **return** c

L'entier $c$ renvoyé est appelé nombre d'étapes de $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer etapes(6), c'est-à-dire le nombre d'étapes de $6$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons l'algorithme en partant de $n = 6$. Comme $6$ est pair, on le divise par $2$ :
$$6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1.$$
Détaillons les calculs : $6$ est pair donc $6 // 2 = 3$ (étape 1) ; $3$ est impair donc $3 \times 3 + 1 = 10$ (étape 2) ; $10$ est pair donc $5$ (étape 3) ; $5$ est impair donc $16$ (étape 4) ; puis $16 \to 8$ (étape 5), $8 \to 4$ (étape 6), $4 \to 2$ (étape 7) et $2 \to 1$ (étape 8).
La boucle s'arrête lorsque $n = 1$ : elle a effectué $8$ tours, donc la fonction renvoie $c = 8$.
Le nombre d'étapes de $6$ est donc $8$.`,
          skills: ["Boucle while", "Trace d'exécution", "Parité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien vaut etapes(7) ?`,
          options: [r`$15$`, r`$16$`, r`$17$`, r`$18$`],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Déroulons rapidement les étapes en partant de $7$ :
$$7 \to 22 \to 11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1.$$
Comptons les flèches, qui correspondent chacune à un tour de boucle :
- $7 \to 22$ (1), $22 \to 11$ (2), $11 \to 34$ (3), $34 \to 17$ (4) ;
- $17 \to 52$ (5), $52 \to 26$ (6), $26 \to 13$ (7), $13 \to 40$ (8) ;
- $40 \to 20$ (9), $20 \to 10$ (10), $10 \to 5$ (11), $5 \to 16$ (12) ;
- $16 \to 8$ (13), $8 \to 4$ (14), $4 \to 2$ (15), $2 \to 1$ (16).

Il y a $16$ étapes. On peut contrôler ce résultat en remarquant que la trajectoire de $7$ atteint $5$ à l'étape $11$, et que $5$ est à $5$ étapes de $1$ (car $5 \to 16 \to 8 \to 4 \to 2 \to 1$ comporte $5$ flèches) : $11 + 5 = 16$.
La bonne réponse est donc la deuxième proposition : $16$.`,
          skills: ["Boucle while", "Trace d'exécution", "Suite de Syracuse"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction etapes.`,
          options: [
            r`La boucle while s'arrête dès que $n$ vaut $1$.`,
            r`Pour $n = 1$, la fonction renvoie $0$.`,
            r`Pour $n = 8$, la fonction renvoie $4$.`,
            r`Si $n$ est impair, alors $3n + 1$ est pair.`,
            r`La variable $c$ compte le nombre de passages dans le corps de la boucle.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.75,
          solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : la condition de la boucle est n != 1. Dès que la valeur courante de $n$ est $1$, la condition devient fausse et la boucle s'arrête.
- Proposition 2 (vraie) : pour $n = 1$, la condition n != 1 est fausse dès le départ ; le corps de la boucle n'est jamais exécuté et la fonction renvoie la valeur initiale $c = 0$.
- Proposition 3 (fausse) : pour $n = 8$, on a $8 \to 4 \to 2 \to 1$, soit $3$ étapes et non $4$. La fonction renvoie $3$.
- Proposition 4 (vraie) : si $n$ est impair, il s'écrit $n = 2k + 1$ avec $k \in \mathbb{N}$. Alors $3n + 1 = 3(2k + 1) + 1 = 6k + 4 = 2(3k + 2)$, qui est bien pair. C'est ce qui assure qu'après une étape impaire, l'étape suivante divise par $2$.
- Proposition 5 (vraie) : l'instruction c = c + 1 figure dans le corps de la boucle, après la transformation de $n$. Chaque tour exécuté ajoute donc exactement $1$ à $c$, et $c$ est le nombre de tours de la boucle.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5.`,
          skills: ["Boucle while", "Parité", "Lecture de programme"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer etapes(100), le nombre d'étapes de $100$.`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.75,
          solution: r`Partons de $100$ et appliquons la règle pas à pas :
$$100 \to 50 \to 25 \to 76 \to 38 \to 19 \to 58 \to 29 \to 88 \to 44 \to 22 \to 11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1.$$
Comptons les étapes par blocs :
- de $100$ à $25$ : $2$ étapes ;
- de $25$ à $19$ : $25 \to 76 \to 38 \to 19$, soit $3$ étapes (total $5$) ;
- de $19$ à $11$ : $19 \to 58 \to 29 \to 88 \to 44 \to 22 \to 11$, soit $6$ étapes (total $11$) ;
- de $11$ à $5$ : $11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5$, soit $9$ étapes (total $20$) ;
- de $5$ à $1$ : $5 \to 16 \to 8 \to 4 \to 2 \to 1$, soit $5$ étapes (total $25$).

Le nombre d'étapes de $100$ est donc $25$.`,
          skills: ["Boucle while", "Trace d'exécution", "Suite de Syracuse"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Décompte des 1 en base 2
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Décompte des 1 en base 2",
      statement: r`Pour tout entier naturel $n$, on considère la fonction Python suivante.

**Fonction popcount**
- Niveau 0 : **def** popcount(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **while** n > 0 :
- Niveau 2 : **if** n % 2 == 1 :
- Niveau 3 : **c = c + 1**
- Niveau 2 : **n = n // 2**
- Niveau 1 : **return** c

On rappelle que tout entier naturel $n$ s'écrit de manière unique en base $2$ sous la forme $n = \sum b_i 2^i$ où chaque chiffre binaire $b_i$ vaut $0$ ou $1$. Le nombre de chiffres $1$ de cette écriture est appelé poids binaire de $n$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer popcount(2026), c'est-à-dire le poids binaire de $2026$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.75,
          solution: r`Écrivons $2026$ en base $2$ par divisions successives par $2$, ou en retranchant les plus grandes puissances de $2$ :
$$2026 = 1024 + 1002 = 2^{10} + 1002,$$
$$2026 = 1024 + 512 + 490 = 2^{10} + 2^9 + 490,$$
$$2026 = 2^{10} + 2^9 + 2^8 + 234 = 2^{10} + 2^9 + 2^8 + 2^7 + 106,$$
$$2026 = 2^{10} + 2^9 + 2^8 + 2^7 + 2^6 + 42 = \cdots + 2^6 + 2^5 + 10,$$
$$2026 = 2^{10} + 2^9 + 2^8 + 2^7 + 2^6 + 2^5 + 2^3 + 2^1.$$
Ainsi $2026 = (11111101010)_2$ : les bits de poids $10, 9, 8, 7, 6, 5, 3$ et $1$ valent $1$, les bits de poids $4, 2$ et $0$ valent $0$. Il y a donc $8$ chiffres $1$.
La fonction popcount(2026) renvoie $8$.`,
          skills: ["Base 2", "Boucle while", "Modulo"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout entier $k \geqslant 1$, que vaut popcount$(2^k - 1)$ ?`,
          options: [r`$k$`, r`$2k$`, r`$2^k - 1$`, r`$k - 1$`],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'entier $2^k - 1$ s'écrit en base $2$ avec exactement $k$ chiffres égaux à $1$ :
$$2^k - 1 = \underbrace{11\ldots 1}_{k \text{ chiffres } 1}{}_2.$$
En effet, ajouter $1$ à ce nombre produit une retenue qui donne $1\underbrace{00\ldots 0}_{k \text{ zéros}} = 2^k$.
Par exemple, $2^4 - 1 = 15 = (1111)_2$ possède $4$ chiffres $1$, et $2^1 - 1 = 1$ possède $1$ chiffre $1$.
La fonction popcount compte chacun de ces $k$ chiffres $1$ : elle renvoie donc $k$.
La bonne réponse est la première proposition : $k$.`,
          skills: ["Base 2", "Puissances de 2", "Lecture de programme"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction popcount.`,
          options: [
            r`Avant chaque tour, le nombre de chiffres $1$ de l'écriture binaire de la valeur courante de $n$, ajouté à $c$, est constant.`,
            r`La fonction renvoie le nombre de chiffres $1$ de l'écriture binaire de l'entier $n$ initial.`,
            r`Pour $n = 2026$, la boucle effectue $10$ tours.`,
            r`Pour tout entier $n \geqslant 1$, le nombre de tours est le nombre de chiffres de l'écriture binaire de $n$.`,
            r`Si $n$ est pair, la valeur de $c$ augmente de $1$ à ce tour.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Raisonnons sur ce que fait chaque tour de boucle.

- Proposition 1 (vraie) : notons $p(n)$ le nombre de chiffres $1$ de l'écriture binaire de la valeur courante de $n$. Initialement, $c + p(n) = 0 + p(n_0)$. À chaque tour, on regarde le dernier bit de $n$, c'est-à-dire $n \% 2$.
  - Si $n$ est impair, ce dernier bit vaut $1$ : $c$ augmente de $1$ et $n // 2$ supprime ce bit $1$, donc $p(n)$ diminue de $1$ ; la somme $c + p(n)$ ne change pas.
  - Si $n$ est pair, le dernier bit vaut $0$ : $c$ ne change pas et $n // 2$ supprime un bit $0$, donc $p(n)$ ne change pas non plus.
  La quantité $c + p(n)$ reste donc constante au fil des tours.
- Proposition 2 (vraie) : à la sortie, $n = 0$, dont l'écriture binaire ne contient aucun chiffre $1$, donc $p(0) = 0$. L'invariant donne $c + 0 = p(n_0)$, c'est-à-dire $c = p(n_0)$ : la fonction renvoie bien le poids binaire de l'entier initial.
- Proposition 3 (fausse) : $2026 = (11111101010)_2$ possède $11$ chiffres binaires. Chaque division par $2$ en supprime un, donc la boucle effectue $11$ tours et non $10$.
- Proposition 4 (vraie) : pour $n \geqslant 1$, écrivons $n$ avec $d$ chiffres binaires, de sorte que $2^{d-1} \leqslant n < 2^d$. Chaque division entière par $2$ retire le dernier chiffre binaire ; il faut donc exactement $d$ divisions pour ramener $n$ à $0$. Le nombre de tours est bien le nombre de chiffres binaires de $n$.
- Proposition 5 (fausse) : si $n$ est pair, la condition n % 2 == 1 est fausse ; l'instruction c = c + 1 n'est pas exécutée à ce tour et $c$ reste inchangé.

Les propositions vraies sont donc les propositions 1, 2 et 4.`,
          skills: ["Invariant de boucle", "Base 2", "Terminaison"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Combien de tours de boucle la fonction popcount(2026) effectue-t-elle ?`,
          answer: { type: "numeric", value: 11, tolerance: 0 },
          points: 1.25,
          solution: r`La boucle divise $n$ par $2$ à chaque tour, jusqu'à obtenir $n = 0$. Le nombre de tours est donc le nombre de divisions euclidiennes par $2$ nécessaires pour réduire $2026$ à $0$, c'est-à-dire le nombre de chiffres de $2026$ en base $2$.
Or $2^{10} = 1024 \leqslant 2026 < 2048 = 2^{11}$. L'écriture binaire de $2026$ comporte donc $11$ chiffres (le chiffre de poids $2^{10}$ est le premier). En effet, $2026 = (11111101010)_2$ compte $11$ chiffres.
La boucle effectue donc $11$ tours.`,
          skills: ["Boucle while", "Base 2", "Division entière"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Moyenne et maximum d'une liste
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Moyenne et maximum d'une liste",
      statement: r`On considère la fonction Python suivante, qui prend en argument une liste non vide de nombres L.

**Fonction stats**
- Niveau 0 : **def** stats(L) :
- Niveau 1 : **s = 0**
- Niveau 1 : **m = L[0]**
- Niveau 1 : **for** i in range(len(L)) :
- Niveau 2 : **s = s + L[i]**
- Niveau 2 : **if** L[i] > m :
- Niveau 3 : **m = L[i]**
- Niveau 1 : **return** s / len(L), m

La fonction renvoie un couple formé de la moyenne des éléments de L et de la plus grande valeur de L.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Que renvoie l'appel stats([4, 9, 2, 7, 10]) ?`,
          options: [
            r`$(6{,}4\,;\,10)$`,
            r`$(6{,}4\,;\,9)$`,
            r`$(32\,;\,10)$`,
            r`$(6{,}4\,;\,7)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.25,
          solution: r`Déroulons la boucle for sur la liste $L = [4, 9, 2, 7, 10]$, de longueur $5$. La variable $m$ est initialisée à $L[0] = 4$.

| i | L[i] | s après | m après |
|---|---|---|---|
| 0 | 4 | 4 | 4 |
| 1 | 9 | 13 | 9 |
| 2 | 2 | 15 | 9 |
| 3 | 7 | 22 | 9 |
| 4 | 10 | 32 | 10 |

À la sortie de la boucle, $s = 32$ et $m = 10$. La fonction renvoie donc
$$\left(\frac{32}{5}\,;\,10\right) = (6{,}4\,;\,10).$$
Les autres propositions sont fausses : $m$ vaut bien $10$ et non $9$ ou $7$, et la fonction renvoie la moyenne $s / \mathrm{len}(L)$ et non la somme $s = 32$.
La bonne réponse est la première proposition : $(6{,}4\,;\,10)$.`,
          skills: ["Listes", "Boucle for", "Moyenne", "Maximum"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`On modifie la fonction en remplaçant l'initialisation m = L[0] par m = 0 (le reste du programme est inchangé). Pour la liste $L = [-3, -7, -2]$, quelle valeur de $m$ la fonction renvoie-t-elle ?`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2.25,
          solution: r`Avec l'initialisation $m = 0$, la variable $m$ vaut $0$ avant la boucle. Parcourons la liste $L = [-3, -7, -2]$ :
- pour $i = 0$, $L[0] = -3$ : la condition $-3 > 0$ est fausse, donc $m$ reste égal à $0$ ;
- pour $i = 1$, $L[1] = -7$ : la condition $-7 > 0$ est fausse, donc $m$ reste égal à $0$ ;
- pour $i = 2$, $L[2] = -2$ : la condition $-2 > 0$ est fausse, donc $m$ reste égal à $0$.

Aucun élément de la liste n'est strictement supérieur à $0$, donc $m$ n'est jamais modifié. La fonction renvoie le couple $(-4\,;\,0)$ : la moyenne vaut $(-3 - 7 - 2)/3 = -12/3 = -4$, et $m$ vaut $0$.
La valeur de $m$ renvoyée est donc $0$, qui n'est pas le maximum de la liste ($-2$). Cela montre qu'il faut initialiser $m$ avec un élément de la liste (ou avec une valeur garantie inférieure à tous les éléments), et non avec $0$ arbitrairement.`,
          skills: ["Initialisation", "Listes", "Maximum", "Nombres négatifs"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour tout entier $n \geqslant 1$, on considère la liste $L = [1, 2, 3, \ldots, n]$. Exprimer la moyenne des éléments de $L$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(n+1)/2", variable: "n" },
          points: 2.5,
          solution: r`La somme des $n$ éléments de $L = [1, 2, \ldots, n]$ est la somme des $n$ premiers entiers naturels non nuls :
$$S = 1 + 2 + \cdots + n = \frac{n(n + 1)}{2}.$$
La liste $L$ contient $n$ éléments, donc sa moyenne vaut
$$\frac{S}{n} = \frac{1}{n} \times \frac{n(n + 1)}{2} = \frac{n + 1}{2}.$$
On peut aussi regrouper les termes deux à deux : $1 + n = n + 1$, $2 + (n - 1) = n + 1$, etc. La moyenne se situe au milieu entre $1$ et $n$, soit $\dfrac{1 + n}{2}$.
Vérifions pour $n = 4$ : la liste $[1, 2, 3, 4]$ a pour moyenne $(1 + 2 + 3 + 4)/4 = 10/4 = 2{,}5 = (4 + 1)/2$.
L'expression demandée est donc $\dfrac{n + 1}{2}$.`,
          skills: ["Somme des entiers", "Moyenne", "Expression littérale"],
        },
      ],
    },
  ],
};

export default exam;
