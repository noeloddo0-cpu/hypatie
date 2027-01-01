import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°2.
 * Listes en compréhension et tranches, indices, minimum et recherche linéaire,
 * factorielle et somme de factorielles avec boucle while.
 */
const exam: Exam = {
  id: "llg-1re-python-2",
  levelId: "premiere",
  chapterId: "1re-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : compréhension et tranches de listes, minimum et recherche linéaire, factorielle et somme de factorielles. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Listes en compréhension",
    "Recherche linéaire",
    "Extremum",
    "Factorielle",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Listes en compréhension et tranches
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Listes en compréhension et tranches",
      statement: r`On considère la liste $L = [7, 3, 12, 9, 5, 15, 8]$ et les trois affectations Python suivantes.

**Programme**
- Niveau 0 : **A = [x for x in L if x >= 8]**
- Niveau 0 : **B = [L[i] for i in range(1, len(L), 2)]**
- Niveau 0 : **C = L[2:6]**

On rappelle que range(1, len(L), 2) engendre les indices $1$, $3$, $5$ (le pas est $2$) et que L[2:6] est la tranche des éléments d'indices $2$, $3$, $4$ et $5$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la valeur de la liste A ?`,
          options: [
            r`$[12, 9, 15, 8]$`,
            r`$[7, 3, 12, 9, 5, 15, 8]$`,
            r`$[12, 9, 15]$`,
            r`$[9, 12, 15]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La liste en compréhension [x for x in L if x >= 8] parcourt les éléments de $L$ dans l'ordre et ne conserve que ceux qui vérifient $x \geqslant 8$.
Testons chaque élément de $L = [7, 3, 12, 9, 5, 15, 8]$ :
- $7 < 8$ : écarté ;
- $3 < 8$ : écarté ;
- $12 \geqslant 8$ : conservé ;
- $9 \geqslant 8$ : conservé ;
- $5 < 8$ : écarté ;
- $15 \geqslant 8$ : conservé ;
- $8 \geqslant 8$ : conservé.

La liste obtenue est donc $A = [12, 9, 15, 8]$. Les autres propositions oublient le critère, écartent $8$ à tort ou réordonnent les éléments.
La bonne réponse est la première proposition : $[12, 9, 15, 8]$.`,
          skills: ["Compréhension de liste", "Filtrage", "Lecture de code"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la somme des éléments de la liste B.`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.5,
          solution: r`La liste $B$ est construite par [L[i] for i in range(1, len(L), 2)]. Ici $\mathrm{len}(L) = 7$, donc la boucle parcourt les indices $i$ de $1$ à $6$ avec un pas de $2$ : $i = 1, 3, 5$.
Calculons les éléments correspondants :
$$B[0] = L[1] = 3, \qquad B[1] = L[3] = 9, \qquad B[2] = L[5] = 15.$$
Ainsi $B = [3, 9, 15]$.
La somme de ses éléments vaut
$$3 + 9 + 15 = 27.$$
On remarque que $B$ contient les éléments de $L$ situés aux indices impairs. La somme demandée est donc $27$.`,
          skills: ["Tranches", "Boucle avec pas", "Somme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher toutes les propositions vraies concernant les listes A, B et C.`,
          options: [
            r`$A[0] = 12$ et $A[-1] = 8$.`,
            r`$B[0] = L[1] = 3$.`,
            r`La liste C est une copie indépendante de la liste L.`,
            r`Modifier C[0] modifie aussi L[2].`,
            r`La liste B contient $4$ éléments.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : $A = [12, 9, 15, 8]$, donc $A[0] = 12$ et $A[-1] = 8$ (dernier élément).
- Proposition 2 (vraie) : $B$ est construite à partir des indices $1, 3, 5$ de $L$, donc son premier élément est $L[1] = 3$.
- Proposition 3 (vraie) : la tranche $L[2:6]$ construit une nouvelle liste par copie des éléments d'indices $2$, $3$, $4$ et $5$ : $C = [12, 9, 5, 15]$. Modifier $C$ ne modifie pas $L$.
- Proposition 4 (fausse) : puisque $C$ est une copie indépendante, l'affectation $C[0] = 0$ ne change pas $L[2]$, qui reste égal à $12$.
- Proposition 5 (fausse) : les indices utilisés sont $1, 3, 5$, soit $3$ éléments et non $4$. On peut le vérifier avec $\mathrm{len}(B) = 3$.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Tranches", "Indices", "Copie de liste"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout entier $n \geqslant 1$, on pose $L_n = [1, 2, \ldots, n]$. Exprimer en fonction de $n$ le nombre d'éléments de la liste [x for x in L_n if x % 2 == 0].`,
          answer: { type: "expression", expected: "floor(n/2)", variable: "n" },
          points: 2,
          solution: r`La liste [x for x in L_n if x % 2 == 0] contient les entiers pairs compris entre $1$ et $n$.
Ces entiers sont $2 = 2 \times 1$, $4 = 2 \times 2$, ..., $2k$ où $k$ est le plus grand entier tel que $2k \leqslant n$.
La condition $2k \leqslant n$ équivaut à $k \leqslant \frac{n}{2}$, donc le plus grand entier $k$ convenable est la partie entière de $\frac{n}{2}$, notée $\lfloor n/2 \rfloor$.
Si $n$ est pair, $n = 2m$ et il y a $m = \frac{n}{2}$ entiers pairs ; si $n$ est impair, $n = 2m + 1$ et il y a $m = \frac{n - 1}{2} = \lfloor n/2 \rfloor$ entiers pairs.
Contrôle : pour $n = 7$, la liste $[1, \ldots, 7]$ contient les trois entiers pairs $2, 4, 6$ et $\lfloor 7/2 \rfloor = 3$.
L'expression demandée est donc $\lfloor n/2 \rfloor$.`,
          skills: ["Compréhension", "Parité", "Partie entière"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Minimum et recherche linéaire dans une liste
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Minimum et recherche linéaire dans une liste",
      statement: r`On considère les deux fonctions Python suivantes, où L désigne une liste de nombres.

**Fonctions indice_min et recherche**
- Niveau 0 : **def** indice_min(L) :
- Niveau 1 : **i_min = 0**
- Niveau 1 : **for** i in range(1, len(L)) :
- Niveau 2 : **if** L[i] < L[i_min] :
- Niveau 3 : **i_min = i**
- Niveau 1 : **return** i_min
- Niveau 0 : **def** recherche(L, x) :
- Niveau 1 : **for** i in range(len(L)) :
- Niveau 2 : **if** L[i] == x :
- Niveau 3 : **return** i
- Niveau 1 : **return** -1

Dans les questions 5, 6 et 7, on utilise la liste
$$L = [14,\; 9,\; 21,\; 6,\; 17,\; 9,\; 30,\; 9,\; 12].$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur renvoyée par indice_min(L) pour la liste $L = [14, 9, 21, 6, 17, 9, 30, 9, 12]$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction indice_min commence par poser i_min = 0, ce qui correspond à la valeur $L[0] = 14$. Elle parcourt ensuite les indices $i$ de $1$ à $8$ et remplace i_min par $i$ chaque fois que $L[i] < L[i_{\min}]$ (inégalité stricte).
Suivons l'évolution de i_min :
- $i = 1$ : $L[1] = 9 < 14$, donc i_min devient $1$ ;
- $i = 2$ : $L[2] = 21 > 9$, i_min reste $1$ ;
- $i = 3$ : $L[3] = 6 < 9$, donc i_min devient $3$ ;
- $i = 4$ : $L[4] = 17 > 6$, i_min reste $3$ ;
- $i = 5$ : $L[5] = 9 > 6$, i_min reste $3$ ;
- $i = 6$ : $L[6] = 30 > 6$, i_min reste $3$ ;
- $i = 7$ : $L[7] = 9 > 6$, i_min reste $3$ ;
- $i = 8$ : $L[8] = 12 > 6$, i_min reste $3$.

La fonction renvoie donc $3$, qui est bien l'indice du minimum $6$ de la liste. La valeur renvoyée est $3$.`,
          skills: ["Parcours de liste", "Minimum", "Trace d'exécution"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Que renvoie l'appel recherche(L, 9) pour la même liste $L$ ?`,
          options: [r`$1$`, r`$5$`, r`$7$`, r`$-1$`],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction recherche parcourt les indices dans l'ordre croissant et renvoie immédiatement l'indice $i$ dès qu'elle trouve $L[i] = x$.
Ici $x = 9$. Pour $i = 0$, $L[0] = 14 \neq 9$. Pour $i = 1$, $L[1] = 9 = x$ : la condition est vraie et l'instruction return i interrompt aussitôt la fonction en renvoyant $1$.
La fonction ne poursuit pas le parcours : elle ne voit donc pas les autres occurrences de $9$ aux indices $5$ et $7$. Elle renvoie la première position de $x$, soit $1$.
La bonne réponse est la première proposition : $1$.`,
          skills: ["Recherche linéaire", "Return", "Listes"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Cocher toutes les propositions vraies concernant les fonctions indice_min et recherche.`,
          options: [
            r`Pour toute liste non vide L, indice_min(L) renvoie l'indice de la première occurrence du minimum de L.`,
            r`Pour toute liste L et tout nombre x, recherche(L, x) renvoie toujours une valeur strictement positive.`,
            r`Pour $L' = [5, 2, 2, 8]$, la fonction indice_min renvoie $1$.`,
            r`L'appel recherche([4, 4, 4], 4) renvoie $2$.`,
            r`Si L est la liste vide, l'appel recherche([], x) renvoie $-1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : i_min est initialisé à $0$ et n'est remplacé que si $L[i] < L[i_{\min}]$. Ainsi la valeur $L[i_{\min}]$ diminue strictement à chaque remplacement : à la fin, c'est le minimum de L. Comme on utilise une inégalité stricte, en cas d'égalité on ne remplace pas i_min, qui reste donc l'indice de la première occurrence du minimum.
- Proposition 2 (fausse) : si $x$ n'apparaît pas dans L, la boucle se termine sans exécuter de return et la fonction renvoie $-1$, qui n'est pas strictement positif.
- Proposition 3 (vraie) : pour $L' = [5, 2, 2, 8]$, i_min vaut initialement $0$ (valeur $5$). Pour $i = 1$, $2 < 5$ donc i_min devient $1$. Pour $i = 2$, $2 < 2$ est faux, i_min reste $1$. Pour $i = 3$, $8 < 2$ est faux. La fonction renvoie donc $1$.
- Proposition 4 (fausse) : recherche([4, 4, 4], 4) trouve l'égalité dès $i = 0$ et renvoie immédiatement $0$, et non $2$.
- Proposition 5 (vraie) : si L est vide, range(len(L)) est vide ; la boucle ne s'exécute pas et la fonction exécute retourne directement $-1$.

Les propositions vraies sont donc les propositions 1, 3 et 5.`,
          skills: ["Minimum", "Recherche linéaire", "Précondition", "Lecture de code"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Dans le pire des cas (valeur x absente de la liste), combien de comparaisons L[i] == x la fonction recherche effectue-t-elle sur une liste de longueur $n$ ? Exprimer ce nombre en fonction de $n$.`,
          answer: { type: "expression", expected: "n", variable: "n" },
          points: 2,
          solution: r`Lorsque $x$ est absent de la liste, la condition L[i] == x est fausse pour tous les indices $i$. La fonction ne peut donc pas sortir prématurément de la boucle : elle parcourt tous les indices de $0$ à $n - 1$ et exécute l'instruction return -1 à la fin.
Il y a exactement $n$ indices, donc la comparaison L[i] == x est effectuée une fois pour chaque indice, soit $n$ comparaisons.
Par exemple, pour $n = 5$, la boucle teste $i = 0, 1, 2, 3, 4$, soit $5$ comparaisons. La complexité de cette recherche linéaire est donc linéaire en la taille de la liste.
L'expression demandée est $n$.`,
          skills: ["Recherche linéaire", "Complexité", "Boucle for"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Factorielle et somme de factorielles
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Factorielle et somme de factorielles",
      statement: r`Pour tout entier naturel $n$, on note $n!$ la factorielle de $n$, c'est-à-dire le produit $1 \times 2 \times \cdots \times n$, avec la convention $0! = 1$. On considère les deux fonctions Python suivantes.

**Fonctions factorielle et rang**
- Niveau 0 : **def** factorielle(n) :
- Niveau 1 : **p = 1**
- Niveau 1 : **for** k in range(2, n + 1) :
- Niveau 2 : **p = p * k**
- Niveau 1 : **return** p
- Niveau 0 : **def** rang(M) :
- Niveau 1 : **n = 1**
- Niveau 1 : **s = 1**
- Niveau 1 : **while** s <= M :
- Niveau 2 : **n = n + 1**
- Niveau 2 : **s = s + factorielle(n)**
- Niveau 1 : **return** n, s

La fonction rang utilise la somme $s = 1! + 2! + \cdots + n!$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer la valeur renvoyée par factorielle(7).`,
          answer: { type: "numeric", value: 5040, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction factorielle initialise $p = 1$, puis multiplie $p$ successivement par les entiers $k$ de $2$ à $n$ inclus, car range(2, n + 1) engendre $2, 3, \ldots, n$.
Pour $n = 7$ :
$$p = 1 \times 2 = 2,$$
$$p = 2 \times 3 = 6,$$
$$p = 6 \times 4 = 24,$$
$$p = 24 \times 5 = 120,$$
$$p = 120 \times 6 = 720,$$
$$p = 720 \times 7 = 5040.$$
La fonction renvoie donc $7! = 5040$. On peut aussi retenir $6! = 720$ et multiplier par $7$ pour obtenir $5040$.`,
          skills: ["Boucle for", "Factorielle", "Accumulateur multiplicatif"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Que renvoie l'appel rang(100) ?`,
          options: [
            r`$(5\,;\,153)$`,
            r`$(4\,;\,33)$`,
            r`$(5\,;\,154)$`,
            r`$(6\,;\,873)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction rang commence avec $n = 1$ et $s = 1! = 1$. Tant que $s \leqslant 100$, elle incrémente $n$ puis ajoute $n!$ à $s$. Calculons les sommes successives :
- $n = 2$ : $s = 1 + 2! = 1 + 2 = 3$ ;
- $n = 3$ : $s = 3 + 3! = 3 + 6 = 9$ ;
- $n = 4$ : $s = 9 + 4! = 9 + 24 = 33$ ;
- $n = 5$ : $s = 33 + 5! = 33 + 120 = 153$.

À ce moment, $s = 153 > 100$ : la condition $s \leqslant 100$ est fausse et la boucle s'arrête. La fonction renvoie donc le couple $(n, s) = (5, 153)$.
Les autres propositions correspondent à des arrêts trop précoces ou à une erreur de calcul. La bonne réponse est la première proposition : $(5\,;\,153)$.`,
          skills: ["Boucle while", "Factorielle", "Trace d'exécution"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Combien de tours de boucle la fonction rang(1000) effectue-t-elle ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Comme à la question précédente, calculons les sommes successives $s = 1! + 2! + \cdots + n!$ :
$$n = 5 : s = 153, \qquad n = 6 : s = 153 + 720 = 873, \qquad n = 7 : s = 873 + 5040 = 5913.$$
On a donc $s = 873 \leqslant 1000$ pour $n = 6$, puis $s = 5913 > 1000$ pour $n = 7$ : la boucle s'arrête à $n = 7$ et renvoie $(7, 5913)$.
Chaque tour de boucle incrémente $n$ de $1$. Pour passer de $n = 1$ à $n = 7$, il faut donc effectuer $7 - 1 = 6$ tours.
La fonction rang(1000) effectue donc $6$ tours de boucle.`,
          skills: ["Boucle while", "Factorielle", "Nombre de tours"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Cocher toutes les propositions vraies concernant les fonctions factorielle et rang.`,
          options: [
            r`La fonction factorielle(0) renvoie $1$.`,
            r`L'appel rang(0) renvoie le couple $(1, 1)$.`,
            r`Pour $M = 100$, la boucle while de rang(M) effectue $5$ tours.`,
            r`Pour tout entier $n \geqslant 1$, factorielle(n) renvoie le produit $1 \times 2 \times \cdots \times n$.`,
            r`Pour tout réel $M \geqslant 0$, la fonction rang(M) renvoie le plus petit entier $n \geqslant 1$ tel que $1! + 2! + \cdots + n! > M$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.5,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : pour $n = 0$, range(2, 1) est vide ; la boucle ne s'exécute pas et la fonction renvoie $p = 1$, ce qui est bien la convention $0! = 1$.
- Proposition 2 (vraie) : pour $M = 0$, la condition initiale $s \leqslant M$ s'écrit $1 \leqslant 0$, qui est fausse. La boucle n'est pas exécutée et la fonction renvoie $(n, s) = (1, 1)$.
- Proposition 3 (fausse) : d'après la question 10, rang(100) renvoie $(5, 153)$. Les valeurs successives de $n$ dans la boucle sont $2, 3, 4, 5$ : il y a $4$ tours, et non $5$. Le rang final $n = 5$ ne doit pas être confondu avec le nombre de tours.
- Proposition 4 (vraie) : la boucle parcourt $k = 2, 3, \ldots, n$ et multiplie $p$, initialisé à $1$, par chacun de ces entiers. Le produit final est donc $1 \times 2 \times \cdots \times n = n!$.
- Proposition 5 (vraie) : à chaque tour, $n$ augmente de $1$ et $s$ devient la somme $1! + \cdots + n!$, qui est strictement croissante. La boucle s'arrête au premier $n$ tel que $s > M$. Comme elle commence à $n = 1$ avec $s = 1! = 1$, si $M \geqslant 0$ la valeur initiale est $\leqslant M$ (sauf pour $M = 0$ où $1 > 0$, et alors $n = 1$ est bien le plus petit entier tel que $1! > 0$). Dans tous les cas, le couple renvoyé donne le plus petit $n \geqslant 1$ dont la somme des factorielles dépasse $M$.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5.`,
          skills: ["Factorielle", "Boucle while", "Invariant", "Terminaison"],
        },
      ],
    },
  ],
};

export default exam;
