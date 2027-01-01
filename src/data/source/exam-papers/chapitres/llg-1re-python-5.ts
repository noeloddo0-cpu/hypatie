import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°5.
 * Tri par insertion, crible d'Ératosthène, résolution d'équations du second
 * degré, simulation d'une loi géométrique par une boucle while.
 */
const exam: Exam = {
  id: "llg-1re-python-5",
  levelId: "premiere",
  chapterId: "1re-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°5",
  kind: "grand",
  durationMin: 135,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : tri par insertion, crible d'Ératosthène, second degré en Python et simulation d'une loi géométrique. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tri par insertion",
    "Nombres premiers",
    "Second degré",
    "Probabilités",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Tri par insertion
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Tri par insertion",
      statement: r`On considère la fonction Python suivante, qui trie une liste de nombres par ordre croissant.

**Fonction tri_insertion**
- Niveau 0 : **def** tri_insertion(L) :
- Niveau 1 : **for** i in range(1, len(L)) :
- Niveau 2 : **x = L[i]**
- Niveau 2 : **j = i - 1**
- Niveau 2 : **while** j >= 0 and L[j] > x :
- Niveau 3 : **L[j + 1] = L[j]**
- Niveau 3 : **j = j - 1**
- Niveau 2 : **L[j + 1] = x**
- Niveau 1 : **return** L

Dans les questions 1 et 2, on applique la fonction à la liste $L = [5, 2, 9, 1, 5, 6]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la valeur de la liste $L$ à la fin de l'exécution de tri_insertion([5, 2, 9, 1, 5, 6]) ?`,
          options: [
            r`$[1, 2, 5, 5, 6, 9]$`,
            r`$[1, 2, 5, 6, 5, 9]$`,
            r`$[9, 6, 5, 5, 2, 1]$`,
            r`$[1, 2, 5, 9, 5, 6]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Déroulons l'algorithme étape par étape. À chaque tour de la boucle externe, on insère $x = L[i]$ à sa place parmi les éléments déjà triés $L[0], \ldots, L[i-1]$.
- $i = 1$, $x = 2$ : on décale $5$ puis on insère $2$ : $L = [2, 5, 9, 1, 5, 6]$.
- $i = 2$, $x = 9$ : $9 > 5$, aucun décalage, $L$ reste $[2, 5, 9, 1, 5, 6]$.
- $i = 3$, $x = 1$ : on décale $9$, $5$, $2$ puis on insère $1$ en tête : $L = [1, 2, 5, 9, 5, 6]$.
- $i = 4$, $x = 5$ : on décale $9$ puis on insère $5$ devant $9$ : $L = [1, 2, 5, 5, 9, 6]$.
- $i = 5$, $x = 6$ : on décale $9$ puis on insère $6$ : $L = [1, 2, 5, 5, 6, 9]$.

La liste finale est donc triée par ordre croissant : $[1, 2, 5, 5, 6, 9]$. La bonne réponse est la première proposition.`,
          skills: ["Tri par insertion", "Trace d'exécution", "Listes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Toujours pour $L = [5, 2, 9, 1, 5, 6]$, combien de fois l'instruction L[j + 1] = L[j] est-elle exécutée au total ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.25,
          solution: r`Comptons les décalages effectués dans la boucle while interne, à chaque valeur de $i$ :
- $i = 1$, $x = 2$ : $5 > 2$, on décale $5$ une fois, puis $j = -1$ : $1$ décalage.
- $i = 2$, $x = 9$ : $L[1] = 5 \leqslant 9$, la condition est fausse, aucun décalage : $0$.
- $i = 3$, $x = 1$ : on décale successivement $9$, $5$ et $2$, soit $3$ décalages.
- $i = 4$, $x = 5$ : la liste est alors $[1, 2, 5, 9, 5, 6]$ ; on décale $9$ une fois (car $L[2] = 5 \leqslant 5$), soit $1$ décalage.
- $i = 5$, $x = 6$ : on décale $9$ une fois, soit $1$ décalage.

Le nombre total d'exécutions de l'instruction est donc
$$1 + 0 + 3 + 1 + 1 = 6.$$
L'instruction L[j + 1] = L[j] est exécutée $6$ fois.`,
          skills: ["Tri par insertion", "Boucle while", "Comptage"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour une liste de longueur $n \geqslant 1$, exprimer en fonction de $n$ le nombre maximal de comparaisons L[j] > x effectuées par la fonction tri_insertion (dans le pire des cas).`,
          answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" },
          points: 1.25,
          solution: r`Le pire des cas se produit lorsque la liste initiale est strictement décroissante. Pour chaque $i$ allant de $1$ à $n - 1$, l'élément $x = L[i]$ est strictement plus petit que tous les éléments déjà triés $L[0], \ldots, L[i-1]$.
La boucle while interne effectue alors exactement $i$ comparaisons L[j] > x (toutes vraies), en décalant les $i$ éléments un par un jusqu'à $j = -1$.
Le nombre total de comparaisons est donc
$$\sum_{i=1}^{n-1} i = 1 + 2 + \cdots + (n - 1) = \frac{n(n - 1)}{2}.$$
Par exemple, pour $n = 6$, on obtient $\frac{6 \times 5}{2} = 15$ comparaisons au maximum. L'expression demandée est $\frac{n(n - 1)}{2}$.`,
          skills: ["Tri par insertion", "Complexité", "Somme des entiers"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction tri_insertion.`,
          options: [
            r`Au début de chaque tour de la boucle externe (pour un $i$ donné), la tranche L[0], ..., L[i - 1] est triée par ordre croissant.`,
            r`La boucle while interne décale d'une position vers la droite les éléments strictement supérieurs à $x$.`,
            r`Pour une liste déjà triée par ordre croissant, le corps de la boucle while interne n'est jamais exécuté.`,
            r`La fonction trie la liste en place (elle modifie L) et renvoie cette même liste.`,
            r`Le nombre de comparaisons effectuées est le même pour toutes les listes de longueur $n$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.25,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est l'invariant du tri par insertion. Initialement, pour $i = 1$, la tranche $L[0], \ldots, L[0]$ est réduite à un élément, donc triée. Si la tranche $L[0], \ldots, L[i-1]$ est triée, la boucle while décale les éléments supérieurs à $x$ et insère $x$ à la bonne place, de sorte que $L[0], \ldots, L[i]$ est triée à la fin du tour.
- Proposition 2 (vraie) : la condition $L[j] > x$ est vraie exactement pour les éléments strictement supérieurs à $x$ ; l'instruction $L[j + 1] = L[j]$ les décale alors d'une case vers la droite pour faire de la place à $x$.
- Proposition 3 (vraie) : si la liste est triée, pour chaque $i \geqslant 1$ on a $L[i-1] < L[i] = x$ (ou $\leqslant$ en cas d'égalité). La condition $L[j] > x$ est donc fausse dès le premier test et le corps de la boucle while n'est jamais exécuté. Il y a une comparaison par tour externe, soit $n - 1$ au total.
- Proposition 4 (vraie) : la fonction modifie directement la liste $L$ (elle ne crée pas de liste auxiliaire) puis exécute return L, qui renvoie la référence de cette même liste triée.
- Proposition 5 (fausse) : le nombre de comparaisons dépend de l'ordre initial. Pour une liste déjà triée, il vaut $n - 1$ ; pour une liste strictement décroissante, il vaut $\frac{n(n-1)}{2}$. Par exemple, pour $L = [5, 2, 9, 1, 5, 6]$, il y a $9$ comparaisons, alors que le maximum pour $n = 6$ est $15$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Tri par insertion", "Invariant de boucle", "Complexité"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Crible d'Ératosthène
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Crible d'Ératosthène",
      statement: r`On considère la fonction Python suivante, qui renvoie la liste des nombres premiers inférieurs ou égaux à un entier $n \geqslant 2$.

**Fonction crible**
- Niveau 0 : **def** crible(n) :
- Niveau 1 : **premier = [True] * (n + 1)**
- Niveau 1 : **premier[0] = False**
- Niveau 1 : **premier[1] = False**
- Niveau 1 : **p = 2**
- Niveau 1 : **while** p * p <= n :
- Niveau 2 : **if** premier[p] :
- Niveau 3 : **for** k in range(p * p, n + 1, p) :
- Niveau 4 : **premier[k] = False**
- Niveau 2 : **p = p + 1**
- Niveau 1 : **return** [i for i in range(n + 1) if premier[i]]

La liste premier est une liste de booléens : premier[i] vaut True si l'entier $i$ n'a pas encore été éliminé, et False sinon.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Combien d'éléments contient la liste renvoyée par crible(100) ?`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction crible renvoie la liste des nombres premiers inférieurs ou égaux à $100$ : il s'agit donc de compter les nombres premiers jusqu'à $100$.
Dressons la liste en éliminant les multiples :
$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.$$
Comptons-les par paquets : de $2$ à $29$ il y en a $10$ ; de $31$ à $47$ il y en a $5$ (total $15$) ; de $53$ à $71$ il y en a $5$ (total $20$) ; puis $73, 79, 83, 89, 97$, soit $5$ de plus (total $25$).
La liste renvoyée par crible(100) contient donc $25$ éléments.`,
          skills: ["Nombres premiers", "Crible d'Ératosthène", "Dénombrement"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Combien d'éléments contient la liste renvoyée par crible(50) ?`,
          options: [r`$13$`, r`$14$`, r`$15$`, r`$16$`],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Les nombres premiers inférieurs ou égaux à $50$ sont :
$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.$$
Comptons-les par tranches : $2, 3, 5, 7$ (soit $4$) ; $11, 13, 17, 19$ (soit $4$, total $8$) ; $23, 29$ (soit $2$, total $10$) ; $31, 37$ (soit $2$, total $12$) ; $41, 43, 47$ (soit $3$, total $15$).
Vérifions par élimination : parmi les entiers de $2$ à $50$, on retire les multiples de $2$ (autres que $2$), de $3$, de $5$ et de $7$ ; il reste exactement les $15$ nombres ci-dessus.
La bonne réponse est la troisième proposition : $15$.`,
          skills: ["Nombres premiers", "Crible", "Dénombrement"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction crible.`,
          options: [
            r`Les instructions premier[0] = False et premier[1] = False sont nécessaires car $0$ et $1$ ne sont pas premiers.`,
            r`Lorsque $p$ est premier, la boucle for élimine les multiples de $p$ à partir de $p^2$.`,
            r`Lorsque premier[p] vaut False, la boucle for n'est pas exécutée et l'entier $p$ est ignoré.`,
            r`Lorsque $n = 100$, la boucle while s'arrête dès que $p$ dépasse $10$.`,
            r`Il est nécessaire de faire varier $p$ jusqu'à $n$ pour être certain d'avoir éliminé tous les nombres composés.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : par définition, $0$ et $1$ ne sont pas premiers. La liste premier est initialisée à True pour tous les indices, il faut donc modifier explicitement les cases $0$ et $1$ pour qu'ils ne figurent pas dans la liste finale.
- Proposition 2 (vraie) : si $p$ est premier, tous ses multiples de la forme $2p, 3p, \ldots, (p-1)p$ ont déjà été éliminés par les nombres premiers plus petits que $p$ (chacun admet un facteur premier $< p$). Les nouveaux multiples à éliminer commencent donc à $p^2$, et on avance de $p$ en $p$ avec range(p * p, n + 1, p).
- Proposition 3 (vraie) : si premier[p] vaut False, alors $p$ est multiple d'un nombre premier plus petit que lui et a déjà été éliminé. Il est inutile d'éliminer ses multiples (ils le sont déjà par ce plus petit facteur), et la condition if premier[p] évite de le faire ; on passe simplement à $p + 1$.
- Proposition 4 (vraie) : pour $n = 100$, la condition $p^2 \leqslant 100$ équivaut à $p \leqslant 10$. La boucle s'arrête donc lorsque $p$ vaut $11$ (après $p = 10$ : $100 \leqslant 100$ est encore vrai, puis $p = 11$ donne $121 > 100$).
- Proposition 5 (fausse) : tout entier composé $k \leqslant n$ admet un facteur premier $p \leqslant \sqrt{k} \leqslant \sqrt{n}$. Il suffit donc de traiter les nombres premiers $p$ tels que $p^2 \leqslant n$, c'est-à-dire $p \leqslant \sqrt{n}$. Les entiers $p > \sqrt{n}$ n'ont pas besoin d'être traités : leurs multiples $p^2$ dépassent $n$ et les plus petits ont déjà été éliminés.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Crible d'Ératosthène", "Nombres premiers", "Invariant", "Complexité"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Équations du second degré en Python
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Équations du second degré en Python",
      statement: r`On considère la fonction Python suivante, qui résout l'équation $ax^2 + bx + c = 0$ avec $a \neq 0$.

**Fonction racines**
- Niveau 0 : **from math import sqrt**
- Niveau 0 : **def** racines(a, b, c) :
- Niveau 1 : **delta = b * b - 4 * a * c**
- Niveau 1 : **if** delta < 0 :
- Niveau 2 : **return** None
- Niveau 1 : **if** delta == 0 :
- Niveau 2 : **return** (-b / (2 * a),)
- Niveau 1 : **r1 = (-b - sqrt(delta)) / (2 * a)**
- Niveau 1 : **r2 = (-b + sqrt(delta)) / (2 * a)**
- Niveau 1 : **return** r1, r2`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Que renvoie l'appel racines(1, -3, 2) ?`,
          options: [
            r`$(1{,}0\,;\,2{,}0)$`,
            r`$(2{,}0\,;\,1{,}0)$`,
            r`$(-1{,}0\,;\,-2{,}0)$`,
            r`None`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons d'abord le discriminant pour $a = 1$, $b = -3$, $c = 2$ :
$$\Delta = b^2 - 4ac = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1.$$
Comme $\Delta > 0$, la fonction calcule les deux racines :
$$r_1 = \frac{-b - \sqrt{\Delta}}{2a} = \frac{3 - 1}{2} = \frac{2}{2} = 1,$$
$$r_2 = \frac{-b + \sqrt{\Delta}}{2a} = \frac{3 + 1}{2} = \frac{4}{2} = 2.$$
La fonction renvoie le couple $(r_1, r_2) = (1{,}0\,;\,2{,}0)$ (sous forme de tuple).
On vérifie que $1$ et $2$ sont bien les solutions de $x^2 - 3x + 2 = 0$, puisque $(x - 1)(x - 2) = x^2 - 3x + 2$. La bonne réponse est la première proposition : $(1{,}0\,;\,2{,}0)$.`,
          skills: ["Second degré", "Discriminant", "Fonction Python"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Combien d'éléments contient le tuple renvoyé par l'appel racines(2, -4, 2) ?`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons le discriminant pour $a = 2$, $b = -4$, $c = 2$ :
$$\Delta = (-4)^2 - 4 \times 2 \times 2 = 16 - 16 = 0.$$
La condition delta == 0 est vérifiée : la fonction exécute donc l'instruction return (-b / (2 * a),), qui renvoie un tuple à un seul élément, égal à
$$-\frac{b}{2a} = \frac{4}{2 \times 2} = 1.$$
Ainsi racines(2, -4, 2) renvoie le tuple $(1{,}0,)$ (un seul élément), et non un couple de deux racines. L'équation $2x^2 - 4x + 2 = 2(x - 1)^2 = 0$ admet bien une unique solution $x = 1$.
Le tuple renvoyé contient donc $1$ élément.`,
          skills: ["Second degré", "Discriminant nul", "Tuple"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction racines et l'équation du second degré.`,
          options: [
            r`La fonction est prévue pour être appelée avec $a \neq 0$.`,
            r`Si $\Delta < 0$, la fonction renvoie None.`,
            r`Si $\Delta = 0$, la fonction renvoie un tuple contenant une seule racine, égale à $-\dfrac{b}{2a}$.`,
            r`Pour $a = 2$, $b = -4$ et $c = 2$, on a $\Delta = 0$.`,
            r`Lorsque $\Delta > 0$, les deux racines renvoyées sont toujours rangées dans l'ordre croissant.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : les formules des racines divisent par $2a$. Si $a = 0$, l'équation devient une équation du premier degré (ou n'a pas de solution) et le programme ne s'applique pas ; il faut donc $a \neq 0$.
- Proposition 2 (vraie) : si delta < 0, la fonction exécute immédiatement return None, ce qui traduit l'absence de solution réelle.
- Proposition 3 (vraie) : si delta == 0, la fonction renvoie le tuple $(-b/(2a),)$, avec une virgule finale qui indique un tuple à un élément. La racine double vaut bien $-\frac{b}{2a}$.
- Proposition 4 (vraie) : c'est le calcul de la question 9 : $(-4)^2 - 4 \times 2 \times 2 = 16 - 16 = 0$.
- Proposition 5 (fausse) : l'ordre dépend du signe de $a$. Par exemple, avec $a = 1$, $b = -3$, $c = 2$, on obtient $r_1 = 1 < r_2 = 2$. Mais avec $a = -1$, $b = 3$, $c = -2$ (même équation multipliée par $-1$), on obtient $r_1 = \frac{-3 - 1}{-2} = 2$ et $r_2 = \frac{-3 + 1}{-2} = 1$, donc $r_1 > r_2$. La fonction ne trie pas les racines.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Second degré", "Discriminant", "Précondition", "Signe de a"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 4 — Loi géométrique et simulation
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Loi géométrique et simulation",
      statement: r`Une urne contient $3$ boules blanches et $1$ boule rouge, indiscernables au toucher. On tire une boule au hasard, on note sa couleur, puis on la remet dans l'urne. On répète l'expérience jusqu'à obtenir pour la première fois une boule rouge. On note $X$ le nombre total de tirages effectués.

Voici un programme Python qui simule cette expérience, où random() renvoie un réel uniformément distribué dans $[0\,;\,1[$.

**Programme de simulation**
- Niveau 0 : **from random import random**
- Niveau 0 : **def** attente() :
- Niveau 1 : **n = 1**
- Niveau 1 : **while** random() >= 0.25 :
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n
- Niveau 0 : **def** moyenne(N) :
- Niveau 1 : **s = 0**
- Niveau 1 : **for** k in range(N) :
- Niveau 2 : **s = s + attente()**
- Niveau 1 : **return** s / N`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Quelle est la probabilité $P(X = 3)$ ?`,
          options: [
            r`$\dfrac{9}{64}$`,
            r`$\dfrac{3}{16}$`,
            r`$\dfrac{1}{4}$`,
            r`$\dfrac{27}{64}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`L'événement $X = 3$ signifie que les deux premiers tirages donnent une boule blanche et que le troisième donne la boule rouge.
À chaque tirage, comme on remet la boule dans l'urne, la probabilité d'obtenir une boule blanche est $\frac{3}{4}$ et celle d'obtenir la boule rouge est $\frac{1}{4}$, de façon indépendante d'un tirage à l'autre.
Ainsi,
$$P(X = 3) = P(\text{blanche}) \times P(\text{blanche}) \times P(\text{rouge}) = \frac{3}{4} \times \frac{3}{4} \times \frac{1}{4} = \frac{9}{64}.$$
On a $\frac{9}{64} = 0{,}140\,625$. Les autres propositions correspondent à des erreurs de puissance ou de dénominateur. La bonne réponse est la première proposition : $\dfrac{9}{64}$.`,
          skills: ["Probabilités", "Tirages avec remise", "Indépendance"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer l'espérance $E(X)$ de la variable aléatoire $X$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout entier $k \geqslant 1$, l'événement $X = k$ signifie que les $k - 1$ premiers tirages donnent une boule blanche et que le $k$-ième donne la boule rouge. Par indépendance et avec remise,
$$P(X = k) = \left(\frac{3}{4}\right)^{k-1} \times \frac{1}{4}.$$
La loi de $X$ est la loi géométrique de paramètre $p = \frac{1}{4}$. Son espérance vaut
$$E(X) = \frac{1}{p} = 4.$$
On peut retrouver ce résultat par le calcul de la série : en posant $q = \frac{3}{4}$,
$$E(X) = \sum_{k=1}^{+\infty} k \, p q^{k-1} = \frac{1}{p} = 4.$$
En moyenne, il faut donc $4$ tirages pour obtenir la première boule rouge. L'espérance demandée est $4$.`,
          skills: ["Loi géométrique", "Espérance", "Probabilités"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Pour tout entier naturel $n$, exprimer $P(X > n)$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(3/4)^n", variable: "n" },
          points: 1.5,
          solution: r`L'événement $X > n$ signifie qu'il faut plus de $n$ tirages pour obtenir la première boule rouge, c'est-à-dire que les $n$ premiers tirages ont tous donné une boule blanche.
Comme les tirages sont indépendants et que la probabilité d'obtenir une blanche à chaque tirage est $\frac{3}{4}$,
$$P(X > n) = \underbrace{\frac{3}{4} \times \frac{3}{4} \times \cdots \times \frac{3}{4}}_{n \text{ facteurs}} = \left(\frac{3}{4}\right)^n.$$
Pour $n = 0$, on obtient bien $P(X > 0) = 1$, ce qui est cohérent puisque $X \geqslant 1$. On vérifie aussi que lorsque $n \to +\infty$, $\left(\frac{3}{4}\right)^n \to 0$ : la probabilité d'attendre indéfiniment est nulle.
L'expression demandée est donc $\left(\frac{3}{4}\right)^n$.`,
          skills: ["Probabilités", "Loi géométrique", "Expression algébrique"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`Cocher toutes les propositions vraies concernant la variable $X$ et le programme de simulation.`,
          options: [
            r`Les tirages successifs modélisés par les appels à random() sont indépendants et se font avec remise.`,
            r`À la sortie de la fonction attente(), la variable $n$ est égale au nombre total de tirages effectués, y compris le tirage donnant la boule rouge.`,
            r`La boucle while de la fonction attente() répète le tirage tant que la boule obtenue est blanche.`,
            r`Pour tout entier naturel $n$, $P(X > n) = \left(\dfrac{3}{4}\right)^n$.`,
            r`La valeur renvoyée par moyenne(10000) est exactement égale à $4$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : chaque appel à random() est indépendant des autres et simule un tirage avec remise : la composition de l'urne reste $3$ blanches et $1$ rouge à chaque tirage. Le tirage donne la boule rouge lorsque random() < 0,25 (cas où la boucle s'arrête), ce qui a pour probabilité $0{,}25 = \frac{1}{4}$, et la boule blanche sinon, avec la probabilité $0{,}75 = \frac{3}{4}$.
- Proposition 2 (vraie) : $n$ est initialisé à $1$ (le premier tirage est effectué), puis augmente de $1$ à chaque tirage blanc. Lorsque la boucle s'arrête, le tirage courant est le tirage rouge et $n$ compte tous les tirages, blancs compris, donc le nombre total de tirages.
- Proposition 3 (vraie) : la condition random() >= 0.25 correspond à $P(\text{blanche}) = \frac{3}{4}$, puisque $P(\text{random()} \geqslant 0{,}25) = 1 - 0{,}25 = 0{,}75$. La boucle continue donc tant que la boule tirée est blanche.
- Proposition 4 (vraie) : c'est le résultat de la question 13.
- Proposition 5 (fausse) : moyenne(10000) calcule la moyenne d'un échantillon de $10000$ réalisations de $X$. C'est une variable aléatoire qui fluctue autour de $E(X) = 4$ et n'est pas exactement égale à $4$ : elle ne prend d'ailleurs que des valeurs de la forme $S / 10000$ avec $S$ entier, et peut par exemple valoir $3{,}9987$. C'est la loi des grands nombres qui assure qu'elle se rapproche de $4$ quand $N$ augmente.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Simulation", "Loi géométrique", "Loi des grands nombres"],
        },
      ],
    },
  ],
};

export default exam;
